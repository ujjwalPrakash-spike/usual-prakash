'use client';
import {useState, useRef, type KeyboardEvent} from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {art, type Asset} from '@/lib/content';

type Frame={label:string;heading:string;description:string;href:string;asset:Asset;position?:string};
const frames:Frame[]=[
  {label:'Cinema',heading:'After the credits.',description:'Films, feelings, and the walk home.',href:'/cinema',asset:art.cinema,position:'50% 52%'},
  {label:'Racing',heading:'One more lap.',description:'Going nowhere very, very quickly.',href:'/garage',asset:art.racing,position:'50% 56%'},
  {label:'Notebook',heading:'The beautifully unimportant.',description:'Thoughts with no particular deadline.',href:'/notebook',asset:art.road,position:'50% 58%'},
  {label:'Software',heading:'Making stuff.',description:'Things that did not need to exist.',href:'/workbench',asset:art.desk,position:'50% 63%'},
  {label:'Image archive',heading:'Look a little longer.',description:'A collection of light, color and quiet.',href:'/frames',asset:art.dusk,position:'50% 59%'},
  {label:'Web discoveries',heading:'Down the rabbit hole.',description:'Good corners of the peculiar internet.',href:'/shelf',asset:art.print,position:'50% 50%'},
];
export function EditorialReel(){
  const [active,setActive]=useState(0);
  const buttons=useRef<Array<HTMLButtonElement|null>>([]);
  const frame=frames[active];
  const step=(offset:number,focus=false)=>{
    const next=(active+offset+frames.length)%frames.length;
    setActive(next);if(focus)buttons.current[next]?.focus();
  };
  const handleKeys=(event:KeyboardEvent)=>{
    let next:number|undefined;
    if(event.key==='ArrowRight')next=(active+1)%frames.length;
    if(event.key==='ArrowLeft')next=(active+frames.length-1)%frames.length;
    if(event.key==='Home')next=0;
    if(event.key==='End')next=frames.length-1;
    if(next!==undefined){event.preventDefault();setActive(next);buttons.current[next]?.focus()}
  };
  return <section className="editorial-reel" aria-label="Explore the anthology">
    <div className="reel-stage" id="reel-stage">
      <div className="reel-picture" key={frame.href}>
        <Image src={frame.asset.src} alt={frame.asset.alt} width={frame.asset.width} height={frame.asset.height}
          sizes="(max-width:720px) 100vw, 92vw" priority={active===0} style={{objectPosition:frame.position}}/>
      </div>
      <div className="reel-topline"><span>{frame.label}</span><span>{String(active+1).padStart(2,'0')} / {String(frames.length).padStart(2,'0')}</span></div>
      <div className="reel-story" key={frame.label}>
        <h2>{frame.heading}</h2><p>{frame.description}</p>
        <Link href={frame.href} className="reel-open">Open {frame.label.toLowerCase()} <span aria-hidden="true">↗</span></Link>
      </div>
      <div className="reel-paging"><button type="button" aria-label="Previous chapter" onClick={()=>step(-1)}>←</button><button type="button" aria-label="Next chapter" onClick={()=>step(1)}>→</button></div>
    </div>
    <div className="reel-caption"><span>Choose a frame to explore</span><a href={frame.asset.source} target="_blank" rel="noopener noreferrer">{frame.asset.credit} ↗</a></div>
    <div className="contact-sheet" role="group" aria-label="Chapter selector" onKeyDown={handleKeys}>
      {frames.map((item,i)=><button key={item.href} ref={element=>{buttons.current[i]=element}} type="button" className={'contact-frame '+(active===i?'is-current':'')} aria-pressed={active===i} aria-controls="reel-stage" onClick={()=>setActive(i)}>
        <span className="contact-thumb"><Image src={item.asset.src} alt="" width={item.asset.width} height={item.asset.height} sizes="(max-width:720px) 28vw, 14vw" style={{objectPosition:item.position}}/></span>
        <span className="contact-label">{item.label}<span aria-hidden="true">{active===i?'●':'↗'}</span></span>
      </button>)}
    </div>
    <span className="sr-only" aria-live="polite">{frame.label}. {frame.heading} {frame.description}</span>
  </section>
}
