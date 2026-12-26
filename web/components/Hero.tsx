'use client';
import {useEffect,useRef} from 'react';
import site from '../content/site.json';
export function Hero(){
 const section=useRef<HTMLElement>(null),canvas=useRef<HTMLCanvasElement>(null),portrait=useRef<HTMLElement>(null);
 useEffect(()=>{
  const hero=section.current,cv=canvas.current,photo=portrait.current;
  if(!hero||!cv||!photo)return;
  const ctx=cv.getContext('2d');if(!ctx)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let R=1,ox=0,oy=0,W=0,H=0,narrow=false,running=false,raf=0,tx=.6,ty=-.35,cx=.6,cy=-.35,lastMouse=-1e9;
  const size=()=>{
   const rect=hero.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
   W=rect.width;H=rect.height;narrow=W<860;
   const contentWidth=Math.min(W,1216);
   R=narrow?Math.min(W*.4,190):Math.min(H*.44,contentWidth*.215,275);
   ox=narrow?W*.5:(W-contentWidth)/2+contentWidth*.77;oy=narrow?H-R-34:H*.5;
   photo.style.setProperty('--photo-x',ox+'px');photo.style.setProperty('--photo-y',oy+'px');photo.style.setProperty('--photo-size',R*1.72+'px');
   cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  };
  const draw=(now:number)=>{
   const step=narrow?10:13,t=now/1000;
   if(!reduced.matches&&now-lastMouse>2500){tx=Math.cos(t*.12)*.75;ty=-.25+Math.sin(t*.09)*.3;}
   cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;
   const len=Math.sqrt(cx*cx+cy*cy+.55*.55),lx=cx/len,ly=cy/len,lz=.55/len;
   ctx.clearRect(0,0,W,H);ctx.fillStyle='rgba(235,235,236,.1)';
   for(let y=step/2;y<H;y+=step)for(let x=step/2;x<W;x+=step){
    const dx=(x-ox)/R,dy=(y-oy)/R,r2=dx*dx+dy*dy;
    if(r2>1){ctx.fillRect(x-.5,y-.5,1,1);continue;}
    const b=dx*lx+dy*ly+Math.sqrt(1-r2)*lz;
    if(b<=.02){ctx.fillRect(x-.5,y-.5,1,1);continue;}
    ctx.fillStyle='rgba(235,235,236,'+(.35+.6*b).toFixed(2)+')';ctx.beginPath();ctx.arc(x,y,step*.52*Math.pow(b,.8),0,Math.PI*2);ctx.fill();ctx.fillStyle='rgba(235,235,236,.1)';
   }
  };
  const loop=(now:number)=>{draw(now);if(running)raf=requestAnimationFrame(loop);};
  const start=()=>{if(!running&&!reduced.matches){running=true;raf=requestAnimationFrame(loop);}};
  const stop=()=>{running=false;cancelAnimationFrame(raf);};
  const resize=()=>{size();draw(performance.now());};
  const move=(e:PointerEvent)=>{if(reduced.matches)return;const r=hero.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-r.left-ox)/(W*.4)));ty=Math.max(-1,Math.min(1,(e.clientY-r.top-oy)/(H*.4)));lastMouse=performance.now();};
  resize();const ro=new ResizeObserver(resize);ro.observe(hero);
  const io=new IntersectionObserver(es=>es[0].isIntersecting?start():stop());io.observe(hero);
  const motion=()=>{if(reduced.matches)stop();else if(hero.getBoundingClientRect().bottom>0)start();draw(performance.now());};
  reduced.addEventListener('change',motion);hero.addEventListener('pointermove',move);
  return()=>{stop();io.disconnect();ro.disconnect();reduced.removeEventListener('change',motion);hero.removeEventListener('pointermove',move);};
 },[]);
 const h=site.hero;
 return <section className="hero" id="home" ref={section}><canvas ref={canvas} aria-hidden="true"/><figure ref={portrait} className="hero-portrait"><img src="/images/portrait.jpg" alt={h.portraitAlt} width={900} height={900} fetchPriority="high" decoding="async"/></figure><div className="in"><span className="mono">{h.kicker}</span><h1><span>{h.name[0]}</span><span className="sec-line">{h.name[1]}</span></h1><p className="manifest">{h.manifest}</p><div className="hero-foot"><a href="#literature" className="cue mono"><i/>{h.cue}</a></div></div></section>;
}
