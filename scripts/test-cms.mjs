/**
 * Run after npm run build. Starts the production app with a disposable database,
 * random credentials and a loopback-only origin. Never touches the real CMS.
 */
import assert from 'node:assert/strict';
import {randomBytes,scryptSync,randomUUID} from 'node:crypto';
import {mkdtemp,readFile,rm,readdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createServer} from 'node:net';
import {spawn,spawnSync} from 'node:child_process';
import {once} from 'node:events';
import {DatabaseSync} from 'node:sqlite';

const temp=await mkdtemp(join(tmpdir(),'usual-cms-test-'));
const salt=randomBytes(16),password=randomBytes(24).toString('base64url');
const hash='scrypt:'+salt.toString('hex')+':'+scryptSync(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024}).toString('hex');
const socket=createServer();socket.listen(0,'127.0.0.1');await once(socket,'listening');
const {port}=socket.address();socket.close();await once(socket,'close');
const origin='http://127.0.0.1:'+port;
const env={...process.env,CMS_DATA_DIR:temp,CMS_ORIGIN:origin,CMS_ADMIN_PASSWORD_HASH:hash};
let child,cookie='',log='';
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function start(){
  child=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port',String(port)],{env,stdio:['ignore','pipe','pipe']});
  for(const stream of [child.stdout,child.stderr])stream.on('data',part=>{log=(log+part.toString()).slice(-5000)});
  for(let i=0;i<90;i++){
    if(child.exitCode!==null)throw new Error('Production server exited: '+log);
    try{if((await fetch(origin+'/')).ok)return}catch{}
    await delay(200);
  }
  throw new Error('Production server did not start: '+log);
}
async function stop(){
  if(child&&child.exitCode===null){const done=once(child,'exit');child.kill('SIGTERM');await done}
}
const call=(path,{method='GET',body,headers={},auth=false}={})=>fetch(origin+path,{method,headers:{...(method==='GET'?{}:{Origin:origin}),...(body!==undefined?{'Content-Type':'application/json'}:{}),...(auth&&cookie?{Cookie:cookie}:{}),...headers},...(body!==undefined?{body:JSON.stringify(body)}:{})});
async function login(){
  const response=await call('/api/cms/login',{method:'POST',body:{password}});
  assert.equal(response.status,200);
  const setCookie=response.headers.get('set-cookie');assert.match(setCookie,/HttpOnly/i);assert.match(setCookie,/SameSite=strict/i);
  cookie=setCookie.split(';')[0];
}
async function save(data,expected=200){
  const response=await call('/api/cms/posts',{method:'POST',body:data,auth:true});assert.equal(response.status,expected,await response.clone().text());return (await response.json()).post;
}
try{
  await start();
  assert.equal((await call('/api/cms/posts',{method:'POST',body:{}})).status,401);
  assert.equal((await call('/api/cms/login',{method:'POST',body:{password},headers:{Origin:'https://invalid.example'}})).status,403);
  assert.equal((await call('/api/cms/login',{method:'POST',body:{password:'wrong'}})).status,401);
  await login();
  const admin=await call('/admin',{auth:true});assert.equal(admin.status,200);assert.match(admin.headers.get('cache-control'),/no-store/i);
  const file=new Blob([await readFile('public/images/hiroshige-cherry.jpg')],{type:'image/jpeg'});
  const form=new FormData();form.append('image',file,'test.jpg');
  const uploaded=await fetch(origin+'/api/cms/upload',{method:'POST',headers:{Origin:origin,Cookie:cookie},body:form});assert.equal(uploaded.status,201);
  const {media}=await uploaded.json(),mediaPath='/media/'+media.id;
  assert.equal((await call(mediaPath)).status,404);
  assert.equal((await call(mediaPath,{auth:true})).headers.get('content-type'),'image/webp');
  const text='PRIVATE_DRAFT_'+randomUUID();
  const input={title:'CMS integration test',summary:'Integration fixture',topic:'Links',format:'Note',status:'draft',blocks:[{id:randomUUID(),type:'paragraph',text}],cover:{id:media.id,alt:'Test artwork',caption:''},externalUrl:''};
  const draft=await save(input),path='/entry/'+draft.slug;
  assert.equal((await call(path)).status,404);
  assert.ok(!(await (await call('/')).text()).includes(text));
  assert.ok(!(await (await call('/admin')).text()).includes(text));
  assert.ok(!(await (await call('/posts')).text()).includes(input.title));
  const published=await save({...draft,status:'published'});
  assert.equal(published.slug,draft.slug);
  assert.ok((await (await call(path)).text()).includes(text));
  assert.ok((await (await call('/shelf')).text()).includes(input.title));
  assert.ok((await (await call('/posts')).text()).includes(input.title));
  assert.equal((await call(mediaPath)).status,200);
  await save({...draft,status:'draft'},409);
  await save({...published,externalUrl:'javascript:alert(1)'},400);
  const malicious=new FormData();malicious.append('image',new Blob(['<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'],{type:'image/jpeg'}),'fake.jpg');
  assert.equal((await fetch(origin+'/api/cms/upload',{method:'POST',headers:{Cookie:cookie,Origin:origin},body:malicious})).status,400);
  await stop();await start();
  assert.ok((await (await call(path)).text()).includes(text));
  const backupResult=spawnSync(process.execPath,['scripts/backup-cms.mjs'],{env,encoding:'utf8'});
  assert.equal(backupResult.status,0,backupResult.stderr);
  const backups=await readdir(join(temp,'backups'));assert.equal(backups.length,1);
  const copy=new DatabaseSync(join(temp,'backups',backups[0]),{readOnly:true});
  try{assert.equal(copy.prepare('PRAGMA integrity_check').get().integrity_check,'ok');assert.equal(copy.prepare('SELECT COUNT(*) AS n FROM posts').get().n,1)}finally{copy.close()}
  const unpublished=await save({...published,status:'draft'});
  assert.equal((await call(path)).status,404);
  assert.equal((await call(mediaPath)).status,404);
  assert.equal((await call('/api/cms/posts',{method:'DELETE',auth:true,body:{id:unpublished.id,version:unpublished.version}})).status,200);
  assert.equal((await call('/api/cms/logout',{method:'POST',auth:true})).status,200);
  assert.equal((await call('/api/cms/posts',{method:'POST',auth:true,body:{}})).status,401);
  // Verify the database-backed login gate also works across invalid credentials.
  for(let i=0;i<10;i++)assert.equal((await call('/api/cms/login',{method:'POST',body:{password:'wrong'}})).status,401);
  assert.equal((await call('/api/cms/login',{method:'POST',body:{password}})).status,429);
  console.log('CMS integration PASS: private draft/media, auth, CSRF, publication, category, stale-write conflict, upload validation, persistence across restart, backup integrity, unpublish/delete, logout, rate limit.');
}finally{await stop();await rm(temp,{recursive:true,force:true})}
