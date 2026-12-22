// node render.mjs — SVG를 out/에 쓰고 PNG로 렌더링
import {createRequire} from 'module';import fs from 'fs';import {svg,g} from './lib.mjs';import C from './characters.mjs';
const require=createRequire(import.meta.url);const {chromium}=require(process.env.PW||'playwright');
fs.mkdirSync('out',{recursive:true});
const jobs=[];
let x=0,row=0,s='';Object.entries(C).forEach(([k,[a,w]],i)=>{jobs.push([k,w,700,a]);if(i==3){x=0;row=1}s+=g(`translate(${x+(700-w)/2} ${row*720+10})`,a);x+=700});
jobs.push(['characters',2100,1450,`<rect width="2100" height="1450" fill="#e8d3a8"/>`+s]);
let css='';
if(fs.existsSync('backgrounds.mjs')){const m=await import('./backgrounds.mjs');for(const[k,b]of Object.entries(m.default))jobs.push([k,1600,900,b]);
 // 배경 위 가독성 확인용 합성 컷
 const put=(k,x,y,s,f)=>g(`translate(${x} ${y}) scale(${f?-s:s} ${s}) translate(${-C[k][1]/2} -642)`,C[k][0]);
 const B=m.default,sc=[[B.korea,put('human',980,850,.46)+put('goblin',330,860,.42,1)+put('slime',590,880,.3)],[B.hongkong,put('demon',930,860,.56)+put('human',420,860,.42,1)],[B.bathhouse,put('slime',470,850,.46)+put('human',1130,860,.44)],[B['dry-sea'],put('beast',1130,850,.46)+put('cow',340,850,.42)]];
 // clipPath id가 배경끼리 겹치지 않게 분리
 jobs.push(['scenes',3200,1800,sc.map(([b,c],i)=>g(`translate(${i%2*1600} ${(i>>1)*900})`,b+c)).join('')])}
const b=await chromium.launch();const pg=await b.newPage({viewport:{width:2100,height:1450}});
for(const f of (process.env.FONTCSS||'').split(',').filter(Boolean)){const dir=f.replace(/[^/]*$/,'');css+=fs.readFileSync(f,'utf8').replace(/url\(\.\/(files\/[^)]+woff2)\)/g,(_,u)=>`url(data:font/woff2;base64,${fs.readFileSync(dir+u).toString('base64')})`)}
for(const[k,w,h,a]of jobs){const o=svg(w,h,a);fs.writeFileSync(`out/${k}.svg`,o);if(process.argv[2]&&!process.argv[2].split(',').includes(k))continue;
 await pg.setViewportSize({width:w,height:h});await pg.setContent(`<style>${css}body{margin:0}svg{display:block}</style>${o}`);await pg.evaluate(()=>document.fonts.ready);await pg.screenshot({path:`out/${k}.png`,omitBackground:true})}
await b.close();
