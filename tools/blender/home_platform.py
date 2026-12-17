# The Home screen's platform: the base of the owner's Meshy "Aqua Stasis Chamber" (the FIGHT tube), rendered from the Home
# painting's own point of view and in its light, its open top closed with a steel hatch and a ring of light.
#   Blender -b --factory-startup --python tools/blender/home_platform.py -- <stasis_chamber.blend> <out folder>
# then  python tools/home_platform.py <out folder>   (takes the painted platform out, puts this one in, writes HOMEPIC)
# PIC, FEET, K, D and HC are HOMEBOT's PIC, FEET, K, CAM.D and CAM.h (index.html): change them together. The tube itself comes
# down round the robot at the same place and scale: SC robot units to a model unit, the platform's top at the model's z = ZT.
import bpy, bmesh, sys, math, os
import numpy as np
from mathutils import Vector
src,out=sys.argv[sys.argv.index('--')+1:][:2]; SAM=int(os.environ.get('SAM','128'))
PIC=(941,1672); FEET=(470,1050); K=8.8; D=230; HC=53; SC=66; ZT=-0.80; SS=2      # as HOMEBOT; SC: robot units a model unit; ZT: its top
bpy.ops.wm.open_mainfile(filepath=src, load_ui=False, use_scripts=False)
sc=bpy.context.scene; o=next(o for o in bpy.data.objects if o.type=='MESH')
for x in list(bpy.data.objects):
    if x is not o: bpy.data.objects.remove(x)
bm=bmesh.new(); bm.from_mesh(o.data)
def gone(f):
    c=f.calc_center_median(); r=math.hypot(c.x,c.y); return c.z>-0.6 or r<0.33
bmesh.ops.delete(bm,geom=[f for f in bm.faces if gone(f)],context='FACES'); bm.to_mesh(o.data); bm.free(); print('base faces',len(o.data.polygons))
# its own paint, its amber lamps lit (not its hazard plates, which are the same yellow: they face front, back and sides)
mt=o.data.materials[0]; nt=mt.node_tree; N=nt.nodes; L=nt.links; bs=N['Principled BSDF']; tex=N['Image Texture']
def math_(op,a,b=None,c=None):
    n=N.new('ShaderNodeMath'); n.operation=op
    for i,v in enumerate((a,b,c)):
        if v is None: continue
        if isinstance(v,(int,float)): n.inputs[i].default_value=v
        else: L.new(v,n.inputs[i])
    return n.outputs[0]
sep=N.new('ShaderNodeSeparateColor'); L.new(tex.outputs[0],sep.inputs[0]); geo=N.new('ShaderNodeNewGeometry'); sx=N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Position'],sx.inputs[0])
ang=math_('ABSOLUTE',math_('ARCTAN2',sx.outputs[0],math_('MULTIPLY',sx.outputs[1],-1.0)))          # 0 at the front
hot=math_('SUBTRACT',sep.outputs[0],math_('MULTIPLY',sep.outputs[2],1.6)); hot=math_('MULTIPLY',math_('SUBTRACT',hot,0.12),5.0); hot.node.use_clamp=True
isl=math_('MULTIPLY',math_('GREATER_THAN',ang,math.radians(26)),math_('LESS_THAN',ang,math.radians(62)))
em=N.new('ShaderNodeEmission'); em.inputs[0].default_value=(1,0.27,0.02,1); em.inputs[1].default_value=float(os.environ.get('LAMP','3.2'))
add=N.new('ShaderNodeMixShader'); L.new(math_('MULTIPLY',hot,isl),add.inputs[0]); L.new(bs.outputs[0],add.inputs[1]); L.new(em.outputs[0],add.inputs[2])
L.new(add.outputs[0],N['Material Output'].inputs['Surface'])
hsv=N.new('ShaderNodeHueSaturation'); hsv.inputs['Hue'].default_value=0.525;  hsv.inputs['Value'].default_value=1.0   # its teal a little bluer, as this room's steel
hz=math_('MULTIPLY',math_('SUBTRACT',sep.outputs[0],sep.outputs[2]),8.0); hz.node.use_clamp=True    # (its yellow stays yellow)
L.new(math_('SUBTRACT',0.525,math_('MULTIPLY',hz,0.025)),hsv.inputs['Hue']); L.new(math_('ADD',0.85,math_('MULTIPLY',hz,0.5)),hsv.inputs['Saturation']); L.new(math_('ADD',1.0,math_('MULTIPLY',hz,0.5)),hsv.inputs['Value']); L.new(tex.outputs[0],hsv.inputs['Color']); L.new(hsv.outputs[0],bs.inputs['Base Color'])
def mat(name,col,met,ro,emit=None,k=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*col,1); b.inputs['Metallic'].default_value=met; b.inputs['Roughness'].default_value=ro
    if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=k
    return m
steel=mat('hatch',(0.17,0.24,0.31),0.9,0.3)
n=steel.node_tree.nodes; l=steel.node_tree.links; b=n['Principled BSDF']                         # worn: its shine and colour vary over it
tc=n.new('ShaderNodeTexCoord'); no=n.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=9; no.inputs['Detail'].default_value=8; l.new(tc.outputs['Object'],no.inputs['Vector'])
mr=n.new('ShaderNodeMapRange'); mr.inputs[1].default_value=.3; mr.inputs[2].default_value=.7; mr.inputs[3].default_value=.2; mr.inputs[4].default_value=.46; l.new(no.outputs[0],mr.inputs[0]); l.new(mr.outputs[0],b.inputs['Roughness'])
dark=mat('gap',(0.01,0.015,0.02),0.5,0.6)
CY=(0.0,0.62,1.0); glow=mat('glow',(0,0,0),0,0.5,CY,float(os.environ.get('RING','4.5')))
def lathe(name,prof,m,a0=0,a1=2*math.pi,seg=256,dx=0,close=False):
    me=bpy.data.meshes.new(name); b=bmesh.new(); rows=[]
    full=abs(a1-a0-2*math.pi)<1e-6; cnt=seg if full else seg+1
    for i in range(cnt):
        a=a0+(a1-a0)*i/seg; rows.append([b.verts.new((r*math.cos(a)+dx,r*math.sin(a),z)) for r,z in prof])
    for i in range(seg):
        p,q=rows[i],rows[(i+1)%cnt]
        for j in range(len(prof)-1):
            try: b.faces.new((p[j],q[j],q[j+1],p[j+1]))
            except ValueError: pass
    if close:
        for rw in (rows[0],rows[-1]):
            lo=[b.verts.new((v.co.x,v.co.y,ZT-0.03)) for v in rw]
            for j in range(len(rw)-1): b.faces.new((rw[j],rw[j+1],lo[j+1],lo[j]))
    bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-6); bmesh.ops.recalc_face_normals(b,faces=b.faces); b.to_mesh(me); b.free()
    for p in me.polygons: p.use_smooth=True
    me.set_sharp_from_angle(angle=math.radians(30)); me.materials.append(m); ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob); return ob
z=ZT
parts=[]
# the hatch: two steel leaves that meet down the middle, a stepped ring pressed into them, their edge rounded
prof=[(0.0,z),(0.118,z),(0.1215,z-.003),(0.1285,z-.003),(0.132,z),(0.232,z),(0.236,z-.004),(0.2395,z-.005)]
for s in (-1,1): parts.append(lathe('leaf%d'%s,prof,steel,math.pi/2 if s<0 else -math.pi/2,math.pi*1.5 if s<0 else math.pi/2,128,s*0.0016,True))
parts.append(lathe('under',[(0,z-.02),(0.35,z-.02)],dark))
# the ring of light round it, in segments, and the collar it is set in
parts.append(lathe('collar',[(0.2395,z-.012),(0.2425,z-.0005),(0.2455,z),(0.2475,z-.0012),(0.2475,z-.007),(0.2905,z-.007),(0.2905,z-.0012),(0.2925,z),(0.318,z),(0.322,z-.003),(0.324,z-.012)],steel))
NS=40
for i in range(NS):
    a=2*math.pi*(i+.5)/NS; w=2*math.pi/NS*0.88/2; parts.append(lathe('seg%d'%i,[(0.2495,z-.004),(0.2885,z-.004)],glow,a-w,a+w,10))
parts.append(lathe('slot',[(0.327,z-.010),(0.342,z-.010)],glow))                                    # and the light in the slot the glass comes down into
# the floor
bpy.ops.mesh.primitive_plane_add(size=14,location=(0,2,-0.9525)); fl=bpy.context.object
fm=mat('floor',(0.02,0.045,0.075),0.0,0.27); fm.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=1.0; fl.data.materials.append(fm)
fn=fm.node_tree.nodes; fk=fm.node_tree.links; nz=fn.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=26; nz.inputs['Detail'].default_value=6; ft=fn.new('ShaderNodeTexCoord'); fk.new(ft.outputs['Object'],nz.inputs['Vector'])
bu=fn.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.12; bu.inputs['Distance'].default_value=.01; fk.new(nz.outputs[0],bu.inputs['Height']); fk.new(bu.outputs[0],fn['Principled BSDF'].inputs['Normal'])
# the room's light
def area(name,loc,at,col,e,sx,sy):
    d=bpy.data.lights.new(name,'AREA'); d.shape='RECTANGLE'; d.size=sx; d.size_y=sy; d.energy=e; d.color=col; a=bpy.data.objects.new(name,d); sc.collection.objects.link(a); a.location=loc
    a.rotation_euler=(Vector(at)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return a
c=(0,0,-.85)
area('dome',(0,.6,2.6),c,(.25,.72,1),26,1.6,1.2)            # the cyan ring in the dome
area('backL',(-1.5,2.2,.5),c,(.1,.7,1),26,.5,1.0); area('backR',(1.5,2.2,.5),c,(.1,.7,1),26,.5,1.0)   # the cyan lights on the far ribs
area('lampL',(-2.1,-.5,1.2),c,(1,.45,.12),13,.5,.5); area('lampR',(2.1,-.5,1.2),c,(1,.45,.12),13,.5,.5)  # the hanging lamps
area('front',(-.3,-3.0,.9),c,(.68,.68,1),50,2.6,1.2)          # the cool violet light from this side
area('rimL',(-2.2,-1.4,-.3),c,(.75,.3,1),12,.4,1.0)
w=bpy.data.worlds.new('w'); w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.02,.06,.13,1); w.node_tree.nodes['Background'].inputs[1].default_value=1.0; sc.world=w
# the painting's camera: level, its straight-ahead at the painting's horizon
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co
co.location=(0,-D/SC,ZT+HC/SC); co.rotation_euler=(math.pi/2,0,0); cam.sensor_fit='HORIZONTAL'; cam.sensor_width=36; cam.lens=36*K*D/PIC[0]
hor=FEET[1]-K*HC; cam.shift_x=(PIC[0]/2-FEET[0])/PIC[0]; cam.shift_y=(hor-PIC[1]/2)/PIC[0]
r=sc.render; r.resolution_x=PIC[0]*SS; r.resolution_y=PIC[1]*SS; r.resolution_percentage=100; r.use_border=True; r.use_crop_to_border=True
BX=(60,930,881,1420); r.border_min_x=BX[0]/PIC[0]; r.border_max_x=BX[2]/PIC[0]; r.border_min_y=1-BX[3]/PIC[1]; r.border_max_y=1-BX[1]/PIC[1]
r.engine='CYCLES'; cy=sc.cycles; cy.samples=SAM; cy.use_denoising=True; cy.max_bounces=6; cy.sample_clamp_indirect=6
cp=bpy.context.preferences.addons['cycles'].preferences; cp.compute_device_type='METAL'; cp.get_devices()
for d in cp.devices: d.use=True
cy.device='GPU'; sc.view_settings.view_transform='Raw'; r.image_settings.file_format='OPEN_EXR'; r.image_settings.color_depth='32'; r.image_settings.color_mode='RGBA'
def go(name,film=False): r.film_transparent=film; r.filepath=os.path.join(out,name+'.exr'); bpy.ops.render.render(write_still=True); print('done',name)
sc.view_settings.view_transform='Raw'
go('with')
for x in [o]+parts: x.hide_render=True
go('without')
for x in [o]+parts: x.hide_render=False
fl.visible_camera=False; cy.samples=32; go('base',True)
from bpy_extras.object_utils import world_to_camera_view as wc
for p in [(0,0,ZT),(.4825,0,-.95),(0,-.4825,-.95)]: q=wc(sc,co,Vector(p)); print('at',p,round(q.x*PIC[0],1),round((1-q.y)*PIC[1],1))
