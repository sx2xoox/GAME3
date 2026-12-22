"""저해상도 격자에 직접 찍는 도구. 안티앨리어싱 없음."""
from PIL import Image, ImageDraw
def rgb(h): return tuple(int(h[i:i+2],16) for i in (1,3,5))+(255,)
INK='#24141f'
class Spr:
    def __init__(s,w,h): s.w,s.h=w,h; s.im=Image.new('RGBA',(w,h)); s.p=s.im.load()
    def mask(s,f):
        m=Image.new('1',(s.w,s.h)); f(ImageDraw.Draw(m)); return m.load()
    def part(s,f,r,sh=2,hi=True,tex=None):
        """r=(하이라이트,기본,그늘,선). 왼쪽 위 광원으로 명암, 바깥 1px 선"""
        m=s.mask(f); g=lambda x,y:0<=x<s.w and 0<=y<s.h and m[x,y]
        for y in range(s.h):
            for x in range(s.w):
                if m[x,y]:
                    c=r[1]
                    if not(g(x+sh,y+1) and g(x+1,y+sh)): c=r[2]
                    elif hi and not g(x-1,y-1) : c=r[0]
                    if tex: c=tex(x,y,c) or c
                    s.p[x,y]=rgb(c)
                elif g(x-1,y) or g(x+1,y) or g(x,y-1) or g(x,y+1): s.p[x,y]=rgb(r[3])
    def dots(s,c,*pts):
        for x,y in pts:
            if 0<=x<s.w and 0<=y<s.h: s.p[x,y]=rgb(c)
    def stamp(s,x0,y0,key,rows):
        for y,row in enumerate(rows):
            for x,ch in enumerate(row):
                if ch in key: s.dots(key[ch],(x0+x,y0+y))
    def outline(s,c=INK):
        a=s.im.copy().load(); g=lambda x,y:0<=x<s.w and 0<=y<s.h and a[x,y][3]
        # 가장 바깥 선은 전부 먹색으로 통일해 배경에서 분리
        for y in range(s.h):
            for x in range(s.w):
                if g(x,y) and not(g(x-1,y) and g(x+1,y) and g(x,y-1) and g(x,y+1)): s.p[x,y]=rgb(c)
        return s
E=lambda *b:(lambda d:d.ellipse(b,fill=1))
P=lambda *q:(lambda d:d.polygon(q,fill=1))
R=lambda *b:(lambda d:d.rectangle(b,fill=1))
def L(w,*q):
    def f(d):
        d.line(q,fill=1,width=w); k=(w-1)/2
        for x,y in q: d.ellipse((x-k,y-k,x+k,y+k),fill=1)
    return f
def U(*fs):
    def f(d):
        for a in fs: a(d)
    return f
