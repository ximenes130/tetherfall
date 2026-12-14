// Socorro: morte da nave, reboque pago e reparo do casco.
// Expõe: killShip, salvage, payTow, openTow, towCost, rescue, doRescue, repCost, repair, paintRep,
//   initSocorro
function killShip(){const s=G.ship;burst(s.x,s.y,40,'#ffb000',220,1,3);G.shake=14;snd(70,.5,'sawtooth',.08,-30);buzz(120);
 const tc=towCost(s.x,s.y)+10,salv=salvage();for(const h of G.hooked)h.hk=false;G.hooked=[];G.bin=0;G.binT=0;G.stats.deaths++;s.dead=1.4;if(clOn('semrb')){G.forceFail=true;band('NAVE PERDIDA · CONTRATO ENCERRADO','#ff5a4f',2.5,true);return}
 if(adOk('p2')){G.towPend={kind:'dead',tc,salv,at:G.t+.7};adOffer('p2','d'+G.stats.deaths)}else payTow('dead',tc)}
const salvage=()=>{let v=G.bin||0;for(const h of G.hooked)v+=value(h);return Math.round(v*S.r.ad2Keep/100)};
function payTow(kind,tc){G.credits-=tc;G.stats.towSpend+=tc;feedP(kind==='dead'?`Casco destruído: reboque −${fmt(tc)} cr, volta com 40% do casco`:`Rebocado de volta: −${fmt(tc)} cr`,1)}
function openTow(){const o=G.towPend;o.at=1e9;$('towTitle').textContent=o.kind==='dead'?'Casco destruído':'Sem combustível';$('towSub').textContent=o.kind==='dead'?'A Kaiden reboca a nave até a doca, onde ela volta com 40% do casco. A carga ficou para trás.':'A Kaiden reboca a nave até a doca. A carga se solta no caminho.';
 $('bTowPay').textContent=`Pagar reboque: −${fmt(o.tc)} cr`;$('bTowAd').textContent=o.salv>0?`Reboque grátis + ${fmt(o.salv)} cr da carga`:'Reboque grátis';setMode('tow')}
const towCost=(x,y)=>Math.round(S.r.towBase+S.r.towK*dockD(x,y)/1000);
function rescue(){if(mode!=='play')return;const s=G.ship,tc=towCost(s.x,s.y);if(adOk('p2')){G.towPend={kind:'fuel',tc,salv:salvage(),at:0};adOffer('p2','f'+G.stats.rescues+':'+Math.round(G.t));openTow();return}doRescue();payTow('fuel',tc)}
function doRescue(){const s=G.ship;for(const h of G.hooked)h.hk=false;G.hooked=[];G.bin=0;G.binT=0;G.stats.rescues++;Object.assign(s,{x:C.dock.x,y:C.dock.y,vx:0,vy:0,fuel:G.P.fuelMax})}

function repCost(){const s=G.ship,miss=Math.ceil(G.P.hullMax-s.hull);return{miss,cost:miss*S.r.repair}}
function repair(){const s=G.ship,{miss}=repCost();if(miss<1)return;const afford=G.credits>0?Math.floor(G.credits/S.r.repair):0,pts=Math.min(miss,afford);
 if(pts<=0){toast(`Créditos insuficientes: reparo custa ${S.r.repair} cr por ponto`,1);return}
 G.credits-=pts*S.r.repair;s.hull=Math.min(G.P.hullMax,s.hull+pts);G.stats.repair+=pts*S.r.repair;snd(420,.12,'triangle',.05,240);
 toast(pts<miss?`Reparo parcial: +${pts} de casco (−${pts*S.r.repair} cr)`:`Casco reparado (−${pts*S.r.repair} cr)`);paintRep()}
function paintRep(){if(!G)return;const{miss,cost}=repCost(),t=miss>0?`Reparar casco: ${fmt(cost)} cr (${S.r.repair} cr/pt)`:'';$('bRep').textContent=t;$('bRepM').textContent=t;$('bRepM').style.display=miss>0?'block':'none'}
// Botões do reboque pago. Chamada por main.js.
function initSocorro(){
$('bTowPay').addEventListener('click',()=>{const o=G.towPend;if(!o)return;G.towPend=null;if(o.kind==='fuel')doRescue();payTow(o.kind,o.tc);setMode('play')});
$('bTowAd').addEventListener('click',()=>{const o=G.towPend;if(!o)return;showAd('p2',$('bTowAd').textContent,()=>{G.towPend=null;if(o.kind==='fuel')doRescue();G.credits+=o.salv;G.stats.adCr+=o.salv;feedP(o.salv>0?`Reboque grátis: +${fmt(o.salv)} cr resgatados da carga`:'Reboque grátis')},'play',()=>setMode('tow'))});
}
