import {NextRequest} from 'next/server';
import {requireAdmin} from '@/lib/cms/auth';
import {storeImage} from '@/lib/cms/media';
import {readBounded,json,fail} from '@/lib/cms/http';
import {CmsError} from '@/lib/cms/errors';
export const runtime='nodejs';
export async function POST(request:NextRequest){
  try{
    requireAdmin(request);
    const contentType=request.headers.get('content-type')??'';
    if(!contentType.toLowerCase().startsWith('multipart/form-data;'))throw new CmsError(415,'Expected an image upload.');
    const buffer=await readBounded(request,8*1024*1024+65536);
    let form:FormData;
    try{form=await new Response(new Uint8Array(buffer),{headers:{'Content-Type':contentType}}).formData()}catch{throw new CmsError(400,'Invalid multipart upload.')}
    const file=form.get('image');
    if(!(file instanceof File))throw new CmsError(400,'Choose an image.');
    return json({media:await storeImage(Buffer.from(await file.arrayBuffer()))},201);
  }catch(error){return fail(error)}
}
