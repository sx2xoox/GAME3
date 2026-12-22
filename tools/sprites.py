"""도트 원본. python3 tools/sprites.py → assets/atlas.png, src/atlas.js"""
import os,json,math,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from px import *
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
WHT=('#ffffff','#f7efe0','#c9b7ac','#6b5358'); RED=('#ff7a62','#d93a36','#96253a','#4d1428'); ORG=('#ffc266','#f0922e','#b85a24','#5e2a1e')
YEL=('#fff2a0','#ffd23f','#d9942a','#6e4218'); BRN=('#cf8a52','#a35a37','#6d3630','#371a20'); BLK=('#6d6a80','#3a3848','#25222f','#13101a')
TEL=('#a4f0d8','#3fb8a4','#22797c','#123f4c'); GRN=('#c3e06a','#6fae45','#3c7440','#1f4030'); STL=('#f4f6ee','#b4bcc0','#737e8c','#373c4c')
GLD=('#fff8c4','#ffd84a','#d18a22','#70401a'); CRM=('#fff8e4','#f2dfb8','#c09c78','#65463f'); BLU=('#9adcf0','#3f8fc4','#285a8a','#182f50'); PNK=('#ffd3c8','#f2a094','#c0686c','#6a2f3c')
S={}
def sym(w,*q): return U(P(*q),P(*[(w-1-x,y) for x,y in q]))
def symE(w,*b): return U(E(*b),E(w-1-b[2],b[1],w-1-b[0],b[3]))
def mir(w,*p): return [*p,*[(w-1-x,y) for x,y in p]]
WING=[[(10,16),(6,9),(1,4),(0,9),(1,14),(5,20),(10,21)],[(10,15),(4,12),(0,13),(0,17),(4,20),(10,21)],[(10,15),(4,17),(1,22),(2,26),(6,25),(10,22)]]
def comb(s,cx,y,r=RED,big=0):
    s.part(U(E(cx-5,y+1,cx-2,y+5),E(cx-2,y-big,cx+1,y+4),E(cx+1,y+1,cx+4,y+5)),r,1)
def face(s,cx,y,mad=1,eye=INK):
    for a in(-4,2): s.dots('#ffffff',(cx+a,y),(cx+a+1,y),(cx+a,y+1),(cx+a+1,y+1),(cx+a,y+2),(cx+a+1,y+2))
    s.dots(eye,(cx-3,y+1),(cx-3,y+2),(cx-4,y+2),(cx+2,y+1),(cx+2,y+2),(cx+3,y+2))
    if mad: s.dots(INK,(cx-5,y-2),(cx-4,y-1),(cx-3,y-1),(cx-2,y),(cx+4,y-2),(cx+3,y-1),(cx+2,y-1),(cx+1,y))
    s.part(P((cx-2,y+3),(cx+1,y+3),(cx,y+6),(cx-1,y+6)),ORG,1); 
    s.part(R(cx-1,y+8,cx,y+9),RED,1)
def bird(f,b=WHT,w=None,acc=None,back=None,mad=1,feet=ORG,cb=RED):
    s=Spr(32,32); w=w or b
    if back: back(s)
    s.part(sym(32,*WING[f]),w,2)
    for q in((10,12),(0,8),(1,13),(4,17)) if f==0 else ((3,15),(3,18),(6,16)) if f==1 else ((3,22),(5,23),(6,20)): s.dots(w[2],q,(31-q[0],q[1]))
    s.part(U(R(11,26,11,28),R(20,26,20,28),R(9,29,12,29),R(19,29,22,29)),feet,1,False)
    s.part(E(7,13,24,27),b,3); s.part(E(9,5,22,18),b,2,)
    s.dots(b[2],(12,22),(13,23),(15,22),(16,23),(18,22),(19,23),(14,25),(17,25)); comb(s,16,1,cb); face(s,16,9,mad)
    if acc: acc(s)
    return s.outline()
def frames(name,fn,n=3):
    for i in range(n): S[f'{name}{i}']=fn(i)
# --- 적 ---
def chick(f):
    s=Spr(18,18); s.part(sym(18,*([(4,9),(0,5),(1,11),(4,12)],[(4,9),(0,12),(2,15),(5,13)])[f]),YEL,1)
    s.part(U(R(6,15,6,16),R(11,15,11,16)),ORG,1,False); s.part(E(3,3,14,14),YEL,2); s.dots('#d9942a',(8,2),(9,1)); s.dots(INK,(6,7),(6,8),(11,7),(11,8)); s.dots('#ffffff',(6,7),(11,7)); s.part(R(8,9,9,10),ORG,1); s.dots('#ffa07a',(5,10),(12,10))
    return s.outline()
frames('chick',chick,2)
frames('hen',bird)
def ftail(s): s.part(sym(32,(12,18),(3,10),(5,3),(10,5),(14,12)),TEL,2); s.part(sym(32,(13,14),(8,4),(12,1),(15,8)),RED,1)
def fband(s):
    s.part(R(9,6,22,7),('#ffffff','#f4ecdc','#c9b7ac','#6b5358'),1); s.dots('#d93a36',(15,6),(16,6),(15,7),(16,7)); s.dots('#6d3630',(19,10),(20,13),(21,14),(20,9))
frames('fighter',lambda f:bird(f,BRN,('#ffb060','#d9742e','#96402a','#43201e'),fband,ftail))
def pot(s):
    s.part(P((8,8),(8,3),(11,0),(20,0),(23,3),(23,8)),GLD,3); s.part(R(6,8,25,9),GLD,1); s.dots('#fff8c4',(10,3),(10,4),(11,2)); s.dots('#d18a22',(18,4),(19,5),(14,6))
frames('pot',lambda f:bird(f,WHT,None,pot))
def silk(s):
    s.part(U(E(9,0,22,7),E(7,3,13,9),E(18,3,24,9)),BLK,2); s.dots('#6d6a80',(12,2),(15,1),(18,3),(10,5),(21,5)); s.dots('#6fe8ff',*mir(32,(12,10),(12,11),(13,11))); s.dots('#3f8fc4',*mir(32,(10,14),(10,15)))
frames('silkie',lambda f:bird(f,BLK,None,silk,None,0,STL))
def gog(s):
    s.part(P((9,9),(10,4),(14,2),(17,2),(21,4),(22,9)),BRN,2); s.part(sym(32,(9,8),(8,15),(10,15),(11,9)),BRN,1); s.part(symE(32,10,8,15,13),STL,1); s.dots('#6fd0e8',*mir(32,(12,10),(13,10),(12,11),(13,11))); s.dots('#ffffff',(12,10),(18,10)); s.part(P((15,12),(16,12),(16,15),(15,15)),ORG,1)
    s.part(U(E(12,21,19,29)),CRM,2); s.dots('#d93a36',(14,24),(17,24),(15,25),(16,25),(15,26),(16,26),(14,27),(17,27))
frames('bomber',lambda f:bird(f,('#ffe0b0','#e0a868','#a86a44','#51302c'),None,gog))
def doc(s):
    s.part(P((9,17),(13,20),(12,27),(7,24)),WHT,1); s.part(P((22,17),(18,20),(19,27),(24,24)),WHT,1); s.dots('#d93a36',(15,22),(16,22),(15,23),(16,23),(14,23),(17,23),(14,22),(17,22),(15,21),(16,21),(15,24),(16,24))
    s.part(R(9,6,22,6),STL,1); s.part(E(13,2,18,7),STL,1); s.dots('#ffffff',(15,4),(15,5))
frames('doctor',lambda f:bird(f,('#dff6e0','#a8dcb0','#6aa585','#2f5a50'),None,doc,None,0))
def fat(f):
    s=Spr(48,46); s.part(sym(48,*[(x*1.35,y*1.4+3) for x,y in WING[f]]),CRM,3)
    s.part(U(R(16,41,17,43),R(30,41,31,43),R(13,44,18,44),R(29,44,34,44)),ORG,1,False)
    s.part(E(7,13,40,42),('#ffe9c0','#e8b878','#b37a50','#5a3430'),5); s.part(E(14,5,33,23),('#ffe9c0','#e8b878','#b37a50','#5a3430'),3)
    for x,y in((14,30),(19,33),(24,31),(29,33),(34,30),(17,37),(24,37),(31,37)): s.dots('#b37a50',(x,y),(x+1,y+1),(x+2,y))
    comb(s,24,1); s.dots(INK,*mir(48,(18,12),(19,12),(20,12),(17,13),(21,13))); s.part(P((21,15),(26,15),(24,20),(23,20)),ORG,1); s.part(U(E(21,21,23,24),E(24,21,26,24)),RED,1); s.dots('#ff9a7a',*mir(48,(15,16),(16,16),(16,17))); 
    return s.outline()
frames('fat',fat)
def turkey(f):
    s=Spr(50,48)
    fan=[ORG,BRN,YEL,BRN,RED,BRN,YEL,BRN,ORG]
    for i in(0,8,1,7,2,6,3,5,4):
        a=math.radians(200+i*17.5); r=(20,22,23)[f]; cx,cy=24.5,26; ex,ey=cx+r*math.cos(a),cy+r*math.sin(a)
        s.part(U(L(4,(cx,cy),(ex,ey)),E(ex-3,ey-3,ex+3,ey+3)),fan[i],2); s.dots('#fff2a0',(int(ex),int(ey)))
    s.part(U(R(18,42,19,44),R(30,42,31,44),R(16,45,20,45),R(29,45,33,45)),ORG,1,False)
    s.part(sym(50,(14,26),(7,30),(7,37),(14,38)),BRN,2); s.part(E(12,20,37,43),BRN,4); s.part(E(18,9,31,24),('#9ad0e0','#5a9ab8','#386a8a','#1c3850'),2)
    face(s,25,14); s.part(L(2,(25,20),(27,24),(26,28)),RED,1); s.dots('#6d3630',(18,33),(21,35),(25,34),(29,35),(31,33),(20,39),(25,39),(30,39))
    return s.outline()
frames('turkey',turkey)
def duck(f):
    s=Spr(32,32); s.part(sym(32,*WING[f]),('#e8d8c0','#b89a7c','#7d6050','#3d2c2c'),2); s.part(U(P((11,27),(8,30),(13,30)),P((20,27),(23,30),(18,30))),ORG,1,False)
    s.part(E(7,13,24,27),('#e8d8c0','#b89a7c','#7d6050','#3d2c2c'),3); s.part(E(9,3,22,17),GRN,2); s.part(R(10,16,21,17),WHT,1)
    s.dots('#ffffff',(12,8),(13,8),(12,9),(13,9)); s.dots(INK,(13,9),(13,8)); s.part(E(17,6,22,11),RED,1); s.dots('#ffd23f',(19,8),(20,8),(19,9),(20,9)); s.part(P((11,11),(20,11),(22,14),(19,15),(12,15),(9,14)),ORG,1); s.dots(INK,(14,12),(17,12))
    return s.outline()
frames('duck',duck)
def ostrich(f):
    s=Spr(48,48); k=[((24,30),(30,37),(36,44)),((24,30),(26,38),(24,45)),((24,30),(18,37),(12,42))]
    s.part(L(2,*k[(f+1)%3 if f!=1 else 0]),PNK,1,False); s.part(L(3,*k[f]),PNK,1)
    x,y=k[f][2]; s.part(R(x,y,x+4,y+1),PNK,1)
    s.part(P((8,22),(1,15),(3,24),(0,27),(8,29)),WHT,2); s.part(E(6,15,30,33),BLK,4); s.part(P((10,20),(22,18),(24,25),(14,30),(6,25)),('#8a88a0','#55536a','#3a3848','#13101a'),2); s.part(P((8,25),(14,30),(6,29)),WHT,1)
    s.part(L(3,(28,22),(33,16),(34,8)),PNK,1); s.part(E(31,2,40,10),PNK,2); s.part(P((39,5),(46,7),(39,9)),ORG,1); s.dots('#ffffff',(36,4),(37,4),(36,5),(37,5)); s.dots(INK,(37,5),(35,3),(36,3),(37,3),(38,4)); s.dots('#371a20',(32,1),(34,0),(36,1)); s.part(R(30,3,40,3),RED,1)
    return s.outline()
frames('ostrich',ostrich)
# --- 보스 1: 벼슬장군 ---
def boss1(f):
    s=Spr(108,100); W=[[(34,48),(20,26),(4,10),(0,24),(4,44),(16,62),(34,66)],[(34,46),(14,38),(0,40),(1,54),(14,64),(34,66)],[(34,46),(14,52),(3,68),(6,82),(20,78),(34,68)]][f]
    for q,r in(((40,40),(20,12),(30,2),(44,20)),TEL),(((46,36),(38,2),(50,0),(53,24)),GRN): s.part(sym(108,*q),r,4)
    s.part(sym(108,*W),BRN,5)
    for i in range(3):
        for a in(W[2],W[3]): 
            x=int(a[0]+(34-a[0])*(.25+i*.22)); y=int(a[1]+(56-a[1])*(.25+i*.22)); s.dots('#6d3630',*mir(108,(x,y),(x+1,y),(x+2,y+1),(x+1,y+1)))
    s.part(U(R(41,88,43,94),R(64,88,66,94),R(35,95,47,97),R(60,95,72,97)),YEL,1)
    s.part(E(26,38,81,91),BRN,8); s.part(P((34,56),(73,56),(78,74),(70,86),(37,86),(29,74)),RED,5)
    for y in range(60,86,6):
        for x in range(34+(y//6%2)*4,74,8): s.part(R(x,y,x+4,y+2),GLD,1)
    s.part(sym(108,(24,48),(36,42),(42,52),(34,62),(22,58)),STL,3); s.part(E(49,62,58,71),GLD,3)
    s.part(E(34,16,73,54),('#ffb27a','#d9743c','#96402e','#43201e'),5)
    s.part(U(E(35,2,46,18),E(44,-3,57,14),E(55,-1,66,16),E(64,5,74,20)),RED,4)
    s.part(P((34,24),(73,24),(76,30),(31,30)),STL,2); s.part(P((50,14),(57,14),(59,26),(48,26)),GLD,3)
    s.part(sym(108,(38,33),(50,36),(49,41),(41,41)),WHT,1,False); s.dots(INK,*mir(108,*[(x,y) for x in(46,47,48) for y in(37,38,39)])); s.part(sym(108,(36,30),(51,34),(51,37),(36,33)),BLK,1)
    s.part(P((45,41),(62,41),(58,52),(54,56),(49,52)),YEL,3); s.dots('#6e4218',(50,45),(51,45),(56,45),(57,45)); s.part(U(E(44,51,52,63),E(55,51,63,63)),RED,3)
    s.dots('#4d1428',(67,38),(68,40),(69,42),(66,40),(69,39),(68,43))
    return s.outline()
frames('bossa',boss1)
# --- 보스 2: 닭장 전함 ---
def boss2():
    s=Spr(190,84); s.part(P((20,30),(40,12),(150,12),(170,30),(178,52),(150,72),(40,72),(12,52)),STL,7)
    s.part(P((30,24),(46,16),(144,16),(160,24),(154,30),(36,30)),RED,3)
    for x in range(44,146,12): s.part(R(x,19,x+5,23),YEL,1)
    s.part(R(62,34,128,66),BLK,3); s.part(P((70,2),(120,2),(128,14),(62,14)),STL,4); s.part(R(74,5,116,10),TEL,2); s.dots('#ffffff',(77,6),(78,6),(79,6),(77,7))
    for x in(80,95,110): s.part(U(E(x-3,5,x+3,11)),WHT,1); s.dots(INK,(x-1,8),(x+1,8)); s.dots('#f0922e',(x,9))
    s.part(sym(190,(12,40),(0,46),(2,56),(14,54)),ORG,2)
    for x in(22,28,34): 
        for y in(36,48,60): s.dots('#373c4c',*mir(190,(x,y),(x+1,y)))
    return s.outline()
S['bossb']=boss2()
def core(o):
    s=Spr(46,30)
    if o: s.part(E(4,1,41,28),ORG,6); s.part(E(12,6,33,23),YEL,4); s.part(E(18,10,27,19),WHT,2)
    else:
        s.part(R(1,1,44,28),STL,4)
        for x in range(6,42,6): s.part(R(x,4,x+1,25),BLK,1)
    return s.outline()
S['core0'],S['core1']=core(0),core(1)
def cage(f):
    s=Spr(40,40); s.part(R(2,6,37,37),BLK,2); h=bird(1).im.crop((4,0,28,24)); s.im.alpha_composite(h,(8,11+f)); s.p=s.im.load()
    for x in(6,12,18,24,30): s.part(R(x,8,x+1,35),STL,1,False)
    s.part(R(1,4,38,8),RED,2); s.part(R(1,34,38,38),RED,2); s.part(R(16,0,23,4),STL,1); return s.outline()
frames('cage',cage,2)
# --- 보스 3: 치느님 ---
def boss3(f,naked=0):
    s=Spr(140,116); G=GLD if not naked else ('#ffe2a8','#e8a04a','#a85c2c','#552a20')
    if not naked:
        for i in range(24):
            a=i*math.pi/12+f*.09; r=54+(i%2)*5; s.part(P((69.5+43*math.cos(a-.07),52+43*math.sin(a-.07)),(69.5+r*math.cos(a),52+r*math.sin(a)),(69.5+43*math.cos(a+.07),52+43*math.sin(a+.07))),RED if i%2 else GLD,1,False)
        m=s.mask(lambda d:(d.ellipse((24,7,115,98),fill=1),d.ellipse((30,13,109,92),fill=0)))
        for y in range(116):
            for x in range(140):
                if m[x,y]: s.p[x,y]=rgb('#ffd84a' if (x+y)%9 else '#fff8c4')
    W=[[(48,56),(26,30),(6,20),(2,34),(8,54),(24,72),(46,76)],[(48,54),(22,44),(2,50),(4,64),(22,74),(46,76)],[(48,54),(24,58),(8,76),(14,90),(30,86),(46,78)]][f]
    s.part(sym(140,*W),G,6)
    for i in range(4 if f<2 else 0):
        x=int(W[3][0]+8+i*8);y=int(W[3][1]+4+i*2); s.part(sym(140,(x,y),(x+5,y+2),(x+4,y+9),(x,y+6)),(G[0],G[0],G[1],G[2]),1)
    s.part(P((26,96),(113,96),(104,108),(35,108)),RED,3)
    for x in range(30,108,13): s.part(P((x,98),(x+6,92),(x+12,98),(x+6,107)),PNK,2)
    s.part(E(40,44,99,101),G,9); s.part(E(48,18,91,60),G,6)
    if not naked:
        for x,y in((52,70),(60,80),(70,72),(80,82),(88,72),(66,90),(76,92),(56,60),(84,60),(58,28),(80,26)): s.part(E(x-3,y-2,x+3,y+2),(GLD[0],'#ffe67a',GLD[2],GLD[2]),1)
    s.part(U(E(51,5,62,22),E(60,0,75,18),E(73,4,84,20)),RED,4)
    if naked: s.part(sym(140,(54,34),(66,37),(65,43),(56,43)),WHT,1,False); s.dots(INK,*mir(140,*[(x,y) for x in(61,62,63) for y in(39,40,41)])); s.part(sym(140,(53,31),(67,36),(67,38),(53,34)),BLK,1)
    else: s.dots(INK,*mir(140,*[(x,40+(abs(x-59.5)<3)) for x in range(54,66)],*[(x,41+(abs(x-59.5)<3)) for x in range(55,65)])); s.part(E(66,27,73,34),RED,2)
    s.part(P((62,44),(77,44),(73,54),(66,54)),ORG,3); s.part(U(E(62,54,69,64),E(70,54,77,64)),RED,2)
    return s.outline()
frames('bossc',boss3); frames('bossd',lambda f:boss3(f,1))
# --- 배달부 ---
def ship(t):
    s=Spr(30,38); k=t
    s.part(R(14+k,0,16+k,8),BLK,1); s.part(P((11+k,6),(19+k,6),(21+k,15),(9+k,15)),TEL,2); s.part(E(13+k,7,17+k,11),YEL,1); s.dots('#ffffff',(14+k,8))
    s.part(U(L(1,(4+k,12+k),(11+k,10)),L(1,(26+k,12-k),(19+k,10))),STL,1); s.part(U(R(2+k,11+k,5+k,13+k),R(25+k,11-k,28+k,13-k)),BLK,1); s.dots('#ff7a62',(3,9+k),(27,9-k))
    s.part(P((6,16),(24,16),(25,24),(5,24)),BLU,2); s.part(U(L(2,(8,18),(5+k,14+k)),L(2,(22,18),(25+k,14-k))),BLU,1)
    s.part(E(8+k,11,21+k,23),WHT,3); s.part(P((10+k,12),(19+k,12),(20+k,15),(9+k,15)),('#7fd8e8','#2f5a78','#1f3a54','#13101a'),1); s.dots('#ffffff',(11+k,13),(12+k,13)); s.part(R(14+k,16,15+k,22),RED,1,False)
    s.part(R(5,22,24,34),RED,3); s.part(R(4,21,25,23),RED,1); s.part(R(9,26,20,31),CRM,1)
    s.stamp(10,27,{'r':'#d93a36'},['r.r..r.r.r','rrr..rrr.r','r.r..r.r.r','.rrr..rrr.'])
    s.part(U(R(6,35,10,36),R(19,35,23,36)),STL,1); return s.outline()
S['ship0'],S['ship1'],S['ship2']=ship(-1),ship(0),ship(1)
def flame(f):
    s=Spr(8,12); h=(8,11,6)[f]; s.part(P((1,0),(6,0),(5,h//2),(3.5,h)),('#fff2a0','#ffb03a','#e8582a','#e8582a'),1,False); s.dots('#ffffff',(3,0),(4,0),(3,1),(4,1),(3,2)); return s
frames('flame',flame)
# --- 탄 ---
def simple(w,h,*ps,out=True):
    s=Spr(w,h)
    for f,r,*k in ps: s.part(f,r,*(k or [1]))
    return s.outline() if out else s
S['egg']=simple(10,12,(P((4,1),(5,1),(8,6),(7,9),(5,10),(4,10),(2,9),(1,6)),WHT)); S['gegg']=simple(10,12,(P((4,1),(5,1),(8,6),(7,9),(5,10),(4,10),(2,9),(1,6)),GLD))
S['begg']=simple(18,20,(U(E(2,4,15,18),E(4,1,13,14)),CRM,3)); S['begg'].dots('#d93a36',(7,8),(10,8),(6,11),(11,11),(8,13),(9,13),(5,14),(12,14)); S['begg1']=simple(18,20,(U(E(2,4,15,18),E(4,1,13,14)),RED,3))
S['corn']=simple(8,8,(E(1,1,6,6),YEL)); S['shard']=simple(8,8,(P((1,2),(6,1),(5,6),(2,5)),WHT))
S['feather']=simple(8,14,(P((3,1),(5,3),(6,8),(4,12),(2,8),(1,4)),RED)); S['feather'].dots('#fff8e4',(3,3),(4,5),(4,7),(4,9),(4,10))
S['chop']=simple(4,16,(R(1,1,2,14),('#ffe0a8','#e8a860','#b06c3a','#6d3630'))); S['chop'].dots('#ff7a62',(1,12),(2,12),(1,13),(2,13))
S['flour']=simple(6,6,(E(1,1,4,4),('#ffffff','#fff2c8','#f0c878','#d9942a')),out=False); S['sauce']=simple(12,12,(E(1,1,10,10),RED,2)); S['sauce'].dots('#ffffff',(4,3),(3,4)); S['sauce'].dots('#ffe08a',(7,5),(5,8),(8,8))
S['tteok']=simple(10,10,(P((2,1),(7,1),(8,2),(8,7),(7,8),(2,8),(1,7),(1,2)),('#ffffff','#ffeedd','#f0b0a0','#a85050'),2)); 
S['onion']=simple(4,12,(R(1,1,2,10),GRN)); S['onion'].dots('#ffffff',(1,1),(2,1),(1,2),(2,2),(2,3))
def spat(): 
    s=Spr(20,20); s.part(L(2,(3,16),(10,9)),BRN,1); s.part(P((8,7),(13,2),(17,6),(12,11)),STL,2); s.dots('#373c4c',(12,5),(11,6),(14,6),(13,7)); return s.outline()
for i in range(4): a=Spr(20,20); a.im=spat().im.rotate(-90*i); S[f'spat{i}']=a
# --- 줍는 것 ---
def drum():
    s=Spr(16,16); s.part(L(2,(3,12),(8,7)),WHT,1); s.part(U(E(1,11,4,14),E(2,12,5,15)),WHT,1); s.part(E(5,1,14,10),('#ffd07a','#d98032','#96482a','#48201c'),3); s.dots('#ffe8b0',(8,3),(9,3),(7,4)); s.dots('#96482a',(10,5),(12,6),(9,7)); return s.outline()
S['drum']=drum()
def wingp(): s=Spr(16,16); s.part(P((2,4),(7,1),(13,4),(14,9),(9,8),(8,13),(3,10)),('#ffb08a','#d9402e','#96253a','#4d1428'),2); s.dots('#ffe8b0',(5,4),(6,4),(10,5),(6,9)); return s.outline()
S['wingp']=wingp()
def mu():
    s=Spr(12,12); s.part(P((1,3),(4,1),(10,1),(10,7),(7,10),(1,10)),('#ffffff','#eefaf4','#a8dcd0','#3f8f94'),1); 
    for i in range(3,8): s.dots('#c8ece2',(i,3))
    s.dots('#ffffff',(3,5),(3,6)); s.dots('#a8dcd0',*[(8,y) for y in range(3,9)]); return s.outline()
S['mu']=mu()
def fire(): s=Spr(18,20); s.part(R(4,7,13,18),RED,2); s.part(P((7,2),(10,2),(11,7),(6,7)),WHT,1); s.part(R(7,0,10,2),GRN,1); s.part(P((8,9),(11,13),(10,16),(7,16),(6,13)),YEL,1); s.dots('#ffffff',(8,14),(9,14)); return s.outline()
S['fire']=fire()
def cola(): s=Spr(14,22); s.part(P((5,2),(8,2),(8,6),(11,9),(11,20),(2,20),(2,9),(5,6)),('#a86a5a','#5a2a26','#371618','#1c0a10'),2); s.part(R(2,11,11,15),RED,2); s.part(R(5,0,8,2),RED,1); s.dots('#ffffff',(4,13),(5,12),(6,13),(7,13),(8,12),(9,13)); return s.outline()
S['cola']=cola()
def helm(): s=Spr(18,16); s.part(E(1,1,15,14),WHT,3); s.part(P((2,6),(13,6),(15,10),(2,10)),('#7fd8e8','#2f5a78','#1f3a54','#13101a'),1); s.part(R(7,1,8,5),RED,1,False); return s.outline()
S['helmet']=helm()
def crate(): s=Spr(24,24); s.part(R(1,3,22,22),RED,2); s.part(R(3,6,20,20),CRM,1); s.part(R(8,0,15,3),STL,1); return s.outline()
S['crate']=crate()
# 무기 아이콘 14x14
def ic(fn): s=Spr(16,16); fn(s); return s.outline()
def i1(s): r=('#fff2c8','#ffcf8a','#e8a050','#8a4a30'); s.part(L(2,(4,13),(5,2)),r,1); s.part(L(2,(10,13),(11,2)),r,1); s.dots('#d93a36',(4,12),(5,12),(10,12),(11,12))
def i2(s): s.part(P((3,5),(12,5),(13,14),(2,14)),WHT,2); s.part(P((4,2),(11,2),(12,5),(3,5)),BLU,1); s.dots('#d9942a',(6,9),(8,8),(10,10),(7,11),(9,12))
def i3(s): s.part(E(2,3,13,14),RED,3); s.dots('#ffffff',(5,5),(4,6),(5,6)); s.dots('#ffe08a',(8,7),(6,10),(10,10),(9,12))
def i4(s): s.part(R(2,5,10,14),YEL,2); s.part(U(R(11,7,13,7),R(13,7,13,11),R(11,11,13,11)),STL,1,False); s.part(U(E(1,1,6,6),E(5,0,11,6)),WHT,1)
def i5(s): s.part(U(E(1,7,7,13),E(8,8,14,14),E(5,1,11,7)),('#ffffff','#ffeedd','#f0b0a0','#a85050'),2)
def i6(s): 
    for a in((3,13,5,2),(7,14,8,1),(12,13,11,3)): s.part(L(1,a[:2],a[2:]),GRN,1); s.dots('#ffffff',a[:2])
def i7(s): s.part(L(2,(2,13),(8,7)),BRN,1); s.part(P((6,5),(10,1),(14,5),(10,9)),STL,2); s.dots('#373c4c',(10,3),(9,4),(12,5),(11,6))
def i8(s): s.part(P((9,0),(3,8),(7,8),(5,15),(13,6),(9,6),(11,0)),('#ffffff','#7feaff','#3fa8d8','#1c4a78'),1)
for k,f in zip(('chop','flour','sauce','beer','tteok','onion','spat','volt'),(i1,i2,i3,i4,i5,i6,i7,i8)): S['i_'+k]=ic(f)
def fried(): s=Spr(22,12); s.part(P((2,6),(5,2),(11,1),(17,2),(20,6),(17,10),(10,10),(4,9)),WHT,1); s.part(E(8,3,14,8),YEL,1); return s.outline()
S['fried']=fried()
# 색 규칙: 적 탄=빨간 테두리, 줍는 것=민트 테두리, 내 탄=테두리 없음(먹색)
def rim(s,c):
    o=Spr(s.w+2,s.h+2); a=s.im.load(); g=lambda x,y:0<=x<s.w and 0<=y<s.h and a[x,y][3]
    for y in range(-1,s.h+1):
        for x in range(-1,s.w+1):
            if not g(x,y) and any(g(x+i,y+j) for i,j in((1,0),(-1,0),(0,1),(0,-1))): o.p[x+1,y+1]=rgb(c)
    o.im.alpha_composite(s.im,(1,1)); return o
for k in('egg','gegg','begg','begg1','corn','shard','feather'): S[k]=rim(S[k],'#ff4236')
for k in('drum','wingp','mu','fire','helmet','crate'): S['p_'+k]=rim(S[k],'#6ff0d8')
def pack():
    W=512; x=y=rh=0; J={}; items=sorted(S.items(),key=lambda k:-k[1].h); im=Image.new('RGBA',(W,1024))
    for k,s in items:
        if x+s.im.width+1>W: x=0;y+=rh+1;rh=0
        im.paste(s.im,(x,y)); J[k]=[x,y,s.im.width,s.im.height]; x+=s.im.width+1; rh=max(rh,s.im.height)
    im.crop((0,0,W,y+rh)).save(ROOT+'/assets/atlas.png'); open(ROOT+'/src/atlas.js','w').write('// tools/sprites.py가 만든 파일. 직접 고치지 않는다.\nexport default '+json.dumps(J,separators=(',',':'))+';\n'); return im.crop((0,0,W,y+rh))
if __name__=='__main__':
    im=pack(); 
    if len(sys.argv)>1: b=Image.new('RGBA',im.size,'#1c4450'); b.alpha_composite(im); b.resize((im.width*4,im.height*4),0).save(sys.argv[1])
