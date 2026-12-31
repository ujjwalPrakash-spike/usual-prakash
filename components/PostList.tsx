import Link from 'next/link';
import {notes,type Note} from '@/lib/content';

export function PostList({topic='Writing',status='published',empty='No posts published yet.'}:{topic?:NonNullable<Note['topic']>;status?:Note['status'];empty?:string}){
  const posts=notes.filter(note=>(note.topic??'Writing')===topic&&note.status===status);
  if(!posts.length)return <p>{empty}</p>;
  return <div className="writing-list">{posts.map(note=><Link key={note.slug} href={'/notebook/'+note.slug}><span>{note.kind}{status==='draft'?' · Draft':''}</span><h3>{note.title}</h3><p>{note.intro}</p><span className="writing-arrow" aria-hidden="true">↗</span></Link>)}</div>;
}
