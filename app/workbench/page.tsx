import type {Metadata} from 'next';
import Link from 'next/link';
import {resources} from '@/lib/content';
import {ResourceRow} from '@/components/RoomElements';
import {PostList} from '@/components/PostList';
import {listPublished} from '@/lib/cms/posts';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Software'};
export default function Software(){
  return <div className="org-page software-page"><div className="wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / Software</div>
    <header className="org-heading"><h1>Software<span>.</span></h1><p>Side projects, programming and things I build for fun.</p></header>
    <section className="projects-area" id="projects"><h2>Projects</h2><a className="project-row" href="https://github.com/ujjwalPrakash-spike/usual-prakash" target="_blank" rel="noopener noreferrer"><div className="project-wordmark" aria-hidden="true">u<span>_</span>p.</div><div><span>Next.js · TypeScript</span><h3>usual_prakash</h3><p>The source code for the website you’re looking at.</p><strong>View on GitHub ↗</strong></div></a></section>
    {listPublished('Software').length>0&&<section className="software-resources"><h2>Posts</h2><PostList topic="Software"/></section>}
    <section className="software-resources"><h2>Useful websites</h2>{resources.filter(r=>r.category==='Make').map(r=><ResourceRow key={r.url} resource={r}/>)}</section>
  </div></div>
}
