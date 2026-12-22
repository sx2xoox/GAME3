import {load,resize,flush,view,cv,c,spr,rect,ring,txt,tw,wrap,img} from './gfx.js';
import {field,backdrop,battle,housing,checker,won,INK} from './scene.js';
import {newGame,step,nextStage,bonus} from './game.js';
import {W,H,WEAPONS,WKEYS,ENEMIES,BOSSES,DIFF,STAGES} from './data.js';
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
 keys:()=>inp.mode==='mouse'?[['마우스','이동'],['왼쪽','발사'],['오른쪽','콜라'],['C','무적'],['휠','칸 바꿈'],['Esc','멈춤']]:[['방향키','이동'],['Z','발사'],['X','콜라'],['C','무적'],['Shift','칸 바꿈'],['Esc','멈춤']]};
const say=s=>{if(s!==lastSay){lastSay=s;$('say').textContent=s}};
function go(s,f=0){screen=s;focus=f;T=0;items=[];hot=[];inp.drag=null;inp.tx=null;if(s==='title')au.song('title')}
function start(stage=0,endless=false){G=newGame({pair:save.pair,diff:save.diff,stage,endless});inp.tx=null;inp.down.clear();go('play');au.song('s'+stage);hint=null}
function item(x,y,w,h,label,fn,o={}){const i=items.length;items.push({x:x+view.fx,y:y+view.fy,w,h,fn,label:o.say||label,o});return i===focus}
function plate(x,y,w,h,label,fn,o={}){const on=item(x,y,w,h,label,fn,o),dis=o.off;rect(x,y+2,w,h,INK);rect(x,y,w,h,INK);rect(x+1,y+1,w-2,h-2,on?'#d93a36':dis?'#b8a08a':'#fff8e4');rect(x+1,y+h-3,w-2,2,on?'#96253a':'#c9b7ac');txt(label,x+w/2,y+(h-14)/2-1,on?'#ffffff':dis?'#6d5a50':'#4d1428',{a:.5,f:o.big?'b':'m'});if(on){spr('drum',x-3+Math.round(Math.sin(T*.15)*1.4),y+h/2)}return on}
const paper=(x,y,w,h)=>{rect(x+3,y+4,w,h,INK);rect(x,y,w,h,'#fff8e4');for(let i=0;i<w;i+=8)rect(x+i,y+h,4,4,'#fff8e4')};
const dash=(x,y,w)=>{for(let i=0;i<w;i+=5)rect(x+i,y,3,1,'#b8a08a')};
// ---- 화면 ----
const D={
 title(){const b=img('bg1');c.drawImage(b,0,-560);c.globalAlpha=.25;rect(0,0,W,H,'#0c1016');c.globalAlpha=1;
  const row=['hen','fighter','pot','hen','silkie','bomber','hen','doctor','duck'];row.forEach((n,i)=>{const x=((i*38-T*.45)%342+342)%342-36;spr(n+[0,1,2,1][(T/7+i|0)%4],x,133+Math.sin(T*.05+i)*5)});
  c.drawImage(img('logo'),28,8+Math.round(Math.sin(T*.04)*2));
  c.drawImage(img('shop'),0,220);spr('ship1',224,340);
  const cont=save.stage>0;plate(45,154,180,27,cont?`${save.stage+1}단계부터 이어서`:'영업 시작',()=>cont?go('pick'):begin(),{big:1});
  if(cont)plate(45,187,88,26,'처음부터',()=>{save.stage=0;keep();begin()});else plate(45,187,88,26,save.clears?'심야 영업':'심야 잠김',()=>{if(save.clears){endless=true;go('pick')}else{toast('치느님을 만나고 오면 열립니다');au.play('no')}},{off:!save.clears,say:save.clears?'심야 영업, 끝없는 모드':'심야 영업은 한 번 깨면 열립니다'});
  plate(137,187,42,26,'도감',()=>go('codex'));plate(183,187,42,26,'설정',()=>{back='title';go('set')})},
 story(){rect(0,0,W,H,'#1a1418');const P=[['bag',`3년 전 비 오던 밤,\n반반치킨은 배달 한 건에서\n무를 빼먹었다.`],['eye',`하필 그날의 손님은\n기억력이 아주 좋았다.`],['army',`그리고 오늘 밤,\n닭들이 항의하러 온다.\n온 우주에서.`]],[k,s]=P[page];
  checker(0,40,W,6,6);checker(0,204,W,6,6);rect(0,46,W,158,['#2c4a4c','#33141f','#0e1c1e'][page]);
  if(k==='bag'){for(let i=0;i<60;i++)rect((i*53+T*.7)%W,46+(i*37+T*4)%158,1,5,'#5a8a90');rect(88,96,94,84,INK);rect(90,98,90,80,'#fff8e4');rect(90,98,90,14,'#d93a36');txt('반반치킨',135,99,'#ffd23f',{a:.5,f:'b'});rect(118,84,34,14,INK);rect(122,88,26,10,'#33605a');spr('drum',118,136,{k:2});spr('wingp',154,136,{k:2});if(T%40<26){ring(135,166,9,1,'#d93a36')}txt('무?',135,160,'#d93a36',{a:.5})}
  if(k==='eye')spr('bossc1',135,128,{a:Math.min(1,T/50)});
  if(k==='army'){for(let i=0;i<18;i++){const n=['hen','fighter','bomber','turkey','silkie','pot'][i%6];spr(n+[0,1,2,1][(T/7+i|0)%4],25+(i%6)*44,78+(i/6|0)*40+Math.sin(T*.08+i)*3)}}
  const n=Math.floor(T/2.2);s.split('\n').reduce((u,l,i)=>{txt(l.slice(0,Math.max(0,n-u)),W/2-tw(l)/2,226+i*20,'#fff8e4');return u+l.length},0);if(T%4===0&&n<s.length)au.play('ui');
  const f=()=>{if(n<s.length-1&&T<999){T=999;return}if(++page>=P.length){save.story=true;keep();go('pick')}else T=0};plate(85,312,100,24,page<2?'다음':'가게로',f);say(s.replace(/\n/g,' '))},
 pick(){rect(0,0,W,H,'#e8b03a');checker(0,0,W,6,6);checker(0,H-6,W,6,6);txt('반반 주문서',W/2,12,'#4d1428',{a:.5,f:'b'});txt('무기 두 개를 고르면 동시에 나갑니다',W/2,28,'#6d3630',{a:.5,f:'s'});let cur=null;
  WKEYS.forEach((k,i)=>{const x=9+(i%4)*64,y=44+(i>>2)*62,s=save.pair.indexOf(k),on=item(x,y,60,58,WEAPONS[k].name,()=>pickW(k),{say:`${WEAPONS[k].name}. ${WEAPONS[k].tip}${s>=0?'. 고름':''}`});if(on)cur=k;rect(x,y,60,58,on?'#d93a36':INK);rect(x+2,y+2,56,54,s>=0?'#fff2a0':'#fff8e4');rect(x+17,y+6,26,26,'#4d1428');spr('i_'+k,x+30,y+19);txt(WEAPONS[k].name,x+30,y+37,'#4d1428',{a:.5});if(s>=0){rect(x+2,y+2,13,13,'#d93a36');txt(s?'반':'반',x+9,y+3,'#fff8e4',{f:'s',a:.5})}});
  rect(9,172,252,26,'#4d1428');const q=cur||save.pair[0];txt(`${WEAPONS[q].name}: ${WEAPONS[q].tip}`,W/2,178,'#ffd23f',{a:.5});
  Object.entries(DIFF).forEach(([k,d],i)=>{const x=9+i*86,on=item(x,208,80,26,d.name,()=>{save.diff=k;keep();au.play('ui')},{say:`${d.name}. ${d.tip}`}),s=save.diff===k;if(on)cur='d'+k;rect(x,208,80,26,on?'#d93a36':INK);rect(x+2,210,76,22,s?'#fff2a0':'#fff8e4');if(s)rect(x+6,217,7,7,'#d93a36');txt(d.name,x+44,213,'#4d1428',{a:.5})});
  txt(DIFF[cur?.startsWith?.('d')&&DIFF[cur.slice(1)]?cur.slice(1):save.diff].tip,W/2,241,'#4d1428',{a:.5});
  spr('ship1',42,292);const a=save.pair;spr('i_'+a[0],76,292);txt('+',92,284,'#4d1428',{a:.5,f:'b'});spr('i_'+a[1],108,292);
  if(plate(130,268,128,32,endless?'심야 영업 시작':save.stage?`${save.stage+1}단계 배달 출발`:'배달 출발',()=>{const e=endless;endless=false;au.play('ok');start(e?0:save.stage,e)},{big:1}));plate(130,308,128,22,'뒤로',()=>{endless=false;go('title')})},
 play(){battle(G,save);if(hint){const L=wrap(hint.s,190),h=L.length*16+8;if(hint.t>0){hint.t--;const y=206;rect(30,y,210,h,INK);rect(31,y+1,208,h-2,'#fff2a0');L.forEach((l,i)=>txt(l,W/2,y+4+i*16,'#4d1428',{a:.5}))}}},
 pause(){battle(G,{shake:false});c.globalAlpha=.55;rect(0,0,W,H,'#0c1016');c.globalAlpha=1;paper(55,86,160,176);txt('잠시 준비 중',W/2,96,'#d93a36',{a:.5,f:'b'});dash(65,116,140);plate(70,126,130,26,'계속하기',()=>{go('play');au.play('ok')},{big:1});plate(70,160,130,24,'설정',()=>{back='pause';go('set')});plate(70,192,130,24,'영업 접기',()=>{record();G=null;go('title')});txt('접으면 이 단계부터 이어집니다',W/2,232,'#6d3630',{a:.5,f:'s'})},
 receipt(){battle(G,{shake:false});c.globalAlpha=.55;rect(0,0,W,H,'#0c1016');c.globalAlpha=1;const B=bonus(G),slide=Math.min(1,T/24),y=24-(1-slide)**2*340;paper(45,y,180,296);txt('반반치킨',W/2,y+10,'#4d1428',{a:.5,f:'b',k:2});txt(`${STAGES[G.stage].name} 배달 완료`,W/2,y+44,'#6d3630',{a:.5});dash(55,y+64,160);
  const n=Math.floor((T-30)/16);if(n>rcp&&n<=B.length+1){rcp=n;au.play('print')}B.forEach(([l,v],i)=>{if(i<n){txt(l,56,y+74+i*22,'#3a2a30');txt(v?'+'+won(v):'0원',214,y+74+i*22,l.startsWith('사고')?'#d93a36':'#3a2a30',{a:1})}});dash(55,y+166,160);const s=B.reduce((a,b)=>a+b[1],0);
  if(n>B.length){txt('서비스 합계',56,y+176,'#3a2a30');txt('+'+won(s),214,y+176,'#d93a36',{a:1,f:'b'});txt('총 매출',56,y+200,'#3a2a30');txt(won(G.won+s),214,y+200,'#d93a36',{a:1,f:'b'});if(!G.stat.lost&&T%60<44)txt('참 잘했어요',W/2,y+222,'#d93a36',{a:.5,f:'s'})}
  plate(75,y+248,120,28,G.stage<2||G.endless?'다음 단계로':'손님 만나기',()=>{if(n<=B.length){T=30+16*(B.length+2);return}G.won+=s;const st=G.stage;nextStage(G);if(G.state==='ending'){page=0;record(true);go('end');au.song('title')}else{if(!G.endless){save.stage=Math.max(save.stage,G.stage)}keep();rcp=0;go('play');au.song('s'+G.stage)}})},
 over(){battle(G,{shake:false});c.globalAlpha=Math.min(.6,T/60);rect(0,0,W,H,'#33141f');c.globalAlpha=1;if(T<40)return;paper(45,54,180,226);txt('영업 종료',W/2,64,'#d93a36',{a:.5,f:'b',k:2});dash(55,100,160);txt('오늘 매출',56,110,'#3a2a30');txt(won(G.won),214,110,'#d93a36',{a:1,f:'b'});txt('잡은 닭',56,130,'#3a2a30');txt(G.kills+'마리',214,130,'#3a2a30',{a:1});txt('도착한 곳',56,150,'#3a2a30');txt(`${G.stage+1}단계 ${Math.max(1,G.wave+1)}/7`,214,150,'#3a2a30',{a:1});if(newBest&&T%50<36)txt('최고 매출 갱신!',W/2,172,'#d93a36',{a:.5});dash(55,192,160);
  plate(65,204,140,28,G.endless?'다시 심야 영업':`${G.stage+1}단계 다시`,()=>{au.play('ok');start(G.endless?0:G.stage,G.endless)},{big:1});plate(65,240,140,22,'가게로',()=>{G=null;go('title')})},
 end(){const L=[['치느님',`…여기가 반반치킨이냐.`],['치느님',`3년 전, 나는 분명히\n"무 많이"라고 적었다.`],['배달부',`죄송합니다.\n지금 바로 드리겠습니다.`],['치느님',`…아삭하군.\n별 다섯 개다.`],['',`닭이 왜 치킨을 시켰는지는\n아무도 묻지 않기로 했다.`]];const y=(T*.3)%720;c.drawImage(img('bg3'),0,y);c.drawImage(img('bg3'),0,y-720);
  if(page<L.length){const[w,s]=L[page];spr((page<3?'bossd':'bossc')+[0,1,2,1][(T/12|0)%4],135,118+Math.sin(T*.05)*4);spr('ship1',135,226);if(page===2)for(let i=0;i<8;i++)spr('mu',135+(i%4-1.5)*13,226-Math.min(60,T)*.9-(i>>2)*12);if(page===3)for(let i=0;i<5;i++)if(T>14+i*9)txt('★',87+i*24,196,'#ffd23f',{a:.5,o:INK,f:'b'});
   rect(12,250,246,68,INK);rect(14,252,242,64,'#fff8e4');if(w){rect(20,243,tw(w)+12,18,'#d93a36');txt(w,26,245,'#fff8e4')}const n=Math.floor(T/2);s.split('\n').reduce((u,l,i)=>{txt(l.slice(0,Math.max(0,n-u)),26,266+i*19,'#4d1428');return u+l.length},0);say((w?w+': ':'')+s.replace(/\n/g,' '));plate(176,324,82,22,'다음',()=>{if(n<s.length){T=999;return}page++;T=0;if(page===3)au.play('star');if(page===L.length)au.play('clear')})}
  else{c.globalAlpha=.5;rect(0,0,W,H,'#0c1016');c.globalAlpha=1;c.drawImage(img('logo'),28,14);paper(45,136,180,140);txt('배달 완료',W/2,144,'#d93a36',{a:.5,f:'b'});dash(55,162,160);[['총 매출',won(G.won)],['잡은 닭',G.kills+'마리'],['챙긴 무',G.total.mu+'개'],['난이도',DIFF[G.diff].name]].forEach(([a,b],i)=>{txt(a,56,168+i*19,'#3a2a30');txt(b,214,168+i*19,'#3a2a30',{a:1})});txt(newBest?'최고 매출 갱신!':'심야 영업이 열렸습니다',W/2,254,'#d93a36',{a:.5});plate(75,298,120,28,'가게로',()=>{G=null;go('title')},{big:1})}},
 codex(){rect(0,0,W,H,'#e8b03a');checker(0,0,W,6,6);txt('손님 도감',W/2,11,'#4d1428',{a:.5,f:'b'});const all=[...Object.keys(ENEMIES),...Object.keys(BOSSES)];all.forEach((k,i)=>{const x=10+(i%5)*51,y=30+(i/5|0)*52,ok=save.seen.includes(k),nm=ok?(ENEMIES[k]||BOSSES[k]).name:'아직 못 만남',on=item(x,y,46,48,nm,()=>au.play('ui'),{});if(on)cod=i;rect(x,y,46,48,on?'#d93a36':INK);rect(x+2,y+2,42,44,ok?'#2c4a4c':'#a8762a');c.save();c.beginPath();c.rect(x+2,y+2,42,44);c.clip();const n=ENEMIES[k]?k+(on?[0,1][(T/8|0)%2]:1):k==='bossb'?k:k+'1';if(ok)spr(n,x+23,y+24,BOSSES[k]?{k:.45}:undefined);else txt('?',x+23,y+12,'#6d3a1a',{a:.5,f:'b',k:2});c.restore()});
  const k=all[cod]||all[0],ok=save.seen.includes(k),e=ENEMIES[k],b=BOSSES[k];paper(10,192,250,120);if(ok){rect(18,200,72,84,'#2c4a4c');const n=b?(k==='bossb'?k:k+[0,1,2,1][(T/10|0)%4]):k+(e.fr===2?(T/8|0)%2:[0,1,2,1][(T/8|0)%4]);spr(n,54,242,b?{k:k==='bossb'?.37:.6}:{k:e.hw>14?1:2});txt((e||b).name,100,202,'#d93a36',{f:'b'});if(e){txt(`체력 ${e.hp}${e.armor?' + 냄비 '+e.armor:''}`,100,220,'#6d3630');txt(won(e.won),100,236,'#6d3630');wrap(e.tip,150).forEach((l,i)=>txt(l,100,256+i*16,'#3a2a30'))}else{txt(b.title,100,220,'#6d3630');txt('보너스 '+won(b.won),100,236,'#6d3630');txt('예고선을 보고 피하자.',100,256,'#3a2a30')}}else{txt('아직 못 만난 손님입니다.',135,236,'#6d3630',{a:.5});txt('배달을 나가면 채워집니다.',135,254,'#6d3630',{a:.5})}
  plate(85,326,100,24,'뒤로',()=>go('title'))},
 set(){rect(0,0,W,H,'#e8b03a');checker(0,0,W,6,6);checker(0,H-6,W,6,6);txt('설정',W/2,16,'#4d1428',{a:.5,f:'b',k:2});
  [['음악','music'],['효과음','sfx']].forEach(([l,k],i)=>{const y=60+i*48,on=item(20,y,230,40,l,(px)=>{if(px!=null){save[k]=Math.max(0,Math.min(10,Math.round((px-view.fx-98)/12)))}else save[k]=(save[k]+1)%11;applyVol();keep();au.play('eat')},{say:`${l} ${save[k]}`,adj:d=>{save[k]=Math.max(0,Math.min(10,save[k]+d));applyVol();keep();au.play('eat')}});rect(20,y,230,40,on?'#d93a36':INK);rect(22,y+2,226,36,'#fff8e4');txt(l,32,y+12,'#4d1428');for(let j=0;j<10;j++)rect(98+j*12,y+12,10,16,j<save[k]?'#d93a36':'#d8c8b8');txt(save[k],240,y+13,'#4d1428',{a:1})});
  [['화면 흔들림','shake','타격 때 화면이 흔들리고 번쩍입니다'],['자동 발사','auto','버튼을 누르지 않아도 계속 쏩니다']].forEach(([l,k,t],i)=>{const y=162+i*56,on=item(20,y,230,48,l,()=>{save[k]=!save[k];keep();au.play('ui')},{say:`${l} ${save[k]?'켜짐':'꺼짐'}`});rect(20,y,230,48,on?'#d93a36':INK);rect(22,y+2,226,44,'#fff8e4');txt(l,32,y+7,'#4d1428');txt(t,32,y+26,'#6d3630',{f:'s'});rect(202,y+7,38,16,save[k]?'#d93a36':'#6d4a3e');rect(save[k]?224:204,y+9,14,12,'#fff8e4');txt(save[k]?'켬':'끔',save[k]?213:229,y+9,'#ffffff',{f:'s',a:.5});});
  plate(85,300,100,28,'뒤로',()=>go(back),{big:1})}};
let endless=false,tst=null;const toast=s=>{tst={s,t:130};say(s)};
function begin(){au.play('ok');page=0;endless=false;go(save.story?'pick':'story')}
function pickW(k){const p=save.pair;if(p.includes(k)){p.reverse()}else{p.shift();p.push(k)}keep();au.play('weapon')}
function record(clear){newBest=G.won>(save.best[G.diff]||0);if(newBest)save.best[G.diff]=G.won;if(clear){save.clears++;save.stage=0}keep()}
const HINTS=[['move',()=>G.wave===0&&G.t>60,()=>inp.mode==='touch'?'화면을 끌어서 움직이세요. 발사는 자동입니다.':inp.mode==='mouse'?'마우스로 움직입니다. 오른쪽 버튼은 콜라 폭탄!':'방향키로 움직입니다. X는 콜라 폭탄!'],['crate',()=>G.I.some(i=>i.k==='crate'),()=>'배달 상자는 새 무기! 표시된 칸이 바뀝니다.'],['fire',()=>G.I.some(i=>i.k==='fire'),()=>'불소스는 약한 쪽 무기를 한 단 올려 줍니다.'],['mu',()=>G.stat.mu>0,()=>'치킨무 10개를 모으면 무적이 됩니다.'],['full',()=>G.mu>=10,()=>inp.mode==='touch'?'무적 버튼을 누르세요!':'C를 눌러 무적!']];
function runHints(){if(hint?.t>0||G.state!=='play')return;for(const[k,f,s]of HINTS)if(!save.hint.includes(k)&&f()){save.hint.push(k);keep();hint={s:s(),t:230};say(hint.s);break}}
// ---- 입력 ----
const MV={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},FIRE=['KeyZ','Space','KeyJ'];
function nav(dx,dy){const a=items[focus];if(!a)return;if(dx&&a.o.adj){a.o.adj(dx);return}let b=-1,m=1e9;const ax=a.x+a.w/2,ay=a.y+a.h/2;items.forEach((q,i)=>{if(i===focus)return;const x=q.x+q.w/2-ax,y=q.y+q.h/2-ay,f=dx?x*dx:y*dy,s=dx?Math.abs(y):Math.max(0,Math.abs(x)-(q.w+a.w)/2+8);if(f<4||dx&&s>14)return;const v=f+s*2.2;if(v<m){m=v;b=i}});if(b>=0){focus=b;au.play('ui')}}
addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const k=e.code,mv=MV[k];if(mv||FIRE.includes(k)||k==='Enter')e.preventDefault();if($('load').hidden===false)return;au.unlock();
 if(k==='KeyM'&&!e.repeat){const on=save.music+save.sfx>0;if(on){save.pm=[save.music,save.sfx];save.music=save.sfx=0}else[save.music,save.sfx]=save.pm||[6,8];applyVol();keep();toast(on?'소리 끔':'소리 켬');return}
 if(screen==='play'){if(mv){inp.mode='key';inp.tx=null}inp.down.add(k);if(e.repeat)return;if(k==='KeyX'||k==='KeyK')inp.cola=true;if(k==='KeyC'||k==='KeyL')inp.star=true;if(k.startsWith('Shift')||k==='KeyV')inp.swap=true;if(k==='Escape'||k==='KeyP')app.pause();return}
 if(mv)nav(...mv);else if(!e.repeat&&(k==='Enter'||FIRE.includes(k)))press(items[focus]);else if(k==='Escape'||k==='KeyP'&&screen==='pause'){if(screen==='pause')go('play');else if(screen==='set')go(back);else if(['pick','codex'].includes(screen)){endless=false;go('title')}else if(screen==='story'){page=9;save.story=true;keep();go('pick')}}});
addEventListener('keyup',e=>inp.down.delete(e.code));
const press=(i,px)=>{if(i){if(!['meta'].includes(i.o?.x))au.play('ok');i.fn(px)}};
const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*view.W,(e.clientY-r.top)/r.height*view.H]},inR=(q,x,y,p=0)=>x>=q.x-p&&x<q.x+q.w+p&&y>=q.y-p&&y<q.y+q.h+p;
document.addEventListener('pointerdown',e=>{if(!$('load').hidden)return;e.preventDefault();cv.focus({preventScroll:true});au.unlock();const[x,y]=pos(e),t=e.pointerType!=='mouse';
 if(screen==='play'){const h=hot.find(q=>inR(q,x,y,3));if(h&&e.button===0){h.fn();return}inp.mode=t?'touch':'mouse';if(t){if(!inp.drag)inp.drag={id:e.pointerId,x,y};}else{if(e.button===2)inp.cola=true;else if(e.button===1)inp.star=true;else inp.fire=true;inp.tx=x-view.fx;inp.ty=y-view.fy}return}
 if(e.button!==0)return;const i=items.findIndex(q=>inR(q,x,y,2));if(i>=0){focus=i;press(items[i],items[i].o.adj&&x>view.fx+92?x:undefined)}});
document.addEventListener('pointermove',e=>{const[x,y]=pos(e);if(screen==='play'){if(e.pointerType==='mouse'){inp.mode='mouse';inp.tx=x-view.fx;inp.ty=y-view.fy}else if(inp.drag?.id===e.pointerId&&G){const d=inp.drag;const bx=inp.tx??G.p.x,by=inp.ty??G.p.y;inp.tx=Math.max(13,Math.min(W-13,bx+(x-d.x)*1.35));inp.ty=Math.max(60,Math.min(H-20,by+(y-d.y)*1.35));d.x=x;d.y=y}}else if(e.pointerType==='mouse'){const i=items.findIndex(q=>inR(q,x,y));if(i>=0&&i!==focus){focus=i;au.play('ui')}cv.style.cursor=i>=0?'pointer':'default'}});
const up=e=>{if(e.pointerType==='mouse')inp.fire=false;if(inp.drag?.id===e.pointerId){inp.drag=null}};document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
addEventListener('contextmenu',e=>e.preventDefault());addEventListener('wheel',e=>{if(screen==='play'&&Math.abs(e.deltaY)>8&&performance.now()-wh>250){wh=performance.now();inp.swap=true}},{passive:true});let wh=0;
addEventListener('blur',()=>{inp.down.clear();inp.fire=false;app.pause()});document.addEventListener('visibilitychange',()=>{if(document.hidden)app.pause();au.hush(document.hidden)});addEventListener('resize',()=>{resize();hot=[];items=[]});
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
function draw(){items=[];hot=[];rect(0,0,view.W,view.H,'#96253a');const inG=G&&!['title','pick','story','codex'].includes(screen)&&!(screen==='set'&&back==='title')&&screen!=='end';housing(inG?G:null,app);field(()=>{D[screen]();if(tst){rect(20,150,230,24,INK);rect(21,151,228,22,'#fff2a0');txt(tst.s,W/2,155,'#4d1428',{a:.5})}});if(focus>=items.length)focus=0;
 if(screen!=='play'&&!['story','end'].includes(screen)&&items[focus])say(items[focus].label);cv.style.cursor=screen==='play'?(inp.mode==='mouse'?'none':'default'):cv.style.cursor;flush()}
let prev=0,acc=0;function loop(t){requestAnimationFrame(loop);const d=Math.min(100,t-prev);prev=t;acc+=d;let n=0;while(acc>=16.6&&n<5){tick();acc-=16.667;n++}if(n)draw()}
async function boot(){$('retry').hidden=true;$('lt').textContent='기름 예열 중';$('pan').hidden=false;try{await load(p=>$('oil').style.width=p*100+'%');resize();$('load').hidden=true;cv.focus({preventScroll:true});go('title');requestAnimationFrame(t=>{prev=t;loop(t)})}catch(e){console.error(e);$('lt').textContent='재료를 받지 못해 가게 문을 열지 못했습니다. 인터넷 연결을 확인해 주세요.';$('pan').hidden=true;$('retry').hidden=false;$('retry').focus()}}
$('retry').onclick=boot;
if(new URLSearchParams(location.search).has('debug'))window.__t={get G(){return G},set G(v){G=v},get screen(){return screen},go,start,save,inp,set page(v){page=v},mus:au};
boot();
