import 'server-only';
import {NextResponse} from 'next/server';
import {CmsError} from './errors';
const privateHeaders={'Cache-Control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow'};
export function json(data:unknown,status=200){
  return NextResponse.json(data,{status,headers:privateHeaders});
}
export function fail(error:unknown){
  if(error instanceof CmsError)return json({error:error.message},error.status);
  console.error('CMS request failed',error instanceof Error?error.name:'Unknown error');
  return json({error:'The request could not be completed.'},500);
}
export async function readBounded(request:Request,max:number){
  const header=request.headers.get('content-length');
  if(header!==null&&(!/^\d+$/.test(header)||Number(header)>max))throw new CmsError(413,'Request is too large.');
  if(!request.body)throw new CmsError(400,'Missing request body.');
  const reader=request.body.getReader();const chunks:Uint8Array[]=[];let bytes=0;
  try{
    for(;;){const next=await reader.read();if(next.done)break;bytes+=next.value.byteLength;if(bytes>max){await reader.cancel();throw new CmsError(413,'Request is too large.')}chunks.push(next.value)}
  }finally{reader.releaseLock()}
  return Buffer.concat(chunks,bytes);
}
export async function readJson(request:Request,max=256*1024){
  if(!request.headers.get('content-type')?.toLowerCase().startsWith('application/json'))throw new CmsError(415,'Expected JSON.');
  const body=await readBounded(request,max);
  try{return JSON.parse(body.toString('utf8')) as unknown}catch{throw new CmsError(400,'Invalid JSON.')}
}
