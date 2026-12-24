const el=s=>document.querySelector(s),root=document.documentElement;
let size=innerWidth<540?19:21,dark=false;
try{size=Number(localStorage.getItem('itaka-size'))||size;dark=localStorage.getItem('itaka-dark')==='yes'}catch{}
function update(){size=Math.min(30,Math.max(16,size));root.style.setProperty('--font',size+'px');root.classList.toggle('dark',dark);el('#theme').textContent=dark?'День':'Ночь';try{localStorage.setItem('itaka-size',size);localStorage.setItem('itaka-dark',dark?'yes':'no')}catch{}}
update();
el('#less').onclick=()=>{size--;update()};el('#more').onclick=()=>{size++;update()};el('#theme').onclick=()=>{dark=!dark;update()};
document.addEventListener('click',e=>{if(!e.target.closest('summary'))el('details').open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')el('details').open=false});
function progress(){el('#progress').style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight)))+')'}
window.addEventListener('scroll',progress,{passive:true});progress();
