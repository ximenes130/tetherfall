// Quadro de contratos: porte da encomenda, cota, ofertas e desenho do quadro.
// Expõe: QT, offerQuota, mkOffer, mkBoard, board, clIc, paintBoard
const QT={
  peq:{n:'Pequena',w:[25,5],a:.6,b:.8,k:.8,c:'#7fd8ff',ic:'▼'},
  pad:{n:'Padrão',w:[40,25],a:.9,b:1.2,k:1,c:'#f1ecff',ic:''},
  gra:{n:'Grande',w:[27,50],a:1.5,b:2.5,k:1.5,c:'#ffb000',ic:'▲'},
  gig:{n:'Lote gigante',w:[8,20],a:1,b:1.3,k:2.5,c:'#ff5fd2',ic:'▲▲',ref:1}
};
function offerQuota(o){const t=QT[o.pt]||QT.pad,v=(S.r.qVar??100)/100,f=t.a+(t.b-t.a)*(o.qf??.5),base=t.ref?(S.r.qGiant||5000)*S.turnDur/360:quotaBase();return Math.max(50,Math.round(base*(1+(f-1)*v)/50)*50)}
function mkOffer(seed,target,o={}){const r=GEN.mkRng(seed+'|cl'),sec=mkSector(seed),pref=CLF[sec.fac]||[],cl=[];let pr=0;
 if(o.heavy&&target>=3){cl.push(r.p(Object.keys(CL).filter(k=>CL[k].pr===3)));pr=3}
 for(let g=0;g<24&&pr<target&&cl.length<4;g++){const cand=Object.keys(CL).filter(k=>!cl.includes(k)&&pr+CL[k].pr<=target&&!CLX.some(x=>x.includes(k)&&x.some(q=>q!==k&&cl.includes(q))));if(!cand.length)break;const pc=cand.filter(k=>pref.includes(k)),k=pc.length&&r()<.6?r.p(pc):r.p(cand);cl.push(k);pr+=CL[k].pr}
 const fav=[],nf=o.fav??(r()<.35?1:0),fk=Object.keys(FAV);while(fav.length<nf){const k=r.p(fk);if(!fav.includes(k))fav.push(k)}
 const rq=GEN.mkRng(seed+'|porte'),hv=o.heavy?1:0,tot=Object.values(QT).reduce((a,t)=>a+t.w[hv],0);let x=rq()*tot,pt='pad';for(const k in QT){x-=QT[k].w[hv];if(x<0){pt=k;break}}if(pt==='gig'&&cl.includes('adiant'))pt='gra';
 return{seed,cl,fav,pr,lv:lvOfPR(pr),tag:o.tag||'',pt,qf:rq()}}
function mkBoard(){const best=M.bestPR||0,mx=best+2,s=GEN.randSeed(),u=M.lbk?[M.lbk]:[],pk=pre=>{for(let i=0;i<14;i++){const sd=pre+(i||''),bk=mkSector(sd).vis.bk;if(!u.includes(bk)){u.push(bk);return sd}}return pre};M.board=[mkOffer(pk(s+'a'),best,{tag:'No seu limite'}),mkOffer(pk(s+'b'),mx,{tag:'Um degrau acima'}),mkOffer(pk(s+'c'),mx,{heavy:true,fav:2,tag:'Tentador'})];if(M.board.every(o=>o.pt==='pad'))M.board[2].pt='gra';M.bpick=0;saveM()}
const board=()=>{if(!M.board||M.board.length!==3||!M.board[0].pt)mkBoard();return M.board};
const clIc=(k,fav)=>svgIc({ic:(fav?FAV:CL)[k].ic},fav?'#ffd166':'#ff8a80');
function paintBoard(){const el=$('hgBoard');if(!el)return;if(hgMid||!M.s[hgSel]||!M.s[hgSel].un){el.innerHTML='';return}const B=board(),rec=(M.rec&&M.rec[hgSel])||[],pk=M.bpick||0;
 el.innerHTML=`<div class="bdh"><b>Quadro de contratos</b><span>risco liberado até ${(M.bestPR||0)+2} PR · cumpra com nota A para subir</span></div><div class="bdc">`+B.map((o,i)=>{const sec=mkSector(o.seed),q=Math.round(offerQuota(o)*(o.cl.includes('adiant')?1.5:1)/50)*50,qt=QT[o.pt]||QT.pad,nr=!o.cl.includes('frota')&&!rec.includes(o.lv);
  return`<button type="button" class="ct${i===pk?' on':''}" data-ct="${i}"><small class="tg">${o.tag}</small>${S.f.scene?`<span class="ctp" style="background-image:url(${postcard(sec)})"><i>${sec.vis.B.n}</i></span>`:''}<span class="ctt"><i class="lvp">${[1,2,3,4,5].map(l=>`<u class="${l<=o.lv?'f':''}"></u>`).join('')}</i><b>Risco ${ROM[o.lv]}</b><em>${o.pr} PR${o.pr?` · +${Math.round(o.pr*PRK*100)}%`:''}</em></span><span class="cts">${sec.name} · ${sec.client}</span><span class="cts2">Cota <b class="qv" style="color:${qt.c}">${fmt(q)} cr</b>${qt.ic?` <i class="qt" style="--c:${qt.c}">${qt.ic} ${qt.n}</i>`:''} · piratas: ${sec.facN}</span><span class="chs">${o.cl.map(k=>`<i class="cr">${clIc(k)}${CL[k].n}</i>`).join('')}${o.fav.map(k=>`<i class="fv">${clIc(k,1)}${FAV[k].n}</i>`).join('')}${!o.cl.length&&!o.fav.length?'<i class="nn">Sem cláusulas</i>':''}</span>${nr?`<span class="rec">★ recorde desta nave: +${15*o.lv} sucata</span>`:''}</button>`}).join('')+'</div>'+
  (()=>{const o=B[pk],qt=QT[o.pt]||QT.pad,L=[...(qt.k!==1?[`<li><i class="qt" style="--c:${qt.c}">${qt.ic}</i><b>Encomenda ${qt.n.toLowerCase()}</b> Reputação e sucata ×${String(qt.k).replace('.',',')}</li>`]:[]),...o.cl.map(k=>`<li><i class="cr">${clIc(k)}</i><b>${CL[k].n}</b> ${CL[k].s} <em>${CL[k].pr} PR</em></li>`),...o.fav.map(k=>`<li><i class="fv">${clIc(k,1)}</i><b>${FAV[k].n}</b> ${FAV[k].s}</li>`)];return L.length?`<ul class="ctd">${L.join('')}</ul>`:'<p class="ctd0">Contrato padrão: sem cláusulas de risco nem bônus.</p>'})()}
