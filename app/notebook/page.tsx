import type { Metadata } from 'next';
import Link from 'next/link';
import { art,notes } from '@/lib/content';
import { Picture } from '@/components/Picture';
import { PageIntro,NextRoom } from '@/components/RoomElements';
import { Reveal } from '@/components/Motion';
export const metadata:Metadata={title:'The notebook'};
export default function Notebook(){
  return <div className="route-page notebook-page">
    <div className="wrap notebook-top">
      <PageIntro label="The notebook" title="Write it down." description="A place for half-formed thoughts, observations, soft little feelings, and the occasional reasonably coherent idea."/>
      <Picture asset={art.poem} className="notebook-photo" priority sizes="(max-width: 720px) 45vw, 23vw"/>
    </div>
    <section className="wrap notebook-content">
      <Reveal className="notebook-paper"><div className="paper-head"><span>The first page</span><span>Draft collection</span></div><h2>No grand thesis.</h2><p>Just a collection of the things that would otherwise disappear somewhere between the Notes app and the end of the day.</p><div className="paper-sign">– Ujjwal</div></Reveal>
      <div className="notebook-list"><span className="small-label">From the notebook · illustrative drafts</span>{notes.map((note,index)=><Link href={'/notebook/'+note.slug} className={'note-row '+note.accent} key={note.slug}><span className="note-index" aria-hidden="true">{String(index+1).padStart(2,'0')}</span><div><small>{note.kind} · Draft</small><h2>{note.title}</h2><p>{note.intro}</p></div><span aria-hidden="true">→</span></Link>)}</div>
    </section><div className="wrap"><NextRoom href="/shelf" label="The shelf" description="Things worth finding on the internet."/></div>
  </div>
}
