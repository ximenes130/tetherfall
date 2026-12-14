// Doca 7 em 3D, renderizada uma vez por setor, e prévia 3D da árvore.
// Expõe: STX0, STZ0, STW, STH, STPX, stationBuild, drawHangarSt, BP3, bp3Draw
const STX0=-430,STZ0=-390,STW=720,STH=780,STPX=1.6;
function stationBuild(sec){const T=THREE,ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});ren.setPixelRatio(1);ren.setSize(STW*STPX,STH*STPX,false);ren.setClearColor(0,0);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene(),own=[],r=GEN.mkRng(sec.seed+'|hangar');sc.add(new T.HemisphereLight(0xd8ccff,0x1a0a24,.42));
 const L=new T.DirectionalLight(SL.k==='0'?0xfff0f4:SL.c,1.05);L.position.set(SL.x*700,380,SL.y*575);L.castShadow=true;L.shadow.mapSize.set(2048,2048);Object.assign(L.shadow.camera,{left:-620,right:620,top:620,bottom:-620,near:10,far:1800});L.shadow.bias=-.0012;sc.add(L,L.target);
 const rim=new T.DirectionalLight(0xff4fd8,.25);rim.position.set(300,200,300);sc.add(rim);
 const MC={},mat=c=>MC[c]||(MC[c]=(own.push(new T.MeshPhongMaterial({color:c,flatShading:true,shininess:14})),own[own.length-1])),EC={},em=c=>EC[c]||(EC[c]=(own.push(new T.MeshBasicMaterial({color:c})),own[own.length-1]));
 const add=(geo,c,o={})=>{const m=new T.Mesh(geo,o.e?em(c):mat(c));m.castShadow=!o.e&&o.cast!==false;m.receiveShadow=true;sc.add(m);return m};
 const box=(x0,x1,y0,y1,z0,z1,c,o)=>{const m=add(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),c,o);m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return m};
 const cyl=(x,z,rr,h,y0,c,seg=8,o={})=>{const m=add(new T.CylinderGeometry(o.r2??rr,rr,h,seg),c,o);m.position.set(x,y0+h/2,z);if(o.rot)m.rotation.y=o.rot;return m};
 const quad=(P,c,o)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array([...P[0],...P[1],...P[2],...P[0],...P[2],...P[3]]),3));g.computeVertexNormals();const m=add(g,c,o);m.material.side=T.DoubleSide;return m};
 const beamXZ=(x1,z1,x2,z2,y,w,h,c)=>{const len=Math.hypot(x2-x1,z2-z1),m=add(new T.BoxGeometry(len,h,w),c);m.position.set((x1+x2)/2,y,(z1+z2)/2);m.rotation.y=-Math.atan2(z2-z1,x2-x1);return m};
 const BC=[];const beacon=(x,z)=>BC.push([x,z]);
 const PAN=[0x1a1526,0x1d1729,0x171222,0x201a2e];
 /* subestrutura da estação, a oeste */
 box(STX0,-150,-10,0,STZ0,STZ0+STH,0x120e1c,{cast:false});
 for(let x=STX0;x<-150;x+=40)for(let z=STZ0;z<STZ0+STH;z+=40)box(x+1,Math.min(-151,x+39),0,.6+r()*1.6,z+1,z+39,r.p(PAN),{cast:false});
 /* plataforma dodecagonal em volta da doca */
 cyl(0,0,170,4,-8,0x2b2542,12,{rot:.26,cast:false});cyl(0,0,160,8,-6,0x1c1530,12,{rot:.26,cast:false});
 for(let i=0;i<36;i++){const a=i/36*6.283;box(Math.cos(a)*163-2,Math.cos(a)*163+2,2,3,Math.sin(a)*163-2,Math.sin(a)*163+2,i%3?0x1a6f8a:0xff2bd6,{e:true})}
 /* pátio entre o hangar e a doca, com faixa de perigo */
 box(-178,-118,0,2,-70,70,0x2b2542);for(let z=-70;z<70;z+=10)box(-126,-118,2,2.8,z,z+5,0xffb000,{cast:false});
 { const c=document.createElement('canvas');c.width=128;c.height=8;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,128,0);g.addColorStop(0,'rgba(34,230,255,.55)');g.addColorStop(1,'rgba(34,230,255,0)');x.fillStyle=g;x.fillRect(0,0,128,8);const tx=new T.CanvasTexture(c);own.push(tx);const pm=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});own.push(pm);const p=new T.Mesh(new T.PlaneGeometry(90,130),pm);p.rotation.x=-Math.PI/2;p.position.set(-125,3.2,0);sc.add(p)}
 /* galpão: paredes, telhado em duas águas segmentado, nervuras e claraboia */
 const HX0=-410,HX1=-178,HZ=150,HY=46,RY=72;box(HX0,HX1,0,HY,-HZ,HZ,0x1f1a2e);
 const segs=10,sw=(HX1-HX0)/segs;for(let i=0;i<segs;i++){const a=HX0+i*sw,b=a+sw,cN=i%2?0x2c2642:0x332c4c,cS=i%2?0x241f36:0x2a2440;
  quad([[a,HY,-HZ],[b,HY,-HZ],[b,RY,0],[a,RY,0]],cN);quad([[a,RY,0],[b,RY,0],[b,HY,HZ],[a,HY,HZ]],cS);
  if(i)for(const s of[-1,1])beamXZ(a,0,a,s*HZ,HY+(RY-HY)/2+1.5,3,3,0x15111f)}
 box(HX0+6,HX1-6,RY,RY+1.2,-5,5,0x22e6ff,{e:true});
 for(let x=HX0+12;x<HX1;x+=26)for(const s of[-1,1])box(x-2,x+2,HY,HY+1,s*HZ-2,s*HZ+2,0xffb000,{e:true});
 /* letreiros no telhado */
 const sign=(txt,col,x0,x1,z0,z1,y)=>{const c=document.createElement('canvas'),x=c.getContext('2d'),f='700 120px "Pixelify Sans","Chakra Petch",monospace';x.font=f;const tw=Math.ceil(x.measureText(txt).width)+40;c.width=tw;c.height=160;x.font=f;x.textBaseline='middle';x.textAlign='center';x.shadowColor=col;x.shadowBlur=18;x.fillStyle=col;x.fillText(txt,tw/2,84);
  const tx=new T.CanvasTexture(c);own.push(tx);const m=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false});own.push(m);const p=new T.Mesh(new T.PlaneGeometry(x1-x0,(x1-x0)*160/tw),m);p.rotation.x=-Math.PI/2;p.position.set((x0+x1)/2,y,(z0+z1)/2);sc.add(p)};
 sign('KAIDEN ORBITAL','#ff2bd6',HX0+20,HX1-20,-100,-40,RY+2);sign('DOCA 7 · '+sec.client.toUpperCase(),'#22e6ff',HX0+30,HX1-30,40,100,RY+2);
 /* mastros, antena e radar */
 for(const[x,z]of[[-380,-60],[-210,60]]){cyl(x,z,2,34,RY-8,0x6e6963,6);beacon(x,z)}
 cyl(-300,110,22,6,HY+4,0xb8c2cc,10,{r2:6});cyl(-300,110,3,12,HY,0x4b525a,6);
 /* braços de atracação com guindaste */
 for(const s of[-1,1]){box(-178,96,0,14,s*130-10,s*130+10,0x3d3550);for(let x=-168;x<90;x+=22)box(x,x+8,14,15,s*130-2,s*130+2,0x22e6ff,{e:true});cyl(96,s*130,13,42,0,0x2d2a3c,6);box(90,102,42,44,s*130-6,s*130+6,0xff2bd6,{e:true});beacon(96,s*130)}
 beamXZ(96,-130,38,-58,52,7,5,0x8a6a2a);box(30,46,40,54,-66,-50,0x3d4248);beacon(38,-58);
 /* pátio de contêineres ao norte */
 const CC=[0x8a6a2a,0x7a3f22,0x3d4248,0x1c5f6a,0x6b4a2c,0x6e2a22,0x4b525a,0x3b2350];
 for(let z=STZ0+14;z<-176;z+=19)for(let x=HX0;x<HX1-40;x+=47){if(r()<.4)continue;const n=1+(r()*3|0),c=r.p(CC);for(let k=0;k<n;k++)box(x,x+42,k*13,k*13+12,z,z+15,k%2?GEN.shade(c,.85):c);for(const dx of[10,21,32])box(x+dx-1,x+dx+1,n*13-1,n*13+.4,z+1,z+14,GEN.shade(c,.6),{cast:false})}
 /* tanques de combustível ao sul */
 for(let z=200;z<STZ0+STH-30;z+=62)for(let x=HX0+28;x<HX1;x+=62){if(r()<.3)continue;cyl(x,z,24,30,0,0x6e737e,8);cyl(x,z,14,3,30,0x4b525a,8);box(x-3,x+3,33,34,z-3,z+3,0xffb000,{e:true});box(x+20,x+44,6,10,z-2,z+2,0x3d4248)}
 box(-178,-150,4,8,180,360,0x4b525a);
 /* plataformas satélite com naves estacionadas */
 const parked=[];for(const s of[-1,1]){const px=70,pz=s*270;beamXZ(40,s*150,px,pz-s*44,1,26,4,0x2b2542);cyl(px,pz,48,5,-2,0x1c1530,6,{cast:false});for(let i=0;i<6;i++){const a=i/6*6.283;box(px+Math.cos(a)*44-2,px+Math.cos(a)*44+2,3,4,pz+Math.sin(a)*44-2,pz+Math.sin(a)*44+2,0x22e6ff,{e:true})}
  const fk=r.p(['corp','coalizao','cinturao','rebeldes','cacadores']),tp=r.p(['cacador','batedor','interceptador','cargueiro']),V=genV({tipo:tp,nivel:r.i(2,6),faccao:fk,asa:'auto',pers:60,det:40,des:30,seed:sec.seed+'|pk'+s});
  const g=r3Mesh(V),k=64/Math.max(V.sx,V.sz);g.scale.setScalar(k);g.position.set(px,V.sy/2*k+4,pz);g.rotation.y=r.f(0,6.28);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});sc.add(g);parked.push(g)}
 const cam=new T.OrthographicCamera(STX0,STX0+STW,-STZ0,-(STZ0+STH),1,3000);cam.position.set(0,1500,0);cam.up.set(0,0,-1);cam.lookAt(0,0,0);
 ren.render(sc,cam);const out=document.createElement('canvas');out.width=ren.domElement.width;out.height=ren.domElement.height;out.getContext('2d').drawImage(ren.domElement,0,0);
 sc.traverse(o=>{if(o.isMesh)o.geometry.dispose()});for(const m of own)m.dispose();ren.dispose();try{ren.forceContextLoss()}catch(e){}
 return{cv:out,bc:BC}}
function drawHangarSt(d){if(!R3.ok||!G.sec)return;const sec=G.sec;if(!sec._hg||sec._hg.k!==SL.k){try{sec._hg=stationBuild(sec)}catch(e){sec._hg={fail:1}}sec._hg.k=SL.k}const H=sec._hg;if(!H.cv)return;
 ctx.drawImage(H.cv,d.x+STX0,d.y+STZ0,STW,STH);const on=Math.sin(G.t*4)>0;
 for(const[i,b]of H.bc.entries()){const lit=(i%2?on:!on);ctx.fillStyle=lit?'#ff3355':'#ff335533';ctx.shadowColor='#ff3355';ctx.shadowBlur=lit?12:0;ctx.beginPath();ctx.arc(d.x+b[0],d.y+b[1],lit?3.2:2,0,7);ctx.fill()}ctx.shadowBlur=0}
/* prévia 3D na árvore de módulos: holograma de cima, com arestas em ciano */
let BP3=null;
function bp3Draw(c,w,h,dp,cx,cy,sc){const T=THREE;if(!BP3){const ren=new T.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(1);ren.setClearColor(0,0);const s3=new T.Scene();s3.add(new T.HemisphereLight(0xe6dcff,0x30123a,.85));const dl=new T.DirectionalLight(0xffffff,1);dl.position.set(-.5,1,-.6);s3.add(dl);
  BP3={ren,sc:s3,cam:new T.OrthographicCamera(-1,1,1,-1,1,3000),key:'',lm:new T.LineBasicMaterial({color:0x22e6ff,transparent:true,opacity:.5})};BP3.cam.up.set(0,0,-1)}
 const B=BP3,pw=Math.round(w*dp),ph=Math.round(h*dp),sp=shipSpec(TC.id,TC.lv),key=specKey(sp);
 if(B.pw!==pw||B.ph!==ph){B.pw=pw;B.ph=ph;B.ren.setSize(pw,ph,false);Object.assign(B.cam,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});B.cam.position.set(w/2,1500,h/2);B.cam.lookAt(w/2,0,h/2);B.cam.updateProjectionMatrix()}
 if(B.key!==key){B.key=key;if(B.g){B.sc.remove(B.g);B.g.traverse(o=>{if(o.geometry)o.geometry.dispose()})}const V=genV(sp),g=new T.Group(),body=r3Mesh(V);g.add(body);for(const m of body.children.slice())body.add(new T.LineSegments(new T.EdgesGeometry(m.geometry,28),B.lm));B.V=V;B.g=g;B.sc.add(g)}
 const V=B.V,k=Math.min(36*sc/V.sz,30*sc/V.sx),t=performance.now()/1000;B.g.scale.setScalar(k);B.g.position.set(cx,0,cy);B.g.rotation.set(0,Math.PI,RM?0:Math.sin(t*.7)*.22,'YXZ');
 B.ren.render(B.sc,B.cam);c.drawImage(B.ren.domElement,0,0,w,h);
 if(!RM){const yy=(t*.35%1)*h;const g=c.createLinearGradient(0,yy-24,0,yy);g.addColorStop(0,'rgba(34,230,255,0)');g.addColorStop(1,'rgba(34,230,255,.16)');c.fillStyle=g;c.fillRect(0,yy-24,w,24)}}
/* fogo de meteoro em facetas, mesma luz dos asteroides */
