# The owner's model ("Golden Grip Badge", one mesh: a rubber hand fused to a gold plaque) taken apart.
#   blender -b --factory-startup golden-grip-badge.blend -P look.py -- <work>
# Writes the plaque's face straight on (paint, normal, orm: 2000 x 1100 px, 1000 px to a unit), its right wall (side), and
# rubber.blend: the orange faces alone (fingers, loop and thumb).
import bpy,bmesh,math,sys,os,numpy as np
W=os.path.join(os.path.abspath(sys.argv[sys.argv.index('--')+1]),'')
sc=bpy.context.scene; ob=[x for x in bpy.data.objects if x.type=='MESH'][0]; me=ob.data; t=me.materials[0].node_tree; bs=t.nodes['Principled BSDF']
paint=bs.inputs['Base Color'].links[0].from_socket; orm=t.nodes['Separate Color'].inputs[0].links[0].from_socket
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera=cam; cam.data.type='ORTHO'; cam.data.ortho_scale=2; cam.data.clip_start=1; cam.data.clip_end=6
sc.render.resolution_x=2000; sc.render.resolution_y=1100; sc.render.engine='CYCLES'; sc.cycles.samples=16; sc.cycles.use_denoising=False; sc.render.film_transparent=True
sc.view_settings.look='None'; sc.render.image_settings.color_mode='RGBA'
em=t.nodes.new('ShaderNodeEmission'); t.links.new(em.outputs[0],t.nodes['Material Output'].inputs[0])
def shoot(name,src,raw=False,side=False):
    cam.location=(3,0,0) if side else (0,-3,0); cam.rotation_euler=(math.pi/2,0,math.pi/2 if side else 0)
    t.links.new(src,em.inputs[0]); sc.view_settings.view_transform='Raw' if raw else 'Standard'; sc.render.filepath=W+name; bpy.ops.render.render(write_still=True)
shoot('paint.png',paint); shoot('side.png',paint,side=True); shoot('orm.png',orm,raw=True)
vm=t.nodes.new('ShaderNodeVectorMath'); vm.operation='MULTIPLY_ADD'; vm.inputs[1].default_value=vm.inputs[2].default_value=(.5,.5,.5); t.links.new(t.nodes['Normal Map'].outputs[0],vm.inputs[0])
sc.cycles.samples=4; sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_depth='32'; shoot('normal.exr',vm.outputs[0])
i=bpy.data.images.load(W+'normal.exr'); i.colorspace_settings.name='Non-Color'; a=np.empty(2000*1100*i.channels,np.float32); i.pixels.foreach_get(a); np.save(W+'normal.npy',a.reshape(1100,2000,-1)[::-1]); os.remove(W+'normal.exr')
# ---- the rubber: the faces painted orange, their edge smoothed over a few neighbours so it runs clean ----
n,m=len(me.vertices),len(me.polygons); F=np.empty(m*3,np.int32); me.loops.foreach_get('vertex_index',F); F=F.reshape(-1,3); uv=np.empty(m*6,np.float32); me.uv_layers[0].data.foreach_get('uv',uv); c=uv.reshape(-1,3,2).mean(1)
im=paint.node.image; w,h=im.size; px=np.empty(w*h*im.channels,np.float32); im.pixels.foreach_get(px); px=px.reshape(h,w,-1)[np.clip((c[:,1]*h).astype(int),0,h-1),np.clip((c[:,0]*w).astype(int),0,w-1)]*255
lab=((px[:,0]>190)&(px[:,2]<90)&(px[:,0]-px[:,1]>95)&(px[:,1]>50)).astype(np.float32); k=np.maximum(np.bincount(F.ravel(),minlength=n),1)
for _ in range(6): lab=(np.bincount(F.ravel(),np.repeat(lab,3),n)/k)[F].mean(1)
bm=bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[f for f,q in zip(bm.faces,lab>.5) if not q],context='FACES')
seen=set()
for v in list(bm.verts):                                    # and no crumbs: only the one big piece
    if v in seen: continue
    st=[v]; seen.add(v); g=[]
    while st:
        x=st.pop(); g.append(x)
        for e in x.link_edges:
            y=e.other_vert(x)
            if y not in seen: seen.add(y); st.append(y)
    if len(g)<3000: bmesh.ops.delete(bm,geom=g,context='VERTS')
r=bpy.data.meshes.new('rubber'); bm.to_mesh(r); sc.collection.objects.link(bpy.data.objects.new('rubber',r)); bpy.data.objects.remove(ob); bpy.data.objects.remove(cam); r.materials.clear(); r.materials.append(bpy.data.materials.new('rubber')); r.materials[0].use_nodes=True
for p in r.polygons: p.use_smooth=True
for i in list(bpy.data.images): bpy.data.images.remove(i)
for q in list(bpy.data.materials):
    if q.name!='rubber': bpy.data.materials.remove(q)
sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_depth='8'
bpy.ops.wm.save_as_mainfile(filepath=W+'rubber.blend',compress=True); print('rubber',len(r.polygons),'faces')
