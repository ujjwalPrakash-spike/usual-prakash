'use client';
import Link from 'next/link';
import {useState} from 'react';
import {rooms,type Entry} from '@/lib/content';

const filters=['All',...rooms.map(room=>room.name),'Games'];
export function EntryArchive({websitesOnly=false,entries:archiveEntries}:{websitesOnly?:boolean;entries:Entry[]}){
  const [query,setQuery]=useState('');
  const [filter,setFilter]=useState('All');
  const source=websitesOnly?archiveEntries.filter(entry=>entry.type==='Website'):archiveEntries;
  const categories=websitesOnly?['All',...Array.from(new Set(source.map(entry=>entry.topic)))]:filters;
  const matches=source.filter(entry=>(filter==='All'||(filter==='Links'?(entry.type==='Website'||entry.topic==='Links'):entry.topic===filter))&&(`${entry.title} ${entry.description} ${entry.topic} ${entry.type}`).toLowerCase().includes(query.trim().toLowerCase()));
  const body=(entry:Entry)=><><div className="entry-meta"><span>{entry.topic}</span><span className="entry-kind">{entry.type}</span></div><div className="entry-info"><h2>{entry.title}</h2><p>{entry.description}</p>{entry.external&&<small>{new URL(entry.href).hostname.replace(/^www\./,'')}</small>}</div><span className="entry-arrow" aria-hidden="true">{entry.external?'↗':'→'}</span></>;
  return <div className="archive-browser">
    <label className="search-label" htmlFor="entry-search">Search {websitesOnly?'websites':'entries'}</label>
    <div className="archive-search"><input type="search" id="entry-search" placeholder={websitesOnly?'Search by name or topic…':'Search by title or topic…'} value={query} onChange={event=>setQuery(event.target.value)}/><span aria-hidden="true">⌕</span></div>
    <div className="archive-filters" role="group" aria-label="Filter by topic">{categories.map(category=><button key={category} type="button" aria-pressed={filter===category} onClick={()=>setFilter(category)}>{category}</button>)}</div>
    <div className="archive-count" role="status">{matches.length} {matches.length===1?'result':'results'}</div>
    <div className="archive-results">{matches.map(entry=>entry.external?<a className="archive-entry" key={entry.id} href={entry.href} target="_blank" rel="noopener noreferrer">{body(entry)}<span className="sr-only"> (opens in new tab)</span></a>:<Link className="archive-entry" key={entry.id} href={entry.href}>{body(entry)}</Link>)}</div>
    {!matches.length&&<div className="archive-empty"><p>No entries match your search.</p><button type="button" onClick={()=>{setFilter('All');setQuery('')}}>Clear search and filters</button></div>}
  </div>
}
