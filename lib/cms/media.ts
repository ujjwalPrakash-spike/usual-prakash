import 'server-only';
import {randomUUID} from 'node:crypto';
import sharp from 'sharp';
import {db} from './db';
import {CmsError} from './errors';

export async function storeImage(input:Buffer){
  // Validate decoded image type, cap pixels, remove metadata and re-encode to a non-executable format.
  if(input.length>8*1024*1024)throw new CmsError(413,'Images must be under 8 MB.');
  let result:Awaited<ReturnType<typeof encodeImage>>;
  try{result=await encodeImage(input)}catch(error){if(error instanceof CmsError)throw error;throw new CmsError(400,'Could not decode the image. Use JPEG, PNG or WebP.')}
  const id=randomUUID();
  db().prepare('INSERT INTO media(id,bytes,mime,width,height,created_at) VALUES(?,?,?,?,?,?)').run(id,result.data,'image/webp',result.info.width,result.info.height,new Date().toISOString());
  return {id,width:result.info.width,height:result.info.height};
}
async function encodeImage(input:Buffer){
  const source=sharp(input,{limitInputPixels:32_000_000,failOn:'error',animated:false});
  const metadata=await source.metadata();
  if(!metadata.format||!['jpeg','png','webp'].includes(metadata.format)|| (metadata.pages??1)>1)throw new CmsError(400,'Use a still JPEG, PNG or WebP image.');
  return source.rotate().resize({width:1800,height:1800,fit:'inside',withoutEnlargement:true}).webp({quality:84}).toBuffer({resolveWithObject:true});
}
export function getImage(id:string,authorized:boolean){
  if(!/^[0-9a-f-]{36}$/.test(id))return null;
  const published=Boolean(db().prepare("SELECT 1 FROM post_media pm JOIN posts p ON p.id=pm.post_id WHERE pm.media_id=? AND p.status='published' LIMIT 1").get(id));
  if(!authorized&&!published)return null;
  const row=db().prepare('SELECT bytes,mime FROM media WHERE id=?').get(id);
  if(!row)return null;
  return {bytes:new Uint8Array(row.bytes as Uint8Array),mime:String(row.mime)};
}
