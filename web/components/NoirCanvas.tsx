'use client';
import {useEffect,useRef} from 'react';
import {renderNoir} from '../lib/noir-legacy';
import type {Illustration} from '../lib/content';
export function NoirCanvas({illustration,title,large=false}:{illustration:Illustration;title:string;large?:boolean}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
   const canvas=ref.current;if(!canvas)return;
   let observer:IntersectionObserver|undefined;
   const draw=()=>renderNoir(canvas,illustration.scene,illustration.seed,{...illustration.options},large?1280:640);
   if('IntersectionObserver'in window && !large){observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){draw();observer?.disconnect();}},{rootMargin:'300px'});observer.observe(canvas);}
   else draw();
   return ()=>observer?.disconnect();
 },[illustration,large]);
 return <canvas className={large?'poem-illustration':undefined} ref={ref} width={large?1280:640} height={large?720:360} role="img" aria-label={'Иллюстрация к стихотворению «'+title+'»'}/>;
}
