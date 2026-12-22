# One construct, rendered from the game's own model (a GLB out of js/arena-models.js) with its own paint, for the brand
# pictures: transparent, lit white from the front with a magenta rim on one side and a cyan one on the other.
#   Blender -b --factory-startup --python tools/brand/constructs_render.py -- <glb> <out, without .png> <turn deg> <elevation deg> <size px>
import bpy, sys, math, mathutils, os
argv = sys.argv[sys.argv.index('--')+1:]; glb, out, azs, elev, size = argv[0], argv[1], [float(a) for a in argv[2].split(',')], float(argv[3]), int(argv[4])
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
bpy.ops.import_scene.gltf(filepath=glb)
meshes = [o for o in sc.objects if o.type == 'MESH']
pts = [o.matrix_world @ mathutils.Vector(c) for o in meshes for c in o.bound_box]
lo = mathutils.Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))); hi = mathutils.Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
ctr = (lo + hi) / 2; rad = (hi - lo).length / 2
print('BBOX', [round(v,3) for v in lo], [round(v,3) for v in hi])
sc.render.engine = 'CYCLES'; sc.cycles.device = 'GPU'
prefs = bpy.context.preferences.addons['cycles'].preferences; prefs.compute_device_type = 'METAL'; prefs.get_devices(); [setattr(d, 'use', True) for d in prefs.devices]
sc.cycles.samples = 160; sc.cycles.use_denoising = True; sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = size; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.05, 0.03, 0.09, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 1.0
def light(name, typ, loc, energy, color, size=1):
    d = bpy.data.lights.new(name, typ); d.energy = energy; d.color = color
    if typ == 'AREA': d.size = size
    o = bpy.data.objects.new(name, d); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (ctr - mathutils.Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
cam_d = bpy.data.cameras.new('cam'); cam_d.lens = 85; cam = bpy.data.objects.new('cam', cam_d); sc.collection.objects.link(cam); sc.camera = cam
for az in azs:
    a, e = math.radians(az), math.radians(elev)
    dirv = mathutils.Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
    dist = rad / math.tan(math.atan(18 / 85)) * 1.05
    cam.location = ctr + dirv * dist; cam.rotation_euler = (-dirv).to_track_quat('-Z', 'Y').to_euler()
    for o in [o for o in sc.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
    R = mathutils.Matrix.Rotation(a, 4, 'Z')
    light('key', 'AREA', ctr + R @ mathutils.Vector((rad*2.5, -rad*3, rad*3)), 900 * rad*rad, (1, .96, .92), rad*2)
    light('rimL', 'AREA', ctr + R @ mathutils.Vector((-rad*3, rad*2, rad*1.5)), 1400 * rad*rad, (1, .2, .75), rad*1.5)
    light('rimR', 'AREA', ctr + R @ mathutils.Vector((rad*3, rad*2.2, rad*1.2)), 1100 * rad*rad, (.25, .85, 1), rad*1.5)
    sc.render.filepath = f'{out}.png'; bpy.ops.render.render(write_still=True)
