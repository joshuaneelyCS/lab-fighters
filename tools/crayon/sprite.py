# The Flaming Crayon's picture for the card's page: the owner's Meshy model, tip up. Blender -b --factory-startup -P tools/crayon/sprite.py -- <out.png>, then tools/crayon/pack.py
import bpy, math
from mathutils import Vector
bpy.ops.wm.open_mainfile(filepath=__import__('os').path.expanduser('~/lab-fighters/source_assets/crayon/crayon.blend'), load_ui=False, use_scripts=False)
S=bpy.context.scene; o=bpy.data.objects['Mesh_0']
for q in list(bpy.data.objects):
    if q is not o: bpy.data.objects.remove(q)
o.rotation_mode='XYZ'; o.rotation_euler=(math.radians(0),math.radians(90),math.radians(-60))   # tip up
S.render.film_transparent=True; w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.6,.8,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
def L(loc,e,c,s):
    l=bpy.data.lights.new('l','AREA'); l.energy=e; l.color=c; l.size=s; k=bpy.data.objects.new('l',l); S.collection.objects.link(k); k.location=loc; k.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
L((-2,-2.5,1.6),90,(1,.95,.9),1.2); L((2.2,.8,.6),70,(1,.45,.12),.8); L((.4,-.8,2),25,(1,.6,.2),.4)
c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=1.95; k=bpy.data.objects.new('c',c); S.collection.objects.link(k); k.location=(0,-4,0); k.rotation_euler=(math.pi/2,0,0); S.camera=k
S.render.engine='CYCLES'; S.cycles.samples=96; S.render.resolution_x=600; S.render.resolution_y=1400; S.view_settings.view_transform='Standard'
import sys; S.render.image_settings.file_format='PNG'; S.render.image_settings.color_mode='RGBA'; S.render.filepath=sys.argv[-1]; bpy.ops.render.render(write_still=True)
