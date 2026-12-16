# The pass in its hand, put together, and everything the live one (js/ui/pass.js) needs of it.
#   blender -b --factory-startup <work>/rubber.blend -P bake.py -- <work>
# The owner's rubber (fingers, loop, thumb), the plaque built anew, and a hose for its arm. Writes: ball_rubber, ball_metal (a ball of
# each in the room's light, which the live one looks its colours up on), shade0/1 (the face without and with the hand's shadow), hand.npz
# (the hand thinned out: places, normals, triangles, how open each spot lies to the light), path.json (the arm at rest), hero.png.
import bpy,bmesh,math,sys,os,json,numpy as np
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
O=os.path.join(os.path.abspath(sys.argv[sys.argv.index('--')+1]),'')
C0=Vector((.185,0,.045))
sc=bpy.context.scene; rub=bpy.data.objects['rubber']; me=rub.data
n=len(me.vertices); co=np.empty(n*3,np.float32); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
# the ridge that stuck up where the loop meets the plaque's side: laid flat
x,z=co[:,0],co[:,2]; line=-.111+(x+.65)*(-.48); w=np.clip((x+.70)/.05,0,1)*np.clip((-.40-x)/.05,0,1)*((z<.05)&(z>line))
co[:,2]=z-(z-line)*.85*w
me.vertices.foreach_set('co',co.ravel()); me.update()
# the side of the hand: the model's ran from the thumb round the left and into the little finger, a ring. It is bent back instead, so
# it goes in behind the plaque, and cut off there. OLD, NEW: the line down its middle, from below the plaque's corner (round C0)
OLD=np.array([(-.55,.050,-.442),(-.624,.057,-.415),(-.684,.062,-.377),(-.740,.063,-.345),(-.794,.066,-.315),(-.848,.069,-.280),(-.898,.072,-.234),(-.963,.077,-.188),(-1.011,.077,-.118),(-1.034,.078,-.030),(-1.028,.078,.058),(-.994,.077,.135),(-.947,.076,.201),(-.889,.075,.256),(-.827,.075,.299),(-.765,.075,.334),(-.698,.073,.361),(-.627,.073,.377),(-.550,.073,.378),(-.43,.073,.378)])
NEW=np.array([(-.55,.050,-.442),(-.624,.057,-.415),(-.684,.063,-.377),(-.738,.070,-.335),(-.785,.085,-.285),(-.820,.115,-.225),(-.838,.160,-.155),(-.832,.205,-.085),(-.800,.238,-.020),(-.748,.252,.035),(-.685,.256,.075),(-.615,.256,.095),(-.540,.256,.10)])
def line(P,k=600):                    # even steps along a smooth line through P: places, which way it runs, and a frame carried along it untwisted
    Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]); R=np.concatenate([[.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3) for t in np.linspace(0,1,40,endpoint=False)] for a,b,c,d in zip(Q,Q[1:],Q[2:],Q[3:])]+[P[-1:]])
    L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(R,axis=0),axis=1))]; u=np.linspace(0,L[-1],k); R=np.stack([np.interp(u,L,R[:,i]) for i in range(3)],1)
    T=np.gradient(R,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True); N=np.empty_like(T); m=np.array([0,1.,0])
    for i in range(k): m=m-T[i]*m.dot(T[i]); m/=np.linalg.norm(m); N[i]=m
    return u,R,T,N,np.cross(T,N)
uo,Ro,To,No,Bo=line(OLD); un,Rn,Tn,Nn,Bn=line(NEW)
p=co-np.array(C0,np.float32); from mathutils.kdtree import KDTree
kd=KDTree(len(Ro))
for i,r in enumerate(Ro): kd.insert(r,i)
kd.balance(); gone=np.zeros(n,bool)
for j in np.flatnonzero((p[:,0]<-.55)|((p[:,0]<-.43)&(p[:,2]>.2))):
    i=kd.find(p[j])[1]; s=uo[i]
    if s>un[-1]: gone[j]=True; continue
    d=p[j]-Ro[i]; k=int(round(s/un[-1]*(len(un)-1))); p[j]=Rn[k]+Tn[k]*d.dot(To[i])+Nn[k]*d.dot(No[i])+Bn[k]*d.dot(Bo[i])
co=p+np.array(C0,np.float32); me.vertices.foreach_set('co',co.astype(np.float32).ravel())
bm=bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[bm.verts[j] for j in np.flatnonzero(gone)],context='VERTS'); bm.to_mesh(me); bm.free(); me.update()
for q in me.polygons: q.use_smooth=True
# ---- the plaque ----
PX=lambda x,y:((x-1000)/1000,(550-y)/1000)
out=[(555,152),(712,152),(728,177),(1642,177),(1658,152),(1815,152),(1951,283),(1951,715),(1815,858),(555,858),(419,715),(419,283)]
out=[Vector((*PX(*p),0)) for p in out]
def inset(P,d):
    n=len(P); R=[]
    for i in range(n):
        a,b,c=P[i-1],P[i],P[(i+1)%n]; e1=(b-a).normalized(); e2=(c-b).normalized(); n1=Vector((e1.y,-e1.x,0)); n2=Vector((e2.y,-e2.x,0)); m=(n1+n2); R.append(b+m*d/(1+n1.dot(n2)))
    return R
# (clockwise seen from the front: the inward normal of an edge is to its right)
F0,F1,B1=-.1,-.078,.133
rings=[(inset(out,.011),F0),(out,F1),(out,B1-.022),(inset(out,.011),B1)]
verts=[(p.x,y,p.y) for P,y in rings for p in P]; k=len(out)
faces=[list(range(k))]+[[r*k+i,(r+1)*k+i,(r+1)*k+(i+1)%k,r*k+(i+1)%k] for r in range(3) for i in range(k)]+[[3*k+i for i in range(k)][::-1]]
pm=bpy.data.meshes.new('plaque'); pm.from_pydata(verts,[],faces); pm.update()
bm=bmesh.new(); bm.from_mesh(pm); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(pm)
pl=bpy.data.objects.new('plaque',pm); sc.collection.objects.link(pl)
uvl=pm.uv_layers.new(name='uv')
for p in pm.polygons:
    side=1 if abs(p.normal.y)<.5 else 0; p.material_index=0
    for li in p.loop_indices:
        v=pm.vertices[pm.loops[li].vertex_index].co
        # the face: straight on (u, v over the 2000 x 1100 picture). The walls: the right side's picture
        uvl.data[li].uv=((v.x*1000+1000)/2000,(v.z*1000+550)/1100) if p.normal.y<-.3 else ((v.y*1000+1000)/2000,(v.z*1000+550)/1100)
    p.material_index=0 if p.normal.y<-.3 else 1
def img(p,cs='sRGB'):
    i=bpy.data.images.load(O+p); i.colorspace_settings.name=cs; return i
def mat(name,paint,norm=None,orm=None,rough=.3,metal=.6):
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']; T=lambda i:(lambda n:(setattr(n,'image',i),n)[1])(t.nodes.new('ShaderNodeTexImage'))
    t.links.new(T(img(paint)).outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    if orm: s=t.nodes.new('ShaderNodeSeparateColor'); t.links.new(T(img(orm,'Non-Color')).outputs[0],s.inputs[0]); t.links.new(s.outputs[1],b.inputs['Roughness']); t.links.new(s.outputs[2],b.inputs['Metallic'])
    if norm: nm=t.nodes.new('ShaderNodeNormalMap'); nm.space='OBJECT'; t.links.new(T(img(norm,'Non-Color')).outputs[0],nm.inputs[1]); t.links.new(nm.outputs[0],b.inputs['Normal'])
    return m
pm.materials.append(mat('face','p_paint.png','p_norm.png','p_orm.png')); pm.materials.append(mat('walls','side.png'))
# ---- the hose ----
PATH=[(-.13,.262,.10,.085),(-.155,.235,.23,.092),(-.12,.19,.325,.097),(-.01,.165,.35,.1),(.155,.19,.355,.102),(.341,.205,.469,.103),(.385,.207,.69,.104),(.369,.21,.917,.106),(.268,.188,1.114,.107),(.052,.166,1.093,.108),(-.118,.144,.942,.109),(-.296,.122,.801,.111),(-.515,.1,.745,.112),(-.815,.06,.885,.115),(-1.115,.02,1.285,.12),(-1.415,0,1.665,.124)]   # from behind the plaque, up behind the fingers, over the pass, a dip, off by the corner (js/ui/pass.js: HOLD, RINGS)
def hose(P,name='hose',rings=160,seg=32):
    P=np.array(P); pts=[]
    for i in range(len(P)-1):
        p0,p1,p2,p3=P[max(i-1,0)],P[i],P[i+1],P[min(i+2,len(P)-1)]
        for t in np.linspace(0,1,14,endpoint=False): pts.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    pts=np.array(pts+[P[-1]]); V=[];Fs=[]; nrm=np.array([0,1,0.])
    for i,p in enumerate(pts):
        T=pts[min(i+1,len(pts)-1),:3]-pts[max(i-1,0),:3]; T/=np.linalg.norm(T); nrm=nrm-T*nrm.dot(T); nrm/=np.linalg.norm(nrm); b=np.cross(T,nrm)
        for j in range(seg): a=2*math.pi*j/seg; V.append(p[:3]+p[3]*(math.cos(a)*nrm+math.sin(a)*b))
    for i in range(len(pts)-1):
        for j in range(seg): Fs.append([i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j])
    m=bpy.data.meshes.new(name); m.from_pydata([tuple(v) for v in V],[],Fs); m.update()
    bm=bmesh.new(); bm.from_mesh(m); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(m)
    for p in m.polygons: p.use_smooth=True
    o=bpy.data.objects.new(name,m); sc.collection.objects.link(o); return o
hs=hose(PATH)
rm=rub.data.materials[0]; b=rm.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(1,.115,.006,1); b.inputs['Roughness'].default_value=.28; b.inputs['Coat Weight'].default_value=.6; b.inputs['Coat Roughness'].default_value=.08
b.inputs['Subsurface Weight'].default_value=0; b.inputs['Emission Color'].default_value=(1,.10,.005,1); b.inputs['Emission Strength'].default_value=.06
hs.data.materials.append(rm)
root=bpy.data.objects.new('root',None); sc.collection.objects.link(root)
for o in (rub,pl,hs): o.parent=root; o.matrix_parent_inverse=Matrix.Translation(-C0)
# ---- Home's light on it ----
def area(loc,size,e,col,at=(0,0,0)):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.size=size[0]; l.shape='RECTANGLE'; l.size_y=size[1]; l.color=col; o=bpy.data.objects.new('l',l); o.location=loc; o.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o); return o
LIGHTS=[area((-1.7,-2.6,2.6),(1.5,1.0),95,(1,.97,.93)),area((2.8,-1.6,1.2),(.5,2.2),38,(.45,.9,1)),area((0,1.5,2.6),(3,.6),60,(.4,.88,1)),area((1.0,-2.2,-2.4),(2.4,.8),26,(1,.55,.3)),area((-2.6,.2,-1),(.6,2),26,(.75,.3,1)),area((.6,-3.6,.5),(.7,.7),9,(1,1,1))]
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.10,.28,.38,1); w.node_tree.nodes['Background'].inputs[1].default_value=.8
sc.render.engine='CYCLES'; sc.cycles.samples=64; sc.cycles.use_denoising=True
pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='METAL'; pr.get_devices()
for d in pr.devices: d.use=True
sc.cycles.device='GPU'; sc.view_settings.view_transform='Standard'; sc.render.film_transparent=True; sc.render.image_settings.color_mode='RGBA'
# ---- the whole of it as a picture, for a look ----
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera=cam; cam.rotation_euler=(math.pi/2,0,0)
cam.location=(-.25,-6.2,.12); cam.data.lens=90; sc.render.resolution_x=1200; sc.render.resolution_y=900; root.rotation_euler=(math.radians(3),math.radians(-3),math.radians(-13))
sc.render.filepath=O+'hero.png'; bpy.ops.render.render(write_still=True); bpy.data.objects.remove(cam)
root.rotation_euler=(0,0,0)
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera=cam; cam.data.type='ORTHO'; cam.rotation_euler=(math.pi/2,0,0); cam.location=(0,-6,0)
parts=[rub,pl,hs]
# ---- the light balls ----
for l in LIGHTS: bpy.data.objects.remove(l)
for o in parts: o.hide_render=True
bpy.ops.mesh.primitive_uv_sphere_add(segments=128,ring_count=64,radius=1); ball=bpy.context.object; bpy.ops.object.shade_smooth()
bg=w.node_tree.nodes['Background']; cam.data.ortho_scale=2.02; sc.render.resolution_x=sc.render.resolution_y=256; sc.cycles.samples=256
def shoot(name): sc.render.filepath=O+name; bpy.ops.render.render(write_still=True)
A=[area((-1.7,-3.0,3.2),(2.6,1.0),300,(1,.97,.92)),area((3.2,-.6,.4),(.5,2.4),46,(.45,.9,1)),area((0,1.6,3),(3.4,.5),60,(.6,.93,1)),area((.6,-2.4,-3),(3,.9),30,(1,.5,.25))]
bg.inputs[0].default_value=(.20,.30,.38,1); bg.inputs[1].default_value=.42
rr=rm.copy(); q=rr.node_tree.nodes['Principled BSDF']; q.inputs['Base Color'].default_value=(1,.105,.002,1); q.inputs['Roughness'].default_value=.38; q.inputs['Coat Weight'].default_value=.55; q.inputs['Coat Roughness'].default_value=.12
q.inputs['Emission Color'].default_value=(1,.075,.002,1); q.inputs['Emission Strength'].default_value=.17
ball.data.materials.append(rr); shoot('ball_rubber.png')
for l in A: bpy.data.objects.remove(l)
A=[area((-1.8,-3.0,3.0),(3.2,.7),230,(1,.99,.96)),area((2.8,-2.6,-.8),(.4,3),60,(1,.93,.8)),area((0,1.8,3),(3.4,.8),120,(.8,.95,1)),area((-3,-1.0,-.6),(.5,2.4),60,(1,.8,1)),area((.5,-2.4,-3),(3,.9),50,(1,.7,.4))]
bg.inputs[0].default_value=(.36,.35,.36,1); bg.inputs[1].default_value=.8
g=bpy.data.materials.new('metal'); g.use_nodes=True; q=g.node_tree.nodes['Principled BSDF']; q.inputs['Base Color'].default_value=(.95,.95,.95,1); q.inputs['Metallic'].default_value=1; q.inputs['Roughness'].default_value=.3
ball.data.materials[0]=g; shoot('ball_metal.png')
for l in A: bpy.data.objects.remove(l)
bpy.data.objects.remove(ball)
# ---- the hand's shadow on the face: lit with it there, over lit without it ----
wm=bpy.data.materials.new('white'); wm.use_nodes=True; q=wm.node_tree.nodes['Principled BSDF']; q.inputs['Base Color'].default_value=(.8,.8,.8,1); q.inputs['Roughness'].default_value=1; q.inputs['Specular IOR Level'].default_value=0
for i in range(len(pm.materials)): pm.materials[i]=wm
pl.hide_render=False; bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=.35; sc.cycles.samples=200
area((-1.5,-3,3.4),(1.3,1.1),150,(1,1,1)); rub.data.materials[0]=hs.data.materials[0]=bpy.data.materials.new('dark')
cam.location=(0,-6,0); cam.data.ortho_scale=1.548; sc.render.resolution_x=774; sc.render.resolution_y=361   # x +-.774, z +-.361 round the plaque's middle
for name,on in (('shade1.png',True),('shade0.png',False)):
    for o in (rub,hs): o.hide_render=not on; o.visible_camera=False
    shoot(name)
# ---- the hand, small: its shape thinned out, its normals from the full model, how deep each spot lies (ray cast, with the plaque and the hose there) ----
dg=bpy.context.evaluated_depsgraph_get()
def tree(objs):
    V=[];F=[]
    for o in objs:
        b=len(V); V+=[tuple(v.co-C0) for v in o.data.vertices]; F+=[tuple(b+i for i in p.vertices) for p in o.data.polygons]
    return BVHTree.FromPolygons(V,F)
full=BVHTree.FromPolygons([tuple(v.co-C0) for v in rub.data.vertices],[tuple(p.vertices) for p in rub.data.polygons])
nhi=np.array([v.normal[:] for v in rub.data.vertices]); Fhi=[tuple(p.vertices) for p in rub.data.polygons]; Vhi=[v.co-C0 for v in rub.data.vertices]
d=rub.modifiers.new('d','DECIMATE'); d.ratio=13000/len(rub.data.polygons); d.use_collapse_triangulate=True
lo=bpy.data.meshes.new_from_object(rub.evaluated_get(bpy.context.evaluated_depsgraph_get()))
lv=np.array([(v.co-C0)[:] for v in lo.vertices]); lf=np.array([p.vertices[:] for p in lo.polygons]); print('LOW',len(lv),len(lf))
from mathutils.geometry import barycentric_transform, intersect_point_tri
ln=np.zeros_like(lv)
for i,p in enumerate(lv):
    q,_,f,_=full.find_nearest(Vector(p)); a,b,c=Fhi[f]
    ln[i]=barycentric_transform(q,Vhi[a],Vhi[b],Vhi[c],Vector(nhi[a]),Vector(nhi[b]),Vector(nhi[c])).normalized()[:]
occ=tree([rub,pl,hs]); rng=np.random.default_rng(3); ao=np.zeros(len(lv)); K=160
u=rng.random((K,2)); th=2*math.pi*u[:,0]; r=np.sqrt(u[:,1]); loc=np.stack([r*np.cos(th),r*np.sin(th),np.sqrt(1-u[:,1])],1)
for i in range(len(lv)):
    n=Vector(ln[i]); t=n.orthogonal().normalized(); b=n.cross(t); o=Vector(lv[i])+n*.004; s=0
    for x,y,z in loc:
        h=occ.ray_cast(o,t*x+b*y+n*z,.55)
        s+=1 if h[0] is None else min(1,(h[3]/.55))**.8
    ao[i]=s/K
np.savez(O+'hand.npz',v=lv,n=ln,f=lf,ao=ao); print('AO',ao.min(),ao.mean(),ao.max())
json.dump([[x-C0.x,y,z-C0.z,r] for x,y,z,r in PATH],open(O+'path.json','w'))
