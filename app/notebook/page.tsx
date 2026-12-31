import type {Metadata} from 'next';
import Link from 'next/link';
import {PostList} from '@/components/PostList';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Writing'};
export default function Writing(){
  return <div className="org-page writing-page"><div className="wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / Writing</div>
    <header className="org-heading"><h1>Writing.</h1><p>Diary entries, essays, lists and short thoughts.</p></header>
    <section className="cms-public-posts"><h2>Published posts</h2><PostList/></section>
  </div></div>
}
