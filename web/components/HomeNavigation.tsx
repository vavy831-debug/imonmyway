'use client';
import {useEffect,useState} from 'react';
import site from '../content/site.json';
export function HomeNavigation(){
 const [open,setOpen]=useState(false),[active,setActive]=useState('');
 useEffect(()=>{
  const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)setActive(e.target.id);}),{rootMargin:'-45% 0px -50% 0px'});
  site.nav.forEach(({id})=>{const sec=document.getElementById(id);if(sec)spy.observe(sec);});
  return ()=>spy.disconnect();
 },[]);
 useEffect(()=>{
  if(!open)return;
  const prev=document.body.style.overflow;document.body.style.overflow='hidden';
  const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);};
  document.addEventListener('keydown',close);
  return ()=>{document.body.style.overflow=prev;document.removeEventListener('keydown',close);};
 },[open]);
 return <><header className="nav"><div className="in"><a className="brand" href="#home">{site.brand}</a><nav className="links" aria-label="Разделы">{site.nav.map(n=><a key={n.id} href={'#'+n.id} className={active===n.id?'on':undefined} aria-current={active===n.id?'location':undefined}><span>{n.number}</span>{n.label}</a>)}</nav><button className="burger" type="button" aria-expanded={open} aria-controls="sheet" onClick={()=>setOpen(!open)}>{open?'Закрыть':'Меню'}</button></div></header><nav className="sheet" id="sheet" aria-label="Разделы" hidden={!open}>{site.nav.map(n=><a href={'#'+n.id} key={n.id} onClick={()=>setOpen(false)}>{n.label} <span>{n.number}</span></a>)}</nav></>;
}
