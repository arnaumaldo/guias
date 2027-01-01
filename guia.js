// Común a todas las guías: botones de copiar, comentario ya escrito y otras guías recomendadas.
{
for(const b of document.querySelectorAll('.copiar')){const t=document.getElementById(b.dataset.de||'texto'),n=b.textContent;let r;
b.addEventListener('click',async()=>{
  const s=t.tagName=='PRE'?t.textContent:[...t.querySelectorAll('p,li')].map(p=>(p.tagName=='LI'?[...p.parentNode.children].indexOf(p)+1+'. ':'')+p.textContent.trim()).join('\n');
  try{await navigator.clipboard.writeText(s);b.textContent='Copiado';const g=b.parentNode.querySelector('.gracias');if(g)g.hidden=false}
  catch{getSelection().selectAllChildren(t);b.textContent='Seleccionado: cópialo'}
  clearTimeout(r);r=setTimeout(()=>b.textContent=n,3000);
})}
const E=document.querySelectorAll('.elige button'),d=document.getElementById('dicho');
for(const b of E)b.addEventListener('click',async()=>{
  for(const q of E)q.setAttribute('aria-pressed',q===b);
  const c=b.dataset.c;
  try{await navigator.clipboard.writeText(c);d.textContent=`Copiado: «${c}». Pégalo en los comentarios del vídeo.`}
  catch{d.textContent=`Escribe en los comentarios: «${c}».`}
});
// clips: solo se mueven a la vista; al tocarlos se paran o siguen
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,C=document.querySelectorAll('.clip video');
const V=new IntersectionObserver(L=>{for(const x of L){const v=x.target;if(!x.isIntersecting)v.pause();else if(!quieto&&!v.dataset.parado)v.play().catch(()=>{})}},{threshold:.4});
for(const v of C){V.observe(v);const m=v.parentNode;if(quieto)m.classList.add('parado');v.addEventListener('play',()=>m.classList.remove('parado'));v.addEventListener('pause',()=>{if(quieto||v.dataset.parado)m.classList.add('parado')});const toca=()=>{if(v.paused){delete v.dataset.parado;v.play()}else{v.dataset.parado=1;v.pause()}};
v.tabIndex=0;v.addEventListener('click',toca);v.addEventListener('keydown',e=>{if(e.key==' '||e.key=='Enter'){e.preventDefault();toca()}})}
const o=document.getElementById('otras'),yo=location.pathname.split('/').filter(x=>x&&x!='index.html').pop()+'/';
if(o&&location.protocol!='file:')fetch('../').then(r=>r.ok?r.text():'').then(t=>{
  const g=[...new DOMParser().parseFromString(t,'text/html').querySelectorAll('.guia')].filter(a=>a.getAttribute('href')!=yo&&!(Date.parse(a.dataset.desde)>Date.now())).slice(0,3);
  if(g.length)o.replaceChildren(...g.map(a=>{const c=document.importNode(a,true);c.hidden=false;c.setAttribute('href','../'+a.getAttribute('href'));const m=c.querySelector('img');if(m)m.setAttribute('src','../'+m.getAttribute('src'));return c}))}).catch(()=>{});
}
