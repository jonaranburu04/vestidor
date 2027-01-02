// Recorte de prendas en el propio móvil, en un hilo aparte (worker) para no parar la app. Nada se envía a internet.
// Encuentra la prenda sola: prueba varios puntos de la foto y se queda con la forma en la que más coinciden.
import * as ort from './prueba/lib/ort.wasm.min.mjs';
let CV,enc,dec,S=null;
let fase='';
const base=new URL('./prueba/lib/',import.meta.url).href;
ort.env.wasm.wasmPaths=base;
const get=async(f,tick)=>{const r=await fetch(base+f);if(!r.ok)throw Error('No se pudo descargar '+f);if(!r.body){const b=await r.arrayBuffer();tick(b.byteLength);return new Uint8Array(b)}
 const rd=r.body.getReader(),c=[];let n=0;for(;;){const {done,value}=await rd.read();if(done)break;c.push(value);n+=value.length;tick(value.length)}const o=new Uint8Array(n);let p=0;for(const x of c){o.set(x,p);p+=x.length}return o};
const insiste=async(f,tick)=>{for(let i=0;;i++){let n=0;try{return await get(f,k=>{n+=k;tick(k)})}catch(e){tick(-n);if(i>1)throw e;await new Promise(r=>setTimeout(r,1500))}}};
async function init(onp,hilos){ort.env.wasm.numThreads=hilos;const tot=44616178;let n=0;const tick=k=>{n+=k;onp(Math.min(1,n/tot))};
 fase='descargar';const [e,d]=await Promise.all(['enc.onnx','dec.onnx'].map(f=>insiste(f,tick)));
 fase='abrir el recorte';enc=await ort.InferenceSession.create(e);dec=await ort.InferenceSession.create(d);
 // OpenCV solo mejora el resultado: si no carga, se recorta igual
 fase='abrir la mejora';try{const f=await fetch(base+'opencv.js');if(!f.ok)throw Error('opencv');(0,eval)(await f.text());CV=await self.cv;if(!CV.Mat)await new Promise((r,ko)=>{CV.onRuntimeInitialized=r;setTimeout(()=>ko(Error('opencv no arranca')),20000)})}catch(x){console.warn('Sin mejora de la foto:',x);CV=null}}
// libera toda la memoria de OpenCV creada dentro de fn
function tidy(fn){const M=CV.Mat,made=[];const P=function(...a){const m=new M(...a);made.push(m);return m};Object.setPrototypeOf(P,M);P.prototype=M.prototype;CV.Mat=P;try{return fn()}finally{CV.Mat=M;for(const m of made)try{m.isDeleted()||m.delete()}catch{}}}
const mk=(w,h)=>{return new OffscreenCanvas(w,h)};const lee=c=>CV.matFromImageData(c.getContext('2d').getImageData(0,0,c.width,c.height));
function keep(bin,x,y){ // componente bajo el toque (o la mayor), con huecos pequeños rellenos
 const lab=new CV.Mat(),st=new CV.Mat(),ce=new CV.Mat();CV.connectedComponentsWithStats(bin,lab,st,ce);
 let id=lab.intAt(y|0,x|0);if(!id){let b=0;for(let i=1;i<st.rows;i++)if(st.intAt(i,4)>b){b=st.intAt(i,4);id=i}}
 const o=new CV.Mat();bin.copyTo(o);{const q=o.data,l=lab.data32S;for(let i=0;i<q.length;i++)q[i]=l[i]===id?255:0}
 const inv=new CV.Mat();CV.bitwise_not(o,inv);CV.connectedComponentsWithStats(inv,lab,st,ce);const tot=o.rows*o.cols;
 {const q=o.data,z=lab.data32S,t=st.data32S,w=st.cols;for(let i=0;i<q.length;i++){const l=z[i];if(l&&t[l*w+4]<tot*.004)q[i]=255}}
 [lab,st,ce,inv].forEach(m=>m.delete());return o}
const K=r=>CV.getStructuringElement(CV.MORPH_ELLIPSE,new CV.Size(2*r+1,2*r+1));

const T=(v,s)=>new ort.Tensor('float32',Float32Array.from(v),s);
async function mira(cnv,fina){if(S)S.fina=fina;if(S&&S.cnv===cnv&&S.emb){S.add=[];S.sub=[];return}
 fase='analizar la foto';const W=cnv.width,H=cnv.height,t=performance.now();S={cnv,fina,add:[],sub:[],ms:{}};
 const s=S.s=1024/Math.max(W,H),c=mk(1024,1024),g=c.getContext('2d');g.imageSmoothingQuality='high';const w=Math.round(W*s),h=Math.round(H*s);g.drawImage(cnv,0,0,w,h);
 const px=g.getImageData(0,0,1024,1024).data,inp=new Float32Array(3*1048576),me=[123.675,116.28,103.53],sd=[58.395,57.12,57.375];
 for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++)for(let j=0;j<3;j++)inp[j*1048576+Y*1024+X]=(px[(Y*1024+X)*4+j]-me[j])/sd[j];
 S.emb=(await enc.run({x:new ort.Tensor('float32',inp,[1,3,1024,1024])})).image_embeddings;S.ms.analizar=performance.now()-t|0}
// Formas posibles bajo un punto, en pequeño
async function formas(x,y){const {cnv,s,emb}=S,k=256/Math.max(cnv.width,cnv.height),w=Math.round(cnv.width*k),h=Math.round(cnv.height*k),N=w*h;
 const o=await dec.run({image_embeddings:emb,point_coords:T([x*s,y*s,0,0],[1,2,2]),point_labels:T([1,-1],[1,2]),mask_input:new ort.Tensor('float32',new Float32Array(65536),[1,1,256,256]),has_mask_input:T([0],[1]),orig_im_size:T([h,w],[2])}),r=[];
 for(let q=0;q<o.masks.dims[1];q++){const d=o.masks.data.subarray(q*N,(q+1)*N),m=new Uint8Array(N);let a=0,b=0;for(let i=0;i<N;i++)if(d[i]>0){m[i]=1;a++;const X=i%w,Y=i/w|0;if(X<2||Y<2||X>w-3||Y>h-3)b++}
  r.push({m,w,h,k,area:a/N,borde:b/(4*(w+h)),iou:o.iou_predictions.data[q],low:o.low_res_masks.data.slice(q*65536,(q+1)*65536)})}return r}
const igual=(a,b)=>{let i=0,u=0;for(let j=0;j<a.m.length;j++){i+=a.m[j]&b.m[j];u+=a.m[j]|b.m[j]}return u?i/u:0};
// distancia al borde de la forma (v=1) o del fondo (v=0)
function hondo({m,w,h},v,caja){const d=new Float32Array(w*h),D=1.41,[a,b,c,e]=caja||[0,0,w-1,h-1],g=(x,y)=>x<a||y<b||x>c||y>e?0:d[y*w+x];
 for(let y=b;y<=e;y++)for(let x=a;x<=c;x++)if(m[y*w+x]===v)d[y*w+x]=Math.min(g(x-1,y)+1,g(x,y-1)+1,g(x-1,y-1)+D,g(x+1,y-1)+D);
 for(let y=e;y>=b;y--)for(let x=c;x>=a;x--)if(d[y*w+x])d[y*w+x]=Math.min(d[y*w+x],g(x+1,y)+1,g(x,y+1)+1,g(x+1,y+1)+D,g(x-1,y+1)+D);return d}
function puntos(d,w,n,min){const o=[];for(let i=0;i<n;i++){let q=0;for(let j=1;j<d.length;j++)if(d[j]>d[q])q=j;const r=d[q];if(r<min)break;const X=q%w,Y=q/w|0,R=r*1.3;o.push([X,Y]);for(let j=0;j<d.length;j++)if((j%w-X)**2+((j/w|0)-Y)**2<R*R)d[j]=0}return o}
function elige(f,x,y){const {w,h,k,m}=f;let x0=w,y0=h,x1=0,y1=0;for(let i=0;i<m.length;i++)if(m[i]){const X=i%w,Y=i/w|0;if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}
 const e=([a,b])=>[a/k,b/k],pos=puntos(hondo(f,1),w,7,2).map(e),neg=puntos(hondo(f,0,[Math.max(0,x0-6),Math.max(0,y0-6),Math.min(w-1,x1+6),Math.min(h-1,y1+6)]),w,8,2).map(e);
 S.pos=x==null?pos:[[x,y],...pos];[S.x,S.y]=S.pos[0];S.neg=neg;S.box=[[x0/k,y0/k],[(x1+1)/k,(y1+1)/k]];S.low=f.low}
const vale=f=>S.fina?f.area>.002&&f.area<.45&&f.borde<.08:f.area>.03&&f.area<.8&&f.borde<.3;
// Una joya es pequeña: se mira donde la foto se separa del fondo
function brillos(cnv){const k=160/Math.max(cnv.width,cnv.height),w=cnv.width*k|0,h=cnv.height*k|0,c=mk(w,h),g=c.getContext('2d');g.drawImage(cnv,0,0,w,h);const d=g.getImageData(0,0,w,h).data,b=mk(w,h),q=b.getContext('2d');const z=mk(Math.max(2,w/20|0),Math.max(2,h/20|0));z.getContext('2d').drawImage(c,0,0,z.width,z.height);q.imageSmoothingQuality='high';q.drawImage(z,0,0,w,h);const e=q.getImageData(0,0,w,h).data,v=new Float32Array(w*h);
 for(let y=4;y<h-4;y++)for(let x=4;x<w-4;x++){const i=(y*w+x)*4;v[y*w+x]=Math.hypot(d[i]-e[i],d[i+1]-e[i+1],d[i+2]-e[i+2])*Math.sin(Math.PI*x/w)*Math.sin(Math.PI*y/h)}
 const o=[];for(let n=0;n<7;n++){let m=0;for(let i=1;i<v.length;i++)if(v[i]>v[m])m=i;if(v[m]<7)break;const X=m%w,Y=m/w|0;o.push([X/w,Y/h]);for(let i=0;i<v.length;i++)if((i%w-X)**2+((i/w|0)-Y)**2<81)v[i]=0}return o}
// Busca la prenda sin que nadie la señale
async function auto(cnv,fina){await mira(cnv,fina);fase='buscar la prenda';const t=performance.now(),L=[],W=cnv.width,H=cnv.height;
 for(const [a,b] of fina?brillos(cnv):[[.5,.5],[.35,.4],[.65,.4],[.35,.65],[.65,.65],[.5,.28],[.5,.75]]){const r=(await formas(a*W,b*H)).filter(vale);r.forEach(f=>L.push({...f,de:a+','+b}));if(!fina&&L.length){const de=new Set(L.map(f=>f.de));if(de.size>2&&L.some(f=>f.iou>.9&&f.area>.08&&new Set(L.filter(g=>igual(f,g)>.88).map(g=>g.de)).size>2))break}}
 if(!L.length)throw Error('vacio');
 for(const f of L){const v=new Map();for(const g of L){const i=igual(f,g);if(i>.8)v.set(g.de,Math.max(v.get(g.de)||0,i))}f.nota=[...v.values()].reduce((a,b)=>a+b,0)/7+f.iou*.5-f.borde*1.6+(fina?Math.min(f.area,.08)*2:Math.min(f.area,.3)*.8)}
 L.sort((a,b)=>b.nota-a.nota);S.ms.buscar=performance.now()-t|0;elige(L[0]);return finish()}
// Con un toque en la prenda
async function start(cnv,x,y,fina){await mira(cnv,fina);fase='buscar la prenda';const L=(await formas(x,y)).filter(vale);if(!L.length)throw Error('vacio');
 L.sort((a,b)=>b.iou+Math.min(b.area,.25)-b.borde-(a.iou+Math.min(a.area,.25)-a.borde));elige(L[0],x,y);return finish()}
// Toque de correccion: add=true "falta esto", false "esto no"
async function fix(x,y,add){(add?S.add:S.sub).push([x,y]);return finish()}
async function finish(){const {cnv,x,y,s}=S,W=cnv.width,H=cnv.height,N=W*H;let t=performance.now();
 const pos=[...S.pos,...S.add],neg=[...S.sub,...S.neg],pts=[...pos,...neg,...S.box],lb=[...pos.map(()=>1),...neg.map(()=>0),2,3];
 // si se pide anadir algo fuera de la caja, la caja crece
 let [[bx0,by0],[bx1,by1]]=S.box;for(const [a,b] of S.add){bx0=Math.min(bx0,a-8);by0=Math.min(by0,b-8);bx1=Math.max(bx1,a+8);by1=Math.max(by1,b+8)}pts.splice(-2,2,[bx0,by0],[bx1,by1]);
 let low=new ort.Tensor('float32',S.low,[1,1,256,256]),o;fase='recortar';for(let i=0;i<3;i++){o=await dec.run({image_embeddings:S.emb,point_coords:T(pts.flat().map(v=>v*s),[1,pts.length,2]),point_labels:T(lb,[1,lb.length]),mask_input:low||new ort.Tensor('float32',new Float32Array(65536),[1,1,256,256]),has_mask_input:T([low?1:0],[1]),orig_im_size:T(i<2?[64,64]:[H,W],[2])});low=new ort.Tensor('float32',o.low_res_masks.data.slice(0,65536),[1,1,256,256])}
 S.ms.recortar=performance.now()-t|0;t=performance.now();await new Promise(r=>setTimeout(r,30));
 const md=o.masks.data;S.low=low.data;fase='mejorar la foto';
 if(!CV||S.fina)return simple(md);
 try{
 const r=tidy(()=>{const r1=Math.max(3,Math.round(W*H/1e6*4));
  let b=new CV.Mat(H,W,CV.CV_8U);{const q=b.data;for(let i=0;i<N;i++)q[i]=md[i]>0?255:0}b=keep(b,x,y);
  const pad=32,P=new CV.Mat();CV.copyMakeBorder(b,P,pad,pad,pad,pad,CV.BORDER_REPLICATE);CV.morphologyEx(P,P,CV.MORPH_CLOSE,K(r1));CV.morphologyEx(P,P,CV.MORPH_OPEN,K(r1));
  const sm=new CV.Mat(),q=new CV.Mat();CV.resize(P,sm,new CV.Size(P.cols>>2,P.rows>>2),0,0,CV.INTER_NEAREST);CV.morphologyEx(sm,q,CV.MORPH_OPEN,K(4));const z=keep(q,(x+pad)/4,(y+pad)/4);CV.dilate(z,z,K(3));CV.resize(z,z,P.size(),0,0,CV.INTER_NEAREST);CV.bitwise_and(P,z,P);
  const B=new CV.Mat();P.roi(new CV.Rect(pad,pad,W,H)).copyTo(B);b=keep(B,x,y);
  const a=new CV.Mat();b.convertTo(a,CV.CV_32F,1/255);CV.GaussianBlur(a,a,new CV.Size(0,0),2.2);{const q=a.data32F;for(let i=0;i<N;i++)q[i]=Math.min(1,Math.max(0,(q[i]-.55)/.3))}
  const rgb=lee(cnv);CV.cvtColor(rgb,rgb,CV.COLOR_RGBA2RGB);
  const e=S.shop?{f:rgb}:enhance(rgb,a,{lift:4,con:1.08}),st=S.shop?flat(W,H):straight(a),o=mk(W,H),g=o.getContext('2d'),d=g.createImageData(W,H),ov=mk(W,H),og=ov.getContext('2d'),od=og.createImageData(W,H);
  const dd=d.data,oo=od.data,af=a.data32F,co=S.shop?rgb.data:e.f.data32F,ve=S.shop?1:255;for(let i=0;i<N;i++){const k=i*4,z=af[i];if(z>0){dd[k]=co[i*3]*ve;dd[k+1]=co[i*3+1]*ve;dd[k+2]=co[i*3+2]*ve;dd[k+3]=z*255}oo[k]=243;oo[k+1]=236;oo[k+2]=225;oo[k+3]=(1-z)*205}
  g.putImageData(d,0,0);og.putImageData(od,0,0);
 const warp=cv0=>{const D=Math.min(1400,Math.max(W,H)*1.25|0),u=1.15,m=lee(cv0),md=m.data;for(let i=0;i<md.length;i+=4){const al=md[i+3];if(al<255){md[i]*=al/255;md[i+1]*=al/255;md[i+2]*=al/255}}
  const c=[[-u,-u],[u,-u],[u,u],[-u,u]],src=CV.matFromArray(4,1,CV.CV_32FC2,c.flatMap(p=>st.map(...p))),dst=CV.matFromArray(4,1,CV.CV_32FC2,[0,0,D,0,D,D,0,D]),M=CV.getPerspectiveTransform(src,dst),r=new CV.Mat();CV.warpPerspective(m,r,M,new CV.Size(D,D),CV.INTER_CUBIC,CV.BORDER_CONSTANT,new CV.Scalar());
  let x0=D,y0=D,x1=0,y1=0;const rd=r.data;for(let i=0;i<D*D;i++){const k=i*4,al=rd[k+3]/255;if(al>0&&al<1){rd[k]=Math.min(255,rd[k]/al);rd[k+1]=Math.min(255,rd[k+1]/al);rd[k+2]=Math.min(255,rd[k+2]/al)}if(al>.15){const x=i%D,y=i/D|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  const o=mk(x1-x0+1,y1-y0+1);o.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.data),D,D),-x0,-y0);return o};

  return {img:warp(o),overlay:ov}});
 S.ms.mejorar=performance.now()-t|0;return {...r,ms:{...S.ms}}}catch(x){console.warn('Sin mejora de la foto:',x);return simple(md)}}
// Recorte sin mejorar luz ni postura, por si el móvil no puede con lo demás
function simple(md){const {cnv}=S,W=cnv.width,H=cnv.height,N=W*H,o=mk(W,H),g=o.getContext('2d');g.drawImage(cnv,0,0);const d=g.getImageData(0,0,W,H),ov=mk(W,H),og=ov.getContext('2d'),od=og.createImageData(W,H);let x0=W,y0=H,x1=0,y1=0;
 for(let i=0;i<N;i++){const a=Math.min(1,Math.max(0,md[i]/3+.2));d.data[i*4+3]=a*255;od.data.set([243,236,225,(1-a)*205],i*4);if(a>.3){const x=i%W,y=i/W|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
 if(x1<=x0)throw Error('vacio');g.putImageData(d,0,0);og.putImageData(od,0,0);const r=mk(x1-x0+1,y1-y0+1);r.getContext('2d').drawImage(o,-x0,-y0);return {img:r,overlay:ov,simple:true,ms:{...S.ms}}}
const lin=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4),gam=v=>v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055;
function enhance(rgb,a,cfg){const N=rgb.rows*rgb.cols,d=rgb.data;
 // blanco: lo mas claro de la foto fuera de la prenda
 const c=[],al=a.data32F;for(let i=0;i<N;i+=7)if(al[i]<.01){const r=d[i*3],g=d[i*3+1],b=d[i*3+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx<250&&mn>mx*.6)c.push([r+g+b,r,g,b])}
 c.sort((p,q)=>q[0]-p[0]);const top=c.slice(0,Math.max(50,c.length*.15|0));const w=[1,2,3].map(j=>lin(top.reduce((s,p)=>s+p[j],0)/top.length/255));
 const st=cfg.wb??.7,gain=w.map(v=>Math.pow(w[1]/v,st));
 const f=new CV.Mat(rgb.rows,rgb.cols,CV.CV_32FC3);{const q=f.data32F,d=rgb.data,t=gain.map(g=>Float32Array.from({length:256},(_,v)=>gam(Math.min(1,lin(v/255)*g))));for(let i=0;i<N*3;i+=3){q[i]=t[0][d[i]];q[i+1]=t[1][d[i+1]];q[i+2]=t[2][d[i+2]]}}
 const lab=new CV.Mat();CV.cvtColor(f,lab,CV.COLOR_RGB2Lab);const ch=new CV.MatVector();CV.split(lab,ch);const L=ch.get(0);

 const nb=(src,s)=>{const q=Math.max(1,s/5),z=new CV.Size(rgb.cols/q|0,rgb.rows/q|0),x=new CV.Mat(),m=new CV.Mat();CV.multiply(src,a,x);if(q>1)CV.resize(x,x,z,0,0,CV.INTER_AREA);CV.resize(a,m,x.size(),0,0,CV.INTER_AREA);CV.GaussianBlur(x,x,new CV.Size(0,0),s/q);CV.GaussianBlur(m,m,new CV.Size(0,0),s/q);{const q=x.data32F,w=m.data32F;for(let i=0;i<q.length;i++)q[i]/=Math.max(w[i],1e-3)}if(q>1)CV.resize(x,x,rgb.size(),0,0,CV.INTER_LINEAR);m.delete();return x};
 const v0=[];{const w=a.data32F,l=L.data32F;for(let i=0;i<N;i+=11)if(w[i]>.9)v0.push(l[i])}v0.sort((p,q)=>p-q);const avg=v0[v0.length>>1],R=cfg.R??13;
 const C=new CV.Mat();L.copyTo(C);{const q=C.data32F,l=L.data32F;for(let i=0;i<N;i++)q[i]=Math.min(avg+R,Math.max(avg-R,l[i]))}
 const big=nb(C,70),mid=nb(C,16),fine=nb(C,2.2),T=cfg.T??7,soft=(v,k)=>v*(1-k*Math.exp(-(v*v)/(T*T))),dark=Math.min(1,Math.max(0,(34-avg)/14)),lift=(cfg.lift??0)+1*dark,con=(cfg.con??1)+.75*dark,A=ch.get(1),Bb=ch.get(2);
 if(dark>0){const md=m=>{const q=[],w=a.data32F,l=m.data32F;for(let i=0;i<N;i+=11)if(w[i]>.9)q.push(l[i]);q.sort((p,r)=>p-r);return q[q.length>>1]},ma=md(A),mb=md(Bb);if(Math.hypot(ma,mb)<9){const l=L.data32F,p=A.data32F,q=Bb.data32F;for(let i=0;i<N;i++){const d=Math.exp(-((l[i]-avg)**2)/200)*dark*.8;p[i]-=ma*d;q[i]-=mb*d}}}
 const ks=.7-.35*dark;
 const Lf=L.data32F,Cf=C.data32F,Bf=big.data32F,Mf=mid.data32F,Ff=fine.data32F,af=a.data32F;
 for(let i=0;i<N;i++){if(!(af[i]>0))continue;const l=Lf[i],c0=Cf[i],B=Bf[i],M=Mf[i],F=Ff[i];
  const v=avg+lift+((B-avg)*.4+soft(M-B,ks)+soft(F-M,ks)+(c0-F)*(1.1+.25*dark))*con+(l-c0);Lf[i]=Math.min(99,Math.max(2,v))}
 CV.merge(ch,lab);CV.cvtColor(lab,f,CV.COLOR_Lab2RGB);return {f,gain,avg}}

// foto de tienda: ya viene recta y con buena luz
const flat=(W,H)=>({map:(u,v)=>[W/2+Math.max(W,H)*.62*u,H/2+Math.max(W,H)*.62*v]});
function straight(a0){const qq=.25,a=new CV.Mat();CV.resize(a0,a,new CV.Size(a0.cols*qq|0,a0.rows*qq|0),0,0,CV.INTER_AREA);const S=128,mo=CV.moments(a),W=a.cols,H=a.rows,cx=mo.m10/mo.m00,cy=mo.m01/mo.m00,R=Math.max(W,H)*.62;
 const s=new CV.Mat();CV.GaussianBlur(a,s,new CV.Size(0,0),1);const A=s.data32F;
 // matriz salida->entrada en coordenadas normalizadas
 const inv=([t,sh,p])=>{const c=Math.cos(t),n=Math.sin(t);return (u,v)=>{const w=1+p*u,U=(u+sh*v)/w,V=v/w;return [cx+R*(c*U-n*V),cy+R*(n*U+c*V)]}};
 const score=q=>{const f=inv(q),I=new Float32Array(S*S);let sx=0,m=0;for(let i=0;i<S;i++)for(let j=0;j<S;j++){const [X,Y]=f((j/S-.5)*2.4,(i/S-.5)*2.4);if(X>=0&&Y>=0&&X<W&&Y<H){const z=A[(Y|0)*W+(X|0)];I[i*S+j]=z;sx+=z*j;m+=z}}
  let best=0;const c2=Math.round(2*sx/m);for(let d=-6;d<=6;d++){let mi=0,ma=0;for(let i=0;i<S;i++)for(let j=0;j<S;j++){const k=c2+d-j,z=k>=0&&k<S?I[i*S+k]:0,p=I[i*S+j];mi+=Math.min(p,z);ma+=Math.max(p,z)}best=Math.max(best,mi/ma)}
  return best-.25*(q[0]*q[0]*2+q[1]*q[1]+q[2]*q[2]*1.2)};
 let q=[0,0,0],b=score(q);const s0=b,lim=[.16,.14,.3];for(const st of[.06,.03,.015,.007]){for(let go=1,n=0;go&&n<8;n++){go=0;for(let i=0;i<3;i++)for(const d of[-st,st]){const r=[...q];r[i]+=d;if(Math.abs(r[i])>lim[i])continue;const v=score(r);if(v>b+1e-5){b=v;q=r;go=1}}}}
 return {q,s0,b,map:(u,v)=>inv(q)(u,v).map(z=>z/qq),R}}

// Mensajes: uno detrás de otro. Cada canal (la foto en pantalla, la cola) conserva su propio análisis.
const canales={};let fila=Promise.resolve();
onmessage=({data:{n,que,canal,foto,args}})=>{fila=fila.then(async()=>{try{
 if(que==='init'){await init(p=>postMessage({avance:p}),args[0]);return postMessage({n})}
 S=canales[canal]||null;let c=S&&S.cnv;if(foto){c=mk(foto.width,foto.height);c.getContext('2d',{willReadFrequently:true}).drawImage(foto,0,0);foto.close()}
 let r;try{r=que==='fix'?await fix(...args):await(que==='auto'?auto:start)(c,...args)}finally{canales[canal]=S}
 const img=r.img.transferToImageBitmap(),overlay=r.overlay.transferToImageBitmap();postMessage({n,r:{img,overlay,simple:r.simple,ms:r.ms}},[img,overlay])
}catch(e){postMessage({n,error:String(e&&e.message||e),fase})}})};
