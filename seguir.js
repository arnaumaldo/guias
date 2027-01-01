// Aviso para seguir en Instagram. Sale una vez, cuando la guía ya ha servido: al copiar un mensaje o pasada la mitad.
// «Seguir» y «Ya te sigo» lo quitan para siempre; la X, durante 7 días. Solo guarda eso, y en el propio móvil.
{
const K='seguir',lee=()=>{try{return +localStorage.getItem(K)||0}catch{return 0}},guarda=t=>{try{localStorage.setItem(K,t)}catch{}};
const base=document.currentScript.src.replace(/seguir\.js.*/,''),inicio=Date.now(),fijo=document.querySelector('.sigue'),casa=!!document.querySelector('.lobby');
let hecho=Date.now()<lee(),a;
const fuera=t=>{guarda(t);a?.remove();a=null;document.removeEventListener('keydown',tecla)},SIEMPRE=8e15,tecla=e=>{if(e.key=='Escape')fuera(Date.now()+6048e5)};
const visible=()=>{const r=fijo?.getBoundingClientRect();return r&&r.top<innerHeight&&r.bottom>0};
function saca(){
  if(hecho||visible()||document.querySelector('dialog[open]'))return;
  hecho=true;removeEventListener('scroll',mira);
  a=document.createElement('aside');a.className='avisa';a.setAttribute('aria-label','Seguir en Instagram');
  a.innerHTML=`<button class="cierra" type="button" aria-label="Cerrar">×</button><div class="cab"><img src="${base}arnau.jpg?v=2" alt="" width="56" height="56"><b>${casa?'¿Te gustan?':'¿Te está sirviendo?'} <em>Sígueme</em></b></div><p>${casa?'Publico más trucos en Instagram, cada uno con su guía gratis.':'Publico más trucos como este en Instagram, cada uno con su guía gratis.'}</p><a class="btn" href="https://www.instagram.com/arnaumaldo.ia/" target="_blank" rel="noopener">Seguir en Instagram</a><button class="ya" type="button">Ya te sigo</button>`;
  a.querySelector('.cierra').onclick=()=>fuera(Date.now()+6048e5);
  a.querySelector('.ya').onclick=()=>fuera(SIEMPRE);
  a.querySelector('.btn').onclick=()=>setTimeout(()=>fuera(SIEMPRE),300);
  document.addEventListener('keydown',tecla);document.body.append(a);
}
function mira(){if(Date.now()-inicio>12000&&scrollY+innerHeight>document.documentElement.scrollHeight*.5)saca()}
if(!hecho){addEventListener('scroll',mira,{passive:true});
for(const b of document.querySelectorAll('.copiar'))b.addEventListener('click',()=>setTimeout(saca,5000))}
}
