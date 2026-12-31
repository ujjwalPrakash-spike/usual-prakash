import type {Metadata} from 'next';
import Link from 'next/link';
import {art,resources} from '@/lib/content';
import {Picture} from '@/components/Picture';
import {ResourceRow} from '@/components/RoomElements';
import {PostList} from '@/components/PostList';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Racing'};
export default function Racing(){
  return <div className="org-page racing-page"><div className="wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / Racing</div>
    <div className="racing-spread"><header className="org-heading"><h1>Racing.</h1><p>Cars, sim racing, motorsport and circuits.</p></header><Picture asset={art.racing} priority sizes="(max-width:760px) 95vw, 75vw"/></div>
    <div className="org-two-sections"><section><h2>Sim racing & cars</h2><PostList topic="Racing" empty="No racing posts published yet."/></section><section><h2>Racing websites</h2>{resources.filter(r=>r.category==='Drive').map(r=><ResourceRow key={r.url} resource={r}/>)}</section></div>
  </div></div>
}
