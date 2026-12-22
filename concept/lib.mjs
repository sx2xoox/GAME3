// 공통 화풍: 굵은 먹선 + 평면색 + 왼쪽 위 광원(오른쪽 아래로 그늘면)
export const INK='#2b1720';
let n=0;
export const el=(x,y,a,b=a)=>`M${x-a} ${y}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`;
export const p=(d,fill='none',o='')=>`<path d="${d}" fill="${fill}" ${o}/>`;
export const ln=(d,w=7,c=INK,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
// 덩어리: 그늘색 위에 밝은 면을 광원 쪽으로 밀어 얹는다
export const form=(d,base,shade,{dx=-14,dy=-10,inner='',sw=8,line=d}={})=>{const i='c'+n++;
 return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${p(d,shade)}<path d="${d}" fill="${base}" transform="translate(${dx} ${dy})"/>${inner}</g>${ln(line,sw)}`};
export const limb=(d,w,base,shade)=>ln(d,w+15)+ln(d,w,shade)+ln(d,w*.68,base,`transform="translate(${-w*.13} ${-w*.1})"`);
export const g=(t,s)=>`<g transform="${t}">${s}</g>`;
export const svg=(w,h,s)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`;
export const rng=s=>()=>{s=s*16807%2147483647;return s/2147483647};
