// Validate the actual upload directory, without contacting a Cloudflare account.
import {readFile,readdir,stat} from 'node:fs/promises';
import {resolve,relative,sep} from 'node:path';

const config=JSON.parse(await readFile('wrangler.json','utf8'));
const root=resolve(config.pages_build_output_dir);
const files=[];
async function walk(directory){
  for(const entry of await readdir(directory,{withFileTypes:true})){
    const path=resolve(directory,entry.name);
    if(entry.isSymbolicLink())throw new Error(`Pages upload contains a symlink: ${relative(root,path)}`);
    if(entry.isDirectory())await walk(path);
    else if(entry.isFile())files.push({path,name:relative(root,path).split(sep).join('/'),size:(await stat(path)).size});
  }
}
await walk(root);
if(files.length>20000)throw new Error(`Cloudflare Pages Free allows 20,000 files; found ${files.length}`);
for(const file of files){
  if(file.size>25*1024*1024)throw new Error(`Pages asset exceeds 25 MiB: ${file.name}`);
  if(file.name.split('/').some(part=>part.startsWith('.env')||part==='node_modules'||part==='.git'))throw new Error(`Private/build-only file in upload directory: ${file.name}`);
}
const names=new Set(files.map(file=>file.name));
for(const name of ['index.html','404.html','shop/index.html','gardens/index.html','bazi/index.html','chakras/index.html','studio/index.html','studio/styles/index.html','product/clock-wood/index.html']){
  if(!names.has(name))throw new Error(`Missing exported route: ${name}`);
}
if(names.has('_worker.js'))throw new Error('This Pages project should contain static files only');

const missing=new Set();
let htmlCount=0;
for(const file of files.filter(file=>file.name.endsWith('.html'))){
  htmlCount++;
  const html=await readFile(file.path,'utf8');
  for(const match of html.matchAll(/\b(?:src|href)=["']([^"']+)["']/g)){
    const reference=match[1].replaceAll('&amp;','&');
    if(/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(reference))continue;
    const url=new URL(reference,`https://pages-check.invalid/${file.name}`);
    const path=decodeURIComponent(url.pathname).replace(/^\//,'');
    const candidates=[path,`${path.replace(/\/$/,'')}/index.html`];
    if(path==='')candidates.push('index.html');
    if(!candidates.some(candidate=>names.has(candidate)))missing.add(`${file.name} → ${reference}`);
  }
}
if(missing.size)throw new Error(`Missing internal links/assets:\n${[...missing].slice(0,15).join('\n')}`);
const largest=files.reduce((a,b)=>a.size>b.size?a:b);
console.log(`Pages export ready: ${files.length} files, ${htmlCount} HTML pages, ${(files.reduce((sum,file)=>sum+file.size,0)/1024/1024).toFixed(1)} MiB total.`);
console.log(`Largest asset: ${largest.name} (${(largest.size/1024/1024).toFixed(2)} MiB). All checked internal links and assets exist.`);
