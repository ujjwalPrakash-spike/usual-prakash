import type {Metadata} from 'next';
import {art,resources} from '@/lib/content';
import {Picture} from '@/components/Picture';
import {PageIntro,ResourceRow,NextRoom} from '@/components/RoomElements';
export const metadata:Metadata={title:'The workbench'};
export default function Workbench(){
 return <div className="route-page workbench-page"><div className="wrap">
  <div className="workbench-hero"><PageIntro label="The workbench" title="Making stuff." description="Software as a way to experiment, make life a little better, and occasionally cause a few new problems."/><Picture asset={art.desk} className="workbench-photo" priority sizes="(max-width:720px) 100vw, 45vw"/></div>
  <section className="workbench-projects"><div className="project-heading"><span className="small-label">Things being made</span><h2>The project drawer.</h2></div><div className="project-stack"><article><span>In progress · This website</span><h3>usual_prakash</h3><p>My own little internet room, built as a creative experiment with Next.js.</p><a href="https://github.com/ujjwalPrakash-spike/usual-prakash" target="_blank" rel="noopener noreferrer">Source on GitHub ↗</a></article><article><span>Things to come</span><h3>Small experiments</h3><p>A place for future creative coding, tools, strange ideas and projects that aren't meant for a résumé.</p></article></div></section>
  <section className="workbench-resources"><div><span className="small-label">Inspiration</span><h2>Making on the web.</h2></div><div>{resources.filter(r=>r.category==='Make').map(r=><ResourceRow key={r.url} resource={r}/>)}</div></section>
  <NextRoom href="/notebook" label="The notebook" description="Put the computer away for a while."/>
 </div></div>
}
