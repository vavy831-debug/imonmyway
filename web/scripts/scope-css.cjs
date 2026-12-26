const fs=require('node:fs'), postcss=require('postcss');
for(const name of ['home','poem','article','book']){
 const css=postcss.parse(fs.readFileSync('styles/'+name+'-source.css','utf8'));
 const base='.'+name+'Page';
 css.walkRules(rule=>{
   if(rule.parent.type==='atrule' && /keyframes$/.test(rule.parent.name))return;
   rule.selector=postcss.list.comma(rule.selector).map(s=>{
     if(s===':root.dark')return base+'.dark';
     if(s===':root'||s==='body')return base;
     if(s==='html')return ':global(html):has('+base+')';
     if(s.startsWith('body::'))return base+s.slice(4);
     if(s==='*')return base+', '+base+' :global(*)';
     if(s==='::selection')return base+'::selection, '+base+' :global(*::selection)';
     return base+' :global('+s+')';
   }).join(', ');
 });
 fs.writeFileSync('styles/'+name+'.module.css',css.toString()+'\n'+base+' {min-height:100vh;}\n');
}
