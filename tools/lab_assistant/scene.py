# The Lab Assistant, 3: the robot lit and rendered for the game, as seen by the home painting's own camera: turned 13 ways (every
# other one of 26) with its screen dark, since the game draws the face live, and its flame on its own, a loop of 14.
#   Blender -b --factory-startup source_assets/lab_assistant/joybot.blend -P tools/lab_assistant/scene.py -- 150 224 g robot   (then: g flame)
# Headless, about 25 s a picture. A new home painting needs its camera here (G, FPX, CX, CY), and in js/ui/assistant.js (CAM, AT).
import os
import bpy, math, json, sys, numpy as np
from mathutils import Vector, Matrix, Euler
from bpy_extras.object_utils import world_to_camera_view as w2c
S=os.environ.get('LAB_ASSISTANT_WORK') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','source_assets','lab_assistant','work','')
arg=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
PCT=int(arg[0]) if arg else 100; SPP=int(arg[1]) if len(arg)>1 else 96; OUT=arg[2] if len(arg)>2 else 'r'
sc=bpy.context.scene; sc.render.engine='CYCLES'
pf=bpy.context.preferences.addons['cycles'].preferences; pf.compute_device_type='METAL'; pf.get_devices()
for d in pf.devices: d.use=True
cy=sc.cycles; cy.device='GPU'; cy.samples=SPP; cy.use_denoising=True; cy.max_bounces=8; cy.volume_bounces=0; cy.volume_step_rate=.5; cy.sample_clamp_indirect=6; cy.caustics_reflective=False; cy.caustics_refractive=False
sc.render.film_transparent=True; sc.render.resolution_x,sc.render.resolution_y=1760,3824; sc.render.resolution_percentage=PCT
# --- camera: its frame is the whole phone picture, so every pixel lines up with the painting
G=956/1672*4; OX=(1760-941*G)/2; FPX=2024*G; CX,CY=470*G+OX,583.6*G
cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera=cam
cam.data.sensor_fit='VERTICAL'; cam.data.angle=2*math.atan(1912/FPX); cam.data.shift_y=-(1912-CY)/3824; cam.data.shift_x=-(CX-880)/3824; cam.rotation_euler=(math.pi/2,0,0); cam.data.clip_end=500
def at(u,v,d): return Vector(((u-CX)/FPX*d,d,(CY-v)/FPX*d))
PXW=388; D=1.88*FPX/PXW; U=1.88/PXW
R0=at(1034,980,D)
# --- robot
o=bpy.data.objects['Mesh_0']; me=o.data; me.shade_smooth()
A=np.load(S+'attr.npz')
for k in A.files:
    a=me.attributes.new(k,'FLOAT','POINT'); a.data.foreach_set('value',A[k].astype(np.float32))
rig=bpy.data.objects.new('rig',None); sc.collection.objects.link(rig); o.parent=rig
rig.location=R0; rig.rotation_mode='QUATERNION'
rig.rotation_quaternion=(Euler((0,math.radians(-6),0)).to_quaternion() @ Euler((0,0,math.radians(13))).to_quaternion() @ Euler((math.radians(7),0,0)).to_quaternion())
mat=bpy.data.materials['Material_0']; nt=mat.node_tree; N=nt.nodes; Lk=nt.links
tex=N['Image Texture']; nm=N['Normal Map']; bs=N['Principled BSDF']; outn=N['Material Output']
mrs=N['Separate Color']
def new(t,**k):
    n=N.new(t)
    for a,b in k.items(): setattr(n,a,b)
    return n
def inp(n,i,v):
    if isinstance(v,bpy.types.NodeSocket): Lk.new(v,n.inputs[i])
    else: n.inputs[i].default_value=v
def M(op,a,b=0.,c=0.,clamp=False):
    n=new('ShaderNodeMath',operation=op,use_clamp=clamp); inp(n,0,a); inp(n,1,b)
    if op in('MULTIPLY_ADD','SMOOTH_MIN'): inp(n,2,c)
    return n.outputs[0]
def mixc(f,a,b,mode='MIX'):
    n=new('ShaderNodeMix',data_type='RGBA',blend_type=mode); inp(n,0,f); inp(n,6,a if isinstance(a,bpy.types.NodeSocket) else (*a,1)); inp(n,7,b if isinstance(b,bpy.types.NodeSocket) else (*b,1)); return n.outputs[2]
def mixf(f,a,b):
    n=new('ShaderNodeMix',data_type='FLOAT'); inp(n,0,f); inp(n,2,a); inp(n,3,b); return n.outputs[0]
def ss(x,a,b):
    n=new('ShaderNodeMapRange',interpolation_type='SMOOTHSTEP'); inp(n,0,x); inp(n,1,a); inp(n,2,b); return n.outputs[0]
def at_(k,lo=.35,hi=.65): return ss(new('ShaderNodeAttribute',attribute_name=k).outputs['Fac'],lo,hi)
tc=new('ShaderNodeTexCoord').outputs['Object']
W4=[]
def noise4(sca,det,rough,stretch):
    mp=new('ShaderNodeMapping'); inp(mp,0,tc); mp.inputs['Scale'].default_value=stretch; n=new('ShaderNodeTexNoise',noise_dimensions='4D'); inp(n,'Vector',mp.outputs[0]); inp(n,'Scale',sca); inp(n,'Detail',det); inp(n,'Roughness',rough); W4.append((mp,n)); return n.outputs['Fac']
def noise(sca,det=4,rough=.55,stretch=None):
    v=tc
    if stretch: mp=new('ShaderNodeMapping'); inp(mp,0,tc); mp.inputs['Scale'].default_value=stretch; v=mp.outputs[0]
    n=new('ShaderNodeTexNoise'); inp(n,'Vector',v); inp(n,'Scale',sca); inp(n,'Detail',det); inp(n,'Roughness',rough); return n.outputs['Fac']
amber,dark,teal,bleed,rod,ring,ball,visor,eye_,lens=[at_(k) for k in('amber','dark','teal','bleed','rod','ring','ball','visor','eye','lens')]
curv=new('ShaderNodeAttribute',attribute_name='curv').outputs['Fac']
big=noise(3.2,5); mid=noise(17,6,.62); fine=noise(260,2); streak=noise(9,8,.7,(1,1,.18)); scr=noise(30,6,.75,(1.,6.,.5))
SHELL=(.60,.595,.655)
t=tex.outputs['Color']
shell=mixc(1.,t,(1.30,1.45,.945),'MULTIPLY')
shell=mixc(bleed,shell,SHELL)
col=mixc(amber,shell,mixc(.55,mixc(1.,t,(.86,.86,1.),'MULTIPLY'),(.86,.335,.022)))
col=mixc(M('MULTIPLY',M('SUBTRACT',1.,amber),dark),col,(.016,.017,.024))
col=mixc(teal,col,(.004,.085,.12)); col=mixc(rod,col,(.62,.63,.68)); col=mixc(ring,col,(.20,.215,.26)); col=mixc(ball,col,(.1,.6,.8))
# handling wear: dust in the joints, paint rubbed off the ridges, faint streaks
ao=new('ShaderNodeAmbientOcclusion',samples=12,only_local=True); inp(ao,'Distance',.085)
cav=M('SUBTRACT',1.,ss(ao.outputs['AO'],.30,.86)); grime=M('MULTIPLY',cav,ss(mid,.25,.65))
paint=M('SUBTRACT',1.,M('MAXIMUM',M('MAXIMUM',visor,lens),M('MAXIMUM',teal,M('MAXIMUM',rod,ball))),clamp=True)
col=mixc(M('MULTIPLY',M('MULTIPLY',grime,paint),.85),col,(.030,.026,.030))
col=mixc(M('MULTIPLY',M('MULTIPLY',ss(streak,.52,.74),paint),.27),col,(.22,.19,.24))
edge=M('MULTIPLY',ss(curv,.62,.78),ss(mid,.44,.56)); edge=M('MULTIPLY',edge,paint)
chip=M('MULTIPLY',M('MULTIPLY',ss(mid,.665,.69),ss(big,.48,.58)),paint)
wear=M('MAXIMUM',M('MULTIPLY',edge,.9),M('MULTIPLY',chip,.0))
col=mixc(wear,col,mixc(amber,(.86,.87,.92),(.72,.66,.58)))
blk=M('MAXIMUM',visor,lens); col=mixc(blk,col,(.0015,.002,.003))
inp(bs,'Base Color',col)
metal=mixf(amber,0.,.28); metal=mixf(M('MAXIMUM',rod,ring),metal,1.); metal=mixf(wear,metal,.9); metal=mixf(M('MAXIMUM',blk,ball),metal,0.)
inp(bs,'Metallic',metal)
rg=mixf(amber,.33,.27); rg=mixf(dark,rg,.5); rg=mixf(teal,rg,.07); rg=mixf(rod,rg,.2); rg=mixf(ring,rg,.34)
rg=M('ADD',rg,M('MULTIPLY',M('SUBTRACT',big,.5),.22)); rg=M('ADD',rg,M('MULTIPLY',ss(scr,.54,.68),.16)); rg=M('ADD',rg,M('MULTIPLY',grime,.28),clamp=True); rg=mixf(blk,rg,.6)
inp(bs,'Roughness',rg)
inp(bs,'Coat Weight',mixf(blk,mixf(M('MAXIMUM',rod,ring),.75,0.),0.)); inp(bs,'Coat Roughness',M('MULTIPLY_ADD',ss(scr,.5,.72),.10,.045)); inp(bs,'Coat IOR',1.5)
inp(bs,'Specular IOR Level',mixf(blk,.5,0.))
b1=new('ShaderNodeBump'); inp(b1,'Strength',.045); inp(b1,'Distance',.01); inp(b1,'Height',fine)
b2=new('ShaderNodeBump'); inp(b2,'Strength',.10); inp(b2,'Distance',.012); inp(b2,'Height',M('ADD',mid,M('MULTIPLY',scr,.6)))
inp(nm,'Strength',.8); Lk.new(nm.outputs[0],b2.inputs['Normal']); Lk.new(b2.outputs[0],b1.inputs['Normal']); Lk.new(b1.outputs[0],bs.inputs['Normal'])
# lights that belong to the robot: face, ear lenses, aerial tip, roof windows, thruster band
sep=new('ShaderNodeSeparateXYZ'); inp(sep,0,tc); ox,oy,oz=sep.outputs
rad=M('SQRT',M('ADD',M('MULTIPLY',oy,oy),M('POWER',M('ADD',oz,.285),2.)))
lr=M('ADD',ss(rad,.175,.02),M('MULTIPLY',M('MULTIPLY',ss(rad,.108,.118),ss(rad,.140,.130)),1.2))
eye=M('MULTIPLY',eye_,0.)
em=mixc(eye,(0,0,0),(.012,.70,.80)); es=M('MULTIPLY',eye,2.3)
def addem(m,c,s):
    global em,es
    em=mixc(m,em,c); es=mixf(m,es,s)
addem(lens,(.03,.62,1.),M('MULTIPLY_ADD',lr,1.9,.35)); addem(ball,(.05,.66,1.),2.2); addem(teal,(.0,.55,.85),M('MULTIPLY',ss(big,.35,.7),.34))
band=M('MULTIPLY',ring,M('MULTIPLY',ss(oz,-.905,-.915),1.)); addem(band,(.03,.55,1.),2.6)
vent=M('MULTIPLY',amber,M('MULTIPLY',ss(M('ABSOLUTE',ox),.20,.19),M('MULTIPLY',ss(oz,-.60,-.62),ss(oy,-.2,-.3)))); addem(vent,(1.,.36,.03),1.5)
inp(bs,'Emission Color',em); inp(bs,'Emission Strength',es)
# --- the face glass: one clean curved pane over the lit screen
v=np.load(S+'visor.npz'); k=v['k']; cz,rx,rz=float(v['cz']),float(v['rx']),float(v['rz'])
pw=[(i,j) for i in range(7) for j in range(5) if i+j<=6 and i%2==0]
nr,na=70,260; V=[]; F=[]
for i in range(nr+1):
    for j in range(na):
        th=2*math.pi*j/na; e=2/2.7; c_,s_=math.cos(th),math.sin(th); q=i/nr*1.015
        X=q*rx*math.copysign(abs(c_)**e,c_); Z=q*rz*math.copysign(abs(s_)**e,s_)
        V.append((X,float(sum(kk*X**a*Z**b for kk,(a,b) in zip(k,pw)))-.0205*min(1.,(1-min(q,1.))*9+.0),Z+cz))
for i in range(nr):
    for j in range(na):
        a,b=i*na+j,i*na+(j+1)%na; F.append((a,a+na,b+na,b))
gm=bpy.data.meshes.new('glass'); gm.from_pydata(V,[],F); gm.shade_smooth(); g=bpy.data.objects.new('glass',gm); sc.collection.objects.link(g); g.parent=rig
gmat=bpy.data.materials.new('glass'); gmat.use_nodes=True; n2=gmat.node_tree; n2.nodes.clear()
go=n2.nodes.new('ShaderNodeOutputMaterial'); mx=n2.nodes.new('ShaderNodeMixShader'); tr=n2.nodes.new('ShaderNodeBsdfTransparent'); gl=n2.nodes.new('ShaderNodeBsdfGlossy'); fr=n2.nodes.new('ShaderNodeFresnel')
tr.inputs[0].default_value=(.86,.95,1,1); gl.inputs['Roughness'].default_value=.035; gl.inputs[0].default_value=(1,1,1,1); fr.inputs[0].default_value=1.52
n2.links.new(fr.outputs[0],mx.inputs[0]); n2.links.new(tr.outputs[0],mx.inputs[1]); n2.links.new(gl.outputs[0],mx.inputs[2]); n2.links.new(mx.outputs[0],go.inputs[0]); gm.materials.append(gmat); g.visible_shadow=False
# --- thruster flame: a real glowing volume
bpy.ops.mesh.primitive_cylinder_add(vertices=48,radius=.40,depth=.9); fl=bpy.context.object; fl.name='flame'; fl.parent=rig; fl.location=(0,.0,-.935-.45)
fl.visible_shadow=False
fm=bpy.data.materials.new('flame'); fm.use_nodes=True; nt=fm.node_tree; N=nt.nodes; Lk=nt.links; N.clear()
fo=new('ShaderNodeOutputMaterial'); pv=new('ShaderNodeVolumePrincipled'); tc=new('ShaderNodeTexCoord').outputs['Object']
sep=new('ShaderNodeSeparateXYZ'); inp(sep,0,tc); ox,oy,oz=sep.outputs
tt=M('DIVIDE',M('SUBTRACT',.45,oz),.9,clamp=True)
nz=noise4(5.5,3,.6,(1.6,1.6,.35)); nz2=noise4(16,3,.6,(1.6,1.6,.22))
r=M('SQRT',M('ADD',M('MULTIPLY',ox,ox),M('MULTIPLY',oy,oy))); r=M('ADD',r,M('MULTIPLY',M('MULTIPLY',M('SUBTRACT',nz,.5),.16),tt))
def cone(R,Lm,p): return M('MAXIMUM',M('MULTIPLY',M('MULTIPLY',R,M('MULTIPLY_ADD',M('MULTIPLY',tt,M('SUBTRACT',1.,tt)),.9,1.)),M('POWER',M('SUBTRACT',1.,M('DIVIDE',tt,Lm),clamp=True),p)),.0005)
def soft(R,e0): return M('POWER',M('SUBTRACT',1.,M('DIVIDE',r,R),clamp=True),e0)
outer=M('MULTIPLY',soft(cone(.335,.98,.62),2.1),M('POWER',M('SUBTRACT',1.,tt),1.7)); outer=M('MULTIPLY',outer,M('MULTIPLY_ADD',ss(nz2,.3,.7),1.25,.25))
midc=M('MULTIPLY',soft(cone(.275,.80,.70),1.9),M('POWER',M('SUBTRACT',1.,tt),1.5))
core=M('MULTIPLY',soft(cone(.19,.52,.70),1.7),M('POWER',M('SUBTRACT',1.,M('DIVIDE',tt,.5),clamp=True),1.2))
c1=mixc(1.,(0,0,0),(0,0,0))
def scale(c,s):
    n=new('ShaderNodeVectorMath',operation='SCALE'); n.inputs[0].default_value=c; inp(n,'Scale',s); return n.outputs[0]
def vadd(a,b): n=new('ShaderNodeVectorMath',operation='ADD'); inp(n,0,a); inp(n,1,b); return n.outputs[0]
ecol=vadd(vadd(scale((.004,.16,.95),M('MULTIPLY',outer,11.)),scale((.02,.62,1.),M('MULTIPLY',midc,11.))),scale((.72,.95,1.),M('MULTIPLY',core,26.)))
inp(pv,'Density',0.); inp(pv,'Emission Strength',1.); Lk.new(ecol,pv.inputs['Emission Color']); Lk.new(pv.outputs[0],fo.inputs['Volume']); fl.data.materials.clear(); fl.data.materials.append(fm)
# --- hologram card in the room (drives the reflections; the picture version is laid in afterwards)
pw_,ph_=268*1.97*U,316*1.97*U
P0=at(1466,946,D+.10)
pl=bpy.data.meshes.new('holo'); pl.from_pydata([(-pw_/2,0,-ph_/2),(pw_/2,0,-ph_/2),(pw_/2,0,ph_/2),(-pw_/2,0,ph_/2)],[],[(0,1,2,3)]); uvl=pl.uv_layers.new()
for i,uv in enumerate([(0,0),(1,0),(1,1),(0,1)]): uvl.data[i].uv=uv
po=bpy.data.objects.new('holo',pl); sc.collection.objects.link(po); po.location=P0; po.rotation_mode='QUATERNION'
po.rotation_quaternion=Euler((0,math.radians(-1.6),0)).to_quaternion()@Euler((0,0,math.radians(-24))).to_quaternion()
def emat(name,img=None,color=(1,1,1),st=1.,alpha=False):
    m=bpy.data.materials.new(name); m.use_nodes=True; t=m.node_tree; t.nodes.clear(); ou=t.nodes.new('ShaderNodeOutputMaterial'); e=t.nodes.new('ShaderNodeEmission'); e.inputs[1].default_value=st; e.inputs[0].default_value=(*color,1)
    if img:
        im=t.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(S+img); im.extension='EXTEND'; t.links.new(im.outputs[0],e.inputs[0])
        if alpha:
            mxs=t.nodes.new('ShaderNodeMixShader'); trn=t.nodes.new('ShaderNodeBsdfTransparent'); t.links.new(im.outputs[1],mxs.inputs[0]); t.links.new(trn.outputs[0],mxs.inputs[1]); t.links.new(e.outputs[0],mxs.inputs[2]); t.links.new(mxs.outputs[0],ou.inputs[0]); return m
    t.links.new(e.outputs[0],ou.inputs[0]); return m
pl.materials.append(emat('holo','panel_all.png',st=1.5,alpha=True)); po.visible_camera=False
# --- the room around it, for reflections: the painting behind, and the other half of the lab in front
def card(name,c,w,h,m,look=None,shape='quad'):
    if shape=='disc': vs=[(math.cos(a)*w/2,0,math.sin(a)*h/2) for a in [2*math.pi*i/48 for i in range(48)]]; fs=[tuple(range(48))]
    else: vs=[(-w/2,0,-h/2),(w/2,0,-h/2),(w/2,0,h/2),(-w/2,0,h/2)]; fs=[(0,1,2,3)]
    q=bpy.data.meshes.new(name); q.from_pydata(vs,[],fs)
    if shape!='disc':
        l=q.uv_layers.new()
        for i,uv in enumerate([(0,0),(1,0),(1,1),(0,1)]): l.data[i].uv=uv
    q.materials.append(m); ob=bpy.data.objects.new(name,q); sc.collection.objects.link(ob); ob.location=c; ob.visible_camera=False; ob.visible_shadow=False
    if look is not None: ob.rotation_euler=(Vector(look)-Vector(c)).to_track_quat('-Y','Z').to_euler()
    return ob
bd=D+9; card('back',at(880,1912,bd),941*G/FPX*bd,1672*G/FPX*bd,emat('back','envback.png',st=1.0))
card('front',Vector((0,-3,2)),30,34,emat('front','envfront.png',st=.42))
fl0=card('floor',Vector((R0.x,D,-5.2)),60,60,emat('floor',color=(.006,.030,.055),st=1.)); fl0.rotation_euler=(math.pi/2,0,0)
def lamp(name,off,w,h,c,st,shape='quad'): return card(name,R0+Vector(off),w,h,emat(name,color=c,st=st),look=R0,shape=shape)
ring0=card('ringlight',Vector((-.1,D,-5.1)),4.4,4.4,emat('ringlight',color=(.02,.75,1.),st=1.7),shape='disc'); ring0.rotation_euler=(math.pi/2,0,0)
lamp('lampL',(-3.6,-5.2,4.6),1.7,1.7,(1,.90,.78),30,'disc')      # the ceiling lamp, up and to the left
lamp('tubeL',(-.7,-6.2,5.2),2.6,.34,(.35,.93,1.),9)             # ceiling tubes
lamp('tubeR',(3.4,-5.6,4.2),2.2,.30,(.30,.9,1.),8)
lamp('fill',(-1.2,-9,.4),7,4,(.45,.58,.95),.16)
def area(name,off,sz,c,e,tgt=(0,0,0)):
    l=bpy.data.lights.new(name,'AREA'); l.energy=e; l.size=sz; l.color=c; ob=bpy.data.objects.new(name,l); sc.collection.objects.link(ob); ob.location=R0+Vector(off); ob.rotation_euler=(Vector(tgt)-Vector(off)).to_track_quat('-Z','Y').to_euler(); ob.visible_camera=False; return ob
area('rimC',(3.1,2.7,1.2),2.0,(.16,.68,1.),620)                  # hologram side
area('holoF',(2.5,-1.7,-.1),1.8,(.28,.72,1.),26).visible_glossy=False
area('rimA',(-3.2,2.1,-.9),1.6,(1.,.42,.07),360)                # the warm rewards side
area('rimP',(.2,2.9,3.0),1.8,(.14,.74,1.),230)
area('kickP',(-2.6,.6,-3.0),1.6,(.55,.12,1.),40)                  # the purple rating sign above
area('under',(0,-.5,-2.9),1.3,(.22,.62,1.),34).visible_glossy=False                  # thruster bounce
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.020,.035,.065,1)
# --- where things land on the picture, for the compositor
bpy.context.view_layer.update()
def px(p): c=w2c(sc,cam,p); return [c.x*1760,(1-c.y)*3824,c.z]
mw=rig.matrix_world; J={'panel':[px(po.matrix_world@Vector(v.co)) for v in pl.vertices]}
nrm=(po.matrix_world.to_3x3()@Vector((0,-1,0))).normalized()
J['panel_up']=[px(po.matrix_world@Vector(v.co)+nrm*.085) for v in pl.vertices]
J['lensR']=[px(mw@Vector((.94,.175*math.cos(a),-.285+.175*math.sin(a)))) for a in [2*math.pi*i/24 for i in range(24)]]
J['ring']=[px(mw@Vector((.30*math.cos(a),.30*math.sin(a),-.945))) for a in [2*math.pi*i/24 for i in range(24)]]
J['tip']=px(mw@Vector((0,0,-1.9))); J['ball']=px(mw@Vector((0,0,.9))); J['c']=px(R0)

sc.render.use_persistent_data=True; sc.render.use_border=True; sc.render.use_crop_to_border=True
sc.render.image_settings.file_format='OPEN_EXR'; sc.render.image_settings.color_mode='RGBA'; sc.render.image_settings.color_depth='16'
def border(B):
    sc.render.border_min_x,sc.render.border_max_x=B[0]/1760,B[2]/1760; sc.render.border_min_y,sc.render.border_max_y=1-B[3]/3824,1-B[1]/3824
RB=(820,760,1256,1216); FB=(920,1120,1192,1400)      # the robot's box and the flame's, in 1760-wide screen px
import os; os.makedirs(S+'gr',exist_ok=True); what=arg[3]
json.dump({'rb':RB,'fb':FB,'R0':list(R0),'FPX':FPX,'CX':CX,'CY':CY,'D':D,'panel':J['panel'],'panel_up':J['panel_up'],'ring':J['ring'],'tip':J['tip']},open(S+'gr/meta.json','w'))
if what=='robot':
    fl.hide_render=True; border(RB)
    for f in range(26):
        yaw=2+.8*f
        rig.rotation_quaternion=(Euler((0,math.radians(-6),0)).to_quaternion() @ Euler((0,0,math.radians(yaw))).to_quaternion() @ Euler((math.radians(7),0,0)).to_quaternion())
        sc.render.filepath=S+f'gr/robot_{f:02d}.exr'; bpy.ops.render.render(write_still=True); print('FRAME',f,flush=True)
else:
    o.hide_render=True; g.hide_render=True; border(FB)
    for f in range(14):
        th=2*math.pi*f/14
        for mp,n in W4: n.inputs['W'].default_value=.55*math.sin(th); mp.inputs['Location'].default_value=(0,0,.5*math.cos(th))
        sc.render.filepath=S+f'gr/flame_{f:02d}.exr'; bpy.ops.render.render(write_still=True); print('FLAME',f,flush=True)
print('DONE')
