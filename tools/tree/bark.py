# tools/tree/bark.py <out.png>  (~/.lab-fighters/content-venv/bin/python, from the repo's folder; its .webp goes to tools/tree/bark.webp, which tools/arena3d/build.mjs packs)
# Bark for the Tree Wall: woven (image quilting) from pieces of the trunks in the owner's painting, their light and shade evened out, so that it tiles both ways
import numpy as np, sys
from PIL import Image
from scipy.ndimage import gaussian_filter
A = np.asarray(Image.open('source_assets/cards/tree_card.webp').convert('RGB')).astype(np.float32)/255
from scipy.ndimage import map_coordinates
def strip(cx,cy,w,h,deg):   # an upright piece of a trunk that leans by deg
    a=np.deg2rad(deg); v,u=np.mgrid[0:h,0:w].astype(np.float32); u-=w/2; v-=h/2
    x=cx+u*np.cos(a)-v*np.sin(a); y=cy+u*np.sin(a)+v*np.cos(a)
    return np.stack([map_coordinates(A[...,c],[y,x],order=3,mode='nearest') for c in range(3)],2)
src=[]
for q0 in [strip(181,700,60,230,-3),strip(501,722,58,190,20)]:
    L=q0.mean(2,keepdims=True); m=gaussian_filter(L,(16,12,0)); q=q0/np.maximum(m,.05)
    g=np.clip((q[...,1:2]-q[...,0:1]*0.86)*4,0,1); q=q*(1-g)+L/np.maximum(m,.05)*np.array([1.2,.95,.62])*g   # its moss taken off (the tree puts its own where it belongs)
    q=q*(np.array([0.50,0.365,0.24])/q.reshape(-1,3).mean(0)); src.append(q)
B,O=42,14; N=256; rng=np.random.default_rng(5)
W=N; out=np.zeros((N+B,N+B,3),np.float32); st=B-O; n=int(np.ceil(N/st)); 
# step so that the last tile meets the first: positions on a torus
pos=[int(round(i*N/n)) for i in range(n)]
T=np.zeros((N,N,3),np.float32); F=np.zeros((N,N),bool)
def idx(y,x): return np.ix_(np.arange(y,y+B)%N,np.arange(x,x+B)%N)
C=[(k,y,x) for k,s in enumerate(src) for y in range(0,s.shape[0]-B,2) for x in range(0,s.shape[1]-B,2) if s.shape[0]>B and s.shape[1]>B]
print(len(C),'pieces'); CC=np.array(C); used=[]
P=np.stack([src[k][y:y+B,x:x+B] for k,y,x in C])
def seam(e):  # least-cost cut down the rows of an error patch: mask of what lies right of it
    c=e.copy()
    for i in range(1,len(c)):
        a=np.pad(c[i-1],1,constant_values=1e9); c[i]+=np.minimum(np.minimum(a[:-2],a[1:-1]),a[2:])
    j=int(c[-1].argmin()); cut=[j]
    for i in range(len(c)-2,-1,-1):
        lo=max(0,j-1); j=lo+int(c[i,lo:j+2].argmin()); cut.append(j)
    return cut[::-1]
for yy in pos:
    for xx in pos:
        I=idx(yy,xx); cur=T[I]; has=F[I]
        e=(((P-cur)**2).sum(3)*has).sum((1,2))/max(1,has.sum()); 
        [e.__iadd__(0.02*np.exp(-(((CC[:,1]-u[1])/16.0)**2+((CC[:,2]-u[2])/10.0)**2))*(CC[:,0]==u[0])) for u in used[-14:]]; m=e.min(); ch=rng.choice(np.flatnonzero(e<=m*1.15+1e-6)); new=P[ch]; used.append(C[ch])
        d=((new-cur)**2).sum(2); mask=np.ones((B,B),bool)
        if has[:, :O].all() and xx!=0 or has[B//2,0]:
            cut=seam(d[:,:O]); 
            for i,c in enumerate(cut): mask[i,:c]=False
        if has[0,B//2]:
            cut=seam(d[:O].T)
            for i,c in enumerate(cut): mask[:c,i]=False
        if has[B//2,B-1]:
            cut=seam(d[:,B-O:][:, ::-1])
            for i,c in enumerate(cut): mask[i,B-c:]=False
        if has[B-1,B//2]:
            cut=seam(d[B-O:][::-1].T)
            for i,c in enumerate(cut): mask[B-c:,i]=False
        mask|=~has
        cur=np.where(mask[...,None],new,cur); T[I]=cur; F[I]=True
L=T.mean(2,keepdims=True); m=np.stack([gaussian_filter(L[...,0],22,mode='wrap')],2); T=T/m*m.mean()
T=np.clip(T,0,1); im=Image.fromarray((T*255).astype(np.uint8)); im.save(sys.argv[1]); im.save(sys.argv[1].replace('.png','.webp'),quality=82,method=6)
Image.fromarray(np.tile((T*255).astype(np.uint8),(2,2,1))).save(sys.argv[1].replace('.png','_2.png'))
