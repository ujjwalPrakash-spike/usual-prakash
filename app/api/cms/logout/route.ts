import {NextRequest} from 'next/server';
import {destroySession} from '@/lib/cms/auth';
import {json,fail} from '@/lib/cms/http';
export const runtime='nodejs';
export async function POST(request:NextRequest){
  try{const response=json({ok:true});destroySession(request,response);return response}catch(error){return fail(error)}
}
