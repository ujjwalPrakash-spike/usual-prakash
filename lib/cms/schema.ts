/** Shared serializable editor model. No database or secrets are imported here. */
export const topics=['Writing','Movies','Racing','Software','Art','Links'] as const;
export const formats=['Diary','Essay','Note','List','Review','Watchlist','Project','Photo story','Link'] as const;
export type Topic=typeof topics[number];
export type Format=typeof formats[number];
export type PostStatus='draft'|'published';
export type MediaRef={id:string;alt:string;caption:string};
export type Block=
  | {id:string;type:'paragraph'|'heading'|'quote'|'list';text:string}
  | {id:string;type:'image';media:MediaRef}
  | {id:string;type:'link';text:string;url:string};
export type PostInput={
  title:string;summary:string;topic:Topic;format:Format;status:PostStatus;
  blocks:Block[];cover:MediaRef|null;externalUrl:string;
};
export type CmsPost=PostInput&{id:string;slug:string;version:number;createdAt:string;updatedAt:string;publishedAt:string|null};
export type PublicPost=Omit<CmsPost,'version'|'status'|'createdAt'|'updatedAt'>;
export const emptyPost=():PostInput=>({title:'',summary:'',topic:'Writing',format:'Diary',status:'draft',blocks:[],cover:null,externalUrl:''});
export function postHref(post:{slug:string}){return '/entry/'+post.slug}
export function mediaHref(media:{id:string}){return '/media/'+media.id}
export function safeExternalUrl(value:string):string|null{
  if(!value||value.length>2048)return null;
  try{const url=new URL(value);return (url.protocol==='http:'||url.protocol==='https:')&&!url.username&&!url.password?url.href:null}catch{return null}
}
