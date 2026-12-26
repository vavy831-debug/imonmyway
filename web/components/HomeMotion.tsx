'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import styles from '../styles/home.module.css';
export function HomeMotion({children,slugs}:{children:ReactNode;slugs:string[]}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const el=root.current;if(!el)return;
  const legacyRoute=()=>{const hash=location.hash.slice(1);if(hash.startsWith('p-')&&slugs.includes(hash.slice(2)))location.replace('/poems/'+hash.slice(2));};
  legacyRoute();window.addEventListener('hashchange',legacyRoute);
  const reveal=el.querySelectorAll('.rv');
  const rv=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');rv.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'});
  reveal.forEach(n=>rv.observe(n));
  const timeout=window.setTimeout(()=>reveal.forEach(n=>n.classList.add('in-view')),6000);
  const cards=[...el.querySelectorAll<HTMLElement>('.cell')];
  const onPointer=(event:PointerEvent)=>{const target=event.currentTarget as HTMLElement;const r=target.getBoundingClientRect();target.style.setProperty('--mx',event.clientX-r.left+'px');target.style.setProperty('--my',event.clientY-r.top+'px');};
  cards.forEach(c=>c.addEventListener('pointermove',onPointer));
  const desktop=matchMedia('(min-width: 861px)');
  const openProjects=()=>{if(desktop.matches)el.querySelectorAll<HTMLDetailsElement>('[data-project]').forEach(d=>d.open=true);};
  openProjects();desktop.addEventListener('change',openProjects);
  return ()=>{window.removeEventListener('hashchange',legacyRoute);rv.disconnect();clearTimeout(timeout);desktop.removeEventListener('change',openProjects);cards.forEach(c=>c.removeEventListener('pointermove',onPointer));};
 },[slugs]);
 return <div ref={root} className={styles.homePage}>{children}</div>;
}
