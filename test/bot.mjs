// 단순 회피 봇. 밸런스 확인과 전체 진행 검증에 쓴다.
import {newGame,step,nextStage} from '../src/game.js';
import {W,H,TOP,FLOOR,setWorld} from '../src/data.js';
export const lcg=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
export function think(G,acc=1){const p=G.p;let best=null,m=1e9;const T=G.E.filter(e=>e.delay<=0&&e.y>0&&!e.shield).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x)-(a.y-b.y)*.3)[0];
 const it=G.I.find(i=>i.k==='crate'||i.k==='fire'||i.k==='helmet');
 for(const dx of[-1,0,1])for(const dy of[-1,0,1]){let c=0;for(const h of[4,9,15,22]){const x=Math.min(W-13,Math.max(13,p.x+dx*2.7*Math.min(h,12))),y=Math.min(FLOOR,Math.max(TOP+60,p.y+dy*2.7*Math.min(h,12)));
   for(const b of G.EB){const d=Math.hypot(b.x+b.vx*h-x,b.y+b.vy*h-y);if(d<20)c+=(22-d)*8/h*4*acc}
   for(const e of G.E){if(e.delay>0||e.fade>20)continue;const vx=e.act?.vx||0,vy=e.act?.vy||0,d=Math.hypot(e.x+vx*h-x,e.y+vy*h-y)-e.hw;if(d<20)c+=(24-d)*6;if(e.run&&Math.abs(e.y-y)<26)c+=60;if(e.tell!=null&&e.boss&&Math.abs(e.tell-x)<50)c+=60;if(e.aim){const a=e.aim.a;const q=Math.abs((x-e.x)*Math.sin(a)-(y-e.y)*Math.cos(a));if(e.aim.lock&&q<12)c+=50}}
   for(const z of G.zones)if(Math.abs(z.x+(z.vx||0)*h-x)<z.w/2+9)c+=80}
  const gx=it?it.x:T?T.x:W/2,gy=it?Math.max(200,it.y):T&&G.slots.some(s=>s.k==='volt'||s.k==='flour')?Math.min(FLOOR-40,T.y+130):FLOOR-40;c+=Math.abs(p.x+dx*12-gx)*.22+Math.abs(p.y+dy*12-gy)*.2;if(c<m){m=c;best=[dx,dy]}}
 return{dx:best[0],dy:best[1],fire:true,cola:p.alive&&p.inv<=0&&m>420&&G.t%30===0,star:G.mu>=10&&(m>150||G.boss)}}
export function run({seed=1,limit=60*60*18,...o}={}){const G=newGame({...o,rnd:lcg(seed)});let n=0;const log=[];let k='';
 while(n++<limit&&G.state!=='over'&&G.state!=='ending'){const q=`${G.stage+1}-${G.wave+1}`;if(q!==k){log.push([q,Math.round(n/60),G.lives,G.slots.map(s=>s.k+s.lv).join('+')]);k=q}step(G,think(G));if(G.state==='receipt')nextStage(G)}
 return{G,n,log}}
if(globalThis.process?.argv[1]?.endsWith('bot.mjs')){const[,,diff='mid',a=1,b=4,w,h,top,pad]=process.argv;if(w)setWorld(+w,+h,+top,+pad);for(let s=+a;s<=+b;s++){const r=run({seed:s*77,diff});const m={};for(const[k,t]of r.log)m[k]=t;const ks=Object.keys(m);const d=ks.slice(1).map((k,i)=>k.endsWith('-0')?'':`${ks[i+1]}:${(m[ks[i+2]]??Math.round(r.n/60))-m[k]}`).filter(Boolean).join(' ');
 console.log(diff,s,r.G.state,`${r.G.stage+1}-${r.G.wave+1}`,Math.round(r.n/60)+'s 목숨',r.G.lives,r.G.slots.map(s=>s.k+s.lv).join('+'),r.G.won,'\n   ',d)}}
