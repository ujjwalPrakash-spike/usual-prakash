import Link from 'next/link';
import {listPublished} from '@/lib/cms/posts';
import {postHref,type Topic} from '@/lib/cms/schema';
export function PostList({topic='Writing',empty='No posts published yet.',excludeLinks=false}:{topic?:Topic;empty?:string;excludeLinks?:boolean}){
  const posts=listPublished(topic).filter(post=>!excludeLinks||post.format!=='Link');
  if(!posts.length)return <p>{empty}</p>;
  return <div className="writing-list">{posts.map(post=><Link key={post.id} href={postHref(post)}><span>{post.format}</span><h3>{post.title}</h3><p>{post.summary}</p><span className="writing-arrow" aria-hidden="true">↗</span></Link>)}</div>;
}
