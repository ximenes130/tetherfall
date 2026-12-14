// Configuração: canvas, constantes do mundo (C), materiais, flags e parâmetros ajustáveis (S, FLAGS, PARS).
// Expõe: $, cv, ctx, W, H, DPR, VS, rotOk, uid, isTouch, C, MATS, wSuc, DEF_F, FORCE_HANGAR, DEF_R, S, RM,
//   FLAGS, FGH, PARS, saveS
const $=id=>document.getElementById(id);
const cv=$('c'),ctx=cv.getContext('2d');
let W=0,H=0,DPR=1,VS=1,rotOk=false,uid=0;
const isTouch=matchMedia('(pointer:coarse)').matches;
const C={WW:5200,WH:3600,dock:{x:380,y:1800,r:120},thrust:260,maxV:430,shotV:760,fuel:100,thrustCost:4,brakeCost:6,brakeDec:340,hull:100,shipR:14,shipM:100,hookR:110,slots:3,maxFrag:70,cap:150,crackV:90,fluxN:6,fluxDur:6,fluxSlow:0.6,fluxMult:1.5,taxBase:400,taxG:1.32,turns:7,maxFail:3,repairCost:4,rerollBase:20,Z:[1700,3100]};
const MATS={rock:{n:'Rocha',p:1,c:'#c9bfb0',f:'#6e665c'},ice:{n:'Gelo',p:3,c:'#7fd8ff',f:'#2d5d75'},iri:{n:'Irídio',p:8,c:'#c3a6ff',f:'#4b3a75'},cry:{n:'Cristal',p:25,c:'#ff5fd2',f:'#6e2160'},wreck:{n:'Destroço',p:4,c:'#ffb070',f:'#4a3328'},box:{n:'Contêiner',p:0,c:'#ffd166',f:'#5a4614'}};
const wSuc=b=>Math.floor(b.m/5*Math.pow(.75,b.cracks));
const DEF_F={hudShip:false,hudCargo:false,hudLuck:false,n3d:true,lowpoly:true,sector:true,scene:true,ambient:true,box:true,rar:true,vein:true,crit:true,evo:true,sorte:true,throw:true,kin:true,shieldc:true,cover:true,damp:true,ads:true,ad1:true,ad2:true,ad3:true,ad4:true,ad5:true,ad7:true,hangar:true,excl:true};
const FORCE_HANGAR=true;
const DEF_R={r3q:1,contN:4,p3:25,p5:5,veinBase:1,veinFar:3,crit:8,critMult:3,rC:60,rR:28,rE:10,rL:2,sorteK:1,dropP:1.5,dropCd:90,repair:3,towBase:20,towK:25,shopT:60,dockV:140,nanoPen:0,shGapMin:40,shGapMax:110,shDurMin:15,shDurMax:40,metAmb:2,nanoRate:15,nanoCapK:1,thrB:10,thrCap:50,kinK:1,dampK:50,intact:20,quota:1200,qVar:100,qGiant:5000,tollHp:120,repBase:20,treeK:2,adDur:15,adFail:0,adDay:20,ad1N:2,ad1Min:60,ad2Keep:50,ad5K:100,ad7S:30,ad7At:20,eCPMr:15};
const S={turnDur:360,autoBrake:false,gravity:true,hitbox:false,sound:true,shakeOn:true,vib:true,f:{...DEF_F},r:{...DEF_R}};
try{const sv=ldJ('tf_s',{});Object.assign(S,sv,{f:{...DEF_F,...(sv.f||{})},r:{...DEF_R,...(sv.r||{})}});if((sv.v||0)<2){S.r.dropP=DEF_R.dropP;S.r.dropCd=DEF_R.dropCd}if((sv.v||0)<3){S.r.nanoRate=DEF_R.nanoRate;S.r.nanoCapK=DEF_R.nanoCapK}if((sv.v||0)<4)S.r.nanoPen=DEF_R.nanoPen;if((sv.v||0)<5){S.turnDur=360;S.r.ad5K=DEF_R.ad5K}S.v=5}catch(e){}S.f.hangar=true;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FLAGS=[
  ['hudShip','HUD: nome e nível da nave no card','hud'],
  ['hudCargo','HUD: ganchos em uso e peso da carga no card','hud'],
  ['hudLuck','HUD: indicador de sorte no card','hud'],
  ['n3d','Naves em 3D em tempo real (Three.js), Hangar 3D','v'],
  ['lowpoly','Mundo low poly: asteroides facetados, doca neon e hangar da Doca 7 (requer naves 3D)','v'],
  ['sector','Setores procedurais: nebulosa, rochas, piratas por facção, briefing e chefes','v'],
  ['scene','Cenário procedural por setor: bioma, céu, astro, estruturas, luz e rochas','v'],
  ['ambient','Partículas e eventos de ambiente (cometas, raios, auroras, tráfego)','v'],
  ['box','Contêineres e roleta de prêmios'],
  ['rar','Raridade nas ofertas da loja'],
  ['vein','Veio-mãe (jackpot ao quebrar)'],
  ['crit','Tiro crítico'],
  ['evo','Evoluções secretas'],
  ['sorte','Atributo Sorte (árvore e loja)'],
  ['throw','Arremesso pelo cabo (entrega à distância)','h'],
  ['kin','Projétil cinético','h'],
  ['shieldc','Carga como escudo (bloqueio perfeito)','h'],
  ['cover','Asteroides bloqueiam o laser','h'],
  ['damp','Amortecedor inercial e Entrega intacta','h'],
  ['ads','Anúncios simulados (chave geral)','a'],
  ['ad1','1 · Dobrar créditos da viagem','a'],
  ['ad2','2 · Reboque grátis com resgate de carga','a'],
  ['ad3','3 · Reparo completo grátis','a'],
  ['ad4','4 · Sorteio grátis na loja','a'],
  ['ad5','5 · Dobrar a sucata no resumo','a'],
  ['ad7','7 · Tempo extra no fim da partida','a'],
  ['excl','Escolhas exclusivas na árvore (só Pardal, por enquanto)','m']
];
const FGH={hud:'HUD',v:'Identidade visual',h:'Mecânicas de habilidade',a:'Anúncios recompensados (simulação)',m:'Progressão entre contratos'};
const PARS=[
  ['r3q','Naves 3D: resolução da camada (fração da tela)',.5,1,.25,'n3d','Identidade visual'],
  ['quota','Cota do contrato (cr, para 6 min)',200,5000,50,null,'Contrato'],
  ['qVar','Variação da cota entre contratos (%)',0,100,5,null],
  ['qGiant','Lote gigante: cota de referência (cr, para 6 min)',1000,20000,250,null],
  ['tollHp','Pedágio: vida do cobrador (Couraçado)',40,400,10,null],
  ['repBase','Reputação base por contrato cumprido',0,100,5,null],
  ['treeK','Multiplicador de custo da árvore',.5,5,.25,null],
  ['repair','Reparo: custo por ponto de casco (cr)',0,20,.5,null,'Economia'],
  ['shopT','Loja: estoque se renova a cada (s de jogo)',15,300,15,null],
  ['shGapMin','Chuva: intervalo mínimo até a próxima (s)',5,300,5,null,'Chuva de meteoros'],
  ['shGapMax','Chuva: intervalo máximo até a próxima (s)',5,400,5,null],
  ['shDurMin','Chuva: duração mínima (s)',5,120,5,null],
  ['shDurMax','Chuva: duração máxima (s)',5,180,5,null],
  ['metAmb','Meteoros avulsos fora da chuva (por minuto)',0,20,.5,null],
  ['nanoPen','Nanorrobôs: perda de valor do material (%)',0,90,5,null,'Nanorrobôs'],
  ['nanoRate','Nanorrobôs: descarga na doca (t por segundo)',1,60,1,null],
  ['nanoCapK','Nanorrobôs: capacidade do compartimento (×)',.25,4,.25,null],
  ['dockV','Velocidade máxima para ancorar',40,430,10,null],
  ['towBase','Reboque: taxa fixa (cr)',0,200,5,null],
  ['towK','Reboque: custo a cada 1.000 de distância da doca (cr)',0,200,5,null],
  ['contN','Contêineres por setor',0,12,1,'box'],
  ['p3','Chance de 3 prêmios (%)',0,100,1,'box'],
  ['p5','Chance de 5 prêmios (%)',0,100,1,'box'],
  ['dropP','Drop de contêiner por pirata (%, Batedor; Caçador ×1,5, Fragata ×2,5, Couraçado ×8)',0,20,.25,'box'],
  ['dropCd','Intervalo mínimo entre drops (s)',0,240,10,'box'],
  ['rC','Peso Comum',0,100,1,'rar'],
  ['rR','Peso Rara',0,100,1,'rar'],
  ['rE','Peso Épica',0,100,1,'rar'],
  ['rL','Peso Lendária',0,100,1,'rar'],
  ['veinBase','Veio-mãe perto da doca (%)',0,50,.5,'vein'],
  ['veinFar','Veio-mãe extra na borda (%)',0,50,.5,'vein'],
  ['crit','Chance de crítico (%)',0,100,1,'crit'],
  ['critMult','Dano do crítico (×)',1,10,.5,'crit'],
  ['sorteK','Força da Sorte (×)',0,5,.25,'sorte'],
  ['thrB','Arremesso: bônus a cada 500 de distância (%)',0,50,1,'throw'],
  ['thrCap','Arremesso: bônus máximo (%)',0,200,5,'throw'],
  ['kinK','Força do dano cinético (×)',0,5,.25,'kin'],
  ['dampK','Amortecedor: redução do impacto (%)',0,90,5,'damp'],
  ['intact','Entrega intacta: bônus (%)',0,100,5,'damp'],
  ['adDur','Duração do anúncio (s)',3,30,1,'ads','Anúncios simulados'],
  ['adFail','Falha ao carregar o anúncio (%)',0,60,5,'ads'],
  ['adDay','Limite diário de anúncios',0,60,1,'ads'],
  ['ad1N','Dobrar viagem: usos por turno',0,6,1,'ads'],
  ['ad1Min','Dobrar viagem: valor mínimo da viagem (cr)',0,600,10,'ads'],
  ['ad2Keep','Reboque grátis: carga resgatada (%)',0,100,5,'ads'],
  ['ad5K','Bônus de sucata no resumo (%)',0,200,10,'ads'],
  ['ad7S','Tempo extra (s)',10,90,5,'ads'],
  ['ad7At','Tempo extra: oferta quando faltam (s)',5,60,5,'ads'],
  ['eCPMr','eCPM estimado do rewarded (US$)',1,60,1,'ads']
];
const saveS=()=>{svJ('tf_s',S)};
