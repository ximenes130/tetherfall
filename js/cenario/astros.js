// Astros: paleta, pintura e camadas (anéis, luas, fase).
// Expõe: mkAP, jit, STT, astroPaint, astroSet, drawAstroSet
function mkAP(r,at,B,top){const ap={hue:r.f(-22,22),sat:r.f(.72,1.28),val:r.f(.88,1.12),tk:r.f(0,1),lz:r.f(-.3,.72),mo:[]};
 if(at==='gas'||at==='gasg'){ap.bf=r.f(1.6,4.2);ap.bt=r.f(.6,2.1);ap.pol=r.c(.45);ap.sp=Array.from({length:r.i(1,3)},()=>[r.f(-.6,.6),r.f(-.65,.65),r.f(.07,.2)]);
  ap.ri=r.f(1.22,1.5);ap.ro=ap.ri+r.f(.4,.95);ap.rg=Array.from({length:r.i(1,3)},()=>[r.f(.15,.85),r.f(.015,.05)]);ap.ra=r.f(.5,1);ap.rf=r.f(.2,.36)}
 else if(at==='star'){ap.st=r.p(['normal','normal','ana','branca','binaria']);ap.co=r.f(.85,1.6);ap.ba=r.f(0,6.283)}
 else if(at==='hole'){ap.df=r.f(.17,.36);ap.di=r.f(.48,.6);ap.do=r.f(1.25,1.8)}
 else{ap.cr=Array.from({length:r.i(6,26)},()=>[r.f(-1,1),r.f(-1,1),r.f(.04,.22)]);ap.cap=at==='icerock'||r.c(.3);ap.ct=r.f(.68,.86);ap.fis=r.c(.4);ap.mar=r.c(.5)}
 if(top){const n=at==='hole'?0:at==='star'?r.i(0,1):at[0]==='g'?r.i(0,3):r.i(0,1);for(let i=0;i<n;i++){const t=r.p(['moon','rock','icerock','redrock']);ap.mo.push({a:r.f(0,6.283),d:r.f(1.55,2.7)*(at==='star'?1.5:1),s:r.f(.1,.24),t,front:r.c(.5),ap:mkAP(r,t,B,false)})}}
 return ap}
function jit(hex,ap,B){const c=rgbOf(hex).map(v=>v/255),mx=Math.max(...c),mn=Math.min(...c),l=(mx+mn)/2,d=mx-mn;let h=0,s=0;
 if(d){s=d/(1-Math.abs(2*l-1));h=mx===c[0]?((c[1]-c[2])/d+6)%6:mx===c[1]?(c[2]-c[0])/d+2:(c[0]-c[1])/d+4;h*=60}
 h=(h+ap.hue+360)%360;s=cl01(s*ap.sat);const L=cl01(l*ap.val),C=(1-Math.abs(2*L-1))*s,X=C*(1-Math.abs((h/60)%2-1)),m=L-C/2,P=h<60?[C,X,0]:h<120?[X,C,0]:h<180?[0,C,X]:h<240?[0,X,C]:h<300?[X,0,C]:[C,0,X];
 let o=P.map(v=>(v+m)*255);if(B){const t=rgbOf(B.sky[1]),k=.14*ap.tk;o=o.map((v,i)=>v+(t[i]-v)*k)}return o}
const STT={ana:'#ff8a5a',branca:'#dfe8ff'};
function astroPaint(V,R){const t=V.at,ap=V.ap,B=V.B,M=V.ring?ap.ro+.12:t==='hole'?ap.do+.15:t==='star'?1.45*ap.co:1.3,D=Math.ceil(R*2*M),c=document.createElement('canvas');c.width=c.height=D;const x=c.getContext('2d'),cx=D/2,cy=D/2,nz=mkNoise(V.seed+'|astro');
 if(t==='star'){const base=STT[ap.st]?jit(STT[ap.st],{...ap,hue:ap.hue*.3,sat:1,val:1},null):jit(B.star,{...ap,hue:ap.hue*.4,sat:1,val:1},null),sc=base.map(v=>v|0).join(','),k=ap.st==='ana'?.75:ap.st==='branca'?.85:1,rc=R*.34*k,G=R*1.3*ap.co;
  let g=x.createRadialGradient(cx,cy,0,cx,cy,G);g.addColorStop(0,`rgba(${sc},.32)`);g.addColorStop(.25,`rgba(${sc},.12)`);g.addColorStop(1,`rgba(${sc},0)`);x.fillStyle=g;x.fillRect(0,0,D,D);
  x.globalCompositeOperation='lighter';const rn=GEN.mkRng(V.seed+'|raio');for(let i=0;i<10;i++){const a=rn.f(0,6.283),L=G*rn.f(.55,1);g=x.createLinearGradient(cx,cy,cx+Math.cos(a)*L,cy+Math.sin(a)*L);g.addColorStop(0,`rgba(${sc},.35)`);g.addColorStop(1,`rgba(${sc},0)`);x.strokeStyle=g;x.lineWidth=rn.f(.8,1.8);x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);x.stroke()}
  const core=(px,py,r,cs)=>{const g2=x.createRadialGradient(px,py,0,px,py,r);g2.addColorStop(0,'rgba(255,255,250,.62)');g2.addColorStop(.55,`rgba(${cs},.42)`);g2.addColorStop(1,`rgba(${cs},0)`);x.fillStyle=g2;x.beginPath();x.arc(px,py,r,0,7);x.fill()};
  if(ap.st==='binaria'){const o=R*.3,c2=jit('#ff9a6a',{...ap,sat:1,val:1},null).map(v=>v|0).join(',');core(cx+Math.cos(ap.ba)*o,cy+Math.sin(ap.ba)*o,rc*.85,sc);core(cx-Math.cos(ap.ba)*o*1.2,cy-Math.sin(ap.ba)*o*1.2,rc*.55,c2)}else core(cx,cy,rc,sc);return c}
 const im=x.createImageData(D,D),Dt=im.data,L3=[V.lx*.8,V.ly*.8,ap.lz],ll=Math.hypot(...L3)||1;L3[0]/=ll;L3[1]/=ll;L3[2]/=ll;const cs=Math.cos(V.rt),sn=Math.sin(V.rt),rim=rgbOf(B.rim);
 if(t==='hole'){const H=(B.hd||['#fff2d0','#ffb000','#ff2bd6']).map(h=>jit(h,{...ap,hue:ap.hue*.5,sat:1,val:1},null)),di=ap.di,dO=ap.do,df=ap.df;
  for(let py=0;py<D;py++)for(let px=0;px<D;px++){const dx=(px+.5-cx)/R,dy=(py+.5-cy)/R,r=Math.hypot(dx,dy),rx=dx*cs+dy*sn,ry=-dx*sn+dy*cs,rr=Math.hypot(rx,ry/df),o=(py*D+px)*4;let cr=0,cg=0,cb=0,a=0;
   const disk=rr>di&&rr<dO,front=ry>0,heat=(h,al)=>{const k=cl01(h),A=k>.5?H[0]:H[1],Bc=k>.5?H[1]:H[2],f=k>.5?(k-.5)*2:k*2;cr+=(Bc[0]+(A[0]-Bc[0])*f)*al;cg+=(Bc[1]+(A[1]-Bc[1])*f)*al;cb+=(Bc[2]+(A[2]-Bc[2])*f)*al;a+=al};
   if(r>.4&&r<.78&&!(disk&&front)){const h=1-(r-.47)/.31,st=.55+.45*nz.vn(Math.atan2(dy,dx)*4,r*12);heat(h,cl01(h*1.3)*.75*st*(ry<0?1:.45))}
   if(r<=.42&&!(disk&&front)){cr=0;cg=0;cb=0;a=1}
   if(disk&&(front||r>.42)){const h=1-(rr-di)/(dO-di),st=.45+.55*nz.vn(Math.atan2(ry/df,rx)*3,rr*9),dop=1+.55*rx;heat(h,cl01(h*1.4)*st*Math.min(1.4,dop)*.85)}
   const pr=Math.exp(-(((r-.455)/.02)**2));if(pr>.01){cr+=255*pr;cg+=245*pr;cb+=230*pr;a+=pr}
   a=Math.min(1,a);Dt[o]=Math.min(255,cr);Dt[o+1]=Math.min(255,cg);Dt[o+2]=Math.min(255,cb);Dt[o+3]=a*255}
  x.putImageData(im,0,0);return c}
 const pal=(APAL[t]||APAL.moon).map(h=>jit(h,ap,B)),gas=t==='gas'||t==='gasg',dkp=pal.map(p=>p.map(v=>v*.62));
 const gcol=v=>{const n=pal.length,f=((v%1)+1)%1*n,i=Math.floor(f),k=f-i,A=pal[i%n],Bc=pal[(i+1)%n],s=k*k*(3-2*k);return[A[0]+(Bc[0]-A[0])*s,A[1]+(Bc[1]-A[1])*s,A[2]+(Bc[2]-A[2])*s]};
 const ri=ap.ri,ro=ap.ro,rf=ap.rf,inGap=q=>ap.rg.some(([p,w])=>Math.abs(q-p)<w);
 for(let py=0;py<D;py++)for(let px=0;px<D;px++){const dx=(px+.5-cx)/R,dy=(py+.5-cy)/R,r2=dx*dx+dy*dy,rx=dx*cs+dy*sn,ry=-dx*sn+dy*cs,o=(py*D+px)*4;let col=null,a=0;
  const rr=V.ring?Math.hypot(rx,ry/rf):0,inR=V.ring&&rr>ri&&rr<ro,front=ry>0;
  const ringC=()=>{const q=(rr-ri)/(ro-ri),b=nz.vn(rr*16,.5),g2=inGap(q)?.06:b<.3?.2:1,c2=gcol(rr*1.7+.3),d=dx*L3[0]+dy*L3[1],sh=d<0&&Math.abs(dx*L3[1]-dy*L3[0])<1?.35:1;return[c2.map(v=>v*.8*sh),(.25+.5*b)*g2*ap.ra*sst(0,.06,q)*(1-sst(.92,1,q))]};
  if(r2<=1){const nzp=Math.sqrt(1-r2),dif=Math.max(0,dx*L3[0]+dy*L3[1]+nzp*L3[2]),u=rx/Math.sqrt(Math.max(.02,1-ry*ry));let b;
   if(gas){const tb=(nz.fbm(u*1.6+3,ry*7,4)-.5)*1.5;b=gcol(ry*ap.bf*.65+tb*.4*ap.bt+nz.vn(ry*4,2)*.4);
    for(const sp of ap.sp){const sd=Math.hypot((u-sp[0])/1.8,ry-sp[1])/sp[2];if(sd<1){const k=(1-sd)*.6;b=b.map((v,i)=>v*(1-k)+pal[2][i]*k)}}
    if(ap.pol&&Math.abs(ry)>.7){const k=sst(.7,.9,Math.abs(ry))*(.5+.5*nz.fbm(u*5+9,ry*5,3));b=b.map((v,i)=>v*(1-k*.6)+pal[3][i]*k*.6*(.6+.4*Math.sin(u*9+ry*20)))}}
   else{const f=nz.fbm(u*2.4+5,ry*2.4,5),mix=cl01((f-.35)*2.2);b=[0,1,2].map(i=>pal[1][i]+(pal[0][i]-pal[1][i])*mix);
    if(ap.mar){const m=sst(.52,.6,nz.fbm(u*1.1+11,ry*1.1+4,3));if(m>0)b=b.map((v,i)=>v*(1-m*.7)+dkp[1][i]*m*.7)}
    for(const q of ap.cr){const d=Math.hypot(u-q[0],ry-q[1])/q[2];if(d<1.15){const k=d<1?.72+.1*d:1.15+(1.15-d)*.5;b=b.map(v=>v*k)}}
    if(ap.fis){const f2=Math.abs(nz.fbm(u*3+20,ry*3,4)-.5);if(f2<.02)b=b.map(v=>v*(.5+12*f2))}
    if(ap.cap&&Math.abs(ry)>ap.ct){const k=sst(ap.ct,ap.ct+.08,Math.abs(ry))*.65;b=b.map(v=>v+(238-v)*k)}}
   const sh=.08+.92*dif,ld=.6+.4*Math.sqrt(nzp);col=b.map(v=>v*sh*ld*.74);const at=Math.pow(1-nzp,3)*Math.max(0,dif+.25)*(gas||t==='icerock'?.9:.35);col=col.map((v,i)=>v+rim[i]*at);a=1;
   if(inR&&front){const[rc,ra]=ringC();col=col.map((v,i)=>v*(1-ra)+rc[i]*ra)}}
  else{const r=Math.sqrt(r2),hal=(gas||t==='icerock')?Math.max(0,1-(r-1)/.12)*.5*Math.max(0,dx*L3[0]+dy*L3[1]+.4):0;if(hal>0){col=rim.slice();a=hal}
   if(inR){const[rc,ra]=ringC();if(a){col=col.map((v,i)=>v*(1-ra)+rc[i]*ra);a=Math.max(a,ra)}else{col=rc;a=ra}}}
  if(col){Dt[o]=Math.min(255,col[0]);Dt[o+1]=Math.min(255,col[1]);Dt[o+2]=Math.min(255,col[2]);Dt[o+3]=a*255}}
 x.putImageData(im,0,0);return c}
/* conjunto: astro principal + luas atrás e na frente, em órbita achatada */
function astroSet(V,R,q,cache){const key=R+'@'+q;if(cache&&cache._as&&cache._as.key===key)return cache._as.L;
 const L=[{c:astroPaint(V,Math.round(R*q)),dx:0,dy:0,z:0}];
 V.ap.mo.forEach((m,i)=>{const Rm=Math.max(2.5,R*m.s),mv={...V,at:m.t,seed:V.seed+'|lua'+i,ring:false,ap:{...m.ap,lz:V.ap.lz}};L.push({c:astroPaint(mv,Math.max(2,Math.round(Rm*q))),dx:Math.cos(m.a)*m.d*R,dy:Math.sin(m.a)*m.d*R*.55,z:m.front?1:-1})});
 L.sort((a,b)=>a.z-b.z);if(cache)cache._as={key,L};return L}
function drawAstroSet(x,L,cx,cy,q){for(const it of L){const ds=it.c.width/q;x.drawImage(it.c,cx+it.dx-ds/2,cy+it.dy-ds/2,ds,ds)}}

/* estruturas distantes: fragmento de anel, estação abandonada, cascos GEN */
