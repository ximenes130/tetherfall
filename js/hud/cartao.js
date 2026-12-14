// Cartão do HUD e arcos de casco e combustível em volta da nave.
// Expõe: HUDI, HUDP, hudIc, icD, sz, hudCard, lowArcs
const HUDI={},HUDP={casco:'<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/>',comb:'<path d="M12 3c3 5 6 8 6 12a6 6 0 0 1-12 0c0-4 3-7 6-12z"/>',cota:'<circle cx="12" cy="12" r="8.5"/><path d="M14.5 9h-3.2a1.8 1.8 0 0 0 0 3.6h1.4a1.8 1.8 0 0 1 0 3.6H9.5M12 7v1.8M12 16.2V18"/>',carga:'<path d="M12 2v9"/><path d="M12 11a4.5 4.5 0 1 1-4.5 4.5"/><path d="M8.5 2h7"/>',nano:'<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',sorte:'<path d="M12 12C9 7 4 9 6 13c2 3 6-1 6-1zm0 0c5-3 3-8-1-6-3 2 1 6 1 6zm0 0c3 5 8 3 6-1-2-3-6 1-6 1zm0 0c-5 3-3 8 1 6 3-2-1-6-1-6z"/>'};
function hudIc(k,col){const key=k+col;let im=HUDI[key];if(!im){im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgIc({ic:HUDP[k]},col));HUDI[key]=im}return im}
const icD=(k,col,x,y,sz=14)=>{const im=hudIc(k,col);if(im.complete&&im.naturalWidth)ctx.drawImage(im,x,y,sz,sz)};
function hudCard(x0,y0,s,P){const HW=180,t=G.t,dt=Math.min(.05,Math.max(0,t-(G.hudT??t)));G.hudT=t;
 const ids=[];for(const id of G.mods)if(!ids.includes(id))ids.push(id);const nIc=ids.length+G.evos.length,per=Math.floor((HW-12)/21)+1,icR=Math.ceil(nIc/per);
 const cm=cargoM();let est=0,unk=false,esu=0;for(const h of G.hooked){if(h.rev)est+=value(h);else unk=true;if(h.mat==='wreck')esu+=wSuc(h)}const carry=G.hooked.length>0;
 const evo=evoReady()&&S.f.box,lk=S.f.hudLuck&&SORTE()>0,hs=S.f.hudShip,hc=S.f.hudCargo,h=(hs?12:0)+22+16+16+(hc?18:0)+(carry&&hc?14:0)+(P.magnet?16:0)+(icR?icR*21+2:0)+(evo||lk?16:0)+(G.mkt?16:0)+(G.cl&&(G.cl.cl.length||G.cl.fav.length)?18:0)+4;
 ctx.fillStyle='#0a0812b3';ctx.fillRect(x0-6,y0-4,HW+12,h);ctx.fillStyle='#22e6ff';ctx.fillRect(x0-6,y0-4,2,h);
 ctx.textAlign='left';if(hs){ctx.font='700 11px "Pixelify Sans","Chakra Petch",sans-serif';ctx.fillStyle='#a199bd';ctx.fillText(`${SHIPS[G.shipId].n.toUpperCase()} · NV ${G.shipLv}`,x0,y0+8)}
 let y=y0+(hs?13:1);const BX=x0+19,BW=HW-19-40;
 {const q=G.quota,met=!clOn('cega')&&G.credits>=q,qc=met?'#22e6ff':'#ffd166';icD('cota',qc,x0,y,14);ctx.font='700 14px "Chakra Petch",sans-serif';ctx.fillStyle=met?'#22e6ff':'#f1ecff';const a=clOn('cega')?'???':fmt(G.credits);ctx.fillText(a,BX,y+12);const w1=ctx.measureText(a).width;ctx.font='600 11px "Chakra Petch",sans-serif';ctx.fillStyle='#a199bd';ctx.fillText(` / ${fmt(q)} cr${met?' ✓':''}`,BX+w1,y+12);
  ctx.fillStyle='#ffffff1a';ctx.fillRect(BX,y+16,HW-19,3);ctx.fillStyle=qc;ctx.fillRect(BX,y+16,(HW-19)*(clOn('cega')?0:Math.min(1,G.credits/q)),3)}
 y+=24;
 {const hm=P.hullMax,hv=Math.max(0,s.hull),low=hv/hm<.3,col=low?'#ff5a4f':'#22e6ff';if(G.hudGh==null||hv>G.hudGh)G.hudGh=hv;if(hv<(G.hudLH??hv))G.hudHt=t;G.hudLH=hv;if(t-(G.hudHt||0)>.45)G.hudGh=Math.max(hv,G.hudGh-hm*.9*dt);
  icD('casco',col,x0,y-1,14);const n=Math.min(20,Math.max(5,Math.round(hm/10))),gp=2,sw=(BW-gp*(n-1))/n,pe=hm/n;
  for(let i=0;i<n;i++){const sx=BX+i*(sw+gp),f=Math.max(0,Math.min(1,(hv-i*pe)/pe)),fg=Math.max(0,Math.min(1,(G.hudGh-i*pe)/pe));ctx.fillStyle='#ffffff16';ctx.fillRect(sx,y+2,sw,8);if(fg>f){ctx.fillStyle='#ff5a4fcc';ctx.fillRect(sx,y+2,sw*fg,8)}if(f>0){ctx.fillStyle=col;ctx.fillRect(sx,y+2,sw*f,8)}}
  if(G.shield>0){ctx.fillStyle='#e6fdff';ctx.fillRect(BX,y-1,BW*Math.min(1,G.shield/Math.max(1,G.shieldMax)),2)}
  ctx.font='700 11px "Chakra Petch",sans-serif';ctx.textAlign='right';ctx.fillStyle=low?'#ff8a80':'#f1ecff';ctx.fillText(`${Math.ceil(hv)}${G.shield>0?'+'+Math.ceil(G.shield):''}`,x0+HW,y+10);ctx.textAlign='left'}
 y+=16;
 {const fm=P.fuelMax,fv=Math.max(0,s.fuel),fr=fv/fm,low=fr<.25&&!G.inDock,crit=fr<.1,refl=G.refuelT>0,col=fv<=0||(crit&&!G.inDock)?'#ff5a4f':'#ffb000',bl=low?.45+.55*Math.abs(Math.sin(t*(crit?9:5))):1;
  ctx.globalAlpha=bl;icD('comb',col,x0,y-1,14);ctx.fillStyle='#ffffff16';ctx.globalAlpha=1;ctx.fillRect(BX,y+3,BW,6);ctx.globalAlpha=bl;ctx.fillStyle=col;ctx.fillRect(BX,y+3,BW*fr,6);ctx.globalAlpha=1;
  if(refl){ctx.fillStyle=`rgba(255,240,180,${.35+.35*Math.sin(t*10)})`;ctx.fillRect(BX,y+3,BW*fr,6)}ctx.fillStyle='#0a0812';for(const k of[.25,.5,.75])ctx.fillRect(BX+BW*k-.5,y+3,1,6);
  const tag=refl?'REABAST.':fv<=0?'VAZIO':low?(crit?'CRÍTICO':'BAIXO'):null;ctx.font=`700 ${tag?10:11}px "Chakra Petch",sans-serif`;ctx.textAlign='right';ctx.fillStyle=refl?'#ffe08a':tag?'#ff8a80':'#f1ecff';ctx.fillText(tag||`${Math.round(fr*100)}%`,x0+HW,y+10);ctx.textAlign='left'}
 y+=16;
 if(hc){const heavy=cm>.6*P.cap;icD('carga',heavy?'#ffb000':'#a199bd',x0,y,14);let px=BX;for(let i=0;i<P.slots;i++){ctx.fillStyle=i<G.hooked.length?'#f1ecff':'#ffffff2a';ctx.beginPath();ctx.arc(px+3.5,y+7,3.5,0,7);ctx.fill();px+=10}
  ctx.font='600 11px "Chakra Petch",sans-serif';ctx.textAlign='right';ctx.fillStyle=heavy?'#ffb000':'#a199bd';ctx.fillText(`${cm|0}/${P.cap} t`,x0+HW,y+11);ctx.textAlign='left';
  ctx.fillStyle='#ffffff14';ctx.fillRect(px+4,y+6,Math.max(0,x0+HW-48-px),2);ctx.fillStyle=heavy?'#ffb000':'#a199bd';ctx.fillRect(px+4,y+6,Math.max(0,x0+HW-48-px)*Math.min(1,cm/P.cap),2);y+=18}
 if(carry&&hc){ctx.font='700 12px "Chakra Petch",sans-serif';ctx.fillStyle='#ffd166';ctx.fillText(`≈ ${fmt(est)} cr${unk?' + ?':''}`,BX,y+8);if(esu){const w=ctx.measureText(`≈ ${fmt(est)} cr${unk?' + ?':''}`).width;ctx.fillStyle='#a199bd';ctx.font='600 11px "Chakra Petch",sans-serif';ctx.fillText(` + ${esu} sucata`,BX+w,y+8)}y+=14}
 if(P.magnet){const cap=nanoCap(P.magnet),full=G.binT>=cap*.95,c=full?'#ffb000':'#7fd8ff';icD('nano',c,x0,y-1,14);ctx.fillStyle='#ffffff16';ctx.fillRect(BX,y+3,BW,5);ctx.fillStyle=c;ctx.fillRect(BX,y+3,BW*Math.min(1,G.binT/cap),5);ctx.font='600 11px "Chakra Petch",sans-serif';ctx.textAlign='right';ctx.fillStyle=c;ctx.fillText(full?'CHEIO':`≈${fmt(G.bin)}`,x0+HW,y+10);ctx.textAlign='left';y+=16}
 if(nIc){let ix=x0-2,iy=y+1;const nx=()=>{ix+=21;if(ix+18>x0+HW+4){ix=x0-2;iy+=21}};
  for(const id of ids){ctx.fillStyle='#22e6ff12';ctx.fillRect(ix,iy,18,18);ctx.strokeStyle='#22e6ff44';ctx.lineWidth=1;ctx.strokeRect(ix+.5,iy+.5,17,17);const im=ICIMG[id];if(im&&im.complete&&im.naturalWidth)ctx.drawImage(im,ix+2,iy+2,14,14);const lv=lvl(id);if(lv>1){ctx.fillStyle='#ffb000';ctx.fillRect(ix+11,iy+11,9,9);ctx.fillStyle='#0a0812';ctx.font='700 9px "Chakra Petch",sans-serif';ctx.textAlign='center';ctx.fillText(lv,ix+15.5,iy+18.5);ctx.textAlign='left'}nx()}
  for(const id of G.evos){ctx.fillStyle='#ffd16618';ctx.fillRect(ix,iy,18,18);ctx.strokeStyle='#ffd166';ctx.lineWidth=1;ctx.strokeRect(ix+.5,iy+.5,17,17);const im=ICIMG.star;if(im&&im.complete&&im.naturalWidth)ctx.drawImage(im,ix+2,iy+2,14,14);nx()}
  y+=icR*21+2}
 if(G.mkt){ctx.font='700 10px "Chakra Petch",sans-serif';ctx.fillStyle='#a199bd';ctx.fillText('MERCADO',x0,y+10);let mx=x0+60;for(const[k,l]of[['ice','Gelo'],['iri','Ir'],['cry','Cr']]){const v=mktK(k),up=Math.cos(G.t*6.283/G.mkt[k].per+G.mkt[k].ph)>0;ctx.fillStyle=v>=1?'#7fe08a':'#ff8a80';ctx.font='700 11px "Chakra Petch",sans-serif';const tx=`${l} ${v.toFixed(2).replace('.',',')}${up?'▲':'▼'}`;ctx.fillText(tx,mx,y+10);mx+=ctx.measureText(tx).width+8}y+=16}
 if(G.cl&&(G.cl.cl.length||G.cl.fav.length)){ctx.font='700 10px "Pixelify Sans","Chakra Petch",sans-serif';ctx.fillStyle='#ff8a80';ctx.fillText(`RISCO ${ROM[G.cl.lv]}`,x0,y+11);let ix=x0+56;for(const k of G.cl.cl){icD('cl_'+k,'#ff8a80',ix,y,14);ix+=18}for(const k of G.cl.fav){icD('fv_'+k,'#ffd166',ix,y,14);ix+=18}y+=18}
 if(evo||lk){let lx=x0;ctx.font='700 11px "Chakra Petch",sans-serif';if(lk){icD('sorte','#7fe08a',lx,y,13);ctx.fillStyle='#7fe08a';const tx=String(Math.round(SORTE()));ctx.fillText(tx,lx+16,y+10);lx+=24+ctx.measureText(tx).width}
  if(evo){ctx.fillStyle=`rgba(255,209,102,${.6+.4*Math.sin(t*5)})`;ctx.fillText('★ Evolução pronta: abra um contêiner',lx,y+10,x0+HW-lx)}}return y0-4+h}
/* alerta junto à nave: arcos de casco e combustível só quando estão baixos */
function lowArcs(s,P){const hr=s.hull/P.hullMax,fr=s.fuel/P.fuelMax,R=C.shipR+12,t=G.t;if(hr>=.3&&(fr>=.25||G.inDock))return;ctx.lineWidth=3;ctx.lineCap='round';
 const arc=(a0,a1,f,col)=>{ctx.strokeStyle='#ffffff22';ctx.beginPath();ctx.arc(s.x,s.y,R,a0,a1);ctx.stroke();ctx.strokeStyle=col;ctx.beginPath();ctx.arc(s.x,s.y,R,a1-(a1-a0)*Math.max(0,f),a1);ctx.stroke()};
 if(hr<.3){ctx.globalAlpha=.55+.45*Math.abs(Math.sin(t*6));arc(Math.PI*.6,Math.PI*1.4,hr,'#ff5a4f')}
 if(fr<.25&&!G.inDock){ctx.globalAlpha=.55+.45*Math.abs(Math.sin(t*5));arc(-Math.PI*.4,Math.PI*.4,fr,'#ffb000')}
 ctx.globalAlpha=1;ctx.lineCap='butt'}
/* notificações por tipo: faixa sob o cronômetro, feed lateral, rótulo no objeto, botão que treme */
