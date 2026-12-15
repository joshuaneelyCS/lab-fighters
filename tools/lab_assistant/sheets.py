# The Lab Assistant, 4: scene.py's pictures as media/assistant/robot.webp and flame.webp. python3 tools/lab_assistant/sheets.py
# (numpy, opencv, pillow, OpenEXR). It prints the flame's box and sizes: FLAME in js/ui/assistant.js.
import os
import sys,json,os,numpy as np,cv2; from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import exr
S=os.environ.get('LAB_ASSISTANT_WORK') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','source_assets','lab_assistant','work',''); OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','media','assistant','')
srgb=lambda x:np.where(x<=.0031308,12.92*x,1.055*np.maximum(x,0)**(1/2.4)-.055)
aces=lambda x:np.clip(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0,1)
def sheet(name,ims,cols,q):
    h,w=ims[0].shape[:2]; rows=-(-len(ims)//cols); o=np.zeros((h*rows,w*cols,4),np.float32)
    for i,a in enumerate(ims): y,x=i//cols*h,i%cols*w; o[y:y+h,x:x+w]=a
    Image.fromarray((np.clip(o,0,1)*255+.5).astype(np.uint8)).save(OUT+name+'.webp',quality=q,method=6,alpha_quality=95); print(name,len(ims),(w,h),o.shape,os.path.getsize(OUT+name+'.webp'))
def down(p,sz):
    p=cv2.resize(p,sz,interpolation=cv2.INTER_AREA); a=p[...,3:]; return np.dstack([srgb(np.clip(np.where(a>1e-3,p[...,:3]/np.maximum(a,1e-3),0),0,1)),a])
R=[]
for f in range(0,26,2):
    r=exr.load(S+f'gr/robot_{f:02d}.exr'); a=np.clip(r[...,3:],0,1); p=np.dstack([np.minimum(aces(np.minimum(r[...,:3],14)*1.22),1),a]); p[...,:3]=np.minimum(p[...,:3],1); p[...,3]=np.maximum(p[...,3],0)
    edge=np.concatenate([a[0],a[-1],a[:,0],a[:,-1]]).max(); print(f,'edge alpha',round(float(edge),3)); R.append(down(p,(326,342)))
sheet('robot',R,5,90)
F=[]
for f in range(14):
    r=exr.load(S+f'gr/flame_{f:02d}.exr')[...,:3]; t=aces(np.maximum(r,0)*1.22); a=t.max(2); F.append(np.dstack([t,a]))
m=np.max([f[...,3] for f in F],0); ys,xs=np.where(m>.012); b=[xs.min()-6,ys.min()-2,xs.max()+7,ys.max()+8]; print('flame px',b)
u=[920+b[0]/1.5,1120+b[1]/1.5,920+b[2]/1.5,1120+b[3]/1.5]; u=[int(u[0]),int(u[1]),int(np.ceil(u[2])),int(np.ceil(u[3]))]; b=[int(round((u[0]-920)*1.5)),int(round((u[1]-1120)*1.5)),int(round((u[2]-920)*1.5)),int(round((u[3]-1120)*1.5))]
sz=(round((u[2]-u[0])*.6),round((u[3]-u[1])*.6)); sheet('flame',[down(f[b[1]:b[3],b[0]:b[2]],sz) for f in F],7,88); print('flame box',u,sz)
