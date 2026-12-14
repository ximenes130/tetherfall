// Cláusulas de risco (CL), condições favoráveis (FAV), exclusões e Pontos de Risco.
// Expõe: CL, FAV, CLX, CLF, PRK, ROM, lvOfPR, clOn, favOn, DOCK0, quotaBase
const CL={
 deriva:{n:'Doca à deriva',s:'A doca orbita devagar pelo setor',pr:2,ic:'<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="5"/>'},
 volatil:{n:'Carga volátil',s:'Cristal rebocado por 30 s ou trincado explode',pr:2,ic:'<path d="M12 3l5 6-5 12-5-12z"/><path d="M19 3l2-1M5 3L3 2M21 8h2M1 8h2"/>'},
 pedagio:{n:'Pedágio pirata',s:'Cada entrega perde 25% até você derrubar o cobrador, um Couraçado de guarda na zona 3',pr:3,ic:'<circle cx="12" cy="12" r="8"/><path d="M8 12h8"/>'},
 adiant:{n:'Adiantamento',s:'Começa com um módulo lendário, cota +50%; falhar custa reputação',pr:3,ic:'<path d="M4 14l4-4 4 3 7-7"/><path d="M15 6h4v4"/><path d="M4 20h16"/>'},
 cega:{n:'Contabilidade cega',s:'O valor entregue fica oculto até o resumo',pr:1,ic:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><path d="M4 4l16 16"/>'},
 frota:{n:'Nave da frota',s:'Nave alugada da Kaiden, nível 5, sem sua árvore',pr:3,ic:'<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M21 12v2"/>'},
 semrb:{n:'Sem reboque de resgate',s:'Nave destruída encerra o contrato',pr:3,ic:'<path d="M6 11a6 6 0 0 1 12 0v4h-3v3H9v-3H6z"/><circle cx="9.5" cy="11" r="1"/><circle cx="14.5" cy="11" r="1"/>'},
 minas:{n:'Campo minado',s:'Minas escondidas entre as rochas; o scanner revela',pr:2,ic:'<circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'},
 corr:{n:'Correnteza de destroços',s:'As rochas fluem numa direção e saem pela borda',pr:2,ic:'<path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 16c3-3 6 3 9 0s6 3 9 0"/>'},
 corrente:{n:'Corrente única',s:'Cargas presas em fila, uma atrás da outra',pr:2,ic:'<rect x="2" y="9" width="9" height="6" rx="3"/><rect x="13" y="9" width="9" height="6" rx="3"/><path d="M9 12h6"/>'},
 mercado:{n:'Mercado volátil',s:'O preço de cada minério oscila ao vivo',pr:2,ic:'<path d="M3 17l5-6 4 3 5-7 4 4"/><path d="M3 21h18"/>'},
 solar:{n:'Tempestade solar',s:'Pulsos desligam radar, escudo e armas por 3 s',pr:2,ic:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'},
 gelo:{n:'Combustível de gelo',s:'A doca não reabastece; gelo entregue vira combustível',pr:2,ic:'<path d="M12 2v20M3.5 7l17 10M20.5 7l-17 10"/>'}};
const FAV={
  rico:{n:'Veio rico',s:'Mais cristal e irídio no setor',ic:'<path d="M6 3h12l4 6-10 12L2 9z"/>'},
  fluxo:{n:'Fluxo fácil',s:'O Fluxo enche com 2 quebras a menos',ic:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'},
  subs:{n:'Combustível subsidiado',s:'Motor e freio gastam 30% menos',ic:'<path d="M12 3c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12z"/>'},
  desc:{n:'Loja com desconto',s:'Módulos da loja 20% mais baratos',ic:'<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>'}
};
const CLX=[['frota','adiant'],['cega','mercado']],CLF={cacadores:['pedagio'],neon:['mercado','solar'],rebeldes:['corrente','minas']},PRK=.08,ROM=['','I','II','III','IV','V'];
const lvOfPR=pr=>pr<=1?1:pr<=3?2:pr<=6?3:pr<=9?4:5,clOn=k=>!!(G&&G.cl&&G.cl.cl.includes(k)),favOn=k=>!!(G&&G.cl&&G.cl.fav.includes(k));
const DOCK0={x:C.dock.x,y:C.dock.y},quotaBase=()=>Math.max(50,Math.round(S.r.quota*S.turnDur/360/50)*50);
for(const k in CL)HUDP['cl_'+k]=CL[k].ic;for(const k in FAV)HUDP['fv_'+k]=FAV[k].ic;
