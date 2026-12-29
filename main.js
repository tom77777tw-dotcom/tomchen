const menu=document.getElementById('menu-button'),nav=document.getElementById('site-nav');
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','開啟選單');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const opening=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(opening));menu.setAttribute('aria-label',opening?'關閉選單':'開啟選單');nav.classList.toggle('open',opening)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const tabs=[...document.querySelectorAll('[role="tab"]')];
function select(tab,focus=false){tabs.forEach(t=>{const active=t===tab;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!active});if(focus)tab.focus()}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(tab));tab.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();let next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;select(tabs[next],true)}})});
const copy=document.getElementById('copy-email'),status=document.getElementById('copy-status');
copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('tom77777tw@gmail.com');status.textContent='已複製 Email。'}catch{status.textContent='請長按或選取上方 Email 進行複製。'}});
const history=document.getElementById('history');let oldOpen=false;
window.addEventListener('beforeprint',()=>{oldOpen=history.open;history.open=true});
window.addEventListener('afterprint',()=>{history.open=oldOpen});
document.getElementById('print').addEventListener('click',()=>window.print());
