import {NextRequest} from 'next/server';
import {settings,isAuthenticated} from '@/lib/cms/auth';
import {getImage} from '@/lib/cms/media';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET(request:NextRequest,{params}:{params:Promise<{id:string}>}){
  const {id}=await params,config=settings();
  const authorized=Boolean(config&&isAuthenticated(request.cookies.get(config.name)?.value));
  const media=getImage(id,authorized);
  const headers={'Cache-Control':'private, no-store, max-age=0','X-Content-Type-Options':'nosniff'};
  if(!media)return new Response(null,{status:404,headers});
  return new Response(media.bytes,{headers:{...headers,'Content-Type':media.mime,'Content-Security-Policy':"default-src 'none'; sandbox"}});
}
