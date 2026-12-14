// Fogo facetado dos meteoros.
// Expõe: FIREC, meteorFire
const FIREC=['#ffe08a','#ffb43a','#ff7a1e','#ff4a14','#c4201a','#6a1010'];
function meteorFire(m,t){const sp=Math.hypot(m.vx,m.vy)||1,dx=m.vx/sp,dy=m.vy/sp,px=-dy,py=dx,r=m.r,Lt=r*3.2+Math.min(150,sp*.16),N=6,sd=m.fs??(m.fs=Math.random()*100),dt=Math.min(.05,Math.max(0,t-(m.lt??t)));m.lt=t;
 const P=[];for(let i=0;i<=N;i++){const k=i/N,j=1+.22*Math.sin(t*23+i*2.1+sd)+.12*Math.sin(t*37+i*3.7),w=i===N?0:r*1.3*Math.pow(1-k,.7)*j,wob=r*.3*Math.sin(t*9+i*1.3+sd)*k;P.push([m.x-dx*Lt*k+px*wob,m.y-dy*Lt*k+py*wob,w])}
 const E=(i,sg)=>[P[i][0]+px*P[i][2]*sg,P[i][1]+py*P[i][2]*sg],lt=px*SL.x+py*SL.y;
 ctx.globalCompositeOperation='lighter';for(let i=N-1;i>=0;i--){const c=rgbOf(FIREC[i]);ctx.globalAlpha=.9-i/N*.65;for(const sg of[1,-1]){const f=.84+.26*sg*lt,a1=E(i,sg),a2=E(i+1,sg);
   ctx.fillStyle=shc(c,f);ctx.beginPath();ctx.moveTo(P[i][0],P[i][1]);ctx.lineTo(a1[0],a1[1]);ctx.lineTo(a2[0],a2[1]);ctx.closePath();ctx.fill();
   ctx.fillStyle=shc(c,f*.86);ctx.beginPath();ctx.moveTo(P[i][0],P[i][1]);ctx.lineTo(a2[0],a2[1]);ctx.lineTo(P[i+1][0],P[i+1][1]);ctx.closePath();ctx.fill()}}
 const hc=rgbOf('#ffc14a'),ha=Math.atan2(dy,dx);for(let k=0;k<5;k++){const a0=ha-1.5+k*.6,a1=a0+.6,R1=r*(1.3+.08*Math.sin(t*30+k)),R0=r*.92,f=.7+.3*Math.cos((a0+a1)/2-ha);ctx.globalAlpha=.55*f;ctx.fillStyle=shc(hc,.8+.3*f);ctx.beginPath();ctx.moveTo(m.x+Math.cos(a0)*R0,m.y+Math.sin(a0)*R0);ctx.lineTo(m.x+Math.cos(a0)*R1*.96,m.y+Math.sin(a0)*R1*.96);ctx.lineTo(m.x+Math.cos(a1)*R1,m.y+Math.sin(a1)*R1);ctx.lineTo(m.x+Math.cos(a1)*R0,m.y+Math.sin(a1)*R0);ctx.closePath();ctx.fill()}ctx.globalCompositeOperation='source-over';
 const em=m.emb||(m.emb=[]);if(em.length<10&&Math.random()<.6){const k=.2+Math.random()*.5,q=P[Math.round(k*N)];em.push({x:q[0]+px*rnd(-r,r)*.6,y:q[1]+py*rnd(-r,r)*.6,vx:-dx*rnd(20,70)+px*rnd(-40,40),vy:-dy*rnd(20,70)+py*rnd(-40,40),l:rnd(.35,.8),L:0,a:rnd(0,6),s:r*rnd(.18,.4)})}
 ctx.globalCompositeOperation='lighter';for(const e of em){e.L+=dt;e.x+=e.vx*dt;e.y+=e.vy*dt;e.a+=dt*6;const k=e.L/e.l;if(k>=1)continue;ctx.globalAlpha=1-k;ctx.fillStyle=k<.4?'#ffd36b':k<.7?'#ff9a3c':'#ff5a2a';const s=e.s*(1-k*.5);ctx.beginPath();for(let v=0;v<3;v++){const a=e.a+v*2.094;ctx.lineTo(e.x+Math.cos(a)*s,e.y+Math.sin(a)*s)}ctx.closePath();ctx.fill()}
 m.emb=em.filter(e=>e.L<e.l);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
/* HUD enxuto: ícones no lugar de rótulos, casco segmentado com rastro de dano, alertas só quando importam */
