"""배경 도트. python3 tools/backgrounds.py → assets/bg1~3.png, assets/shop.png, assets/logo.png"""
import os,sys,math,random,io
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from px import *
from PIL import ImageFont
from fontTools.ttLib import TTFont
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','')
def font(n,s):
    f=TTFont(A+n); f.flavor=None; b=io.BytesIO(); f.save(b); b.seek(0); return ImageFont.truetype(b,s)
F=font('Galmuri11.woff2',12); FB=font('Galmuri11-Bold.woff2',12); F9=font('Galmuri9.woff2',10)
BAY=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]]
def new(w,h): im=Image.new('RGBA',(w,h)); d=ImageDraw.Draw(im); d.fontmode='1'; return im,d,im.load()
def grad(p,w,y0,y1,cs):
    n=len(cs)-1
    for y in range(y0,y1):
        v=(y-y0)/(y1-y0)*n; i=min(n-1,int(v))
        for x in range(w): p[x,y]=rgb(cs[i+(v-i>(BAY[y%4][x%4]+.5)/16)])
def cloud(d,x,y,w,c,s):
    for i,(k,h) in enumerate(((0,0),(.12,4),(.3,8),(.62,5),(.85,2))): d.rectangle((x+w*k*.5,y-h,x+w-w*k*.4,y),fill=c)
    d.rectangle((x+3,y+1,x+w-4,y+2),fill=s)
def bg1():
    W,H=960,1000; im,d,p=new(W,H); rn=random.Random(4); r=lambda x,y,w,h,c:d.rectangle((x,y,x+w-1,y+h-1),fill=c)
    grad(p,W,0,H,['#0d1a24','#0f2430','#13313c','#1a4247','#2c5450','#5a6248','#a8703c'])
    for _ in range(520):
        x,y=rn.randrange(W),int(rn.random()**1.4*640); p[x,y]=rgb(rn.choice(['#e8dcb0','#7fa8a0','#4a6f72']))
    for x,y,w in [(x+o,y+(o//7)%60,w) for o in(0,250,490,740) for x,y,w in((-20,250,110),(150,330,140),(20,440,90),(190,500,100),(-30,570,120),(110,620,90))]: cloud(d,x,y,w,'#1e4a50' if y<420 else '#33605a','#163a42' if y<420 else '#27504e')
    # 남산과 타워
    for x in range(W): 
        y=int(742-34*math.exp(-((x-415)/90)**2)-24*math.exp(-((x-160)/80)**2)-20*math.exp(-((x-760)/110)**2)); d.line((x,y,x,H),fill='#23484a')
    t=345; r(t+69,664,3,48,'#1b3a3e'); r(t+64,676,13,7,'#1b3a3e'); r(t+66,683,9,3,'#1b3a3e'); r(t+70,650,1,14,'#1b3a3e'); r(t+65,679,11,1,'#ffb84a')
    # 먼 아파트
    x=-6; k=0
    while x<W:
        w=rn.randint(16,26); h=rn.randint(40,84); y=800-h; r(x,y,w,h+60,'#1d3a40'); r(x+w-4,y,4,h+60,'#17303a')
        for yy in range(y+4,800,5):
            for xx in range(x+2,x+w-5,4):
                if rn.random()<.4: r(xx,yy,2,2,rn.choice(['#d9a04a','#b8803e','#8ab0a0']))
        x+=w+rn.randint(1,5)
    # 가까운 아파트 단지
    for i,(x,w,h) in enumerate([(x+o,w,h-(o//9)%23) for o in(0,276,552,828) for x,w,h in((-10,58,150),(52,40,118),(98,62,172),(166,44,126),(216,56,160))]):
        y=900-h; r(x,y,w,h+100,'#2c4a4c'); r(x+w-9,y,9,h+100,'#203a40'); r(x,y-3,w,3,'#3f6a5c'); r(x+w//2-5,y-10,11,7,'#27444a')
        for yy in range(y+22,900,10):
            r(x,yy+7,w-9,1,'#20383e')
            for xx in range(x+3,x+w-12,8):
                c=rn.random(); r(xx,yy,6,5,'#ffcf6a' if c<.3 else '#e8953f' if c<.42 else '#172c36'); 
                if c<.42: r(xx+3,yy,1,5,'#a8703c')
        d.text((x+w//2-14,y+5),str(101+i),font=FB,fill='#d8e4c8')
    # 상가와 초록 옥상
    x=-8
    names=['통닭','호프','세탁','약국','만화','분식','사진','철물','미용','국수','당구','서점','문구','떡집','우유','시계','꽃집','빵집','전파','이발','목욕']; cols=['#a83a3a','#3f8a80','#3f6f94','#5a8040','#b0743a','#7a4a5a']
    for i in range(21):
        w=50; h=44+(i*37%30); y=1000-h; r(x,y,w-2,h,'#3a3438'); r(x+w-10,y,8,h,'#2a262e'); r(x-1,y-4,w,5,'#3f8a62'); r(x-1,y-4,w,1,'#6fc08a')
        if i%2: r(x+6,y-16,14,12,'#ffd23f'); r(x+15,y-16,5,12,'#c08a2a'); r(x+6,y-11,14,1,'#c08a2a')
        else: r(x+10,y-9,9,5,'#8a9a98'); r(x+24,y-12,12,8,'#8a9a98'); r(x+26,y-10,6,4,'#4a5a5c')
        r(x+4,y+6,32,14,cols[i%6]); r(x+4,y+6,32,1,'#ffe8b0'); d.text((x+8,y+7),names[i],font=F,fill='#fff8e4')
        for yy in range(y+24,1000,11): r(x+5,yy,12,7,'#ffcf6a'); r(x+21,yy,12,7,rn.choice(['#ffcf6a','#1c2430']))
        x+=w-3
        im.save(A+'bg1.png')
def stars(p,W,H,rn,cs,n):
    for _ in range(n): x,y=rn.randrange(W),rn.randrange(H); p[x,y]=rgb(rn.choice(cs))
def bg2():
    W,H=960,720; im,d,p=new(W,H); rn=random.Random(8); d.rectangle((0,0,W,H),fill='#0e1c1e')
    # 성운 = 번진 노른자. 위아래가 이어지도록 주기 함수로
    for y in range(H):
        for x in range(W):
            v=math.sin(x*math.pi*2/320+math.sin(y*2*math.pi/H)*1.6)+math.sin(y*4*math.pi/H+x*math.pi*2/480)*.8+math.sin(x*math.pi*2/120+y*6*math.pi/H)*.35
            t=(BAY[y%4][x%4]+.5)/16*.5
            if v+t>1.55: p[x,y]=rgb('#2c3a22')
            elif v+t>.9: p[x,y]=rgb('#1a2c22')
    stars(p,W,H,rn,['#f2dfb8','#8aa890','#4c6a5c','#4c6a5c'],800)
    # 계란후라이 은하
    for cx,cy,k in((206,130,1),(52,470,.7),(610,520,1.2),(420,330,.6),(840,180,.9)):
        m=lambda a:1+.13*math.sin(a*3+cx)+.08*math.sin(a*5)
        for y in range(int(cy-44*k),int(cy+44*k)):
            for x in range(int(cx-70*k),int(cx+70*k)):
                if not 0<=x<W: continue
                a=math.atan2((y-cy)*1.7,x-cx); q=math.hypot(x-cx,(y-cy)*1.7)/(56*k*m(a)); b=(BAY[y%4][x%4]+.5)/16
                if q<.3: p[x,y]=rgb('#c98a2c' if q>.2 or x>cx+6 else '#e0a83c')
                elif q<.82: p[x,y]=rgb('#6f8272' if b>(q-.3)*1.3 else '#4a5f52')
                elif q<1 and b>(q-.8)*5: p[x,y]=rgb('#33483e')
    # 달걀판 위성
    for x,y in((40,250),(190,610),(720,350),(520,90),(880,560)):
        d.rectangle((x-22,y+3,x-5,y+9),fill='#2f5a78'); d.rectangle((x+21,y+3,x+38,y+9),fill='#2f5a78'); [d.line((x+a,y+3,x+a,y+9),fill='#1c3a50') for a in(-18,-14,-10,25,29,33)]
        d.rectangle((x-4,y,x+20,y+13),fill='#6a5a4c'); d.rectangle((x-4,y+11,x+20,y+13),fill='#4a3e38')
        for i in range(4):
            for j in range(2): d.ellipse((x-2+i*6,y+1+j*5,x+1+i*6,y+4+j*5),fill='#b8a88c')
    im.save(A+'bg2.png')
def bg3():
    W,H=960,720; im,d,p=new(W,H); rn=random.Random(5)
    for y in range(H):
        for x in range(W):
            v=math.sin(y*2*math.pi/H*2)*.5+.5; p[x,y]=rgb('#33141f' if v>(BAY[y%4][x%4]+.5)/16 else '#280f1a')
    r=lambda x,y,w,h,c:d.rectangle((x,y,x+w-1,y+h-1),fill=c)
    # 단청 기둥
    pil=Image.new('RGBA',(26,H)); body=d; d=ImageDraw.Draw(pil)
    for x in(0,):
        r(x,0,26,H,'#6a2028'); r(x+18,0,8,H,'#4c1622'); r(x+3,0,2,H,'#8a3030')
        for y in range(0,H,180):
            r(x,y,26,34,'#1f5a50'); r(x,y,26,3,'#c98a2c'); r(x,y+31,26,3,'#c98a2c'); r(x,y+10,26,3,'#8a3a4a'); r(x,y+20,26,3,'#2f6a88')
            for i in range(3): d.ellipse((x+2+i*8,y+13,x+7+i*8,y+18),fill='#c98a2c')
    pil.save(A+'pillar.png'); d=body
    # 겹겹 기와
    for y,c in((90,480),(330,130),(330,830),(570,480)):
        for x in range(max(0,c-190),min(W,c+190)):
            u=(x-c)/190; yy=int(y+22*(1-u*u)*-1+22); d.line((x,yy,x,yy+15),fill='#2c2a34' if x%7<5 else '#1c1a24'); p[x,yy]=rgb('#5a5664'); d.line((x,yy+15,x,yy+18),fill='#1f5a50' if x%14<7 else '#7a2a34'); 
    # 금빛 구름
    def gc(x,y,s,c1,c2):
        for k,(a,b,q) in enumerate(((0,0,9),(11,-5,11),(24,-2,9),(35,1,6))): d.ellipse((x+a*s-q*s,y+b*s-q*s*.7,x+a*s+q*s,y+b*s+q*s*.7),fill=c1); d.arc((x+a*s-q*s*.6,y+b*s-q*s*.4,x+a*s+q*s*.6,y+b*s+q*s*.4),150,420,fill=c2)
        r(int(x-9*s),int(y+2*s),int(51*s),max(2,int(4*s)),c1)
    for x,y,s in [(x+o,(y+o//2)%680+20,s) for o in(0,235,470,700) for x,y,s in((60,220,1.2),(176,300,1.5),(44,370,1),(190,600,1.2),(70,650,1.5),(150,30,1))]: gc(x,y,s,'#4a2a20','#6a4426')
    for _ in range(220): x,y=rn.randrange(W),rn.randrange(H); p[x,y]=rgb(rn.choice(['#c98a2c','#8a5a28']))
    im.save(A+'bg3.png')
def shop():
    W,H=270,150; im,d,p=new(W,H); r=lambda x,y,w,h,c:d.rectangle((x,y,x+w-1,y+h-1),fill=c); rn=random.Random(3)
    r(0,118,W,32,'#4a4a4c'); r(0,118,W,4,'#7a7468'); r(0,121,W,1,'#2c2c30')
    im.paste((0,0,0,0),(0,118,W,H))
    r(24,12,196,106,'#8a4632'); 
    for y in range(13,118,5):
        d.line((24,y,219,y),fill='#6d3630')
        for x in range(24+(y//5%2)*6,220,12): d.line((x,y,x,y+4),fill='#6d3630')
    r(20,5,204,7,'#3f8a62'); r(20,5,204,1,'#6fc08a')
    r(30,15,92,33,'#ffd23f'); r(122,15,92,33,'#d93a36'); r(30,15,184,1,'#fff2a0'); r(30,46,184,2,'#6d3630')
    im.alpha_composite(big('반반',2,'#6d3630',None),(46,17)); im.alpha_composite(big('치킨',2,'#fff8e4',None),(142,17))
    for i in range(16): r(28+i*12,48,12,9,'#d93a36' if i%2 else '#fff8e4'); d.polygon([(28+i*12,57),(39+i*12,57),(37+i*12,60),(30+i*12,60)],fill='#a82c30' if i%2 else '#d8c8a8')
    r(34,64,118,54,'#2a1c20'); r(37,67,112,48,'#ffc85a'); r(37,67,112,8,'#ffe08a'); r(92,64,3,54,'#2a1c20')
    # 안: 튀김기, 메뉴, 병
    r(42,92,44,23,'#b4bcc0'); r(42,92,44,4,'#737e8c'); r(46,96,16,5,'#8a4a24'); r(66,96,16,5,'#8a4a24'); r(50,80,3,14,'#737e8c'); r(70,80,3,14,'#737e8c')
    for i in range(6): r(100+i*8,84,5,13,['#5a2a26','#3c7440','#5a2a26'][i%3]); r(101+i*8,80,3,4,'#d93a36')
    r(97,97,50,2,'#8a5a3c'); r(100,100,44,15,'#e8a04a'); d.text((104,101),'포장가능',font=F9,fill='#4d1428')
    r(160,64,40,54,'#2a1c20'); r(163,67,34,51,'#3fb8a4'); r(163,67,34,3,'#a4f0d8'); r(191,92,3,8,'#fff8e4'); r(168,72,24,14,'#fff8e4'); d.text((170,74),'영업',font=F9,fill='#d93a36')
    # 간이 탁자와 의자, 입간판
    r(228,96,30,3,'#d93a36'); r(228,95,30,1,'#ff7a62'); r(241,99,4,17,'#96253a'); r(236,116,14,2,'#96253a'); r(222,104,10,2,'#3f8fc4'); r(222,94,2,22,'#3f8fc4'); r(230,106,2,10,'#285a8a'); r(234,87,5,8,'#ffd23f'); r(234,86,5,2,'#ffffff'); r(246,90,8,5,'#d98032')
    r(4,84,22,34,'#fff8e4'); r(4,84,22,3,'#d93a36'); d.text((6,89),'무',font=FB,fill='#d93a36'); r(18,90,5,9,'#eefaf4'); d.text((5,103),'많이',font=F9,fill='#4d1428')
    im.save(A+'shop.png')
def big(t,k,c,o,hi=None):
    w=int(FB.getlength(t))+2; m=Image.new('L',(w,15)); d=ImageDraw.Draw(m); d.fontmode='1'; d.text((1,1),t,font=FB,fill=255); m=m.resize((w*k,15*k),0); im=Image.new('RGBA',m.size); im.paste(rgb(c),(0,0),m)
    if hi: 
        q=im.load(); a=m.load()
        for y in range(m.height):
            for x in range(m.width):
                if a[x,y]:
                    if y==0 or not a[x,y-1]: q[x,y]=rgb(hi[0])
                    elif y+2>=m.height or not a[x,y+2] or not a[x,y+1]: q[x,y]=rgb(hi[1])
    return im
def logo():
    W,H=214,112; im=Image.new('RGBA',(W,H))
    # 반쪽은 후라이드, 반쪽은 양념
    for s,k,x,y,c,hi in(('반',5,20,-2,'#ffc93a',('#fff2a0','#d9842a')),('반',5,82,-2,'#e8443a',('#ff9a7a','#a02038')),('무',3,152,18,'#eefaf4',('#ffffff','#8fd0c4')),('많이',4,58,56,'#fff8e4',('#ffffff','#d8b888'))):
        im.alpha_composite(big(s,k,c,None,hi),(x,y+2))
    m=im.getchannel('A'); a=m.load(); o=Image.new('RGBA',(W,H)); q=o.load()
    for y in range(H):
        for x in range(W):
            if any(0<=x+i<W and 0<=y+j<H and a[x+i,y+j] for i in(-2,-1,0,1,2) for j in(-5,-4,-3,-2,-1,0,1,2)): q[x,y]=rgb('#371018')
    o.alpha_composite(im); o.save(A+'logo.png')
bg1();bg2();bg3();shop();logo()
