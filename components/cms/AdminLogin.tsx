'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useState,type FormEvent} from 'react';

export function AdminLogin(){
  const router=useRouter();
  const [password,setPassword]=useState('');
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);
  const login=async(event:FormEvent)=>{
    event.preventDefault();setBusy(true);setError('');
    try{
      const response=await fetch('/api/cms/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password})});
      const body=await response.json();if(!response.ok)throw new Error(body.error||'Sign-in failed.');
      setPassword('');router.refresh();
    }catch(error){setError(error instanceof Error?error.message:'Sign-in failed.')}finally{setBusy(false)}
  };
  return <div className="cms-shell cms-login"><div className="login-paper"><Link href="/" className="cms-wordmark">usual<span>_</span><em>prakash.</em></Link><h1>Private studio.</h1><p>Sign in to write, upload and publish.</p><form onSubmit={login}><label htmlFor="cms-password">Password</label><input autoComplete="current-password" id="cms-password" type="password" required maxLength={256} value={password} onChange={e=>setPassword(e.target.value)}/><button className="cms-primary" disabled={busy} type="submit">{busy?'Signing in…':'Sign in →'}</button>{error&&<p className="cms-error" role="alert">{error}</p>}</form><Link className="cms-text-link" href="/">← Back to website</Link></div></div>
}
