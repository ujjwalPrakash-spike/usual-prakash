import Link from 'next/link';
import Image from 'next/image';
import {art} from '@/lib/content';
import {LivingHome} from '@/components/LivingHome';
import {DiscoveryTicket} from '@/components/DiscoveryTicket';
import {Reveal} from '@/components/Motion';
import {listPublished,publicEntries} from '@/lib/cms/posts';
import {LatestEntries} from '@/components/cms/LatestEntries';
export const dynamic='force-dynamic';

export default function Home(){
  const published=listPublished();
  return <div className="organized-home">
    <LivingHome/>
    <LatestEntries posts={published}/>
    <DiscoveryTicket entries={publicEntries(published)}/>
    <section className="wrap home-picks">
      <Reveal className="picks-heading"><h2>Worth a look.</h2><Link href="/posts">See all entries →</Link></Reveal>
      <div className="picks-grid">
        <Reveal className="pick-art"><Link href="/frames#prints"><div className="pick-image"><Image src={art.print.src} width={art.print.width} height={art.print.height} alt={art.print.alt} sizes="(max-width:760px) 95vw, 48vw"/></div><span className="pick-type">Art · Collection</span><h3>Japanese woodblock prints <span aria-hidden="true">↗</span></h3><p>Three springtime prints from The Met.</p></Link><a className="pick-credit" href={art.print.source} target="_blank" rel="noopener noreferrer">{art.print.credit}</a></Reveal>
        <Reveal className="pick-web"><a href="https://neal.fun/" target="_blank" rel="noopener noreferrer"><div className="web-poster"><span>neal<span>.</span><i>fun</i></span><span className="web-poster-arrow" aria-hidden="true">↗</span></div><span className="pick-type">Links · Website</span><h3>Neal.fun <span aria-hidden="true">↗</span></h3><p>Interactive experiments and games. A good way to waste a little time.</p></a></Reveal>
      </div>
    </section>
  </div>
}
