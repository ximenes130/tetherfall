// Biomas, sorteio do cenário do setor (mkVis) e luz do setor.
// Expõe: BIO, BIOK, APAL, SL0, scOn, mkVis, sceneSync
const BIO={
 gelo:{n:'Campo de gelo',bg:[6,10,22],sky:['#2f6fd0','#8fd0ff','#e8f6ff'],cap:.2,th:.4,sc:2.2,an:1,rock:['#8b98a6','#3b4652'],astro:['moon','icerock','none'],part:'glitter',pc:'#e8f6ff',ev:['aurora','comet'],lc:'#e6f2ff',rim:'#9fd8ff',star:'#cfe8ff',det:'ice',st:['ring','station'],stn:[0,1],rk:[9,13,.8,1,1.25],stars:1.2},
 nebulosa:{n:'Nebulosa densa',bg:[12,5,20],sky:['#ff2bd6','#7b2cff','#22e6ff'],cap:.3,th:.28,sc:1.8,an:1,rock:['#706478','#2f2638'],astro:['star','hole','none'],part:'dust',pc:'#ffb8f0',ev:['lightning','comet'],lc:'#ffe6f6',rim:'#ff4fd8',star:'#ffd6f4',det:'vein',st:['station'],stn:[0,1],rk:[7,11,.62,1,1.3],stars:.8,hd:['#fff2d0','#ff7a3d','#ff2bd6']},
 ferro:{n:'Cinturão de ferro',bg:[14,7,5],sky:['#c2401f','#ff9a3c','#5a1c10'],cap:.22,th:.38,sc:2,an:1.5,rock:['#7a5e4c','#382820'],astro:['redrock','moon','star'],part:'ember',pc:'#ff9a6a',ev:['traffic','comet'],lc:'#ffdcc0',rim:'#ff7a3d',star:'#ffd0a0',det:'rust',st:['elevator','station'],stn:[1,2],rk:[6,9,.55,1,1.45],stars:.9},
 cemiterio:{n:'Cemitério de naves',bg:[9,9,11],sky:['#b08040','#5a6070','#2a2e38'],cap:.16,th:.42,sc:2.4,an:1,rock:['#6a6660','#302e2c'],astro:['rock','moon','none'],part:'debris',pc:'#8a8580',ev:['traffic','comet'],lc:'#ffe8c8',rim:'#ffb060',star:'#e8dcc8',det:'plate',st:['hulk','hulk','station'],stn:[2,3],rk:[5,8,.6,1,1.5],stars:.9},
 gigante:{n:'Órbita de gigante',bg:[9,8,14],sky:['#d8b88a','#a86a3a','#3a6bc5'],cap:.17,th:.48,sc:1.6,an:2.4,rock:['#7d7468','#3a352f'],astro:['gas'],part:'haze',pc:'#f0dcc0',ev:['aurora','comet'],lc:'#fff0d8',rim:'#6fa8ff',star:'#fff0dc',det:'crater',st:['ring','station'],stn:[0,1],rk:[7,11,.7,1,1.3],stars:1},
 vazio:{n:'Vazio profundo',bg:[3,3,6],sky:['#1a7fa0','#8a1a80','#140c28'],cap:.11,th:.58,sc:2.6,an:1,rock:['#55535f','#232229'],astro:['hole','none','moon'],part:'neon',pc:'#22e6ff',ev:['comet'],lc:'#ece8ff',rim:'#22e6ff',star:'#ffffff',det:'vein',st:['station'],stn:[0,1],rk:[6,10,.65,1,1.35],stars:2.2,hd:['#f0ffff','#22e6ff','#7b2cff']},
 ions:{n:'Tempestade de íons',bg:[3,14,13],sky:['#3dffb0','#1fc8c0','#0f4a5a'],cap:.26,th:.34,sc:1.7,an:2.8,rock:['#5c6e68','#28322f'],astro:['gasg','star'],part:'dust',pc:'#9fffd8',ev:['lightning','aurora'],lc:'#d8fff0',rim:'#3dffb0',star:'#d0fff0',det:'crater',st:['elevator'],stn:[0,1],rk:[7,10,.68,1,1.3],stars:1}};
const BIOK=Object.keys(BIO);
const APAL={moon:['#a29ea8','#5c5862'],icerock:['#d8e8f4','#7f9ab0'],redrock:['#b0644a','#5a2a1e'],rock:['#8a7a68','#4a4036'],gas:['#ecd6ac','#c48a52','#8a5a3a','#dcc4a2'],gasg:['#8affd0','#2fae9a','#16564e','#c8fff0']};
const SL0={x:-.6,y:-.8,c:'#fff4f0',rim:'#ff4fd8',k:'0'};let SL={...SL0};
const scOn=()=>!!(S.f.scene&&G&&G.sec&&G.sec.vis);
function mkVis(seed){const R=k=>GEN.mkRng(seed+'|'+k),rb=R('bio'),bk=rb.p(BIOK),B=BIO[bk],ra=R('astro'),rs=R('estr'),rr=R('rocha');
 const at=ra.p(B.astro),ax=(ra.c(.5)?ra.f(.1,.34):ra.f(.66,.9)),ay=ra.f(.22,.7),as=at==='none'?0:ra.f(.34,.56)*(at[0]==='g'?1.3:at==='star'?.75:at==='hole'?1.1:1);
 let lx,ly;if(at==='star'){lx=ax-.5;ly=ay-.5}else{const a=ra.f(0,6.283);lx=Math.cos(a);ly=Math.sin(a)}const ll=Math.hypot(lx,ly)||1;lx/=ll;ly/=ll;
 const st=[],ns=rs.i(B.stn[0],B.stn[1]);for(let i=0;i<ns;i++)st.push({k:rs.p(B.st),u:rs.f(.06,.94),v:rs.f(.1,.9),s:rs.f(.75,1.25),a:rs.f(-.7,.7),va:rs.f(-.02,.02),sd:seed+'|s'+i});
 const g=B.rk;return{bk,B,seed,at,ax,ay,as,ap:mkAP(R('astro2'),at,B,true),ring:at==='gas'||(at==='gasg'&&ra.c(.5)),rt:ra.f(-.45,.45),lx,ly,st,rk:{n:rr.i(g[0],g[1]),j:rr.f(g[2],g[3]),e:rr.f(1.05,g[4])},wk:R('ceu').f(.7,1.6),sa:R('ceu2').f(-.5,.5)}}
function sceneSync(){const V=scOn()?G.sec.vis:null,k=V?V.seed:'0';if(SL.k===k)return;SL=V?{x:V.lx,y:V.ly,c:V.B.lc,rim:V.B.rim,k}:{...SL0}}

/* ruído de valor com semente */
