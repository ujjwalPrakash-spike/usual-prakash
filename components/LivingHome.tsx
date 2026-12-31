'use client';
import Image from 'next/image';
import Link from 'next/link';
import {useCallback,useEffect,useRef,useState} from 'react';
import {art,rooms,type Asset} from '@/lib/content';

const chapters=[
  {key:'writing',title:'Writing',sub:'Diary, essays and short thoughts.',image:undefined},
  {key:'movies',title:'Movies',sub:'Film reviews, watchlists and thoughts.',image:art.cinema},
  {key:'racing',title:'Racing',sub:'Sim racing, cars and circuits.',image:art.racing},
  {key:'software',title:'Software',sub:'Side projects and things I build.',image:undefined},
  {key:'art',title:'Art',sub:'Art and photographs worth looking at.',image:art.print},
  {key:'links',title:'Links',sub:'Good things from around the web.',image:undefined},
] satisfies {key:string;title:string;sub:string;image?:Asset}[];
const INTERVAL=6000;

function ChapterVisual({index}:{index:number}){
  const chapter=chapters[index];
  if(chapter.image)return <Image src={chapter.image.src} width={chapter.image.width} height={chapter.image.height} alt={chapter.image.alt} sizes="(max-width:800px) 96vw, 61vw" loading="eager" priority={index===4}/>;
  if(chapter.key==='writing')return <div className="chapter-writing"><div className="chapter-paper"><span>usual_prakash</span><strong>Dear<br/><em>diary.</em></strong><div className="paper-rules" aria-hidden="true"><i/><i/><i/></div></div></div>;
  if(chapter.key==='software')return <div className="chapter-software"><div className="code-window"><div><i/><i/><i/><span>usual-prakash.tsx</span></div><pre><span>export default</span>{' function '}<b>Home</b>{'() {\n  ' }<span>return</span>{' (\n    <SomethingFun />\n  );\n}'}</pre><strong aria-hidden="true">u<span>_</span>p.</strong></div></div>;
  return <div className="chapter-links"><span>Good links.</span><div><i>neal.fun</i><i>The Pudding</i><i>Codrops</i></div></div>;
}

export function LivingHome(){
  const [selection,setSelection]=useState({index:4,previous:-1,serial:0});
  const [playing,setPlaying]=useState(true);
  const [reduced,setReduced]=useState(false);
  const [hovering,setHovering]=useState(false);
  const [focused,setFocused]=useState(false);
  const [visible,setVisible]=useState(true);
  const [tabVisible,setTabVisible]=useState(true);
  const stage=useRef<HTMLElement>(null);
  const hoverTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const select=useCallback((index:number)=>setSelection(s=>index===s.index?s:{index,previous:s.index,serial:s.serial+1}),[]);
  const step=useCallback((direction:number)=>setSelection(s=>({index:(s.index+direction+chapters.length)%chapters.length,previous:s.index,serial:s.serial+1})),[]);
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)');
    const update=()=>setReduced(media.matches);
    update();media.addEventListener('change',update);
    const check=()=>setTabVisible(!document.hidden);check();document.addEventListener('visibilitychange',check);
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.15});
    if(stage.current)observer.observe(stage.current);
    return()=>{media.removeEventListener('change',update);document.removeEventListener('visibilitychange',check);observer.disconnect();if(hoverTimer.current)clearTimeout(hoverTimer.current)};
  },[]);
  const auto=playing&&!reduced&&!hovering&&!focused&&visible&&tabVisible;
  useEffect(()=>{if(!auto)return;const timer=setTimeout(()=>step(1),INTERVAL);return()=>clearTimeout(timer)},[auto,selection.serial,step]);
  const current=chapters[selection.index];
  const room=rooms[selection.index];
  const stopHover=()=>{if(hoverTimer.current){clearTimeout(hoverTimer.current);hoverTimer.current=null}};
  return <section className="living-home" ref={stage} data-topic={current.key}
    onPointerLeave={()=>{setHovering(false);stopHover()}}
    onFocusCapture={e=>setFocused(!((e.target as HTMLElement).closest(".stage-controls")))} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false)}}
    onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){if(e.target instanceof HTMLAnchorElement||e.target instanceof HTMLButtonElement){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}}}>
    <div className="wrap living-wrap">
      <div className="living-masthead">
        <h1 className="living-title"><span><span>usual<span className="living-underscore">_</span></span></span><span><em>prakash.</em></span></h1>
        <div className="living-intro"><p>Hi, I’m Ujjwal.<br className="desktop-break"/> A personal space for everything I like.</p><Link href="/about">About me <span aria-hidden="true">↗</span></Link></div>
      </div>
      <div className="living-grid">
        <div className="living-feature">
          <div className="living-stage" onPointerEnter={e=>{if(e.pointerType==='mouse')setHovering(true)}} onPointerLeave={()=>setHovering(false)}>
            {chapters.map((chapter,index)=><div key={chapter.key} aria-hidden={index!==selection.index} className={'chapter-visual '+(index===selection.index?'chapter-current':index===selection.previous?'chapter-previous':'chapter-hidden')} data-chapter={chapter.key}><ChapterVisual index={index}/></div>)}
            <Link className="stage-open" href={room.href} aria-label={'Explore '+room.name}><span key={current.key}>{room.name}</span><span aria-hidden="true">↗</span></Link>
            <div className="stage-index" aria-hidden="true">{String(selection.index+1).padStart(2,'0')} / 06</div>
          </div>
          <div className="stage-caption">
            {current.image?<a href={current.image.source} target="_blank" rel="noopener noreferrer">{current.image.credit} ↗</a>:<span>{current.sub}</span>}
            <div className="stage-controls" aria-label="Featured topic controls">
              <button type="button" aria-label="Previous topic" onClick={()=>step(-1)}>←</button>
              {!reduced&&<button type="button" aria-label={playing?'Pause rotation':'Play rotation'} onClick={()=>setPlaying(v=>!v)}>{playing?<span className="pause-icon" aria-hidden="true"><i/><i/></span>:<span className="play-icon" aria-hidden="true"/>}</button>}
              <button type="button" aria-label="Next topic" onClick={()=>step(1)}>→</button>
            </div>
          </div>
        </div>
        <div className="living-directory">
          <div className="living-directory-head"><h2>Explore</h2><Link href="/posts">All entries <span aria-hidden="true">↗</span></Link></div>
          <div className="chapter-list">
            {rooms.map((topic,index)=><div className={'chapter-row '+(index===selection.index?'is-selected':'')} key={topic.href} onPointerEnter={e=>{if(e.pointerType==='mouse'){setHovering(true);stopHover();hoverTimer.current=setTimeout(()=>select(index),100)}}} onPointerLeave={()=>{stopHover();setHovering(false)}}>
              <Link className="chapter-preview" href={topic.href} aria-label={'Open '+topic.name} onFocus={()=>select(index)}>
                <span className="chapter-label">{topic.name}</span>
                <span className="chapter-link" aria-hidden="true">↗</span>
              </Link>
              {index===selection.index&&<div className="chapter-description" key={selection.serial}>{topic.descriptor}</div>}
              <span className="chapter-time" aria-hidden="true">{index===selection.index&&<i key={selection.serial+'-'+auto} className={auto?'is-playing':''}/>}</span>
            </div>)}
          </div>
        </div>
      </div>
    </div>
  </section>
}
