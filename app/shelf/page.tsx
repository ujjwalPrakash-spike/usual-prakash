import type {Metadata} from 'next';
import {art} from '@/lib/content';
import {Picture} from '@/components/Picture';
import {PageIntro,NextRoom} from '@/components/RoomElements';
import {ShelfFilter} from '@/components/ShelfFilter';
export const metadata:Metadata={title:'Web discoveries'};
export default function Shelf(){
 return <div className="route-page shelf-page"><div className="wrap">
   <div className="shelf-hero"><PageIntro label="Web discoveries" title="Good things online." description="Discover little websites, wonderful archives, interactive experiments and ways to lose an hour on the internet."/><div className="shelf-art"><Picture asset={art.blossom} priority sizes="(max-width:720px) 100vw, 35vw"/><span>A corner of the web worth getting lost in.</span></div></div>
   <ShelfFilter/>
   <NextRoom href="/frames" label="Image archive" description="Stop looking at links. Look at a picture instead."/>
 </div></div>
}
