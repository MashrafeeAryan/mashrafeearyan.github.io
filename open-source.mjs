// Render one PR archive per repository from reviewed PR summaries.
export function renderOpenSource(repos,page,esc){
const result={};
const gallery=`<div class="heading opensource-heading"><h1>Open Source</h1></div><ul class="opensource-list" aria-label="Open source projects">${repos.map(r=>`<li><a href="${esc(r.id)}/"><img src="../assets/logos/${esc(r.logo)}" alt="" width="88" height="88"><h2>${esc(r.name)}</h2></a></li>`).join("")}</ul>`;
result["open-source/index.html"]=page("Open Source — Mashrafee Aryan","Open source projects.",gallery,"../","open source");
for(const r of repos){
const cards=r.prs.map(([n,title,status,problem,solution,benchmark])=>`<article class="pr-card"><div class="pr-card-meta"><a href="https://github.com/${esc(r.repo)}/pull/${n}" target="_blank" rel="noopener noreferrer">PR #${n} ↗</a><span>${esc(status)}</span></div><h2>${esc(title)}</h2><p><strong>Problem:</strong> ${esc(problem)}</p><p><strong>Solution:</strong> ${esc(solution)}</p>${benchmark?`<p class="pr-benchmark"><strong>Benchmark:</strong> ${esc(benchmark)}</p>`:""}</article>`).join("");
const body=`<a class="back-link" href="../">← Open Source</a><div class="heading opensource-heading"><h1>${esc(r.name)}</h1></div><section class="pr-list" aria-label="Pull requests">${cards}</section><p class="pr-source"><a href="https://github.com/${esc(r.repo)}/pulls?q=is%3Apr+author%3AMashrafeeAryan" target="_blank" rel="noopener noreferrer">All my PRs on GitHub ↗</a> · Checked Nov 28, 2026</p>`;
result[`open-source/${r.id}/index.html`]=page(`${r.name} — Mashrafee Aryan`,`Pull requests in ${r.name}.`,body,"../../","open source");
}
return result;
}
