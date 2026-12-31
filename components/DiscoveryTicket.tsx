'use client';
import Link from 'next/link';
import {useState} from 'react';
import {type Entry} from '@/lib/content';

export function DiscoveryTicket({entries:discoverableEntries}:{entries:Entry[]}){
  const [ticket,setTicket]=useState<{entry:Entry;serial:number}|null>(null);
  const [seen,setSeen]=useState<string[]>([]);
  const draw=()=>{
    const remaining=discoverableEntries.filter(entry=>!seen.includes(entry.id));
    const pool=remaining.length?remaining:discoverableEntries.filter(entry=>entry.id!==ticket?.entry.id);
    const entry=pool[Math.floor(Math.random()*pool.length)];
    if(!entry)return;
    setSeen(remaining.length?[...seen,entry.id]:[entry.id]);
    setTicket({entry,serial:(ticket?.serial??0)+1});
  };
  return <section className="ticket-section" aria-label="Random discovery">
    <div className="wrap ticket-layout">
      <div className="ticket-copy">
        <h2>Surprise me.</h2>
        <p>Not sure where to start? Pull a ticket for a random collection, project, post or website.</p>
        <button className="ticket-trigger" type="button" onClick={draw}>{ticket?'Draw another ticket':'Draw a ticket'}<span aria-hidden="true">↘</span></button>
      </div>
      <div className="ticket-machine">
        <div className="machine-top"><span>usual_prakash</span><span>DISCOVERY TICKET</span></div>
        <div className="machine-slot" aria-hidden="true"/>
        <div className="ticket-output" aria-live="polite" aria-atomic="true">
          {ticket?<div className="paper-ticket" key={ticket.serial}>
            <div className="paper-meta"><span>{ticket.entry.topic}</span><span>{ticket.entry.type}</span></div>
            <h3>{ticket.entry.title}</h3><p>{ticket.entry.description}</p>
            {ticket.entry.external?<a href={ticket.entry.href} target="_blank" rel="noopener noreferrer">Visit website <span aria-hidden="true">↗</span><span className="sr-only"> (opens in new tab)</span></a>:<Link href={ticket.entry.href}>Open {ticket.entry.type.toLowerCase()} <span aria-hidden="true">→</span></Link>}
          </div>:<div className="ticket-waiting">Your ticket will appear here.</div>}
        </div>
      </div>
    </div>
  </section>;
}
