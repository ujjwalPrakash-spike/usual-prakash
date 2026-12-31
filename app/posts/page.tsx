import type {Metadata} from 'next';
import Link from 'next/link';
import {EntryArchive} from '@/components/EntryArchive';
import {listPublished,publicEntries} from '@/lib/cms/posts';
export const dynamic='force-dynamic';
export const metadata:Metadata={title:'All entries'};
export default function Posts(){
  return <div className="org-page archive-page"><div className="wrap">
    <div className="org-crumb"><Link href="/">Home</Link> / All entries</div>
    <header className="org-heading"><h1>All entries</h1><p>Everything on the site, in one place. Search or choose a topic.</p></header>
    <EntryArchive entries={publicEntries(listPublished())}/>
  </div></div>
}
