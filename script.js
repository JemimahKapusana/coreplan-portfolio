const nav=document.getElementById('navigation'), menu=document.querySelector('.menu-btn');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus()}});
const links=[...nav.querySelectorAll('a')], sections=[...document.querySelectorAll('.chapter')], progress=document.querySelector('.read-progress');
let pending=false;
function update(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,100*scrollY/max):0)+'%';let current='';for(const section of sections){if(section.getBoundingClientRect().top<=innerHeight*.34)current=section.id}links.forEach(link=>{if(link.hash==='#'+current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});pending=false}
function queue(){if(!pending){pending=true;requestAnimationFrame(update)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);update();
const motion=document.querySelector('.motion-toggle');motion.addEventListener('click',()=>{const paused=document.documentElement.classList.toggle('motion-paused');motion.setAttribute('aria-pressed',String(paused));motion.textContent=paused?'Resume motion':'Pause motion'});
const load=document.getElementById('load-demo'), target=document.getElementById('demo-target');
load.addEventListener('click',()=>{if(target.hidden){const iframe=document.createElement('iframe');iframe.title='ALP-hface machine failure prediction playground';iframe.src='https://alp-hface-ai4i-failure-prediction.static.hf.space/index.html';iframe.referrerPolicy='strict-origin-when-cross-origin';iframe.loading='eager';target.replaceChildren(iframe);target.hidden=false;load.textContent='Hide interactive demo';load.setAttribute('aria-expanded','true')}else{target.hidden=true;target.replaceChildren();load.textContent='Load interactive demo ↘';load.setAttribute('aria-expanded','false')}queue()});load.setAttribute('aria-expanded','false');load.setAttribute('aria-controls','demo-target');
