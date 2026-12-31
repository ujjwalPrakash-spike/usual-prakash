import Link from 'next/link';
import Image from 'next/image';
import {art,rooms} from '@/lib/content';
import {DiscoveryTicket} from '@/components/DiscoveryTicket';
import {Reveal} from '@/components/Motion';

export default function Home(){
  return <div className="organized-home">
    <section className="wrap home-masthead">
      <h1 className="publication-title"><span>usual<span className="publication-underscore">_</span></span><em>prakash.</em></h1>
      <div className="home-byline"><p>Hi, I’m Ujjwal. This is my personal corner of the internet.</p><Link href="/about">About me <span aria-hidden="true">↗</span></Link></div>
      <div className="home-directory">
        <div className="directory-left">
          <div className="directory-heading"><h2>Browse by topic</h2><Link href="/posts">All entries →</Link></div>
          <div className="topic-list">
            {rooms.map(room=><Link className="topic-row" key={room.href} href={room.href} style={{'--topic-color':room.color} as React.CSSProperties}><div><h3>{room.name}</h3><p>{room.descriptor}</p></div><span aria-hidden="true">↗</span></Link>)}
          </div>
        </div>
        <figure className="home-feature">
          <Link className="home-feature-image" href="/garage"><Image src={art.racing.src} width={art.racing.width} height={art.racing.height} alt={art.racing.alt} priority sizes="(max-width: 760px) 95vw, 48vw"/></Link>
          <figcaption><Link href="/garage"><strong>Racing</strong> <span aria-hidden="true">↗</span></Link><a href={art.racing.source} target="_blank" rel="noopener noreferrer">{art.racing.credit}</a></figcaption>
        </figure>
      </div>
    </section>
    <DiscoveryTicket/>
    <section className="wrap home-picks">
      <Reveal className="picks-heading"><h2>Worth a look.</h2><Link href="/posts">See all entries →</Link></Reveal>
      <div className="picks-grid">
        <Reveal className="pick-art"><Link href="/frames#prints"><div className="pick-image"><Image src={art.print.src} width={art.print.width} height={art.print.height} alt={art.print.alt} sizes="(max-width:760px) 95vw, 48vw"/></div><span className="pick-type">Art · Collection</span><h3>Japanese woodblock prints <span aria-hidden="true">↗</span></h3><p>Three springtime prints from The Met.</p></Link><a className="pick-credit" href={art.print.source} target="_blank" rel="noopener noreferrer">{art.print.credit}</a></Reveal>
        <Reveal className="pick-web"><a href="https://neal.fun/" target="_blank" rel="noopener noreferrer"><div className="web-poster"><span>neal<span>.</span><i>fun</i></span><span className="web-poster-arrow" aria-hidden="true">↗</span></div><span className="pick-type">Links · Website</span><h3>Neal.fun <span aria-hidden="true">↗</span></h3><p>Interactive experiments and games. A good way to waste a little time.</p></a></Reveal>
      </div>
    </section>
  </div>
}
