import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {getPublished,listPublished} from '@/lib/cms/posts';
import {postHref} from '@/lib/cms/schema';
import {rooms} from '@/lib/content';
import {PostContent} from '@/components/cms/PostContent';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const post=getPublished((await params).slug);return post?{title:post.title,description:post.summary}:{title:'Entry not found',robots:{index:false,follow:false}}}
export default async function Entry({params}:{params:Promise<{slug:string}>}){
  const post=getPublished((await params).slug);if(!post)notFound();
  const room=rooms.find(room=>room.name===post.topic)!;
  const next=listPublished(post.topic).find(item=>item.id!==post.id);
  return <article className="org-page org-article"><div className="article-wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / <Link href={room.href}>{room.name}</Link></div>
    {post.publishedAt&&<time className="cms-publish-date" dateTime={post.publishedAt}>{new Intl.DateTimeFormat('en-IN',{dateStyle:'long',timeZone:'Asia/Kolkata'}).format(new Date(post.publishedAt))}</time>}
    <PostContent post={post}/>
    <nav className="article-nav" aria-label="More entries"><Link href={room.href}>← {room.name}</Link>{next&&<Link href={postHref(next)}>{next.title} →</Link>}</nav>
  </div></article>
}
