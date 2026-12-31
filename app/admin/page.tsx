import type {Metadata} from 'next';
import Link from 'next/link';
import {AdminLogin} from '@/components/cms/AdminLogin';
import {AdminStudio} from '@/components/cms/AdminStudio';
import {settings,adminAuthenticated} from '@/lib/cms/auth';
import {listAdminPosts} from '@/lib/cms/posts';
export const dynamic='force-dynamic';
export const runtime='nodejs';
export const metadata:Metadata={title:'Private studio',robots:{index:false,follow:false}};
export default async function Admin(){
  if(!settings())return <div className="cms-shell cms-login"><div className="login-paper"><Link className="cms-wordmark" href="/">usual<span>_</span><em>prakash.</em></Link><h1>Studio setup.</h1><p>There is no default administrator password. In the project terminal, run:</p><code>npm run cms:setup</code><p>Save the generated password, restart Next.js, then return here.</p><Link className="cms-text-link" href="/">← Back to website</Link></div></div>;
  if(!await adminAuthenticated())return <AdminLogin/>;
  return <AdminStudio initialPosts={listAdminPosts()}/>;
}
