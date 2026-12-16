# The live hand's file, js/pass-model.js: its mesh and its pictures (python with numpy, scipy, Pillow):  pack.py <work> <out.js>
import numpy as np,io,base64,json,zlib,sys
from PIL import Image
import os; O=os.path.join(sys.argv[1],''); out=sys.argv[2]
d=np.load(O+'hand.npz'); V,N,F,ao=d['v'],d['n'],d['f'],d['ao']
X=V[:,0]+.185; Y=V[:,1]; Z=V[:,2]+.045                       # as the owner's model has it
ss=lambda a,b,x:(lambda k:k*k*(3-2*k))(np.clip((x-a)/(b-a),0,1))
part=np.zeros(len(V),int); w=np.zeros(len(V))
fing=Z>.22
for i,(a,b) in enumerate(((-.30,-.06),(-.06,.185),(.185,.43),(.43,.70))):
    m=fing&(X>=a)&(X<b); part[m]=i+1; w[m]=ss(.045,-.05,Y[m])
m=(Z<0)&(X>.10); part[m]=5; w[m]=ss(.14,.40,X[m])
m=(X<-.42)&(Z<.3); part[m]=6; w[m]=ss(-.42,-.70,X[m])*ss(-.38,-.20,Z[m])
# its creases are finer than a pixel of the phone: their slopes are evened out a little, or they would sparkle
import scipy.sparse as sps
E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]); E=np.concatenate([E,E[:,::-1]]); G=sps.csr_matrix((np.ones(len(E)),(E[:,0],E[:,1])),shape=(len(V),)*2); G.data[:]=1; G=sps.diags(1/np.maximum(G.sum(1).A1 if hasattr(G.sum(1),'A1') else np.asarray(G.sum(1)).ravel(),1))@G
for _ in range(2): N=N+1.0*(G@N); N/=np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
# vertices in the order the triangles use them, so it packs small
order=[];seen=-np.ones(len(V),int)
for t in F:
    for i in t:
        if seen[i]<0: seen[i]=len(order); order.append(i)
order=np.array(order); F=seen[F]; V,N,ao,part,w=V[order],N[order],ao[order],part[order],w[order]; n=len(V); assert n<65536
Q=20000; p=np.round(V*Q).astype('<i2'); nn=np.round(N*127).astype('i1'); k=np.stack([np.round(ao*255),part*40,np.round(w*255)],1).astype('u1')
buf=p.T.tobytes()+nn.T.tobytes()+k.T.tobytes()+np.diff(F.ravel(),prepend=0).astype('<i2').tobytes()
mesh=base64.b64encode(zlib.compress(buf,9)).decode()
B=np.load(O+'plaque.npy'); H,W=1100,2000
def crop(a,mode='RGB'): return Image.fromarray(a).crop((411,144,1959,866)).resize((1024,478),Image.LANCZOS)
paint=Image.new('RGB',(1024,512)); paint.paste(crop((B[...,:3].clip(0,1)*255).astype(np.uint8)),(0,0))
side=Image.open(O+'side.png').convert('RGB').crop((903,150,1133,858)).transpose(Image.Transpose.ROTATE_90)   # across: up the wall (its foot first); down: front to back
side=side.resize((1024,32),Image.LANCZOS)
paint.paste(side,(0,480)); paint.paste(side.crop((0,0,1024,2)),(0,478))
v=B[...,3:6]; v=v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-6)
a1=np.asarray(Image.open(O+'shade1.png').convert('RGBA')).astype(float); a0=np.asarray(Image.open(O+'shade0.png').convert('RGBA')).astype(float)
from scipy.ndimage import binary_erosion,distance_transform_edt as edt
sh=np.where(a0[...,3]>250,a1[...,0]/np.maximum(a0[...,0],1),1); ok=binary_erosion(a0[...,3]>250,iterations=6); i=edt(~ok,return_distances=False,return_indices=True); sh=sh[i[0],i[1]].clip(0,1)
sh=np.asarray(Image.fromarray((sh*255).astype(np.uint8)).resize((1024,478),Image.LANCZOS))
nt=np.zeros((512,1024,3),np.uint8); nt[...,:2]=128; nt[...,2]=255
nt[:478,:,0]=np.asarray(crop(((v[...,0]*.5+.5).clip(0,1)*255).astype(np.uint8))); nt[:478,:,1]=np.asarray(crop(((v[...,2]*.5+.5).clip(0,1)*255).astype(np.uint8))); nt[:478,:,2]=sh
balls=Image.new('RGB',(512,256))
for i,nme in enumerate(('ball_rubber','ball_metal')):
    a=np.asarray(Image.open(O+nme+'.png').convert('RGBA')); yy,xx=np.mgrid[0:256,0:256]; r=np.hypot(xx-127.5,yy-127.5); j=edt(r>124.5,return_distances=False,return_indices=True); balls.paste(Image.fromarray(a[j[0],j[1]][...,:3]),(i*256,0))
from engrave import cut
IMPACT='/System/Library/Fonts/Supplemental/Impact.ttf'
words=Image.fromarray(np.concatenate([cut('BAD PASS',IMPACT,0,wide=.90,bev=8,squash=1.06,track=.045),cut('COMING SOON',IMPACT,0,wide=.94,bev=7,squash=1.06,track=.04)],0))
def uri(im,fmt,**k):
    b=io.BytesIO(); im.save(b,fmt,**k); print(fmt,im.size,len(b.getvalue())//1024,'KB'); return f'data:image/{fmt.lower()};base64,'+base64.b64encode(b.getvalue()).decode()
T=dict(paint=uri(paint,'WEBP',quality=90,method=6),form=uri(Image.fromarray(nt),'JPEG',quality=84,subsampling=0),balls=uri(balls,'WEBP',quality=94,method=6),words=uri(words,'JPEG',quality=88,subsampling=0))
open(out,'w').write("// The Bad Pass in its rubber hand (js/ui/pass.js): the owner's Meshy model, its fingers, loop and thumb lifted off and its plaque\n// rebuilt with the base centred. Made by tools/bad_pass; fetched when Home is first shown. mesh: deflate, base64, read in unpack().\nwindow.PASSMODEL = "+json.dumps(dict(v=1,verts=n,idx=int(F.size),q=Q,path=[[round(c,4) for c in q] for q in json.load(open(O+'path.json'))]))[:-1]+",\n\"mesh\": '"+mesh+"',\n"+',\n'.join(f"\"{k}\": '{v}'" for k,v in T.items())+"};\n")
print('verts',n,'tris',len(F),'mesh KB',len(mesh)//1024,'file KB',os.path.getsize(out)//1024)
