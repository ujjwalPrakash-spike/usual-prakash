import type {Metadata} from 'next';
import {art} from '@/lib/content';
import {Picture} from '@/components/Picture';
import {PageIntro,NextRoom} from '@/components/RoomElements';
import { Reveal } from '@/components/Motion';
export const metadata:Metadata={title:'The window'};
export default function Frames(){
  return <div className="route-page frames-page"><div className="wrap">
    <div className="frames-hero"><PageIntro label="The window" title="Look a little longer." description="A small collection of beautiful pictures and art from elsewhere. All photographs and works are credited to their creators."/><Picture asset={art.dusk} className="frames-opening" priority sizes="(max-width:720px) 100vw, 50vw"/></div>
    <div className="gallery-intro"><span className="small-label">Collection 01</span><h2>Soft things.</h2><p>Clouds, flowers, cherry blossoms and the colors of being somewhere else.</p></div>
    <div className="gallery-grid">
      <Reveal className="gallery-portrait"><Picture asset={art.flowers}/></Reveal>
      <Reveal className="gallery-landscape"><Picture asset={art.field}/><Picture asset={art.print}/></Reveal>
      <Reveal className="gallery-landscape lower"><Picture asset={art.clouds}/><Picture asset={art.blossom}/></Reveal>
      <Reveal className="gallery-portrait"><Picture asset={art.poem}/></Reveal>
    </div>
    <NextRoom href="/cinema" label="The screening room" description="The really big screen."/>
  </div></div>
}
