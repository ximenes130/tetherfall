// Cláusulas durante a partida: início, cobrador, mercado, correnteza, minas e tempestade.
// Expõe: clStart, clPre, clAfter, tollState, mktK, payAdj, iceFuel, chainA, volBoom, stepClauses, flowBody,
//   drawClW, solarFx
function clStart(sid){C.dock.x=DOCK0.x;C.dock.y=DOCK0.y;const o=board()[M.bpick||0];G.cl={...o,pick:M.bpick||0};G.sec=mkSector(o.seed);G.quota=offerQuota(o);M.lbk=G.sec.vis.bk;
 if(o.cl.includes('frota')){const ids=SHIP_IDS.filter(x=>x!==sid);G.shipId=ids[Math.random()*ids.length|0];G.shipLv=5;G.tree=[];G.fleet=true}
 if(o.cl.includes('adiant'))G.quota=Math.round(G.quota*1.5/50)*50}
function clPre(){G.fuelK=favOn('subs')?.7:1;if(favOn('rico'))G.luck=(G.luck||0)+600;if(favOn('fluxo'))G.P.fluxN=Math.max(2,G.P.fluxN-2)}
function clAfter(){if(!G.cl)return;
 if(clOn('adiant')){const pool=PU.filter(m=>(!m.flag||S.f[m.flag])&&m.id!=='drone'),m=pool[Math.random()*pool.length|0];m.f(G.P,RAR[3].k);G.mods.push(m.id);G.ship.hull=Math.min(G.ship.hull,G.P.hullMax);G.ship.fuel=G.P.fuelMax;setTimeout(()=>feedP(`Adiantamento: ${m.n} lendário instalado`,'#ffb347'),900)}
 if(clOn('deriva')){G.dock0={x:C.dock.x,y:C.dock.y};G.dockA=0}
 if(clOn('minas')){G.mines=[];let t=0;while(G.mines.length<22&&t<3000){t++;const x=rnd(200,C.WW-200),y=rnd(200,C.WH-200);if(dockD(x,y)<520||G.bodies.some(b=>Math.hypot(b.x-x,b.y-y)<b.cr+30)||G.mines.some(m=>Math.hypot(m.x-x,m.y-y)<160))continue;G.mines.push({x,y,r:10,ph:Math.random()*6})}}
 if(clOn('corr')){const d=Math.random()*4|0,v=24;G.flow={vx:[-v,v,0,0][d],vy:[0,0,-v,v][d]}}
 if(clOn('mercado')){G.mkt={};for(const k of['rock','ice','iri','cry'])G.mkt[k]={ph:Math.random()*6.28,per:rnd(35,70)}}
 if(clOn('solar'))G.solar={next:rnd(35,50),warn:false};
 if(clOn('pedagio')){G.tollOn=true;const T=PT.boss,d0=DOCK0,mg=300;let best=null,bd=-1;const ok=[];for(let i=0;i<80;i++){const x=rnd(mg,C.WW-mg),y=rnd(mg,C.WH-mg),dd=Math.hypot(x-d0.x,y-d0.y);if(dd>=2800)ok.push([x,y]);if(dd>bd){bd=dd;best=[x,y]}}
  const[px,py]=ok.length?ok[Math.random()*ok.length|0]:best,lv=(G.cl&&G.cl.lv)||1,hp=Math.round((S.r.tollHp||120)*(1+.2*(lv-1)));let nm='';try{if(G.sec&&S.f.sector)nm=genV(pirSpec('boss',0,1)).name}catch(e){}
  G.pirates.push({t:'boss',x:px,y:py,px,py,vx:0,vy:0,hp,hpMax:hp,r:T.r*1.15,spd:T.spd,dmgK:1,cut:0,flee:false,life:0,hits:0,hcd:0,gcd:2,mcd:3,lz:0,lt:0,lcd:3,side:1,n:1,toll:true,ts:'guard',ooc:9,ga:Math.random()*6.283,nm})}}
function tollState(p,s,ds,safe,dt){if(p.ts!=='fight'){if(!s.dead&&!safe&&(ds<650||p.aggro)){p.ts='fight';p.gcd=Math.max(p.gcd,.8);p.mcd=Math.max(p.mcd,1.5)}}else if(s.dead||safe||ds>1300){p.ts='ret';p.lz=0}
 p.aggro=false;if(p.ts==='fight')p.ooc=0;else{p.ooc+=dt;if(p.ooc>3&&p.hp<p.hpMax)p.hp=Math.min(p.hpMax,p.hp+p.hpMax*.05*dt);if(p.ts==='ret'&&Math.hypot(p.px-p.x,p.py-p.y)<60)p.ts='guard'}}
function mktK(m){const q=G&&G.mkt&&G.mkt[m];return q?1+.45*Math.sin(G.t*6.283/q.per+q.ph):1}
function payAdj(v){if(G.tollOn&&v>0){const c=Math.round(v*.25);G.stats.toll=(G.stats.toll||0)+c;feedP(`Pedágio pirata: −${clOn('cega')?'?':fmt(c)} cr`,'#ff8a80','toll');return v-c}return v}
function iceFuel(m){const f=m*1.2,s=G.ship;s.fuel=Math.min(G.P.fuelMax,s.fuel+f);floatT(s.x,s.y-48,`+${Math.round(f)} combustível`,'#7fd8ff')}
function chainA(h){if(!clOn('corrente'))return G.ship;const i=G.hooked.indexOf(h);return i>0?G.hooked[i-1]:G.ship}
function volBoom(b){const x=b.x,y=b.y;removeBody(b);boom(x,y,22,100);band('CRISTAL EXPLODIU','#ff5fd2',1.8,true);G.stats.volB=(G.stats.volB||0)+1}
function stepClauses(dt){
 if(G.dock0){G.dockA+=dt*6.283/160;C.dock.x=G.dock0.x+340*(1-Math.cos(G.dockA));C.dock.y=G.dock0.y+460*Math.sin(G.dockA)}
 if(G.solar){const z=G.solar;if(G.solarT>0){G.solarT-=dt;if(G.solarT<=0){G.shield=Math.max(G.shield,G.shSave||0);G.shSave=0}}
  if(!z.warn&&G.t>=z.next-5){z.warn=true;band('TEMPESTADE SOLAR EM 5 s','#ffb000',4.5)}
  if(G.t>=z.next){z.next=G.t+rnd(40,55);z.warn=false;G.solarT=3;G.shSave=G.shield;G.shield=0;G.shake=Math.min(14,G.shake+6);buzz([60,40,60]);snd(90,.6,'sawtooth',.06,-20)}}
 if(G.mines&&G.mines.length){const s=G.ship;for(const m of G.mines){let t=false;if(!s.dead&&Math.hypot(s.x-m.x,s.y-m.y)<C.shipR+m.r+6)t=true;
   if(!t)for(const sh of G.shots)if(!sh.dead&&Math.abs(sh.x-m.x)<m.r+6&&Math.abs(sh.y-m.y)<m.r+6){sh.dead=true;sh.life=0;t=true;break}
   if(!t)for(const p of G.pirates)if(!p.gone&&Math.hypot(p.x-m.x,p.y-m.y)<p.r+m.r){t=true;hitPirate(p,6);break}
   if(!t)for(const h of G.hooked)if(Math.hypot(h.x-m.x,h.y-m.y)<h.cr+m.r){t=true;break}
   if(t){m.gone=true;boom(m.x,m.y,28,105);floatT(m.x,m.y-20,'MINA!','#ff5a4f');G.stats.mines=(G.stats.mines||0)+1}}G.mines=G.mines.filter(m=>!m.gone)}}
function flowBody(b){const f=G.flow;b.vx+=(f.vx-b.vx)*.25*G.dtL;b.vy+=(f.vy-b.vy)*.25*G.dtL;const m=b.cr+4;
 if(f.vx<0&&b.x<m){b.x=C.WW-m-2;b.y=rnd(150,C.WH-150)}else if(f.vx>0&&b.x>C.WW-m){b.x=m+2;b.y=rnd(150,C.WH-150)}else if(f.vy<0&&b.y<m){b.y=C.WH-m-2;b.x=rnd(150,C.WW-150)}else if(f.vy>0&&b.y>C.WH-m){b.y=m+2;b.x=rnd(150,C.WW-150)}}
/* desenho no mundo: minas, cobrador, cristal prestes a explodir, sentido da correnteza */
function drawClW(){const s=G.ship,t=G.t;
 if(G.mines)for(const m of G.mines){const d=Math.hypot(m.x-s.x,m.y-s.y);if(!G.P.mapO&&d>300)continue;const a=G.P.mapO&&d>300?.45:Math.min(1,(300-d)/80+.3);ctx.globalAlpha=a;ctx.fillStyle='#2a1a1e';ctx.strokeStyle='#ff5a4f';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(m.x,m.y,m.r,0,7);ctx.fill();ctx.stroke();
  ctx.beginPath();for(let i=0;i<8;i++){const an=i*.785+m.ph;ctx.moveTo(m.x+Math.cos(an)*m.r,m.y+Math.sin(an)*m.r);ctx.lineTo(m.x+Math.cos(an)*(m.r+5),m.y+Math.sin(an)*(m.r+5))}ctx.stroke();
  ctx.fillStyle=Math.sin(t*6+m.ph)>0?'#ff3355':'#5a1a22';ctx.beginPath();ctx.arc(m.x,m.y,2.6,0,7);ctx.fill()}ctx.globalAlpha=1;
 for(const p of G.pirates)if(p.toll&&!p.gone){ctx.strokeStyle='#ffd166';ctx.lineWidth=2;ctx.setLineDash([5,5]);ctx.beginPath();ctx.arc(p.x,p.y,p.r+14,t*1.5,t*1.5+6.283);ctx.stroke();ctx.setLineDash([]);ctx.font='700 12px "Pixelify Sans","Chakra Petch",sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#0a0812';const lb=p.nm?'COBRADOR · '+p.nm:'COBRADOR';ctx.strokeText(lb,p.x,p.y-p.r-20);ctx.fillStyle='#ffd166';ctx.fillText(lb,p.x,p.y-p.r-20);if(p.ts!=='fight'&&Math.hypot(s.x-p.px,s.y-p.py)<1250){ctx.strokeStyle='#ffd16630';ctx.lineWidth=2;ctx.setLineDash([14,12]);ctx.beginPath();ctx.arc(p.px,p.py,650,t*.05,t*.05+6.283);ctx.stroke();ctx.setLineDash([])}}
 if(clOn('volatil'))for(const h of G.hooked)if(h.mat==='cry'){const left=30-(h.hkT||0);if(left>12)continue;const k=.5+.5*Math.abs(Math.sin(t*(left<5?14:7)));ctx.strokeStyle=`rgba(255,95,210,${k})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,h.cr+8,0,7);ctx.stroke();ctx.font='700 13px "Chakra Petch",sans-serif';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#0a0812';const tx=`${Math.max(0,Math.ceil(left))} s`;ctx.strokeText(tx,h.x,h.y+h.cr+22);ctx.fillStyle='#ff5fd2';ctx.fillText(tx,h.x,h.y+h.cr+22)}
 if(G.flow&&!s.dead){const a=Math.atan2(G.flow.vy,G.flow.vx);ctx.globalAlpha=.25;ctx.strokeStyle='#7fd8ff';ctx.lineWidth=2;for(let i=0;i<5;i++){const o=((t*40+i*90)%450)-225,px=s.x+Math.cos(a)*o-Math.sin(a)*(i-2)*70,py=s.y+Math.sin(a)*o+Math.cos(a)*(i-2)*70;ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px-Math.cos(a)*24,py-Math.sin(a)*24);ctx.stroke()}ctx.globalAlpha=1}}
/* HUD: faixa de cláusulas no card, cotação do mercado e efeito da tempestade */
function solarFx(){if(!(G.solarT>0))return;const t=G.t;ctx.fillStyle=`rgba(255,200,120,${.08+.06*Math.sin(t*40)})`;ctx.fillRect(0,0,W,H);ctx.fillStyle='#0a0812e6';const rx=W-250;ctx.fillRect(rx,0,250,170);for(let i=0;i<120;i++){ctx.fillStyle=`rgba(255,255,255,${Math.random()*.25})`;ctx.fillRect(rx+Math.random()*250,Math.random()*170,2,2)}ctx.font='700 13px "Pixelify Sans","Chakra Petch",sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffb000';ctx.fillText('SEM SINAL',rx+125,90);ctx.fillText(`SISTEMAS DESLIGADOS · ${Math.ceil(G.solarT)} s`,W/2,H*.32);ctx.textAlign='left'}
