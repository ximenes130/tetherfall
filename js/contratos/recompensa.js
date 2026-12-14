// Fim do contrato: telemetria, recompensa por PR e porte, ficha do resumo.
// Expõe: clEnd, clReward, clSum
function clEnd(ok,og){const c=G.cl||{pr:0,lv:1,cl:[],fav:[]},out={};
 if(!ok&&clOn('adiant')){const d=Math.min(M.rep,25);M.rep-=d;out.debt=d}
 T.ct=T.ct||[];T.ct.push({pr:c.pr,lv:c.lv,cl:c.cl.join('+'),fav:c.fav.join('+'),ok,og,cause:ok?'':G.forceFail?'nave destruída':'cota',pick:c.pick||0});if(T.ct.length>300)T.ct.shift();saveT();
 M.board=null;M.bpick=0;return out}
function clReward(rep,suc,og){const c=G.cl||{pr:0,lv:1},k=(1+PRK*c.pr)*((QT[c.pt]||QT.pad).k);rep=Math.round(rep*k);suc=Math.round(suc*k);
 if(!G.fleet){M.rec=M.rec||{};const a=M.rec[G.shipId]||[];if(!a.includes(c.lv)){a.push(c.lv);M.rec[G.shipId]=a;G.recB=15*c.lv;suc+=G.recB}}
 if(og>=2&&c.pr>(M.bestPR||0)){M.bestPR=c.pr;G.unl=true}return{rep,suc}}
function clSum(ok,x){const c=G.cl;if(!c)return;const st=$('sumFicha').querySelector('.stamp');if(st)st.insertAdjacentHTML('beforebegin',`<span>Risco ${ROM[c.lv]} · ${c.pr} PR</span>`);
 const bits=[];if(ok&&c.pr)bits.push(`bônus de risco +${Math.round(c.pr*PRK*100)}% incluído`);if(G.recB)bits.push(`★ recorde da nave +${G.recB} sucata`);if(G.unl)bits.push(`novo limite: ${M.bestPR+2} PR`);if(x.debt)bits.push(`Adiantamento cobrado: −${x.debt} de reputação`);if(G.stats.toll)bits.push(`pedágio pago: ${fmt(G.stats.toll)} cr`);
 if(bits.length||c.cl.length)$('sumRes').insertAdjacentHTML('beforeend',`<span class="rkl">${bits.join(' · ')}</span>${c.cl.length||c.fav.length?`<span class="chs">${c.cl.map(k=>`<i class="cr">${clIc(k)}${CL[k].n}</i>`).join('')}${c.fav.map(k=>`<i class="fv">${clIc(k,1)}${FAV[k].n}</i>`).join('')}</span>`:''}`)}
