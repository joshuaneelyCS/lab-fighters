# words cut into metal: from a word's shape, which way each spot of the cut faces (R: across, G: up) and how light it lies (B, 128: as it was)
import numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy.ndimage import gaussian_filter,distance_transform_edt as edt,shift
def cut(text,font,idx,W=1024,H=256,wide=.94,tall=.80,track=0.03,squash=1.0,bev=9,var=None):
    S=3; f=ImageFont.truetype(font,600,index=idx)
    if var: f.set_variation_by_axes(var)
    x=0; im=Image.new('L',(9000,1200),0); d=ImageDraw.Draw(im)
    for c in text: d.text((200+x,200),c,font=f,fill=255); x+=f.getlength(c)+track*600
    im=im.crop(im.getbbox()); k=min(W*S*wide/(im.width*squash),H*S*tall/im.height); im=im.resize((round(im.width*k*squash),round(im.height*k)),Image.LANCZOS)
    M=Image.new('L',(W*S,H*S),0); M.paste(im,((W*S-im.width)//2,(H*S-im.height)//2)); m=np.asarray(M)/255.
    b=bev*S; dist=edt(m>.5); h=-np.clip(dist/b,0,1)                      # sloping walls down to a flat floor
    h=gaussian_filter(h,1.3*S); gy,gx=np.gradient(h); nx,nz=-gx*b*.95,gy*b*.95   # (rows run down: up is minus)
    wall=np.hypot(nx,nz); l=np.sqrt(1+wall**2); nx/=l; nz/=l
    ms=gaussian_filter(m,.7*S); fl=np.clip(dist/b,0,1)*ms
    # the shadow the upper left rim throws down into the cut, and the dark in its corners
    sh=gaussian_filter(1-m,4.5*S); sh=shift(sh,(5*S,3.5*S),order=1,mode='nearest')
    light=1-ms*(.30+.50*np.clip(sh*1.5,0,1))
    lam=(-.5*nx+.72*nz)                                                       # walls that face the light (upper left) shine, the others fall dark
    light=light*(1+np.where(lam>0,1.15,.95)*lam*ms)
    rim=np.clip(gaussian_filter(shift(m,(1.6*S,1.0*S),order=1),.6*S)-ms,0,1); light+=.55*rim              # the lit lip along its lower edges
    dark=np.clip(gaussian_filter(shift(m,(-1.4*S,-.9*S),order=1),.6*S)-ms,0,1); light-=.35*dark
    out=np.stack([nx*ms*.5+.5,nz*ms*.5+.5,np.clip(light*.5,0,1)],-1)
    return np.asarray(Image.fromarray((out.clip(0,1)*255).astype(np.uint8)).resize((W,H),Image.LANCZOS))
