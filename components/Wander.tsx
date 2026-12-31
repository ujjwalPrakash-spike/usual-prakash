'use client';
import { useRouter } from 'next/navigation';
import { rooms } from '@/lib/content';
export function Wander(){
  const router=useRouter();
  return <button className="wander-button" type="button" onClick={()=>{const room=rooms[Math.floor(Math.random()*rooms.length)]; window.dispatchEvent(new Event("usual:scroll-reset"));router.push(room.href)}}><span className="wander-symbol" aria-hidden="true">✳</span> Take me somewhere</button>;
}
