'use client';
import {useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {art,rooms} from '@/lib/content';
import {Reveal} from './Motion';

const previews=[art.clouds,art.print,art.flowers,art.cinema,art.racing,art.desk];
export function RoomDirectory(){
  const [active,setActive]=useState(0);
  const asset=previews[active];
  return <div className="wrap index-layout">
    <div className="index-heading">
      <Reveal><span className="small-label">The room directory</span><h2>Make yourself<br/><em>at home.</em></h2><p>Six little doors. None of them lead to LinkedIn.</p></Reveal>
      <figure className="directory-preview" aria-hidden="true">
        <div className="directory-image" key={asset.src}>
          <Image src={asset.src} alt="" width={asset.width} height={asset.height} sizes="(max-width:720px) 1px, 29vw"/>
        </div>
        <figcaption>{rooms[active].name} <span aria-hidden="true">—</span> {asset.credit}</figcaption>
      </figure>
    </div>
    <div className="room-list" onMouseLeave={()=>setActive(0)}>
      {rooms.map((room,i)=><Link key={room.href} href={room.href} className="room-link" onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} style={{'--room-color':room.color} as React.CSSProperties}>
        <span className="room-dot" aria-hidden="true"/><span><span className="room-name">{room.name}</span><span className="room-description">{room.descriptor}</span></span><span className="door-arrow" aria-hidden="true">→</span>
      </Link>)}
    </div>
  </div>
}
