import Link from 'next/link';
import { art } from '@/lib/content';
import { Picture } from '@/components/Picture';
import { Scene,Reveal } from '@/components/Motion';
import { RoomDirectory } from '@/components/RoomDirectory';
import { Wander } from '@/components/Wander';

export default function Home(){
  return <div className="home-page">
    <section className="home-hero wrap" aria-labelledby="home-title">
      <div className="hero-copy">
        <span className="hello-label"><span aria-hidden="true" className="hello-dot"/> Hello, I'm Ujjwal.</span>
        <h1 id="home-title" aria-label="a little room for everything."><span className="hero-line"><span>a little</span></span><span className="hero-line"><span>room for</span></span><span className="hero-line hero-line-accent"><em>everything.</em></span></h1>
      </div>
      <Scene>
        <div className="scene-architecture" aria-hidden="true"><div className="scene-wall"/><div className="scene-sill"/></div>
        <Link href="/frames" className="scene-window" aria-label="Enter the window, photographs and art">
          <div className="window-inner"><Picture asset={art.clouds} priority credit={false} sizes="(max-width: 720px) 72vw, 35vw"/></div>
          <span className="object-tag window-tag">the window <span aria-hidden="true">→</span></span>
        </Link>
        <Link href="/notebook" className="scene-note" aria-label="Open the notebook">
          <span className="note-top">TODAY’S PLAN</span><span>Exist.<br/>Etcetera.</span><span className="note-bottom">the notebook →</span>
        </Link>
        <Link href="/garage" className="scene-car" aria-label="Visit the garage">
          <Picture asset={art.cars} priority credit={false} sizes="(max-width: 720px) 48vw, 26vw"/>
          <span className="object-tag car-tag">the garage <span aria-hidden="true">→</span></span>
        </Link>
        <Link href="/frames" className="scene-flower" aria-label="Browse the photo collection">
          <Picture asset={art.flowers} credit={false} sizes="(max-width: 720px) 28vw, 15vw"/>
        </Link>
        <div className="scene-sparkle" aria-hidden="true">✳</div>
        <span className="scene-credit">Real photographs. <Link href="/image-credits.txt">Image sources.</Link></span>
      </Scene>
      <div className="hero-content">
        <p>A place for things I like, things I make, things I watch, and things I cannot stop thinking about.</p>
        <div className="hero-actions"><a className="primary-link" href="#room-index">Explore the room <span aria-hidden="true">↓</span></a><Wander/></div>
        <nav className="hero-doors" aria-label="A few places to start"><Link href="/notebook">Notebook <span aria-hidden="true">↗</span></Link><Link href="/frames">Window <span aria-hidden="true">↗</span></Link><Link href="/shelf">Shelf <span aria-hidden="true">↗</span></Link></nav>
      </div>
    </section>
    <section className="room-index" id="room-index">
      <RoomDirectory/>
    </section>
    <section className="discovery-section wrap">
      <div className="discovery-art"><Picture asset={art.print} sizes="(max-width: 720px) 100vw, 49vw"/></div>
      <Reveal className="discovery-copy"><span className="small-label">Found on the internet</span><h2>The world is full of <em>good stuff.</em></h2><p>Beautiful archives, strange projects, films and delightful little sites. I've made a shelf for some of them.</p><Link href="/shelf" className="text-link">Browse the shelf <span aria-hidden="true">→</span></Link></Reveal>
    </section>
    <section className="home-signoff"><div className="wrap"><span className="small-label">A small truth</span><p>“I like hanging out with folks, racing, software, movies <em>in that order.</em>”</p><Link href="/about" className="text-link">A bit about me</Link></div></section>
  </div>;
}
