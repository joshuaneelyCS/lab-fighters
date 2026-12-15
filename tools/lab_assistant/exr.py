# Blender's EXR pictures as numpy arrays (pip install OpenEXR).
import OpenEXR, numpy as np
def load(p):
    with OpenEXR.File(p) as f:
        ch=f.channels(); k=list(ch); 
        if len(k)==1: a=ch[k[0]].pixels
        else: a=np.stack([ch[c].pixels for c in ('R','G','B','A') if c in ch],-1)
    a=a.astype(np.float32); a=np.nan_to_num(a,posinf=60,neginf=0); return a
