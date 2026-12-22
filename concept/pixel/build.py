# python3 build.py <Galmuri11.ttf 경로>  (같은 폴더의 Galmuri7.ttf도 사용)
import sys,random,os
from PIL import Image,ImageDraw,ImageFont,ImageChops
from px import *; from sprites import ALL
F=ImageFont.truetype(sys.argv[1],12) if len(sys.argv)>1 else ImageFont.load_default()
F7=ImageFont.truetype(sys.argv[1].replace('11','7'),8) if len(sys.argv)>1 else F
out='out'; os.makedirs(out,exist_ok=True)
up=lambda im,k:im.resize((im.width*k,im.height*k),Image.NEAREST)
BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]
def korea():
    im=Image.new('RGBA',(320,180)); d=ImageDraw.Draw(im); d.fontmode='1'; p=im.load(); rn=random.Random(7)
    sky=['#c94f4c','#dc6349','#ea7a4e','#f2945a','#f8b06b','#fcca84']
    for y in range(120):
        for x in range(320):
            v=y/112*5; i=min(4,int(v)); p[x,y]=rgb(sky[i+(v-i>(BAY[y%4][x%4]+.5)/16)])
    r=lambda x,y,w,h,c:d.rectangle((x,y,x+w-1,y+h-1),fill=c); q=lambda c,*a:d.polygon(a,fill=c)
    d.ellipse((189,37,215,63),fill='#ffe9b0'); d.ellipse((191,39,213,61),fill='#fff6d4')
    for x,y,w in((4,44,58),(16,42,30),(236,24,70),(252,22,36),(120,20,40)): r(x,y,w,2,'#f6a56c')
    q('#b0505a',(0,82),(26,66),(52,74),(80,50),(94,54),(112,40),(128,47),(152,66),(180,58),(212,74),(246,54),(266,60),(288,46),(320,66),(320,130),(0,130))
    q('#cc6d63',(80,50),(94,54),(112,40),(116,50),(108,58),(102,54),(94,60))
    for x in range(0,320):
        for y in range(70,100):
            if p[x,y]==rgb('#b0505a') and (x+y)%2 and y>84: p[x,y]=rgb('#9a4456')
    # 언덕 위 집
    r(137,62,10,24,'#e0a884'); r(143,62,4,24,'#a5606a'); q('#8a3a4c',(135,62),(141,45),(142,45),(148,62)); r(141,36,2,9,'#e8323a'); r(138,39,8,2,'#e8323a'); r(139,67,3,6,'#ffe28a')
    roof=[('#4a95a0','#2c6072'),('#e0743f','#a34a34'),('#62986f','#3d6554'),('#c44c44','#872f40'),('#5476a0','#364c74')]; wall=['#ecc99a','#e0b083','#d2a78e']
    for row in range(7):
        y0=84+row*8; w=12+row*2; x=-6+(row%2)*7
        while x<322:
            y=int(y0-10*(1-((x-150)/190)**2)+rn.randint(-2,2)); c=rn.choice(wall); h=8+row
            r(x,y,w,h+26,c); r(x+w*3//4,y,w-w*3//4,h+26,'#a56f70'); d.line((x+w,y,x+w,y+h+26),fill='#7a4258')
            if rn.random()<.6:
                a,b=rn.choice(roof); rh=3+row//2
                for k in range(rh): d.line((x-1+k*2//2,y-k,x+w-1-k,y-k),fill=a); d.line((x+w*2//3,y-k,x+w-k,y-k),fill=b)
                d.line((x-1,y+1,x+w,y+1),fill=b)
            else:
                r(x-1,y-1,w+2,2,'#b98274')
                if rn.random()<.7: a,b=rn.choice([('#f0bf3c','#b07f2a'),('#3f8fc0','#285f8a')]); r(x+3,y-5-row//3,4+row//3,4+row//3,a); r(x+5+row//3,y-5-row//3,2,4+row//3,b)
            for k in(2,2+(3+row//2)+1): r(x+k,y+3,2+row//3,3+row//3,rn.choice(['#ffe28a','#6a3a55','#6a3a55']))
            x+=w+rn.randint(1,4)
    # 바닥
    r(0,142,320,38,'#c08c7a'); r(0,140,320,4,'#8a5560'); q('#d4a486',(0,180),(104,144),(216,144),(320,180))
    for (a,b) in((50,124),(270,196)): d.line((a,180,b,144),fill='#a87268')
    for _ in range(150): x,y=rn.randrange(320),rn.randrange(146,180); p[x,y]=rgb(rn.choice(['#a87268','#e2b896']))
    d.line((72,160,104,158,120,163,160,161,172,166),fill='#a06a64'); d.ellipse((205,150,223,155),fill='#6e4450'); d.ellipse((206,150,222,153),fill='#8f6068'); 
    # 가게
    r(0,66,94,78,'#dcae82'); r(86,66,8,78,'#a56a68')
    for y in range(68,144,4):
        d.line((0,y,85,y),fill='#c8946f')
        for x in range((y//4%2)*5,86,10): d.line((x,y,x,y+3),fill='#c8946f')
    r(0,62,98,5,'#8a5560'); r(0,62,98,1,'#b07a74')
    r(6,45,24,17,'#f0bf3c'); r(24,45,6,17,'#b07f2a'); r(6,45,24,1,'#ffe28a'); r(6,51,24,1,'#b07f2a'); r(6,57,24,1,'#b07f2a'); r(12,42,12,3,'#c9942e')
    for x,h in((42,12),(54,9),(63,7)): d.ellipse((x-h//2,62-h,x+h//2,61),fill='#743c38'); d.rectangle((x+1,63-h,x+h//2-1,60),fill='#4d2630'); r(x-h//3,61-h,h*2//3+1,2,'#a05a48'); r(x-h//2+2,65-h,1,3,'#b87058')
    r(4,76,78,16,'#2f7352'); r(4,76,78,1,'#58a070'); r(4,91,78,1,'#1b4238'); d.text((10,77),'고개슈퍼',font=F,fill='#fff4cf'); r(60,79,20,10,'#cf3436'); d.text((62,80),'담배',font=F7,fill='#fff4cf')
    r(8,103,70,41,'#472a3a'); r(10,106,42,38,'#ffd98a'); r(54,106,22,38,'#ffd98a'); r(57,111,16,33,'#eeb860')
    for j in range(3):
        r(11,116+j*9,40,1,'#8a5a3c')
        for i in range(10): h=rn.randint(3,6); r(12+i*4,116+j*9-h,3,h,rn.choice(['#d8483e','#3f8fc0','#62986f','#ee8436','#fff4dc','#8a4a6a']))
    for i in range(12): r(2+i*7,93,7,8,'#d8483e' if i%2 else '#fff0d0'); r(3+i*7,101,5,1,'#a83232' if i%2 else '#d4b898')
    r(46,128,28,16,'#f4ecdc'); r(68,128,6,16,'#bfb0a8'); r(46,127,28,4,'#3f8fc0'); d.text((48,130),'얼음',font=F,fill='#285f8a')
    for j in range(3):
        for i in range(3-j): x=82+i*10+j*5;y=136-j*7; r(x,y,9,7,'#38222e'); d.line((x+1,y-1,x+7,y-1),fill='#6a4654'); d.line((x,y,x+8,y),fill='#6a4654'); [d.point((x+k,y),fill='#1c0f18') for k in(2,4,6)]
    # 감나무, 담장
    T='#4a2634'; 
    for w,*a in((5,278,112,274,86,262,68),(4,274,90,292,74,296,54),(3,268,76,248,70,242,56),(3,288,78,306,74,313,60),(2,262,68,259,54,264,42),(2,260,62,250,48),(2,296,56,288,46,288,34),(2,296,54,306,46,307,36),(1,242,58,236,62),(1,262,64,266,58),(1,274,86,280,66),(1,300,76,302,64),(1,250,71,254,64),(1,264,76,260,78),(1,284,80,282,50)): d.line(a,fill=T,width=w)
    for x,y in((236,63),(243,53),(250,46),(252,65),(264,42),(267,59),(280,66),(288,34),(293,49),(301,65),(307,36),(312,57),(282,50),(259,77)):
        d.rectangle((x-2,y-2,x+2,y+2),fill='#e65a2c'); d.line((x-1,y-3,x+1,y-3),fill='#5f7a3c'); d.line((x-1,y+3,x+1,y+3),fill='#a83a28'); d.line((x+2,y-1,x+2,y+2),fill='#a83a28'); d.rectangle((x-2,y-1,x-1,y),fill='#ffa850')
    for x,y in((271,50),(300,48),(286,62),(314,46)): d.rectangle((x,y,x+2,y+1),fill='#b8452e'); d.point((x+3,y+2),fill='#b8452e')
    r(226,109,94,35,'#dcc4a2'); r(224,106,96,3,'#4a95a0'); r(224,109,96,2,'#7a4a55'); r(226,111,94,1,'#b08870')
    import math
    for x in range(226,320):
        a=int(128+4*math.sin(x/14)); b=int(136+3*math.sin(x/17+2)); d.line((x,a,x,143),fill='#5f9e92'); d.line((x,b,x,143),fill='#f0bf3c')
    d.text((236,113),'차 대지 마시오',font=F,fill='#a83232')
    # 전봇대
    def wire(x0,y0,x1,y1,s): 
        pr=None
        for i in range(41): t=i/40; c=(round(x0+(x1-x0)*t),round(y0+(y1-y0)*t+s*4*t*(1-t))); pr and d.line(pr+c,fill='#38202e'); pr=c
    wire(0,39,219,28,12); wire(0,47,219,34,14); wire(94,66,217,38,4); wire(219,28,320,22,8); wire(219,34,320,30,8); wire(223,45,259,106,2)
    r(217,12,5,132,'#97706c'); r(220,12,2,132,'#64424e'); r(208,26,23,2,T); r(210,32,19,2,T)
    for x in(209,214,224,229): r(x,23,2,3,'#fff0d0')
    r(223,41,8,15,'#a09a98'); r(229,41,2,15,'#645c68'); d.line((216,60,204,60,201,63),fill='#64424e'); r(197,64,8,4,T); r(198,68,6,1,'#fff6c8'); r(215,94,8,11,'#fff0d0'); r(216,96,6,2,'#d8483e'); r(216,100,6,1,'#97706c'); r(216,102,4,1,'#97706c')
    for i in range(3): r(217,128+i*4,5,3,'#38202e' if i%2 else '#f0bf3c')
    # 평상
    d.ellipse((106,149,156,155),fill='#a87268'); r(114,143,3,9,'#743c38'); r(145,143,3,9,'#743c38'); q('#e0a464',(112,139),(147,139),(152,143),(107,143)); r(107,143,46,3,'#a8643f'); [d.line((x,139,x+(x-130)//8,143),fill='#b87848') for x in(118,124,130,136,142)]
    r(124,137,9,2,'#5f9a58'); r(125,134,7,3,'#e0504a'); [d.point(c,fill=INK) for c in((127,135),(129,136),(130,135))]
    return im
def bob(s,cut,k):
    if not k: return s
    o=s.copy(); o.paste((0,0,0,0),(0,0,s.width,cut+1)); top=s.crop((0,0,s.width,cut)); o.alpha_composite(top,(0,1)); return o
def white(s): o=Image.new('RGBA',s.size,'#fff6d8'); o.putalpha(s.getchannel('A')); return o
S={k:f(0).im for k,f in ALL.items()}
for k,v in S.items(): v.save(f'{out}/{k}.png')
sheet=Image.new('RGBA',(234,146),'#e8cf9c')
def shadow(im,x,y,w): ImageDraw.Draw(im,'RGBA').ellipse((x-w//2,y-2,x+w//2,y+2),fill=(60,28,44,110)); 
def put(im,s,cx,gy,f=0,sh=True):
    if f: s=s.transpose(Image.FLIP_LEFT_RIGHT)
    if sh:
        l=Image.new('RGBA',im.size); shadow(l,cx,gy,s.width*2//3); im.alpha_composite(l)
    im.alpha_composite(s,(cx-s.width//2,gy-65))
for i,k in enumerate(S): put(sheet,S[k],[40,117,194][i%3],68+i//3*72)
up(sheet,9).save(f'{out}/characters-pixel.png')
bg=korea(); up(bg,5).save(f'{out}/korea-pixel.png')
# 전투 맛보기: 8프레임. 물줄기 발사 → 고블린 피격(점멸·밀림·화면 흔들림)
fr=[]
for t in range(12):
    im=bg.copy(); hit=t in(6,7); kb={6:-3,7:-4,8:-2,9:-1}.get(t,0)
    gob=bob(S['goblin'],50,(t//3)%2); put(im,white(gob) if t==6 else gob,140+kb,172,1)
    sl=S['slime']; k=(t//3)%2; s2=sl.resize((sl.width,sl.height-2),Image.NEAREST) if k else sl; c=Image.new('RGBA',sl.size); c.paste(s2,(0,2 if k else 0)); put(im,c,58,176)
    put(im,bob(S['human'],50,(t//3+1)%2),250+(1 if t in(1,2) else 0),172)
    d=ImageDraw.Draw(im); y=144
    if t in(1,2): d.rectangle((216,y-3,222,y+3),fill='#e6fbff'); d.rectangle((218,y-1,220,y+1),fill='#6fc8e8')
    if 1<=t<=5:
        x=212-(t-1)*12; d.rectangle((x-4,y-2,x+6,y+2),fill='#3f9ccc'); d.rectangle((x-4,y-1,x+3,y),fill='#d4f6ff'); d.rectangle((x+9,y-1,x+11,y),fill='#6fc8e8'); d.point((x+14,y+1),fill='#6fc8e8')
    if 6<=t<=9:
        k=(t-5)*4
        for a,b in((1,-1),(1,.3),(.3,-1.3),(-.4,-1.2),(1.2,-.4),(.6,1)): X,Y=int(158+a*k),int(y+b*k); d.rectangle((X,Y,X+(3-(t-6)//2),Y+(3-(t-6)//2)),fill='#d4f6ff' if t<8 else '#6fc8e8')
    if hit: im=ImageChops.offset(im,2 if t==6 else -1,1 if t==6 else 0)
    if t==4: up(im,5).save(f'{out}/scene-pixel.png') 
    fr.append(up(im,4).convert('RGB'))
pal=fr[2].quantize(200); q=[f.quantize(palette=pal,dither=0) for f in fr]
q[0].save(f'{out}/fight-pixel.gif',save_all=True,append_images=q[1:],duration=[90,70,70,60,60,60,130,70,80,90,90,90],loop=0)
