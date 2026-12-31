import {DatabaseSync,backup} from 'node:sqlite';
import {mkdirSync,existsSync,chmodSync,realpathSync,lstatSync} from 'node:fs';
import {resolve,join,relative,isAbsolute,sep} from 'node:path';
const root=resolve(process.env.CMS_DATA_DIR||'.cms-data');
const candidate=join(root,'content.sqlite');
if(!existsSync(candidate)){console.error('No CMS database exists yet.');process.exit(1)}
const actual=realpathSync(root),publicRoot=realpathSync(resolve('public'));
const rel=relative(publicRoot,actual);
if(rel!=='..'&&!rel.startsWith('..'+sep)&&!isAbsolute(rel))throw new Error('CMS storage must not be inside public/.');
const source=join(actual,'content.sqlite');
if(lstatSync(source).isSymbolicLink())throw new Error('CMS database cannot be a symbolic link.');
const targetDir=join(actual,'backups');mkdirSync(targetDir,{recursive:true,mode:0o700});
if(lstatSync(targetDir).isSymbolicLink())throw new Error('Backup directory cannot be a symbolic link.');
const target=join(targetDir,'content-'+new Date().toISOString().replace(/[:.]/g,'-')+'.sqlite');
const db=new DatabaseSync(source,{readOnly:true});
try{await backup(db,target);if(process.platform!=='win32')chmodSync(target,0o600);console.log('Backup saved: '+target)}finally{db.close()}
