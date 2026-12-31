'use client';
import Image from 'next/image';
import {useRef,useState} from 'react';
import {type Asset} from '@/lib/content';
import {Reveal} from './Motion';

export function PhotoGallery({photos}:{photos:Asset[]}){
  const [selected,setSelected]=useState(0);
  const dialog=useRef<HTMLDialogElement>(null);
  const opener=useRef<HTMLButtonElement|null>(null);
  const open=(index:number,button:HTMLButtonElement)=>{opener.current=button;setSelected(index);dialog.current?.showModal();window.dispatchEvent(new Event("usual:overlay-open"))};
  const step=(direction:number)=>setSelected(i=>(i+direction+photos.length)%photos.length);
  const photo=photos[selected];
  const frame=(asset:Asset,index:number)=> <figure className="gallery-frame" key={asset.src}>
    <button className="gallery-open" type="button" aria-haspopup="dialog" aria-label={'Enlarge: '+asset.alt} onClick={event=>open(index,event.currentTarget)}>
      <Image src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} sizes="(max-width:720px) 90vw, 45vw"/>
      <span className="gallery-enlarge" aria-hidden="true">↗</span>
    </button>
    <figcaption>{asset.title&&<strong className="gallery-art-title">{asset.title}</strong>}<a href={asset.source} target="_blank" rel="noopener noreferrer">{asset.credit} ↗</a></figcaption>
  </figure>;
  return <>
    <div className="gallery-grid">
      <Reveal className="gallery-portrait">{frame(photos[0],0)}</Reveal>
      <Reveal className="gallery-landscape">{frame(photos[1],1)}{frame(photos[2],2)}</Reveal>
      <Reveal className="gallery-landscape lower">{frame(photos[3],3)}{frame(photos[4],4)}</Reveal>
      <Reveal className="gallery-portrait">{frame(photos[5],5)}</Reveal>
    </div>
    <dialog ref={dialog} className="photo-viewer" aria-label="Photograph viewer" data-lenis-prevent
      onClose={()=>{window.dispatchEvent(new Event("usual:overlay-close"));opener.current?.focus()}} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}
      onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}}>
      <div className="viewer-inner">
        <div className="viewer-top"><span aria-live="polite">{selected+1} / {photos.length}<span className="sr-only"> — {photo.alt}</span></span><button type="button" autoFocus onClick={()=>dialog.current?.close()}>Close <span aria-hidden="true">×</span></button></div>
        <div className="viewer-stage" key={photo.src}><Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="90vw" loading="eager"/></div>
        <div className="viewer-bottom"><button type="button" aria-label="Previous photograph" onClick={()=>step(-1)}>←</button><a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.title?photo.title+" · ":""}{photo.credit} ↗</a><button type="button" aria-label="Next photograph" onClick={()=>step(1)}>→</button></div>
      </div>
    </dialog>
  </>;
}
