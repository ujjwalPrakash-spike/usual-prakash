'use client';
import { motion, useReducedMotion } from 'framer-motion';
import {ReactNode, useEffect, useRef, type PointerEvent} from 'react';

export function Arrival({children}:{children:ReactNode}) {
  const reduced = useReducedMotion();
  const page=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(reduced||!page.current||!('IntersectionObserver' in window))return;
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){(entry.target as HTMLElement).dataset.scrollState='visible';observer.unobserve(entry.target)}
    }),{threshold:.06});
    const elements=Array.from(page.current.querySelectorAll<HTMLElement>('.org-two-sections,.writing-index,.projects-area,.software-resources,.art-collection,.archive-browser,.about-text,.home-picks,.ticket-section'));
    for(const element of elements)if(element.getBoundingClientRect().top>innerHeight-40){element.dataset.scrollState='waiting';observer.observe(element)}
    return()=>{observer.disconnect();elements.forEach(el=>delete el.dataset.scrollState)};
  },[reduced]);
  return <motion.div ref={page} initial={reduced?false:{opacity:.65,y:16}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.52,ease:[.22,.61,.36,1]}} className="page-arrival" data-motion="arrival">{children}</motion.div>;
}
export function Reveal({children,className=''}:{children:ReactNode;className?:string}) {
  const reduced=useReducedMotion();
  return <motion.div className={className} data-motion="reveal" initial={reduced?false:{opacity:.35,y:36}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:reduced?0:.85,ease:[.22,.61,.36,1]}}>{children}</motion.div>;
}
export function Scene({children}:{children:ReactNode}) {
  const ref=useRef<HTMLDivElement>(null);
  const reduced=useReducedMotion();
  const reset=()=>{ref.current?.style.setProperty('--px','0px');ref.current?.style.setProperty('--py','0px')};
  const move=(event:PointerEvent<HTMLDivElement>)=>{
    if(reduced||event.pointerType!=='mouse')return;
    const rect=event.currentTarget.getBoundingClientRect();
    ref.current?.style.setProperty('--px',((event.clientX-rect.left)/rect.width-.5)*18+'px');
    ref.current?.style.setProperty('--py',((event.clientY-rect.top)/rect.height-.5)*18+'px');
  };
  return <div className="scene" ref={ref} onPointerMove={move} onPointerLeave={reset}>{children}</div>;
}
