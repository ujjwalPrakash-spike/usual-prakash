import {mediaHref,safeExternalUrl,type PostInput,type MediaRef} from '@/lib/cms/schema';

function ImageBlock({media}:{media:MediaRef}){
  return <figure className="post-media"><img src={mediaHref(media)} alt={media.alt} loading="lazy"/>{media.caption&&<figcaption>{media.caption}</figcaption>}</figure>
}
export function PostContent({post}:{post:Pick<PostInput,'title'|'summary'|'topic'|'format'|'cover'|'blocks'|'externalUrl'>}){
  const external=safeExternalUrl(post.externalUrl);
  return <>
    <header className="org-article-header"><p className="article-type">{post.topic} · {post.format}</p><h1>{post.title||'Untitled draft'}</h1>{post.summary&&<p className="article-intro">{post.summary}</p>}</header>
    {post.cover&&<ImageBlock media={post.cover}/>}
    <div className="article-prose post-prose">{post.blocks.map(block=>{
      if(block.type==='image')return <ImageBlock key={block.id} media={block.media}/>;
      if(block.type==='heading')return <h2 key={block.id}>{block.text}</h2>;
      if(block.type==='quote')return <blockquote key={block.id}>{block.text}</blockquote>;
      if(block.type==='list')return <ul key={block.id}>{block.text.split('\n').filter(line=>line.trim()).map((line,index)=><li key={index}>{line}</li>)}</ul>;
      if(block.type==='link'){const valid=safeExternalUrl(block.url);return valid?<p key={block.id}><a href={valid} target="_blank" rel="noopener noreferrer">{block.text||valid} ↗</a></p>:null}
      return <p key={block.id}>{block.text}</p>;
    })}</div>
    {external&&<a className="post-external" href={external} target="_blank" rel="noopener noreferrer">{post.format==='Link'?'Visit website':'View external link'} ↗</a>}
  </>
}
