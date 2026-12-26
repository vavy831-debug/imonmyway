'use client';
import {useEffect,useRef,useState} from 'react';
import site from '../content/site.json';
export function QuoteCarousel(){
 const {quotes,quoteLabel,quoteButton}=site.sections.philosophy;
 const [i,setI]=useState(0),[out,setOut]=useState(false);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 const next=()=>{if(out)return;setOut(true);timer.current=setTimeout(()=>{setI(v=>(v+1)%quotes.length);setOut(false);},matchMedia('(prefers-reduced-motion: reduce)').matches?0:320);};
 const q=quotes[i];return <div className="thought rv" aria-live="polite"><div className="thought-bar"><span className="mono">{String(i+1).padStart(2,'0')} / {String(quotes.length).padStart(2,'0')}</span><span className="mono">{quoteLabel}</span></div><blockquote className={out?'out':undefined}>{q.t}</blockquote><span className="from mono"><a href={'/poems/'+q.id}>«{q.n}» →</a></span><div className="thought-bar"><button className="btn" type="button" onClick={next}>{quoteButton}</button></div></div>;
}
export function CopyContact(){
 const {email,copy}=site.sections.contact;
 const [status,setStatus]=useState('');const ref=useRef<HTMLAnchorElement>(null);const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 useEffect(()=>()=>{if(timer.current)clearTimeout(timer.current)},[]);
 const handle=async()=>{try{await navigator.clipboard.writeText(email);setStatus('Скопировано');}catch{if(ref.current){const range=document.createRange();range.selectNodeContents(ref.current);const selection=getSelection();selection?.removeAllRanges();selection?.addRange(range);}setStatus('Выделите адрес и скопируйте');}if(timer.current)clearTimeout(timer.current);timer.current=setTimeout(()=>setStatus(''),2200);};
 return <><a className="big rv" href={'mailto:'+email} ref={ref}>{email}</a><div className="copyrow rv"><button className="btn ghost" type="button" onClick={handle}>{copy}</button><span className="mono" role="status">{status}</span></div></>;
}
