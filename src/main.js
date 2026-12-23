import {load,resize,flush,at,disc,view,cv,c,spr,rect,ring,txt,tw,wrap,img} from './gfx.js';
import {backdrop,battle,hud,checker,won,INK} from './scene.js';
import {newGame,step,nextStage,bonus} from './game.js';
import {W,H,FLOOR,TOP,WEAPONS,WKEYS,ENEMIES,BOSSES,DIFF,STAGES,NEED_MU} from './data.js';
import * as au from './audio.js';
const $=i=>document.getElementById(i),KEY='banban1';
// ---- 저장 ----
const save={best:{},clears:0,seen:[],stage:0,pair:['chop','flour'],diff:'mid',music:6,sfx:8,shake:!matchMedia('(prefers-reduced-motion:reduce)').matches,auto:true,story:false,hint:[]};
try{Object.assign(save,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
if(!Array.isArray(save.pair)||save.pair.length!==2||save.pair.some(k=>!WEAPONS[k])||save.pair[0]===save.pair[1])save.pair=['chop','flour'];if(!DIFF[save.diff])save.diff='mid';
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(save))}catch{}};
const applyVol=()=>{au.vol.music=save.music/10;au.vol.sfx=save.sfx/10;au.setVol()};applyVol();
// ---- 상태 ----
let G=null,screen='title',back='title',T=0,items=[],focus=0,hot=[],lastSay='',page=0,cod=0,over=0,hint=null,rcp=0,newBest=false;
const inp={mode:matchMedia('(pointer:coarse)').matches?'touch':'key',down:new Set,cola:false,star:false,swap:false,tx:null,ty:null,fire:false,drag:null};
const app={save,btn:(x,y,w,h,fn)=>hot.push({x,y,w,h,fn}),pause:()=>{if(screen==='play'){go('pause');au.play('no')}},act:a=>{inp[a]=true},touch:()=>inp.mode==='touch',
 
mouse:()=>inp.mode==='mouse',};
const say=s=>{if(s!==lastSay){lastSay=s;$('say').textContent=s}};
function go(s,f=0){screen=s;focus=f;T=0;items=[];hot=[];inp.drag=null;inp.tx=null;if(s==='title')au.song('title')}
function start(stage=0,endless=false){G=newGame({pair:save.pair,diff:save.diff,stage,endless});inp.tx=null;inp.down.clear();go('play');au.song('s'+stage);hint=null;if(stage===0&&!endless)lesson=330}
function item(x,y,w,h,label,fn,o={}){const i=items.length;items.push({x:x+view.fx,y:y+view.fy,w,h,fn,label:o.say||label,o});return i===focus}
function plate(x,y,w,h,label,fn,o={}){const on=item(x,y,w,h,label,fn,o),dis=o.off;rect(x-1,y-1,w+2,h+5,INK);rect(x,y,w,h,on?'#d93a36':dis?'#8a7a74':o.big?'#ffd23f':'#fff8e4');rect(x,y+h-3,w,3,on?'#96253a':dis?'#6d5f5a':o.big?'#d9942a':'#d8c4a8');txt(label,x+w/2,y+(h-16)/2-1,on?'#ffffff':dis?'#2c2024':'#4d1428',{a:.5,f:o.big?'b':'m'});if(on)spr('drum',x-3+Math.round(Math.sin(T*.15)*1.4),y+h/2);return on}
// 식탁보: 메뉴 화면의 바탕. 창 끝까지 깐다
const cloth=()=>{rect(0,0,W,H,'#e8b03a');for(let x=0;x<W;x+=48)rect(x,0,24,H,'#dfa42f');c.globalAlpha=.5;for(let y=0;y<H;y+=48)rect(0,y,W,24,'#d2952a');c.globalAlpha=1;checker(0,0,W,8,8);checker(0,H-8,W,8,8)};
const veil=a=>{c.globalAlpha=a;rect(0,0,W,H,'#0c1016');c.globalAlpha=1};
const card=(w,h,fn)=>at((W-w)/2,Math.max(4,(H-h)/2),()=>{paper(0,0,w,h);fn(w)});
const paper=(x,y,w,h)=>{rect(x+3,y+4,w,h,INK);rect(x,y,w,h,'#fff8e4');for(let i=0;i<w;i+=8)rect(x+i,y+h,4,4,'#fff8e4')};
const dash=(x,y,w)=>{for(let i=0;i<w;i+=5)rect(x+i,y,3,1,'#b8a08a')};
// ---- 화면 ----
const D={
 title(){const wide=view.wide,mid=!wide&&H<520,road=H-(wide?34:32)-view.B,b=img('bg1');for(let x=Math.round((W-b.width)/2)%b.width-(W>b.width?b.width:0);x<W;x+=b.width)c.drawImage(b,x,road+26-b.height);veil(.3);
  // 노른자 달
  const mx=wide?W*.86:W-40,my=wide?56:view.T+34;disc(mx,my,wide?30:20,'#efe4c4');disc(mx-(wide?14:9),my+(wide?12:8),wide?18:12,'#efe4c4');disc(mx+2,my-1,wide?13:9,'#ffc83a');disc(mx-2,my-5,wide?4:2,'#fff2a0');
  const row=['hen','fighter','pot','hen','silkie','bomber','hen','doctor','duck','hen','turkey','chick','chick','hen'],span=Math.max(W+80,row.length*44);row.forEach((n,i)=>{const x=((i*span/row.length-T*.5)%span+span)%span-40;spr(n+(n==='chick'?[0,1][(T/6+i|0)%2]:[0,1,2,1][(T/7+i|0)%4]),x,(wide?H*.36-Math.max(0,(W*.74-x)/(W*.28))**2*200:mid?H-188:H*.36+(H-482)*.1)+Math.sin(T*.05+i)*7+(i%3)*(wide?14:5))});
  rect(0,road,W,H-road,'#4a4a4c');rect(0,road,W,3,'#7a7468');rect(0,road+3,W,1,'#2c2c30');for(let x=0;x<W;x+=60)rect(x+14,road+21,30,2,'#c9b878');
  const sx=wide?W<560?W-240:Math.min(W-290,W*.56):0;c.drawImage(img('shop'),Math.round(sx),road-118);
  const shipx=wide?sx-46+Math.sin(T*.02)*8:228;spr('flame'+(T/3|0)%3,shipx-7,road+13+Math.sin(T*.08)*2);spr('flame'+(T/3+1|0)%3,shipx+7,road+13+Math.sin(T*.08)*2);spr('ship1',shipx,road-8+Math.sin(T*.08)*2);
  const lx=wide?W<560?8:Math.round(W*.09):Math.round((W-214)/2);c.drawImage(img('logo'),lx,(wide?14:view.T+26)+Math.round(Math.sin(T*.04)*2));
  const cont=save.stage>0,pw=wide?190:mid?W-44:214,ph=wide?32:38,px=wide?lx+8:mid?22:lx,h=wide?28:36,gap=wide?8:9;let y=wide?164:mid?view.T+150:Math.round(H*.36+(H-482)*.1+46);
  const best=save.best[save.diff];
  plate(px,y,pw,ph,cont?`${save.stage+1}단계부터 이어서`:'영업 시작',()=>cont?go('pick'):begin(),{big:1});y+=ph+gap;
  const half=mid?(pw-gap*3)/4:(pw-gap)/2;
  if(cont)plate(px,y,half,h,'처음부터',()=>{save.stage=0;keep();begin()});else plate(px,y,half,h,mid?'심야':'심야 영업',()=>{if(save.clears){endless=true;go('pick')}else{toast('치느님을 만나고 오면 열립니다');au.play('no')}},{off:!save.clears,say:save.clears?'심야 영업, 끝없는 모드':'심야 영업은 한 번 깨면 열립니다'});
  plate(px+half+gap,y,half,h,'도감',()=>go('codex'));const fs=document.fullscreenEnabled,qx=mid?px+(half+gap)*2:px;if(!mid)y+=h+gap;
  plate(qx,y,fs?half:mid?half*2+gap:pw,h,'설정',()=>{back='title';go('set')});if(fs)plate(qx+half+gap,y,half,h,document.fullscreenElement?'창으로':mid?'전체':'전체 화면',full,{say:'전체 화면'});
  if(best)txt(`${DIFF[save.diff].name} 최고 매출 ${won(best)}`,wide?px:W/2,y+h+8,'#ffe08a',{a:wide?0:.5,f:'s',o:INK})},
 story(){const P=[['bag',`3년 전 비 오던 밤,\n반반치킨은 배달 한 건에서\n무를 빼먹었다.`],['eye',`하필 그날의 손님은\n기억력이 아주 좋았다.`],['army',`그리고 오늘 밤,\n닭들이 항의하러 온다.\n온 우주에서.`]],[k,s]=P[page]||P[2],m=W/2,cy=H*.36;
  backdrop(page,-1,T,.6);
  if(k==='bag'){for(let i=0;i<W/3;i++)rect((i*53+T*.7)%W,(i*37+T*5)%H,1,7,'#5a8a90');at(m-45,cy-50,()=>{rect(-2,14,94,84,INK);rect(0,16,90,80,'#fff8e4');rect(0,16,90,14,'#d93a36');txt('반반치킨',45,16,'#ffd23f',{a:.5,f:'b'});rect(28,2,34,14,INK);rect(32,6,26,10,'#2c4a4c');spr('drum',28,50,{k:2});spr('wingp',62,50,{k:2});if(T%40<26)ring(45,81,10,1,'#d93a36');txt('무?',45,74,'#d93a36',{a:.5})})}
  if(k==='eye')spr('bossc1',m,cy,{a:Math.min(1,T/50),k:view.wide?1.5:1.2});
  if(k==='army'){const cols=Math.floor(W/44);for(let i=0;i<cols*4;i++){const n=['hen','fighter','bomber','turkey','silkie','pot','duck'][(i*5+(i/cols|0))%7];spr(n+[0,1,2,1][(T/7+i|0)%4],(i%cols+.5)*W/cols,cy-66+(i/cols|0)*40+Math.sin(T*.08+i)*3)}}
  const n=Math.floor(T/2.2),y0=Math.round(H*.64);s.split('\n').reduce((u,l,i)=>{txt(l.slice(0,Math.max(0,n-u)),m-tw(l)/2,y0+i*20,'#fff8e4');return u+l.length},0);if(T%4===0&&n<s.length)au.play('ui');
  const f=()=>{if(n<s.length-1&&T<999){T=999;return}if(++page>=P.length){save.story=true;keep();go('pick')}else T=0};plate(m-60,Math.min(H-46-view.B,y0+76),120,30,page<2?'다음':'가게로',f);say(s.replace(/\n/g,' '))},
 pick(){cloth();const wide=view.wide,cw=wide?62:60,ch=wide?70:62,X=wide?(W-466)/2:(W-252)/2,Y=wide?(H-272)/2+4:Math.max(view.T+16,(H-430)/2);let cur=null;
  at(X,Y,()=>{txt('반반 주문서',0,0,'#4d1428',{f:'b',k:2});txt('두 개를 고르면 동시에 나갑니다',wide?150:0,wide?11:30,'#4d1428');
   const gy=wide?42:54;WKEYS.forEach((k,i)=>{const x=(i%4)*(cw+(252-cw*4)/3),y=gy+(i>>2)*(ch+6),s=save.pair.indexOf(k),on=item(x,y,cw,ch,WEAPONS[k].name,()=>pickW(k),{say:`${WEAPONS[k].name}. ${WEAPONS[k].tip}${s>=0?'. 고름':''}`});if(on)cur=k;rect(x,y+3,cw,ch,INK);rect(x,y,cw,ch,on?'#d93a36':INK);rect(x+2,y+2,cw-4,ch-4,s>=0?'#fff2a0':'#fff8e4');rect(x+cw/2-14,y+9,28,28,'#4d1428');spr('i_'+k,x+cw/2,y+23);txt(WEAPONS[k].name,x+cw/2,y+ch-22,'#4d1428',{a:.5});if(s>=0){rect(x+2,y+2,14,14,'#d93a36');txt('반',x+9,y+3,'#ffffff',{f:'s',a:.5})}});
   const q=cur||save.pair[0],ty=gy+ch*2+13;rect(0,ty,252,26,'#4d1428');txt(`${WEAPONS[q].name}: ${WEAPONS[q].tip}`,126,ty+5,'#ffd23f',{a:.5});
   const ox=wide?276:0,oy=wide?gy:ty+38,ow=wide?190:252;
   if(wide){paper(ox,oy,ow,ch*2+6);txt('오늘의 반반',ox+ow/2,oy+8,'#4d1428',{a:.5,f:'b'});dash(ox+10,oy+26,ow-20);const a=save.pair;[0,1].forEach(i=>{const x=ox+(i?ow*.73:ow*.27);rect(x-17,oy+34,34,34,'#4d1428');spr('i_'+a[i],x,oy+51,{k:2});txt(WEAPONS[a[i]].name,x,oy+70,'#4d1428',{a:.5})});txt('+',ox+ow/2,oy+40,'#d93a36',{a:.5,f:'b',k:2});dash(ox+10,oy+90,ow-20)}
   const dy=wide?oy+94:oy,dw=wide?54:80,dx=wide?ox+9:0,dg=wide?59:86;Object.entries(DIFF).forEach(([k,d],i)=>{const x=dx+i*dg,on=item(x,dy,dw,30,d.name,()=>{save.diff=k;keep();au.play('ui')},{say:`${d.name}. ${d.tip}`}),s=save.diff===k;if(on)cur='d'+k;rect(x,dy,dw,30,on?'#d93a36':'#4d1428');rect(x+2,dy+2,dw-4,26,s?'#ffd23f':'#fff8e4');txt(d.name,x+dw/2,dy+7,'#4d1428',{a:.5,f:s?'b':'m'})});
   const dk=typeof cur==='string'&&cur[0]==='d'&&DIFF[cur.slice(1)]?cur.slice(1):save.diff;txt(DIFF[dk].tip,ox+ow/2,dy+33,'#4d1428',{a:.5});
   const by=wide?ty:dy+62,bw=wide?ow:252;plate(ox,by,bw,34,endless?'심야 영업 시작':save.stage?`${save.stage+1}단계 배달 출발`:'배달 출발',()=>{const e=endless;endless=false;au.play('ok');start(e?0:save.stage,e)},{big:1});plate(wide?0:0,wide?by+38:by+46,wide?100:252,wide?28:34,'뒤로',()=>{endless=false;go('title')})})},
 play(){battle(G,save);hud(G,app);if(lesson>0)teach();else if(hint?.t>0){hint.t--;const L=wrap(hint.s,220),y=H*.6;L.forEach((l,i)=>txt(l,W/2,y+i*17,'#fff2a0',{a:.5,f:'b',o:INK}))}},
 pause(){battle(G,{shake:false});veil(.55);card(180,196,w=>{txt('잠시 준비 중',w/2,12,'#d93a36',{a:.5,f:'b'});dash(12,32,w-24);plate(20,44,w-40,32,'계속하기',()=>{go('play');au.play('ok')},{big:1});plate(20,84,w-40,30,'설정',()=>{back='pause';go('set')});plate(20,122,w-40,30,'영업 접기',()=>{record();G=null;go('title')});txt('접으면 이 단계부터 이어집니다',w/2,168,'#6d3630',{a:.5,f:'s'})})},
 receipt(){battle(G,{shake:false});veil(.55);const B=bonus(G),slide=Math.min(1,T/24),off=-Math.round((1-slide)**2*H);at(0,off,()=>card(200,298,w=>{const R=w-12;txt('반반치킨',w/2,8,'#4d1428',{a:.5,f:'b',k:2});txt(`${STAGES[G.stage].name} 배달 완료`,w/2,42,'#6d3630',{a:.5});dash(12,62,w-24);
  const n=Math.floor((T-30)/16);if(n>rcp&&n<=B.length+1){rcp=n;au.play('print')}B.forEach(([l,v],i)=>{if(i<n){txt(l,12,72+i*22,'#3a2a30');txt(v?'+'+won(v):'0원',R,72+i*22,l.startsWith('사고')?'#d93a36':'#3a2a30',{a:1})}});dash(12,164,w-24);const s=B.reduce((a,b)=>a+b[1],0);
  if(n>B.length){txt('서비스 합계',12,174,'#3a2a30');txt('+'+won(s),R,174,'#d93a36',{a:1,f:'b'});txt('총 매출',12,198,'#3a2a30');txt(won(G.won+s),R,198,'#d93a36',{a:1,f:'b'});if(!G.stat.lost&&T%60<44)txt('참 잘했어요',w/2,222,'#d93a36',{a:.5})}
  plate(28,250,w-56,34,G.stage<2||G.endless?'다음 단계로':'손님 만나기',()=>{if(n<=B.length){T=30+16*(B.length+2);return}G.won+=s;nextStage(G);if(G.state==='ending'){page=0;record(true);go('end');au.song('title')}else{if(!G.endless){save.stage=Math.max(save.stage,G.stage)}keep();rcp=0;go('play');au.song('s'+G.stage)}},{big:1})}))},
 over(){battle(G,{shake:false});veil(Math.min(.65,T/60));if(T<40)return;card(200,236,w=>{const R=w-12;txt('영업 종료',w/2,8,'#d93a36',{a:.5,f:'b',k:2});dash(12,46,w-24);[['오늘 매출',won(G.won),'#d93a36'],['잡은 닭',G.kills+'마리'],['도착한 곳',`${G.stage+1}단계 ${Math.max(1,G.wave+1)}/7`]].forEach(([a,b,k],i)=>{txt(a,12,56+i*21,'#3a2a30');txt(b,R,56+i*21,k||'#3a2a30',{a:1,f:k?'b':'m'})});if(newBest&&T%50<36)txt('최고 매출 갱신!',w/2,122,'#d93a36',{a:.5,f:'b'});dash(12,142,w-24);
  plate(20,152,w-40,34,G.endless?'다시 심야 영업':`${G.stage+1}단계 다시`,()=>{au.play('ok');start(G.endless?0:G.stage,G.endless)},{big:1});plate(20,194,w-40,30,'가게로',()=>{G=null;go('title')})})},
 end(){const L=[['치느님',`…여기가 반반치킨이냐.`],['치느님',`3년 전, 나는 분명히\n"무 많이"라고 적었다.`],['배달부',`죄송합니다.\n지금 바로 드리겠습니다.`],['치느님',`…아삭하군.\n별 다섯 개다.`],['',`닭이 왜 치킨을 시켰는지는\n아무도 묻지 않기로 했다.`]],m=W/2;backdrop(2,0,T*.6,.25);
  const by=H-Math.max(118,H*.24)-view.B,cy=by*.42,sy=by-34;
  if(page<L.length){const[w,s]=L[page];spr((page<3?'bossd':'bossc')+[0,1,2,1][(T/12|0)%4],m,cy+Math.sin(T*.05)*4,{k:view.wide?1.25:1.1});spr('ship1',m,sy);if(page===2)for(let i=0;i<8;i++)spr('mu',m+(i%4-1.5)*16,sy-Math.min(60,T)*1.2-(i>>2)*14,{k:1.5});if(page===3)for(let i=0;i<5;i++)if(T>14+i*9)txt('★',m-60+i*30,sy-50,'#ffd23f',{a:.5,o:INK,f:'b',k:2});
   const bw=Math.min(W-24,420),x=(W-bw)/2;rect(x-2,by-2,bw+4,74,INK);rect(x,by,bw,70,'#fff8e4');if(w){rect(x+8,by-10,tw(w)+14,19,'#d93a36');txt(w,x+15,by-8,'#ffffff')}const n=Math.floor(T/2);s.split('\n').reduce((u,l,i)=>{txt(l.slice(0,Math.max(0,n-u)),x+16,by+17+i*21,'#4d1428');return u+l.length},0);say((w?w+': ':'')+s.replace(/\n/g,' '));plate(x+bw-92,by+34,82,28,'다음',()=>{if(n<s.length){T=999;return}page++;T=0;if(page===3)au.play('star');if(page===L.length)au.play('clear')})}
  else{veil(.4);const y=(H-300)/2;c.drawImage(img('logo'),Math.round(m-107),Math.round(y));at(m-100,y+118,()=>{paper(0,0,200,126);txt('배달 완료',100,8,'#d93a36',{a:.5,f:'b'});dash(12,28,176);[['총 매출',won(G.won)],['잡은 닭',G.kills+'마리'],['챙긴 무',G.total.mu+'개']].forEach(([a,b],i)=>{txt(a,12,34+i*20,'#3a2a30');txt(b,188,34+i*20,'#3a2a30',{a:1})});txt(newBest?'최고 매출 갱신!':'심야 영업이 열렸습니다',100,100,'#d93a36',{a:.5});plate(30,146,140,34,'가게로',()=>{G=null;go('title')},{big:1})})}},
 codex(){cloth();const wide=view.wide,all=[...Object.keys(ENEMIES),...Object.keys(BOSSES)],X=wide?(W-520)/2:(W-250)/2,Y=wide?(H-290)/2:Math.max(view.T+16,(H-452)/2),s=wide?52:46,st=wide?57:51;
  at(X,Y,()=>{txt('손님 도감',0,0,'#4d1428',{f:'b',k:2});txt(`${all.filter(k=>save.seen.includes(k)).length}/14`,wide?280:250,12,'#4d1428',{a:1,f:'b'});all.forEach((k,i)=>{const x=(i%5)*st,y=40+(i/5|0)*(s+8),ok=save.seen.includes(k),nm=ok?(ENEMIES[k]||BOSSES[k]).name:'아직 못 만남',on=item(x,y,s,s,nm,()=>au.play('ui'));if(on)cod=i;rect(x,y+3,s,s,INK);rect(x,y,s,s,on?'#d93a36':INK);rect(x+2,y+2,s-4,s-4,ok?'#2c4a4c':'#a8762a');c.save();c.beginPath();c.rect(x+2,y+2,s-4,s-4);c.clip();const n=ENEMIES[k]?k+(on?[0,1][(T/8|0)%2]:1):k==='bossb'?k:k+'1';if(ok)spr(n,x+s/2,y+s/2,BOSSES[k]?{k:k==='bossb'?.3:.45}:undefined);else txt('?',x+s/2,y+s/2-14,'#4d1428',{a:.5,f:'b',k:2});c.restore()});
   const k=all[cod]||all[0],ok=save.seen.includes(k),e=ENEMIES[k],b=BOSSES[k],px=wide?300:0,py=wide?40:40+(s+8)*3+8,pw=wide?220:250,ph=wide?172:120;paper(px,py,pw,ph);
   if(ok){const iw=wide?pw-20:78,ih=wide?84:98;rect(px+10,py+10,iw,ih,'#2c4a4c');const n=b?(k==='bossb'?k:k+[0,1,2,1][(T/10|0)%4]):k+(e.fr===2?(T/8|0)%2:[0,1,2,1][(T/8|0)%4]);spr(n,px+10+iw/2,py+10+ih/2,b?{k:k==='bossb'?(wide?.8:.42):.7}:{k:2});const tx=wide?px+10:px+98,ty=wide?py+102:py+10;txt((e||b).name,tx,ty,'#d93a36',{f:'b'});txt(e?`체력 ${e.hp}${e.armor?' + 냄비 '+e.armor:''}`:b.title,wide?px+pw-10:tx,wide?ty:ty+18,'#6d3630',{a:wide?1:0});wrap(e?e.tip:'붉게 번쩍이는 자리를 피하자.',wide?pw-20:pw-108).forEach((l,i)=>txt(l,tx,ty+(wide?22:42)+i*18,'#3a2a30'))}
   else{txt('아직 못 만난 손님입니다.',px+pw/2,py+ph/2-18,'#6d3630',{a:.5});txt('배달을 나가면 채워집니다.',px+pw/2,py+ph/2+2,'#6d3630',{a:.5})}
   plate(wide?300:0,wide?234:py+ph+18,wide?120:250,wide?30:34,'뒤로',()=>go('title'))})},
 set(){cloth();const wide=view.wide,cw=230,X=wide?(W-476)/2:(W-cw)/2,Y=wide?(H-230)/2:Math.max(view.T+16,(H-330)/2);at(X,Y,()=>{txt('설정',0,0,'#4d1428',{f:'b',k:2});const pos=i=>wide?[(i%2)*246,48+(i>>1)*64]:[0,46+i*58];
  [['음악','music'],['효과음','sfx']].forEach(([l,k],i)=>{const[x,y]=pos(i),on=item(x,y,cw,50,l,px=>{if(px!=null){save[k]=Math.max(0,Math.min(10,Math.ceil((px-78)/12)))}else save[k]=(save[k]+1)%11;applyVol();keep();au.play('eat')},{say:`${l} ${save[k]}`,adj:d=>{save[k]=Math.max(0,Math.min(10,save[k]+d));applyVol();keep();au.play('eat')}});rect(x,y+3,cw,50,INK);rect(x,y,cw,50,on?'#d93a36':INK);rect(x+2,y+2,cw-4,46,'#fff8e4');txt(l,x+12,y+16,'#4d1428');for(let j=0;j<10;j++)rect(x+78+j*12,y+16,10,18,j<save[k]?'#d93a36':'#d8c8b8');txt(save[k],x+222,y+17,'#4d1428',{a:1})});
  [['화면 흔들림','shake','타격 때 화면이 흔들리고 번쩍입니다'],['자동 발사','auto','버튼을 누르지 않아도 계속 쏩니다']].forEach(([l,k,t],i)=>{const[x,y]=pos(i+2),on=item(x,y,cw,50,l,()=>{save[k]=!save[k];keep();au.play('ui')},{say:`${l} ${save[k]?'켜짐':'꺼짐'}`});rect(x,y+3,cw,50,INK);rect(x,y,cw,50,on?'#d93a36':INK);rect(x+2,y+2,cw-4,46,'#fff8e4');txt(l,x+12,y+8,'#4d1428');txt(t,x+12,y+28,'#6d3630',{f:'s'});rect(x+182,y+8,38,16,save[k]?'#d93a36':'#6d4a3e');rect(save[k]?x+204:x+184,y+10,14,12,'#fff8e4');txt(save[k]?'켬':'끔',save[k]?x+193:x+209,y+10,'#ffffff',{f:'s',a:.5})});
  plate(0,wide?188:290,wide?120:cw,wide?32:34,'뒤로',()=>go(back),{big:1})})}};
// 첫 판에 한 번: 무엇을 피하고 무엇을 주울지 실물로 보여준다
let lesson=0;
function teach(){lesson--;const a=Math.min(1,lesson/20),y=Math.round(H*.56),m=W/2;c.save();c.globalAlpha=a*.88;rect(m-124,y-22,248,62,INK);c.globalAlpha=a;rect(m,y-14,1,46,'#5a4a50');[[m-62,'피하세요','#ff6a5a',['egg','corn','feather']],[m+62,'주우세요','#a4f5e2',['p_drum','p_mu']]].forEach(([x,l,k,q])=>{q.forEach((n,i)=>spr(n,x+(i-(q.length-1)/2)*(q.length>2?22:28),y+Math.sin(T*.1+i)*2));txt(l,x,y+18,k,{a:.5,f:'b',o:INK})});c.restore()}
const full=()=>{const d=document;if(d.fullscreenElement)d.exitFullscreen();else d.documentElement.requestFullscreen?.({navigationUI:'hide'}).catch(()=>toast('이 창에서는 전체 화면을 쓸 수 없습니다'))};
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)app.pause()});
let endless=false,tst=null;const toast=s=>{tst={s,t:130};say(s)};
function begin(){au.play('ok');page=0;endless=false;go(save.story?'pick':'story')}
function pickW(k){const p=save.pair;if(p.includes(k)){p.reverse()}else{p.shift();p.push(k)}keep();au.play('weapon')}
function record(clear){newBest=G.won>(save.best[G.diff]||0);if(newBest)save.best[G.diff]=G.won;if(clear){save.clears++;save.stage=0}keep()}
const HINTS=[['move',()=>G.wave===0&&G.t>60,()=>inp.mode==='touch'?'화면을 끌어서 움직이세요. 발사는 자동입니다.':inp.mode==='mouse'?'마우스로 움직입니다. 오른쪽 버튼은 콜라 폭탄!':'방향키로 움직입니다. X는 콜라 폭탄!'],['crate',()=>G.I.some(i=>i.k==='crate'),()=>'배달 상자는 새 무기! 표시된 칸이 바뀝니다.'],['fire',()=>G.I.some(i=>i.k==='fire'),()=>'불소스는 약한 쪽 무기를 한 단 올려 줍니다.'],['mu',()=>G.stat.mu>0,()=>'치킨무 10개를 모으면 무적이 됩니다.'],['full',()=>G.mu>=NEED_MU,()=>inp.mode==='touch'?'무적 버튼을 누르세요!':'C를 눌러 무적!']];
function runHints(){if(lesson>0||hint?.t>0||G.state!=='play')return;for(const[k,f,s]of HINTS)if(!save.hint.includes(k)&&f()){save.hint.push(k);keep();hint={s:s(),t:230};say(hint.s);break}}
// ---- 입력 ----
const MV={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},FIRE=['KeyZ','Space','KeyJ'];
function nav(dx,dy){const a=items[focus];if(!a)return;if(dx&&a.o.adj){a.o.adj(dx);return}let b=-1,m=1e9;const ax=a.x+a.w/2,ay=a.y+a.h/2;items.forEach((q,i)=>{if(i===focus)return;const x=q.x+q.w/2-ax,y=q.y+q.h/2-ay,f=dx?x*dx:y*dy,s=dx?Math.abs(y):Math.max(0,Math.abs(x)-(q.w+a.w)/2+8);if(f<4||dx&&s>14)return;const v=f+s*2.2;if(v<m){m=v;b=i}});if(b>=0){focus=b;au.play('ui')}}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.code,mv=MV[k];if(mv||FIRE.includes(k)||k==='Enter')e.preventDefault();if($('load').hidden===false)return;au.unlock();
 if(k==='KeyF'&&!e.repeat){full();return}
 if(k==='KeyM'&&!e.repeat){const on=save.music+save.sfx>0;if(on){save.pm=[save.music,save.sfx];save.music=save.sfx=0}else[save.music,save.sfx]=save.pm||[6,8];applyVol();keep();toast(on?'소리 끔':'소리 켬');return}
 if(screen==='play'){if(mv){inp.mode='key';inp.tx=null}inp.down.add(k);if(e.repeat)return;if(k==='KeyX'||k==='KeyK')inp.cola=true;if(k==='KeyC'||k==='KeyL')inp.star=true;if(k.startsWith('Shift')||k==='KeyV')inp.swap=true;if(k==='Escape'||k==='KeyP')app.pause();return}
 if(mv)nav(...mv);else if(!e.repeat&&(k==='Enter'||FIRE.includes(k)))press(items[focus]);else if(k==='Escape'||k==='KeyP'&&screen==='pause'){if(screen==='pause')go('play');else if(screen==='set')go(back);else if(['pick','codex'].includes(screen)){endless=false;go('title')}else if(screen==='story'){page=9;save.story=true;keep();go('pick')}}});
addEventListener('keyup',e=>inp.down.delete(e.code));
const press=(i,px)=>{if(i){if(!['meta'].includes(i.o?.x))au.play('ok');i.fn(px)}};
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*view.W,(e.clientY-r.top)/r.height*view.H]},inR=(q,x,y,p=0)=>x>=q.x-p&&x<q.x+q.w+p&&y>=q.y-p&&y<q.y+q.h+p;
document.addEventListener('pointerdown',e=>{if(!$('load').hidden)return;e.preventDefault();cv.focus({preventScroll:true});au.unlock();const[x,y]=pos(e),t=e.pointerType!=='mouse';
 if(screen==='play'){const h=hot.find(q=>inR(q,x,y,3));if(h&&e.button===0){h.fn();return}inp.mode=t?'touch':'mouse';if(t){if(!inp.drag)inp.drag={id:e.pointerId,x,y};}else{if(e.button===2)inp.cola=true;else if(e.button===1)inp.star=true;else inp.fire=true;inp.tx=x-view.fx;inp.ty=y-view.fy}return}
 if(e.button!==0)return;const i=items.findIndex(q=>inR(q,x,y,2));if(i>=0){focus=i;press(items[i],items[i].o.adj&&x>items[i].x+72?x-items[i].x:undefined)}});
document.addEventListener('pointermove',e=>{const[x,y]=pos(e);if(screen==='play'){if(e.pointerType==='mouse'){inp.mode='mouse';inp.tx=x-view.fx;inp.ty=y-view.fy}else if(inp.drag?.id===e.pointerId&&G){const d=inp.drag;const bx=inp.tx??G.p.x,by=inp.ty??G.p.y;inp.tx=Math.max(13,Math.min(W-13,bx+(x-d.x)*1.35));inp.ty=Math.max(TOP+60,Math.min(FLOOR,by+(y-d.y)*1.35));d.x=x;d.y=y}}else if(e.pointerType==='mouse'){const i=items.findIndex(q=>inR(q,x,y));if(i>=0&&i!==focus){focus=i;au.play('ui')}cv.style.cursor=i>=0?'pointer':'default'}});
const up=e=>{if(e.pointerType==='mouse')inp.fire=false;if(inp.drag?.id===e.pointerId){inp.drag=null}};document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
addEventListener('contextmenu',e=>e.preventDefault());addEventListener('wheel',e=>{if(screen==='play'&&Math.abs(e.deltaY)>8&&performance.now()-wh>250){wh=performance.now();inp.swap=true}},{passive:true});let wh=0;
addEventListener('blur',()=>{inp.down.clear();inp.fire=false;app.pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden)app.pause();au.hush(document.hidden)});addEventListener('resize',()=>{resize();if(G)G.p.y=Math.min(G.p.y,FLOOR);draw()});
// ---- 돌리기 ----
let music='';
function tick(){T++;if(tst&&--tst.t<=0)tst=null;if(screen!=='play')return;const k=inp.down;let dx=0,dy=0;for(const q of k)if(MV[q]){dx+=MV[q][0];dy+=MV[q][1]}
 if(inp.mode==='touch'&&inp.tx!=null&&!G.p.alive)inp.tx=null;
 step(G,{dx:Math.sign(dx),dy:Math.sign(dy),tx:inp.mode==='key'?null:inp.tx,ty:inp.ty,fire:save.auto||inp.mode==='touch'||inp.fire||FIRE.some(f=>k.has(f)),cola:inp.cola,star:inp.star,swap:inp.swap});inp.cola=inp.star=inp.swap=false;
 for(const[n,x]of G.ev)au.play(n,x);runHints();
 if(G.t%20===0)for(const e of G.E)if(e.y>0&&(ENEMIES[e.type]||BOSSES[e.type])&&!save.seen.includes(e.type)){save.seen.push(e.type);keep()}
 if(G.banner?.t===108)say(`${G.banner.a} ${G.banner.b}`);
 const m=G.boss&&!G.boss.dying?'boss':G.state==='clear'?'':'s'+G.stage;if(m!==music){music=m;au.song(m)}
 if(G.state==='receipt'){rcp=0;go('receipt');music=''}else if(G.state==='over'&&G.st>30){record();go('over');au.song('');au.play('over');music=''}}
function draw(){items=[];hot=[];D[screen]();if(tst){const w=tw(tst.s)+28;rect((W-w)/2-1,H*.45-1,w+2,28,INK);rect((W-w)/2,H*.45,w,26,'#fff2a0');txt(tst.s,W/2,H*.45+5,'#4d1428',{a:.5})}if(focus>=items.length)focus=0;
 if(screen!=='play'&&!['story','end'].includes(screen)&&items[focus])say(items[focus].label);if(screen==='play')cv.style.cursor=inp.mode==='mouse'?'none':'default';flush()}
let prev=0,acc=0;function loop(t){requestAnimationFrame(loop);const d=Math.min(100,t-prev);prev=t;acc+=d;let n=0;while(acc>=16.6&&n<5){tick();acc-=16.667;n++}if(n)draw()}
async function boot(){$('retry').hidden=true;$('lt').textContent='기름 예열 중';$('pan').hidden=false;try{await load(p=>$('oil').style.width=p*100+'%');resize();$('load').hidden=true;cv.focus({preventScroll:true});go('title');requestAnimationFrame(t=>{prev=t;loop(t)})}catch(e){console.error(e);$('lt').textContent='재료를 받지 못해 가게 문을 열지 못했습니다. 인터넷 연결을 확인해 주세요.';$('pan').hidden=true;$('retry').hidden=false;$('retry').focus()}}
$('retry').onclick=boot;
if(new URLSearchParams(location.search).has('debug'))window.__t={set lesson(v){lesson=v},get G(){return G},set G(v){G=v},get screen(){return screen},go,start,save,inp,set page(v){page=v},mus:au};
boot();
