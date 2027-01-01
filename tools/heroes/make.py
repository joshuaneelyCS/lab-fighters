#!/usr/bin/env python3
"""The pictures over a construct's panel in the Lab: each card's own painting, its subject cut out (the owner, 2027-01-01: "I don't want 3D models... use the 2D pictures, cut them out nicely").

  ~/.lab-fighters/content-venv/bin/python tools/heroes/make.py [construct ...]

It reads the paintings in source_assets/cards (not in git; HERO_ART points somewhere else), and writes media/heroes/<construct>.webp and js/heroes.js (how big each stands and where its ground is).
1. prepare(): a painting that came in a painted frame gets its scenery carried on outwards, so that the frame isn't what gets cut out.
2. lift.swift: the Mac's own Vision lifts the subject off it (what "Copy Subject" does in Photos).
3. One recipe below for each construct: the cut tidied (Z.tidy takes the background's colour out of its edge), and its light put back see-through (Z.fire, Z.glow: lightning, lava, sparks, smoke).
4. PLACE: how high it stands over the panel, and where in the painting the panel's top edge runs: what is lower hangs over the panel. The Croaker's tongue is bent over it, as a layer of its own.
A new construct needs its painting in source_assets/cards, a recipe and a line in PLACE. Without them its page shows its battle sprite, as before.
"""
import glob,json,os,re,subprocess,sys,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
from multiprocessing import Pool
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'); ART=os.environ.get('HERO_ART') or os.path.expanduser('~/lab-fighters/source_assets/cards'); CUT=ART+'/cuts/'; OUT=ROOT+'/media/heroes/'

# ---- 1. the paintings made ready ----
FRAMED={'crawler_big':(625,627,472),'laser_old_card':(625,627.5,472),'hand_big':(627,627,472),'bear_old_card':(627,627.5,472),'ball_old_card':(625.5,627.5,450),'battery_old_card':(624.5,625.5,450),'wall_big':(627,627,450),'frog_card':(627,622,478)}   # the middle of its window and half its width
FISH=(('fish0',(520,150,760,330)),('fish1',(20,390,330,580)),('fish2',(420,330,640,500)),('fish3',(290,520,590,780)),('fish5',(540,690,960,980)))
def find(n):
    for d in(ART+'/',CUT):
        for e in('webp','png'):
            if os.path.exists(f'{d}{n}.{e}'): return f'{d}{n}.{e}'
    sys.exit(f'no painting: {n}')
def hexm(size,x,y,w): R=w*2/3**.5; m=Image.new('L',size,0); ImageDraw.Draw(m).polygon([(x,y-R),(x+w,y-R/2),(x+w,y+R/2),(x,y+R),(x-w,y+R/2),(x-w,y-R/2)],fill=255); return np.asarray(m)>0
def unframe(n):
    x,y,w=FRAMED[n]; im=Image.open(find(n)).convert('RGB'); ins=hexm(im.size,x,y,w); a=np.asarray(im).astype(np.float32); d=nd.distance_transform_edt(~ins); W=ins.astype(np.float32); lv=[]
    for s in(6,16,40,90):
        q=max(1,s//3)
        def g(z): z=nd.zoom(nd.gaussian_filter(nd.zoom(z,1/q,order=1),s/q),(im.size[1]/round(im.size[1]/q),im.size[0]/round(im.size[0]/q)),order=1); return z[:im.size[1],:im.size[0]]
        ww=g(W)+1e-5; lv.append(np.stack([g(a[...,c]*W)/ww for c in range(3)],-1))
    r=lv[0].copy()
    for i,q in enumerate((8,30,80)): t=np.clip((d-q)/(q*1.2),0,1)[...,None]; r=r*(1-t)+lv[i+1]*t
    k=nd.gaussian_filter(nd.binary_erosion(ins,iterations=3).astype(np.float32),2)[...,None]; Image.fromarray((a*k+r*(1-k)).clip(0,255).astype('uint8')).save(f'{CUT}{n}_x.png')
STAR=[(440,430),(600,190),(800,215),(965,265),(960,300),(830,350),(760,440),(800,470),(950,540),(1000,640),(990,760),(900,880),(720,1060),(700,1040),(790,880),(760,740),(640,700),(560,740),(490,830),(330,800),(210,680),(185,520),(215,505),(280,580),(400,600),(510,560),(480,490)]
def prepare():
    os.makedirs(CUT,exist_ok=True)
    with Pool(6) as p: p.map(unframe,FRAMED)
    im=Image.open(find('spear_big')).convert('RGB'); m=Image.new('L',im.size,0); ImageDraw.Draw(m).polygon(STAR,fill=255); k=nd.gaussian_filter((np.asarray(m)>0).astype(float),5)[...,None]; Image.fromarray((np.asarray(im)*k+np.array([26,36,66])*(1-k)).astype('uint8')).save(CUT+'spear_dark.png')   # a pale star on a pale sky: its sky painted plain
    im=Image.open(find('piranha_card_owner')).convert('RGB')
    for n,b in FISH: im.crop(b).resize(((b[2]-b[0])*3,(b[3]-b[1])*3),Image.LANCZOS).save(f'{CUT}{n}.png')   # the small ones behind: each by itself
    need=sorted(set(re.findall(r"(?:Z\('\w+',|cut\()'(\w+)'",open(__file__).read()))|{n for n,_ in FISH}); subprocess.run(['swiftc','-O',os.path.join(os.path.dirname(os.path.abspath(__file__)),'lift.swift'),'-o',CUT+'lift'],check=True)
    subprocess.run([CUT+'lift',CUT]+[find(n) for n in need],check=True)

# ---- 2. cutting ----
ramp=lambda v,lo,hi: (lambda t: t*t*(3-2*t))(np.clip((v-lo)/(hi-lo),0,1))
blur=lambda a,s: nd.gaussian_filter(a.astype(np.float32),s) if s else a.astype(np.float32)
pic=lambda n: np.asarray(Image.open(find(n)).convert('RGB')).astype(np.float32)
def cut(n,i=1): return np.asarray(Image.open(f'{CUT}{n}-{i}.png').convert('L')).astype(np.float32)/255
class Z:                                    # one picture being cut
    def __init__(s,src,mask=None,i=1):
        s.p=pic(src); s.H,s.W=s.p.shape[:2]; s.a=np.zeros((s.H,s.W),np.float32) if mask is None else cut(mask,i); s.c=s.p.copy(); s.hard=s.a.copy()
        s.R,s.G,s.B=s.p[...,0],s.p[...,1],s.p[...,2]; s.mx=s.p.max(-1); s.mn=s.p.min(-1); s.l=s.p@np.array([.299,.587,.114],np.float32); s.Y,s.X=np.mgrid[:s.H,:s.W].astype(np.float32)
        s.ga=np.zeros_like(s.a); s.gc=s.p.copy()
    def poly(s,pts,f=0): m=Image.new('L',(s.W,s.H),0); ImageDraw.Draw(m).polygon([tuple(p) for p in pts],fill=255); return blur(np.asarray(m)>0,f)
    def win(s,x,y,w,f=5): R=w*2/3**.5; return s.poly([(x,y-R),(x+w,y-R/2),(x+w,y+R/2),(x,y+R),(x-w,y+R/2),(x-w,y-R/2)],f)   # inside the painted frame
    def ell(s,x,y,rx,ry=None,f=0): ry=ry or rx; r=np.hypot((s.X-x)/rx,(s.Y-y)/ry); return np.clip((1-r)*min(rx,ry)/max(f,.7)+.5,0,1)
    def sub(s,m): s.a*=1-m
    def add(s,m): s.a=np.maximum(s.a,m)
    def holes(s,n=4000):                    # small holes in the cut closed
        b=s.a>.5; L,k=nd.label(~b); z=nd.sum(~b,L,range(1,k+1)); 
        for j,q in enumerate(z): 
            if q<n: s.a[nd.binary_dilation(L==j+1,iterations=3)]=1
    def big(s):                             # the one big piece only
        L,k=nd.label(s.a>.3); z=nd.sum(s.a>.3,L,range(1,k+1)); m=nd.binary_dilation(L==1+int(np.argmax(z)),iterations=3); s.a*=m
    def tidy(s,lo=.25,hi=.85,reach=6):      # the cut a hair inside the line, and the background's colour out of its edge
        s.a=ramp(s.a,lo,hi); solid=nd.binary_erosion(s.a>.97,iterations=2)
        if not solid.any(): return
        d,i=nd.distance_transform_edt(~solid,return_indices=True); n=s.p[i[0],i[1]]; k=np.clip(d/2.5,0,1)[...,None]*(d<reach*3)[...,None]; s.c=s.p*(1-k)+(n*.75+s.p*.25)*k
    def glow(s,key,lo,hi,where,bg=(8,6,16),gain=1.):   # light kept as light: see-through where it is faint, its own colour, none of the dark behind it
        g=ramp(key,lo,hi)*where; B=np.array(bg,np.float32); f=np.clip((s.p-(1-g[...,None])*B)/np.maximum(g,.12)[...,None]*gain,0,255)
        t=(g>s.ga)[...,None]; s.gc=np.where(t,f,s.gc); s.ga=np.maximum(s.ga,g)
    def fire(s,key,lo,hi,where):            # fire and sparks: see-through where they are dim, and always their own hue
        g=ramp(key,lo,hi)*where; f=s.p*(255/np.maximum(s.mx,40)*(1-g)+g)[...,None]; t=(g>s.ga)[...,None]; s.gc=np.where(t,f,s.gc); s.ga=np.maximum(s.ga,g)
    def done(s):
        a=s.a+s.ga*(1-s.a); c=(s.c*s.a[...,None]+s.gc*(s.ga*(1-s.a))[...,None])/np.maximum(a,1e-4)[...,None]; return np.dstack([c,a*255]).clip(0,255)
def spline(p,n=400):
    from scipy.interpolate import splprep,splev
    k,_=splprep(np.array(p,float).T,s=0); u=np.linspace(0,1,n); x,y=splev(u,k); dx,dy=splev(u,k,der=1); q=np.hypot(dx,dy); return np.stack([x,y],1),np.stack([dx/q,dy/q],1)
def frog():
    from scipy.spatial import cKDTree
    s=Z('frog_card','frog_card_x'); s.tidy(); full=s.done()
    hinge=s.ell(396,855,57,57,1.5); past=blur(s.poly([(372,797),(412,913),(412,980),(150,980),(150,797)])>0,1)*(s.Y>np.interp(s.X,[170,300,392],[800,792,788])); body=s.done(); body[...,3]*=1-past*(1-hinge)   # the body keeps a round end, and the tip turns on it
    A,_=spline([(440,838),(400,856),(360,872),(320,881),(280,886),(240,886),(205,884)]); B,_=spline([(440,838),(400,855),(360,872),(322,893),(292,925),(277,968),(272,1012)])
    def line(P,n=900):                       # by its own length, and straight on past both ends
        d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; L=d[-1]; u=np.linspace(0,L,n); Q=np.stack([np.interp(u,d,P[:,i]) for i in(0,1)],1); T=np.gradient(Q,axis=0); T/=np.hypot(*T.T)[:,None]; T=nd.gaussian_filter1d(T,12,axis=0); T/=np.hypot(*T.T)[:,None]; return Q,T,L
    a,ta,La=line(A); b,tb,Lb=line(B); e=90
    ext=lambda Q,T,L: (np.r_[Q,Q[-1]+T[-1]*np.linspace(1,e,200)[:,None]],np.r_[T,np.repeat(T[-1:],200,0)])
    a,ta=ext(a,ta,La); b,tb=ext(b,tb,Lb)
    X,Y=s.X[780:1110,150:460],s.Y[780:1110,150:460]; pts=np.stack([X.ravel(),Y.ravel()],1); dist,i=cKDTree(b).query(pts); v=pts-b[i]; nb=np.stack([-tb[i][:,1],tb[i][:,0]],1); along=(v*tb[i]).sum(1); off=(v*nb).sum(1); na=np.stack([-ta[i][:,1],ta[i][:,0]],1)
    src=a[i]+ta[i]*along[:,None]+na*off[:,None]; tg=full*1.; keep=ramp(-(s.Y-np.interp(s.X,[170,300,350,420,470],[800,794,789,778,742])),-3,0); tg[...,3]*=1-keep; tg[...,3]*=(s.X<470)
    tg[...,:3]*=tg[...,3:]/255; w=np.stack([nd.map_coordinates(tg[...,c],[src[:,1],src[:,0]],order=1).reshape(X.shape) for c in range(4)],-1); w[dist.reshape(X.shape)>85]=0; w[...,:3]/=np.maximum(w[...,3:]/255,1e-3)
    w[...,3]*=np.maximum(blur(s.poly([(372,797),(412,913),(412,1110),(150,1110),(150,780),(372,780)])>0,1),hinge)[780:1110,150:460]
    t=np.zeros_like(full); t[780:1110,150:460]=w; s.tail=t; s.body=body; s.pivot=(396,855); return s
def bunny():
    s=Z('kangaroo_card_owner','kangaroo_card_owner'); s.holes(); s.tidy()
    w=s.poly([(90,650),(150,640),(230,760),(400,800),(530,780),(545,840),(440,930),(540,960),(600,1010),(560,1040),(440,1030),(310,1010),(160,960),(70,850)],14)
    s.fire(s.R*.6+s.G*.6,135,270,w); d=s.poly([(0,60),(560,60),(560,130),(330,140),(130,300),(90,460),(300,300),(400,330),(400,480),(330,520),(290,700),(0,700)],8); s.fire(s.R*.6+s.G*.6,150,240,d)
    return s
def crawler():
    s=Z('crawler_big','crawler_big_x'); s.tidy(); return s
def ball():
    s=Z('ball_old_card','ball_old_card_x'); s.tidy(); w=s.poly([(520,150),(625,112),(740,150),(870,215),(850,310),(700,360),(610,400),(540,360),(480,240)],9); s.glow(s.l,95,205,w*s.win(625,627,418),(40,42,52)); return s
def laser():
    s=Z('laser_old_card','laser_old_card_x'); s.tidy(); w=s.poly([(140,455),(345,470),(345,550),(140,540)],9)*ramp(s.X,165,290); s.fire(s.R,110,235,w); return s
def mirror():
    s=Z('mirror_old_card'); s.a=s.poly([(804,269),(840,290),(905,353),(902,838),(893,859),(919,862),(939,961),(935,972),(831,993),(751,985),(751,972),(409,944),(407,951),(388,959),(285,954),(285,928),(308,856),(345,846),(349,838),(339,817),(359,384),(440,296)],.8); s.c=s.p.copy(); return s
def bear():
    s=Z('bear_old_card','bear_old_card_x'); s.tidy(); w=np.maximum.reduce([s.poly([(165,440),(225,425),(290,500),(280,640),(215,800),(330,880),(480,940),(600,965),(420,980),(270,920),(175,790)],6),s.poly([(880,880),(905,800),(935,745),(1000,740),(1010,800),(1000,890),(940,930),(870,935)],6),s.poly([(600,170),(690,170),(690,250),(600,250)],6)])
    s.glow(s.G*.5+s.B*.5,135,225,w*s.win(627,627,432),(10,40,90)); return s
def battery():
    s=Z('battery_old_card','battery_old_card_x'); s.tidy(); w=s.poly([(430,300),(600,80),(960,130),(960,420),(660,300)],8)+s.poly([(790,620),(1010,560),(1010,790),(800,860)],8)+s.poly([(150,760),(440,760),(440,930),(330,1010),(150,1010)],8); w=np.clip(w,0,1)*s.win(624,625,425); s.fire(s.R-s.B*.62,62,150,w); s.fire(s.l,205,240,w); return s
def well():
    s=Z('well_card'); s.a=s.ell(626,597,274,274,1.5); s.c=s.p.copy()
    m=Image.new('L',(s.W,s.H),0); d=ImageDraw.Draw(m); d.line([(870,440),(905,434),(958,433),(1005,441),(1034,456),(1043,480),(1040,512),(1015,552),(980,585),(930,615),(885,640)],fill=255,width=44,joint='curve'); d.line([(306,724),(350,742),(400,752)],fill=255,width=30)
    halo=np.exp(-np.abs(np.hypot(s.X-626,s.Y-597)-276)/9.)*(np.hypot(s.X-626,s.Y-597)>270); s.fire(np.minimum(s.R,s.B)-s.G*.55,38,112,np.maximum(blur(np.asarray(m)>0,7),halo)); return s
def spear():
    s=Z('spear_big','spear_dark'); k=ramp(blur(s.R,1.2),122,150); body=nd.binary_opening(nd.binary_fill_holes(nd.binary_closing(k*s.a>.5,iterations=5)),iterations=4)
    deep=nd.binary_erosion(s.a>.5,iterations=14)&(s.poly([(790,330),(840,350),(905,440),(935,520),(870,470),(800,462),(762,430)])<.5)&(s.poly([(360,480),(458,466),(497,366),(588,285),(698,236),(789,230),(960,284),(960,80),(360,80)])<.5); s.a=blur(nd.binary_closing(body|deep,iterations=6),1.4)*ramp(s.a,.3,.7); s.big(); s.tidy(.35,.85); return s
def hand():
    s=Z('hand_big','hand_big_x'); near=nd.binary_dilation(s.a>.5,iterations=12); s.add(blur(ramp(s.R-s.B,120,165)*ramp(s.R,175,205)*near*(s.Y<930),.7)); s.big(); s.tidy(); return s
def wall():
    s=Z('wall_big','wall_big_x'); r=np.random.default_rng(5); e=blur(r.normal(size=s.H),7)*26+blur(r.normal(size=s.H),2)*4; l=188+e; g=1074+np.roll(e,400); s.a*=ramp(s.X,l[:,None].astype(int),l[:,None].astype(int)+3)*(1-ramp(s.X,g[:,None],g[:,None]+3)); s.tidy(); return s
def strider(): s=Z('strider_card','strider_card'); s.tidy(); return s
def octo(): s=Z('octo_card','octo_card'); s.tidy(); return s
def rift():
    s=Z('rift_card'); hole=s.poly([(548,524),(555,455),(571,446),(614,476),(627,439),(694,390),(689,487),(675,549),(742,508),(796,524),(732,605),(700,647),(678,690),(635,749),(595,799),(598,840),(571,888),(534,853),(480,829),(498,781),(475,752),(410,760),(389,744),(325,701),(368,660),(421,637),(475,615),(453,551),(500,520)],1.5)
    s.a=hole*.96; s.c=s.p.copy(); gl=[([(160,320),(430,262),(546,522),(530,524)],.82),([(300,212),(312,95),(480,195),(520,385),(430,262)],.96),([(1005,112),(957,203),(846,378),(1010,283),(960,205)],.96),([(148,567),(277,605),(368,661),(239,704)],.96),([(667,803),(708,799),(691,845),(635,885)],.96),([(416,797),(445,817),(437,836)],.96),([(748,712),(819,765),(758,797)],.9),([(690,500),(700,330),(770,290),(800,300),(770,440),(680,545)],.72)]
    for q,v in gl: s.a=np.maximum(s.a,s.poly(q,.8)*v)
    out=s.poly([(700,240),(720,40),(880,40),(880,90),(760,250)],14)+s.poly([(790,590),(1064,560),(1064,1478),(0,1478),(0,900),(540,880),(575,935),(620,900),(790,840)],12)+s.poly([(0,0),(250,0),(290,260),(140,300),(0,300)],14); r=np.hypot((s.X-570)/540,(s.Y-570)/520)
    s.fire(np.minimum(s.R,s.B)*.9+(s.B-s.G)*.6,128,205,(1-np.clip(out,0,1))*(1-ramp(r,.72,1.02))); s.c=s.c*1.1; return s
def fungus():
    s=Z('fungus_card','fungus_card'); s.tidy(); s.glow(s.G-s.R,45,130,s.ell(600,860,240,120,40),(10,30,20),1.05); return s
def tree():
    s=Z('tree_card','tree_card'); gy=ramp(s.G-s.B,14,34); top=1-ramp(s.Y,430,620); k=blur(gy,2); s.a*=1-top*(1-ramp(k,.25,.6))
    o=nd.binary_opening(s.a>.5,iterations=11); s.a*=blur(nd.binary_dilation(o,iterations=13),2); s.holes(60); s.big(); s.tidy(.2,.8); return s
def puffs():
    s=Z('puffs_card','puffs_card'); s.holes(); s.tidy(); w=s.poly([(540,330),(520,200),(700,60),(880,0),(1254,0),(1254,120),(1080,300),(860,380),(840,300),(620,330)],14)*ramp(s.Y,0,60)*(1-ramp(s.X,1150,1250)); s.glow(s.R,110,225,w,(20,8,6)); return s
def slime():
    s=Z('slime_card','slime_card'); s.holes(9000); z=nd.zoom((s.a>.5).astype(np.float32),.25,order=1)>.5; yy,xx=np.mgrid[-17:18,-17:18]; d=xx*xx+yy*yy<=17*17; z=nd.binary_opening(np.pad(z,30),d)[30:-30,30:-30]; m=nd.zoom(blur(z,2.2),4,order=1); o=np.zeros_like(s.a); h,w=min(m.shape[0],s.H),min(m.shape[1],s.W); o[:h,:w]=m[:h,:w]
    left=1-ramp(s.X,330,420); s.a=s.a*(1-left)*ramp(o,.3,.6)+left*ramp(o,.47,.53)*1.; s.big(); s.tidy(); return s
def arc():
    s=Z('arc_card'); m=cut('arc_card'); w=blur(nd.binary_dilation(m>.4,iterations=16),12)*(1-ramp(s.Y,770,860)); s.glow(s.mx,105,235,w,(10,8,40),1.04); return s
def bulb(): s=Z('bulb_card','bulb_card'); s.holes(); s.tidy(); return s
def brick(): s=Z('brick_card','brick_card'); s.holes(); s.tidy(); return s
def piranha():
    s=Z('piranha_card_owner','piranha_card_owner')
    for n,b in FISH:
        m=Image.open(f'{CUT}{n}-1.png').convert('L').resize((b[2]-b[0],b[3]-b[1]),Image.LANCZOS); m=np.asarray(m).astype(np.float32)/255; h,w=m.shape; yy,xx=np.mgrid[:h,:w]; e=np.minimum.reduce([xx,yy,w-1-xx,h-1-yy]); m=m*ramp(e,0,14)
        if n=='fish0': m=m*(1-(yy>95)*(xx<70)*1.)
        z=s.a[b[1]:b[3],b[0]:b[2]]; np.maximum(z,m,out=z)
    s.tidy(); s.c=np.clip((s.c-6)*1.16,0,255); return s
def plasma():
    s=Z('plasma_card_owner','plasma_card_owner'); s.add(cut('plasma_card_owner',2)); s.holes(); s.tidy(); w=s.poly([(250,480),(520,350),(760,330),(930,370),(940,860),(800,860),(500,830),(250,790)],10); s.glow(np.minimum(s.R,s.B)-s.G*.6,40,140,w,(10,14,26),1.08); return s
def crayon():
    s=Z('crayon_card','crayon_card'); s.holes(); s.tidy(); w=s.poly([(20,560),(200,440),(520,300),(560,500),(330,545),(300,610),(560,720),(570,815),(440,800),(190,725),(30,690)],10); s.fire(s.R*.7+s.G*.5,110,225,w); return s
def springtail(): s=Z('springtail_card','springtail_card'); s.tidy(); return s
def elytra():
    s=Z('elytra_card','elytra_card'); cx,cy,R=604,695,446; r=np.hypot(s.X-cx,s.Y-cy); s.a*=s.poly([(195,560),(230,500),(300,500),(330,580),(420,640),(500,690),(520,655),(690,655),(715,695),(765,624),(850,594),(903,574),(915,548),(886,540),(878,520),(935,500),(990,570),(968,665),(880,725),(800,765),(810,830),(880,860),(960,1010),(640,1040),(280,1010),(330,860),(430,820),(400,745),(230,690)],1.5); s.tidy()
    f=s.ell(850,400,300,290,90)*(r<R+3)*(1-s.poly([(700,700),(765,624),(850,594),(903,574),(1000,500),(1100,800),(700,800)],6)); s.glow(s.l,92,205,f,(58,54,62),1.05)
    s.glow(s.l,125,225,s.ell(960,395,200,180,40),(60,56,62)); fl=np.abs(np.hypot((s.X-608)/375,(s.Y-970)/72)-1)*72
    up=1-ramp(s.Y,955,975); ring=(np.exp(-((r-R)/4.5)**2)*.85+ramp(r/R,.74,1.)*(r<=R)*.36+(r<R)*.05)*up+np.exp(-(fl/5)**2)*.55*(s.Y>900)+(np.hypot((s.X-608)/375,(s.Y-970)/72)<1)*.10
    hue=np.stack([232+22*np.sin(s.Y/90),222+20*np.sin(s.X/80+1),255+0*s.X],-1); t=(ring>s.ga)[...,None]; s.gc=np.where(t,hue,s.gc); s.ga=np.maximum(s.ga,ring); return s
def duplicator():
    s=Z('duplicator_card','duplicator_card'); s.holes(); q=[(347,173),(955,258),(955,830),(347,890)]; s.sub(s.poly([(340,0),(1254,0),(1254,264),(955,258),(347,173)])); s.sub(s.poly([(957,0),(1254,0),(1254,470),(957,470)])); s.sub(s.poly([(957,566),(1254,566),(1254,800),(957,800)])); s.add(s.poly(q,.8)); s.tidy(.3,.8); s.c=np.where((s.poly(q)>0)[...,None],s.p,s.c)
    s.glow(np.minimum(s.G,s.B)-s.R,105,200,blur(nd.binary_dilation(s.poly(q)>.5,iterations=7),4)*(s.Y<860)*(s.X>335),(30,40,70)); return s
def disco():
    s=Z('disco_card_owner'); s.a=s.ell(615,513,303,303,1.5); s.c=np.clip(s.p*1.2+6,0,255); w=s.poly([(660,580),(780,560),(1254,620),(1254,1254),(1060,1160)],8)*(1-ramp(np.hypot(s.X-680,s.Y-560),440,690))*(1-ramp(s.Y,770,905)); s.fire(blur(s.mx-s.mn,1.2),25,110,w); b=s.poly([(0,195),(0,225),(400,375),(400,355)],3)*ramp(s.X,20,300); s.glow(s.l,60,190,b,(14,14,16)); return s

# ---- 3. standing on the panel ----
# g: the height in the painting where the panel's top edge runs. up: how high it rises over that edge (1 = the whole space there). c: its glow. back: it stands behind the panel's edge. x: how far it is moved sideways (of its width)
PLACE={
 'spear':(1000,1,'#8fb4ff',dict(back=1)),'wall':(872,.86,'#e8b983',dict(back=1)),'strider':(985,1,'#2fe0b0',{}),'crawler':(985,.98,'#9bea2a',{}),'hand':(1000,1,'#ff8a1e',{}),'ball':(820,1,'#ff9b4a',{}),'laser':(930,.95,'#ff3355',{}),
 'mirror':(975,.95,'#a9c6ff',{}),'bear':(950,1,'#3fb4ff',{}),'battery':(950,1,'#ffc02e',{}),'frog':(866,1,'#b44bff',{}),'octo':(1000,1,'#ff6a3c',{}),'rift':(860,1,'#a64bff',{}),'well':(868,.95,'#9a5bff',{}),'fungus':(930,1,'#ff8fb0',{}),
 'tree':(945,1,'#9ccf3a',{}),'puffs':(1020,1,'#ff5a1e',dict(x=.07)),'slime':(1085,.98,'#2fd0e6',{}),'arc':(690,1,'#3fa0ff',{}),'bulb':(815,1,'#b4ef1e',{}),'brick':(880,1,'#ffb52e',{}),'piranha':(880,1,'#ff3b62',{}),'plasma':(905,1,'#c44bff',{}),
 'crayon':(1090,1,'#ff4a2e',{}),'springtail':(700,1,'#ff9a5c',{}),'elytra':(1012,1,'#e6c8ff',{}),'bunny':(950,1,'#ff7a1c',{}),'duplicator':(1025,1,'#22dcea',{}),'disco':(806,.95,'#c9d4ff',{}),
}
WIDE=1.84                                   # the widest it may be, in heights of the space over the panel (its width on a phone)
def save(im,f): im.save(f,'WEBP',quality=88,alpha_quality=96,method=6)
def run(k):
    z=globals()[k](); two=hasattr(z,'tail'); parts=[z.body,z.tail] if two else [z.done()]; A=np.maximum.reduce([p[...,3] for p in parts]); ys,xs=np.where(A>10); x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
    G,up,c,o=PLACE[k]; w,h=int(x1-x0),int(y1-y0); g=min(1,(G-y0)/h); s=min(up/g,WIDE*h/w)
    for p,n in zip(parts,[k,k+'-tail']):
        im=Image.fromarray(p.clip(0,255).astype('uint8'),'RGBA').crop((x0,y0,x1,y1)); r=min(1,1020/w,960/h); im=im.resize((round(w*r),round(h*r)),Image.LANCZOS) if r<1 else im; save(im,f'{OUT}{n}.webp')
    d=dict(ar=round(w/h,4),s=round(s,3),g=round(float(g),4),c=c,**o)
    if two: d['tail']=[round((z.pivot[0]-x0)/w*100,1),round((z.pivot[1]-y0)/h*100,1)]
    return k,d
JS='js/heroes.js'
def main():
    ks=[a for a in sys.argv[1:] if a in PLACE] or list(PLACE); os.makedirs(OUT,exist_ok=True)
    if not glob.glob(CUT+'*-1.png') or '--lift' in sys.argv: prepare()
    f=os.path.join(ROOT,JS); src=open(f).read(); old=json.loads(re.search(r'const ART = (\{.*?\});   // tools',src,re.S).group(1))
    with Pool(6) as p: old.update(dict(p.map(run,ks,chunksize=1)))
    body='{\n'+',\n'.join(f'  {json.dumps(k)}: {json.dumps(old[k])}' for k in PLACE if k in old)+'\n}'
    open(f,'w').write(re.sub(r'const ART = \{.*?\};   // tools',lambda m:f'const ART = {body};   // tools',src,flags=re.S)); print(len(ks),'made,',sum(os.path.getsize(q) for q in glob.glob(OUT+'*.webp'))//1024,'KB in all')
if __name__=='__main__': main()
