import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import {notes} from '@/lib/content';
import {Picture} from '@/components/Picture';
export function generateStaticParams(){return notes.map(n=>({slug:n.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const note=notes.find(n=>n.slug===slug);return {title:note?.title??'Notebook'};}
export default async function Note({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const note=notes.find(n=>n.slug===slug);if(!note)notFound();
  const idx=notes.indexOf(note); const next=notes[(idx+1)%notes.length];
  return <article className={'note-article '+note.accent}><div className="article-wrap">
    <div className="page-crumb"><Link href="/">The room</Link><span>/</span><Link href="/notebook">Notebook</Link><span>/</span><span>Draft</span></div>
    <p className="small-label">{note.kind} · Illustrative draft</p><h1>{note.title}</h1><p className="article-intro">{note.intro}</p>
    {note.image&&<Picture asset={note.image} priority sizes="(max-width: 720px) 100vw, 680px"/>}
    <div className="article-prose">{note.kind==='List'?<ul>{note.body.map((p,i)=><li key={i}>{p}</li>)}</ul>:note.body.map((p,i)=><p key={i}>{p}</p>)}</div>
    <p className="draft-disclosure">This first-edition entry is sample writing, awaiting the author's own words.</p>
    <div className="article-nav"><Link href="/notebook">All notes</Link><Link href={'/notebook/'+next.slug}>Next: {next.title} →</Link></div>
  </div></article>
}
