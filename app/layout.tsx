import type { Metadata } from 'next';
import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { rooms } from '@/lib/content';
import {ScrollExperience} from '@/components/ScrollExperience';
import 'lenis/dist/lenis.css';
import './globals.css';
import './editorial.css';
import './organization.css';
import './living.css';
import './cms.css';

export const metadata:Metadata = {
  title:{default:'usual_prakash — personal website',template:'%s · usual_prakash'},
  description:'An independent personal corner of the web: notes, films, racing, software, photographs and things worth discovering.',
  openGraph:{title:'usual_prakash',description:'An independent personal journal.',type:'website'},
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en"><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <ScrollExperience/>
    <Navigation/>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="site-footer"><div className="footer-main"><div><Link href="/" className="footer-brand">usual<span>_</span>prakash.</Link><p>Thoughts, hobbies and good things on the internet.</p></div><nav aria-label="Explore more">{rooms.map(r=><Link key={r.href} href={r.href}>{r.name}</Link>)}<Link href="/posts">All entries</Link><Link href="/about">About</Link></nav></div><div className="footer-bottom"><span>© Ujjwal Prakash</span><a href="/image-credits.txt">Image & palette credits</a><a href="https://www.instagram.com/usual_prakash/" target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">↗</span></a></div></footer>
  </body></html>;
}
