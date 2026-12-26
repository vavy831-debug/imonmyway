import fs from 'node:fs';
import path from 'node:path';
import site from '../content/site.json';
export type Seo = {title:string; description:string; ogTitle:string; ogDescription:string};
export type LinkData = {label:string; href:string; download?:string; ariaLabel?:string; external?:boolean};
export type Illustration = {scene:string; seed:number; options:Record<string,number|boolean>};
export type Poem = {title:string; slug:string; date?:string; description:string; body:string; cycle:string; cardLabel:string; tags:string[]; illustration:Illustration; partMarkers:number[]; navigation:LinkData[]; seo:Seo};
export type Preface = Pick<Poem,'title'|'slug'|'description'|'body'>;
type BaseDocument = {slug:string; title:string; description:string; seo:Seo; back:LinkData};
export type Article = BaseDocument & {date:string};
export type Book = BaseDocument & {author:string; coverAlt:string; tocLabel:string; toc:LinkData[]; controls:{less:string; more:string; theme:string; day:string}; creditLinks:LinkData[]};
const dir=path.join(process.cwd(),'content');
function json<T>(file:string):T { return JSON.parse(fs.readFileSync(path.join(dir,file),'utf8')) as T; }
export function poems():Poem[] {
  const files=fs.readdirSync(path.join(dir,'poems')).filter(f=>f.endsWith('.json'));
  const bySlug=new Map(files.map(f=>{const p=json<Poem>('poems/'+f);return [p.slug,p];}));
  if(site.poemOrder.length!==bySlug.size || site.poemOrder.some(slug=>!bySlug.has(slug)))throw new Error('Poem order and content files disagree');
  return site.poemOrder.map(slug=>bySlug.get(slug)!);
}
export function prefaces():Preface[] {return site.sections.poems.preface.map(slug=>json<Preface>('preface/'+slug+'.json'));}
export function document<T>(file:string):{meta:T; body:string} {
  const text=fs.readFileSync(path.join(dir,file),'utf8').replace(/\r\n/g, '\n');
  const m=text.match(/^---\n([\s\S]*?)\n---\n\n([\s\S]*)$/);
  if(!m)throw new Error('Missing metadata: '+file);
  return {meta:JSON.parse(m[1]) as T,body:m[2].trimEnd()};
}
export function articles(){return fs.readdirSync(path.join(dir,'articles')).filter(f=>f.endsWith('.md')).map(f=>document<Article>('articles/'+f));}
export function book(){return document<Book>('book/itaka.md');}
