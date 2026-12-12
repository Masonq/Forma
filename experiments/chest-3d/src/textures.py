import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import numpy as np, math
from PIL import Image, ImageDraw, ImageFilter
rng=np.random.default_rng(7)
OUT=ROOT+'/textures/'
def noise(n, scale, octaves=4, seed=0):
    r=np.random.default_rng(seed); acc=np.zeros((n,n)); amp=1; tot=0
    for o in range(octaves):
        s=max(2,int(scale*2**o)); g=r.random((s,s))
        im=Image.fromarray((g*255).astype(np.uint8)).resize((n,n),Image.BICUBIC)
        acc+=amp*np.asarray(im)/255; tot+=amp; amp*=0.5
    return acc/tot
# ---- gold
N=512
n1=noise(N,4,4,1); n2=noise(N,32,2,2)
scr=np.zeros((N,N)); im=Image.new('L',(N,N),0); d=ImageDraw.Draw(im)
for i in range(140):
    x=rng.random()*N; y=rng.random()*N; a=rng.random()*math.pi; l=rng.random()*40+5
    d.line([(x,y),(x+l*math.cos(a),y+l*math.sin(a))],fill=int(60+rng.random()*120),width=1)
scr=np.asarray(im.filter(ImageFilter.GaussianBlur(0.6)))/255
base=np.array([0.96,0.77,0.40]); dark=np.array([0.52,0.36,0.14])
t=np.clip((n1-0.35)*1.6,0,1)[...,None]
col=dark*(1-t)+base*t
col=col*(0.92+0.16*n2[...,None])+scr[...,None]*0.08
Image.fromarray((np.clip(col,0,1)**(1/1)*255).astype(np.uint8)).save(OUT+'gold_albedo.jpg',quality=88)
rough=np.clip(0.30-0.16*t[...,0]+0.08*n2-0.1*scr,0.1,0.6)
mr=np.stack([np.ones((N,N)),rough,np.ones((N,N))],-1)  # glTF: G=rough B=metal
Image.fromarray((mr*255).astype(np.uint8)).save(OUT+'gold_rough.png')
# ---- black lacquered wood with gold filigree (tile ~0.5 m)
N=1024; T=512
grain=noise(N,6,5,3); fine=np.sin(np.linspace(0,220,N))[None,:]*0.5+0.5
ys=np.arange(N)[:,None]; wob=np.sin(ys/37.0+noise(N,3,2,4)*6)
g=(0.6*grain+0.25*(np.sin((np.arange(N)[None,:]+wob*18)/3.1)*0.5+0.5)+0.15*fine)
wood=np.array([0.016,0.013,0.011])*(0.75+0.5*g[...,None])
mask=Image.new('L',(T,T),0); d=ImageDraw.Draw(mask)
def spiral(cx,cy,r0,turns,sgn,rot):
    pts=[]
    for k in range(60):
        f=k/59; a=rot+sgn*f*turns*2*math.pi; r=r0*(1-0.85*f)
        pts.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    return pts
W=4
K=2.0
for sx in (1,-1):
    c=T/2
    p=spiral(c+sx*150,c-120,60,1.3,sx,math.pi if sx>0 else 0); d.line(p,fill=255,width=W)
    p=spiral(c+sx*150,c+120,50,1.2,-sx,math.pi if sx>0 else 0); d.line(p,fill=255,width=W)
    d.line([(c+sx*150-60*sx,c-120),(c+sx*40,c),(c+sx*150-50*sx,c+120)],fill=255,width=W)
    for k in range(3):
        yy=c-40+k*40; d.ellipse([c+sx*(60+k*10)-7,yy-13,c+sx*(60+k*10)+7,yy+13],fill=255)
d.ellipse([T/2-8,T/2-8,T/2+8,T/2+8],outline=255,width=3)
for (x,y) in [(0,0),(T,0),(0,T),(T,T)]:
    d.ellipse([x-30,y-30,x+30,y+30],outline=255,width=W); d.ellipse([x-8,y-8,x+8,y+8],fill=255)
m=np.tile(np.asarray(mask.filter(ImageFilter.GaussianBlur(0.8)))/255,(N//T,N//T))
wear=noise(N,10,3,5)
m=m*np.clip(0.35+0.6*wear,0,1)*0.75
goldc=np.array([0.70,0.50,0.22])*(0.8+0.3*noise(N,20,2,6)[...,None])
col=wood*(1-m[...,None])+goldc*m[...,None]
Image.fromarray((np.clip(col,0,1)*255).astype(np.uint8)).save(OUT+'black_albedo.jpg',quality=88)
rough=0.48+0.12*grain-0.2*m
mr=np.stack([np.ones((N,N)),np.clip(rough,0.1,0.9),m],-1)
Image.fromarray((mr*255).astype(np.uint8)).save(OUT+'black_mr.png')
from PIL import ImageEnhance
im=Image.open(OUT+'gold_albedo.jpg'); im=ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(1.35)).enhance(0.8); im.save(OUT+'coin_albedo.jpg',quality=88)
print('ok')
