'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect,useMemo,useState,type ChangeEvent} from 'react';
import {emptyPost,formats,topics,postHref,mediaHref,type CmsPost,type PostInput,type Block,type MediaRef,type PostStatus} from '@/lib/cms/schema';
import {PostContent} from './PostContent';

type EditPost=PostInput&{id?:string;slug?:string;version?:number};
const draftFrom=(post:CmsPost):EditPost=>({id:post.id,slug:post.slug,version:post.version,title:post.title,summary:post.summary,topic:post.topic,format:post.format,status:post.status,blocks:post.blocks,cover:post.cover,externalUrl:post.externalUrl});
const blockLabels:Record<Block['type'],string>={paragraph:'Paragraph',heading:'Heading',quote:'Quote',list:'List',image:'Image',link:'Link'};
const dateLabel=(date:string)=>new Intl.DateTimeFormat('en-IN',{dateStyle:'medium'}).format(new Date(date));
async function request(url:string,options:RequestInit){
  const response=await fetch(url,options);
  let body:Record<string,unknown>={};
  try{body=await response.json()}catch{}
  if(!response.ok)throw new Error(typeof body.error==='string'?body.error:'Request failed. Please try again.');
  return body;
}
function MediaFields({media,onChange,onRemove}:{media:MediaRef;onChange:(value:MediaRef)=>void;onRemove:()=>void}){
  return <div className="cms-image-fields"><img src={mediaHref(media)} alt={media.alt||'Uploaded image preview'}/><div><label>Image description <input value={media.alt} maxLength={300} onChange={e=>onChange({...media,alt:e.target.value})} placeholder="Describe the image for accessibility"/></label><label>Caption <input value={media.caption} maxLength={500} onChange={e=>onChange({...media,caption:e.target.value})} placeholder="Optional caption or credit"/></label><button type="button" className="cms-text-link danger" onClick={onRemove}>Remove image</button></div></div>
}

export function AdminStudio({initialPosts}:{initialPosts:CmsPost[]}){
  const router=useRouter();
  const [posts,setPosts]=useState(initialPosts);
  const [edit,setEdit]=useState<EditPost>(()=>emptyPost());
  const [baseline,setBaseline]=useState(()=>JSON.stringify(emptyPost()));
  const [filter,setFilter]=useState<'all'|PostStatus>('all');
  const [query,setQuery]=useState('');
  const [preview,setPreview]=useState(false);
  const [busy,setBusy]=useState(false);
  const [notice,setNotice]=useState('');
  const [error,setError]=useState('');
  const dirty=JSON.stringify(edit)!==baseline;
  const existing=posts.find(post=>post.id===edit.id);
  const visible=useMemo(()=>posts.filter(post=>(filter==='all'||post.status===filter)&&[post.title,post.topic,post.format].join(' ').toLowerCase().includes(query.toLowerCase().trim())),[posts,filter,query]);
  useEffect(()=>{
    if(!dirty)return;
    const before=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue=''};
    window.addEventListener('beforeunload',before);return()=>window.removeEventListener('beforeunload',before);
  },[dirty]);
  const update=(patch:Partial<EditPost>)=>setEdit(current=>({...current,...patch}));
  const select=(post?:CmsPost)=>{
    if(busy)return;if(dirty&&!window.confirm('Discard unsaved changes?'))return;
    const value=post?draftFrom(post):emptyPost();setEdit(value);setBaseline(JSON.stringify(value));setPreview(false);setError('');setNotice('');
  };
  const save=async(status:PostStatus)=>{
    if(busy)return;
    if(existing?.status==='published'&&status==='draft'&&!window.confirm('Unpublish this entry? It will disappear from the public website.'))return;
    setBusy(true);setError('');setNotice('');
    try{
      const body={...edit,status};
      const result=await request('/api/cms/posts',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      const post=result.post as CmsPost;const next=draftFrom(post);
      setPosts(previous=>[post,...previous.filter(item=>item.id!==post.id)]);
      setEdit(next);setBaseline(JSON.stringify(next));setNotice(status==='published'?'Published on the website.':'Draft saved privately.');
    }catch(error){setError(error instanceof Error?error.message:'Could not save.')}finally{setBusy(false)}
  };
  const remove=async()=>{
    if(!existing||busy||!window.confirm('Permanently delete this entry? This cannot be undone without a backup.'))return;
    setBusy(true);setError('');setNotice('');
    try{
      await request('/api/cms/posts',{method:'DELETE',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:existing.id,version:existing.version})});
      setPosts(previous=>previous.filter(item=>item.id!==existing.id));const value=emptyPost();setEdit(value);setBaseline(JSON.stringify(value));setNotice('Entry deleted.');setPreview(false);
    }catch(error){setError(error instanceof Error?error.message:'Could not delete.')}finally{setBusy(false)}
  };
  const logout=async()=>{
    if(dirty&&!window.confirm('Sign out and discard unsaved changes?'))return;
    setBusy(true);setError('');
    try{await request('/api/cms/logout',{method:'POST'});router.refresh()}catch(error){setError(error instanceof Error?error.message:'Could not sign out.');setBusy(false)}
  };
  const upload=async(file:File,placement:'cover'|'block')=>{
    if(busy)return;
    if(file.size>8*1024*1024){setError('Images must be under 8 MB.');return}
    setBusy(true);setError('');setNotice('');
    try{
      const form=new FormData();form.append('image',file);
      const body=await request('/api/cms/upload',{method:'POST',body:form});
      const result=body.media as {id:string};
      const media={id:result.id,alt:'',caption:''};
      setEdit(current=>placement==='cover'?{...current,cover:media}:{...current,blocks:[...current.blocks,{id:crypto.randomUUID(),type:'image',media}]});
      setNotice('Image uploaded. Add its description before publishing.');
    }catch(error){setError(error instanceof Error?error.message:'Upload failed.')}finally{setBusy(false)}
  };
  const fileChange=(event:ChangeEvent<HTMLInputElement>,placement:'cover'|'block')=>{
    const file=event.target.files?.[0];event.target.value='';if(file)void upload(file,placement);
  };
  const add=(type:Exclude<Block['type'],'image'>)=>{
    setEdit(current=>({...current,blocks:[...current.blocks,type==='link'?{id:crypto.randomUUID(),type,text:'',url:''}:{id:crypto.randomUUID(),type,text:''}]}));
  };
  const changeBlock=(block:Block)=>setEdit(current=>({...current,blocks:current.blocks.map(item=>item.id===block.id?block:item)}));
  const deleteBlock=(id:string)=>setEdit(current=>({...current,blocks:current.blocks.filter(item=>item.id!==id)}));
  const move=(index:number,amount:number)=>setEdit(current=>{
    const blocks=[...current.blocks],target=index+amount;
    if(target<0||target>=blocks.length)return current;
    [blocks[index],blocks[target]]=[blocks[target],blocks[index]];return {...current,blocks}
  });
  return <div className="cms-shell cms-studio">
    <header className="cms-topbar"><Link href="/" className="cms-wordmark" onClick={event=>{if(dirty&&!window.confirm('Leave the studio and discard unsaved changes?'))event.preventDefault()}}>usual<span>_</span><em>prakash.</em></Link><span className="cms-studio-label">Private studio</span><div><Link href="/" target="_blank" rel="noopener noreferrer">View site ↗</Link><button type="button" onClick={logout} disabled={busy}>Sign out</button></div></header>
    <div className="cms-workspace">
      <aside className="cms-sidebar"><div className="cms-side-heading"><h1>Entries</h1><button type="button" className="cms-primary" disabled={busy} onClick={()=>select()}>＋ New</button></div>
        <div className="cms-summary"><span><b>{posts.filter(p=>p.status==='published').length}</b> Published</span><span><b>{posts.filter(p=>p.status==='draft').length}</b> Drafts</span></div>
        <label className="sr-only" htmlFor="cms-search">Search posts</label><input id="cms-search" type="search" className="cms-search" value={query} onChange={event=>setQuery(event.target.value)} placeholder="Find an entry…"/>
        <div className="cms-list-filters" role="group" aria-label="Entry status">{(['all','draft','published'] as const).map(status=><button type="button" key={status} aria-pressed={filter===status} onClick={()=>setFilter(status)}>{status==='all'?'All':status==='draft'?'Drafts':'Published'}</button>)}</div>
        <div className="cms-entry-list">{visible.length?visible.map(post=><button type="button" key={post.id} disabled={busy} className={edit.id===post.id?'selected':''} onClick={()=>select(post)}><span className="cms-entry-category">{post.topic} · {post.format}</span><strong>{post.title}</strong><span className="cms-entry-foot"><span className={'cms-status '+post.status}>{post.status}</span><span>{dateLabel(post.updatedAt)}</span></span></button>):<p>No entries here yet.</p>}</div>
      </aside>
      <section className="cms-editor" aria-label="Entry editor">
        <div className="cms-editor-top"><div><span className={'cms-status '+(existing?.status??'draft')}>{existing?.status??'New entry'}</span><span className="cms-dirty">{dirty?'Unsaved changes':existing?'Saved':''}</span></div><div className="cms-tabs"><button type="button" aria-pressed={!preview} onClick={()=>setPreview(false)}>Edit</button><button type="button" aria-pressed={preview} onClick={()=>setPreview(true)}>Preview</button></div></div>

        {preview?<div className="cms-preview"><PostContent post={edit}/></div>:<fieldset disabled={busy} className="cms-edit-fields">
          <label className="cms-title-label" htmlFor="cms-title">Title</label><input id="cms-title" className="cms-entry-title" value={edit.title} maxLength={180} onChange={event=>update({title:event.target.value})} placeholder="Give it a title"/>
          <div className="cms-field-pair"><label>Category<select aria-label="Category" value={edit.topic} onChange={event=>update({topic:event.target.value as PostInput['topic']})}>{topics.map(topic=><option key={topic}>{topic}</option>)}</select></label><label>Format<select aria-label="Format" value={edit.format} onChange={event=>update({format:event.target.value as PostInput['format']})}>{formats.map(format=><option key={format}>{format}</option>)}</select></label></div>
          <label>Summary<textarea value={edit.summary} rows={3} maxLength={600} onChange={event=>update({summary:event.target.value})} placeholder="A short description for the homepage and archive."/></label>
          <label>{edit.format==='Link'?'Website URL':'External URL (optional)'}<input type="url" value={edit.externalUrl} maxLength={2048} onChange={event=>update({externalUrl:event.target.value})} placeholder="https://…"/></label>
          <section className="cms-field-section"><h2>Cover photo</h2>{edit.cover?<MediaFields media={edit.cover} onChange={cover=>update({cover})} onRemove={()=>update({cover:null})}/>:<label className="cms-upload">＋ Upload cover <input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>fileChange(e,'cover')}/><small>JPEG, PNG or WebP · up to 8 MB</small></label>}</section>
          <section className="cms-field-section"><h2>Content</h2><p className="cms-hint">Add paragraphs, headings, lists, quotes, photos or links. Arrange blocks in any order.</p>
            <div className="cms-blocks">{edit.blocks.map((block,index)=><div className="cms-block" key={block.id}><div className="cms-block-head"><span>{blockLabels[block.type]}</span><div><button type="button" title="Move up" aria-label={'Move block '+(index+1)+' up'} disabled={index===0} onClick={()=>move(index,-1)}>↑</button><button type="button" title="Move down" aria-label={'Move block '+(index+1)+' down'} disabled={index===edit.blocks.length-1} onClick={()=>move(index,1)}>↓</button><button type="button" aria-label={'Remove block '+(index+1)} onClick={()=>deleteBlock(block.id)}>×</button></div></div>
              {block.type==='image'?<MediaFields media={block.media} onChange={media=>changeBlock({...block,media})} onRemove={()=>deleteBlock(block.id)}/>:block.type==='link'?<div className="cms-field-pair"><label>Link label<input value={block.text} maxLength={300} onChange={e=>changeBlock({...block,text:e.target.value})}/></label><label>Link URL<input value={block.url} type="url" maxLength={2048} onChange={e=>changeBlock({...block,url:e.target.value})}/></label></div>:<textarea aria-label={blockLabels[block.type]+' '+(index+1)} rows={block.type==='heading'?2:4} maxLength={block.type==='heading'?300:10000} value={block.text} onChange={e=>changeBlock({...block,text:e.target.value})} placeholder={block.type==='list'?'One item per line':block.type==='heading'?'Section heading':'Write here…'}/>}
            </div>)}</div>
            <div className="cms-add-blocks" aria-label="Add content block">{(['paragraph','heading','quote','list','link'] as const).map(type=><button type="button" key={type} disabled={edit.blocks.length>=60} onClick={()=>add(type)}>＋ {blockLabels[type]}</button>)}<label>＋ Image<input disabled={edit.blocks.length>=60} type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>fileChange(e,'block')}/></label></div>
          </section>
        </fieldset>}
        <div className="cms-savebar">{(notice||error)&&<div className="cms-feedback" aria-live="polite">{notice&&<p className="cms-notice">{notice}</p>}{error&&<p className="cms-error" role="alert">{error}</p>}</div>}<div>{existing&&<button type="button" className="cms-text-link danger" disabled={busy} onClick={remove}>Delete</button>}{existing?.status==='published'&&<Link href={postHref(existing)} target="_blank" rel="noopener noreferrer" className="cms-text-link">View published ↗</Link>}</div><div>{existing?.status==='published'?<button type="button" className="cms-secondary" disabled={busy} onClick={()=>save('draft')}>Unpublish</button>:<button type="button" className="cms-secondary" disabled={busy} onClick={()=>save('draft')}>Save draft</button>}<button type="button" className="cms-primary" disabled={busy} onClick={()=>save('published')}>{busy?'Working…':existing?.status==='published'?'Save changes':'Publish →'}</button></div></div>
      </section>
    </div>
  </div>
}
