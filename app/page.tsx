import Link from 'next/link';
import {art,notes,resources,rooms} from '@/lib/content';
import {Picture} from '@/components/Picture';
import {Reveal} from '@/components/Motion';
import {EditorialReel} from '@/components/EditorialReel';

const indexNames=['Notebook','Web discoveries','Image archive','Cinema','Racing','Software'];
const archiveImages=[art.road,art.print,art.dusk,art.cinema,art.racing,art.desk];

export default function Home(){
  return <div className="anthology-home">
    <header className="publication wrap">
      <div className="publication-kicker"><span>An independent personal journal</span><span>Ujjwal Prakash <span aria-hidden="true">/</span> <a href="https://www.instagram.com/usual_prakash/" target="_blank" rel="noopener noreferrer">Instagram ↗</a></span></div>
      <h1 className="publication-title" id="home-title" aria-label="usual prakash"><span>usual<span className="publication-underscore">_</span></span><em>prakash.</em></h1>
      <div className="publication-deck"><p>On being a person, more or less.</p><span>Thoughts, pictures, hobbies & things worth keeping.</span></div>
      <EditorialReel/>
    </header>
    <section className="anthology-statement" aria-label="About this journal">
      <div className="wrap statement-layout"><span className="statement-mark" aria-hidden="true">✳</span><Reveal><blockquote>“I like hanging out with folks, racing, software, movies <em>in that order.</em>”</blockquote><Link href="/about">A little about me <span aria-hidden="true">↗</span></Link></Reveal></div>
    </section>
    <section className="editorial-entries wrap" aria-labelledby="entries-heading">
      <div className="editorial-section-head"><h2 id="entries-heading">Things <em>worth keeping.</em></h2><span>Writing & visual collections</span></div>
      <div className="feature-spread">
        <article className="feature-main"><Link href={'/notebook/'+notes[0].slug} className="feature-image-link" aria-label={'Read draft: '+notes[0].title}><Picture asset={art.clouds} credit={false} sizes="(max-width:720px) 100vw, 58vw"/><span aria-hidden="true">↗</span></Link><div className="feature-caption"><span>Notebook · Sample essay</span><a href={art.clouds.source} target="_blank" rel="noopener noreferrer">{art.clouds.credit} ↗</a></div><Link href={'/notebook/'+notes[0].slug}><h3>{notes[0].title}</h3></Link><p>{notes[0].intro}</p></article>
        <article className="feature-secondary"><Link href="/frames" className="feature-image-link" aria-label="View the image archive"><Picture asset={art.poem} credit={false} sizes="(max-width:720px) 100vw, 33vw"/><span aria-hidden="true">↗</span></Link><div className="feature-caption"><span>Image archive · Art</span><a href={art.poem.source} target="_blank" rel="noopener noreferrer">The Met ↗</a></div><Link href="/frames"><h3>Spring, and other diversions.</h3></Link><p>Japanese prints, flowers and the art of looking.</p></article>
      </div>
    </section>
    <section className="anthology-index" id="archive" aria-labelledby="archive-title">
      <div className="wrap">
        <div className="editorial-section-head"><h2 id="archive-title">The <em>index.</em></h2><span>Six different corners of this site</span></div>
        <div className="index-entries">{rooms.map((room,i)=><Link href={room.href} key={room.href} className="index-entry"><span className="index-entry-title">{indexNames[i]}</span><span className="index-entry-description">{room.descriptor}</span><div className="index-entry-picture"><Picture asset={archiveImages[i]} credit={false} sizes="120px"/></div><span className="index-entry-arrow" aria-hidden="true">↗</span></Link>)}</div>
      </div>
    </section>
    <section className="editorial-found wrap">
      <div className="editorial-section-head"><h2>The good <em>internet.</em></h2><Link href="/shelf" className="text-link">All discoveries ↗</Link></div>
      <div className="found-entries">{resources.slice(0,3).map(resource=><a href={resource.url} target="_blank" rel="noopener noreferrer" key={resource.url}><span>{resource.category}</span><h3>{resource.title}<span aria-hidden="true">↗</span></h3><p>{resource.description}</p></a>)}</div>
    </section>
  </div>
}
