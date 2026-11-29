import {readFile,stat} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const data=JSON.parse(await readFile(path.join(root,'portfolio.json'),'utf8'));
const pages=['index.html','blogs/index.html','why/index.html','what/index.html','projects/index.html','open-source/index.html',...data.sections.map(s=>s.id+'/index.html')];
const posts=JSON.parse(await readFile(path.join(root,'blog-posts.json'),'utf8'));
for(const p of posts)pages.push('blogs/'+p.slug+'/index.html');
let count=0;
for(const file of pages){
 const html=await readFile(path.join(root,file),'utf8');
 if(!html.includes('<main id="main"')||!html.includes('class="primary-nav wrap"')||/Just breathe|I just do stuff/.test(html))throw Error('Invalid page '+file);
 for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(/^(https?:|mailto:|#)/.test(url))continue;
  const target=path.resolve(root,path.dirname(file),url.split(/[?#]/)[0]);
  if(target!==root&&!target.startsWith(root+path.sep))throw Error('Outside site '+url);
  const info=await stat(target);
  if(info.isDirectory())await stat(path.join(target,'index.html'));
  count++;
 }
}
for(const s of data.sections)for(const c of s.cases)for(const f of ['title','problem','contribution','result'])if(!c[f])throw Error('Missing '+f);
await stat(path.join(root,'assets','portrait.jpg'));
const homepage=await readFile(path.join(root,'index.html'),'utf8');
if(!homepage.includes('id="experience"')||(homepage.match(/class="experience-row"/g)||[]).length!==6)throw Error('Homepage experience timeline missing entries');
const blogIndex=await readFile(path.join(root,'blogs/index.html'),'utf8');
for(const p of posts){if(!blogIndex.includes('href="'+p.slug+'/'))throw Error('Missing blog article '+p.slug);}
const projectPage=await readFile(path.join(root,'projects/index.html'),'utf8');
if(!projectPage.includes('class="project-list"')||projectPage.includes('http-equiv="refresh"'))throw Error('Project index not generated');
for(const file of pages){const html=await readFile(path.join(root,file),'utf8');if(!/<a href="[^"]*projects\/"[^>]*>projects<\/a>/.test(html)||!html.includes('>open source</a>')||/LeetCode ↗/.test(html))throw Error('Incorrect navigation or footer '+file);}
console.log('Verified '+pages.length+' pages and '+count+' local links.');
