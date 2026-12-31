import 'server-only';
import {randomBytes,createHash,scrypt,timingSafeEqual} from 'node:crypto';
import {cookies} from 'next/headers';
import {NextRequest,NextResponse} from 'next/server';
import {db,transaction} from './db';
import {CmsError} from './errors';

const SESSION_SECONDS=8*60*60;
const digest=(value:string)=>createHash('sha256').update(value).digest('hex');
export function settings(){
  const hash=process.env.CMS_ADMIN_PASSWORD_HASH;
  const rawOrigin=process.env.CMS_ORIGIN;
  if(!hash||!rawOrigin||!/^scrypt:[a-f0-9]{32}:[a-f0-9]{128}$/.test(hash))return null;
  try{
    const url=new URL(rawOrigin);
    if(url.origin!==rawOrigin||url.username||url.password)return null;
    if(url.protocol!=='https:'&&!(url.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(url.hostname)))return null;
    return {hash,origin:url.origin,secure:url.protocol==='https:',name:url.protocol==='https:'?'__Host-usual_admin':'usual_admin'};
  }catch{return null}
}
const derive=(password:string,salt:Buffer)=>new Promise<Buffer>((resolve,reject)=>scrypt(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024},(error,key)=>error?reject(error):resolve(key as Buffer)));
export async function verifyPassword(password:string){
  const config=settings();
  if(!config)return false;
  const [,salt,expected]=config.hash.split(':');
  const parsed=Buffer.from(expected,'hex');
  const supplied=await derive(password,Buffer.from(salt,'hex'));
  return timingSafeEqual(parsed,supplied);
}
export function checkOrigin(request:NextRequest){
  const config=settings();
  if(!config)throw new CmsError(503,'CMS is not configured.');
  if(request.headers.get('origin')!==config.origin||request.headers.get('sec-fetch-site')==='cross-site')throw new CmsError(403,'Request origin not allowed. Open the configured website URL.');
  return config;
}
/** An atomic global login throttle: even parallel attempts consume the same budget. */
export function reserveLoginAttempt(){
  const now=Date.now(),windowMs=10*60*1000;
  transaction(()=>{
    const row=db().prepare('SELECT window_start,attempts FROM login_gate WHERE id=1').get();
    if(!row||now-Number(row.window_start)>=windowMs){
      db().prepare('INSERT INTO login_gate(id,window_start,attempts) VALUES(1,?,1) ON CONFLICT(id) DO UPDATE SET window_start=excluded.window_start,attempts=1').run(now);
    }else{
      if(Number(row.attempts)>=10)throw new CmsError(429,'Too many login attempts. Try again in 10 minutes.');
      db().prepare('UPDATE login_gate SET attempts=attempts+1 WHERE id=1').run();
    }
  });
}
export function createSession(){
  const config=settings();if(!config)throw new CmsError(503,'CMS is not configured.');
  const token=randomBytes(32).toString('base64url');
  const expires=Date.now()+SESSION_SECONDS*1000;
  transaction(()=>{
    db().prepare('DELETE FROM sessions WHERE expires<=? OR credential<>?').run(Date.now(),digest(config.hash));
    db().prepare('INSERT INTO sessions(digest,credential,expires) VALUES(?,?,?)').run(digest(token),digest(config.hash),expires);
    db().prepare('DELETE FROM login_gate').run();
  });
  return {token,config};
}
export function isAuthenticated(token:string|undefined){
  const config=settings();
  if(!config||!token||!(/^[A-Za-z0-9_-]{43}$/.test(token)))return false;
  const row=db().prepare('SELECT digest FROM sessions WHERE digest=? AND credential=? AND expires>?').get(digest(token),digest(config.hash),Date.now());
  return Boolean(row);
}
export async function adminAuthenticated(){
  const config=settings();if(!config)return false;
  const jar=await cookies();return isAuthenticated(jar.get(config.name)?.value);
}
export function requireAdmin(request:NextRequest){
  const config=checkOrigin(request);
  if(!isAuthenticated(request.cookies.get(config.name)?.value))throw new CmsError(401,'Please sign in again.');
  return config;
}
export function setSessionCookie(response:NextResponse,session:ReturnType<typeof createSession>){
  response.cookies.set(session.config.name,session.token,{httpOnly:true,secure:session.config.secure,sameSite:'strict',path:'/',maxAge:SESSION_SECONDS});
}
export function destroySession(request:NextRequest,response:NextResponse){
  const config=checkOrigin(request);
  const token=request.cookies.get(config.name)?.value;
  if(token&&/^[A-Za-z0-9_-]{43}$/.test(token))db().prepare('DELETE FROM sessions WHERE digest=?').run(digest(token));
  response.cookies.set(config.name,'',{httpOnly:true,secure:config.secure,sameSite:'strict',path:'/',maxAge:0});
}
