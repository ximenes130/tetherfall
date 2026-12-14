// Aviso de rotação, tela cheia e pausa ao trocar de aba.
// Expõe: checkRot, fsEl, inFrame, fsOK, ownUrl, paintFs, openOwn, toggleFs, initTela
function checkRot(){const need=isTouch&&H>W&&!rotOk&&mode==='play';$('ovRot').classList.toggle('show',need)}
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement;
let inFrame=false;try{inFrame=window.self!==window.top}catch(_){inFrame=true}
const fsOK=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),ownUrl=/^https?:/.test(location.href)?location.href.split('#')[0]:null;
function paintFs(){for(const b of document.querySelectorAll('.fsb'))b.textContent=fsEl()?'Sair da tela cheia':fsOK?'Tela cheia':ownUrl&&inFrame?'Abrir em tela cheia (nova aba)':'Tela cheia'}
function openOwn(){const a=document.createElement('a');a.href=ownUrl;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}
async function toggleFs(){if(!fsOK&&!fsEl()){if(ownUrl&&inFrame){openOwn();toast('Abrindo o jogo numa aba própria: lá o botão Tela cheia funciona');return}toast('O visualizador bloqueia tela cheia. No Android, abra no Chrome; no iPhone, use Compartilhar → Adicionar à Tela de Início.',1);return}try{if(fsEl()){await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}else{const el=document.documentElement,rq=el.requestFullscreen||el.webkitRequestFullscreen;if(!rq)throw new Error('sem suporte');await rq.call(el,{navigationUI:'hide'});try{await screen.orientation.lock('landscape')}catch(_){}}}
 catch(e){if(ownUrl&&inFrame){openOwn();toast('Tela cheia bloqueada aqui: abrindo o jogo numa aba própria')}else toast('Este navegador não deixou entrar em tela cheia. No iPhone, use Compartilhar → Adicionar à Tela de Início.',1)}setTimeout(paintFs,150)}

// Rotação, tela cheia e pausa ao sair da aba. Chamada por main.js.
function initTela(){
$('bRotOk').addEventListener('click',()=>{rotOk=true;checkRot()});
for(const b of document.querySelectorAll('.fsb'))b.addEventListener('click',toggleFs);paintFs();
document.addEventListener('fullscreenchange',()=>{paintFs();resize()});document.addEventListener('webkitfullscreenchange',()=>{paintFs();resize()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
}
