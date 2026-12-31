import type {Metadata} from 'next';
import {art} from '@/lib/content';
import {Picture} from '@/components/Picture';
import {PageIntro,NextRoom} from '@/components/RoomElements';
import { PhotoGallery } from '@/components/PhotoGallery';
export const metadata:Metadata={title:'The window'};
export default function Frames(){
  return <div className="route-page frames-page"><div className="wrap">
    <div className="frames-hero"><PageIntro label="The window" title="Look a little longer." description="A small collection of beautiful pictures and art from elsewhere. All photographs and works are credited to their creators."/><Picture asset={art.dusk} className="frames-opening" priority sizes="(max-width:720px) 100vw, 50vw"/></div>
    <div className="gallery-intro"><span className="small-label">Found photographs & public-domain prints</span><h2>Spring, and other diversions.</h2><p>Three Japanese woodblock prints about spring and looking at people, alongside photographs of quiet skies and flowers. These are curated works, not my own photographs.</p></div>
    <PhotoGallery photos={[art.poem,art.print,art.blossom,art.clouds,art.field,art.flowers]}/>
    <NextRoom href="/cinema" label="The screening room" description="The really big screen."/>
  </div></div>
}
