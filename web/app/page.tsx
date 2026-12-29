import type {ReactNode} from 'react';
import site from '../content/site.json';
import {poems,prefaces,type LinkData,type Poem} from '../lib/content';
import {JsonLd,pageMetadata} from '../lib/seo';
import {HomeMotion} from '../components/HomeMotion';
import {HomeNavigation} from '../components/HomeNavigation';
import {Hero} from '../components/Hero';
import {Essays} from '../components/Essays';
import essays from '../content/essays.json';
import {NoirCanvas} from '../components/NoirCanvas';
import {QuoteCarousel,CopyContact} from '../components/QuoteAndCopy';
export const metadata=pageMetadata(site.seo,'/');
const s=site.sections;
type SectionId=keyof typeof s;
function Section({id,children,view=false}:{id:SectionId;children:ReactNode;view?:boolean}){
 const x=s[id], heading=<h2 className="rv">{x.heading.before}{x.heading.breakBefore&&<br/>}<em>{x.heading.em}</em></h2>;
 return <section id={id} className={'sec'+(id==='inner-work'?' inner-work':'')}><div className="in"><div className="label"><b>{x.number}</b><span className="mono">{x.label}</span></div><div>{view?<div className="view-top">{heading}<p className="lede rv">{s.view.lead}</p></div>:heading}{children}</div></div></section>;
}
function Action({link,className='btn'}:{link:LinkData;className?:string}){return <a href={link.href} className={className} download={link.download} aria-label={link.ariaLabel} target={link.external?'_blank':undefined} rel={link.external?'noopener':undefined}>{link.label}</a>}
function Rows({items}:{items:{label:string;text:string}[]}){return <ul className="rows rv">{items.map(i=><li key={i.label}><span className="k">{i.label}</span><span className="v">{i.text}</span></li>)}</ul>}
function Grid({items,three=false,thinker=false}:{items:{labels:string[];title:string;text:string;quote?:string}[];three?:boolean;thinker?:boolean}){
 return <div className={'grid '+(three?'three ':'')+'rv'}>{items.map(i=><article className={'cell'+(thinker?' thinker':'')} key={i.title}>{thinker?<><div><span className="mono">{i.labels[0]}</span><h3>{i.title}</h3></div><q>{i.quote}</q></>:<><div className="n">{i.labels.map((label,j)=><span key={j} className={'mono'+(j===1&&three?' tags':'')}>{label}</span>)}</div><div><h3>{i.title}</h3></div></>}<p>{i.text}</p></article>)}</div>;
}
function Verse({body}:{body:string}){return <>{body.split('\n\n').map((stanza,i)=><p key={i}>{stanza.split('\n').map((line,j)=><span key={j}>{line}</span>)}</p>)}</>}
function Literature(){const {book,article}=s.literature;return <Section id="literature"><div className="book rv"><a className="cover" href="/itaka" aria-label={book.coverLabel}><img src="/images/itaka-cover.jpg" width={1024} height={1536} loading="lazy" alt={book.coverAlt}/></a><div><span className="mono">{book.kicker}</span><h3>{book.title}</h3><p>{book.description}</p><div className="book-actions">{book.actions.map((a,i)=><Action key={a.href} link={a} className={i?'btn ghost':'btn'}/>)}</div><Action link={book.more} className="more-poems"/></div></div><div className="rv" style={{marginTop:'4rem',borderTop:'1px solid var(--line-2)',paddingTop:'2rem'}}><span className="mono">{article.kicker}</span><h3 style={{fontFamily:'var(--serif)',fontSize:'2rem',margin:'1rem 0'}}>{article.title}</h3><p>{article.description}</p><Action link={article.action} className="btn ghost"/></div></Section>}
function InnerWork(){const x=s['inner-work'];return <Section id="inner-work"><p className="lede rv">{x.lead}</p><p className="lede rv"><Action link={x.course}/></p><details className="inner-overview rv"><summary>{x.overview.title} <span aria-hidden="true"/></summary><div>{x.overview.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</div></details><div className="inner-cards rv">{x.spaces.map(sp=><details className="inner-card project-details" data-project key={sp.title}><summary><span className="mono">{sp.kicker}</span><h3>{sp.title}</h3><span className="project-toggle" aria-hidden="true"/></summary><div className="project-body"><p>{sp.text}</p><div className="inner-tags" aria-label={sp.tagLabel}>{sp.tags.map(t=><span key={t}>{t}</span>)}</div>{sp.actions.length>1?<div className="inner-actions">{sp.actions.map(a=><Action key={a.href} link={a}/>)}</div>:<Action link={sp.actions[0]}/>}</div></details>)}</div></Section>}
function Poetry({all}:{all:Poem[]}){
 const x=s.poems,bySlug=new Map(all.map(p=>[p.slug,p]));
 return <Section id="poems"><div className="preface rv"><span className="mono">{x.prefaceLabel}</span><div className="pre-grid">{prefaces().map(p=><article key={p.slug}><h3>{p.title}</h3><div className="ptext"><Verse body={p.body}/></div></article>)}</div></div><div className="notes rv">{x.notes.map(n=><div key={n.label}><span className="mono">{n.label}</span><p>{n.text}</p></div>)}</div>{x.cycles.map(c=><div className="cycle rv" key={c.number}><div className="cycle-head"><span className="mono">{c.number}</span><h3>{c.title}</h3><p>{c.description}</p></div><div className="pgrid">{c.poems.map(slug=>{const p=bySlug.get(slug)!;return <a className="pcard" key={slug} href={'/poems/'+slug}><div className="pic"><NoirCanvas illustration={p.illustration} title={p.title}/></div><h4>{p.title} <i>→</i></h4><span className="mono">{p.cardLabel}</span></a>})}</div></div>)}</Section>;
}
export default function Home(){
 const all=poems();
 return <HomeMotion slugs={site.poemOrder}><JsonLd name={site.author} description={site.seo.ogDescription} route="/" kind="Person"/><HomeNavigation/><main><Hero/><Literature/><InnerWork/><Section id="view" view><Essays items={essays.view}/></Section><Section id="craft"><p className="lede rv">{s.craft.lead}</p><Essays items={essays.craft}/></Section><Section id="philosophy"><Grid items={s.philosophy.cards} three thinker/><p className="sub rv">Путь мысли и литературы</p><Essays items={essays.philosophy}/><QuoteCarousel/></Section><Section id="science"><p className="lede rv">{s.science.lead}</p><Essays items={essays.science}/></Section><Poetry all={all}/><Section id="projects"><Grid items={s.projects.cards}/></Section><Section id="contact"><CopyContact/></Section></main><footer><div className="in"><span className="mono">© {new Date().getFullYear()} {site.footer.author}</span><a className="mono" href="#home" style={{textDecoration:'none'}}>{site.footer.top}</a></div></footer></HomeMotion>;
}
