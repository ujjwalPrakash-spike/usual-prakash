import 'server-only';
import {randomUUID} from 'node:crypto';
import {db,transaction} from './db';
import {CmsError} from './errors';
import {formats,topics,safeExternalUrl,postHref,type PostInput,type Block,type MediaRef,type CmsPost,type PublicPost} from './schema';
import {archiveEntries,type Entry} from '@/lib/content';

const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const text=(value:unknown,max:number,label:string,required=false)=>{
  if(typeof value!=='string'||value.length>max)throw new CmsError(400,label+' is invalid.');
  const result=value.trim();if(required&&!result)throw new CmsError(400,label+' is required.');return result;
};
function object(value:unknown):Record<string,unknown>{
  if(!value||typeof value!=='object'||Array.isArray(value))throw new CmsError(400,'Invalid post data.');return value as Record<string,unknown>;
}
function id(value:unknown,label='ID'){
  if(typeof value!=='string'||!uuid.test(value))throw new CmsError(400,label+' is invalid.');return value;
}
function media(value:unknown,publish:boolean):MediaRef{
  const m=object(value);return {id:id(m.id,'Image ID'),alt:text(m.alt,300,'Image description',publish),caption:text(m.caption,500,'Caption')};
}
function url(value:unknown,required=false){
  const raw=text(value,2048,'URL',required);if(!raw)return '';
  const result=safeExternalUrl(raw);if(!result)throw new CmsError(400,'Only valid HTTP or HTTPS links are allowed.');return result;
}
function validate(raw:unknown):PostInput{
  const value=object(raw);
  if(value.status!=='draft'&&value.status!=='published')throw new CmsError(400,'Invalid status.');
  if(!topics.includes(value.topic as PostInput['topic'])||!formats.includes(value.format as PostInput['format']))throw new CmsError(400,'Invalid category or format.');
  const publish=value.status==='published';
  const title=text(value.title,180,'Title',publish)||'Untitled draft';
  const summary=text(value.summary,600,'Summary',publish);
  if(!Array.isArray(value.blocks)||value.blocks.length>60)throw new CmsError(400,'Use at most 60 content blocks.');
  const seen=new Set<string>();
  const blocks=value.blocks.map((rawBlock):Block=>{
    const b=object(rawBlock),blockId=id(b.id,'Block ID');
    if(seen.has(blockId))throw new CmsError(400,'Duplicate block.');seen.add(blockId);
    if(b.type==='image')return {id:blockId,type:'image',media:media(b.media,publish)};
    if(b.type==='link')return {id:blockId,type:'link',text:text(b.text,300,'Link label',publish),url:url(b.url,publish)};
    if(b.type==='paragraph'||b.type==='heading'||b.type==='quote'||b.type==='list')return {id:blockId,type:b.type,text:text(b.text,b.type==='heading'?300:10000,'Block text',publish)};
    throw new CmsError(400,'Invalid content block.');
  });
  const cover=value.cover===null?null:media(value.cover,publish);
  const externalUrl=url(value.externalUrl,publish&&value.format==='Link');
  if(publish&&!blocks.length&&!cover&&!externalUrl)throw new CmsError(400,'Add some content before publishing.');
  if(JSON.stringify(blocks).length>140000)throw new CmsError(400,'Post content is too large.');
  return {title,summary,topic:value.topic as PostInput['topic'],format:value.format as PostInput['format'],status:value.status,blocks,cover,externalUrl};
}
function decode(row:Record<string,unknown>):CmsPost{
  return {id:String(row.id),slug:String(row.slug),title:String(row.title),summary:String(row.summary),topic:row.topic as CmsPost['topic'],format:row.format as CmsPost['format'],status:row.status as CmsPost['status'],blocks:JSON.parse(String(row.blocks)),cover:row.cover?JSON.parse(String(row.cover)):null,externalUrl:String(row.external_url),version:Number(row.version),createdAt:String(row.created_at),updatedAt:String(row.updated_at),publishedAt:row.published_at?String(row.published_at):null};
}
function publicOnly(post:CmsPost):PublicPost{
  const {status,version,createdAt,updatedAt,...published}=post;return published;
}
export function listAdminPosts(){return db().prepare('SELECT * FROM posts ORDER BY updated_at DESC').all().map(decode)}
export function listPublished(topic?:PostInput['topic']):PublicPost[]{
  const rows=topic?db().prepare("SELECT * FROM posts WHERE status='published' AND topic=? ORDER BY published_at DESC").all(topic):db().prepare("SELECT * FROM posts WHERE status='published' ORDER BY published_at DESC").all();
  return rows.map(decode).map(publicOnly);
}
export function getPublished(slug:string):PublicPost|null{
  if(!/^[a-z0-9-]{1,100}$/.test(slug))return null;
  const row=db().prepare("SELECT * FROM posts WHERE slug=? AND status='published'").get(slug);
  return row?publicOnly(decode(row)):null;
}
export function getAdminPost(postId:string){const row=db().prepare('SELECT * FROM posts WHERE id=?').get(postId);return row?decode(row):null}
function slugFor(title:string){
  const base=title.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,70)||'entry';
  return base+'-'+randomUUID().slice(0,8);
}
export function savePost(raw:unknown):CmsPost{
  const body=object(raw),post=validate(body);
  const existingId=body.id===null||body.id===undefined?null:id(body.id);
  const expectedVersion=body.version;
  if(existingId&&(!Number.isSafeInteger(expectedVersion)||Number(expectedVersion)<1))throw new CmsError(400,'Missing post version.');
  return transaction(()=>{
    const existing=existingId?getAdminPost(existingId):null;
    if(existingId&&!existing)throw new CmsError(404,'Post not found.');
    if(existing&&existing.version!==expectedVersion)throw new CmsError(409,'This post was edited elsewhere. Reload before saving.');
    const mediaIds=new Set<string>();
    if(post.cover)mediaIds.add(post.cover.id);
    for(const block of post.blocks)if(block.type==='image')mediaIds.add(block.media.id);
    for(const mediaId of mediaIds)if(!db().prepare('SELECT 1 FROM media WHERE id=?').get(mediaId))throw new CmsError(400,'An attached image no longer exists.');
    const postId=existing?.id??randomUUID(),slug=existing?.slug??slugFor(post.title);
    const now=new Date().toISOString(),publishedAt=post.status==='published'?(existing?.publishedAt??now):null;
    const version=(existing?.version??0)+1;
    if(existing){
      db().prepare('UPDATE posts SET title=?,summary=?,topic=?,format=?,status=?,blocks=?,cover=?,external_url=?,version=?,updated_at=?,published_at=? WHERE id=?').run(post.title,post.summary,post.topic,post.format,post.status,JSON.stringify(post.blocks),post.cover?JSON.stringify(post.cover):null,post.externalUrl,version,now,publishedAt,postId);
    }else{
      db().prepare('INSERT INTO posts(id,slug,title,summary,topic,format,status,blocks,cover,external_url,version,created_at,updated_at,published_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(postId,slug,post.title,post.summary,post.topic,post.format,post.status,JSON.stringify(post.blocks),post.cover?JSON.stringify(post.cover):null,post.externalUrl,version,now,now,publishedAt);
    }
    db().prepare('DELETE FROM post_media WHERE post_id=?').run(postId);
    for(const mediaId of mediaIds)db().prepare('INSERT INTO post_media(post_id,media_id) VALUES(?,?)').run(postId,mediaId);
    return getAdminPost(postId)!;
  });
}
export function deletePost(raw:unknown){
  const value=object(raw),postId=id(value.id);
  if(!Number.isSafeInteger(value.version))throw new CmsError(400,'Missing post version.');
  transaction(()=>{
    const post=getAdminPost(postId);if(!post)throw new CmsError(404,'Post not found.');
    if(post.version!==value.version)throw new CmsError(409,'This post was edited elsewhere. Reload before deleting.');
    db().prepare('DELETE FROM posts WHERE id=?').run(postId);
  });
}
export function publicEntries(published:PublicPost[]):Entry[]{
  const cms=published.map((post):Entry=>({id:post.id,title:post.title,description:post.summary,topic:post.topic,type:post.format==='Link'?'Website':post.format==='Project'?'Project':'Post',href:post.format==='Link'&&post.externalUrl?post.externalUrl:postHref(post),external:post.format==='Link'&&Boolean(post.externalUrl)}));
  return [...cms,...archiveEntries.filter(entry=>entry.type!=='Draft')];
}
