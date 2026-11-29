// Render one readable PR archive per repository from reviewed PR summaries.
export function renderOpenSource(repos,page,esc){
const result={};
const gallery=`<div class="heading opensource-heading"><h1>Open Source</h1></div><ul class="opensource-list" aria-label="Open source projects">${repos.map(r=>`<li><a href="${esc(r.id)}/"><img src="../assets/logos/${esc(r.logo)}" alt="" width="88" height="88"><h2>${esc(r.name)}</h2></a></li>`).join("")}</ul>`;
result["open-source/index.html"]=page("Open Source — Mashrafee Aryan","Open source projects.",gallery,"../","open source");
for(const r of repos){
const statusOrder={"Merged":0,"Open":1,"Draft":2,"Closed · Draft":3};
const counts=Object.entries(statusOrder).map(([status])=>[status,r.prs.filter(pr=>pr[2]===status).length]).filter(([,count])=>count);
const summary=`<div class="pr-summary" aria-label="Pull request status summary"><span><strong>${r.prs.length}</strong> PR${r.prs.length===1?"":"s"}</span>${counts.map(([status,count])=>`<span class="${status==="Merged"?"pr-merged":""}"><strong>${count}</strong> ${status==="Closed · Draft"?"closed":esc(status.toLowerCase())}</span>`).join("")}</div>`;
const cards=[...r.prs].sort((a,b)=>statusOrder[a[2]]-statusOrder[b[2]]||b[0]-a[0]).map(([n,title,status,problem,solution,benchmark])=>{
const url=`https://github.com/${esc(r.repo)}/pull/${n}`;
const resultText=benchmark?` <span class="pr-result">${esc(benchmark)}</span>`:"";
return `<article class="pr-card"><div class="pr-card-head"><h2>${esc(title)}</h2><div class="pr-card-meta"><a href="${url}" target="_blank" rel="noopener noreferrer">PR #${n} ↗</a><span class="pr-status ${status==="Merged"?"pr-merged":""}">${esc(status)}</span></div></div><p><strong>Problem:</strong> ${esc(problem)}</p><p><strong>${benchmark?"Solution &amp; result":"Solution"}:</strong> ${esc(solution)}${resultText}</p></article>`;
}).join("");
const body=`<a class="back-link" href="../">← Open Source</a><div class="heading opensource-heading pr-heading"><div class="pr-heading-title"><img src="../../assets/logos/${esc(r.logo)}" alt="" width="44" height="44"><h1>${esc(r.name)}</h1><a class="pr-all-link" href="https://github.com/${esc(r.repo)}/pulls?q=is%3Apr+author%3AMashrafeeAryan" target="_blank" rel="noopener noreferrer">All my PRs on GitHub ↗</a></div>${summary}</div><section class="pr-list" aria-label="Pull requests">${cards}</section><p class="pr-source">PR statuses checked Nov 28, 2026.</p>`;
result[`open-source/${r.id}/index.html`]=page(`${r.name} — Mashrafee Aryan`,`Pull requests in ${r.name}.`,body,"../../","open source");
}
return result;
}
