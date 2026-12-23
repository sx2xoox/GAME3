// 손맛 의도
// 젓가락=정직한 연사, 튀김가루=붙어야 센 산탄, 양념포=느리지만 뭉친 적을 태움, 생맥주=버티고 지지는 줄기,
// 떡사리=벽을 이용하는 튕김, 파채=조준을 덜어주는 유도, 뒤집개=두 번 때리는 왕복, 전기구이=줄줄이 감전
// 전장은 창 전체다. 세로를 360에 맞추고 가로는 창 비율을 따른다(세로 화면은 가로 270 기준).
// TOP=대형이 비켜야 할 위쪽 여백, FLOOR=배달부가 내려갈 수 있는 끝, WX=기준 폭 대비 넓이(1~2.3), K=0~1
export let W=270,H=360,TOP=0,FLOOR=340,WX=1,K=0;
export function setWorld(w,h,top=0,pad=20){W=w;H=h;TOP=top;FLOOR=h-pad;WX=Math.max(1,Math.min(2.3,w/270));K=(WX-1)/1.3}
export const WEAPONS={
 chop:{name:'젓가락',tip:'곧게 빠르게 연사',f:1},
 flour:{name:'튀김가루',tip:'가까울수록 아픈 산탄',f:1.55},
 sauce:{name:'양념포',tip:'터지고 불붙는 양념',f:.8},
 beer:{name:'생맥주',tip:'다 꿰뚫는 줄기',f:.72},
 tteok:{name:'떡사리',tip:'벽과 닭에 튕긴다',f:.85},
 onion:{name:'파채',tip:'알아서 쫓아간다',f:.74},
 spat:{name:'뒤집개',tip:'나갔다 돌아온다',f:.95},
 volt:{name:'전기구이',tip:'옆 닭까지 감전',f:.62}};
export const WKEYS=Object.keys(WEAPONS);
export const DPS=[19,25,31,38,46],MAXLV=5;
// hw,hh=피격 반너비·반높이
export const ENEMIES={
 chick:{name:'병아리',hp:4,hw:7,hh:7,won:100,spr:'chick',fr:2,tip:'떼로 쏟아진다. 한 마리는 귀엽다.'},
 hen:{name:'흰닭',hp:11,hw:10,hh:12,won:200,spr:'hen',fr:3,tip:'줄 맞춰 서서 알을 떨군다.'},
 pot:{name:'냄비닭',hp:11,armor:16,hw:10,hh:13,won:350,spr:'pot',fr:3,tip:'양은냄비부터 벗겨야 한다.'},
 fighter:{name:'싸움닭',hp:18,hw:10,hh:12,won:400,spr:'fighter',fr:3,tip:'부르르 떨면 곧 달려든다.'},
 bomber:{name:'폭탄닭',hp:20,hw:10,hh:12,won:450,spr:'bomber',fr:3,tip:'빨개진 왕란은 사방으로 터진다.'},
 duck:{name:'용병 오리',hp:16,hw:10,hh:12,won:500,spr:'duck',fr:3,tip:'빨간 선이 보이면 비켜라.'},
 silkie:{name:'오골계',hp:20,hw:10,hh:12,won:550,spr:'silkie',fr:3,tip:'사라졌다 옆에서 나타난다.'},
 doctor:{name:'수의사닭',hp:22,hw:10,hh:12,won:600,spr:'doctor',fr:3,tip:'다친 닭을 고친다. 먼저 잡자.'},
 fat:{name:'씨암탉',hp:58,hw:17,hh:18,won:900,spr:'fat',fr:3,tip:'쓰러지면 병아리가 우르르.'},
 turkey:{name:'칠면조',hp:52,hw:16,hh:18,won:1000,spr:'turkey',fr:3,tip:'꼬리를 펴고 옥수수를 뿌린다.'},
 ostrich:{name:'타조',hp:46,hw:18,hh:16,won:1200,spr:'ostrich',fr:3,tip:'경고선이 뜬 줄로 질주한다.'}};
export const BOSSES={
 bossa:{name:'벼슬장군',title:'골목 상공 사령관',hp:1050,won:20000},
 bossb:{name:'닭장 전함',title:'궤도 양계장',hp:1500,won:40000},
 bossc:{name:'치느님',title:'불만 접수한 고객',hp:3000,won:80000}};
export const DIFF={
 mild:{name:'순한맛',tip:'탄이 느리고 배달차가 5대',rate:.65,spd:.8,hp:.85,lives:5,won:.7},
 mid:{name:'보통맛',tip:'처음이면 이걸로',rate:1,spd:1,hp:1,lives:3,won:1},
 hot:{name:'매운맛',tip:'물 찾아도 소용없다',rate:1.5,spd:1.2,hp:1.25,lives:3,won:1.5}};
// 웨이브: g=첫 무리, r=첫 무리가 셋 이하로 줄면 오는 증원
const g=(e,n,form,o={})=>({e,n,form,...o});
export const STAGES=[
 {name:'우리 동네 상공',waves:[
  {t:'첫 손님',g:[g('hen',14,'grid',{cols:7,y:50})],r:[g('hen',12,'arc',{y:64})]},
  {t:'병아리 하교 시간',g:[g('chick',22,'snake',{gap:13}),g('chick',14,'fall',{at:260,gap:22})],r:[g('hen',8,'grid',{cols:8,y:44}),g('chick',16,'fall',{gap:18})]},
  {t:'냄비 들고 줄 서기',g:[g('pot',5,'grid',{cols:5,y:40}),g('hen',12,'grid',{cols:6,y:78})],r:[g('hen',12,'snake',{gap:15}),g('pot',4,'arc',{y:50})]},
  {t:'싸움닭 도장',g:[g('fighter',7,'arc',{y:52}),g('chick',14,'fall',{at:200,gap:26})],r:[g('fighter',5,'grid',{cols:5,y:46}),g('hen',8,'ring',{r:70})]},
  {t:'강강술래',g:[g('hen',12,'ring',{r:72}),g('fat',1,'grid',{cols:1,y:112})],r:[g('pot',8,'ring',{r:60}),g('hen',10,'ring',{r:98,rev:1})]},
  {t:'비 대신 왕란',g:[g('bomber',4,'grid',{cols:4,y:44}),g('hen',14,'eight',{gap:15}),g('pot',4,'grid',{cols:4,y:84,at:120})],r:[g('bomber',5,'arc',{y:50}),g('fat',2,'grid',{cols:2,y:96,sx:90}),g('chick',14,'fall',{at:120,gap:22})]},
  {t:'벼슬장군',boss:'bossa'}]},
 {name:'궤도 양계장',waves:[
  {t:'무중력 산란',g:[g('hen',16,'eight',{gap:14}),g('bomber',4,'grid',{cols:4,y:44})],r:[g('silkie',5,'arc',{y:54}),g('hen',14,'snake',{gap:15})]},
  {t:'타조 고속도로',g:[g('ostrich',4,'run',{gap:150}),g('chick',20,'fall',{at:60,gap:24})],r:[g('ostrich',4,'run',{gap:110}),g('fighter',6,'arc',{y:50})]},
  {t:'오골계의 밤',g:[g('silkie',9,'arc',{y:60}),g('pot',5,'grid',{cols:5,y:112})],r:[g('silkie',8,'ring',{r:78}),g('bomber',3,'grid',{cols:3,y:44,sx:80})]},
  {t:'고용된 오리들',g:[g('duck',6,'grid',{cols:6,y:40}),g('hen',14,'snake',{gap:16,at:120})],r:[g('duck',5,'arc',{y:48}),g('pot',10,'eight',{gap:16})]},
  {t:'응급실',g:[g('doctor',3,'grid',{cols:3,y:38}),g('pot',6,'grid',{cols:6,y:76}),g('fighter',5,'grid',{cols:5,y:112})],r:[g('doctor',2,'grid',{cols:2,y:36,sx:110}),g('fat',3,'grid',{cols:3,y:84,sx:76}),g('duck',3,'grid',{cols:3,y:128,sx:70,at:120})]},
  {t:'추수감사절 복수',g:[g('turkey',4,'grid',{cols:4,y:58,sx:58}),g('chick',26,'snake',{gap:12,at:200}),g('fighter',4,'arc',{y:110,at:380})],r:[g('turkey',5,'arc',{y:56}),g('ostrich',3,'run',{gap:130,at:120}),g('hen',12,'eight',{gap:15,at:60})]},
  {t:'닭장 전함',boss:'bossb'}]},
 {name:'치느님 신전',waves:[
  {t:'공양 행렬',g:[g('fat',3,'grid',{cols:3,y:52,sx:78}),g('silkie',6,'ring',{r:88})],r:[g('turkey',3,'grid',{cols:3,y:50,sx:80}),g('fighter',8,'ring',{r:92})]},
  {t:'저격수의 정원',g:[g('duck',8,'arc',{y:44}),g('doctor',2,'grid',{cols:2,y:92,sx:90}),g('chick',20,'fall',{at:160,gap:20})],r:[g('duck',6,'ring',{r:80}),g('fat',2,'grid',{cols:2,y:60,sx:150}),g('doctor',1,'grid',{cols:1,y:112})]},
  {t:'쌍타조',g:[g('ostrich',7,'run',{gap:95}),g('hen',18,'eight',{gap:12,at:80})],r:[g('ostrich',8,'run',{gap:80}),g('silkie',7,'arc',{y:56})]},
  {t:'이중 술래',g:[g('pot',8,'ring',{r:54}),g('fighter',10,'ring',{r:94,rev:1})],r:[g('silkie',7,'ring',{r:52}),g('duck',5,'ring',{r:98,rev:1}),g('chick',24,'fall',{at:100,gap:16})]},
  {t:'융단 폭격',g:[g('bomber',7,'grid',{cols:7,y:40}),g('turkey',3,'grid',{cols:3,y:88,sx:80,at:90})],r:[g('bomber',8,'eight',{gap:26}),g('fat',3,'grid',{cols:3,y:50,sx:80}),g('fighter',5,'arc',{y:120,at:120})]},
  {t:'전원 집합',g:[g('doctor',2,'grid',{cols:2,y:34,sx:110}),g('duck',4,'grid',{cols:4,y:70}),g('silkie',5,'arc',{y:108,at:60}),g('turkey',2,'grid',{cols:2,y:52,sx:190,at:260}),g('fighter',6,'ring',{r:80,at:480}),g('ostrich',2,'run',{gap:200,at:500})]},
  {t:'치느님',boss:'bossc'}]}];
export const NEED_DRUM=10,NEED_MU=10;
