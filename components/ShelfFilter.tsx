'use client';
import {useState} from 'react';
import {resources} from '@/lib/content';
import {ResourceRow} from './RoomElements';
const categories=['All','Look','Watch','Play','Make','Drive'] as const;
export function ShelfFilter(){
  const [category,setCategory]=useState<(typeof categories)[number]>('All');
  const items=category==='All'?resources:resources.filter(r=>r.category===category);
  return <section className="shelf-collection" aria-labelledby="shelf-collection-title"><h2 className="sr-only" id="shelf-collection-title">The collection of links</h2>
    <div className="shelf-tabs" role="group" aria-label="Filter links">
      {categories.map(c=><button key={c} type="button" aria-pressed={c===category} onClick={()=>setCategory(c)}>{c}</button>)}
      <span className="shelf-count" aria-live="polite">{items.length} discoveries</span>
    </div>
    <div className="resource-list">{items.map(r=><ResourceRow key={r.url} resource={r}/>)}</div>
  </section>
}
