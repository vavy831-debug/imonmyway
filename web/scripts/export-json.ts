import fs from 'node:fs';
import path from 'node:path';
import { poems, prefaces, articles } from '../lib/content';
const dir=path.join(process.cwd(),'public','api');
fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(path.join(dir,'content.json'),JSON.stringify({version:1,poems:poems(),preface:prefaces(),articles:articles().map(({meta,body})=>({...meta,body}))},null,2)+'\n');
console.log('Exported '+poems().length+' poems and '+articles().length+' article(s).');
