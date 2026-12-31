'use client';
import Link from 'next/link';
import Image from 'next/image';
import {useState} from 'react';
import {art} from '@/lib/content';

const works=[art.print,art.blossom,art.poem];
export function ArtSpotlight(){
  const [slide,setSlide]=useState({index:0,previous:-1});
  const select=(index:number)=>setSlide(s=>s.index===index?s:{index,previous:s.index});
  const step=(direction:number)=>setSlide(s=>({index:(s.index+direction+works.length)%works.length,previous:s.index}));
  const current=works[slide.index];
  return <section className="art-spotlight" aria-label="Featured artwork" onKeyDown={e=>{if((e.key==='ArrowRight'||e.key==='ArrowLeft')&&e.target instanceof HTMLButtonElement){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}}>
    <div className="spotlight-stage">{works.map((work,index)=><div className={'spotlight-layer '+(index===slide.index?'chapter-current':index===slide.previous?'chapter-previous':'chapter-hidden')} aria-hidden={slide.index!==index} key={work.src}><Image src={work.src} width={work.width} height={work.height} alt={work.alt} sizes="(max-width:760px) 95vw, 57vw" loading="eager"/></div>)}</div>
    <div className="spotlight-info">
      <div key={slide.index} className="spotlight-caption" aria-live="polite"><h2>{current.title}</h2><a href={current.source} target="_blank" rel="noopener noreferrer">{current.credit} ↗</a></div>
      <div className="spotlight-thumbs" aria-label="Select artwork">{works.map((work,index)=><button key={work.src} type="button" aria-label={'Select '+work.title} aria-pressed={slide.index===index} onClick={()=>select(index)}><Image src={work.src} width={work.width} height={work.height} alt="" sizes="100px"/></button>)}</div>
      <div className="spotlight-controls"><button type="button" aria-label="Previous artwork" onClick={()=>step(-1)}>←</button><span>{slide.index+1} / {works.length}</span><button type="button" aria-label="Next artwork" onClick={()=>step(1)}>→</button></div>
      <Link href="#prints" className="spotlight-jump">View the collection ↓</Link>
    </div>
  </section>
}
