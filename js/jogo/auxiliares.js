// Efeitos e níveis de módulos na partida, resumo dos módulos e taxa por turno.
// Expõe: magR, magM, nanoCap, tLv, nMax, nCost, lvl, modsIcons, l, modsSummary, taxOf
const magR=L=>L?60+28*L:0,magM=L=>[0,5,8,12,16,22][Math.min(5,L)],nanoCap=L=>Math.round([0,30,50,80,110,150][Math.min(5,L)]*S.r.nanoCapK);
const tLv=id=>(TC?TC.tree:G?G.tree:[]).filter(x=>x===id).length,nMax=nd=>{const m=nd.max||1;if(!S.f.hangar||!nd.lvs)return m;return Math.max(1,nd.lvs.filter(x=>x<=shipLv()).length)},nCost=nd=>Math.round((nd.cs?nd.cs[Math.min(tLv(nd.id),nd.cs.length-1)]:nd.c)*S.r.treeK);
const lvl=id=>G&&G.mods?G.mods.filter(x=>x===id).length:0;
const modsIcons=()=>{const seen=[];for(const id of G.mods)if(!seen.includes(id))seen.push(id);return`<span class="micons">${seen.map(id=>{const m=PU.find(x=>x.id===id)||MI(id),l=lvl(id);return`<i title="${m.n}${l>1?' nível '+l:''}">${svgIc(m,'#22e6ff')}${l>1?`<b>${l}</b>`:''}</i>`}).join('')}</span>`};
const modsSummary=()=>{const seen=[];for(const id of G.mods)if(!seen.includes(id))seen.push(id);return seen.map(id=>`${PU.find(m=>m.id===id).n} ${lvl(id)}`).join(', ')};
const taxOf=t=>Math.round(C.taxBase*Math.pow(C.taxG,t-1));

