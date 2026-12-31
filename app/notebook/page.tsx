import type {Metadata} from 'next';
import Link from 'next/link';
import {PostList} from '@/components/PostList';
export const metadata:Metadata={title:'Writing'};
export default function Writing(){
  return <div className="org-page writing-page"><div className="wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / Writing</div>
    <header className="org-heading"><h1>Writing.</h1><p>Diary entries, essays, lists and short thoughts.</p></header>
    <div className="writing-index"><div><h2>Published posts</h2><PostList/></div><div><h2>Sample posts</h2><p className="draft-note">These are format previews, not personal journal entries.</p><PostList status="draft" empty="No sample posts."/> </div></div>
  </div></div>
}
