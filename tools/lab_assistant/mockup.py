# The Lab Assistant's concept picture (source_assets/lab_assistant/home_mockup.png): the render over a screenshot of Home, with the
# hologram and its light. Kept because layers.py takes the hologram and the light from it.
import os
import sys, json, numpy as np, cv2
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import exr
S=os.environ.get('LAB_ASSISTANT_WORK') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','source_assets','lab_assistant','work',''); tag=sys.argv[1]; out=sys.argv[2]
EXPO=1.22; W,H=1760,3824; J=json.load(open(S+tag+'.json')); B=J['border']
lin=lambda x:np.where(x<=.04045,x/12.92,((np.maximum(x,0)+.055)/1.055)**2.4).astype(np.float32)
srgb=lambda x:np.where(x<=.0031308,12.92*x,1.055*np.maximum(x,0)**(1/2.4)-.055)
rd=lambda f:cv2.imread(S+f,cv2.IMREAD_UNCHANGED).astype(np.float32)/255
def G(a,s):
    if s<9: return cv2.GaussianBlur(a,(0,0),s)
    k=max(1,int(s/4)); h,w=a.shape[:2]; b=cv2.resize(a,(max(1,w//k),max(1,h//k)),interpolation=cv2.INTER_AREA); b=cv2.GaussianBlur(b,(0,0),s/k,borderType=cv2.BORDER_CONSTANT); return cv2.resize(b,(w,h),interpolation=cv2.INTER_CUBIC)
bgr=lambda r,g,b:np.array([b,g,r],np.float32)
scr=lambda a,b:1-(1-a)*(1-np.clip(b,0,1))           # add light without clipping
def aces(x): return np.clip(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0,1)
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
base=lin(rd('h_full.png')[...,:3]); hero=rd('hero.png'); yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
# ---------- robot
r=exr.load(S+tag+'_rgba_0001.exr'); e=exr.load(S+tag+'_emit_0001.exr')[...,:3]
r=np.minimum(r,14); bw,bh=B[2]-B[0],B[3]-B[1]
tm=aces(r[...,:3]*EXPO)                                # tone before shrinking, so bright edges stay smooth
tm=cv2.resize(tm,(bw,bh),interpolation=cv2.INTER_AREA)[...,::-1]; al=cv2.resize(np.clip(r[...,3],0,1),(bw,bh),interpolation=cv2.INTER_AREA)
em=cv2.resize(np.minimum(e,6),(bw,bh),interpolation=cv2.INTER_AREA)[...,::-1]
def place(a):
    o=np.zeros((H,W)+a.shape[2:],np.float32); o[B[1]:B[3],B[0]:B[2]]=a; return o
RGB,A,EM=place(tm.copy()),place(al.copy()),place(em.copy())
# ---------- hologram layers, laid on the 3D card
art={k:rd(f'panel_{k}.png') for k in('plate','frame','content')}; ah,aw=art['plate'].shape[:2]
SRC=np.float32([[0,ah],[aw,ah],[aw,0],[0,0]]); Q=np.float32([p[:2] for p in J['panel']]); QU=np.float32([p[:2] for p in J['panel_up']]); QB=2*Q-QU
def warp(k,q,ss_=2):
    a=art[k].copy(); a[...,:3]=lin(a[...,:3])*a[...,3:]          # premultiplied, linear
    a=cv2.GaussianBlur(a,(0,0),1.1); M=cv2.getPerspectiveTransform(SRC,(q*ss_).astype(np.float32))
    b=cv2.warpPerspective(a,M,(W*ss_,1500*ss_),flags=cv2.INTER_AREA if False else cv2.INTER_LINEAR); b=cv2.resize(b,(W,1500),interpolation=cv2.INTER_AREA)
    o=np.zeros((H,W,4),np.float32); o[:1500]=b; return o
PL,FR,CO=warp('plate',Q),warp('frame',Q),warp('content',QU); FB=warp('frame',QB); CG=warp('content',Q)
cx,cy=Q.mean(0); rx,ry=J['c'][:2]
# panel coordinates, for light that moves across the glass
Mi=cv2.getPerspectiveTransform(Q,np.float32([[0,1],[1,1],[1,0],[0,0]])); d=Mi[2,0]*xx+Mi[2,1]*yy+Mi[2,2]; pu=(Mi[0,0]*xx+Mi[0,1]*yy+Mi[0,2])/d; pv=(Mi[1,0]*xx+Mi[1,1]*yy+Mi[1,2])/d
CY=bgr(.05,.62,1.); ICE=bgr(.45,.92,1.); AMB=bgr(1.,.50,.10)
soft=cv2.GaussianBlur(base,(0,0),2.0); hm=np.clip(hero*(yy<1840),0,1)[...,None]; base=base*(1-hm)+soft*hm
c=base.copy(); nohero=(1-hero)[...,None]
# ---------- the room answers: their light falls on the wall behind, not over it
pm=np.zeros((H,W),np.float32); cv2.fillConvexPoly(pm,np.int32(Q),1.)
Lp=G(pm,70)*.75+G(pm,190)*.9; Lr=np.exp(-(((xx-rx)**2+(yy-ry)**2)/(2*230**2)))*.8
fx,fy=J['tip'][:2]; Lf=np.exp(-(((xx-fx)**2)/(2*120**2)+((yy-fy+70)**2)/(2*110**2)))
L=(Lp*1.15+Lr*.75+Lf*1.2)
wall=c*(1+L[...,None]*bgr(.7,1.55,1.6))+L[...,None]*bgr(.001,.010,.021)
# a soft darkening right behind them lifts them off the wall
occ=1-.42*np.clip(G(np.clip(A+pm*.5,0,1),46),0,1)[...,None]
c=c*(1-nohero)+np.clip(wall*occ,0,1)*nohero
# ---------- projector light from the robot to the card
ap=np.array([rx+60,ry+18],np.float32); TL,BL=Q[3],Q[0]
def fan(a,b,soft):
    m=np.zeros((H,W),np.float32); cv2.fillPoly(m,[np.int32(np.array([ap,a,b])*8)],1.,cv2.LINE_AA,3); return G(m,soft)
uvp=lambda u,v:(Q[3]*(1-u)+Q[2]*u)*(1-v)+(Q[0]*(1-u)+Q[1]*u)*v
TF,BF=uvp(.011,.075),uvp(.011,.925)
F1=fan(TF,BF,3); dist=np.hypot(xx-ap[0],yy-ap[1]); ang=np.arctan2(yy-ap[1],xx-ap[0])
rs=np.random.RandomState(7); tb=cv2.GaussianBlur(rs.rand(1,720).astype(np.float32),(0,0),3.2)[0]; tb=(tb-tb.min())/np.ptp(tb)
st=np.interp(ang,np.linspace(-np.pi/2,np.pi/2,720),tb)
fall=np.clip(1.15-dist/470,.25,1)
c=scr(c,(F1*(.10+.34*st**1.6)*fall)[...,None]*CY*1.1)
edge=np.zeros((H,W),np.float32)
for p in(TF,BF): cv2.line(edge,tuple(np.int32(ap*8)),tuple(np.int32(p*8)),1.,3,cv2.LINE_AA,3)
c=scr(c,(G(edge,1.2)*.55+G(edge,7)*1.2)[...,None]*CY)
# ---------- the card: dark glass, lit rim, floating type
c=c*(1-PL[...,3:]*.96)+PL[...,:3]*.96
sweep=np.exp(-((pu*.8+pv*.6-.50)/.085)**2)*.10+np.exp(-((pu*.8+pv*.6-.66)/.03)**2)*.07
c=scr(c,(sweep*PL[...,3])[...,None]*ICE)
shp=np.clip(PL[...,3]/.86,0,1); c=scr(c,(shp*np.exp(-np.maximum(pu,0)/.09)*.15)[...,None]*CY)                       # brighter where the beam lands
c=scr(c,FB[...,:3]*.16); c=scr(c,G(FB[...,:3],5)*.25)
lit=.82+.18*np.cos((pu-pv)*5.2)
c=scr(c,FR[...,:3]*lit[...,None]*1.1)
c=c*(1-CG[...,3:]*.10)+CG[...,:3]*bgr(.1,.5,.75)*.10                  # faint ghost on the glass under the type
c=c*(1-CO[...,3:])+CO[...,:3]
fb=FR[...,:3]; c=scr(c,(G(fb,4)*.62+G(fb,13)*.75+G(fb,40)*1.05)*bgr(.22,.92,1.2)*(1-.62*ss(G(shp,10),.55,1.))[...,None])
ct=CO[...,:3]; c=scr(c,G(ct,3.5)*.12*ICE+G(ct,12)*.12*bgr(.25,.8,1.))
# ---------- attention: a soft pulse of light round the robot, and its glow
out_=np.clip(1-A,0,1)
halo=np.clip(G(A,16)*.9+G(A,44)*.75,0,1)*out_
c=scr(c,(halo*.26)[...,None]*CY)
rr=np.hypot((xx-rx),(yy-ry)*1.04); left=.35+.65*ss(-(xx-rx),-210,130)
for R_,w_,k_ in((268,30,.085),(268,9,.05)): c=scr(c,(np.exp(-((rr-R_)/w_)**2)*k_*left*(1-shp)*(1-hero))[...,None]*bgr(.02,.75,1.))
# ---------- robot over all that
c=c*(1-A[...,None])+RGB*(1-c*(1-A[...,None]))
bl=G(EM,5)*.16+G(EM,17)*.15+G(EM,52)*.15
c=scr(c,bl*(1-.45*A[...,None]))
# ---------- your character catches the light too
hx,hy,hr=863.,1610.,231.
nx,ny=(xx-hx)/hr,(yy-hy)/hr; nd=np.sqrt(np.clip(nx*nx+ny*ny,0,1)); l=np.array([rx+90-hx,ry+40-hy]); l/=np.hypot(*l)
k=np.clip(nx*l[0]+ny*l[1],0,1)**2.2*ss(nd,.35,1.)*hero*(yy<1835)
c=c*(1-k[...,None]*bgr(.62,.16,.0)); c=scr(c,(k*.30)[...,None]*CY)
# ---------- a trace of it on the polished floor, right of the platform
fl=np.exp(-((xx-1560)/95)**2)*ss(yy,2060,2300)*(1-ss(yy,2560,2880)); tex=base.max(2); tex=np.clip(tex/(G(tex,30)+.01),.5,1.7)
c=scr(c,(fl*.085*tex)[...,None]*CY)
# ---------- drifting motes of light off the card
rs=np.random.RandomState(21); mote=np.zeros((H,W),np.float32)
for i in range(20):
    t=rs.rand(); s=rs.choice([0,1,2]); p=[Q[3]+(Q[2]-Q[3])*t+[0,-rs.gamma(1.6,17)],Q[0]+(Q[1]-Q[0])*t+[0,rs.gamma(1.6,17)],Q[2]+(Q[1]-Q[2])*t+[rs.gamma(1.3,6),0]][s]
    z=rs.uniform(1.2,2.9); cv2.rectangle(mote,tuple(np.int32((p-z)*8)),tuple(np.int32((p+z)*8)),float(rs.uniform(.25,.9)),-1,cv2.LINE_AA,3)
c=scr(c,(G(mote,.9)*.8+G(mote,4)*1.2)[...,None]*ICE*(1-A[...,None])*nohero)
g=np.random.RandomState(3).randn(H,W).astype(np.float32); g=cv2.GaussianBlur(g,(0,0),.8); tch=np.clip(A+pm,0,1)
o=srgb(np.clip(c,0,1))+(g*.006*tch)[...,None]
cv2.imwrite(S+out,(np.clip(o,0,1)*255+.5).astype(np.uint8))
