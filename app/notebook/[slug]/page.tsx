import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {notes,rooms} from '@/lib/content';
export function generateStaticParams(){return notes.map(n=>({slug:n.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const note=notes.find(n=>n.slug===slug);return {title:note?.title??'Writing'};}
export default async function Note({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params;const note=notes.find(n=>n.slug===slug);if(!note)notFound();
  const topic=note.topic??'Writing'; const room=rooms.find(item=>item.name===topic)!;
  const related=notes.filter(item=>(item.topic??'Writing')===topic&&item.status===note.status);const next=related[related.indexOf(note)+1];
  return <article className="org-page org-article"><div className="article-wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / <Link href={room.href}>{topic}</Link>{note.status==='draft'?' / Draft':''}</div>
    <header className="org-article-header"><p className="article-type">{note.kind}{note.status==='draft'?' · Sample post':''}</p><h1>{note.title}</h1><p className="article-intro">{note.intro}</p></header>
    <div className="article-prose">{note.kind==='List'?<ul>{note.body.map((p,i)=><li key={i}>{p}</li>)}</ul>:note.body.map((p,i)=><p key={i}>{p}</p>)}</div>
    {note.status==='draft'&&<p className="draft-disclosure">Sample writing for testing the post layout, not an entry written by Ujjwal.</p>}
    <nav className="article-nav" aria-label="More writing"><Link href={room.href}>← {topic}</Link>{next&&<Link href={'/notebook/'+next.slug}>Next: {next.title} →</Link>}</nav>
  </div></article>
}
