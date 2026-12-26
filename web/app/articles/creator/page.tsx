import {articles} from '../../../lib/content';
import {blocks} from '../../../lib/markdown';
import {MarkdownBlocks} from '../../../components/MarkdownBlocks';
import {JsonLd,pageMetadata} from '../../../lib/seo';
import styles from '../../../styles/article.module.css';
const a=articles().find(x=>x.meta.slug==='creator')!;
export const metadata=pageMetadata(a.meta.seo,'/articles/creator');
export default function Creator(){return <div className={styles.articlePage}><JsonLd name={a.meta.title} description={a.meta.description} route="/articles/creator"/><main><nav><a href={a.meta.back.href}>{a.meta.back.label}</a></nav><h1>{a.meta.title}</h1><MarkdownBlocks items={blocks(a.body)}/></main></div>;}
