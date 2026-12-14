// Módulos da loja e da árvore, raridades e evoluções.
// Expõe: MODS, PU, XIC, MI, RAR, SORTE, rollRar, EVO, evoReady, applyEvo
const MODS=[
 {id:'cabo',c:60,n:'Cabo reforçado',d:'Peças trincam só com impactos 40% mais fortes.',f:P=>P.crackV*=1.4,ic:'<rect x="2" y="8" width="11" height="8" rx="4"/><rect x="11" y="8" width="11" height="8" rx="4"/>'},
 {id:'alcance',c:50,n:'Canhão longo',d:'Alcance dos tiros +30%.',f:P=>P.range*=1.3,ic:'<circle cx="12" cy="12" r="6.5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'},
 {id:'cadencia',c:60,n:'Cadência',d:'Atira 35% mais rápido.',f:P=>P.rate*=1.35,ic:'<path d="M3 7l5 5-5 5M10 7l5 5-5 5M17 7l5 5-5 5"/>'},
 {id:'pesada',c:80,n:'Munição pesada',d:'+1 de dano por tiro.',f:P=>P.dmg+=1,ic:'<circle cx="12" cy="12" r="5.5" fill="currentColor"/><path d="M3 12h2M19 12h2M12 3v2M12 19v2"/>'},
 {id:'panico',c:70,n:'Propulsor de pânico',d:'Propulsão +25%.',f:P=>P.thrust*=1.25,ic:'<path d="M12 2c4 5 6 8 6 12a6 6 0 0 1-12 0c0-4 2-7 6-12z"/><path d="M12 13c1.5 2 2 3 2 4a2 2 0 0 1-4 0c0-1 .5-2 2-4z"/>'},
 {id:'tanque',c:40,n:'Tanque extra',d:'Combustível máximo +40.',f:P=>P.fuelMax+=40,ic:'<rect x="5" y="6" width="14" height="16" rx="2"/><path d="M9 6V2h6v4M8 13h8"/>'},
 {id:'gancho',c:90,n:'Gancho extra',d:'+1 fragmento no cabo (máx. 6).',f:P=>P.slots+=1,ic:'<path d="M12 2v11a4.5 4.5 0 1 1-6.5 4"/><path d="M5.5 17l-2.5-1"/>'},
 {id:'casco',c:60,n:'Casco reforçado',d:'Casco máximo e atual +30.',f:P=>{P.hullMax+=30;G.ship.hull+=30},ic:'<path d="M12 2l8 3v7c0 5-4 8.5-8 10-4-1.5-8-5-8-10V5z"/>'},
 {id:'ima',c:50,n:'Nanorrobôs coletores',d:'Coletam sozinhos peças pequenas perto da nave. Cada nível aumenta raio e tamanho.',f:P=>P.magnet+=1,ic:'<path d="M6 3v9a6 6 0 0 0 12 0V3"/><path d="M6 7h4M14 7h4"/>'},
 {id:'fluxo',c:70,n:'Fluxo rápido',d:'Fluxo enche com 1 quebra limpa a menos (mín. 3).',f:P=>P.fluxN=Math.max(3,P.fluxN-1),ic:'<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>'},
 {id:'guindaste',c:100,n:'Guindaste',d:'Fragmento máximo +30 t e capacidade +50 t.',f:P=>{P.maxFrag+=30;P.cap+=50},ic:'<path d="M3 22h18M7 22V4h12M19 4v6"/><path d="M16 10h6l-1.5 5h-3z"/>'},
 {id:'retro',c:40,n:'Retrofoguete eficiente',d:'Freio gasta 40% menos combustível.',f:P=>P.brakeCost*=0.6,ic:'<path d="M21 6l-6 6 6 6M13 6l-6 6 6 6M4 5v14"/>'}];
const PU=[
 {id:'escudo',c:60,n:'Escudo de energia',d:'Absorve 40 de dano antes do casco.',f:(P,k=1)=>{G.shield+=40*k;G.shieldMax+=40*k},ic:'<circle cx="12" cy="12" r="10" stroke-dasharray="3 3"/><path d="M12 6l5 2v4c0 3.5-2.5 5.5-5 6.5-2.5-1-5-3-5-6.5V8z"/>'},
 {id:'sobrecarga',c:60,n:'Sobrecarga do canhão',d:'Cadência +30%.',f:(P,k=1)=>P.rate*=1+.3*k,ic:'<path d="M2 12h4l3-7 5 14 3-7h5"/>'},
 {id:'perfurante',c:80,n:'Projéteis perfurantes',d:'+1 de dano por tiro.',f:(P,k=1)=>P.dmg+=k,ic:'<path d="M3 12h12M11 7l5 5-5 5M20 5v14"/>'},
 {id:'sonda',c:70,n:'Sonda de prospecção',d:'Sorteios de minério contam como 800 mais longe da doca.',f:(P,k=1)=>{G.luck+=800*k},ic:'<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6M10 7v6M7 10h6"/>'},
 {id:'tanqueaux',c:40,n:'Tanque auxiliar',d:'Combustível máximo +50.',f:(P,k=1)=>{P.fuelMax+=50*k;G.ship.fuel+=50*k},ic:'<path d="M8 2h8v4H8zM5 6h14v16H5zM9 13h6M12 10v6"/>'},
 {id:'seguro',c:50,n:'Seguro de carga',d:'Anula as próximas 3 trincas.',f:(P,k=1)=>{G.insure+=Math.round(3*k)},ic:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'},
 {id:'drone',c:90,n:'Drone de escolta',d:'Atira sozinho em piratas, mísseis e meteoros (máx. 3).',f:(P,k=1)=>{G.drones=Math.min(Math.max(3,G.drones),G.drones+(k>=2?2:1))},ic:'<circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3"/>'},
 {id:'turbo',c:50,n:'Turbo',d:'Propulsão +25%.',f:(P,k=1)=>P.thrust*=1+.25*k,ic:'<path d="M12 2c3 3 4 7 4 11l-4 3-4-3c0-4 1-8 4-11z"/><path d="M8 13l-3 4h4M16 13l3 4h-4M10 20h4"/>'},
 {id:'amuleto',c:60,flag:'sorte',n:'Amuleto da sorte',d:'+15 de Sorte neste turno.',f:(P,k=1)=>{P.sorte+=15*k},ic:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.3" fill="currentColor"/><circle cx="15" cy="15" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>'}];
const XIC=[{id:'nano',ic:'<path d="M12 2l8.5 5v10L12 22l-8.5-5V7z"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><circle cx="7.5" cy="9.5" r="1.2" fill="currentColor"/><circle cx="16.5" cy="9.5" r="1.2" fill="currentColor"/><circle cx="12" cy="17" r="1.2" fill="currentColor"/>'},{id:'amort',ic:'<path d="M12 2v3M12 19v3M6 5h12L6 8.5h12L6 12h12L6 15.5h12L6 19h12"/>'},{id:'trevo',ic:'<circle cx="8.5" cy="8.5" r="3.5"/><circle cx="15.5" cy="8.5" r="3.5"/><circle cx="8.5" cy="15.5" r="3.5"/><circle cx="15.5" cy="15.5" r="3.5"/><path d="M13 13l5 8"/>'},{id:'olho',ic:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'},{id:'coin',ic:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9h-3.5a1.75 1.75 0 0 0 0 3.5h2a1.75 1.75 0 0 1 0 3.5H9.5M12 7v2M12 16v2"/>'},{id:'gear',ic:'<circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'},{id:'star',ic:'<path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5-4.9-4.5 6.6-.8z"/>'}];
const MI=id=>MODS.find(m=>m.id===id)||XIC.find(m=>m.id===id)||PU.find(m=>m.id===id);
const RAR=[{n:'Comum',c:'#c9d1e0',k:1,cost:1},{n:'Rara',c:'#5aa9ff',k:1.5,cost:1.3},{n:'Épica',c:'#b57bff',k:2,cost:1.7},{n:'Lendária',c:'#ffb347',k:3,cost:2.4}];
const SORTE=()=>S.f.sorte&&G&&G.P?(G.P.sorte||0)*S.r.sorteK:0;
function rollRar(){if(!S.f.rar)return 0;const L=1+SORTE()/50,w=[S.r.rC,S.r.rR*L,S.r.rE*L,S.r.rL*L],t=w.reduce((a,c)=>a+c,0)||1;let r=Math.random()*t;for(let i=0;i<4;i++){if((r-=w[i])<0)return i}return 0}
const EVO=[
 {id:'plasma',n:'Metralhadora de plasma',d:'Cadência ×1,6 e cada tiro atravessa 1 alvo.',req:['cad2','sobrecarga'],f:P=>{P.rate*=1.6;P.pierce+=1}},
 {id:'frag',n:'Canhão de fragmentação',d:'Tiros explodem e ferem tudo num raio de 45.',req:['pes','perfurante'],f:P=>{P.splash=45}},
 {id:'enxame',n:'Enxame',d:'+2 drones (até 5), atirando 2× mais rápido.',req:['gch','drone'],f:()=>{G.drones=Math.min(5,G.drones+2);G.droneRate=2}},
 {id:'egide',n:'Égide',d:'Escudo +60 que se regenera 6/s após 3 s sem dano.',req:['csc2','escudo'],f:()=>{G.shield+=60;G.shieldMax+=60;G.shieldRegen=6}},
 {id:'rede',n:'Rede gravitacional',d:'Carga presa não trinca e o cabo não rompe.',req:['gui','seguro'],f:()=>{G.noCrack=true}}];
const evoReady=()=>S.f.evo&&G?EVO.find(e=>!G.evos.includes(e.id)&&G.tree.includes(e.req[0])&&G.mods.includes(e.req[1])):null;
function applyEvo(e){e.f(G.P);G.evos.push(e.id);if(!G.evoSeen.includes(e.id))G.evoSeen.push(e.id);G.shake=8;snd(523,.15,'triangle',.06);setTimeout(()=>snd(784,.15,'triangle',.06),120);setTimeout(()=>snd(1046,.3,'triangle',.06),240)}
