# Renders the Silica Wall's flat picture (RIDGE in index.html): the 3D arena's model of the Meshy "Sunlit Stone Rampart", in its paint
# (the ridge.glb tools/blender/arena_models.py makes), so a smashed wall's shards look like the wall they came from. Given the Meshy
# .blend instead, it renders that, in Meshy's own paint.
#
#   Blender -b --factory-startup --disable-autoexec --python tools/blender/rampart_sprite.py -- <ridge.glb | rampart.blend> <out dir> [preview]
#
# Runs in the background (no window). The 3D arena draws the wall as the model itself (tools/blender/arena_models.py); this picture
# is what the 2D arena stands up instead, and what a smashed wall breaks into (the game cuts it into shards). So it is the rampart
# seen from the front, the side you see in a match (the slanting slabs, toward -Y in the file), from a little above (ELEV degrees),
# so the edge of its flagstone top shows. Its long way fills the picture's width, its foot on the bottom edge. Writes:
#   ridge.webp   the rampart on a transparent background, W pixels wide
import bpy, sys, math, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)
ELEV = float(os.environ.get('RIDGE_ELEV', 12))       # camera height above the floor, degrees
W = int(os.environ.get('RIDGE_W', 360))               # picture width in pixels (the game draws it about 170 px wide on a phone)

if SRC.endswith('.glb'):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=SRC)
else:
    bpy.ops.wm.open_mainfile(filepath=SRC, load_ui=False)
ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
for o in list(bpy.data.objects):
    if o is not ob: bpy.data.objects.remove(o)
ob.parent = None
me = ob.data
me.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4)
if SRC.endswith('.glb'):                             # the game's model is 1 long: made as long as the Meshy file, which the lights below were placed round
    me.transform(Matrix.Scale(1.893, 4))
    nt = ob.material_slots[0].material.node_tree     # its colour as rich as the 3D arena makes it (which raises every model's colour: POP in arena3d.mjs)
    bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); ln = bs.inputs['Base Color'].links[0]
    hs = nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = 1.5
    nt.links.new(ln.from_socket, hs.inputs['Color']); nt.links.new(hs.outputs['Color'], bs.inputs['Base Color'])
co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
lo_, hi_ = co.min(0), co.max(0)
foot = Vector(((lo_[0] + hi_[0]) / 2, (lo_[1] + hi_[1]) / 2, lo_[2]))
me.transform(Matrix.Translation(-foot)); co = co - np.array(foot, np.float32)
print("BOX", (hi_ - lo_).round(3).tolist())

sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'; prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.device = 'GPU'
sc.cycles.samples = 24 if PREVIEW else 128
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_percentage = 100
sc.render.filter_size = 1.2
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'None'; sc.view_settings.exposure = 0.4   # soft, and about as light as the wall looks in the arena (its pebbles' rims baked into its paint)
for o in list(bpy.data.lights): bpy.data.lights.remove(o)
for c in list(bpy.data.cameras): bpy.data.cameras.remove(c)
world = bpy.data.worlds.new("W"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.86, 0.9, 1.0, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.45

# the camera: orthographic, from the -Y side, ELEV degrees up; the picture just holds the rampart
el = math.radians(ELEV)
dirv = Vector((0, -math.cos(el), math.sin(el)))      # from the rampart toward the camera
up = Vector((0, math.sin(el), math.cos(el)))
xs, ys = co[:, 0], co @ np.array(up, np.float32)
x0, x1, y0, y1 = float(xs.min()), float(xs.max()), float(ys.min()), float(ys.max())
PXU = W / (x1 - x0)
H = int(math.ceil((y1 - y0) * PXU / 2)) * 2
cam_d = bpy.data.cameras.new("cam"); cam_d.type = 'ORTHO'; cam_d.ortho_scale = W / PXU; cam_d.sensor_fit = 'HORIZONTAL'; cam_d.clip_end = 100
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
cam.location = Vector(((x0 + x1) / 2, 0, 0)) + up * ((y0 + y1) / 2) + dirv * 30
cam.rotation_euler = (-dirv).to_track_quat('-Z', 'Y').to_euler()
sc.render.resolution_x, sc.render.resolution_y = W, H
print("FRAME", W, H)

def light(name, size, energy, loc, color=(1, 1, 1)):
    l = bpy.data.lights.new(name, 'AREA'); l.shape, l.size, l.energy, l.color = 'DISK', size, energy, color
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o)
    o.location = Vector(loc); o.rotation_euler = (-o.location).to_track_quat('-Z', 'Y').to_euler()
# sun from high up front left, warm, as the arena's window light falls; a cool sky fill from the right
light("Key", 3.0, 160, (-2.2, -2.6, 3.6), (1.0, 0.95, 0.86))
light("Fill", 3.0, 45, (2.8, -2.4, 1.6), (0.8, 0.88, 1.0))
light("Top", 3.0, 40, (0, 0.6, 4.0))

sc.render.image_settings.file_format = 'WEBP'
sc.render.image_settings.color_mode = 'RGBA'
sc.render.image_settings.quality = 88
sc.render.filepath = os.path.join(OUT, 'ridge.webp')
bpy.ops.render.render(write_still=True)
print("WROTE", sc.render.filepath, os.path.getsize(sc.render.filepath), "bytes")
