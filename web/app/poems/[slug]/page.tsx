import {notFound} from 'next/navigation';
import {poems} from '../../../lib/content';
import {JsonLd,pageMetadata} from '../../../lib/seo';
import {NoirCanvas} from '../../../components/NoirCanvas';
import site from '../../../content/site.json';
import styles from '../../../styles/poem.module.css';
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return poems().map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props){const {slug}=await params;const poem=poems().find(p=>p.slug===slug);if(!poem)notFound();return pageMetadata(poem.seo,'/poems/'+poem.slug);}
export default async function PoemPage({params}:Props){
 const {slug}=await params,p=poems().find(p=>p.slug===slug);if(!p)notFound();
 return <div className={styles.poemPage}><JsonLd name={p.title} description={p.description} route={'/poems/'+p.slug}/><main><nav><a href="/#poems">← Стихотворения</a> · <a href="/">{site.author}</a></nav><p><small>{p.cycle}</small></p><h1>{p.title}</h1><article>{p.body.split('\n\n').map((stanza,i)=><p key={i} className={p.partMarkers.includes(i)?'num':undefined}>{p.partMarkers.includes(i)?stanza:stanza.split('\n').map((line,j)=><span key={j}>{line}</span>)}</p>)}</article><nav>{p.navigation.map((n,i)=><span key={n.href}>{i>0?' · ':null}<a href={n.href}>{n.label}</a></span>)}</nav><details className="poem-art"><summary>Иллюстрация</summary><NoirCanvas title={p.title} illustration={p.illustration} large/></details></main></div>;
}
