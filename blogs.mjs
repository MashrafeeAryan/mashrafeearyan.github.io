// Render the blog archive and individual article pages from structured content.
export function renderBlogPages(posts,page,esc){
 const categories={nvidia:{label:"NVIDIA MatX",logo:"nvidia-blog.svg"},parquet:{label:"Apache Parquet",logo:"parquet-blog.svg"},pulse2bp:{label:"Pulse2BP",logo:"pulse2bp.svg"},cloudstack:{label:"Apache CloudStack",logo:"cloudstack-blog.svg"}};
 const date=d=>new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
 const logo=(p,prefix)=>`<img class="blog-logo" src="${prefix}assets/logos/${categories[p.category].logo}" alt="${categories[p.category].label} logo" width="64" height="64">`;
 const inline=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
 const renderBlock=b=>{
  if(b.type==="rich")return `<p>${b.runs.map(r=>{let t=esc(r.text);if(r.bold)t=`<strong>${t}</strong>`;if(r.italic)t=`<em>${t}</em>`;return r.url?`<a href="${esc(r.url)}">${t}</a>`:t}).join("")}</p>`;
  if(b.type==="list")return `<ul>${b.items.map(item=>`<li>${inline(item)}</li>`).join("")}</ul>`;
  if(b.type==="table"){
   const [headers,...rows]=b.rows;
   const alignment=i=>b.numericColumns?.includes(i)?' class="article-table-number"':"";
   const head=headers.map((cell,i)=>`<th scope="col"${alignment(i)}>${esc(cell)}</th>`).join("");
   const body=rows.map(row=>`<tr>${row.map((cell,i)=>`<td${alignment(i)}>${esc(cell)}</td>`).join("")}</tr>`).join("");
   return `<div class="article-table"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }
  if(b.type==="image")return `<figure class="article-figure" data-image="${b.number}"><img src="../../${esc(b.src)}" alt="${esc(b.text)}" loading="lazy" decoding="async"></figure>`;
  if(b.type==="placeholder")return `<figure class="article-placeholder" data-image="${b.number}"><figcaption>Image ${b.number} — ${esc(b.text)} (coming soon)</figcaption></figure>`;
  return b.type==="code"?`<pre><code>${esc(b.text)}</code></pre>`:`<p>${inline(b.text)}</p>`;
 };
 const sorted=[...posts].sort((a,b)=>b.date.localeCompare(a.date));
 const out={};
 const list=sorted.map(p=>`<article class="blog-item"><a class="blog-thumbnail" href="${esc(p.slug)}/" tabindex="-1" aria-hidden="true">${logo(p,'../')}</a><div><div class="blog-meta"><span>${esc(categories[p.category].label)}</span><time datetime="${esc(p.date)}">${date(p.date)}</time></div>${p.title?`<h2><a href="${esc(p.slug)}/">${esc(p.title)}</a></h2>`:""}${p.summary?`<p>${esc(p.summary)}</p>`:""}<a class="blog-read" href="${esc(p.slug)}/">Read article <span aria-hidden="true">→</span></a></div></article>`).join('');
 out['blogs/index.html']=page('Blogs — Mashrafee Aryan','Notes on open-source work.',`<div class="heading blog-heading"><h1>Blogs</h1><span class="micro">Newest first</span></div><p class="blog-intro">Things I love to write about.</p><section class="blog-list" aria-label="Articles">${list||'<p>No articles yet.</p>'}</section>`,'../','blogs');
 for(const p of sorted){
  const renderSection=s=>{const h=s.level||2;const heading=s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.heading)}</a>`:esc(s.heading||"");return (s.heading?`<h${h}>${heading}</h${h}>`:"")+s.blocks.map(renderBlock).join("");};
  let content="";
  for(let i=0;i<p.sections.length;i++){const s=p.sections[i];if(!s.collapsed){content+=renderSection(s);continue;}let end=i+1;while(end<p.sections.length&&(p.sections[end].level||2)>(s.level||2))end++;content+=`<details class="article-details"><summary><span>${esc(s.heading)}</span><span class="article-chevron" aria-hidden="true"></span></summary><div class="article-details-content">${s.blocks.map(renderBlock).join("")}${p.sections.slice(i+1,end).map(renderSection).join("")}</div></details>`;i=end-1;}
  const source=p.source?`<div class="article-source"><a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">View the pull request on GitHub ↗</a></div>`:'';
  out[`blogs/${p.slug}/index.html`]=page((p.title||categories[p.category].label)+' — Mashrafee Aryan',p.summary,`<article class="blog-article"><a class="back-link" href="../">← All blogs</a><header class="article-header">${logo(p,'../../')}<div class="blog-meta"><span>${esc(categories[p.category].label)}</span><time datetime="${esc(p.date)}">${date(p.date)}</time></div>${p.title?`<h1>${esc(p.title)}</h1>`:""}<p class="article-byline">Mashrafee Aryan</p></header><div class="article-body">${content}${source}</div></article>`,'../../','blogs');
 }
 return out;
}
