// 저해상도 화면에 찍고 정수배로 확대한다. 글자도 격자에 맞춰 이진화.
import A from './atlas.js';
import {setWorld} from './data.js';
export const cv=document.getElementById('game');const out=cv.getContext('2d',{alpha:false});
export const low=document.createElement('canvas');export const c=low.getContext('2d');
export const view={W:640,H:360,fx:0,fy:0,portrait:false,wide:true,k:1,s:1,L:0,T:0,R:0,B:0};
let atlas,white,imgs={};
export async function load(progress){const files=['atlas','bg1','bg2','bg3','pillar','shop','logo'],fonts=[['G11','Galmuri11'],['G9','Galmuri9'],['GB','Galmuri11-Bold']];let n=0;const all=files.length+fonts.length,tick=()=>progress(++n/all);
 await Promise.all([...files.map(f=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{imgs[f]=i;tick();ok()};i.onerror=()=>no(new Error(f+'.png'));i.src=`assets/${f}.png`})),...fonts.map(async([n,f])=>{const x=new FontFace(n,`url(assets/${f}.woff2)`);await x.load();document.fonts.add(x);tick()})]);
 atlas=imgs.atlas;white=document.createElement('canvas');white.width=atlas.width;white.height=atlas.height;const w=white.getContext('2d');w.drawImage(atlas,0,0);w.globalCompositeOperation='source-in';w.fillStyle='#fff6da';w.fillRect(0,0,white.width,white.height)}
export const img=n=>imgs[n];
// 창을 빈틈없이 채운다. 가로 화면은 세로 360, 세로 화면은 가로 270, 정사각형에 가까우면 세로 452를 기준으로 나머지 축을 늘린다
const safe=document.getElementById('safe');export const opt={touch:false};
export function resize(){const w=innerWidth,h=innerHeight,a=w/h,V=view;
 if(a<.6){V.W=270;V.H=Math.round(270/a)}else{V.H=a<1.31?452:360;V.W=Math.round(V.H*a)}V.wide=V.W>=470;const p=V.portrait=V.W<400;
 const s=w/V.W,q=getComputedStyle(safe),n=k=>Math.ceil((parseFloat(q['padding'+k])||0)/s);V.L=n('Left');V.R=n('Right');V.T=n('Top');V.B=n('Bottom');
 setWorld(V.W,V.H,p?V.T+38:8+V.T,p?84+V.B:20+V.B);
 const dpr=Math.min(3,devicePixelRatio||1);V.s=s;V.k=Math.max(1,Math.min(6,Math.ceil(s*dpr-.02)));
 low.width=V.W;low.height=V.H;cv.width=V.W*V.k;cv.height=V.H*V.k;cv.style.width=w+'px';cv.style.height=h+'px';c.imageSmoothingEnabled=false}
/** 메뉴 조각을 (x,y)를 원점으로 그린다. 눌림 영역도 같이 옮겨진다 */
export function at(x,y,fn){x=Math.round(x);y=Math.round(y);const a=view.fx,b=view.fy;view.fx=x;view.fy=y;c.save();c.translate(x-a,y-b);fn();c.restore();view.fx=a;view.fy=b}
export function flush(){out.imageSmoothingEnabled=false;out.drawImage(low,0,0,cv.width,cv.height)}
export function spr(n,x,y,o){const a=A[n];if(!a)return;const[sx,sy,w,h]=a;const px=Math.round(x-w/2),py=Math.round(y-h/2),src=o?.flash?white:atlas;if(o?.a!=null)c.globalAlpha=o.a;
 if(o?.flip){c.save();c.translate(px+w,py);c.scale(-1,1);c.drawImage(src,sx,sy,w,h,0,0,w,h);c.restore()}else if(o?.k){c.drawImage(src,sx,sy,w,h,Math.round(x-w*o.k/2),Math.round(y-h*(o.ky??o.k)/2),Math.round(w*o.k),Math.round(h*(o.ky??o.k)))}else c.drawImage(src,sx,sy,w,h,px,py,w,h);if(o?.a!=null)c.globalAlpha=1}
export const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
export function disc(x,y,r,f){c.fillStyle=f;x=Math.round(x);y=Math.round(y);r=Math.max(0,r);for(let j=-Math.floor(r);j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j));c.fillRect(x-w,y+j,w*2+1,1)}}
export function ring(x,y,r,t,f){c.fillStyle=f;const n=Math.max(12,r*3|0);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;c.fillRect(Math.round(x+Math.cos(a)*r-t/2),Math.round(y+Math.sin(a)*r-t/2),t,t)}}
export function line(x0,y0,x1,y1,f,w=1){c.fillStyle=f;const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)c.fillRect(Math.round(x0+(x1-x0)*i/n-(w-1)/2),Math.round(y0+(y1-y0)*i/n-(w-1)/2),w,w)}
// ---- 글자 ----
const FT={m:['G11',12],s:['G9',10],b:['GB',12]},cache=new Map,mc=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
export function tw(s,f='m'){const[n,z]=FT[f];mc.font=`${z}px ${n}`;return Math.ceil(mc.measureText(s).width)}
function glyph(s,f,col){const key=f+col+s;let g=cache.get(key);if(g)return g;if(cache.size>900)cache.clear();const w=tw(s,f)+2,h=FT[f][1]+4;mc.canvas.width=w;mc.canvas.height=h;mc.font=`${FT[f][1]}px ${FT[f][0]}`;mc.textBaseline='alphabetic';mc.fillStyle='#000';mc.fillText(s,1,FT[f][1]);const d=mc.getImageData(0,0,w,h),R=parseInt(col.slice(1,3),16),G=parseInt(col.slice(3,5),16),B=parseInt(col.slice(5,7),16);for(let i=0;i<d.data.length;i+=4){const on=d.data[i+3]>110;d.data[i]=R;d.data[i+1]=G;d.data[i+2]=B;d.data[i+3]=on?255:0}
 g=document.createElement('canvas');g.width=w;g.height=h;g.getContext('2d').putImageData(d,0,0);cache.set(key,g);return g}
/** o: f=글꼴(m,s,b), a=정렬(0 왼쪽,.5 가운데,1 오른쪽), o=외곽선 색, k=배율. y는 글자 위쪽 */
export function txt(s,x,y,col='#fff8e4',{f='m',a=0,o,k=1}={}){s=String(s);const g=glyph(s,f,col);x=Math.round(x-(g.width-2)*k*a-k);y=Math.round(y);const w=g.width*k,h=g.height*k;if(o){const q=glyph(s,f,o);for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1],[1,1],[-1,1],[1,-1],[-1,-1],[0,2]])c.drawImage(q,x+i*k,y+j*k,w,h)}c.drawImage(g,x,y,w,h)}
export function wrap(s,w,f='m'){const L=[];for(const p of s.split('\n')){let l='';for(const q of p.split(' ')){const t=l?l+' '+q:q;if(tw(t,f)>w&&l){L.push(l);l=q}else l=t}L.push(l)}return L}
