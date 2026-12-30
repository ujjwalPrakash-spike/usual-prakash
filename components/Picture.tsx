import Image from 'next/image';
import type { Asset } from '@/lib/content';

export function Picture({asset,className='',priority=false,credit=true,sizes='(max-width: 720px) 100vw, 50vw'}:{asset:Asset;className?:string;priority?:boolean;credit?:boolean;sizes?:string}) {
  return <figure className={'picture '+className}>
    <Image src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} priority={priority} sizes={sizes} />
    {credit && <figcaption><a href={asset.source} target="_blank" rel="noopener noreferrer">{asset.credit}<span className="external-mark" aria-hidden="true">↗</span></a></figcaption>}
  </figure>;
}
