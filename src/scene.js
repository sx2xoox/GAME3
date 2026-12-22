// 전투 화면과 양옆(모바일은 위아래) 가게 집기
import {c,spr,rect,disc,ring,line,txt,tw,img,view} from './gfx.js';
import {W,H,WEAPONS,ENEMIES,BOSSES,STAGES,NEED_DRUM,NEED_MU,MAXLV} from './data.js';
const {sin,cos,PI,min,max,floor,abs}=Math,INK='#24141f',won=n=>n.toLocaleString('ko-KR')+'원';
let scroll=0;
export function field(fn){c.save();c.beginPath();c.rect(view.fx,view.fy,W,H);c.clip();c.translate(view.fx,view.fy);fn();c.restore()}
export function backdrop(stage,wave,t,dim=.38){
 if(stage===0){const b=img('bg1'),goal=min(1,max(0,wave)/6);scroll+=(goal-scroll)*.006;if(wave<0)scroll=0;c.drawImage(b,0,-Math.round((1-scroll)*(b.height-H)))}
 else{const b=img(stage===1?'bg2':'bg3'),y=(t*(stage===1?.35:.55))%b.height;c.drawImage(b,0,Math.round(y));c.drawImage(b,0,Math.round(y)-b.height)}
 if(dim){c.globalAlpha=dim;rect(0,0,W,H,'#0c1016');c.globalAlpha=1}}
const TINT={f:['#ffffff','#f7efe0','#c9b7ac'],s:['#ffd23f','#f0922e','#b4bcc0'],r:['#ff7a62','#d93a36','#ffc266'],y:['#ffe67a','#ffd23f','#d9942a'],h:['#fff6da','#ffd23f'],c:['#d8f4f8','#a86a5a']};
export function battle(G,opt){const t=G.t;c.save();if(G.shake&&opt.shake){const s=G.shake;c.translate(Math.round((Math.random()-.5)*s),Math.round((Math.random()-.5)*s))}
 backdrop(G.stage,G.wave<0?-1:G.wave+(G.state==='play'?0:0),t);
 // 바닥에 깔리는 것
 for(const f of G.F){if(f.c==='splat'){const k=f.l/f.m;if(k<.35&&f.l%2)continue;disc(f.x,f.y,f.r*(1-k*.45),'#96253a');disc(f.x-1,f.y-1,f.r*(.86-k*.4),'#d93a36');disc(f.x-f.r*.3,f.y-f.r*.3,f.r*.16,'#ffb09a')}else if(f.c==='fried'&&(f.l>16||f.l%4<2))spr('fried',f.x,f.y,{a:.45})}
 // 예고선과 광선
 for(const z of G.zones){const w=z.w;if(z.t<z.warn){if(z.t%10<6){c.globalAlpha=.32;rect(z.x-w/2,z.y,w,H,'#ff5a4a');c.globalAlpha=1}rect(z.x-w/2,z.y,1,H,'#ff7a62');rect(z.x+w/2,z.y,1,H,'#ff7a62');for(let y=z.y+((t*2)%24);y<H;y+=24){line(z.x-4,y,z.x,y+4,'#ffd23f');line(z.x,y+4,z.x+4,y,'#ffd23f')}}
  else{const q=min(1,(z.t-z.warn)/5),p=q*w,cs=z.c==='lamp'?['#96253a','#ff4236','#ff9a7a','#ffe8dc']:['#6a1430','#e02a4a','#ff8a8a','#ffe4e0'];rect(z.x-p/2,z.y,p,H,cs[0]);rect(z.x-p*.42,z.y,p*.84,H,cs[1]);rect(z.x-p*.28+sin(t)*1,z.y,p*.56,H,cs[2]);rect(z.x-p*.12,z.y,p*.24,H,cs[3])}}
 for(const e of G.E){if(e.run&&e.run.t<58&&e.delay<=0){const y=e.run.y;if(e.run.t%12<8){c.globalAlpha=.28;rect(0,y-15,W,30,'#ff5a4a');c.globalAlpha=1}for(let x=(t*3)%30-30;x<W;x+=30){const X=e.side<0?x:W-x,s=e.side<0?1:-1;line(X,y-5,X+5*s,y,'#ffd23f',2);line(X+5*s,y,X,y+5,'#ffd23f',2)}}
  if(e.tell!=null&&e.boss&&t%10<7){c.globalAlpha=.3;rect(e.tell-30,e.y,60,H,'#ff5a4a');c.globalAlpha=1;for(let y=e.y+50+(t*3)%26;y<H;y+=26){line(e.tell-8,y,e.tell,y+8,'#ffd23f',2);line(e.tell,y+8,e.tell+8,y,'#ffd23f',2)}}
  if(e.aim&&e.y>0){const a=e.aim.a,l=430;if(!e.aim.lock||t%4<2)for(let i=12;i<l;i+=e.aim.lock?3:7)rect(e.x+cos(a)*i,e.y+6+sin(a)*i,2,2,e.aim.lock?'#ffffff':'#ff4a4a')}}
 for(const b of G.beams){const y=b.y+4;c.globalAlpha=.9;rect(b.x-b.w-1,0,b.w*2+2,y,'#d9942a');c.globalAlpha=1;rect(b.x-b.w,0,b.w*2,y,'#ffd23f');rect(b.x-b.w*.5,0,b.w,y,'#fff2a0');for(let i=0;i<9;i++){const yy=((i*43-t*7)%y+y)%y;rect(b.x+sin(i*7+t*.2)*b.w*.8,yy,2,2,'#ffffff')}disc(b.x,y-2,b.w+2,'#fff8e4')}
 for(const i of G.I){if(i.t>470&&i.t%6<3)continue;if(i.k==='crate'){const y=i.y+sin(i.t*.12)*2;if(i.t%30<15)ring(i.x,y,16,1,'#ffd23f');spr('p_crate',i.x,y);spr('i_'+i.w,i.x,y+1.5)}else if(i.k==='fire'||i.k==='helmet'){if(i.t%30<15)ring(i.x,i.y,14,1,'#ff7a62');spr('p_'+i.k,i.x,i.y)}else spr('p_'+i.k,i.x,i.y)}
 for(const e of G.E)enemy(G,e,t);
 for(const b of G.PB){if(b.k==='spat')spr('spat'+(floor(t/3)%4),b.x,b.y,b.big?{k:1.4}:undefined);else if(b.k==='flour'){spr('flour',b.x,b.y,b.l<6?{a:.5}:undefined)}else if(b.k==='onion'){line(b.x-b.vx*1.6,b.y-b.vy*1.6,b.x+b.vx,b.y+b.vy,'#1f4030',4);line(b.x-b.vx*1.5,b.y-b.vy*1.5,b.x+b.vx*.8,b.y+b.vy*.8,'#6fae45',2);rect(b.x+b.vx,b.y+b.vy,2,2,'#ffffff')}else spr(b.k,b.x,b.y)}
 for(const a of G.arcs)if(a.c==='volt')for(let i=1;i<a.p.length;i++){const[x0,y0]=a.p[i-1],[x1,y1]=a.p[i];let px=x0,py=y0;for(let k=1;k<=6;k++){const q=k/6,j=k<6?(Math.random()-.5)*14:0,nx=x0+(x1-x0)*q+j,ny=y0+(y1-y0)*q+j*.4;line(px,py,nx,ny,'#3fa8d8',3);line(px,py,nx,ny,'#e8fcff',1);px=nx;py=ny}}else{const[[x0,y0],[x1,y1]]=a.p;for(let k=0;k<8;k++){const q=(k/8+t*.03)%1;rect(x0+(x1-x0)*q-1,y0+(y1-y0)*q-1,3,1,'#8be08a');rect(x0+(x1-x0)*q,y0+(y1-y0)*q-2,1,3,'#8be08a')}}
 player(G,t);
 for(const b of G.EB){let n=b.s;if(n==='begg'&&b.t>(b.fuse||99)-34&&b.t%6<3)n='begg1';if(n==='feather'){const a=Math.atan2(b.vy,b.vx);c.save();c.translate(Math.round(b.x),Math.round(b.y));c.rotate(Math.round((a-PI/2)/(PI/8))*(PI/8));spr(n,0,0);c.restore()}else spr(n,b.x,b.y+(b.egg?0:0))}
 for(const f of G.F){if('splat fried'.includes(f.c))continue;const k=f.l/f.m;if(f.c==='pop'){const r=f.r*(1.1-k*.6);ring(f.x,f.y,r,k>.5?3:2,k>.5?'#fff8e4':'#ffd23f');if(k>.6)for(let i=0;i<8;i++){const a=i*PI/4+f.x;line(f.x+cos(a)*r*.5,f.y+sin(a)*r*.5,f.x+cos(a)*r*1.25,f.y+sin(a)*r*1.25,'#fff8e4',2)}}
  else if(f.c==='wave'){const r=(1-k)*300;ring(f.x,f.y,r,4,'#d8f4f8');ring(f.x,f.y,r*.9,3,'#a86a5a')}else if(f.c==='pot'){rect(f.x-7,f.y-3,14,7,INK);rect(f.x-6,f.y-2,12,5,'#ffd84a');rect(f.x-6,f.y-2,12,1,'#fff8c4')}
  else{const P=TINT[f.c]||TINT.f,s=k>.6?3:k>.25?2:1;rect(f.x,f.y,f.c==='f'?s+1:s,f.c==='f'?max(1,s-1):s,P[floor(f.r*7)%P.length])}}
 for(const q of G.TX)txt(q.s,q.x,q.y-6-(q.l>44?(50-q.l):0),q.c,{a:.5,o:INK,f:q.s.length>6?'s':'b'});
 c.restore();
 if(G.flash&&opt.shake){c.globalAlpha=min(.6,G.flash*.09);rect(0,0,W,H,'#fff6da');c.globalAlpha=1}
 if(G.boss&&G.boss.mode!=='in'&&G.state==='play')bossbar(G);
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
function bossbar(G){const b=G.boss,n=BOSSES[b.type].name;rect(28,6,W-56,17,INK);rect(29,7,W-58,15,'#fff8e4');txt(n,34,8,'#4d1428',{f:'s'});const x=36+tw(n,'s'),w=W-40-x;rect(x,11,w,7,INK);rect(x+1,12,w-2,5,'#c9b7ac');rect(x+1,12,(w-2)*max(0,b.hp/b.max),5,b.shield?'#737e8c':'#d93a36');rect(x+1,12,(w-2)*max(0,b.hp/b.max),1,b.shield?'#b4bcc0':'#ff7a62')}
function banner(b){const k=b.t>98?(110-b.t)/12:b.t<12?b.t/12:1,y=124,h=(b.boss?56:44)*k;c.save();c.beginPath();c.rect(0,y+28-h/2,W,h);c.clip();rect(0,y,W,58,b.boss?'#96253a':'#d93a36');for(let i=0;i<W;i+=12)for(const q of[0,1])rect(i+(q*6),(b.boss?y+q*3:y+6+q*3),6,3,'#fff8e4'),rect(i+(q*6),(b.boss?y+50+q*3:y+44+q*3),6,3,'#fff8e4');
 if(b.boss){txt(b.sub,W/2,y+9,'#ffd23f',{a:.5,f:'s'});txt(b.b,W/2,y+20,'#fff8e4',{a:.5,f:'b',k:2})}else{txt(b.a,W/2,y+15,'#ffd23f',{a:.5,f:'s'});txt(b.b,W/2,y+27,'#fff8e4',{a:.5,f:'b'})}c.restore()}
// ---- 가게 집기: 메뉴판과 영수증 ----
const checker=(x,y,w,h,s=6)=>{for(let j=0;j*s<h;j++)for(let i=0;i*s<w;i++)rect(x+i*s,y+j*s,min(s,w-i*s),min(s,h-j*s),(i+j)%2?'#fff8e4':'#d93a36')};
function slot(G,i,x,y,w,narrow){const s=G.slots[i],m=G.mark===i;rect(x,y,w,narrow?30:44,m?'#4d1428':'#b87a24');rect(x+1,y+1,w-2,narrow?28:42,'#fff2a0');rect(x+3,y+(narrow?5:4),20,20,'#4d1428');spr('i_'+s.k,x+13,y+(narrow?15:14));txt(WEAPONS[s.k].name,x+27,y+4,'#4d1428');for(let k=0;k<MAXLV;k++){rect(x+27+k*8,y+19,7,5,'#4d1428');if(k<s.lv)rect(x+28+k*8,y+20,5,3,'#d93a36')}if(!narrow)txt(m?'다음에 바뀜':'유지',x+w/2,y+28,m?'#d93a36':'#6d3a1a',{f:'s',a:.5})}
export function housing(G,app){const V=view;
 if(V.portrait){rect(0,0,V.W,V.fy,'#96253a');checker(0,V.fy-6,V.W,6,6);const by=V.fy+H,bh=V.H-by;rect(0,by,V.W,bh,'#e8b03a');checker(0,by,V.W,6,6);
  if(!G){txt('반반치킨 1호점',V.W/2,14,'#ffd23f',{a:.5,f:'b'});if(bh>54){txt('신메뉴 무적',V.W/2,by+bh/2-22,'#4d1428',{a:.5,f:'b',k:2});txt('치킨무 10개를 모으면 켜집니다',V.W/2,by+bh/2+14,'#6d3630',{a:.5,f:'s'})}return}
  txt(won(G.won),8,6,'#ffd23f',{f:'b'});txt(`${G.stage+1}단계 ${max(1,G.wave+1)}/7`,8,21,'#ffd3c8',{f:'s'});for(let i=0;i<min(5,G.lives);i++)spr('helmet',V.W-52-i*15,18,{k:.8});app.btn(V.W-36,4,30,28,()=>app.pause());rect(V.W-34,6,26,24,'#4d1428');rect(V.W-26,12,4,12,'#fff8e4');rect(V.W-19,12,4,12,'#fff8e4');
  const big=bh>128,sh=big?47:33,tot=big?100:63,y=by+6+max(0,floor((bh-6-tot)/2)),sw=big?96:84,bs=big?74:min(60,bh-14),cx=V.W-bs*2-14;slot(G,0,6,y,sw,!big);slot(G,1,6,y+sh,sw,!big);app.btn(6,y,sw,sh*2,()=>app.act('swap'));
  pad(app,cx,y,bs,'cola',G.cola+'병','콜라',G.cola>0,()=>app.act('cola'));pad(app,cx+bs+8,y,bs,'mu',G.star>0?'켜짐':G.mu+'/'+NEED_MU,'무적',G.mu>=NEED_MU,()=>app.act('star'));
  if(big){rect(cx,y+bs+5,bs*2+8,14,'#4d1428');rect(cx+1,y+bs+6,(bs*2+6)*G.drum/NEED_DRUM,12,'#b85a24');txt(`닭다리 ${G.drum}/${NEED_DRUM}`,cx+bs+4,y+bs+6,'#fff8e4',{f:'s',a:.5})}return}
 // 왼쪽: 벽걸이 메뉴판
 rect(0,0,105,H,'#96253a');rect(375,0,105,H,'#96253a');for(let y=0;y<H;y+=12)for(const x0 of[0,375])for(let x=0;x<105;x+=24)rect(x0+x+(y%24?12:0),y,11,11,'#a22c3e');rect(102,0,3,H,'#4d1428');rect(375,0,3,H,'#4d1428');
 rect(6,6,92,H-12,'#4d1428');rect(8,8,88,H-16,'#ffd23f');checker(8,8,88,6,6);checker(8,H-14,88,6,6);
 txt(G?'지금 메뉴':'오늘의 메뉴',52,19,'#4d1428',{a:.5,f:'b'});rect(14,34,76,1,'#4d1428');
 if(G){txt('왼쪽 반',52,38,'#6d3630',{f:'s',a:.5});slot(G,0,11,51,82);txt('오른쪽 반',52,100,'#6d3630',{f:'s',a:.5});slot(G,1,11,113,82);
  rect(14,164,76,1,'#4d1428');if(app.touch()){app.btn(11,51,82,108,()=>app.act('swap'));pad(app,20,170,64,'cola',G.cola+'병','콜라',G.cola>0,()=>app.act('cola'));pad(app,20,240,64,'mu',G.star>0?'켜짐':G.mu+'/'+NEED_MU,'무적',G.mu>=NEED_MU,()=>app.act('star'));app.btn(20,310,64,26,()=>app.pause());rect(20,310,64,24,'#4d1428');txt('멈춤',52,315,'#fff8e4',{a:.5})}else app.keys().forEach(([k,v],i)=>{const y=176+i*20;rect(12,y,38,15,'#4d1428');rect(12,y,38,13,'#fff8e4');txt(k,31,y+1,'#4d1428',{f:'s',a:.5});txt(v,55,y+1,'#4d1428',{f:'s'})})}
 else Object.entries(WEAPONS).forEach(([k,w],i)=>{const y=42+i*37;rect(12,y,22,22,'#4d1428');spr('i_'+k,23,y+11);txt(w.name,38,y+4,'#4d1428');rect(12,y+28,80,1,'#d9942a')});
 // 오른쪽: 영수증
 const x=384,w=88;rect(x-2,10,w+4,6,'#4d1428');rect(x,13,w,H-34,'#fff8e4');for(let i=0;i<w;i+=8){rect(x+i,H-21,4,4,'#fff8e4')}rect(x,13,w,2,'#c9b7ac');const m=x+w/2,L=x+6,R=x+w-6,T='#3a2a30',dash=y=>{for(let i=L;i<R;i+=5)rect(i,y,3,1,'#b8a08a')};
 txt(G?'영수증':'매출 장부',m,20,T,{a:.5,f:'b'});dash(36);
 if(!G){txt('최고 매출',m,42,'#6d4a3e',{a:.5,f:'s'});['mild','mid','hot'].forEach((d,i)=>{const y=60+i*36;txt(['순한맛','보통맛','매운맛'][i],L,y,T,{f:'s'});txt(app.save.best[d]?won(app.save.best[d]):'기록 없음',R,y+13,app.save.best[d]?'#d93a36':'#6d4a3e',{f:'s',a:1})});dash(172);txt('배달 완료',L,178,T,{f:'s'});txt(app.save.clears+'번',R,191,T,{a:1,f:'s'});dash(208);txt('도감',L,214,T,{f:'s'});txt(app.save.seen.length+'/14',R,227,T,{a:1,f:'s'});dash(244);txt('무를 꼭',m,256,'#d93a36',{a:.5});txt('확인하세요',m,271,'#d93a36',{a:.5});for(let i=0;i<30;i++)rect(L+3+i*2.4,296,i*7%3?1:2,20,T);return}
 txt('매출',L,41,'#6d4a3e',{f:'s'});txt(won(G.won),R,53,'#d93a36',{a:1,f:'b'});txt('최고',L,68,'#6d4a3e',{f:'s'});txt(won(max(G.won,app.save.best[G.diff]||0)),R,80,T,{a:1,f:'s'});dash(95);
 txt(`${G.stage+1}단계`,L,100,T,{f:'s'});txt(`${max(1,G.wave+1)}/7`,R,100,T,{a:1,f:'s'});for(let i=0;i<7;i++)rect(L+i*11,114,9,5,i<G.wave?'#d93a36':i===G.wave?'#ffd23f':'#d8c8b8');dash(125);
 txt('배달차',L,130,T,{f:'s'});for(let i=0;i<min(4,G.lives);i++)spr('helmet',L+9+i*19,152);if(G.lives>4)txt('+'+(G.lives-4),R,144,T,{a:1,f:'s'});if(!G.lives)txt('마지막!',m,146,'#d93a36',{a:.5,f:'s'});dash(166);
 txt('콜라',L,171,T,{f:'s'});for(let i=0;i<min(5,G.cola);i++)spr('cola',L+7+i*15,196);txt(`닭다리 ${G.drum}/${NEED_DRUM}`,L,211,'#6d4a3e',{f:'s'});rect(L,224,w-12,6,T);rect(L+1,225,(w-14)*G.drum/NEED_DRUM,4,'#d98032');dash(236);
 const full=G.mu>=NEED_MU;txt(G.star>0?'무적!':full?'무적 준비 완료':'무적까지 무',L,241,full||G.star>0?'#d93a36':T,{f:'s'});for(let i=0;i<10;i++){const X=L+7+(i%5)*15,Y=264+floor(i/5)*15;rect(X-6,Y-6,12,12,'#e8d8c0');if(i<G.mu||G.star>0&&i<G.star/33)spr('mu',X,Y+(full?sin(G.t*.2+i)*1.5:0))}dash(292);txt(DN[G.diff],m,300,T,{a:.5,f:'s'});txt(G.state==='over'?'영업 종료':G.endless?`심야 ${G.loop+1}회차`:'정상 영업중',m,315,'#6d4a3e',{a:.5,f:'s'})}
const DN={mild:'순한맛',mid:'보통맛',hot:'매운맛'};
function pad(app,x,y,s,ic,n,l,on,fn,k){app.btn(x,y,s,s,fn);rect(x,y+3,s,s-3,'#4d1428');rect(x,y,s,s-3,on?'#d93a36':'#8a5a44');rect(x+2,y+2,s-4,s-7,on?'#ff7a62':'#a8765a');rect(x+3,y+4,s-6,s-10,on?'#d93a36':'#8a5a44');if(s>44){spr(ic,x+s/2,y+s*.28);txt(l,x+s/2,y+s*.48,'#fff8e4',{a:.5,f:'b'});txt(n,x+s/2,y+s*.7,'#ffe08a',{a:.5,f:'s'})}else{txt(l,x+s/2,y+s*.12,'#fff8e4',{a:.5,f:'b'});txt(n,x+s/2,y+s*.48,'#ffe08a',{a:.5,f:'s'})}}
export {won,checker,INK};
