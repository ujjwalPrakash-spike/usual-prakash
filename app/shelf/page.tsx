import type {Metadata} from 'next';
import Link from 'next/link';
import {EntryArchive} from '@/components/EntryArchive';
import {PostList} from '@/components/PostList';
import {listPublished,publicEntries} from '@/lib/cms/posts';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'Links'};
export default function Links(){
  return <div className="org-page links-page"><div className="wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / Links</div>
    <header className="org-heading"><h1>Good links.</h1><p>Interesting websites, art archives, games and other things worth finding on the internet.</p></header>
    <EntryArchive websitesOnly entries={publicEntries(listPublished())}/>
    {listPublished('Links').some(post=>post.format!=='Link')&&<section className="cms-public-posts"><h2>Posts about the web</h2><PostList topic="Links" excludeLinks/></section>}
  </div></div>
}
