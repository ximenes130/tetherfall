// Desenho 2D das naves (silhuetas da árvore e alternativa sem 3D).
// Expõe: SHP, drawShip, trailC
const SHP={
 vespa:{hull:b=>b?[[18,0],[7,3.5],[-1,3.5],[-6,12],[-11,12],[-9,3.5],[-14,2.5],[-14,-2.5],[-9,-3.5],[-11,-12],[-6,-12],[-1,-3.5],[7,-3.5]]:[[15,0],[6,3],[-2,3],[-6,9],[-10,9],[-8,3],[-12,2],[-12,-2],[-8,-3],[-10,-9],[-6,-9],[-2,-3],[6,-3]],
  eng:b=>b?[[-14,-1.4],[-14,1.4]]:[[-12,0]],fin:b=>{const x=b?-14:-12;return[[[x+2,2],[x-4,6],[x-1,1]],[[x+2,-2],[x-4,-6],[x-1,-1]]]},
  over:(c,b,lv,o)=>{if(o.sil)return;const y=b?12:9,x=b?-9:-8.5;c.fillStyle=o.dark;c.strokeStyle=o.acc;c.lineWidth=1.2;for(const k of[-1,1]){c.beginPath();c.rect(x,k*y-1.6,7,3.2);c.fill();c.stroke()}},
  stripe:(b,d)=>{const L=[[b?13:11,0,b?-10:-8,0]];if(d)L.push([-2,b?4.5:3.5,b?-6:-5.5,b?10:8],[-2,b?-4.5:-3.5,b?-6:-5.5,b?-10:-8]);return L},
  panel:b=>[0,-1.5,5,3],ant:b=>[[b?4:3,-3],[b?0:-1,-9]],lights:b=>b?[[-11,-12],[-11,12]]:[[-10,-9],[-10,9]]},
 broca:{hull:b=>b?[[8,-8],[-13,-8],[-15,-5],[-15,5],[-13,8],[8,8]]:[[6,-7],[-10,-7],[-12,-4],[-12,4],[-10,7],[6,7]],
  eng:b=>b?[[-15,-4],[-15,4]]:[[-12,0]],fin:b=>{const x=b?-13:-10,y=b?8:7;return[[[x,y],[x-5,y+5],[x+4,y]],[[x,-y],[x-5,-y-5],[x+4,-y]]]},
  over:(c,b,lv,o)=>{const x0=b?8:6,tip=b?22:18,w=b?7:6;c.fillStyle=o.sil?o.body:'#c9cfdc';c.strokeStyle=o.acc;c.lineWidth=1.8;o.P([[x0,-w],[tip,0],[x0,w]]);c.fill();c.stroke();
   if(!o.sil){c.strokeStyle=o.dark;c.lineWidth=1.3;const ph=(o.t*3)%1;c.beginPath();for(let k=0;k<4;k++){const x=x0+1.5+(k+ph)*((tip-x0-2)/4);const hw=w*(1-(x-x0)/(tip-x0));c.moveTo(x,-hw);c.lineTo(x+2,hw*.8)}c.stroke();
    if(b){c.fillStyle=o.dark;c.strokeStyle=o.acc;c.lineWidth=1.2;for(const k of[-1,1]){c.beginPath();c.rect(-10,k>0?8:-11.5,14,3.5);c.fill();c.stroke()}}}},
  stripe:(b,d)=>{const x0=b?-12:-9,x1=b?5:3;return d?[[x0,-3.5,x1,-3.5],[x0,3.5,x1,3.5]]:[[x0,0,x1,0]]},
  panel:b=>[b?-6:-5,-2,5,4],ant:b=>[[b?-8:-6,b?-8:-7],[b?-12:-10,b?-14:-12]],lights:b=>b?[[-13,-8],[-13,8]]:[[-10,-7],[-10,7]]},
 cargueiro:{hull:b=>b?[[12,-7],[6,-12],[-14,-12],[-17,-7],[-17,7],[-14,12],[6,12],[12,7]]:[[10,-6],[4,-10],[-12,-10],[-14,-6],[-14,6],[-12,10],[4,10],[10,6]],
  eng:b=>b?[[-17,-6],[-17,0],[-17,6]]:[[-14,-4],[-14,4]],fin:b=>{const x=b?-14:-12,y=b?12:10;return[[[x,y],[x-5,y+4],[x+5,y]],[[x,-y],[x-5,-y-4],[x+5,-y]]]},
  over:(c,b,lv,o)=>{const x=b?12:10;c.strokeStyle=o.acc;c.lineWidth=2;c.beginPath();c.arc(x+1,0,b?5:4,-1.2,1.2);c.stroke();
   if(!o.sil){c.globalAlpha=.4+.3*Math.sin(o.t*4);c.beginPath();c.arc(x+1,0,b?8.5:7,-.9,.9);c.stroke();c.globalAlpha=1;c.fillStyle=o.dark;const n=b?3:2,y0=b?-7:-5,h=b?14:10;for(let i=0;i<n;i++)c.fillRect((b?-13:-10)+i*6.2,y0,5,h)}},
  stripe:(b,d)=>{const x0=b?-13:-11,x1=b?5:3,y=b?9.4:7.4;return d?[[x0,-y,x1,-y],[x0,y,x1,y]]:[[x0,-y,x1,-y]]},
  panel:b=>[b?4:3,-2,4,4],ant:b=>[[b?-15:-12,b?-12:-10],[b?-19:-16,b?-18:-15]],lights:b=>b?[[6,-12],[6,12]]:[[4,-10],[4,10]]},
 ariete:{hull:b=>b?[[17,0],[10,-11],[-12,-10],[-15,-5],[-15,5],[-12,10],[10,11]]:[[14,0],[8,-9],[-10,-8],[-12,-4],[-12,4],[-10,8],[8,9]],
  eng:b=>b?[[-15,-4],[-15,4]]:[[-12,0]],fin:b=>{const x=b?-12:-10,y=b?10:8;return[[[x,y],[x-5,y+5],[x+4,y]],[[x,-y],[x-5,-y-5],[x+4,-y]]]},
  over:(c,b,lv,o)=>{const t=b?17:14,f=b?10:8,y=b?11:9;c.strokeStyle=o.sil?o.acc:lv>=10?o.acc:'#c9cfdc';c.lineWidth=b?4.5:3.5;c.lineCap='round';c.beginPath();c.moveTo(f,-y);c.lineTo(t,0);c.lineTo(f,y);c.stroke();c.lineCap='butt';
   if(b){c.fillStyle=o.sil?o.body:lv>=10?o.acc:'#c9cfdc';o.P([[t-1,-2.5],[t+7,0],[t-1,2.5]]);c.fill()}},
  stripe:(b,d)=>{const x0=b?-12:-9,x1=b?7:5;return d?[[x0,-4,x1,-4],[x0,4,x1,4]]:[[x0,0,x1,0]]},
  panel:b=>[b?-5:-4,-2,5,4],ant:b=>[[b?-9:-7,b?-10:-8],[b?-13:-11,b?-16:-14]],lights:b=>b?[[-12,-10],[-12,10]]:[[-10,-8],[-10,8]]}};
function drawShip(c,id,lv,o={}){const sil=o.sil,mula=id==='mula',acc=sil?'#ffffff44':lv>=10?'#ffd166':(SHIPS[id]||SHIPS.pardal).col,body=sil?'#0b0f1a':o.flux?'#bffcff':'#f1ecff',dark=sil?'#0b0f1a':'#3a4258',big=lv>=5,t=o.t||0;
 const P=pts=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()};
 c.save();c.lineJoin='round';if(big)c.scale(1.15,1.15);
 const D=SHP[id],eng=D?D.eng(big):mula?(big?[[-15,-4],[-15,4]]:[[-12,0]]):(big?[[-7,-3.5],[-7,3.5]]:[[-6,0]]);
 if(o.thr&&!sil)for(const e of eng){c.save();c.shadowColor=lv>=10?'#ffd166':'#ffb347';c.shadowBlur=lv>=8?16:8;c.fillStyle=lv>=10?'#fff3c4':'#ffd08a';c.beginPath();c.arc(e[0]-2,e[1],lv>=8?3.6:2.6,0,7);c.fill();c.restore()}
 if(D){const O={sil,acc,dark,body,t,P};
  if(lv>=4&&!sil){c.fillStyle=acc;for(const f of D.fin(big)){P(f);c.fill()}}
  c.fillStyle=body;c.strokeStyle=acc;c.lineWidth=2;P(D.hull(big));c.fill();c.stroke();D.over(c,big,lv,O);
  if(!sil){if(lv>=2){c.strokeStyle=acc;c.lineWidth=1.6;c.beginPath();for(const l of D.stripe(big,lv>=3)){c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3])}c.stroke()}
   if(lv>=6){const q=D.panel(big);c.fillStyle=dark;c.fillRect(q[0],q[1],q[2],q[3])}
   if(lv>=7){const a=D.ant(big);c.strokeStyle=acc;c.lineWidth=1.2;c.beginPath();c.moveTo(a[0][0],a[0][1]);c.lineTo(a[1][0],a[1][1]);c.stroke();c.fillStyle=acc;c.beginPath();c.arc(a[1][0],a[1][1],1.4,0,7);c.fill()}
   if(lv>=9){const on=Math.sin(t*6)>0,L=D.lights(big);c.fillStyle=on?'#ff5a4f':'#ff5a4f44';c.beginPath();c.arc(L[0][0],L[0][1],1.5,0,7);c.fill();c.fillStyle=on?'#7fe08a44':'#7fe08a';c.beginPath();c.arc(L[1][0],L[1][1],1.5,0,7);c.fill()}}
 }else if(mula){const x0=big?-15:-12,x1=big?11:9;
  if(lv>=4&&!sil){c.fillStyle=acc;P([[x0+1,7],[x0-6,13],[x0-2,5]]);c.fill();P([[x0+1,-7],[x0-6,-13],[x0-2,-5]]);c.fill()}
  if(big){c.fillStyle=sil?body:dark;c.strokeStyle=acc;c.lineWidth=1.5;for(const sy of[-13,9]){c.beginPath();c.rect(x0+4,sy,15,4);c.fill();c.stroke()}}
  c.fillStyle=body;c.strokeStyle=acc;c.lineWidth=2;P([[x0,-8],[x1-2,-8],[x1,-5],[x1,5],[x1-2,8],[x0,8]]);c.fill();c.stroke();
  c.lineWidth=2.2;c.beginPath();c.moveTo(x1,-5);c.lineTo(x1+7,-6);c.lineTo(x1+9,-2);c.moveTo(x1,5);c.lineTo(x1+7,6);c.lineTo(x1+9,2);c.stroke();
  if(!sil){c.fillStyle=dark;c.fillRect(x1-7,-3.5,5,7);
   if(lv>=2){c.strokeStyle=acc;c.lineWidth=1.6;c.beginPath();if(lv>=3){c.moveTo(x0+2,-4.5);c.lineTo(x1-9,-4.5);c.moveTo(x0+2,4.5);c.lineTo(x1-9,4.5)}else{c.moveTo(x0+2,0);c.lineTo(x1-9,0)}c.stroke()}
   if(lv>=6){c.fillStyle=dark;c.fillRect(x0+3,-2,5,4)}
   if(lv>=7){c.strokeStyle=acc;c.lineWidth=1.2;c.beginPath();c.moveTo(x0+4,-8);c.lineTo(x0-1,-14);c.stroke();c.fillStyle=acc;c.beginPath();c.arc(x0-1,-14,1.4,0,7);c.fill()}
   if(lv>=9){const on=Math.sin(t*6)>0;c.fillStyle=on?'#ff5a4f':'#ff5a4f44';c.beginPath();c.arc(x1+9,-2,1.5,0,7);c.fill();c.fillStyle=on?'#7fe08a44':'#7fe08a';c.beginPath();c.arc(x1+9,2,1.5,0,7);c.fill()}}
 }else{
  if(lv>=4&&!sil){c.fillStyle=acc;P([[-7,6],[-15,13],[-11,3]]);c.fill();P([[-7,-6],[-15,-13],[-11,-3]]);c.fill()}
  const tip=big?18:16;c.fillStyle=body;c.strokeStyle=acc;c.lineWidth=2;P(big?[[18,0],[3,4.5],[-12,11],[-7,3],[-7,-3],[-12,-11],[3,-4.5]]:[[16,0],[-11,10],[-6,0],[-11,-10]]);c.fill();c.stroke();
  if(!sil){
   if(lv>=2){c.strokeStyle=acc;c.lineWidth=1.6;c.beginPath();c.moveTo(tip-6,0);c.lineTo(-3,0);if(lv>=3){c.moveTo(-1,3.5);c.lineTo(-8,7.5);c.moveTo(-1,-3.5);c.lineTo(-8,-7.5)}c.stroke()}
   if(lv>=6){c.fillStyle=dark;c.fillRect(1,-1.6,5,3.2)}
   if(lv>=7){c.strokeStyle=acc;c.lineWidth=1.2;c.beginPath();c.moveTo(tip,0);c.lineTo(tip+7,0);c.stroke();c.fillStyle=acc;c.beginPath();c.arc(tip+7,0,1.4,0,7);c.fill()}
   if(lv>=9){const on=Math.sin(t*6)>0,wy=big?11:10,wx=big?-12:-11;c.fillStyle=on?'#ff5a4f':'#ff5a4f44';c.beginPath();c.arc(wx,-wy,1.5,0,7);c.fill();c.fillStyle=on?'#7fe08a44':'#7fe08a';c.beginPath();c.arc(wx,wy,1.5,0,7);c.fill()}}
 }
 c.restore()}
const trailC=()=>S.f.hangar&&G&&G.shipLv>=10?['#ffd166','#ff5fd2','#7fd8ff'][Math.random()*3|0]:'#ffb347';
