'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { rooms } from '@/lib/content';

export function Navigation() {
  const pathname = usePathname();
  const [open,setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(()=>{setOpen(false)},[pathname]);
  useEffect(()=>{
    if(!open) return;
    const close = (event:KeyboardEvent)=>{if(event.key==='Escape'){setOpen(false);toggle.current?.focus()}};
    const outside = (event:PointerEvent)=>{if(event.target instanceof Node && !header.current?.contains(event.target))setOpen(false)};
    document.addEventListener('keydown',close);
    document.addEventListener('pointerdown',outside);
    return ()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',outside)};
  },[open]);
  const active=(path:string)=>path==='/'?pathname==='/':pathname===path||pathname.startsWith(path+'/');
  return <header className="site-header" ref={header} onBlur={e=>{if(e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget))setOpen(false)}}>
    <Link className="brand" href="/" aria-label="Usual Prakash, home"><span className="brand-symbol" aria-hidden="true">u.</span><span>usual<span className="brand-accent">_</span>prakash</span></Link>
    <nav className="top-nav" aria-label="Main navigation">
      {rooms.map(room=><Link className="desktop-topic" key={room.href} href={room.href} aria-current={active(room.href)?'page':undefined}>{room.name}</Link>)}
      <Link className="nav-archive" href="/posts" aria-current={active('/posts')?'page':undefined}>All entries</Link>
      <Link className="desktop-topic" href="/about" aria-current={active('/about')?'page':undefined}>About</Link>
    </nav>
    <button type="button" className="rooms-button" ref={toggle} aria-expanded={open} aria-controls="room-menu" onClick={()=>setOpen(v=>!v)}>
      {open?'Close':'Menu'}<span className={'menu-mark '+(open?'is-open':'')} aria-hidden="true"><i/><i/></span>
    </button>
    <nav className="room-menu" id="room-menu" aria-label="Browse topics" data-lenis-prevent hidden={!open}>
      <Link href="/" aria-current={active('/')?'page':undefined} className="menu-home">Home </Link>
      {rooms.map(room=><Link href={room.href} key={room.href} aria-current={active(room.href)?'page':undefined}><span>{room.name}</span><small>{room.descriptor}</small></Link>)}
      <Link href="/posts" aria-current={active('/posts')?'page':undefined}>All entries<small>Search everything</small></Link>
      <Link href="/about" aria-current={active('/about')?'page':undefined}>About<small>Ujjwal Prakash</small></Link>
    </nav>
  </header>;
}
