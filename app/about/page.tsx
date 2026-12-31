import type {Metadata} from 'next';
import Link from 'next/link';
import {rooms} from '@/lib/content';
export const metadata:Metadata={title:'About'};
export default function About(){
  return <div className="org-page about-organized"><div className="wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / About</div>
    <div className="about-spread"><header className="org-heading"><h1>Hi, I’m<br/><em>Ujjwal.</em></h1><p>I like hanging out with folks, racing, software, movies — in that order.</p><a className="about-social" href="https://www.instagram.com/usual_prakash/" target="_blank" rel="noopener noreferrer">@usual_prakash ↗</a></header><div className="about-text"><h2>What this is</h2><p>A personal creative space for my hobbies, thoughts and things I find interesting. Not a professional portfolio.</p><h2>Explore</h2><div>{rooms.map(room=><Link key={room.href} href={room.href}>{room.name}<span aria-hidden="true">→</span></Link>)}</div></div></div>
  </div></div>
}
