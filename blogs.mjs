// Render the blog archive and individual article pages from structured content.
export function renderBlogPages(posts,page,esc){
 const categories={nvidia:{label:"NVIDIA MatX",logo:"nvidia-blog.svg"},parquet:{label:"Apache Parquet",logo:"parquet-blog.svg"},pulse2bp:{label:"Pulse2BP",logo:"pulse2bp.svg"}};
 const date=d=>new Intl.DateTimeFormat('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
 const logo=(p,prefix)=>`<img class="blog-logo" src="${prefix}assets/logos/${categories[p.category].logo}" alt="${categories[p.category].label} logo" width="64" height="64">`;
 const inline=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>');
 const renderBlock=b=>{if(b.type==="rich")return `<p>${b.runs.map(r=>{let t=esc(r.text);if(r.bold)t=`<strong>${t}</strong>`;if(r.italic)t=`<em>${t}</em>`;return r.url?`<a href="${esc(r.url)}">${t}</a>`:t}).join("")}</p>`;if(b.type==="table")return `<div class="article-table"><table><thead><tr>${b.rows[0].map(c=>`<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${b.rows.slice(1).map(row=>`<tr>${row.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;if(b.type==="image")return `<figure class="article-figure" data-image="${b.number}"><img src="../../${esc(b.src)}" alt="${esc(b.text)}" loading="lazy" decoding="async"></figure>`;if(b.type==="placeholder")return `<figure class="article-placeholder" data-image="${b.number}"><figcaption>Image ${b.number} — ${esc(b.text)} (coming soon)</figcaption></figure>`;return b.type==="code"?`<pre><code>${esc(b.text)}</code></pre>`:`<p>${esc(b.text).replace(/`([^`]+)`/g,'<code>$1</code>')}</p>`};
 const sorted=[...posts].sort((a,b)=>b.date.localeCompare(a.date));
 const out={};
 const list=sorted.map(p=>`<article class="blog-item"><a class="blog-thumbnail" href="${esc(p.slug)}/" tabindex="-1" aria-hidden="true">${logo(p,'../')}</a><div><div class="blog-meta"><span>${esc(categories[p.category].label)}</span><time datetime="${esc(p.date)}">${date(p.date)}</time></div><h2><a href="${esc(p.slug)}/">${esc(p.title)}</a></h2><p>${esc(p.summary)}</p><a class="blog-read" href="${esc(p.slug)}/">Read article <span aria-hidden="true">→</span></a></div></article>`).join('');
 out['blogs/index.html']=page('Blogs — Mashrafee Aryan','Notes on open-source work.',`<div class="heading blog-heading"><h1>Blogs</h1><span class="micro">Newest first</span></div><p class="blog-intro">Things I love to write about.</p><section class="blog-list" aria-label="Articles">${list||'<p>No articles yet.</p>'}</section>`,'../','blogs');
 for(const p of sorted){
  const content=p.sections.map(s=>{const h=s.level||2;return (s.heading?`<h${h}>${esc(s.heading)}</h${h}>`:"")+s.blocks.map(renderBlock).join("")}).join('');
  const source=p.source?`<div class="article-source"><a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer">View the pull request on GitHub ↗</a></div>`:'';
  out[`blogs/${p.slug}/index.html`]=page(p.title+' — Mashrafee Aryan',p.summary,`<article class="blog-article"><a class="back-link" href="../">← All blogs</a><header class="article-header">${logo(p,'../../')}<div class="blog-meta"><span>${esc(categories[p.category].label)}</span><time datetime="${esc(p.date)}">${date(p.date)}</time></div><h1>${esc(p.title)}</h1><p class="article-byline">Mashrafee Aryan</p></header><div class="article-body">${content}${source}</div></article>`,'../../','blogs');
 }
 return out;
}
