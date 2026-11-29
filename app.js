// Optional case-study filtering; all pages and links work without JavaScript.
const filters=document.querySelector('.filters');
if(filters){
 filters.hidden=false;
 const buttons=[...filters.querySelectorAll('button')],cases=[...document.querySelectorAll('.case-card')];
 buttons.forEach(button=>button.addEventListener('click',()=>{
  let count=0;
  buttons.forEach(other=>other.setAttribute('aria-pressed',String(button===other)));
  cases.forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.group!==button.dataset.filter;if(!card.hidden)count++;});
  document.querySelector('#filter-count').textContent=count+' case studies shown';
 }));
}
function openLinkedCase(){const id=location.hash.slice(1);if(!/^case-\d+$/.test(id))return;const details=document.getElementById(id)?.querySelector('details');if(details)details.open=true;}
openLinkedCase();window.addEventListener('hashchange',openLinkedCase);

// A small shared scroll companion. It only appears while more content remains.
const scrollCat=document.createElement('button');
scrollCat.type='button';
scrollCat.className='scroll-cat';
scrollCat.hidden=true;
scrollCat.setAttribute('aria-label','Scroll down to explore more content');
scrollCat.innerHTML=`<span class="scroll-cat-message">psst... there's more</span><svg aria-hidden="true" viewBox="0 0 104 74" width="78" height="56" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path fill="var(--bg)" d="M21 35 23 9 39 23Q52 19 65 23L81 9 83 35Q94 60 52 63 10 60 21 35Z"/><path d="m26 17 9 10m43-10-9 10" opacity=".55"/><circle cx="39" cy="38" r="2.3" fill="currentColor" stroke="none"/><circle cx="65" cy="38" r="2.3" fill="currentColor" stroke="none"/><path d="m48 44 4 3 4-3m-4 3v3m-14 0-17-2m17 5-16 3m44-6 17-2m-17 5 16 3"/><path fill="var(--bg)" d="M29 61q-7 0-7 7h15q0-7-8-7Zm46 0q-8 0-8 7h15q0-7-7-7Z"/><path d="M47 65l5 5 5-5"/></g></svg>`;
document.body.append(scrollCat);
let catFrame=0;
function syncScrollCat(){
 catFrame=0;
 const remaining=document.documentElement.scrollHeight-window.scrollY-window.innerHeight;
 scrollCat.hidden=remaining<=40;
}
function queueScrollCat(){if(!catFrame)catFrame=requestAnimationFrame(syncScrollCat);}
scrollCat.addEventListener('click',()=>{
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 window.scrollBy({top:Math.max(240,Math.round(window.innerHeight*.8)),behavior:reduced?'auto':'smooth'});
});
window.addEventListener('scroll',queueScrollCat,{passive:true});
window.addEventListener('resize',queueScrollCat);
window.addEventListener('load',queueScrollCat);
document.addEventListener('toggle',queueScrollCat,true);
if('ResizeObserver' in window)new ResizeObserver(queueScrollCat).observe(document.body);
queueScrollCat();

// Privacy-friendly visitor analytics; no visible counter.
const analyticsScript = document.createElement('script');
analyticsScript.dataset.goatcounter = 'https://mashrafeearyan.goatcounter.com/count';
analyticsScript.async = true;
analyticsScript.src = 'https://gc.zgo.at/count.js';
document.head.appendChild(analyticsScript);
