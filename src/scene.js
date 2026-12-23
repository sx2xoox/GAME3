// 전투 화면과 양옆(모바일은 위아래) 가게 집기
import {c,spr,rect,disc,ring,line,txt,tw,img,view} from './gfx.js';
import {W,H,WEAPONS,ENEMIES,BOSSES,STAGES,NEED_DRUM,NEED_MU,MAXLV,FLOOR} from './data.js';
const {sin,cos,PI,min,max,floor,abs}=Math,INK='#24141f',won=n=>n.toLocaleString('ko-KR')+'원';
let scroll=0;
const tile=(b,y)=>{for(let x=Math.round((W-b.width)/2)%b.width-(W>b.width?b.width:0);x<W;x+=b.width)c.drawImage(b,x,y)};
export function backdrop(stage,wave,t,dim=.5){
 if(stage===0){const b=img('bg1'),goal=min(1,max(0,wave)/6);scroll+=(goal-scroll)*.006;if(wave<0)scroll=0;tile(b,-Math.round((1-scroll)*(b.height-H)))}
 else{const b=img(stage===1?'bg2':'bg3'),y=Math.round((t*(stage===1?.35:.55))%b.height);for(let q=y-b.height;q<H;q+=b.height)tile(b,q);
  if(stage===2){const p=img('pillar');for(let q=y-b.height;q<H;q+=b.height){c.drawImage(p,0,q);c.drawImage(p,W-26,q)}}}
 if(dim){c.globalAlpha=dim;rect(0,0,W,H,'#0a0f16');c.globalAlpha=1}}
const TINT={f:['#b9a894','#a08f80','#8a7c72'],s:['#ffd23f','#f0922e','#b4bcc0'],r:['#f0922e','#c9701e','#ffc266'],y:['#ffe67a','#ffd23f','#d9942a'],h:['#fff6da','#ffd23f'],c:['#d8f4f8','#a86a5a']};
export function battle(G,opt){const t=G.t;c.save();if(G.shake&&opt.shake){const s=G.shake;c.translate(Math.round((Math.random()-.5)*s),Math.round((Math.random()-.5)*s))}
 backdrop(G.stage,G.wave<0?-1:G.wave+(G.state==='play'?0:0),t);
 // 바닥에 깔리는 것
 for(const f of G.F){if(f.c==='splat'){const k=f.l/f.m;if(k<.35&&f.l%2)continue;disc(f.x,f.y,f.r*(1-k*.45),'#8a4a1a');disc(f.x-1,f.y-1,f.r*(.86-k*.4),'#f0922e');disc(f.x-f.r*.3,f.y-f.r*.3,f.r*.16,'#ffe0a0')}}
 // 예고선과 광선
 for(const z of G.zones){const w=z.w;if(z.t<z.warn){if(z.t%10<6){c.globalAlpha=.32;rect(z.x-w/2,z.y,w,H,'#ff5a4a');c.globalAlpha=1}rect(z.x-w/2,z.y,1,H,'#ff7a62');rect(z.x+w/2,z.y,1,H,'#ff7a62');for(let y=z.y+((t*2)%24);y<H;y+=24){line(z.x-4,y,z.x,y+4,'#ffd23f');line(z.x,y+4,z.x+4,y,'#ffd23f')}}
  else{const q=min(1,(z.t-z.warn)/5),p=q*w,cs=z.c==='lamp'?['#96253a','#ff4236','#ff9a7a','#ffe8dc']:['#6a1430','#e02a4a','#ff8a8a','#ffe4e0'];rect(z.x-p/2,z.y,p,H,cs[0]);rect(z.x-p*.42,z.y,p*.84,H,cs[1]);rect(z.x-p*.28+sin(t)*1,z.y,p*.56,H,cs[2]);rect(z.x-p*.12,z.y,p*.24,H,cs[3])}}
 for(const e of G.E){if(e.run&&e.run.t<58&&e.delay<=0){const y=e.run.y;if(e.run.t%12<8){c.globalAlpha=.28;rect(0,y-15,W,30,'#ff5a4a');c.globalAlpha=1}for(let x=(t*3)%30-30;x<W;x+=30){const X=e.side<0?x:W-x,s=e.side<0?1:-1;line(X,y-5,X+5*s,y,'#ffd23f',2);line(X+5*s,y,X,y+5,'#ffd23f',2)}}
  if(e.tell!=null&&e.boss&&t%10<7){c.globalAlpha=.3;rect(e.tell-30,e.y,60,H,'#ff5a4a');c.globalAlpha=1;for(let y=e.y+50+(t*3)%26;y<H;y+=26){line(e.tell-8,y,e.tell,y+8,'#ffd23f',2);line(e.tell,y+8,e.tell+8,y,'#ffd23f',2)}}
  if(e.aim&&e.y>0){const a=e.aim.a,l=W+H;if(!e.aim.lock||t%4<2)for(let i=12;i<l;i+=e.aim.lock?3:7)rect(e.x+cos(a)*i,e.y+6+sin(a)*i,2,2,e.aim.lock?'#ffffff':'#ff4a4a')}}
 for(const b of G.beams){const y=b.y+4;c.globalAlpha=.9;rect(b.x-b.w-1,0,b.w*2+2,y,'#d9942a');c.globalAlpha=1;rect(b.x-b.w,0,b.w*2,y,'#ffd23f');rect(b.x-b.w*.5,0,b.w,y,'#fff2a0');for(let i=0;i<9;i++){const yy=((i*43-t*7)%y+y)%y;rect(b.x+sin(i*7+t*.2)*b.w*.8,yy,2,2,'#ffffff')}disc(b.x,y-2,b.w+2,'#fff8e4')}
 // 줍는 것: 민트색 방울. 큰 방울에는 이름을 달아 준다
 for(const i of G.I){if(i.t>470&&i.t%6<3)continue;const y=i.y+sin(i.t*.1)*2;spr('p_'+i.k,i.x,y);if(i.k==='crate')spr('i_'+i.w,i.x,y);const n=i.k==='crate'?WEAPONS[i.w].name:{fire:'한 단 위로',helmet:'배달차'}[i.k];if(n)txt(n,max(24,min(W-24,i.x)),y+17,'#a4f5e2',{a:.5,o:'#062a2c',f:'s'})}
 for(const e of G.E)enemy(G,e,t);
 c.globalAlpha=.85;for(const b of G.PB){if(b.k==='spat')spr('spat'+(floor(t/3)%4),b.x,b.y,b.big?{k:1.4}:undefined);else if(b.k==='flour'){spr('flour',b.x,b.y,undefined)}else if(b.k==='onion'){line(b.x-b.vx*1.6,b.y-b.vy*1.6,b.x+b.vx,b.y+b.vy,'#1f4030',4);line(b.x-b.vx*1.5,b.y-b.vy*1.5,b.x+b.vx*.8,b.y+b.vy*.8,'#6fae45',2);rect(b.x+b.vx,b.y+b.vy,2,2,'#ffffff')}else spr(b.k,b.x,b.y)}c.globalAlpha=1;
 for(const a of G.arcs)if(a.c==='volt')for(let i=1;i<a.p.length;i++){const[x0,y0]=a.p[i-1],[x1,y1]=a.p[i];let px=x0,py=y0;for(let k=1;k<=6;k++){const q=k/6,j=k<6?(Math.random()-.5)*14:0,nx=x0+(x1-x0)*q+j,ny=y0+(y1-y0)*q+j*.4;line(px,py,nx,ny,'#3fa8d8',3);line(px,py,nx,ny,'#e8fcff',1);px=nx;py=ny}}else{const[[x0,y0],[x1,y1]]=a.p;for(let k=0;k<8;k++){const q=(k/8+t*.03)%1;rect(x0+(x1-x0)*q-1,y0+(y1-y0)*q-1,3,1,'#8be08a');rect(x0+(x1-x0)*q,y0+(y1-y0)*q-2,1,3,'#8be08a')}}
 player(G,t);
 for(const f of G.F){if(f.c==='splat')continue;const k=f.l/f.m;if(f.c==='pop'){const r=f.r*(1.1-k*.6);ring(f.x,f.y,r,k>.5?3:2,k>.5?'#fff8e4':'#a08f80');if(k>.6)for(let i=0;i<8;i++){const a=i*PI/4+f.x;line(f.x+cos(a)*r*.5,f.y+sin(a)*r*.5,f.x+cos(a)*r*1.25,f.y+sin(a)*r*1.25,'#fff8e4',2)}}
  else if(f.c==='wave'){const r=(1-k)*300;ring(f.x,f.y,r,4,'#d8f4f8');ring(f.x,f.y,r*.9,3,'#a86a5a')}else if(f.c==='pot'){rect(f.x-7,f.y-3,14,7,INK);rect(f.x-6,f.y-2,12,5,'#ffd84a');rect(f.x-6,f.y-2,12,1,'#fff8c4')}
  else{const P=TINT[f.c]||TINT.f,s=k>.6?3:k>.25?2:1;rect(f.x,f.y,f.c==='f'?s+1:s,f.c==='f'?max(1,s-1):s,P[floor(f.r*7)%P.length])}}
 // 적 탄은 무엇에도 가리지 않게 맨 위에. 꼬리와 깜빡임으로 '날아오는 것'임을 알린다
 for(const b of G.EB){let n=b.s;const big=n==='begg',q=(t+(b.x|0))%20<10;c.globalAlpha=q?.5:.28;disc(b.x,b.y,(big?14:9)+(q?1:0),'#ff1a30');c.globalAlpha=1;line(b.x-b.vx*5,b.y-b.vy*5,b.x-b.vx*2,b.y-b.vy*2,'#a01230',2);if(n==='begg'&&b.t>(b.fuse||99)-34&&b.t%6<3)n='begg1';
  if(n==='feather'){const a=Math.atan2(b.vy,b.vx);c.save();c.translate(Math.round(b.x),Math.round(b.y));c.rotate(Math.round((a-PI/2)/(PI/8))*(PI/8));spr(n,0,0);c.restore()}else spr(n,b.x,b.y)}
 for(const q of G.TX)txt(q.s,q.x,q.y-6-(q.l>44?(50-q.l):0),q.c,{a:.5,o:INK,f:q.s.length>6?'s':'b'});
 c.restore();
 if(G.flash&&opt.shake){c.globalAlpha=min(.6,G.flash*.09);rect(0,0,W,H,'#fff6da');c.globalAlpha=1}
 if(G.banner)banner(G.banner)}
// 덩치 큰 적은 온몸이 번쩍이면 눈이 아프다. 엷게 덧칠만 한다
const soft=(n,x,y,e,t)=>{spr(n,x,y);if(e.dying?t%10<4:e.flash>0&&t%8<3)spr(n,x,y,{flash:true,a:e.dying?.55:.22})};
function enemy(G,e,t){if(e.delay>0||e.run&&e.run.t<58)return;const o={flash:e.flash>0};let x=e.x,y=e.y;
 if(e.type==='bossb'){soft('bossb',x,y,e.shield?{}:e,t);soft(e.shield?'core0':'core1',x,y+8,e,t);if(e.shield&&e.flash)ring(x,y+8,28,2,'#b4bcc0');return}
 if(e.boss){const f=[0,1,2,1][floor(e.t/(e.mode==='slam'?4:9))%4],n=e.type==='bossc'&&(e.ph||0)>1?'bossd':e.type;if(e.dying)x+=(Math.random()-.5)*5;soft(n+f,x,y,e,t);return}
 if(e.type==='cage'){spr('cage'+(floor(t/12)%2),x,y,o);bar(x-14,y+22,28,e.hp/e.max,'#ffd23f');return}
 const d=ENEMIES[e.type],f=d.fr===2?floor(t/6+e.i)%2:[0,1,2,1][floor(t/(e.act?.m==='go'?3:6)+e.i)%4];if(e.fade)o.a=e.fade<20?1-e.fade/20:e.fade<24?0:(e.fade-24)/20;if(o.a!=null)o.a=max(.06,min(1,o.a));
 if(e.type==='ostrich')o.flip=e.side>0;if(e.type==='turkey'&&e.tell)o.flash=o.flash||t%6<2;
 spr(e.type==='pot'&&e.armor<=0?'hen'+f:d.spr+f,x,y,o);
 if(e.burn>0&&t%6<3)rect(x-6+(t*7%12),y-8-(t%5),2,3,'#ff7a62');
 if(e.max>30&&e.hp<e.max)bar(x-10,y-e.hh-6,20,e.hp/e.max,'#8be08a')}
const bar=(x,y,w,k,col)=>{rect(x-1,y-1,w+2,4,INK);rect(x,y,w,2,'#6d3630');rect(x,y,w*max(0,k),2,col)};
function player(G,t){const p=G.p;if(!p.alive)return;const n=p.vx<-.7?0:p.vx>.7?2:1;const bl=p.inv>0&&t%8<4&&G.state!=='clear';
 spr('flame'+(floor(t/3)%3),p.x-7,p.y+21);spr('flame'+(floor(t/3+1)%3),p.x+7,p.y+21);spr('ship'+n,p.x,p.y);if(bl)spr('ship'+n,p.x,p.y,{flash:true,a:.65});rect(p.x-1,p.y-2,2,2,'#ffffff');
 if(G.star>0&&(G.star>60||t%8<4)){for(let i=0;i<10;i++){const a=i/10*PI*2+t*.07;spr('mu',p.x+cos(a)*25,p.y+sin(a)*25)}ring(p.x,p.y,20,1,'#dffcf2')}}
function bossbar(G){const b=G.boss,n=BOSSES[b.type].name,V=view,w=V.portrait?W-24:min(330,W-300),x=Math.round((W-w)/2),y=V.T+(V.portrait?42:8);txt(n,x,y,'#ffffff',{o:INK});const x0=x+tw(n)+8,q=w-tw(n)-8;rect(x0-2,y+2,q+4,11,INK);rect(x0,y+4,q,7,'#4a3a40');rect(x0,y+4,q*max(0,b.hp/b.max),7,b.shield?'#737e8c':'#ffd23f');rect(x0,y+4,q*max(0,b.hp/b.max),2,b.shield?'#b4bcc0':'#fff2a0')}
function banner(b){const k=b.t>98?(110-b.t)/12:b.t<12?b.t/12:1,y=Math.round(H*.34),h=(b.boss?56:44)*k;c.save();c.beginPath();c.rect(0,y+28-h/2,W,h);c.clip();rect(0,y,W,58,b.boss?'#96253a':'#d93a36');for(let i=0;i<W;i+=12)for(const q of[0,1])rect(i+(q*6),(b.boss?y+q*3:y+6+q*3),6,3,'#fff8e4'),rect(i+(q*6),(b.boss?y+50+q*3:y+44+q*3),6,3,'#fff8e4');
 if(b.boss){txt(b.sub,W/2,y+9,'#ffd23f',{a:.5,f:'s'});txt(b.b,W/2,y+20,'#fff8e4',{a:.5,f:'b',k:2})}else{txt(b.a,W/2,y+15,'#ffd23f',{a:.5,f:'s'});txt(b.b,W/2,y+27,'#fff8e4',{a:.5,f:'b'})}c.restore()}
export const checker=(x,y,w,h,s=6)=>{for(let j=0;j*s<h;j++)for(let i=0;i*s<w;i++)rect(x+i*s,y+j*s,min(s,w-i*s),min(s,h-j*s),(i+j)%2?'#fff8e4':'#d93a36')};
// ---- 구석 정보. 판을 깔지 않고 전장 위에 바로 얹는다. 배달부가 가까이 오면 비켜 준다 ----
const O={o:INK};
const near=(G,x,y,w,h)=>G.p.alive&&G.p.x>x-24&&G.p.x<x+w+24&&G.p.y>y-26&&G.p.y<y+h+20;
const ghost=(G,x,y,w,h,fn)=>{const g=near(G,x,y,w,h);c.save();if(g)c.globalAlpha=.3;fn(g);c.restore()};
const key=(s,x,y)=>{const w=tw(s,'s')+6;rect(x,y-1,w,15,INK);rect(x+1,y,w-2,12,'#fff8e4');txt(s,x+w/2,y,'#4d1428',{f:'s',a:.5});return w};
export const pauseIcon=(x,y)=>{rect(x,y,24,22,INK);rect(x+1,y+1,22,20,'#fff8e4');rect(x+8,y+6,3,10,'#4d1428');rect(x+13,y+6,3,10,'#4d1428')};
function slot(G,app,i,x,y){const s=G.slots[i],m=G.mark===i;rect(x,y,26,26,m?'#ffd23f':INK);rect(x+2,y+2,22,22,'#4d1428');spr('i_'+s.k,x+13,y+13);for(let k=0;k<MAXLV;k++){rect(x+30+k*7,y+17,6,7,INK);rect(x+31+k*7,y+18,4,5,k<s.lv?'#ffd23f':'#5a4a50')}txt(WEAPONS[s.k].name,x+30,y+1,'#ffffff',O)}
function pad(app,x,y,s,ic,l,on,k,fn){app.btn(x,y,s,s,fn);const cx=x+s/2,cy=y+s/2;disc(cx,cy,s/2,INK);disc(cx,cy,s/2-2,on?'#fff8e4':'#6a5a5e');disc(cx,cy,s/2-4,on?'#4d1428':'#3a2a30');if(k!=null&&!on){const h=(s-8)*k;c.save();c.beginPath();c.rect(x,cy+s/2-4-h,s,h);c.clip();disc(cx,cy,s/2-4,'#1f6a60');c.restore()}spr(ic,cx,cy-6);txt(l,cx,cy+7,'#ffffff',{a:.5,f:'s',o:INK})}
export function hud(G,app){const V=view,l=V.L+8,r=W-V.R-8,tp=V.T+7,full=G.mu>=NEED_MU,star=G.star>0,t=G.t,touch=app.touch();
 // 글자가 배경 불빛에 묻히지 않게 위아래만 살짝 어둡게
 c.globalAlpha=.22;for(const h of[16,30,44]){rect(0,H-h,W,h,'#0a0f16');rect(0,0,W,h*.8,'#0a0f16')}c.globalAlpha=1;if(G.boss&&G.boss.mode!=='in'&&G.state==='play')bossbar(G);
 // 왼쪽 위: 매출과 진행
 const s=won(G.won);txt(s,l,tp-2,'#ffffff',{f:'b',k:V.portrait?1:2,o:INK});const y1=tp+(V.portrait?15:27);txt(`${G.stage+1}단계`,l,y1,'#ffd23f',{f:'s',o:INK});for(let i=0;i<7;i++){rect(l+32+i*8,y1+3,7,7,INK);rect(l+33+i*8,y1+4,5,5,i<G.wave?'#ffd23f':i===G.wave?(t%40<26?'#ffffff':'#ffd23f'):'#5a4a50')}
 // 오른쪽 위: 멈춤, 남은 배달차
 app.btn(r-34,tp-7,42,36,()=>app.pause());pauseIcon(r-24,tp-2);for(let i=0;i<min(5,G.lives);i++)spr('helmet',r-38-i*18,tp+9);if(G.lives>5)txt('+'+(G.lives-5),r-124,tp+3,'#ffffff',{a:1,o:INK,f:'b'});if(G.lives===0)txt('마지막!',r-32,tp+3,'#ffd23f',{a:1,o:INK,f:'b'});
 const bt=H-V.B-8;
 // 왼쪽 아래: 반반 무기
 if(V.portrait){slot(G,app,0,l,bt-62);slot(G,app,1,l,bt-30);app.btn(l-6,bt-68,84,68,()=>app.act('swap'))}
 else ghost(G,l,bt-44,184,44,()=>{c.globalAlpha*=.8;rect(l-3,bt-29,184,32,'#0a0f16');c.globalAlpha/=.8;slot(G,app,0,l,bt-26);slot(G,app,1,l+92,bt-26);if(touch)app.btn(l-4,bt-32,184,36,()=>app.act('swap'));const w=touch||app.mouse()?0:key('Shift',l,bt-42)+4;if(G.I.some(i=>i.k==='crate'))txt('노란 칸이 바뀝니다',l+w,bt-42,'#ffe08a',{f:'s',o:INK})});
 // 오른쪽 아래: 콜라와 무
 if(touch){const s=V.portrait?60:56,x=r-s,y=bt-s;pad(app,x,y,s,'mu',star?'무적!':full?'무적':`무 ${G.mu}/${NEED_MU}`,full&&t%30<22||star,G.mu/NEED_MU,()=>app.act('star'));pad(app,x-s-6,y,s,'cola',`콜라 ${G.cola}`,G.cola>0,null,()=>app.act('cola'));rect(x-s-6,y-8,s,5,INK);rect(x-s-5,y-7,(s-2)*G.drum/NEED_DRUM,3,'#ffb84a')}
 else{const x=r-158;ghost(G,x,bt-30,158,30,()=>{c.globalAlpha*=.8;rect(x-3,bt-29,164,32,'#0a0f16');c.globalAlpha/=.8;const m=app.mouse();
   spr('cola',x+8,bt-13);txt('×'+G.cola,x+18,bt-25,G.cola?'#ffffff':'#a89aa0',{f:'b',o:INK});key(m?'우클릭':'X',x+36,bt-24);rect(x+18,bt-8,42,6,INK);rect(x+19,bt-7,40*G.drum/NEED_DRUM,4,'#ffb84a');
   for(let i=0;i<10;i++){const X=x+84+(i%5)*13,Y=bt-19+floor(i/5)*13,on=star?i<G.star/33:i<G.mu;if(on)spr('mu',X,Y+(full?sin(t*.2+i)*1.5:0));else{rect(X-4,Y-4,9,9,INK);rect(X-3,Y-3,7,7,'#3a4a50')}}
   if(full&&t%40<28)txt('무적 준비!',x+110,bt-44,'#a4f5e2',{a:.5,f:'b',o:INK});key('C',x+144,bt-19)})}}
export {won,INK};
