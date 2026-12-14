function mkNoise(seed){const r=GEN.mkRng(seed+'|nz'),p=new Uint8Array(512),g=new Float32Array(256);for(let i=0;i<256;i++){p[i]=i;g[i]=r()}for(let i=255;i>0;i--){const j=r.i(0,i),t=p[i];p[i]=p[j];p[j]=t}for(let i=0;i<256;i++)p[i+256]=p[i];
 const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,X=xi&255,Y=yi&255,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),a=g[p[p[X]+Y]],b=g[p[p[X+1]+Y]],c=g[p[p[X]+Y+1]],d=g[p[p[X+1]+Y+1]];return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
 const fbm=(x,y,o)=>{let s=0,a=.5,f=1,n=0;for(let i=0;i<o;i++){s+=vn(x*f+i*17.3,y*f-i*9.1)*a;n+=a;a*=.5;f*=2.03}return s/n};return{vn,fbm}}
const cl01=v=>v<0?0:v>1?1:v,sst=(a,b,v)=>{const t=cl01((v-a)/(b-a));return t*t*(3-2*t)};

/* céu: FBM com distorção de domínio, brilho limitado para não competir com o jogo */
function skyPaint(w,h,V){const B=V.B,nz=mkNoise(V.seed+'|ceu'),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),D=im.data;
 const C0=rgbOf(B.sky[0]),C1=rgbOf(B.sky[1]),C2=rgbOf(B.sky[2]),bg=B.bg,k=B.cap,th=B.th,wk=V.wk*1.8,cs=Math.cos(V.sa),sn=Math.sin(V.sa);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const u0=i/h*B.sc,v0=j/h*B.sc,u=(u0*cs-v0*sn)/B.an,v=u0*sn+v0*cs;
  const qx=nz.fbm(u+1.7,v+9.2,4),qy=nz.fbm(u+8.3,v+2.8,4),n=nz.fbm(u+wk*qx,v+wk*qy,5);
  let d=sst(th,th+.32,n)*(.35+.65*sst(.3,.62,nz.fbm(u*2.3+5,v*2.3+1,3)));const gl=.18*nz.fbm(u*.35+3,v*.35+7,2),t=cl01((qx-.3)*2.2),hl=cl01((n-.62)*4);
  const o=(j*w+i)*4;for(let ch=0;ch<3;ch++){const cc=C0[ch]+(C1[ch]-C0[ch])*t,cf=cc+(C2[ch]-cc)*hl;D[o+ch]=Math.min(255,bg[ch]+cf*k*(d+gl))}D[o+3]=255}
 x.putImageData(im,0,0);return c}

/* parâmetros do astro por setor: paleta, superfície, anéis, tipo de estrela, disco, fase e luas */
