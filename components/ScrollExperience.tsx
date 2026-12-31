'use client';
import Lenis from 'lenis';
import {usePathname} from 'next/navigation';
import {useEffect,useRef} from 'react';

export function ScrollExperience(){
  const meter=useRef<HTMLDivElement>(null);
  const pathname=usePathname();
  useEffect(()=>{
    if(pathname.startsWith('/admin'))return;
    const preference=window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis:Lenis|null=null;
    const progress=()=>{
      const root=document.documentElement;
      const max=root.scrollHeight-root.clientHeight;
      meter.current?.style.setProperty('--progress',String(max>0?Math.min(1,Math.max(0,window.scrollY/max)):0));
    };
    let modalOpen=false;
    const reset=()=>{if(lenis&&!modalOpen){lenis.stop();lenis.start()}};
    const pause=()=>{modalOpen=true;lenis?.stop()};
    const resume=()=>{modalOpen=false;lenis?.start()};
    const configure=()=>{
      lenis?.destroy();lenis=null;
      if(!preference.matches){
        lenis=new Lenis({autoRaf:true,lerp:.11,smoothWheel:true,syncTouch:false,anchors:true,stopInertiaOnNavigate:true});
        if(modalOpen)lenis.stop();
      }
      progress();
    };
    configure();
    const observer=new ResizeObserver(progress);observer.observe(document.body);
    window.addEventListener('scroll',progress,{passive:true});
    window.addEventListener('resize',progress,{passive:true});
    preference.addEventListener('change',configure);
    window.addEventListener('usual:scroll-reset',reset);
    window.addEventListener('usual:overlay-open',pause);
    window.addEventListener('usual:overlay-close',resume);
    return ()=>{lenis?.destroy();observer.disconnect();window.removeEventListener('scroll',progress);window.removeEventListener('resize',progress);preference.removeEventListener('change',configure);window.removeEventListener('usual:scroll-reset',reset);window.removeEventListener('usual:overlay-open',pause);window.removeEventListener('usual:overlay-close',resume)};
  },[pathname]);
  return <div ref={meter} className="scroll-meter" aria-hidden="true"/>;
}
