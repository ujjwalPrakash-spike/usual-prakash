'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useRef,useState} from 'react';
import {rooms} from '@/lib/content';

export function Navigation(){
  const pathname=usePathname();
  const [open,setOpen]=useState(false);
  const toggle=useRef<HTMLButtonElement>(null);
  const header=useRef<HTMLElement>(null);
  const menu=useRef<HTMLElement>(null);
  useEffect(()=>setOpen(false),[pathname]);
  useEffect(()=>{
    if(!open)return;
    const close=(event:KeyboardEvent)=>{if(event.key==='Escape'){setOpen(false);toggle.current?.focus()}};
    const outside=(event:PointerEvent)=>{if(event.target instanceof Node&&!header.current?.contains(event.target))setOpen(false)};
    document.addEventListener('keydown',close);
    document.addEventListener('pointerdown',outside);
    return()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',outside)};
  },[open]);
  const active=(path:string)=>path==='/'?pathname==='/':pathname===path||pathname.startsWith(path+'/');
  return <header className="living-header" ref={header} onBlur={e=>{if(e.relatedTarget instanceof Node&&!e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <div className="wrap living-header-inner">
      <Link className="living-brand" href="/" aria-label="Usual Prakash, home" onClick={()=>setOpen(false)}>usual<span>_</span><em>prakash.</em></Link>
      <nav className="living-nav" aria-label="Main navigation">
        {rooms.map(room=><Link className="living-nav-topic" key={room.href} href={room.href} aria-current={active(room.href)?'page':undefined} onClick={()=>setOpen(false)}>{room.name}</Link>)}
      </nav>
      <div className="living-header-actions">
        <Link className="living-archive" href="/posts" aria-current={active('/posts')?'page':undefined} onClick={()=>setOpen(false)}>All entries <span aria-hidden="true">↗</span></Link>
        <button className="living-menu-toggle" type="button" ref={toggle} aria-expanded={open} aria-controls="living-menu" aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(v=>!v)}><span>{open?'Close':'Menu'}</span><span className={'menu-mark '+(open?'is-open':'')} aria-hidden="true"><i/><i/></span></button>
      </div>
    </div>
    <nav ref={menu} className="living-menu" id="living-menu" aria-label="Explore topics" data-lenis-prevent hidden={!open}>
      <div className="wrap menu-layout">
        <div className="menu-primary">{rooms.map((room,i)=><Link href={room.href} key={room.href} aria-current={active(room.href)?'page':undefined} onClick={()=>setOpen(false)} style={{'--delay':i*45+'ms'} as React.CSSProperties}><span>{room.name}<small>{room.descriptor}</small></span><span aria-hidden="true">↗</span></Link>)}</div>
        <div className="menu-secondary"><Link href="/" onClick={()=>setOpen(false)}>Home ↗</Link><Link href="/posts" onClick={()=>setOpen(false)}>All entries ↗</Link><Link href="/about" onClick={()=>setOpen(false)}>About me ↗</Link><a href="https://www.instagram.com/usual_prakash/" target="_blank" rel="noopener noreferrer">Instagram ↗</a></div>
      </div>
    </nav>
  </header>
}
