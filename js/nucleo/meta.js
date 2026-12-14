// Meta-progressão salva (M): reputação, sucata, naves, nível e custos.
// Expõe: M0, M, bs, ensT, lvCost, MARCO, TC, lvReq, ndOn
const M0=()=>({rep:0,suc:0,sel:'pardal',n:0,liv:['cinturao'],s:{pardal:{lv:1,un:1},mula:{lv:1,un:0},vespa:{lv:1,un:0},ariete:{lv:1,un:0},broca:{lv:1,un:0},cargueiro:{lv:1,un:0}}});
let M=M0();try{const m=ldJ('tf_meta',null);if(m){const b=M0(),bs=b.s;M=Object.assign(b,m);M.s=Object.assign(bs,m.s||{})}for(const k in M.s)if(!M.s[k].tree)M.s[k].tree=[];if(M.suc==null)M.suc=0;}catch(e){}
const ensT=()=>{for(const k in M.s)if(!M.s[k].tree)M.s[k].tree=[]};const saveM=()=>{ensT();svJ('tf_meta',M)};
const lvCost=lv=>Math.round(40*Math.pow(1.35,lv-1));
const MARCO={2:'faixa de cor',3:'faixa dupla',4:'aletas',5:'silhueta nova e segundo motor',6:'painéis no casco',7:'antena',8:'motor mais intenso',9:'luzes nas pontas',10:'forma final dourada com rastro próprio'};
let TC=null;const shipLv=()=>TC?TC.lv:S.f.hangar&&G&&G.shipLv?G.shipLv:10;
const lvReq=nd=>S.f.hangar?(nd.lv||1):1;
const ndOn=nd=>(!nd.flag||S.f[nd.flag])&&(S.f.hangar||!nd.nw);
