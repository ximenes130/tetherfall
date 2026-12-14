// Fluxo de telas (show, setMode), pausa e loja da doca.
// Expõe: ovs, show, setMode, pause, resume, scl, r5, modCost, ri, rrCost, rollShop, openMods, paintShop,
//   initFluxo
const ovs=['ovStart','ovHelp','ovMods','ovBox','ovSum','ovTree','ovPause','ovSet','ovRot','ovAd','ovTow','ovHangar'];
function show(id){for(const o of ovs)$(o).classList.toggle('show',o===id);const play=!id;$('ctl').style.display=play?'grid':'none';$('bPause').style.display=play?'block':'none'}
function setMode(m){mode=m;show({start:'ovStart',help:'ovHelp',mods:'ovMods',box:'ovBox',sum:'ovSum',tree:'ovTree',pause:'ovPause',set:'ovSet',ad:'ovAd',tow:'ovTow',hangar:'ovHangar'}[m]||null);if(m==='set')paintAdTel();inp.joy=null;inp.aim=null;if(inp.mouse)inp.mouse.down=false;inp.brakeBtn=false;checkRot()}
function pause(){if(mode==='play')setMode('pause')}
function resume(){setMode('play')}
const scl=()=>Math.pow(C.taxG,G.turn-1),r5=n=>Math.max(5,Math.round(n/5)*5);
const modCost=(m,ri=0)=>r5(m.c*scl()*(1+.5*lvl(m.id))*RAR[ri].cost*(favOn('desc')?.8:1)),rrCost=()=>r5(C.rerollBase*scl()*Math.pow(1.5,G.shop.rr));
function rollShop(){const pool=PU.filter(m=>(!m.flag||S.f[m.flag])&&!(m.id==='drone'&&G.drones>=3));const pick=[];while(pick.length<3&&pool.length)pick.push({id:pool.splice(Math.random()*pool.length|0,1)[0].id,r:rollRar()});G.shop.pick=pick;G.shop.fx=true}
function openMods(tot){if(!G.shop||G.t>=G.shop.next){G.shop={rr:0,pick:[],next:G.t+S.r.shopT};rollShop()}G.shop.tot=tot;paintShop();setMode('mods')}
function paintShop(){const sh=G.shop,owned=G.mods,tax=G.quota,cr=G.credits;paintFinish();
 const rem=Math.max(0,Math.ceil(sh.next-G.t));$('modTitle').textContent=sh.tot>0?`Doca · viagem entregue: +${fmt(sh.tot)} cr`:'Doca';
 $('modWallet').innerHTML=`Créditos <b class="${cr>=tax?'ok':''}">${fmt(cr)}</b> · cota ${fmt(tax)} cr · novo estoque em ${Math.floor(rem/60)}:${String(rem%60).padStart(2,'0')} de jogo`;
 $('modList').innerHTML=sh.pick.map((pk,ix)=>{const m=PU.find(x=>x.id===pk.id),ra=RAR[pk.r],c=modCost(m,pk.r),ok=cr>=c&&!pk.sold;const lv=lvl(m.id),ev=S.f.evo&&EVO.some(e=>e.req[1]===m.id);return`<button class="b mod" data-ix="${ix}" ${ok?'':'disabled'} style="${S.f.rar?`border-color:${ra.c}`:''}"><i class="ic">${svgIc(m,S.f.rar?ra.c:'#22e6ff')}</i><b>${m.n}</b><small>${S.f.rar?`<span style="color:${ra.c}">${ra.n}${pk.r?` · potência ×${String(ra.k).replace('.',',')}`:''}</span> · `:''}${lv?`Nível ${lv} → ${lv+1}`:'Novo'}</small><span>${m.d}${ev?' <i class="evh">Reage a um módulo da árvore.</i>':''}</span><em class="${ok||pk.sold?'':'bad'}">${pk.sold?'Comprado':fmt(c)+' cr'}</em></button>`}).join('');
 if(sh.fx){sh.fx=false;const best=Math.max(...sh.pick.map(q=>q.r));if(S.f.rar&&best>=2){const els=$('modList').querySelectorAll('.mod');sh.pick.forEach((q,i)=>{if(q.r>=2)domLuck(els[i],q.r===3?2:1,RAR[q.r].c,false)});const t=best===3?2:1;LT[t].notes.forEach((f,i)=>setTimeout(()=>snd(f,.16,'triangle',.05),i*70));buzz(LT[t].vib);G.stats.lucky[t]++;if(best===3)band('OFERTA LENDÁRIA NA LOJA','#ffd166',2.2)}}
 const rc=rrCost();$('bReroll').textContent=`Sortear de novo: ${fmt(rc)} cr`;$('bReroll').disabled=cr<rc;
 $('modCur').textContent=(owned.length?'Melhorias ativas: '+modsSummary():'Nenhuma melhoria ativa neste turno.')+(G.tree.length?' · Árvore: '+G.tree.length+' módulos':'');
 paintRep();paintModAds()}
// Loja da doca e navegação entre telas. Chamada por main.js.
function initFluxo(){
$('modList').addEventListener('click',e=>{const b=e.target.closest('.mod');if(!b||b.disabled)return;const pk=G.shop.pick[+b.dataset.ix],m=PU.find(x=>x.id===pk.id),c=modCost(m,pk.r);if(pk.sold||G.credits<c)return;G.credits-=c;G.stats.modSpend+=c;m.f(G.P,RAR[pk.r].k);G.mods.push(m.id);pk.sold=true;if(!clOn('gelo'))G.ship.fuel=G.P.fuelMax;snd(600,.1,'triangle',.05,200);toast(`${m.n} nível ${lvl(m.id)} (−${fmt(c)} cr)`);paintShop()});
$('bReroll').addEventListener('click',()=>{const c=rrCost();if(G.credits<c)return;G.credits-=c;G.stats.rrSpend+=c;G.stats.rerolls++;G.shop.rr++;rollShop();snd(500,.08,'square',.04,300);paintShop()});
$('bSkip').addEventListener('click',()=>{snd(300,.06,'triangle',.03);setMode('play')});
$('bNext').addEventListener('click',()=>openHangar());
$('bPlay').addEventListener('click',()=>openHangar());
$('bPause').addEventListener('click',pause);$('bResume').addEventListener('click',resume);
$('bRestart').addEventListener('click',()=>{newContract();setMode('play')});
}
