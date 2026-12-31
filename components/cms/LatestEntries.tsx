import Link from 'next/link';
import {postHref,mediaHref,type PublicPost} from '@/lib/cms/schema';
import {Reveal} from '@/components/Motion';
export function LatestEntries({posts}:{posts:PublicPost[]}){
  if(!posts.length)return null;
  return <section className="wrap latest-entries"><Reveal className="picks-heading"><h2>Latest entries.</h2><Link href="/posts">See all entries →</Link></Reveal><div className="latest-list">{posts.slice(0,4).map(post=><Link href={postHref(post)} key={post.id} className="latest-entry">{post.cover&&<img src={mediaHref(post.cover)} alt={post.cover.alt} loading="lazy"/>}<div><span>{post.topic} · {post.format}</span><h3>{post.title}</h3><p>{post.summary}</p></div><span aria-hidden="true">↗</span></Link>)}</div></section>
}
