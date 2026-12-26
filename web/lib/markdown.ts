import MarkdownIt from 'markdown-it';
export type Block = {kind:'p'|'h1'|'h2'|'h3'|'h4'|'blockquote'; text:string; id?:string; role?:string; section?:string};
const inline=new MarkdownIt({html:false,linkify:false,typographer:false,breaks:true});
const multiline=new MarkdownIt({html:false,linkify:false,typographer:false,breaks:false});
for (const md of [inline,multiline]) {
 const original=md.renderer.rules.link_open;
 md.renderer.rules.link_open=(tokens,idx,opts,env,self)=>{
  const href=String(tokens[idx].attrGet('href')||'');
  if(href.startsWith('/downloads/'))tokens[idx].attrSet('download','');
  if(/^#ref\d+$/.test(href))tokens[idx].attrSet('aria-label','Вернуться к тексту');
  return original?original(tokens,idx,opts,env,self):self.renderToken(tokens,idx,opts);
 };
}
export function blocks(body:string):Block[] {
 return body.split(/\n\n+/).filter(Boolean).map(chunk=>{
   const m=chunk.match(/^<!-- (.*) -->\n/);
   const info=m?JSON.parse(m[1]) as Pick<Block,'id'|'role'|'section'>:{};
   const raw=m?chunk.slice(m[0].length):chunk;
   const heading=raw.match(/^(#{1,4}) /);
   if(heading)return {...info,kind:('h'+heading[1].length) as Block['kind'],text:raw.slice(heading[0].length)};
   if(raw.startsWith('> '))return {...info,kind:'blockquote',text:raw.replace(/^> /gm,'')};
   return {...info,kind:'p',text:raw};
 });
}
// Markdown-it escapes HTML; explicit numbered reference syntax is converted to safe accessible anchors.
export function renderInline(text:string, lineBreaks:boolean){
 const md=lineBreaks?inline:multiline;
 return text.split(/(\[\^\d+\])/g).map(part=>{
   const note=part.match(/^\[\^(\d+)\]$/);
   return note?'<sup id="ref'+note[1]+'"><a href="#note'+note[1]+'">['+note[1]+']</a></sup>':md.renderInline(part);
 }).join('');
}
