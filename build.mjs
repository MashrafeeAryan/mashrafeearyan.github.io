// Generate every static page from the existing portfolio data.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {dirname} from 'node:path';
import {renderBlogPages} from './blogs.mjs';
import {renderProjects} from './projects.mjs';
const projects=JSON.parse(await readFile(new URL('./projects.json',import.meta.url),'utf8'));
const posts=JSON.parse(await readFile(new URL('./blog-posts.json',import.meta.url),'utf8'));
const data=JSON.parse(await readFile(new URL('./portfolio.json',import.meta.url),'utf8'));
const experience = [
  {
    "date": "Sep 2026 – Dec 2026",
    "name": "Apache Arrow / Parquet",
    "role": "MLH Software Engineering Fellow",
    "description": "Working on compression and reader/writer performance in Apache Arrow.",
    "href": "mlh/"
  },
  {
    "date": "Aug 2026 – Present",
    "name": "NVIDIA MatX",
    "role": "Open-source contributor",
    "description": "Working on tensor APIs, CUDA and multi-GPU synchronization.",
    "href": "gpu/"
  },
  {
    "date": "Aug 2026 – Dec 2026",
    "name": "Microsoft × Break Through Tech",
    "role": "Machine Learning Fellow",
    "description": "Developing a machine learning pipeline for cuffless blood pressure estimation.",
    "href": "ai/"
  },
  {
    "date": "Feb 2025 – Mar 2026",
    "name": "CampCrunch",
    "role": "Lead Full-Stack Developer",
    "description": "Built university dining data pipelines and led a four-developer team."
  },
  {
    "date": "Jan 2025 – Present",
    "name": "Ma Research Lab",
    "role": "System Integration Intern",
    "description": "Automating contact-angle measurement and experimental workflows.",
    "href": "research/"
  },
  {
    "date": "Mar 2024 – Dec 2024",
    "name": "Excel Limited",
    "role": "Software Engineering Intern",
    "description": "Worked on machine learning training pipelines and application performance."
  }
];
const experienceLogos=[
  [
    [
      "MLH",
      "https://static.mlh.io/brand-assets/logo/official/mlh-logo-color.svg"
    ],
    [
      "Apache Arrow",
      "assets/logos/arrow.svg"
    ],
    [
      "Apache Parquet",
      "https://upload.wikimedia.org/wikipedia/commons/4/47/Apache_Parquet_logo.svg"
    ]
  ],
  [
    [
      "NVIDIA",
      "https://upload.wikimedia.org/wikipedia/commons/a/a4/NVIDIA_logo.svg"
    ]
  ],
  [
    [
      "Microsoft",
      "https://upload.wikimedia.org/wikipedia/commons/2/25/Microsoft_icon.svg"
    ],
    [
      "Break Through Tech",
      "https://cdn-api.swapcard.com/public/images/c729bfb39a9a4b46bc251cb37a2f8b50.png"
    ]
  ],
  [
    [
      "CampCrunch",
      "assets/logos/campcrunch.png"
    ]
  ],
  [
    [
      "Ma Research Lab",
      "assets/logos/ma-research-lab.png"
    ]
  ],
  []
];
function logoRow(list){return list.length?`<div class="experience-logos">${list.map(([name,src])=>`<img src="${src}" alt="${name}" decoding="async" loading="lazy">`).join("")}</div>`:""}
function renderTimeline(experience){
 const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 return `<section class="experience" id="experience" aria-labelledby="experience-title"><h2 id="experience-title">Experience</h2><ol class="experience-list">${experience.map((e,i)=>`<li class="experience-row"><div class="experience-entry">${logoRow(experienceLogos[i]||[])}<span class="experience-date">${esc(e.date)}</span><h3>${e.href?`<a href="${esc(e.href)}">${esc(e.name)} <span class="experience-arrow" aria-hidden="true">↗</span></a>`:esc(e.name)}</h3><p class="experience-role">${esc(e.role)}</p></div></li>`).join('')}</ol></section>`;
}
function render(data){
 const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const external=(label,url)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
 const navItems=[['home',''],['blogs','blogs/'],['why','why/'],['what','what/'],['projects','projects/'],['open source','open-source/']];
 const page=(title,desc,body,prefix='',active='what',extra='')=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#edf0f3"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="stylesheet" href="${prefix}styles.css?v=${active==='home'?'editorial-blue-intro-focus':active==='blogs'?'editorial-blog-v1':active==='projects'?'editorial-projects-v2':active==='open source'?'editorial-open-source-v2':'editorial-blue'}"><script src="${prefix}app.js?v=editorial-blue" defer></script>${extra}</head>
<body><a class="skip-link" href="#main">Skip to content</a><header class="topbar"><nav class="primary-nav wrap" aria-label="Main navigation">${navItems.map(([label,path])=>`<a href="${prefix||'./'}${path}"${label===active?' aria-current="page"':''}>${label}</a>`).join('')}</nav></header>
<main id="main" class="wrap page">${body}</main><footer><div class="wrap">${external('GitHub','https://github.com/MashrafeeAryan')}${external('LinkedIn','https://www.linkedin.com/in/mashrafeearyan/')}</div></footer></body></html>\n`;
 const heading=(name,aside='')=>`<div class="heading"><h1>${esc(name)}</h1>${aside?`<span class="micro">${esc(aside)}</span>`:''}</div>`;
 const links=c=>c.links.length?`<div class="refs">${c.links.map(([label,url])=>external(label,url)).join('')}</div>`:'';
 const result={};
 result['index.html']=page('Mashrafee Aryan','Personal website of Mashrafee Aryan.',heading('Mashrafee Aryan','Mississippi, USA')+`<div class="intro"><img class="portrait" src="assets/portrait.jpg" alt="Portrait of Mashrafee Aryan" width="800" height="800"><div class="intro-copy"><p>Hi! Nice to meet you!</p><p>Recently, I have been focusing on</p><ul class="intro-focus"><li>GPU computing and libraries through <a href="gpu/">NVIDIA MatX</a>,</li><li>Data processing and performance optimization in <a href="mlh/">Apache Parquet</a>.</li></ul><p>In my free time, I work on <a href="chexsa/">ChexsaAI</a>. It is a long-term project to build autonomous AI agents that know you better than you know yourself.</p><p>I am also exploring a new research direction: AI memory. I am particularly interested in how AI systems can accurately remember and retrieve information from past experiences.</p><p>I just wrapped up my work on <a href="ai/">Pulse2BP</a> with Microsoft × Break Through Tech.</p><div class="contact"><span class="micro">Links:</span>${external('GitHub','https://github.com/MashrafeeAryan')}${external('LinkedIn','https://www.linkedin.com/in/mashrafeearyan/')}</div></div></div>`+renderTimeline(experience),'','home');
 Object.assign(result,renderBlogPages(posts,page,esc));
 result['why/index.html']=page('Why — Mashrafee Aryan','About this personal website.',heading('Why')+`<div class="prose"><p>I like figuring out how things work. Sometimes that means reading code; sometimes it means building something from scratch.</p><p>This website is for me as much as it is for anyone who finds it. A place to remember the things I've worked on, what I've learned, and what I want to explore next.</p></div>`,'../','why');
 result['what/index.html']=page('What — Mashrafee Aryan','Projects, contributions, research and experiments.',heading('What')+`<p class="work-intro">Projects, contributions, research and experiments. Some things appear in more than one section.</p><div class="work-layout"><nav class="work-menu" aria-label="Work index"><span class="micro">Index</span>${data.sections.map((s,i)=>`<a href="#work-${esc(s.id)}">${String(i+1).padStart(2,'0')} / ${esc(s.name)}</a>`).join('')}</nav><div>${data.sections.map(s=>`<section class="work-group" id="work-${esc(s.id)}"><h2><a href="../${esc(s.id)}/">${esc(s.name)} <span class="arrow">↗</span></a></h2><p>${esc(s.intro)}</p>${s.cases.map((c,i)=>`<details class="work-entry"><summary><h3>${esc(c.title)}</h3></summary><div class="org">${esc(c.org)}</div><p>${esc(c.summary)}</p>${links(c)}<div class="refs"><a href="../${esc(s.id)}/#case-${i+1}">Full case study ↗</a></div></details>`).join('')}</section>`).join('')}</div></div>`,'../','what');
 for(const s of data.sections){
 const filters=s.groups?`<div class="filters" role="group" aria-label="Filter case studies" hidden><button type="button" data-filter="all" aria-pressed="true">All work</button>${s.groups.map(g=>`<button type="button" data-filter="${esc(g)}" aria-pressed="false">${esc(g)}</button>`).join('')}</div><p id="filter-count" class="sr-only" aria-live="polite"></p>`:'';
 const cases=s.cases.map((c,i)=>`<article class="case-card" id="case-${i+1}" data-group="${esc(c.group||'all')}"><div class="case-meta"><span>${esc(c.org)}</span><span>${esc(c.status)}</span></div><h2>${esc(c.title)}</h2><p>${esc(c.summary)}</p><ul class="tags" aria-label="Technologies">${c.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><details><summary>Read the case study</summary><div class="case-story"><h3>The problem</h3><p>${esc(c.problem)}</p><h3>What I did</h3><p>${esc(c.contribution)}</p><h3>Outcome &amp; status</h3><p>${esc(c.result)}</p></div></details>${links(c)}</article>`).join('');
 result[s.id+'/index.html']=page(s.name+' — Mashrafee Aryan',s.intro,`<a class="back-link" href="../what/">← All work</a>`+heading(s.name)+`<p class="prose section-intro">${esc(s.intro)}</p><nav class="section-nav" aria-label="Portfolio sections">${data.sections.map(o=>`<a href="../${esc(o.id)}/"${o.id===s.id?' aria-current="page"':''}>${esc(o.name)}</a>`).join('')}</nav>${filters}<div class="case-grid">${cases}</div>${s.cases.some(c=>c.links.some(([,url])=>url.includes('/pull/')))?`<p class="source-note">PR statuses checked ${esc(data.checked)}. Follow each PR for the latest review and merge state.</p>`:''}`,'../','what');
 }
 result['projects/index.html']=page('Projects — Mashrafee Aryan','Things I build.',renderProjects(projects,esc),'../','projects');
 result['open-source/index.html']=page('Open Source — Mashrafee Aryan','Open source projects.',"<div class=\"heading opensource-heading\"><h1>Open Source</h1></div><ul class=\"opensource-list\" aria-label=\"Open source projects\"><li><img src=\"../assets/logos/nvidia-blog.svg\" alt=\"\" width=\"88\" height=\"88\"><h2>NVIDIA MatX</h2></li><li><img src=\"../assets/logos/parquet-blog.svg\" alt=\"\" width=\"88\" height=\"88\"><h2>Apache Parquet</h2></li><li><img src=\"../assets/logos/dosbox-staging.svg\" alt=\"\" width=\"88\" height=\"88\"><h2>DOSBox Staging</h2></li><li><img src=\"../assets/logos/cloudstack.svg\" alt=\"\" width=\"88\" height=\"88\"><h2>Apache CloudStack</h2></li></ul>",'../','open source');
 return result;
}
const pages=render(data);
for(const [path,html] of Object.entries(pages)){await mkdir(new URL(dirname(path)+'/',import.meta.url),{recursive:true});await writeFile(new URL(path,import.meta.url),html);}
console.log('Generated '+Object.keys(pages).length+' static pages.');
