import type { Metadata } from 'next';
import type { Seo } from './content';
import site from '../content/site.json';
export function pageMetadata(seo:Seo,route:string,image?:string):Metadata{
 return {title:seo.title,description:seo.description,alternates:{canonical:route},openGraph:{title:seo.ogTitle||seo.title,description:seo.ogDescription||seo.description,url:route,type:route==='/'?'website':'article',...(image?{images:[image]}:{})},twitter:{card:'summary',title:seo.ogTitle||seo.title,description:seo.ogDescription||seo.description}};
}
export function JsonLd({name,description,route,kind='CreativeWork'}:{name:string;description:string;route:string;kind?:string}){
 const value={'@context':'https://schema.org','@type':kind,name,description,url:new URL(route,site.baseUrl).href,...(kind==='Person'?{}:{author:{'@type':'Person',name:site.author,url:site.baseUrl+'/'}})};
 return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(value).replace(/</g,'\\u003c')}}/>;
}
