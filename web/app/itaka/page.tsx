import {book} from '../../lib/content';
import {blocks} from '../../lib/markdown';
import {MarkdownBlocks} from '../../components/MarkdownBlocks';
import {BookReader} from '../../components/BookReader';
import {JsonLd,pageMetadata} from '../../lib/seo';
const b=book();
export const metadata=pageMetadata(b.meta.seo,'/itaka','/images/itaka-cover.jpg');
export default function Itaka(){
 const all=blocks(b.body),split=all.findIndex(x=>x.section==='credits');
 return <BookReader meta={b.meta}><JsonLd name={b.meta.title} description={b.meta.description} route="/itaka"/><main><div id="start"><img src="/images/itaka-cover.jpg" alt={b.meta.coverAlt} width={1024} height={1536}/><h1>{b.meta.title}</h1><p>{b.meta.author}</p></div><MarkdownBlocks items={all.slice(0,split)} reading/><div className="info" id="credits"><MarkdownBlocks items={all.slice(split)} reading/>{b.meta.creditLinks.map((a,i)=><span key={a.href}>{i>0?'   ':null}<a href={a.href}>{a.label}</a></span>)}</div></main></BookReader>;
}
