import type {Metadata} from 'next';
import Link from 'next/link';
import {Picture} from '@/components/Picture';
import {ResourceRow} from '@/components/RoomElements';
import {PostList} from '@/components/PostList';
import {art,resources} from '@/lib/content';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Movies'};
export default function Movies(){
  return <div className="org-page movie-page"><div className="wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / Movies</div>
    <div className="cinema-spread"><header className="org-heading"><h1>Movies.</h1><p>Film reviews, watchlists and thoughts about movies.</p></header><Picture asset={art.cinema} priority sizes="(max-width:760px) 95vw, 65vw"/></div>
    <div className="org-two-sections"><section><h2>Movie notes</h2><PostList topic="Movies" empty="No reviews or watchlists published yet."/></section><section><h2>Film websites</h2>{resources.filter(r=>r.category==='Watch').map(r=><ResourceRow key={r.url} resource={r}/>)}</section></div>
  </div></div>
}
