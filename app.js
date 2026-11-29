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
