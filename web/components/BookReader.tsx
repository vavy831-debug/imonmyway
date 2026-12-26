'use client';
import {useEffect,useRef,useState,type ReactNode} from 'react';
import type {Book} from '../lib/content';
import styles from '../styles/book.module.css';
export function BookReader({meta,children}:{meta:Book;children:ReactNode}){
 const [size,setSize]=useState(20),[dark,setDark]=useState(false),[ready,setReady]=useState(false);
 const root=useRef<HTMLDivElement>(null),progress=useRef<HTMLDivElement>(null),details=useRef<HTMLDetailsElement>(null);
 useEffect(()=>{
  let initial=innerWidth<540?19:21;let night=false;
  try{initial=Number(localStorage.getItem('itaka-size'))||initial;night=localStorage.getItem('itaka-dark')==='yes'}catch{}
  setSize(Math.min(30,Math.max(16,initial)));setDark(night);setReady(true);
  const close=(e:MouseEvent)=>{if(details.current&&!(e.target instanceof Element&&e.target.closest('summary')))details.current.open=false;};
  const key=(e:KeyboardEvent)=>{if(e.key==='Escape'&&details.current)details.current.open=false;};
  document.addEventListener('click',close);document.addEventListener('keydown',key);
  return()=>{document.removeEventListener('click',close);document.removeEventListener('keydown',key);};
 },[]);
 useEffect(()=>{if(ready)try{localStorage.setItem('itaka-size',String(size));localStorage.setItem('itaka-dark',dark?'yes':'no')}catch{}},[size,dark,ready]);
 useEffect(()=>{
  const update=()=>{const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);if(progress.current)progress.current.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/max))+')';};
  window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);
  const ro=new ResizeObserver(update);if(root.current)ro.observe(root.current);update();
  return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update);ro.disconnect()};
 },[]);
 return <div ref={root} className={styles.bookPage+(dark?' '+styles.dark:'')} style={{'--font':size+'px'} as React.CSSProperties}><header><nav aria-label="Настройки чтения"><a href={meta.back.href}>{meta.back.label}</a><details ref={details}><summary>{meta.tocLabel}</summary><div>{meta.toc.map(t=><a key={t.href} href={t.href} onClick={()=>{if(details.current)details.current.open=false;}}>{t.label}</a>)}</div></details><button aria-label="Уменьшить шрифт" onClick={()=>setSize(s=>Math.max(16,s-1))}>{meta.controls.less}</button><button aria-label="Увеличить шрифт" onClick={()=>setSize(s=>Math.min(30,s+1))}>{meta.controls.more}</button><button aria-label="Переключить тему" aria-pressed={dark} onClick={()=>setDark(d=>!d)}>{dark?meta.controls.day:meta.controls.theme}</button></nav><div id="progress" ref={progress}/></header>{children}</div>;
}
