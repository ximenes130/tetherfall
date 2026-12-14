// Anúncios simulados, telemetria de anúncios e contratos, sessão e exportação em CSV.
// Expõe: ADP, today, T, saveT, tP, tD, usd, adOk, adOffer, adRun, showAd, adTick, adClose, paintModAds,
//   adSumTxt, paintSumAds, paintAdTel, DL, sessOn, initAnuncios
const ADP={p1:'1 · Dobrar viagem',p2:'2 · Reboque grátis',p3:'3 · Reparo grátis',p4:'4 · Sorteio grátis',p5:'5 · Sucata extra',p7:'7 · Tempo extra'};
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
let T={p:{},days:{},rev:0};try{Object.assign(T,ldJ('tf_ads',{}))}catch(e){}
const saveT=()=>{svJ('tf_ads',T)};
const tP=p=>T.p[p]||(T.p[p]={o:0,v:0,a:0,f:0}),tD=()=>{const k=today();return T.days[k]||(T.days[k]={v:0,rev:0,sess:0})};
const usd=v=>'US$ '+v.toFixed(v<1?3:2).replace('.',',');
function adOk(p){if(!G||!S.f.ads||!S.f['ad'+p.slice(1)])return false;if(tD().v>=S.r.adDay)return false;return(G.adUse[p]||0)<(p==='p1'?S.r.ad1N:1)}
function adOffer(p,key){const k=p+':'+key;if(G.adSeen[k])return;G.adSeen[k]=1;tP(p).o++;saveT()}
let adRun=null;
function showAd(p,label,onReward,back,onCancel){if(!adOk(p))return;const fail=Math.random()*100<S.r.adFail;adRun={p,onReward,onCancel,back,t:0,done:false,fail};
 $('adView').classList.toggle('fail',fail);$('adBar').style.width='0';$('adSub').textContent=fail?'':`${S.r.adDur} s`;$('bAdX').style.display=fail?'none':'block';
 $('adTxt').textContent=fail?'Nenhum anúncio disponível agora. Tente de novo mais tarde.':`Assista até o fim para receber: ${label}.`;
 const ok=$('bAdOk');ok.disabled=!fail;ok.textContent=fail?'Voltar':`Receber: ${label}`;
 if(fail){tP(p).f++;saveT()}else adRun.iv=setInterval(adTick,100);setMode('ad')}
function adTick(){const a=adRun;if(!a)return;a.t+=.1;const k=Math.min(1,a.t/S.r.adDur);$('adBar').style.width=(k*100)+'%';$('adSub').textContent=k<1?`${Math.ceil(S.r.adDur-a.t)} s`:'Concluído';
 if(k>=1&&!a.done){a.done=true;clearInterval(a.iv);$('bAdOk').disabled=false;$('bAdX').style.display='none';snd(880,.12,'triangle',.05);buzz(20)}}
function adClose(grant){const a=adRun;if(!a)return;clearInterval(a.iv);adRun=null;
 if(grant&&a.done){const rev=S.r.eCPMr/1000,d=tD();d.v++;d.rev+=rev;tP(a.p).v++;T.rev=(T.rev||0)+rev;saveT();G.adUse[a.p]=(G.adUse[a.p]||0)+1;G.stats.adV++;G.stats.adRev+=rev;setMode(a.back);a.onReward();snd(990,.15,'triangle',.05,300)}
 else{if(!a.fail){tP(a.p).a++;saveT();G.stats.adAb++}setMode(a.back);if(a.onCancel)a.onCancel()}}
function paintModAds(){const el=$('modAds'),sh=G.shop,b=[];
 if(sh.tot>=S.r.ad1Min&&sh.dbl!==G.stats.anchors&&adOk('p1')){adOffer('p1',G.stats.anchors);b.push(`<button class="b ad" data-ad="p1">Dobrar esta viagem: +${fmt(sh.tot)} cr</button>`)}
 if(repCost().miss>0&&adOk('p3')){adOffer('p3',G.stats.anchors);b.push('<button class="b ad" data-ad="p3">Reparo completo grátis</button>')}
 if(adOk('p4')){adOffer('p4',G.stats.anchors+':'+sh.rr);b.push('<button class="b ad" data-ad="p4">Sortear de novo grátis</button>')}
 el.innerHTML=b.join('');el.style.display=b.length?'flex':'none'}
const adSumTxt=()=>{const st=G.stats;return`${st.adV} (${st.adAb}) · ${usd(st.adRev)} · +${fmt(st.adCr)} cr${st.adSuc?` · +${st.adSuc} sucata`:''}`};
function paintSumAds(){const el=$('sumAds'),ok=G.runOk&&(G.runSuc||0)>0&&!G.sucAd&&adOk('p5');if(ok){adOffer('p5','r'+M.n);const x=Math.max(1,Math.round(G.runSuc*S.r.ad5K/100));el.innerHTML=`<button class="b ad" data-x="${x}">${S.r.ad5K===100?'Dobrar a sucata':'Bônus de sucata'}: +${x}</button>`}else el.innerHTML='';el.style.display=ok?'flex':'none'}
function paintAdTel(){const d=tD(),days=Object.values(T.days).filter(x=>x.v>0||x.sess>0).length||1,tr=T.rev||0;
 const rows=Object.keys(ADP).map(p=>{const t=tP(p);return`<tr><td>${ADP[p]}</td><td>${t.o}</td><td>${t.v}</td><td>${t.o?Math.round(t.v/t.o*100)+'%':'–'}</td><td>${t.a}</td><td>${t.f}</td></tr>`}).join('');
 $('adTel').innerHTML=`<p class="note">Hoje: ${d.v} de ${S.r.adDay} anúncios · ${usd(d.rev)} · ${d.sess} sess${d.sess===1?'ão':'ões'} (${d.sess?(d.v/d.sess).toFixed(1).replace('.',','):'0'} por sessão). Acumulado: ${usd(tr)} em ${days} dia${days>1?'s':''} · ARPDAU estimado ${usd(tr/days)} (um jogador).</p><div class="telw"><table class="tel"><tr><th>Placement</th><th>Ofertas</th><th>Vistos</th><th>Opt-in</th><th>Abandonos</th><th>Falhas</th></tr>${rows}</table></div>`}
let DL=null;try{if(window.claude&&claude.use)claude.use('downloads').then(d=>{DL=d}).catch(()=>{})}catch(e){}
let sessOn=false;
// Botões de anúncio e telemetria. Chamada por main.js.
function initAnuncios(){
$('bAdOk').addEventListener('click',()=>adClose(true));$('bAdX').addEventListener('click',()=>adClose(false));
$('modAds').addEventListener('click',e=>{const bt=e.target.closest('[data-ad]');if(!bt)return;const p=bt.dataset.ad,sh=G.shop,lb=bt.textContent;
 if(p==='p1'){const v=sh.tot;showAd(p,`+${fmt(v)} cr`,()=>{sh.dbl=G.stats.anchors;G.credits+=v;G.stats.adCr+=v;feedP(`Viagem dobrada: +${fmt(v)} cr`,'#ffd166');paintShop()},'mods')}
 else if(p==='p3')showAd(p,'reparo completo',()=>{const pts=repCost().miss;G.ship.hull=G.P.hullMax;toast(`Casco reparado de graça (+${pts})`);paintShop()},'mods');
 else if(p==='p4')showAd(p,'novo sorteio da loja',()=>{rollShop();toast('Loja sorteada de novo');paintShop()},'mods')});
$('sumAds').addEventListener('click',e=>{const bt=e.target.closest('[data-x]');if(!bt)return;const x=+bt.dataset.x;showAd('p5',`+${x} sucata`,()=>{M.suc=(M.suc||0)+x;saveM();G.runSuc+=x;G.sucAd=1;G.stats.adSuc+=x;refreshSum();paintSumAds();toast(`+${x} sucata`)},'sum')});
$('bAdT').addEventListener('click',()=>{const v=S.r.ad7S;showAd('p7',`+${v} s de partida`,()=>{G.dur+=v;feedP(`+${v} s de partida`,'#22e6ff')},'play')});
$('bAdCsv').addEventListener('click',()=>{const L=[['placement','ofertas','vistos','optin_pct','abandonos','falhas'].join(',')];for(const p in ADP){const t=tP(p);L.push([ADP[p],t.o,t.v,t.o?Math.round(t.v/t.o*100):0,t.a,t.f].join(','))}L.push('','dia,vistos,receita_usd,sessoes');for(const k of Object.keys(T.days).sort()){const x=T.days[k];L.push([k,x.v,x.rev.toFixed(4),x.sess].join(','))}if(T.ct&&T.ct.length){L.push('','contrato,pr,nivel,clausulas,favoraveis,cumprido,nota,causa,cartao');T.ct.forEach((c,i)=>L.push([i+1,c.pr,c.lv,c.cl,c.fav,c.ok?1:0,GR[c.og],c.cause,c.pick].join(',')))}
 const csv=L.join('\n'),fn='tetherfall_anuncios.csv';
 if(DL){DL.save({filename:fn,data:csv}).then(()=>toast('CSV salvo')).catch(()=>toast('Download cancelado',1));return}
 if(window.claude){toast('Download indisponível nesta visualização',1);return}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)});
$('bAdZero').addEventListener('click',()=>{T={p:{},days:{},rev:0};saveT();paintAdTel()});
}
