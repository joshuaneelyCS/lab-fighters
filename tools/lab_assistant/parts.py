# The Lab Assistant, 2: which part of the robot is which (screen, eyes, lens, amber, teal, antenna...), read from its painted
# texture and shape, so scene.py can give each a real material. python3 tools/lab_assistant/parts.py (numpy, opencv)
import os
import numpy as np, cv2
S=os.environ.get('LAB_ASSISTANT_WORK') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','source_assets','lab_assistant','work','')
d=np.load(S+'mesh.npz'); co,no,c,tri=d['co'],d['no'],d['col'],d['tri']
h=cv2.cvtColor(c[None].astype(np.float32),cv2.COLOR_RGB2HSV)[0]; H,Sa,V=h[:,0],h[:,1],h[:,2]
x,y,z=co.T; ax=np.abs(x); n=len(co)
cy=(H>165)&(H<205)
inv=(y<-.3)&(ax<.53)&(z<.09)&(z>-.665)
# visor outline as a superellipse round the dark glass
dk=inv&(V<.13)&(no[:,1]<-.5)
cx,cz=0.,(z[dk].max()+z[dk].min())/2; rx,rz=np.percentile(ax[dk],99.7),(np.percentile(z[dk],99.8)-np.percentile(z[dk],.2))/2
print('visor',cz,rx,rz,dk.sum())
se=lambda a,b,p=2.7:(np.abs((x-cx)/a)**p+np.abs((z-cz)/b)**p)
visor=inv&(se(rx*1.02,rz*1.03)<1)&((V<.35)|cy)
eye=visor&cy&(Sa>.6)&(V>.62)&(ax<.40)&(z<-.1)&(z>-.56)
P=lambda X,Z:np.stack([X**i*Z**j for i in range(7) for j in range(5) if i+j<=6 and i%2==0],1)
s=dk&(se(rx*.93,rz*.93)<1)&~eye&(V<.06)
w=np.ones(s.sum()); A=P(x[s],z[s]-cz); 
for _ in range(6):
    k,*_=np.linalg.lstsq(A*w[:,None],y[s]*w,rcond=None); r=y[s]-A@k; w=1/(1+(r/.004)**2)
print('fit resid pct',np.percentile(np.abs(r),[50,90,99])); e=y[eye]-P(x[eye],z[eye]-cz)@k; print('eye height',np.percentile(e,[1,10,50,90]), eye.sum())
np.savez(S+'visor.npz',k=k,cz=cz,rx=rx,rz=rz)
lens=(ax>.80)&cy&(Sa>.5)&(((y-0)**2+(z+.28)**2)<.185**2)
print('lens',lens.sum(), [ (np.mean(co[lens&(x*q>0)],0),np.percentile(np.hypot(y[lens&(x*q>0)]+.0,z[lens&(x*q>0)]+.28),98)) for q in (1,-1)])
amber=(H>22)&(H<52)&(Sa>.5)&(V>.4)
fin=(ax>.60)&(z>.12); rod=(ax<.05)&(z>.585); ring=(z<-.846)
teal=(~fin)&(~ring)&(~rod)&(~visor)&cy&(Sa>.55)&(V<.8)&(z>.1)&(ax<.75)
dark=(~visor)&(V<.33)&(Sa<.6)&~teal
bleed=(~visor)&(~lens)&(~amber)&(~teal)&(~dark)&(~ring)&(~rod)&(((H>165)&(H<222)&(Sa>.22))|((H>275)&(H<345)&(Sa>.12))|fin)&(ax<.9)
def sm(m,it):
    f=m.astype(np.float32); cnt=np.bincount(tri.ravel(),minlength=n).astype(np.float32)
    for _ in range(it):
        t=f[tri].mean(1); f=np.bincount(tri.ravel(),weights=np.repeat(t,3),minlength=n)/np.maximum(cnt,1)
    return f.astype(np.float32)
winpatch=sm((dark|teal)&(ax>.36)&(ax<.64)&(z>.10)&(z<.52)&(y<-.12)&~fin,4)>.72
teal=teal|winpatch; dark=dark&~winpatch
A={'visor':sm(visor,1),'eye':sm(eye,1),'lens':sm(lens,2),'amber':sm(amber,1),'teal':sm(teal,1),'dark':sm(dark,1),'bleed':sm(bleed,5),'rod':sm(rod,1),'ring':sm(ring,1),'ball':sm((ax<.12)&(z>.845),1)}
for q,v in A.items(): print(q,int((v>.5).sum()))
# cavity/edge: curvature from normals, at a size you can see in the picture
nb=np.zeros((n,3)); co2=np.zeros((n,3)); cnt=np.bincount(tri.ravel(),minlength=n)
p=co.copy().astype(np.float64)
for _ in range(14):
    t=p[tri].mean(1)
    for kx in range(3): co2[:,kx]=np.bincount(tri.ravel(),weights=np.repeat(t[:,kx],3),minlength=n)/cnt
    p=co2.copy()
cur=((co-p)*no).sum(1); print('curv',np.percentile(cur,[1,5,50,95,99])); A['curv']=sm(np.clip(cur/.0018*.5+.5,0,1),1)
np.savez(S+'attr.npz',**A)
def splat(val,name,sel,a,b,sc=420):
    I=np.zeros((900,900,3),np.float32); X=((co[sel][:,a]+1.05)*sc).astype(int); Y=((1.05-co[sel][:,b])*sc).astype(int); I[Y,X]=val[sel]; return (cv2.dilate(I,np.ones((2,2)))*255).astype(np.uint8)
pal={'visor':(.15,.15,.15),'eye':(0,1,1),'lens':(0,.6,1),'amber':(1,.6,0),'teal':(0,.5,.5),'dark':(.3,.2,.4),'bleed':(1,0,1),'rod':(.6,.6,.6),'ring':(.2,.2,1),'ball':(1,1,0)}
L=np.full((n,3),.85,np.float32)
for q in ('dark','bleed','amber','teal','rod','ring','ball','visor','eye','lens'): L[A[q]>.5]=pal[q]
L*= (.4+.6*A['curv'])[:,None]*1.2; L=np.clip(L,0,1)
cv2.imwrite(S+'parts.png',np.hstack([splat(L,'',no[:,1]<.0,0,2),splat(L,'',no[:,0]>0,1,2),splat(L,'',no[:,0]<0,1,2)])[...,::-1])
