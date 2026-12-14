/* ---------- ações ---------- */
function removeBody(b){const i=G.bodies.indexOf(b);if(i>=0)G.bodies.splice(i,1);detach(b)}
function detach(b){const i=G.hooked.indexOf(b);if(i>=0)G.hooked.splice(i,1);b.hk=false;b.reel=0}
function harpHook(b){const P=G.P,s=G.ship;if(G.hooked.length>=P.slots||b.m>P.maxFrag||cargoM()+b.m>P.cap)return false;b.hk=true;b.thrown=0;b.reel=Math.hypot(b.x-s.x,b.y-s.y);G.hooked.push(b);G.flags.hooked=true;floatT(b.x,b.y-b.R-6,'Arpoado!','#ffb070');snd(420,.08,'triangle',.05,-200);buzz(15);return true}
function hurt(v){const s=G.ship;if(G.dashT>0&&G.P.dashSh&&v>0){floatT(s.x,s.y-20,'bloqueado','#7fe08a');return}G.lastHurt=G.t;if(G.shield>0&&v>0){const a=Math.min(G.shield,v);G.shield-=a;v-=a;burst(s.x,s.y,6,'#9ff6ff',120,.3,2)}s.hull-=v}
function crack(b){if(b.cc>0||G.noCrack||b.mat==='box')return;if(b.hk&&b.mat==='cry'&&clOn('volatil')){b.volNow=1;return}if(b.hk)G.tripCracks++;if(G.insure>0){G.insure--;b.cc=.35;floatT(b.x,b.y-b.R,`Seguro: trinca anulada (${G.insure})`,'#22e6ff');return}b.cc=.35;b.cracks++;b.ca.push(rnd(0,6.28));G.stats.cracks++;snd(180,.12,'sawtooth',.05,-80);buzz(30);
 if(b.cracks>=3){burst(b.x,b.y,24,MATS[b.mat].c,160,.9,3);floatT(b.x,b.y,'Quebrou','#ff5a4f');G.stats.lost++;removeBody(b)}else floatT(b.x,b.y-b.R,'Trinca −25%','#ffb000')}
function candidate(){const s=G.ship;let best=null,bd=1e9;for(const b of G.bodies){if(b.hk)continue;const d=Math.hypot(b.x-s.x,b.y-s.y)-b.cr;if(d<C.hookR&&d<bd){bd=d;best=b}}return best}
function hook(){if(mode!=='play'||G.ship.dead)return;if(G.hooked.length>=G.P.slots){btnNo('bHook','Gancho cheio: solte um fragmento','hookfull');return}const b=candidate();if(!b){btnNo('bHook','Nada ao alcance do gancho','hooknone');return}
 if(b.m>G.P.maxFrag){floatT(b.x,b.y-b.cr-6,`${b.m|0}/${G.P.maxFrag} t · atire para dividir`,'#ff8a80');btnNo('bHook','Pesado demais: atire para dividir','heavy');return}
 if(cargoM()+b.m>G.P.cap){floatT(G.ship.x,G.ship.y-34,`carga máx ${G.P.cap} t`,'#ff8a80');btnNo('bHook','Acima da capacidade de carga','cap');return}
 b.hk=true;G.hooked.push(b);G.flags.hooked=true;snd(520,.07,'triangle',.05,200);buzz(15)}
function release(){if(!G.hooked.length)return;const s=G.ship;for(const h of G.hooked){h.hk=false;h.reel=0;if(S.f.throw||S.f.kin){const rvx=h.vx-s.vx,rvy=h.vy-s.vy;h.vx+=rvx*.25;h.vy+=rvy*.25;if(Math.hypot(h.vx,h.vy)>90){h.thrown=4;h.tx0=h.x;h.ty0=h.y}}}G.hooked=[];snd(300,.08,'triangle',.04,-120)}
function kinetic(b,spd){return spd*b.m/320*S.r.kinK}
function throwDeliver(b){if(clOn('gelo')&&b.mat==='ice')iceFuel(b.m);if(b.mat==='cry')G.stats.cryD++;if(b.mat==='iri')G.stats.iriD++;const dist=Math.hypot(b.x-b.tx0,b.y-b.ty0),bon=Math.min(S.r.thrCap,Math.floor(dist/500)*S.r.thrB)/100;let v=value(b)*(1+bon),suc=0;
 if(b.mat==='box'){G.boxQ++;G.stats.boxes++}if(b.mat==='wreck'){suc=wSuc(b);G.sucata+=suc;G.stats.wreckSuc+=suc;G.stats.wrecks++}
 v=payAdj(Math.round(v));G.credits+=v;G.tripAcc=(G.tripAcc||0)+v;G.stats.throwDel++;G.stats.throwCr+=v;G.stats.throwDist+=dist;removeBody(b);burst(C.dock.x,C.dock.y,26,'#22e6ff',200,.8,3);
 floatT(C.dock.x,C.dock.y-60,`ENTREGA À DISTÂNCIA${bon?` +${Math.round(bon*100)}%`:''}: ${clOn('cega')?'?':'+'+fmt(v)} cr${suc?` +${suc} sucata`:''}${b.mat==='box'?' · contêiner na doca':''}`,'#22e6ff');[660,880,1100].forEach((f,i)=>setTimeout(()=>snd(f,.12,'triangle',.05),i*80));buzz(40)}
