// Recorte de prendas en el propio movil. Nada se envia a internet.
import {InteractiveSegmenter,FilesetResolver} from './lib/vision_bundle.mjs';
import * as ort from './lib/ort.wasm.min.mjs';
let seg,CV,enc,dec,S=null;
const base=new URL('./lib/',import.meta.url).href;
ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=base;
const get=async(f,tick)=>{const r=await fetch(base+f);if(!r.ok)throw Error('No se pudo descargar '+f);if(!r.body){const b=await r.arrayBuffer();tick(b.byteLength);return new Uint8Array(b)}
 const rd=r.body.getReader(),c=[];let n=0;for(;;){const {done,value}=await rd.read();if(done)break;c.push(value);n+=value.length;tick(value.length)}const o=new Uint8Array(n);let p=0;for(const x of c){o.set(x,p);p+=x.length}return o};
export async function init(onp){const tot=50844062;let n=0;const tick=k=>{n+=k;onp(Math.min(1,n/tot))};
 const [m,e,d]=await Promise.all(['toque.tflite','enc.onnx','dec.onnx'].map(f=>get(f,tick)));
 await new Promise((ok,ko)=>{const t=document.createElement('script');t.src=base+'opencv.js';t.onload=ok;t.onerror=()=>ko(Error('No se pudo descargar opencv'));document.head.append(t)});
 CV=await window.cv;if(!CV.Mat)await new Promise(r=>CV.onRuntimeInitialized=r);
 seg=await InteractiveSegmenter.createFromOptions({wasmLoaderPath:base+'vision_wasm_internal.js',wasmBinaryPath:base+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetBuffer:m},outputConfidenceMasks:true,outputCategoryMask:false});
 enc=await ort.InferenceSession.create(e);dec=await ort.InferenceSession.create(d)}
// libera toda la memoria de OpenCV creada dentro de fn
function tidy(fn){const M=CV.Mat,made=[];const P=function(...a){const m=new M(...a);made.push(m);return m};Object.setPrototypeOf(P,M);P.prototype=M.prototype;CV.Mat=P;try{return fn()}finally{CV.Mat=M;for(const m of made)try{m.isDeleted()||m.delete()}catch{}}}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function predict(cnv,x,y){const r=seg.segment(cnv,{keypoint:{x:x/cnv.width,y:y/cnv.height}});const m=r.confidenceMasks[0];const src=CV.matFromArray(m.height,m.width,CV.CV_32F,m.getAsFloat32Array());const o=new CV.Mat();CV.resize(src,o,new CV.Size(cnv.width,cnv.height),0,0,CV.INTER_LINEAR);src.delete();r.close&&r.close();return o}
function keep(bin,x,y){ // componente bajo el toque (o la mayor), con huecos pequeños rellenos
 const lab=new CV.Mat(),st=new CV.Mat(),ce=new CV.Mat();CV.connectedComponentsWithStats(bin,lab,st,ce);
 let id=lab.intAt(y|0,x|0);if(!id){let b=0;for(let i=1;i<st.rows;i++)if(st.intAt(i,4)>b){b=st.intAt(i,4);id=i}}
 const o=new CV.Mat();bin.copyTo(o);for(let i=0;i<o.data.length;i++)o.data[i]=lab.data32S[i]===id?255:0;
 const inv=new CV.Mat();CV.bitwise_not(o,inv);CV.connectedComponentsWithStats(inv,lab,st,ce);const tot=o.rows*o.cols;
 for(let i=0;i<o.data.length;i++){const l=lab.data32S[i];if(l&&st.intAt(l,4)<tot*.004)o.data[i]=255}
 [lab,st,ce,inv].forEach(m=>m.delete());return o}
const K=r=>CV.getStructuringElement(CV.MORPH_ELLIPSE,new CV.Size(2*r+1,2*r+1));

function spread(bin,k,mn){const p=new CV.Mat(),d=new CV.Mat(),o=[];CV.copyMakeBorder(bin,p,1,1,1,1,CV.BORDER_CONSTANT,new CV.Scalar(0));CV.distanceTransform(p,d,CV.DIST_L2,5);
 for(let i=0;i<k;i++){const m=CV.minMaxLoc(d);if(m.maxVal<mn)break;o.push([m.maxLoc.x-1,m.maxLoc.y-1]);CV.circle(d,m.maxLoc,m.maxVal*1.3|0,new CV.Scalar(0),-1)}p.delete();d.delete();return o}

const T=(v,s)=>new ort.Tensor('float32',Float32Array.from(v),s);
// Prepara la foto (una vez) y busca la prenda bajo el toque
export async function start(cnv,x,y,shop=false){const W=cnv.width,H=cnv.height,N=W*H,t0=performance.now();
 S={cnv,x,y,shop,add:[],sub:[],ms:{}};
 Object.assign(S,tidy(()=>{const mg=predict(cnv,x,y),k0=new CV.Mat(H,W,CV.CV_8U),hi=new CV.Mat(H,W,CV.CV_8U),bg=new CV.Mat(H,W,CV.CV_8U),sq=n=>CV.Mat.ones(n,n,CV.CV_8U);
  for(let i=0;i<N;i++){const v=mg.data32F[i];k0.data[i]=v>.5?255:0;bg.data[i]=v>.3?255:0}
  CV.morphologyEx(k0,k0,CV.MORPH_OPEN,sq(19));const k=keep(k0,x,y);let x0=W,y0=H,x1=0,y1=0;
  for(let i=0;i<N;i++){hi.data[i]=mg.data32F[i]>.85&&k.data[i]?255:0;if(k.data[i]){const X=i%W,Y=i/W|0;if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}}
  if(x1<=x0)throw Error('vacio');
  CV.erode(hi,hi,sq(7));CV.dilate(bg,bg,sq(7));for(let i=0;i<N;i++){const X=i%W,Y=i/W|0;bg.data[i]=!bg.data[i]&&X>=x0-30&&X<x1+30&&Y>=y0-30&&Y<y1+30?255:0}
  return {pos:[[x,y],...spread(hi,7,6)],neg:spread(bg,8,6),box:[[x0,y0],[x1,y1]]}}));
 const s=S.s=1024/Math.max(W,H),c=mk(1024,1024),g=c.getContext('2d');g.imageSmoothingQuality='high';const w=Math.round(W*s),h=Math.round(H*s);g.drawImage(cnv,0,0,w,h);
 const px=g.getImageData(0,0,1024,1024).data,inp=new Float32Array(3*1048576),me=[123.675,116.28,103.53],sd=[58.395,57.12,57.375];
 for(let Y=0;Y<h;Y++)for(let X=0;X<w;X++)for(let j=0;j<3;j++)inp[j*1048576+Y*1024+X]=(px[(Y*1024+X)*4+j]-me[j])/sd[j];
 S.ms.localizar=performance.now()-t0|0;const t=performance.now();S.emb=(await enc.run({x:new ort.Tensor('float32',inp,[1,3,1024,1024])})).image_embeddings;S.ms.analizar=performance.now()-t|0;
 return finish()}
// Toque de correccion: add=true "falta esto", false "esto no"
export async function fix(x,y,add){(add?S.add:S.sub).push([x,y]);return finish()}
async function finish(){const {cnv,x,y,s}=S,W=cnv.width,H=cnv.height,N=W*H;let t=performance.now();
 const pos=[...S.pos,...S.add],neg=[...S.sub,...S.neg],pts=[...pos,...neg,...S.box],lb=[...pos.map(()=>1),...neg.map(()=>0),2,3];
 // si se pide anadir algo fuera de la caja, la caja crece
 let [[bx0,by0],[bx1,by1]]=S.box;for(const [a,b] of S.add){bx0=Math.min(bx0,a-8);by0=Math.min(by0,b-8);bx1=Math.max(bx1,a+8);by1=Math.max(by1,b+8)}pts.splice(-2,2,[bx0,by0],[bx1,by1]);
 let low=null,o;for(let i=0;i<3;i++){o=await dec.run({image_embeddings:S.emb,point_coords:T(pts.flat().map(v=>v*s),[1,pts.length,2]),point_labels:T(lb,[1,lb.length]),mask_input:low||new ort.Tensor('float32',new Float32Array(65536),[1,1,256,256]),has_mask_input:T([low?1:0],[1]),orig_im_size:T(i<2?[64,64]:[H,W],[2])});low=new ort.Tensor('float32',o.low_res_masks.data.slice(0,65536),[1,1,256,256])}
 S.ms.recortar=performance.now()-t|0;t=performance.now();await new Promise(r=>setTimeout(r,30));
 const md=o.masks.data;
 const r=tidy(()=>{const r1=Math.max(3,Math.round(W*H/1e6*4));
  let b=new CV.Mat(H,W,CV.CV_8U);for(let i=0;i<N;i++)b.data[i]=md[i]>0?255:0;b=keep(b,x,y);
  const pad=32,P=new CV.Mat();CV.copyMakeBorder(b,P,pad,pad,pad,pad,CV.BORDER_REPLICATE);CV.morphologyEx(P,P,CV.MORPH_CLOSE,K(r1));CV.morphologyEx(P,P,CV.MORPH_OPEN,K(r1));
  const sm=new CV.Mat(),q=new CV.Mat();CV.resize(P,sm,new CV.Size(P.cols>>2,P.rows>>2),0,0,CV.INTER_NEAREST);CV.morphologyEx(sm,q,CV.MORPH_OPEN,K(4));const z=keep(q,(x+pad)/4,(y+pad)/4);CV.dilate(z,z,K(3));CV.resize(z,z,P.size(),0,0,CV.INTER_NEAREST);CV.bitwise_and(P,z,P);
  const B=new CV.Mat();P.roi(new CV.Rect(pad,pad,W,H)).copyTo(B);b=keep(B,x,y);
  const a=new CV.Mat();b.convertTo(a,CV.CV_32F,1/255);CV.GaussianBlur(a,a,new CV.Size(0,0),2.2);for(let i=0;i<N;i++)a.data32F[i]=Math.min(1,Math.max(0,(a.data32F[i]-.55)/.3));
  const rgb=CV.imread(cnv);CV.cvtColor(rgb,rgb,CV.COLOR_RGBA2RGB);
  const e=S.shop?{f:rgb}:enhance(rgb,a,{lift:4,con:1.08}),st=S.shop?flat(W,H):straight(a),o=mk(W,H),g=o.getContext('2d'),d=g.createImageData(W,H),ov=mk(W,H),og=ov.getContext('2d'),od=og.createImageData(W,H);
  for(let i=0;i<N;i++){for(let j=0;j<3;j++)d.data[i*4+j]=S.shop?rgb.data[i*3+j]:e.f.data32F[i*3+j]*255;d.data[i*4+3]=a.data32F[i]*255;od.data[i*4]=243;od.data[i*4+1]=236;od.data[i*4+2]=225;od.data[i*4+3]=(1-a.data32F[i])*205}
  g.putImageData(d,0,0);og.putImageData(od,0,0);
 const warp=cv0=>{const D=Math.min(1400,Math.max(W,H)*1.25|0),u=1.15,m=CV.imread(cv0);for(let i=0;i<m.data.length;i+=4){const al=m.data[i+3]/255;for(let j=0;j<3;j++)m.data[i+j]*=al}
  const c=[[-u,-u],[u,-u],[u,u],[-u,u]],src=CV.matFromArray(4,1,CV.CV_32FC2,c.flatMap(p=>st.map(...p))),dst=CV.matFromArray(4,1,CV.CV_32FC2,[0,0,D,0,D,D,0,D]),M=CV.getPerspectiveTransform(src,dst),r=new CV.Mat();CV.warpPerspective(m,r,M,new CV.Size(D,D),CV.INTER_CUBIC,CV.BORDER_CONSTANT,new CV.Scalar());
  let x0=D,y0=D,x1=0,y1=0;for(let i=0;i<D*D;i++){const al=r.data[i*4+3]/255;if(al>0)for(let j=0;j<3;j++)r.data[i*4+j]=Math.min(255,r.data[i*4+j]/al);if(al>.15){const x=i%D,y=i/D|0;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
  const o=mk(x1-x0+1,y1-y0+1);o.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(r.data),D,D),-x0,-y0);return o};

  return {img:warp(o),overlay:ov}});
 S.ms.mejorar=performance.now()-t|0;return {...r,ms:{...S.ms}}}
const lin=v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4),gam=v=>v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055;
function enhance(rgb,a,cfg){const N=rgb.rows*rgb.cols,d=rgb.data;
 // blanco: lo mas claro de la foto fuera de la prenda
 const c=[];for(let i=0;i<N;i+=7)if(a.data32F[i]<.01){const r=d[i*3],g=d[i*3+1],b=d[i*3+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx<250&&mn>mx*.6)c.push([r+g+b,r,g,b])}
 c.sort((p,q)=>q[0]-p[0]);const top=c.slice(0,Math.max(50,c.length*.15|0));const w=[1,2,3].map(j=>lin(top.reduce((s,p)=>s+p[j],0)/top.length/255));
 const st=cfg.wb??.7,gain=w.map(v=>Math.pow(w[1]/v,st));
 const f=new CV.Mat(rgb.rows,rgb.cols,CV.CV_32FC3);for(let i=0;i<N;i++)for(let j=0;j<3;j++)f.data32F[i*3+j]=gam(Math.min(1,lin(d[i*3+j]/255)*gain[j]));
 const lab=new CV.Mat();CV.cvtColor(f,lab,CV.COLOR_RGB2Lab);const ch=new CV.MatVector();CV.split(lab,ch);const L=ch.get(0);

 const nb=(src,s)=>{const q=Math.max(1,s/5),z=new CV.Size(rgb.cols/q|0,rgb.rows/q|0),x=new CV.Mat(),m=new CV.Mat();CV.multiply(src,a,x);if(q>1)CV.resize(x,x,z,0,0,CV.INTER_AREA);CV.resize(a,m,x.size(),0,0,CV.INTER_AREA);CV.GaussianBlur(x,x,new CV.Size(0,0),s/q);CV.GaussianBlur(m,m,new CV.Size(0,0),s/q);for(let i=0;i<x.data32F.length;i++)x.data32F[i]/=Math.max(m.data32F[i],1e-3);if(q>1)CV.resize(x,x,rgb.size(),0,0,CV.INTER_LINEAR);m.delete();return x};
 const v0=[];for(let i=0;i<N;i+=11)if(a.data32F[i]>.9)v0.push(L.data32F[i]);v0.sort((p,q)=>p-q);const avg=v0[v0.length>>1],R=cfg.R??13;
 const C=new CV.Mat();L.copyTo(C);for(let i=0;i<N;i++)C.data32F[i]=Math.min(avg+R,Math.max(avg-R,L.data32F[i]));
 const big=nb(C,70),mid=nb(C,16),fine=nb(C,2.2),T=cfg.T??7,soft=(v,k)=>v*(1-k*Math.exp(-(v*v)/(T*T))),dark=Math.min(1,Math.max(0,(34-avg)/14)),lift=(cfg.lift??0)+1*dark,con=(cfg.con??1)+.75*dark,A=ch.get(1),Bb=ch.get(2);
 if(dark>0){const md=m=>{const q=[];for(let i=0;i<N;i+=11)if(a.data32F[i]>.9)q.push(m.data32F[i]);q.sort((p,r)=>p-r);return q[q.length>>1]},ma=md(A),mb=md(Bb);if(Math.hypot(ma,mb)<9)for(let i=0;i<N;i++){const d=Math.exp(-((L.data32F[i]-avg)**2)/200)*dark*.8;A.data32F[i]-=ma*d;Bb.data32F[i]-=mb*d}}
 const ks=.7-.35*dark;
 for(let i=0;i<N;i++){const l=L.data32F[i],c0=C.data32F[i],B=big.data32F[i],M=mid.data32F[i],F=fine.data32F[i];
  const v=avg+lift+((B-avg)*.4+soft(M-B,ks)+soft(F-M,ks)+(c0-F)*(1.1+.25*dark))*con+(l-c0);L.data32F[i]=Math.min(99,Math.max(2,v))}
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
