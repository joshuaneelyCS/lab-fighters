# The plaque's face, put right (python with numpy, scipy, Pillow):  plaque.py <work>
# The model's base (the dark, purple-lit step in its foot) was drawn about 35 px left of the middle its crown stands on, and the thumb
# covers the right of it. Here its left half is moved onto the crown's line and mirrored, its light gathered in the middle, and
# what the fingers hid is filled in. Writes p_paint, p_norm, p_orm (.png) and plaque.npy (all of it: paint, normal, orm).
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates as mc, binary_dilation, gaussian_filter, gaussian_filter1d
import sys,os
O=os.path.join(sys.argv[1],''); C=1185.0
rd=lambda p:np.asarray(Image.open(O+p).convert('RGBA')).astype(np.float32)/255
P=rd('paint.png'); P[...,:3]=np.where(P[...,3:]>.01,P[...,:3],0); N=np.load(O+'normal.npy')[...,:3]*2-1; R=rd('orm.png')
H,W=P.shape[:2]; yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
r,g,b=P[...,0],P[...,1],P[...,2]
hand=(r>.8)&(g>.2)&(g<.52)&(b<.16)&(r-g>.45)
hand&=(yy<275)|(yy>765)|(xx<425); from scipy.ndimage import binary_opening
hand=binary_dilation(binary_opening(hand,iterations=3),iterations=9)
A=np.concatenate([P[...,:3],N,R[...,:3]],-1)
# ---- 1. the top, under the fingers: the other half's picture where that is clear, else the same row carried across
m=hand&(yy<300)
mx=np.clip(2*C-xx,0,W-1).astype(int); src=A[yy.astype(int),mx].copy(); src[...,3]*=-1; mm=m[yy.astype(int),mx]
top=m&(xx>640)&(xx<1740)
ok=top&~mm; A[ok]=src[ok]; left=top&mm
for y in range(120,290):
    u=np.where(left[y])[0]
    if not len(u): continue
    good=np.where(~left[y]&(xx[y]>600)&(xx[y]<1780)&(P[y,:,3]>.9))[0]
    if len(good)<2: continue
    for c in range(A.shape[2]): A[y,u,c]=np.interp(u,good,A[y,good,c])
# ---- 2. the base: its left half moved onto the crown's middle line, and its right half made its mirror image
def field(t,lo):                       # how far out from the middle (t) -> how far out it was drawn on the left
    return np.interp(t,[0,116,143,296,443,595,900],[0,143,170,332,482,595,900]) if lo else np.interp(t,[0,116,143,296,405,900],[0,143,170,332,405,900])
t=np.abs(xx-C); right=xx>C; lo=yy>=736
sL=np.where(lo,field(t,True),field(t,False))
k=np.clip((yy-640)/50,0,1); k=k*k*(3-2*k)
Xl=C-(t+(sL-t)*k)
# the face to the right of the new notch keeps its own paint, drawn in a little
face=np.interp(t,[0,296,330,470,900],[0,258,290,470,900]); Xr=C+(t+(face-t)*k)
line=np.interp(t,[0,296,332,375,400,900],[693,693,726,726,745,745])          # above the bright line along the face's foot, then (by the pink) below it
mir=right&(yy>line)&(yy>690)&(t<600)
X=np.where(right,np.where(mir,Xl,Xr),Xl)
w=np.clip((t-560)/40,0,1)*right*mir                                # back to its own picture by the corner
def samp(X): return np.stack([mc(A[...,c],[yy,X],order=1,mode='nearest') for c in range(A.shape[2])],-1)
B=samp(X); B[...,3]*=np.where(mir,-1,1); own=samp(np.where(right,xx,X)); B=B*(1-w[...,None])+own*w[...,None]
B=np.where((yy>640)[...,None]&(t<600)[...,None],B,A)
# ---- 3. its purple light, gathered in the middle
col=lambda x0,x1:np.median(A[:,x0:x1,:3],1)
dark,lit,flare=col(1150,1185),col(985,1010),col(905,932)
gw=np.exp(-(t/215)**2)[...,None]; gn=np.exp(-(t/34)**2)[...,None]; gm=np.exp(-(t/95)**2)[...,None]
mid=A[:,842:866,:3].mean(1)
base=np.minimum(dark,lit); G=base[:,None]+(np.maximum(mid-base,0))[:,None]*(.75*gw+.45*gm)+np.maximum(flare-mid,0)[:,None]*gn*1.1
G*= (1+ (A[...,:3].mean(-1,keepdims=True)*0))
inn=np.clip((np.interp(yy,[768,858],[330,405])-t)/30,0,1)*np.clip((yy-772)/6,0,1)
inn=(inn*(yy<862))[...,None]; B[...,:3]=B[...,:3]*(1-inn)+np.clip(G,0,1)*inn
# ---- 4. no rubber left round the edge (the loop's and the thumb's): the outline, and everything past it filled outward
out=np.array([(555,152),(1815,152),(1951,283),(1951,715),(1815,858),(555,858),(419,715),(419,283)],float)
from PIL import ImageDraw
im=Image.new('L',(W,H),0); ImageDraw.Draw(im).polygon([tuple(p) for p in out],fill=255); ins=np.asarray(im)>0
r,g,b=B[...,0],B[...,1],B[...,2]; bad=binary_dilation((r>.8)&(g>.2)&(g<.5)&(b<.14)&(r-g>.45)&((yy>742)|(xx<428)|(yy<160)),iterations=5)|~ins|(P[...,3]<.5)&(yy<840)
from scipy.ndimage import distance_transform_edt as edt
i=edt(bad,return_distances=False,return_indices=True); B=B[i[0],i[1]]
np.save(O+'plaque.npy',B.astype(np.float32))
Image.fromarray((np.clip(B[...,:3],0,1)*255).astype(np.uint8)).save(O+'p_paint.png')
v=B[...,3:6]; v=v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-6); Image.fromarray(((v*.5+.5).clip(0,1)*255).astype(np.uint8)).save(O+'p_norm.png')
Image.fromarray((np.clip(B[...,6:9],0,1)*255).astype(np.uint8)).save(O+'p_orm.png')
