import type {Metadata} from 'next';
import Link from 'next/link';
import {art} from '@/lib/content';
import {PhotoGallery} from '@/components/PhotoGallery';
import {ArtSpotlight} from '@/components/ArtSpotlight';
import {PostList} from '@/components/PostList';
import {listPublished} from '@/lib/cms/posts';
import {Reveal} from '@/components/Motion';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Art'};
export default function Art(){
  return <div className="org-page art-page"><div className="wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / Art</div>
    <header className="org-heading"><h1>Art & <em>photos.</em></h1><p>A collection of art and photography from around the web. Every image is credited.</p></header>
    <ArtSpotlight/>
    {listPublished('Art').length>0&&<section className="cms-public-posts"><h2>Photo stories & art posts</h2><PostList topic="Art"/></section>}
    <nav className="art-jump" aria-label="Art collections"><a href="#prints">Woodblock prints ↓</a><a href="#photos">Photography ↓</a></nav>
    <section className="art-collection" id="prints"><Reveal><div className="collection-heading"><h2>Japanese woodblock prints</h2><p>Public-domain works from The Metropolitan Museum of Art.</p></div></Reveal><PhotoGallery photos={[art.print,art.blossom,art.poem]}/></section>
    <section className="art-collection" id="photos"><Reveal><div className="collection-heading"><h2>Photography</h2><p>Selected photographs from Pexels and Unsplash.</p></div></Reveal><PhotoGallery photos={[art.clouds,art.dusk,art.flowers,art.field,art.cars,art.road]}/></section>
  </div></div>
}
