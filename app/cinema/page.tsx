import type {Metadata} from 'next';
import {art,resources} from '@/lib/content';
import {Picture} from '@/components/Picture';
import {PageIntro,NextRoom,ResourceRow} from '@/components/RoomElements';
export const metadata:Metadata={title:'The screening room'};
export default function Cinema(){
  return <div className="route-page cinema-page">
    <div className="screening-hero wrap"><PageIntro label="Screening room" title="House lights down." description="Two hours of somebody else's reality, then that strange walk back into the world."/><div className="screen-frame"><Picture asset={art.cinema} priority sizes="(max-width:720px) 100vw, 70vw"/></div><div className="screening-ticket"><span>Screening room</span><strong>Admit<br/>one.</strong><span>No particular film. All the feelings.</span></div></div>
    <section className="wrap cinema-notes"><div><span className="small-label">The film notebook</span><h2>After the credits.</h2><p>Consider this a place for future film notes: the frames that stay with you, stories that change the way you see things, and the films worth revisiting. Film notes will grow here as the collection grows.</p></div><div className="cinema-resource"><span className="small-label">Worth exploring</span>{resources.filter(r=>r.category==='Watch').map(r=><ResourceRow key={r.url} resource={r}/>)}</div></section>
    <div className="wrap"><NextRoom href="/garage" label="The garage" description="From moving pictures to moving machines."/></div>
  </div>
}
