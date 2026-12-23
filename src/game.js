// 게임 규칙. 화면·소리와 무관하게 1틱(1/60초)씩 돈다.
import {W,H,TOP,FLOOR,WX,K,WEAPONS,WKEYS,DPS,MAXLV,ENEMIES,BOSSES,DIFF,STAGES,NEED_DRUM,NEED_MU} from './data.js';
import {updateBoss,bossBoxes} from './bosses.js';
const {sin,cos,atan2,hypot,PI,min,max,abs,floor}=Math;
export const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const ease=p=>1-(1-p)**3;
export function newGame({pair=['chop','flour'],diff='mid',stage=0,endless=false,rnd=Math.random}={}){
 const D=DIFF[diff];
 const G={t:0,rnd,diff,D,stage,wave:-1,endless,loop:0,state:'inter',st:70,won:0,lives:D.lives,cola:2,drum:0,mu:0,star:0,
  slots:pair.map(k=>({k,lv:min(MAXLV,1+stage),cd:0})),mark:0,p:{x:W/2,y:FLOOR-30,vx:0,inv:120,dead:0,alive:true},
  E:[],EB:[],PB:[],I:[],F:[],TX:[],beams:[],arcs:[],zones:[],queue:[],shake:0,stop:0,flash:0,kills:0,crateIn:7,
  stat:{shots:0,kills:0,drum:0,mu:0,lost:0,t:0},total:{kills:0,drum:0,mu:0,lost:0,t:0},ev:[],boss:null,banner:null,seen:new Set()};
 return G}
export const sfx=(G,n,x)=>G.ev.push([n,x??W/2]);
const rate=G=>G.D.rate*(1+G.loop*.3),spd=G=>G.D.spd*(1+G.loop*.08);
export function shot(G,s,x,y,vx,vy,o={}){if(G.EB.length>340)return;const k=o.raw?1:spd(G);G.EB.push({s,x,y,vx:vx*k,vy:vy*k,r:3,t:0,...o})}
export function aim(G,x,y,v,off=0){const a=atan2(G.p.y-y,G.p.x-x)+off;return[cos(a)*v,sin(a)*v]}
export function puff(G,x,y,n,c,v=2,life=26){for(let i=0;i<n&&G.F.length<420;i++){const a=G.rnd()*PI*2,s=v*(.3+G.rnd());G.F.push({x,y,vx:cos(a)*s,vy:sin(a)*s-.5,c,l:life*(.6+G.rnd()*.7),g:c==='f'?.03:.07,m:life,r:G.rnd()*6})}}
export const text=(G,x,y,s,c='#ffffff')=>G.TX.push({x,y,s,c,l:50});
const item=(G,k,x,y,o={})=>G.I.push({k,x,y,vx:(G.rnd()-.5)*1.6,vy:-1.8-G.rnd(),t:0,...o});

// ---- 웨이브 ----
function spawnWave(G){
 const w=STAGES[G.stage].waves[G.wave];G.banner={a:`${G.stage+1}단계 ${G.wave+1}/7`,b:w.t,t:110,boss:!!w.boss};
 if(w.boss){const b=BOSSES[w.boss];G.boss={type:w.boss,boss:1,x:W/2,y:-70,t:0,hp:b.hp*G.D.hp*(1+G.loop*.35),flash:0,ph:0,at:0,mode:'in',hw:40,hh:36,delay:0,burn:0};G.boss.max=G.boss.hp;G.E.push(G.boss);G.banner.sub=b.title;sfx(G,'warn');
  if(w.boss==='bossb')for(const s of[-1,1])G.E.push({type:'cage',side:s,x:W/2,y:-70,t:0,hp:260*G.D.hp,max:260*G.D.hp,hw:18,hh:18,flash:0,delay:0,burn:0});return}
 G.more=w.r||null;G.wt=0;group(G,w.g)}
// 넓은 전장이면 무리도 커지고 넓게 선다
const widen=q=>{if(!K)return q;const more=q.n>=5&&q.form!=='run',n=more?Math.round(q.n*(1+.45*K)):q.n;return{...q,n,cols:q.cols&&more?Math.ceil(q.cols*(1+.45*K)):q.cols,sx:q.sx&&q.sx*(1+(WX-1)*.8)}};
const group=(G,g)=>{for(const q0 of g){const q=widen(q0);for(let i=0;i<q.n;i++)G.E.push(mk(G,q.e,q,i))}};
export function mk(G,type,q,i){
 const d=ENEMIES[type],hp=d.hp*G.D.hp*(1+G.stage*.5+G.loop*.5);
 return{type,x:-99,y:-99,hp,max:hp,armor:d.armor?d.armor*(1+G.stage*.4):0,hw:d.hw,hh:d.hh,t:0,flash:0,burn:0,q,i,ox:0,oy:0,cd:60+G.rnd()*200,delay:(q.at||0)+(q.form==='grid'||q.form==='arc'?i*4:q.form==='ring'?0:i*(q.gap||16)),side:i%2?1:-1}}
function formPos(G,e){
 const{q,i,t}=e,n=q.n,low=clamp((G.wt-1500)*.045,0,90);let x,y,p=min(1,t/75),k=ease(p);
 switch(q.form){
 case'grid':{const c=q.cols,r=floor(i/c),m=min(c,n-r*c),sx=q.sx||min(34+16*K,220*WX/c);const tx=W/2+(i%c-(m-1)/2)*sx+sin(G.t/80)*14,ty=q.y+r*32+sin(G.t/38+i)*2+low;const fx=r%2?W+40:-40;x=fx+(tx-fx)*k;y=-30+(ty+30)*k+sin(p*PI)*46;break}
 case'arc':{const u=n>1?i/(n-1)-.5:0,tx=W/2+u*206*WX+sin(G.t/70)*12,ty=q.y+u*u*(136-30*K)+sin(G.t/33+i)*2+low;x=W/2+(tx-W/2)*k;y=-40+(ty+40)*k;break}
 case'ring':{const a=i/n*PI*2+G.t*.013*(q.rev?-1:1),r=q.r*(1+(1-k)*2);x=W/2+sin(G.t/110)*24*WX+cos(a)*r*(1+(WX-1)*.8);y=112+low*.6+sin(a)*r*.72-(1-k)*120;break}
 case'eight':{const u=t*.021*(1-.35*K);x=W/2+sin(u)*112*WX;y=(p<1?-40*(1-k):0)+92+sin(u*2)*48;break}
 case'snake':{const u=t*1.15;x=W/2+sin(u*.028*(1-.4*K))*112*WX;y=-20+(u*.55)%(H+50);break}
 case'fall':{if(e.fx===undefined)e.fx=20+G.rnd()*(W-40);x=e.fx+sin(t*.05+i)*16;y=-16+t*1.35*spd(G);break}
 default:x=e.x;y=e.y}
 return[x,y+(q.form==='fall'?0:q.form==='snake'?TOP*min(1,t/50):TOP)]}
function behave(G,e){
 const r=rate(G),hold=e.t>80;
 if(e.type==='ostrich')return ostrich(G,e);
 if(e.act){dive(G,e);return}
 const[x,y]=formPos(G,e);e.ox*=.94;e.oy*=.94;e.x=x+e.ox;e.y=y+e.oy;
 if(e.q.form==='fall'){if(e.y>H+16){e.hp=0;e.gone=1}return}
 if(!hold||!G.p.alive||e.y<10||e.y>H*.62)return;
 e.cd-=r;const crowd=min(1,9*(1+K)/max(1,G.E.length));
 switch(e.type){
 case'hen':case'pot':if(G.rnd()<.0052*r*crowd){shot(G,'egg',e.x,e.y+10,0,1.7,{egg:1});sfx(G,'lay',e.x)}break;
 case'fat':if(e.cd<0){e.cd=110;for(const s of[-1,1])shot(G,'egg',e.x+s*8,e.y+16,s*.45,1.6,{egg:1});sfx(G,'lay',e.x)}break;
 case'fighter':if(e.cd<0){e.cd=170+G.rnd()*220;e.act={m:'shake',t:0}}break;
 case'bomber':if(e.cd<0){e.cd=190+G.rnd()*120;shot(G,'begg',e.x,e.y+12,0,1.15,{r:6,fuse:75+G.rnd()*50});sfx(G,'lay',e.x)}break;
 case'duck':if(e.aim){if(--e.aim.t===12){e.aim.lock=1}if(!e.aim.lock)e.aim.a=atan2(G.p.y-e.y,G.p.x-e.x);if(e.aim.t<=0){shot(G,'feather',e.x,e.y+6,cos(e.aim.a)*4.6,sin(e.aim.a)*4.6);sfx(G,'snipe',e.x);e.aim=null;e.cd=150+G.rnd()*160}}else if(e.cd<0){e.aim={t:52,a:0};sfx(G,'lock',e.x)}break;
 case'silkie':if(e.fade){e.fade++;if(e.fade===22){const nx=clamp(e.x+(G.rnd()<.5?-1:1)*(50+G.rnd()*50),22,W-22),ny=clamp(e.y+(G.rnd()-.3)*60,TOP+30,TOP+170);e.ox+=nx-e.x;e.oy+=ny-e.y}if(e.fade===40)for(const o of[-.24,0,.24])shot(G,'feather',e.x,e.y+6,...aim(G,e.x,e.y,2,o));if(e.fade>44){e.fade=0;e.cd=130+G.rnd()*150}if(e.fade>20&&e.fade<44){e.ox/=.94;e.oy/=.94}}else if(e.cd<0){e.fade=1;sfx(G,'fade',e.x)}break;
 case'turkey':if(e.cd<26&&e.cd>0)e.tell=1;if(e.cd<0){e.tell=0;e.cd=120+G.rnd()*70;for(let k=-3;k<=3;k++)shot(G,'corn',e.x,e.y+8,sin(k*.2)*1.9,cos(k*.2)*1.9);sfx(G,'fan',e.x)}break;
 case'doctor':if(e.cd<0){e.cd=55;let b=null;for(const o of G.E)if(o!==e&&o.hp<o.max&&o.y>0&&!o.boss&&(!b||o.hp/o.max<b.hp/b.max))b=o;if(b){b.hp=min(b.max,b.hp+7);G.arcs.push({p:[[e.x,e.y],[b.x,b.y]],c:'heal',l:16});text(G,b.x,b.y-14,'+','#8be08a');sfx(G,'heal',e.x)}}break}}
function dive(G,e){const a=e.act;a.t++;
 if(a.m==='shake'){const[x,y]=formPos(G,e);e.x=x+(a.t%4<2?-1:1)*1.5;e.y=y;if(a.t>32){a.m='go';a.t=0;[a.vx,a.vy]=aim(G,e.x,e.y,3.3*spd(G));if(a.vy<1.6)a.vy=1.6;sfx(G,'dive',e.x)}}
 else{e.x+=a.vx;e.y+=a.vy;a.vx+=clamp(G.p.x-e.x,-1,1)*.03;if(e.y>H+24||e.x<-30||e.x>W+30){e.act=null;const[x,y]=formPos(G,e);e.ox=0;e.oy=-30-y;}}}
function ostrich(G,e){
 if(!e.run){e.run={t:0,n:(e.run_n||0),y:clamp(G.p.y+(G.rnd()-.5)*30,150,FLOOR-14)};e.y=e.run.y;e.x=-99;sfx(G,'warn2')}
 const r=e.run;r.t++;if(r.t<58)return;if(r.t===58){e.x=e.side<0?-30:W+30;sfx(G,'run',e.x)}
 e.x+=-e.side*(4.1+1.6*K)*spd(G);e.y=r.y+sin(r.t*.4)*2;if(e.x<-34||e.x>W+34){e.run_n=(e.run_n||0)+1;e.side*=-1;e.run=null;e.x=-99;e.delay=40;if(e.run_n>=5){e.hp=0;e.gone=1}}}

// ---- 피해 ----
export function hurt(G,e,d,x,y,quiet){
 if(e.hp<=0||e.delay>0||e.shield||e.fade>20&&e.fade<40||e.mode==='in'||e.dying)return false;
 e.flash=3;
 if(e.armor>0){e.armor-=d;if(e.armor<=0){sfx(G,'clang',e.x);G.F.push({x:e.x,y:e.y-12,vx:(G.rnd()-.5)*3,vy:-3,c:'pot',l:60,m:60,g:.14,r:0});G.stop=max(G.stop,2)}else if(!quiet)sfx(G,'tink',e.x);return true}
 e.hp-=d;if(!quiet&&G.F.length<300)puff(G,x??e.x,y??e.y,1,'h',1.4,10);
 if(e.hp<=0)die(G,e);else if(!quiet)sfx(G,'hit',e.x);
 return true}
function die(G,e){
 if(e.boss){e.dying=1;e.hp=1;e.at=0;G.EB.length=0;G.zones.length=0;G.stop=14;G.shake=12;for(const o of G.E)if(o!==e&&!o.boss){o.hp=0;puff(G,o.x,o.y,8,'f')}sfx(G,'bossdie');return}
 e.hp=0;const d=ENEMIES[e.type],big=e.hw>14;
 if(e.type==='cage'){G.stop=8;G.shake=8;puff(G,e.x,e.y,26,'f',3);puff(G,e.x,e.y,12,'s',2);sfx(G,'boom',e.x);G.won+=5000;text(G,e.x,e.y,'철거!','#ffd23f');for(let i=0;i<4;i++)item(G,'drum',e.x,e.y);item(G,'fire',e.x,e.y);return}
 G.stat.kills++;G.kills++;const w=round100(d.won*G.D.won);G.won+=w;
 G.stop=max(G.stop,big?5:e.type==='chick'?0:2);G.shake=max(G.shake,big?6:1.6);puff(G,e.x,e.y,big?18:e.type==='chick'?4:8,'f',big?2.8:2);G.F.push({x:e.x,y:e.y,vx:0,vy:0,c:'pop',l:12,m:12,g:0,r:big?26:16});sfx(G,big?'bigpop':'pop',e.x);
 if(big)text(G,e.x,e.y-8,w.toLocaleString('ko-KR')+'원','#ffd23f');
 if(e.type==='fat')for(let i=0;i<5;i++){const c=mk(G,'chick',{form:'fall',n:5},i);c.fx=clamp(e.x+(i-2)*16,16,W-16);c.t=(e.y+16)/1.35/spd(G);c.x=e.x;c.y=e.y;G.E.push(c)}
 const n=big?4:G.rnd()<(e.type==='chick'?.16:.42)?1:0;for(let i=0;i<n;i++)item(G,G.rnd()<.75?'drum':'wingp',e.x,e.y);
 if(G.rnd()<(big?.7:e.type==='chick'?.09:.2))item(G,'mu',e.x,e.y);
 if(e.type!=='chick'||G.rnd()<.4)G.crateIn--;if(G.crateIn<=0){G.crateIn=13+G.stage*2;dropCrate(G,e.x,e.y)}}
const round100=v=>Math.round(v/10)*10;
function dropCrate(G,x,y){G.cr=(G.cr||0)+1;if(G.cr%3===0){item(G,'fire',x,y,{vx:0});return}
 const have=G.slots.map(s=>s.k);let k=G.rnd()<.4?have[floor(G.rnd()*2)]:WKEYS[floor(G.rnd()*8)];item(G,'crate',x,y,{w:k,vx:0})}
export function kill(G){const p=G.p;if(!p.alive||p.inv>0||G.star>0||G.state==='clear')return;
 p.alive=false;p.dead=95;G.lives--;G.stat.lost++;G.stop=16;G.shake=11;G.flash=5;puff(G,p.x,p.y,24,'s',3.2,36);puff(G,p.x,p.y,16,'r',2.6,36);sfx(G,'die',p.x);
 for(const s of G.slots)s.lv=max(1,s.lv-1);G.EB=G.EB.filter(b=>hypot(b.x-p.x,b.y-p.y)>70)}
export function useCola(G){if(!G.p.alive||G.cola<=0||G.state==='over')return;G.cola--;G.flash=7;G.shake=10;G.stop=6;sfx(G,'cola');G.F.push({x:G.p.x,y:G.p.y,vx:0,vy:0,c:'wave',l:36,m:36,g:0,r:0});
 for(const b of G.EB)if(G.I.length<60&&G.rnd()<.25)item(G,'drum',b.x,b.y);else puff(G,b.x,b.y,1,'c');G.EB.length=0;for(const e of[...G.E])if(e.y>-10)hurt(G,e,e.boss?130:70)}
export function useStar(G){if(G.mu<NEED_MU||G.star>0||!G.p.alive)return;G.mu=0;G.star=330;sfx(G,'star');text(G,G.p.x,G.p.y-26,'무적!','#dffcf2')}
export function swapMark(G){G.mark^=1;sfx(G,'swap')}

// ---- 무기 ----
function target(G,x,y,far=999){let b=null,m=far;for(const e of G.E){if(e.delay>0||e.hp<=0||e.y<-5||e.y>H||e.shield||e.fade>20||e.mode==='in'||e.x<-10||e.x>W+10)continue;const d=hypot(e.x-x,e.y-y);if(d<m&&!(e.y>y+30)){m=d;b=e}}return b}
function fire(G,s,side){
 const w=WEAPONS[s.k],lv=s.lv,dps=DPS[lv-1]*w.f,x=G.p.x+side*6,y=G.p.y-16;const B=(o)=>G.PB.push({k:s.k,x,y,vx:0,vy:0,r:4,l:120,hit:null,...o});
 switch(s.k){
 case'chop':{s.cd=6;const n=lv>=5?3:lv>=3?2:1,d=dps*.1/n;for(let i=0;i<n;i++)B({x:x+(i-(n-1)/2)*7,vy:-7.6,d,r:3,pierce:lv>=4?1:0});sfx(G,'s_chop',x);break}
 case'flour':{s.cd=24;const n=5+lv,d=dps*.4/n;for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.075+(G.rnd()-.5)*.05,v=5.4+G.rnd()*1.4;B({vx:sin(a)*v,vy:-cos(a)*v,d,l:24+lv*2,r:3})}sfx(G,'s_flour',x);break}
 case'sauce':s.cd=38;B({vy:-3.8,vx:side*.1,d:dps*.63,r:6,blast:22+lv*4});sfx(G,'s_sauce',x);break;
 case'beer':{const w2=3+lv*1.3;G.beams.push({x,y,w:w2,side});if(G.t%4===0)for(const e of G.E)if(e.y<y&&e.y>-20&&boxes(e).some(b=>abs(b.x-x)<b.w+w2))hurt(G,e,dps*.0667,x+(G.rnd()-.5)*8,e.y+e.hh*.6,G.t%12!==0);if(G.t%8===0)sfx(G,'s_beer',x);break}
 case'tteok':{s.cd=26;const n=lv>=4?2:1;for(let i=0;i<n;i++)B({vx:side*(.35+i*1.3)+(G.rnd()-.5)*.8,vy:-5,d:dps*.433/n,r:5,l:230,bounce:3+lv});sfx(G,'s_tteok',x);break}
 case'onion':{s.cd=16;const n=lv>=5?3:lv>=3?2:1;for(let i=0;i<n;i++)B({vx:side*1.6+(i-(n-1)/2)*2.2,vy:-3,d:dps*.267/n,r:4,l:110});sfx(G,'s_onion',x);break}
 case'spat':s.cd=44;B({vy:-6.4,d:dps*.5,r:9+lv,l:200,side,hit:new Set,big:lv>=4});sfx(G,'s_spat',x);break;
 case'volt':{s.cd=20;let e=target(G,x,y,215);if(!e){s.cd=6;break}const pts=[[x,y]],hit=new Set,n=1+lv;let d=dps*.333;for(let i=0;i<n&&e;i++){hit.add(e);pts.push([e.x,e.y]);hurt(G,e,d);d*=.85;let b=null,m=78;for(const o of G.E)if(!hit.has(o)&&o.delay<=0&&o.hp>0&&o.y>0&&o.x>0&&o.x<W){const q=hypot(o.x-e.x,o.y-e.y);if(q<m){m=q;b=o}}e=b}G.arcs.push({p:pts,c:'volt',l:7});sfx(G,'s_volt',x)}}}
export const boxes=e=>e.boss?bossBoxes(e):[{x:e.x,y:e.y,w:e.hw,h:e.hh}];
const touch=(e,x,y,r)=>boxes(e).find(b=>abs(b.x-x)<b.w+r&&abs(b.y-y)<b.h+r);
function bullets(G){
 for(const b of G.PB){b.l--;
  if(b.k==='onion'){if(!b.tg||b.tg.hp<=0||b.tg.shield)b.tg=target(G,b.x,b.y);if(b.tg){const a=atan2(b.tg.y-b.y,b.tg.x-b.x);b.vx+=cos(a)*.42;b.vy+=sin(a)*.42}const v=hypot(b.vx,b.vy);if(v>5.2){b.vx*=5.2/v;b.vy*=5.2/v}}
  if(b.k==='spat'){b.vy+=.13;if(b.vy>0){if(!b.back){b.back=1;b.hit.clear()}b.vx+=clamp(G.p.x-b.x,-1,1)*.12;b.vx*=.96;if(b.y>G.p.y-8)b.l=0}else b.vx=b.side*sin(b.l*.09)*1.4}
  b.x+=b.vx;b.y+=b.vy;
  if(b.k==='tteok'){if(b.x<5&&b.vx<0||b.x>W-5&&b.vx>0){b.vx*=-1;b.bounce--}if(b.y<5&&b.vy<0){b.vy*=-1;b.bounce--}if(b.bounce<0||b.y>H)b.l=0}
  if(b.x<-20||b.x>W+20||b.y<-20||b.y>H+20)b.l=0;if(b.l<=0)continue;
  for(const e of G.E){if(e.hp<=0||e.delay>0||e.y<-14)continue;const q=touch(e,b.x,b.y,b.r);if(!q||b.last===e||b.hit?.has(e))continue;
   if(e.fade>20&&e.fade<40)continue;
   if(e.shield){if(b.k!=='spat')b.l=0;puff(G,b.x,b.y,1,'s',1,8);sfx(G,'tink',b.x);break}
   if(b.blast){boom(G,b);break}
   hurt(G,e,b.d,b.x,b.y);
   if(b.k==='spat'){b.hit.add(e)}
   else if(b.k==='tteok'){b.bounce--;b.last=e;const dx=b.x-q.x,dy=b.y-q.y;if(abs(dx)/q.w>abs(dy)/q.h)b.vx=abs(b.vx||1)*Math.sign(dx||1);else b.vy=abs(b.vy)*Math.sign(dy||1);b.vx+=(G.rnd()-.5)*1.2;if(b.bounce<0)b.l=0}
   else if(b.pierce>0){b.pierce--;b.last=e}else b.l=0;
   break}}
 G.PB=G.PB.filter(b=>b.l>0)}
function boom(G,b){b.l=0;G.F.push({x:b.x,y:b.y,vx:0,vy:0,c:'splat',l:20,m:20,g:0,r:b.blast});puff(G,b.x,b.y,7,'r',2.2);sfx(G,'splat',b.x);for(const e of[...G.E])if(e.delay<=0&&touch(e,b.x,b.y,b.blast*.75)){if(hurt(G,e,b.d))e.burn=110}}
function enemyBullets(G){const p=G.p;
 for(const b of G.EB){b.t++;b.x+=b.vx;b.y+=b.vy;if(b.ay)b.vy+=b.ay;
  if(b.fuse&&b.t>b.fuse){b.dead=1;for(let i=0;i<8;i++){const a=i*PI/4+.39;shot(G,'shard',b.x,b.y,cos(a)*1.7,sin(a)*1.7)}puff(G,b.x,b.y,8,'y');sfx(G,'crack',b.x)}
  if(b.egg&&b.y>H-6){b.dead=1;sfx(G,'plop',b.x)}
  if(b.x<-20||b.x>W+20||b.y<-40||b.y>H+20)b.dead=1;
  if(!b.dead&&p.alive){const d=hypot(b.x-p.x,b.y-p.y);if(G.star>0&&d<24){b.dead=1;puff(G,b.x,b.y,2,'c')}else if(d<b.r+3.2&&p.inv<=0){b.dead=1;kill(G)}}}
 G.EB=G.EB.filter(b=>!b.dead)}
function items(G){const p=G.p;
 for(const i of G.I){i.t++;i.vy=min(i.vy+.055,i.k==='crate'||i.k==='fire'?.95:1.7);i.x+=i.vx;i.y+=i.vy;i.vx*=.985;if(i.x<13||i.x>W-13){i.vx*=-1;i.x=clamp(i.x,13,W-13)}
  // 상자와 소스는 배달부 쪽으로 천천히 흘러온다. 넓은 화면에서 놓치지 않게
  if(p.alive&&(i.k==='crate'||i.k==='fire'||i.k==='helmet'))i.vx+=(clamp((p.x-i.x)*.02,-1.3,1.3)*WX*.55-i.vx)*.03;
  if(i.k==='drum'||i.k==='wingp'||i.k==='mu')if(i.y>FLOOR+4){i.y=FLOOR+4;i.vy=i.vy>.9?-i.vy*.5:0}
  if(p.alive){const d=hypot(p.x-i.x,p.y-i.y);if(d<(G.state==='clear'||G.star>0?900:56)&&i.t>14){i.x+=(p.x-i.x)*.14;i.y+=(p.y-i.y)*.14}if(d<19&&i.t>10)take(G,i)}
  if(i.y>H+20||i.t>560)i.got=1}
 G.I=G.I.filter(i=>!i.got)}
function take(G,i){i.got=1;const p=G.p;
 switch(i.k){
 case'drum':case'wingp':G.won+=round100(50*G.D.won);G.stat.drum++;if(++G.drum>=NEED_DRUM){G.drum=0;if(G.cola<5){G.cola++;text(G,p.x,p.y-24,'콜라 서비스','#ffb0a0')}else G.won+=1000;sfx(G,'bonus')}else sfx(G,'eat',i.x);break;
 case'mu':G.stat.mu++;if(G.mu<NEED_MU){G.mu++;if(G.mu===NEED_MU){text(G,p.x,p.y-24,'무적 준비','#dffcf2');sfx(G,'bonus')}else sfx(G,'mu',i.x)}else{G.won+=300;sfx(G,'mu',i.x)}break;
 case'fire':{const s=G.slots[0].lv<=G.slots[1].lv?G.slots[0]:G.slots[1];up(G,s);break}
 case'helmet':G.lives++;text(G,p.x,p.y-24,'배달차 +1','#9adcf0');sfx(G,'bonus');break;
 case'crate':{const s=G.slots.find(s=>s.k===i.w);if(s)up(G,s);else{const m=G.slots[G.mark];m.k=i.w;m.cd=0;text(G,p.x,p.y-24,WEAPONS[i.w].name,'#ffd23f');G.mark^=1;sfx(G,'weapon')}}}}
function up(G,s){if(s.lv<MAXLV){s.lv++;text(G,G.p.x,G.p.y-24,`${WEAPONS[s.k].name} ${s.lv}단`,'#ffd23f')}else{G.won+=2000;text(G,G.p.x,G.p.y-24,'+2,000원','#ffd23f')}sfx(G,'power')}
function fx(G){for(const f of G.F){f.l--;f.x+=f.vx;f.y+=f.vy;f.vy+=f.g;if(f.c==='f'){f.vx*=.95;f.vy=min(f.vy,.7);f.x+=sin(f.l*.2+f.r)*.4}else if(f.c!=='pot')f.vx*=.97}G.F=G.F.filter(f=>f.l>0);for(const t of G.TX){t.l--;t.y-=.4}G.TX=G.TX.filter(t=>t.l>0);for(const a of G.arcs)a.l--;G.arcs=G.arcs.filter(a=>a.l>0)}

/** in: {dx,dy(-1..1), tx,ty(목표 좌표), fire, cola, star, swap} — cola/star/swap은 누른 순간만 true */
export function step(G,inp){
 G.ev.length=0;if(G.shake>0)G.shake*=.86;if(G.shake<.3)G.shake=0;if(G.flash>0)G.flash--;
 if(inp.cola)useCola(G);if(inp.star)useStar(G);if(inp.swap)swapMark(G);
 if(G.stop>0){G.stop--;return}
 G.t++;const p=G.p;G.beams.length=0;if(G.banner&&--G.banner.t<=0)G.banner=null;
 if(G.state==='play')G.stat.t++;
 if(p.alive){const V=2.75+.6*K,ox=p.x;let vx=0,vy=0;if(inp.tx!=null){vx=(inp.tx-p.x)*.34;vy=(inp.ty-p.y)*.34;const m=hypot(vx,vy);if(m>7){vx*=7/m;vy*=7/m}}else{const m=hypot(inp.dx||0,inp.dy||0)||1;vx=(inp.dx||0)/max(1,m)*V;vy=(inp.dy||0)/max(1,m)*V}
  p.x=clamp(p.x+vx,13,W-13);p.y=clamp(p.y+vy,TOP+60,FLOOR);p.vx+=((p.x-ox)-p.vx)*.3;if(p.inv>0)p.inv--;
  if(G.star>0){G.star--;if(G.star===60)sfx(G,'starend');for(const e of[...G.E])if(e.delay<=0&&G.t%5===0&&touch(e,p.x,p.y,16))hurt(G,e,e.boss?8:14)}
  G.slots.forEach((s,i)=>{if(s.cd>0)s.cd--;if(inp.fire&&s.cd<=0&&(G.state==='play'||G.state==='inter'))fire(G,s,i?1:-1)})}
 else if(--p.dead<=0){if(G.lives<=0){if(G.state!=='over'){G.state='over';G.st=0}}else{Object.assign(p,{alive:true,x:W/2,y:FLOOR-20,inv:170,vx:0});G.cola=max(G.cola,1);sfx(G,'spawn')}}
 for(const e of[...G.E]){if(e.flash>0)e.flash--;if(e.delay>0){e.delay--;continue}e.t++;
  if(e.burn>0&&--e.burn%12===0){hurt(G,e,1.3+G.stage*.5,undefined,undefined,true);puff(G,e.x+(G.rnd()-.5)*e.hw,e.y,1,'r',.8,14)}
  if(e.boss||e.type==='cage')updateBoss(G,e);else if(e.hp>0)behave(G,e);
  if(e.hp>0&&p.alive&&p.inv<=0&&G.star<=0&&!(e.fade>18&&e.fade<42)&&!e.dying&&e.y>0&&boxes(e).some(b=>abs(b.x-p.x)<b.w*.75+4&&abs(b.y-p.y)<b.h*.75+6)){if(!e.boss)hurt(G,e,30);kill(G)}}
 G.E=G.E.filter(e=>e.hp>0);
 for(const z of G.zones){z.t++;if(z.t===z.warn)sfx(G,'beam',z.x);if(z.t>z.warn&&p.alive&&p.inv<=0&&abs(z.x-p.x)<z.w/2+2&&p.y>z.y)kill(G);if(z.vx&&z.t>z.warn)z.x+=z.vx}G.zones=G.zones.filter(z=>z.t<z.warn+z.on);
 bullets(G);enemyBullets(G);items(G);fx(G);flow(G)}
function flow(G){
 if(G.state==='over'){G.st++;return}
 if(G.state==='play'){G.wt++;if(G.more&&G.E.length<=3&&G.wt>90){const m=G.more;G.more=null;G.wt=0;group(G,m);sfx(G,'more')}
  if(!G.E.length&&!G.more&&G.p.alive){const w=STAGES[G.stage].waves[G.wave];if(w.boss){G.state='clear';G.st=170;G.boss=null;sfx(G,'clear')}else{G.state='inter';G.st=75}}}
 else if(G.state==='inter'){if(--G.st<=0){G.wave++;G.state='play';spawnWave(G)}}
 else if(G.state==='clear'){G.p.inv=30;if(--G.st<=0)G.state='receipt'}}
/** 영수증 확인 뒤 다음 단계로. 마지막이면 'ending' */
export function nextStage(G){for(const k in G.total)G.total[k]+=G.stat[k];const last=G.stage>=STAGES.length-1;
 if(last&&!G.endless){G.state='ending';return}
 if(last){G.loop++;G.stage=0}else G.stage++;G.wave=-1;G.state='inter';G.st=70;G.stat={shots:0,kills:0,drum:0,mu:0,lost:0,t:0};G.EB=[];G.PB=[];G.zones=[];G.p.inv=90}
/** 무사고·무 보너스 */
export function bonus(G){const s=G.stat;return[['닭 '+s.kills+'마리',s.kills*100],['치킨 '+s.drum+'조각',s.drum*50],['무 '+s.mu+'개',s.mu*200],s.lost?['사고 '+s.lost+'건',0]:['무사고 배달',10000]]}
