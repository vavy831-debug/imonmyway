import { type Block, renderInline } from '../lib/markdown';
export function MarkdownBlocks({items,reading=false}:{items:Block[];reading?:boolean}){
 return <>{items.map((block,i)=>{
   const Tag=block.kind;
   const html=renderInline(block.text,!reading);
   return <Tag key={i} id={block.id} className={block.role} style={block.role==='attribution'?{textAlign:'right',fontSize:'.85em'}:undefined} dangerouslySetInnerHTML={{__html:html}}/>;
 })}</>;
}
