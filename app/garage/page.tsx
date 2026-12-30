import type {Metadata} from 'next';
import {art,resources} from '@/lib/content';
import {Picture} from '@/components/Picture';
import {PageIntro,ResourceRow,NextRoom} from '@/components/RoomElements';
export const metadata:Metadata={title:'The garage'};
export default function Garage(){
  return <div className="route-page garage-page"><div className="wrap">
    <div className="garage-top"><PageIntro label="The garage" title="Going in circles." description="Racing, roads, beautiful machines and an inexplicable desire for one more lap."/><span className="garage-aside">A slow website about fast things.</span></div>
    <div className="garage-contact-strip" aria-label="A motoring contact sheet"><Picture asset={art.cars} className="garage-cover" priority sizes="(max-width:720px) 100vw, 60vw"/><Picture asset={art.racing} className="garage-cover racing-print" sizes="(max-width:720px) 80vw, 34vw"/></div>
    <div className="garage-spread"><Picture asset={art.road}/><div><span className="small-label">The obsession</span><h2>One more lap.</h2><p>The appeal of racing isn't just speed. It's the endlessly repeatable pursuit of precision: a little less hesitation, a better line, a corner understood slightly differently.</p><div className="garage-resource">{resources.filter(r=>r.category==='Drive').map(r=><ResourceRow key={r.url} resource={r}/>)}</div></div></div>
    <NextRoom href="/workbench" label="The workbench" description="Another kind of going in circles."/>
  </div></div>
}
