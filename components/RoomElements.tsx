import Link from 'next/link';
import { rooms, resourceTopics, type Resource } from '@/lib/content';
import { Reveal } from './Motion';

export function RoomList({compact=false}:{compact?:boolean}) {
  return <div className={'room-list '+(compact?'compact':'')}>{rooms.map(room=><Link key={room.href} href={room.href} className="room-link" style={{'--room-color':room.color} as React.CSSProperties}>
      <span className="room-dot" aria-hidden="true"/>
      <span><span className="room-name">{room.name}</span><span className="room-description">{room.descriptor}</span></span>
      <span className="door-arrow" aria-hidden="true">→</span>
    </Link>)}</div>;
}
export function PageIntro({label,title,description,children}:{label:string;title:string;description?:string;children?:React.ReactNode}) {
  return <section className="page-intro"><div className="page-crumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span>{label}</span></div><h1>{title}</h1>{description&&<p>{description}</p>}{children}</section>;
}
export function ResourceRow({resource}:{resource:Resource}) {
  return <a className="resource-row" href={resource.url} target="_blank" rel="noopener noreferrer"><div className="resource-category">{resourceTopics[resource.category]}</div><div><h3>{resource.title}</h3><p>{resource.description}</p><small>{resource.domain}</small></div><span className="resource-arrow" aria-hidden="true">↗</span><span className="sr-only">Opens in a new tab</span></a>;
}
export function NextRoom({href,label,description}:{href:string;label:string;description:string}) {
  return <Reveal className="next-room"><div><span className="small-label">Keep exploring</span><Link href={href}>{label}<span aria-hidden="true"> →</span></Link><p>{description}</p></div><Link href="/" className="return-link">Back to home</Link></Reveal>;
}
