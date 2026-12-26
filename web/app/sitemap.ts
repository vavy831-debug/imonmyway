import type { MetadataRoute } from 'next';
import {poems,articles} from '../lib/content';
import site from '../content/site.json';
export default function sitemap(): MetadataRoute.Sitemap {
 return ['/', '/itaka', ...articles().map(a=>'/articles/'+a.meta.slug), ...poems().map(p=>'/poems/'+p.slug)].map(route=>({url:new URL(route,site.baseUrl).href}));
}
