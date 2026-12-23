// 보스 행동. 모든 큰 공격은 예고를 먼저 보여준다.
import {W,H,TOP,FLOOR,WX,K} from './data.js';
import {shot,aim,puff,sfx,mk,clamp,text} from './game.js';
const {sin,cos,PI,abs}=Math;
export function bossBoxes(e){
 if(e.type==='bossa')return[{x:e.x,y:e.y+8,w:26,h:30},{x:e.x,y:e.y-26,w:18,h:16}];
 if(e.type==='bossb')return[{x:e.x,y:e.y+8,w:22,h:14},{x:e.x,y:e.y-6,w:74,h:20}];
 return[{x:e.x,y:e.y+14,w:28,h:27},{x:e.x,y:e.y-20,w:20,h:18}]}
const next=(e,list)=>{e.n=(e.n??-1)+1;e.mode=list[e.n%list.length];e.at=0};
export function updateBoss(G,e){
 if(e.type==='cage')return cage(G,e);
 if(e.dying){e.at++;if(e.at%7===0){puff(G,e.x+(G.rnd()-.5)*90,e.y+(G.rnd()-.5)*70,8,G.rnd()<.6?'f':'y',2.6);sfx(G,'pop',e.x);G.shake=5}
  if(e.at>110){e.hp=0;G.won+=e.type==='bossa'?20000:e.type==='bossb'?40000:80000;G.flash=10;G.shake=14;puff(G,e.x,e.y,60,'f',4.5,60);puff(G,e.x,e.y,30,'y',4,40);sfx(G,'boom');for(let i=0;i<14;i++)G.I.push({k:i%4?'drum':'mu',x:e.x+(G.rnd()-.5)*80,y:e.y,vx:(G.rnd()-.5)*4,vy:-2-G.rnd()*2,t:0});G.I.push({k:'helmet',x:e.x,y:e.y,vx:0,vy:-2,t:0});G.E.forEach(o=>{if(o!==e)o.hp=0})}return}
 e.at++;const low=e.hp/e.max;
 if(e.mode==='in'){const ty={bossa:78,bossb:62,bossc:84}[e.type]+TOP;e.y+=(ty-e.y)*.035;if(abs(ty-e.y)<1.2){e.home=ty;e.mode='rest';e.at=0;e.t=0}return}
 ({bossa,bossb,bossc})[e.type](G,e,low)}
const sway=(e,ax,ay,v=1)=>{const tx=W/2+sin(e.t*.014*v*(1-.3*K))*ax*WX,ty=e.home+sin(e.t*.027*v)*ay;e.x+=(tx-e.x)*.06;e.y+=(ty-e.y)*.06};
function bossa(G,e,low){const hot=low<.5,q=hot?.72:1,r=G.D.rate;
 if(hot&&!e.ph){e.ph=1;text(G,e.x,e.y-40,'꼬끼오!','#ff7a62');sfx(G,'crow');G.shake=8;for(let i=0;i<3;i++)G.E.push(Object.assign(mk(G,'fighter',{form:'arc',n:3,y:150},i),{cd:90+i*40}))}
 switch(e.mode){
 case'rest':sway(e,52,8);if(e.at>46*q)next(e,['curtain','fan','slam','fan']);break;
 case'curtain':sway(e,30,5);if(e.at%Math.round(52*q)===20){const gap=clamp(G.p.x+(G.rnd()-.5)*300,35,W-35);const g2=gap+(gap<W/2?1:-1)*230;for(let x=9;x<W;x+=21+K*5)if(abs(x-gap)>34+K*6&&abs(x-g2)>40)shot(G,'egg',x,e.y+30,0,1.55,{egg:1});sfx(G,'fan')}if(e.at>52*q*3.4){e.mode='rest';e.at=0}break;
 case'fan':sway(e,66,8,1.5);if(e.at%Math.round(38*q)===18){const n=r>1?4:3;for(let k=-n;k<=n;k++)shot(G,'feather',e.x,e.y+20,...aim(G,e.x,e.y+20,2.15,k*.19));sfx(G,'fan')}if(e.at>38*q*3.6){e.mode='rest';e.at=0}break;
 case'slam':if(e.at===1){e.sx=clamp(G.p.x,44,W-44);sfx(G,'warn2')}if(e.at<48){e.x+=(e.sx-e.x)*.12;e.y+=(e.home-14-e.y)*.1;e.tell=e.sx}else if(e.at<72){e.tell=null;e.y+=(FLOOR-72-e.y)*.26;if(e.at===62){G.shake=10;sfx(G,'boom');for(let k=0;k<(hot?14:10);k++){const a=PI+k/(hot?13:9)*PI;shot(G,'egg',e.x,e.y+20,cos(a)*2.1,sin(a)*2.4,{ay:.045})}}}else{e.y+=(e.home-e.y)*.06;if(e.at>125){e.mode='rest';e.at=0}}}}
function cage(G,e){const b=G.boss;if(!b||b.dying){return}e.x=b.x+e.side*74;e.y=b.y+34;if(b.mode==='in')return;e.at=(e.at||0)+1;
 if(e.at%Math.round(105/G.D.rate**.5)>78&&e.at%7===0&&G.p.alive){shot(G,'corn',e.x,e.y+16,...aim(G,e.x,e.y+16,2.3,(G.rnd()-.5)*.12));sfx(G,'lay',e.x)}}
function bossb(G,e,low){const cages=G.E.filter(o=>o.type==='cage').length;e.shield=cages>0;sway(e,34,5,.8);
 if(!cages&&!e.ph){e.ph=1;e.mode='rest';e.at=-50;e.n=-1;G.shake=10;text(G,e.x,e.y+20,'보온등 노출!','#ffc266');sfx(G,'crow')}
 if(e.mode==='rest'){if(e.at>55)next(e,e.ph?['lamp','rings','chicks','rings']:['chicks','rain']);return}
 switch(e.mode){
 case'chicks':if(e.at%16===8&&G.E.length<22){const c=mk(G,'chick',{form:'fall',n:1},e.at);c.fx=clamp(e.x+(G.rnd()-.5)*150,16,W-16);c.t=(e.y+30)/1.35;c.delay=0;G.E.push(c)}if(e.at>112){e.mode='rest';e.at=0}break;
 case'rain':if(e.at%22===0)for(const s of[-1,1])shot(G,'egg',e.x+s*(20+G.rnd()*60),e.y+30,s*G.rnd()*.8,1.5,{egg:1});if(e.at>150){e.mode='rest';e.at=0}break;
 case'lamp':if(e.at===1){const L=G.p.x<W/2;for(const[k,x]of(low<.45?[[1,clamp(G.p.x-150,20,W)],[-1,clamp(G.p.x+150,0,W-20)]]:[[L?1:-1,L?clamp(G.p.x-140,14,W):clamp(G.p.x+140,0,W-14)]]))G.zones.push({x,y:e.y+20,w:26,t:0,warn:55,on:low<.45?86:150,vx:k*(low<.45?.95:1.05)*G.D.spd,c:'lamp'});sfx(G,'warn2')}if(e.at>60&&e.at%40===0)shot(G,'corn',e.x,e.y+26,...aim(G,e.x,e.y,2));if(e.at>215){e.mode='rest';e.at=0}break;
 case'rings':if(e.at%34===10){const n=12,o=e.at*.13;for(let i=0;i<n;i++){const a=i/n*PI*2+o;shot(G,'corn',e.x,e.y+12,cos(a)*1.75,sin(a)*1.75)}sfx(G,'fan')}if(e.at>145){e.mode='rest';e.at=0}}}
function bossc(G,e,low){const ph=low>.68?0:low>.34?1:2;
 if(ph>(e.ph||0)){e.ph=ph;e.mode='rest';e.at=-60;e.n=-1;G.EB.length=0;G.zones.length=0;G.shake=12;G.stop=8;sfx(G,'crow');text(G,e.x,e.y-44,ph===1?'리뷰 1점!':'튀김옷이 벗겨졌다!','#ffd23f');if(ph===2)puff(G,e.x,e.y,50,'y',4,50);for(let i=0;i<2;i++)G.I.push({k:'mu',x:e.x+i*20-10,y:e.y,vx:i-.5,vy:-2,t:0})}
 if(e.mode==='rest'){sway(e,30,7);if(e.at>40)next(e,[['halo','bow','halo','pray'],['pillar','spiral','bow','pillar'],['storm','slam','pillar','storm']][ph]);return}
 switch(e.mode){
 case'halo':sway(e,40,8);if(e.at%36===6){const n=15,o=(e.at/36|0)%2*PI/n;for(let i=0;i<n;i++){const a=i/n*PI*2+o;shot(G,'gegg',e.x,e.y,cos(a)*1.6,sin(a)*1.6)}sfx(G,'fan')}if(e.at>190){e.mode='rest';e.at=0}break;
 case'bow':sway(e,70,8,1.4);if(e.at%30===10){for(let k=-2;k<=2;k++)shot(G,'feather',e.x+k*22,e.y+20,...aim(G,e.x+k*22,e.y+20,2.4));sfx(G,'fan')}if(e.at>135){e.mode='rest';e.at=0}break;
 case'pray':sway(e,20,5);if(e.at%40===10)for(let i=0;i<Math.round(2*WX);i++)shot(G,'begg',40+G.rnd()*(W-80),e.y,0,1.3,{r:6,fuse:60+G.rnd()*50});if(e.at>150){e.mode='rest';e.at=0}break;
 case'pillar':sway(e,24,6);if(e.at%78===4){const m=Math.floor(W/45),w=W/m,c=[...Array(m).keys()].sort(()=>G.rnd()-.5).slice(0,Math.round(m*(ph===2?.62:.5)));for(const i of c)G.zones.push({x:(i+.5)*w,y:0,w:38,t:0,warn:52,on:20,c:'holy'});sfx(G,'warn2')}if(ph===2&&e.at%50===30)shot(G,'gegg',e.x,e.y+20,...aim(G,e.x,e.y,2));if(e.at>240){e.mode='rest';e.at=0}break;
 case'spiral':sway(e,14,4);if(e.at%6===0){const a=e.at*.047;for(let i=0;i<3;i++)shot(G,'gegg',e.x,e.y,cos(a+i*2.094)*1.7,sin(a+i*2.094)*1.7)}if(e.at%18===0)sfx(G,'lay');if(e.at>220){e.mode='rest';e.at=0}break;
 case'storm':sway(e,60,12,1.6);if(e.at%9===0){const a=sin(e.at*.03)*1.2+PI/2;for(const o of[-.55,.55])shot(G,'gegg',e.x,e.y+10,cos(a+o)*2.1,sin(a+o)*2.1)}if(e.at%46===20){for(let k=-1;k<=1;k++)shot(G,'feather',e.x,e.y+20,...aim(G,e.x,e.y+20,2.5,k*.22));sfx(G,'fan')}if(e.at>210){e.mode='rest';e.at=0}break;
 case'slam':if(e.at===1){e.sx=clamp(G.p.x,50,W-50);sfx(G,'warn2')}if(e.at<44){e.x+=(e.sx-e.x)*.13;e.tell=e.sx}else if(e.at<68){e.tell=null;e.y+=(FLOOR-78-e.y)*.27;if(e.at===58){G.shake=12;sfx(G,'boom');for(let k=0;k<15;k++){const a=PI+k/14*PI;shot(G,'gegg',e.x,e.y+20,cos(a)*2.3,sin(a)*2.6,{ay:.05})}}}else{e.y+=(e.home-e.y)*.06;if(e.at>115){e.mode='rest';e.at=0}}}}
