'use client';
import { motion, useReducedMotion } from 'framer-motion';
import {ReactNode, useRef, type PointerEvent} from 'react';

export function Arrival({children}:{children:ReactNode}) {
  const reduced = useReducedMotion();
  return <motion.div initial={reduced?false:{opacity:.94,y:12}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:.42,ease:[.22,.61,.36,1]}} className="page-arrival" data-motion="arrival">{children}</motion.div>;
}
export function Reveal({children,className=''}:{children:ReactNode;className?:string}) {
  const reduced=useReducedMotion();
  return <motion.div className={className} data-motion="reveal" initial={reduced?false:{opacity:.87,y:23}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.08}} transition={{duration:reduced?0:.72,ease:[.22,.61,.36,1]}}>{children}</motion.div>;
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
