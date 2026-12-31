import {NextRequest} from 'next/server';
import {requireAdmin} from '@/lib/cms/auth';
import {savePost,deletePost} from '@/lib/cms/posts';
import {json,readJson,fail} from '@/lib/cms/http';
export const runtime='nodejs';
export async function POST(request:NextRequest){
  try{requireAdmin(request);return json({post:savePost(await readJson(request))})}catch(error){return fail(error)}
}
export async function DELETE(request:NextRequest){
  try{requireAdmin(request);deletePost(await readJson(request,4096));return json({ok:true})}catch(error){return fail(error)}
}
