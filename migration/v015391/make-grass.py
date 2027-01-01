"""Original hand-authored procedural pixel terrain. No external images."""
from PIL import Image
from random import Random
from math import sin,cos,pi
import sys
rng=Random(389)
N=128
img=Image.new('RGB',(N,N))
# Wraparound coarse value noise makes faint natural patches without tile seams.
G=8
grid=[[rng.random() for _ in range(G)] for _ in range(G)]
def smooth(t):return t*t*(3-2*t)
def noise(x,y):
    gx=x*G/N;gy=y*G/N;i=int(gx);j=int(gy);u=smooth(gx-i);v=smooth(gy-j)
    return (grid[j%G][i%G]*(1-u)+grid[j%G][(i+1)%G]*u)*(1-v)+(grid[(j+1)%G][i%G]*(1-u)+grid[(j+1)%G][(i+1)%G]*u)*v
tones=[(46,64,49),(49,68,50),(52,72,52),(55,76,54),(58,79,55)]
pix=img.load()
for y in range(N):
    for x in range(N):
        q=noise(x,y)
        # Deliberately subdued olive-moss with minimal pixel-level grain.
        p=tones[min(4,int(q*5))]
        j=rng.choices([-2,-1,0,1,2],[1,2,9,2,1])[0]
        pix[x,y]=tuple(c+j for c in p)
def dot(x,y,c):pix[x%N,y%N]=c
def line(x,y,pts,c):
    for dx,dy in pts:dot(x+dx,y+dy,c)
# Tiny exposed dirt pockets, mostly hidden by soil tones; never giant paths.
for _ in range(15):
    x,y=rng.randrange(N),rng.randrange(N);w,h=rng.randrange(3,9),rng.randrange(2,5)
    for a in range(-w//2,w//2+1):
        for b in range(-h//2,h//2+1):
            if (2*a/w)**2+(2*b/h)**2 < .85+rng.uniform(-.28,.28):
                blend=.55+.15*rng.random()
                base=pix[(x+a)%N,(y+b)%N]
                dirt=(70,73,52)
                dot(x+a,y+b,tuple(round(c*(1-blend)+d*blend) for c,d in zip(base,dirt)))
# Natural sparse tufts: 3–5 pixel highlights, irregular orientation and shade.
tufts=[]
for _ in range(600):
    if len(tufts)>=43:break
    x,y=rng.randrange(N),rng.randrange(N)
    if any(min(abs(x-a),N-abs(x-a))**2+min(abs(y-b),N-abs(y-b))**2<49 for a,b in tufts):continue
    tufts.append((x,y))
    dark=(37,56,42);mid=rng.choice([(63,85,54),(64,87,59),(67,89,54)])
    light=rng.choice([(77,98,65),(78,100,67),(83,101,63)])
    flip=rng.choice([-1,1])
    line(x,y,[(-1,1),(0,1),(1,1),(0,0)],dark)
    line(x,y,[(0,0),(-flip,-1),(-flip,-2),(flip,0),(flip,-1),(2*flip,-2)],mid)
    line(x,y,[(-flip,-2),(2*flip,-2)],light)
    if rng.random()<.32:line(x,y,[(0,-1),(0,-2),(0,-3)],light)
# Low contrast flat leaf bits, occasional tiny stone.
for _ in range(24):
    x,y=rng.randrange(N),rng.randrange(N)
    if rng.random()<.25:
        line(x,y,[(0,0),(1,0)],(69,76,67));dot(x,y-1,(82,86,75))
    else:
        line(x,y,[(0,0),(1,-1)],(60,79,53))
img.save(sys.argv[1],optimize=True)
