'use client';
import {useState} from 'react';
import {resources} from '@/lib/content';
import {ResourceRow} from './RoomElements';
const categories=['All','Look','Watch','Play','Make','Drive'] as const;
export function ShelfFilter(){
  const [category,setCategory]=useState<(typeof categories)[number]>('All');
  const [curiosity,setCuriosity]=useState<number|null>(null);
  const pull=()=>setCuriosity(previous=>{const choices=resources.map((_,i)=>i).filter(i=>i!==previous);return choices[Math.floor(Math.random()*choices.length)];});
  const items=category==='All'?resources:resources.filter(r=>r.category===category);
  return <section className="shelf-collection" aria-labelledby="shelf-collection-title"><h2 className="sr-only" id="shelf-collection-title">The collection of links</h2>
    <div className="curiosity-drawer"><button type="button" onClick={pull}><span aria-hidden="true">✳</span> Pull a curiosity <span aria-hidden="true">↗</span></button><div aria-live="polite">{curiosity!==null&&<div className="curiosity-result" key={curiosity}><a href={resources[curiosity].url} target="_blank" rel="noopener noreferrer">{resources[curiosity].title} ↗<span className="sr-only"> (opens in new tab)</span></a><p>{resources[curiosity].description}</p></div>}</div></div>
    <div className="shelf-tabs" role="group" aria-label="Filter links">
      {categories.map(c=><button key={c} type="button" aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}
      <span className="shelf-count" aria-live="polite">{items.length} discoveries</span>
    </div>
    <div className="resource-list filter-arrival" key={category}>{items.map(r=><ResourceRow key={r.url} resource={r}/>)}</div>
  </section>
}
