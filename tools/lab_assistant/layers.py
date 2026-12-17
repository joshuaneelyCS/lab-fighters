# The Lab Assistant, 5: the hologram (panel.html, without its words: the game sets those) and the light it throws on the room, as
# media/assistant/holo.webp and light.webp. First render panel.html#plate, #frame, #content and #icons at 8x to work/panel_*.png:
#   chrome-headless-shell --headless --default-background-color=00000000 --force-device-scale-factor=8 --window-size=268,316 --screenshot=<png> "file://.../panel.html#icons"
# then python3 tools/lab_assistant/layers.py. It takes its light and its perspective from mockup.py, and prints the boxes for assistant.js.
import os
# the mockup's light and hologram, as pictures the game can lay over any room: straight alpha, sRGB
import sys, json, re, numpy as np, cv2, os
S=os.environ.get('LAB_ASSISTANT_WORK') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','source_assets','lab_assistant','work',''); OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','media','assistant',''); os.makedirs(OUT,exist_ok=True)
src=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mockup.py')).read()
head=src[:src.index("# ---------- the room answers")]
head=head.replace("sys.argv[1]","'f'").replace("sys.argv[2]","'x'").replace("'content')","'content','icons')").replace("warp('content',QU)","warp('icons',QU)").replace("CG=warp('content',Q)","CG=warp('icons',Q)")
head=head.replace("W,H=1760,3824","W,H=2000,3824").replace("base=lin(rd('h_full.png')[...,:3]); hero=rd('hero.png')","wide=lambda a:np.pad(a,((0,0),(0,240))+((0,0),)*(a.ndim-2),mode='edge'); base=lin(wide(rd('h_full.png')[...,:3])); hero=wide(rd('hero.png'))")
exec(head)
room=src[src.index("pm=np.zeros("):src.index("# ---------- projector light")]
holo=src[src.index("ap=np.array("):src.index("# ---------- attention")]
motes=src[src.index("rs=np.random.RandomState(21)"):src.index("g=np.random")].replace("*(1-A[...,None])*nohero","")
def run(code,bg):
    g=dict(globals()); g['c']=np.ones((H,W,3),np.float32)*lin(np.float32(bg)); exec(code,g); return srgb(np.clip(g['c'],0,1))
pre="pm=np.zeros((H,W),np.float32); cv2.fillConvexPoly(pm,np.int32(Q),1.)\n"
b1=np.float32([.42,.30,.12])                               # what the wall there looks like (b,g,r)
k0=run(pre+holo+motes,np.float32([0,0,0])); k1=run(pre+holo+motes,b1)
al=1-np.clip((k1-k0)/b1,0,1); w=np.float32([.5,.35,.15]); a=np.clip((al*w).sum(2),0,1); a=np.maximum(a,k0.max(2)*.995)
col=np.where(a[...,None]>1e-3,k0/np.maximum(a[...,None],1e-3),0)
ys,xs=np.where(a>.02); box=[int(xs.min())//8*8,int(ys.min())//8*8,min(2000,(int(xs.max())//8+1)*8),(int(ys.max())//8+1)*8]; print('holo box',box)
def save(name,rgb,al,box,sc,q):
    x0,y0,x1,y1=box; p=np.dstack([rgb*al[...,None],al])[y0:y1,x0:x1]; sz=(round((x1-x0)*sc),round((y1-y0)*sc)); p=cv2.resize(p,sz,interpolation=cv2.INTER_AREA); aa=p[...,3:]
    o=np.dstack([np.where(aa>1e-3,p[...,:3]/np.maximum(aa,1e-3),0),aa]); im=(np.clip(o,0,1)*255+.5).astype(np.uint8)
    from PIL import Image; Image.fromarray(im[...,[2,1,0,3]]).save(OUT+name+'.webp',quality=q,method=6,alpha_quality=90); print(name,sz,os.path.getsize(OUT+name+'.webp'))
e=np.clip(np.minimum.reduce([(xx-box[0])/14,(yy-box[1])/14,(box[3]-yy)/14,(box[2]-xx)/14]),0,1); a=a*e
save('holo',col,a,box,.75,88)
# the light they throw on the room: soft, so tiny
g=dict(globals()); g['c']=base.copy(); exec(room,g); lit=srgb(g['c']); b0=srgb(base); C=np.float32([1.,.80,.20])
d=np.clip((lit-b0)/np.maximum(C-b0,.15),0,1); d=(d*w).sum(2); halo=np.clip(G(A,16)*.9+G(A,44)*.75,0,1)*.17
m=np.clip(G(np.where(hero>.2,0,d),16)*1.05+halo,0,.8); ys,xs=np.where(m>.012); lb=[int(xs.min())//16*16,int(ys.min())//16*16,min(2000,(int(xs.max())//16+1)*16),(int(ys.max())//16+1)*16]; print('light box',lb)
e=np.minimum.reduce([(xx-lb[0])/90,(yy-lb[1])/90,(lb[3]-yy)/90,(lb[2]-xx)/90]); m=m*np.clip(e,0,1)
save('light',np.ones((H,W,3),np.float32)*C,m,lb,.12,80)
# where the type goes: the quad of the floating layer, and the fold's hinge
json.dump({'holo':box,'light':lb,'quad':QU.tolist(),'glass':Q.tolist(),'hinge':[float((Q[0][0]+Q[3][0])/2),float(ry)]},open(S+'layers.json','w'))
from PIL import Image
bg=Image.open(S+'h_full.png').convert('RGBA'); 
for n,b in(('light',lb),('holo',box)):
    i=Image.open(OUT+n+'.webp').convert('RGBA').resize((b[2]-b[0],b[3]-b[1]),3); t=Image.new('RGBA',bg.size); t.paste(i,(b[0],b[1])); bg=Image.alpha_composite(bg,t)
bg.crop((700,500,1760,1500)).convert('RGB').save(S+'v_crop.png')
