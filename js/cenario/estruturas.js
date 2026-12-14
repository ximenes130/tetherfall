// Estruturas distantes e fundo do setor em cache.
// Expõe: structPaint, scBG
function structPaint(sd,V,sz){const B=V.B,r=GEN.mkRng(sd.sd),dk=`rgb(${B.bg[0]*2+16},${B.bg[1]*2+15},${B.bg[2]*2+22})`,lc=rgbOf(B.lc),lit=a=>`rgba(${lc},${a})`;
 if(sd.k==='ring'){const w=sz*2.6,h=sz*.8,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),Rr=sz*4,cx=w/2,cy=h*.8+Rr,th=sz*.09,A=.31,brk=[];for(let i=0;i<r.i(1,3);i++){const a=r.f(-A,A);brk.push([a,a+r.f(.015,.05)])}
  const on=a=>!brk.some(([b0,b1])=>a>b0&&a<b1),la=a=>Math.max(0,Math.sin(a)*V.lx-Math.cos(a)*V.ly),P=(q,a)=>[cx+Math.sin(a)*q,cy-Math.cos(a)*q];x.lineCap='butt';
  for(let a=-A;a<A;a+=.004){if(!on(a))continue;const a2=a+.0045;x.strokeStyle=dk;x.lineWidth=th*2;x.beginPath();x.arc(cx,cy,Rr,a-Math.PI/2,a2-Math.PI/2);x.stroke();x.strokeStyle=lit(.1+.4*la(a));x.lineWidth=1.2;x.beginPath();x.arc(cx,cy,Rr+th,a-Math.PI/2,a2-Math.PI/2);x.stroke();x.strokeStyle=lit(.05+.18*(1-la(a)));x.beginPath();x.arc(cx,cy,Rr-th,a-Math.PI/2,a2-Math.PI/2);x.stroke()}
  x.strokeStyle=lit(.1);x.lineWidth=.8;for(let a=-A;a<A;a+=.012){if(!on(a)||!on(a+.012))continue;const p1=P(Rr-th,a),p2=P(Rr+th,a+.012);x.beginPath();x.moveTo(...p1);x.lineTo(...p2);x.stroke()}
  for(let i=0;i<14;i++){const a=r.f(-A,A);if(!on(a))continue;const p=P(Rr+r.f(-th*.6,th*.6),a);x.fillStyle=r()<.3?'#ffd16699':lit(.55);x.fillRect(p[0],p[1],1.6,1.6)}return c}
 if(sd.k==='station'){const S2=sz*1.1,c=document.createElement('canvas');c.width=c.height=S2*2;const x=c.getContext('2d'),R0=S2*.82,th=S2*.1;x.translate(S2,S2);x.lineCap='butt';
  const seg=r.i(10,16),gap=r.i(0,seg-1);for(let i=0;i<seg;i++){if(i===gap||r()<.08)continue;const a0=i/seg*6.283+.03,a1=(i+1)/seg*6.283-.03;x.strokeStyle=dk;x.lineWidth=th;x.beginPath();x.arc(0,0,R0,a0,a1);x.stroke();const am=(a0+a1)/2,l=Math.max(0,Math.cos(am)*V.lx+Math.sin(am)*V.ly);x.strokeStyle=lit(.08+.4*l);x.lineWidth=1.2;x.beginPath();x.arc(0,0,R0+th/2,a0,a1);x.stroke();
   for(let k=0;k<3;k++)if(r()<.4){const aa=a0+(a1-a0)*r();x.fillStyle=r()<.3?'#ff5a4f99':lit(.55);x.fillRect(Math.cos(aa)*R0-1,Math.sin(aa)*R0-1,1.8,1.8)}}
  const sp=r.i(3,6);x.strokeStyle=dk;x.lineWidth=th*.35;for(let i=0;i<sp;i++){const a=i/sp*6.283+r.f(0,.3);x.beginPath();x.moveTo(Math.cos(a)*S2*.14,Math.sin(a)*S2*.14);x.lineTo(Math.cos(a)*(R0-th*.4),Math.sin(a)*(R0-th*.4));x.stroke()}
  x.fillStyle=dk;x.beginPath();x.arc(0,0,S2*.18,0,7);x.fill();x.strokeStyle=lit(.3);x.lineWidth=1;x.beginPath();x.arc(0,0,S2*.18,Math.atan2(V.ly,V.lx)-1.2,Math.atan2(V.ly,V.lx)+1.2);x.stroke();return c}
 if(sd.k==='hulk'){const tipos=['guerra','cargueiro','bombardeiro'],sp={tipo:r.p(tipos),nivel:r.i(6,9),faccao:r.p(Object.keys(GEN.FAC)),asa:'auto',pers:r.i(20,80),det:r.i(20,60),des:r.i(40,80),seed:sd.sd};let Vg;try{Vg=genV(sp)}catch(e){return null}
  const F=Vg.faces,sx=Vg.sx,sz2=Vg.sz,k=sz*1.6/Math.max(sx,sz2),w=Math.ceil(sx*k+8),h=Math.ceil(sz2*k+8),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),bg=B.bg,L=[V.lx,1.2,V.ly],lL=Math.hypot(...L);
  const fs=F.filter(f=>f.n&&f.n[1]>-.2&&r()>.06).sort((a,b)=>a.ctr[1]-b.ctr[1]);
  for(const f of fs){const cc=f.c,cr=(cc>>16)&255,cg=(cc>>8)&255,cb=cc&255,l=Math.max(0,(f.n[0]*L[0]+f.n[1]*L[1]+f.n[2]*L[2])/lL),s=.1+.22*l;
   x.fillStyle=f.e?`rgba(${cr},${cg},${cb},.5)`:`rgb(${bg[0]+cr*s|0},${bg[1]+cg*s|0},${bg[2]+cb*s|0})`;x.beginPath();f.p.forEach((p,i)=>{const X=4+(p[0]-Vg.cx+sx/2)*k,Y=4+(p[2]-Vg.cz+sz2/2)*k;i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath();x.fill()}return c}
 return null}

/* camada de fundo composta: céu + estrelas + astro + vinheta (gerada uma vez por setor e tamanho de tela) */
function scBG(sec){const V=sec.vis,q=Math.min(DPR,1.5),PX=60,cw=W+PX*2,ch=H+PX*2,key=W+'x'+H+'@'+q;if(sec._bg&&sec._bg.key===key)return sec._bg;
 const c=document.createElement('canvas');c.width=cw*q|0;c.height=ch*q|0;const x=c.getContext('2d');x.scale(q,q);
 const sk=sec._sky||(sec._sky=skyPaint(384,216,V));x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';const k=Math.max(cw/384,ch/216);x.drawImage(sk,(cw-384*k)/2,(ch-216*k)/2,384*k,216*k);
 const r=GEN.mkRng(V.seed+'|st'),n=(cw*ch/2400*V.B.stars)|0,sc=rgbOf(V.B.star).join(',');for(let i=0;i<n;i++){const px=r.f(0,cw),py=r.f(0,ch),b=r(),s=b>.97?1.7:b>.85?1.15:.75;x.fillStyle=`rgba(${sc},${.14+b*.5})`;x.fillRect(px,py,s,s);if(b>.988){x.fillStyle=`rgba(${sc},.28)`;x.fillRect(px-3,py+.4,7,.8);x.fillRect(px+.4,py-3,.8,7)}}
 if(V.at!=='none'){const R=Math.round(V.as*Math.min(W,H)*.55);drawAstroSet(x,astroSet(V,R,q,sec),PX+V.ax*W,PX+V.ay*H,q)}
 const vg=x.createRadialGradient(cw/2,ch/2,Math.min(cw,ch)*.35,cw/2,ch/2,Math.max(cw,ch)*.7);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.42)');x.fillStyle=vg;x.fillRect(0,0,cw,ch);
 return sec._bg={c,key,cw,ch,PX}}

