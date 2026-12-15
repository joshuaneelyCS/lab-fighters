# The Lab Assistant, 1: the owner's Meshy robot ("Neon Joybot", source_assets/lab_assistant/joybot.blend) as plain arrays, for parts.py.
#   Blender -b --factory-startup source_assets/lab_assistant/joybot.blend -P tools/lab_assistant/dump.py
import os
import bpy, numpy as np
S=os.environ.get('LAB_ASSISTANT_WORK') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','source_assets','lab_assistant','work','')
o=bpy.data.objects['Mesh_0']; me=o.data
n=len(me.vertices); co=np.empty(n*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
no=np.empty(n*3,np.float32); me.vertices.foreach_get('normal',no); no=no.reshape(-1,3)
L=len(me.loops); lv=np.empty(L,np.int32); me.loops.foreach_get('vertex_index',lv)
uv=np.empty(L*2,np.float32); me.uv_layers.active.data.foreach_get('uv',uv); uv=uv.reshape(-1,2)
im=bpy.data.images['Image_0']; w,h=im.size; px=np.empty(w*h*4,np.float32); im.pixels.foreach_get(px); px=px.reshape(h,w,4)[...,:3]
x=np.clip((uv[:,0]%1)*w,0,w-1).astype(int); y=np.clip((uv[:,1]%1)*h,0,h-1).astype(int); c=px[y,x]
acc=np.zeros((n,3)); cnt=np.bincount(lv,minlength=n)
for k in range(3): acc[:,k]=np.bincount(lv,weights=c[:,k],minlength=n)
np.savez(S+'mesh.npz',co=co,no=no,col=(acc/np.maximum(cnt,1)[:,None]).astype(np.float32),tri=lv.reshape(-1,3))
print('verts',n,'loops',L)
