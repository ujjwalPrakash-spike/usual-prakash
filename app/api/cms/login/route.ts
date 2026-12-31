import {NextRequest} from 'next/server';
import {checkOrigin,createSession,reserveLoginAttempt,setSessionCookie,verifyPassword} from '@/lib/cms/auth';
import {readJson,json,fail} from '@/lib/cms/http';
import {CmsError} from '@/lib/cms/errors';
export const runtime='nodejs';
export async function POST(request:NextRequest){
  try{
    checkOrigin(request);
    const body=await readJson(request,4096) as {password?:unknown}|null;
    if(!body||typeof body.password!=='string'||body.password.length>256)throw new CmsError(400,'Invalid password.');
    reserveLoginAttempt();
    if(!await verifyPassword(body.password))throw new CmsError(401,'Incorrect password.');
    const response=json({ok:true});setSessionCookie(response,createSession());return response;
  }catch(error){return fail(error)}
}
