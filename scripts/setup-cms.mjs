import {randomBytes,scryptSync} from 'node:crypto';
import {existsSync,readFileSync,writeFileSync,chmodSync} from 'node:fs';

const file='.env.local';
const args=process.argv.slice(2);
const reset=args.includes('--reset');
const originIndex=args.indexOf('--origin');
const old=existsSync(file)?readFileSync(file,'utf8'):'';
const previousOrigin=old.match(/^CMS_ORIGIN=(.*)$/m)?.[1]?.trim();
const origin=originIndex>=0?args[originIndex+1]:(previousOrigin||'http://localhost:3000');
if(/^CMS_ADMIN_PASSWORD_HASH=/m.test(old)&&!reset){
  console.error('CMS already configured. Use npm run cms:setup -- --reset to generate a replacement password.');
  process.exit(1);
}
try{
  const url=new URL(origin);
  if(url.origin!==origin||url.username||url.password||(url.protocol!=='https:'&&!(url.protocol==='http:'&&['localhost','127.0.0.1','[::1]'].includes(url.hostname))))throw new Error();
}catch{console.error('Use an exact HTTPS origin (or HTTP on localhost), without a trailing slash.');process.exit(1)}
const password=randomBytes(24).toString('base64url');
const salt=randomBytes(16);
const hash=scryptSync(password,salt,64,{N:32768,r:8,p:1,maxmem:64*1024*1024});
const preserved=old.split(/\r?\n/).filter(line=>!/^CMS_(ADMIN_PASSWORD_HASH|ORIGIN)=/.test(line)).join('\n').trimEnd();
writeFileSync(file,(preserved?preserved+'\n':'')+'CMS_ORIGIN='+origin+'\nCMS_ADMIN_PASSWORD_HASH=scrypt:'+salt.toString('hex')+':'+hash.toString('hex')+'\n',{mode:0o600});
if(process.platform!=='win32')chmodSync(file,0o600);
console.log('CMS configured. Save this password in your password manager (shown once):\n\n'+password+'\n\nOpen '+origin+'/admin after restarting Next.js.');
