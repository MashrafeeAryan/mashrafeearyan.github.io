// Generate every static page from the existing portfolio data.
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {dirname} from 'node:path';
import {renderBlogPages} from './blogs.mjs';
import {renderProjects} from './projects.mjs';
import {renderOpenSource} from './open-source.mjs';
const openSource=JSON.parse(await readFile(new URL('./open-source.json',import.meta.url),'utf8'));
const projects=JSON.parse(await readFile(new URL('./projects.json',import.meta.url),'utf8'));
const posts=JSON.parse(await readFile(new URL('./blog-posts.json',import.meta.url),'utf8'));
const data=JSON.parse(await readFile(new URL('./portfolio.json',import.meta.url),'utf8'));
const experience = [
  {
    "date": "Sep 2026 – Dec 2026",
    "name": "Apache Arrow / Parquet",
    "role": "MLH × G-Research Software Engineering Fellow",
    "description": "Working on compression and reader/writer performance in Apache Arrow.",
    "href": "open-source/parquet/"
  },
  {
    "date": "Aug 2026 – Present",
    "name": "NVIDIA MatX",
    "role": "Open-source contributor",
    "description": "Working on tensor APIs, CUDA and multi-GPU synchronization.",
    "href": "open-source/matx/"
  },
  {
    "date": "Aug 2026 – Dec 2026",
    "name": "Microsoft × Break Through Tech",
    "role": "Machine Learning Fellow",
    "description": "Developing a machine learning pipeline for cuffless blood pressure estimation.",
    "href": "https://github.com/Break-Through-Tech/Microsoft-1A-educational-blood-pressure-estimation"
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
    "href": "publications/"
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
      "G-Research",
      "assets/logos/g-research.svg"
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
 const navItems=[["home",""],["blog","blogs/"],["projects","projects/"],["open source","open-source/"],["publications","publications/"],["why","why/"]];
 const page=(title,desc,body,prefix='',active='what',extra='')=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#edf0f3"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="stylesheet" href="${prefix}styles.css?v=editorial-publications-v2"><script src="${prefix}app.js?v=editorial-cat-v1" defer></script>${extra}</head>
<body><a class="skip-link" href="#main">Skip to content</a><header class="topbar"><nav class="primary-nav wrap" aria-label="Main navigation">${navItems.map(([label,path])=>`<a href="${prefix||'./'}${path}"${(label===active||(label==='blog'&&active==='blogs'))?' aria-current="page"':''}>${label}</a>`).join('')}</nav><div class="header-social" aria-label="Social links"><a href="https://github.com/MashrafeeAryan" target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.7 10.7 0 0 1 5.63 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.24 2.69.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/></svg></a><a href="https://www.linkedin.com/in/mashrafeearyan/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9.5h3ZM6.5 8.2A1.75 1.75 0 1 1 6.5 4.7a1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.7c0-1.12-.02-2.56-1.56-2.56-1.57 0-1.81 1.22-1.81 2.48V19h-3V9.5h2.88v1.3h.04a3.15 3.15 0 0 1 2.83-1.55C18.4 9.25 19 11.23 19 13.8Z"/></svg></a></div></header>
<main id="main" class="wrap page">${body}</main><footer><div class="wrap">${external('GitHub','https://github.com/MashrafeeAryan')}${external('LinkedIn','https://www.linkedin.com/in/mashrafeearyan/')}</div></footer></body></html>\n`;
 const heading=(name,aside='')=>`<div class="heading"><h1>${esc(name)}</h1>${aside?`<span class="micro">${esc(aside)}</span>`:''}</div>`;
 const links=c=>c.links.length?`<div class="refs">${c.links.map(([label,url])=>external(label,url)).join('')}</div>`:'';
 const result={};
 result['index.html']=page('Mashrafee Aryan','Personal website of Mashrafee Aryan.',heading('Mashrafee Aryan','Mississippi, USA')+`<div class="intro"><img class="portrait" src="assets/portrait.jpg" alt="Portrait of Mashrafee Aryan" width="800" height="800"><div class="intro-copy"><p>Hi! Nice to meet you!</p><p>Recently, I have been focusing on</p><ul class="intro-focus"><li>GPU computing and libraries through <a href="gpu/">NVIDIA MatX</a>.</li><li>Data processing and optimization in <a href="mlh/">Apache Parquet</a>.</li><li><a href="chexsa/">ChexsaAI</a>: Token-efficient AI agents that know you better than yourself.</li><li>Research: AI memory - memory retrieval in AI systems.</li><li>Wrapped up <a href="ai/">Pulse2BP</a> with Microsoft × Break Through Tech.</li></ul><div class="contact"><span class="micro">Links:</span>${external('GitHub','https://github.com/MashrafeeAryan')}${external('LinkedIn','https://www.linkedin.com/in/mashrafeearyan/')}<a href="mailto:mashrafeearyan@gmail.com">Email ↗</a></div></div></div>`+renderTimeline(experience),'','home');
 Object.assign(result,renderBlogPages(posts,page,esc));
 result['why/index.html']=page('Why — Mashrafee Aryan','About this personal website.',heading('Why?')+`<div class="prose"><p>I remember being asked during an interview, "Why work hard? Why not sit on a couch and get a cozy job? Why are you troubling yourself?"</p><p>It took me a few seconds to say, "Because I can."</p><p>From seventh grade to entering my twenties, my purpose has constantly changed. I locked in for academics not to become a valedictorian, but because academics could give me a better future. I locked in for research not to become a good researcher, but because research could give me a better future.</p><p>That has changed now.</p><p>Now, I do research because I can. Because the research I do can help people.</p><p>The open-source contributions I make to Apache Parquet and NVIDIA MatX are not groundbreaking. They are optimizations that make people's lives slightly easier, and that is groundbreaking enough for me.</p><p>When I try to build AI agents, the idea is to make AI cheaper and more accessible, so that a kid in Bangladesh can run it on his 8 GB RAM laptop.</p><p>The idea is always to make things a little better. To leave this world a little better than I found it.</p><p>But it all comes back to the fact that I can. If I can work harder, be better, and do exceptional things, why shouldn't I? I have privileges that many others never had.</p><p>So, when someone asks me why again?</p><p>I have an answer.</p><p><strong>Because I can.</strong></p></div>`,'../','why');
 result['what/index.html']=page('What — Mashrafee Aryan','Projects, contributions, research and experiments.',heading('What')+`<p class="work-intro">Projects, contributions, research and experiments. Some things appear in more than one section.</p><div class="work-layout"><nav class="work-menu" aria-label="Work index"><span class="micro">Index</span>${data.sections.map((s,i)=>`<a href="#work-${esc(s.id)}">${String(i+1).padStart(2,'0')} / ${esc(s.name)}</a>`).join('')}</nav><div>${data.sections.map(s=>`<section class="work-group" id="work-${esc(s.id)}"><h2><a href="../${esc(s.id)}/">${esc(s.name)} <span class="arrow">↗</span></a></h2><p>${esc(s.intro)}</p>${s.cases.map((c,i)=>`<details class="work-entry"><summary><h3>${esc(c.title)}</h3></summary><div class="org">${esc(c.org)}</div><p>${esc(c.summary)}</p>${links(c)}<div class="refs"><a href="../${esc(s.id)}/#case-${i+1}">Full case study ↗</a></div></details>`).join('')}</section>`).join('')}</div></div>`,'../','what');
 for(const s of data.sections){
 const filters=s.groups?`<div class="filters" role="group" aria-label="Filter case studies" hidden><button type="button" data-filter="all" aria-pressed="true">All work</button>${s.groups.map(g=>`<button type="button" data-filter="${esc(g)}" aria-pressed="false">${esc(g)}</button>`).join('')}</div><p id="filter-count" class="sr-only" aria-live="polite"></p>`:'';
 const cases=s.cases.map((c,i)=>`<article class="case-card" id="case-${i+1}" data-group="${esc(c.group||'all')}"><div class="case-meta"><span>${esc(c.org)}</span><span>${esc(c.status)}</span></div><h2>${esc(c.title)}</h2><p>${esc(c.summary)}</p><ul class="tags" aria-label="Technologies">${c.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul><details><summary>Read the case study</summary><div class="case-story"><h3>The problem</h3><p>${esc(c.problem)}</p><h3>What I did</h3><p>${esc(c.contribution)}</p><h3>Outcome &amp; status</h3><p>${esc(c.result)}</p></div></details>${links(c)}</article>`).join('');
 result[s.id+'/index.html']=page(s.name+' — Mashrafee Aryan',s.intro,`<a class="back-link" href="../what/">← All work</a>`+heading(s.name)+`<p class="prose section-intro">${esc(s.intro)}</p><nav class="section-nav" aria-label="Portfolio sections">${data.sections.map(o=>`<a href="../${esc(o.id)}/"${o.id===s.id?' aria-current="page"':''}>${esc(o.name)}</a>`).join('')}</nav>${filters}<div class="case-grid">${cases}</div>${s.cases.some(c=>c.links.some(([,url])=>url.includes('/pull/')))?`<p class="source-note">PR statuses checked ${esc(data.checked)}. Follow each PR for the latest review and merge state.</p>`:''}`,'../','what');
 }
 result['projects/index.html']=page('Projects — Mashrafee Aryan','Things I build.',renderProjects(projects,esc),'../','projects');
 Object.assign(result,renderOpenSource(openSource,page,esc));
 result['publications/index.html']=page('Publications — Mashrafee Aryan','Research publications.',"<div class=\"heading opensource-heading\"><h1>Publications</h1></div><section class=\"publication-list\" aria-label=\"Publications\"><article class=\"publication-entry\"><p class=\"publication-meta\">RSC Applied Polymers · Review article · May 28, 2026</p><h2><a href=\"https://doi.org/10.1039/D5LP00380F\" target=\"_blank\" rel=\"noopener noreferrer\">Convergence of high throughput experimentation and machine learning to rapidly advance application-specific polymer development ↗</a></h2><p class=\"publication-authors\"><strong>Mashrafee Aryan</strong>‡, Daniel Struble‡, Felix Campbell, Saroj Upreti, S. M. Ashik Abedin, Aahil Khambawla, Jeetain Mittal, Michael S. Dimitriyev, Emily B. Pentzer, Svetlana A. Sukhishvili, Xiaodan Gu and Boran Ma.</p><p>A review of how high-throughput experimentation, automation and machine learning can accelerate polymer discovery and development.</p><p class=\"publication-doi\"><a href=\"https://doi.org/10.1039/D5LP00380F\" target=\"_blank\" rel=\"noopener noreferrer\">DOI: 10.1039/D5LP00380F ↗</a></p></article></section>",'../','publications');
 return result;
}
const pages=render(data);
for(const [path,html] of Object.entries(pages)){await mkdir(new URL(dirname(path)+'/',import.meta.url),{recursive:true});await writeFile(new URL(path,import.meta.url),html);}
console.log('Generated '+Object.keys(pages).length+' static pages.');
