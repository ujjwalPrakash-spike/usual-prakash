import 'server-only';
import {DatabaseSync} from 'node:sqlite';
import {mkdirSync,chmodSync,statSync,lstatSync,existsSync,realpathSync} from 'node:fs';
import {resolve,join,relative,isAbsolute,sep} from 'node:path';

let connection:DatabaseSync|undefined;
function inside(parent:string,child:string){
  const rel=relative(parent,child);
  return rel!=='..'&&!rel.startsWith('..'+sep)&&!isAbsolute(rel);
}
export function dataDirectory(){
  const directory=resolve(/*turbopackIgnore: true*/ process.env.CMS_DATA_DIR||'.cms-data');
  const publicDir=resolve('public');
  if(inside(publicDir,directory))throw new Error('CMS_DATA_DIR must not be inside public/');
  return directory;
}
export function db(){
  if(connection)return connection;
  const directory=dataDirectory();
  mkdirSync(/*turbopackIgnore: true*/ directory,{recursive:true,mode:0o700});
  const actual=realpathSync(/*turbopackIgnore: true*/ directory);
  if(inside(realpathSync(resolve('public')),actual))throw new Error('CMS_DATA_DIR resolves inside public/.');
  const path=join(actual,'content.sqlite');
  for(const file of [path,path+'-wal',path+'-shm'])if(existsSync(/*turbopackIgnore: true*/ file)&&lstatSync(/*turbopackIgnore: true*/ file).isSymbolicLink())throw new Error('CMS database files cannot be symbolic links.');
  const sqlite=new DatabaseSync(path);
  if(process.platform!=='win32'&&(statSync(/*turbopackIgnore: true*/ path).mode&0o077))chmodSync(/*turbopackIgnore: true*/ path,0o600);
  sqlite.exec(`
    PRAGMA journal_mode=WAL;
    PRAGMA foreign_keys=ON;
    PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS media(
      id TEXT PRIMARY KEY, bytes BLOB NOT NULL, mime TEXT NOT NULL,
      width INTEGER NOT NULL, height INTEGER NOT NULL, created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS posts(
      id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL,
      summary TEXT NOT NULL, topic TEXT NOT NULL, format TEXT NOT NULL,
      status TEXT NOT NULL CHECK(status IN ('draft','published')),
      blocks TEXT NOT NULL, cover TEXT, external_url TEXT NOT NULL,
      version INTEGER NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, published_at TEXT
    );
    CREATE INDEX IF NOT EXISTS posts_public ON posts(status,published_at);
    CREATE TABLE IF NOT EXISTS post_media(
      post_id TEXT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      media_id TEXT NOT NULL REFERENCES media(id) ON DELETE RESTRICT,
      PRIMARY KEY(post_id,media_id)
    );
    CREATE TABLE IF NOT EXISTS sessions(
      digest TEXT PRIMARY KEY, credential TEXT NOT NULL, expires INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS login_gate(
      id INTEGER PRIMARY KEY CHECK(id=1), window_start INTEGER NOT NULL, attempts INTEGER NOT NULL
    );
  `);
  connection=sqlite;
  return sqlite;
}
export function transaction<T>(fn:()=>T):T{
  const database=db();database.exec('BEGIN IMMEDIATE');
  try{const value=fn();database.exec('COMMIT');return value}catch(error){database.exec('ROLLBACK');throw error}
}
