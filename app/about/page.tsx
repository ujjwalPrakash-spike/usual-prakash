import type {Metadata} from 'next';
import Link from 'next/link';
import {art} from '@/lib/content';
import {Picture} from '@/components/Picture';
import {PageIntro,RoomList} from '@/components/RoomElements';
export const metadata:Metadata={title:'About'};
export default function About(){
 return <div className="route-page about-page"><div className="wrap">
  <div className="about-grid"><div><PageIntro label="About" title="Hello, I'm Ujjwal."/><p className="about-lead">I like hanging out with folks, racing, software, movies—in that order.</p><p>I wanted a corner of the internet that could be just a little bit more human: a place for hobbies, thoughts, the things that make me curious, and the things I don't quite know how to put into words.</p><p>No career pitch. No polished version of life. Just an ongoing journal for whatever is worth keeping.</p><a className="primary-link" href="https://www.instagram.com/usual_prakash/" target="_blank" rel="noopener noreferrer">@usual_prakash <span aria-hidden="true">↗</span></a></div><Picture asset={art.field} className="about-photo" priority sizes="(max-width:720px) 70vw, 30vw"/></div>
  <section className="about-directory"><h2>Stay a little longer.</h2><RoomList compact/></section><Link href="/" className="return-link">Back home</Link>
 </div></div>
}
