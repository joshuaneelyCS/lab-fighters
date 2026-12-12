# Renders the Lithium Battery (the Meshy "Thunder Battery", the 'battery' card) into the picture the game draws it with.
#
#   Blender -b --factory-startup --disable-autoexec --python tools/blender/thunder_battery.py -- <battery.blend or .glb> <out dir> [preview]
#
# Runs in the background (no window). The model keeps its own Meshy paint (base colour, roughness/metal and normal
# maps); its yellow lightning bolt is made to glow a little, like the card painting's. As Meshy made it the battery
# stands along Z; here the floor point under the middle of its base is moved to the origin (where the game puts it),
# and it is turned HEAD degrees about Z so its bolt faces the camera. The camera looks down at ELEV degrees above
# the floor from the -Y side, like the laser cannon's and the mirror's. A battery never turns, so it is one frame.
# With BAT_HEADS=0,90,180,270 it renders those turns side by side instead (to find which way the bolt faces). Writes:
#   battery.webp   the battery on a transparent background, FW x FH
#   meta.json      its size, the floor point under it, and its top (the + terminal) in the picture
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

HEAD = float(os.environ.get('BAT_HEAD', 0))          # degrees the model turns about Z so its bolt faces the camera
HEADS = [float(v) for v in os.environ.get('BAT_HEADS', '').split(',') if v] or [HEAD]
ELEV = float(os.environ.get('BAT_ELEV', 50))         # camera height above the floor in degrees (as the laser cannon's)
PXU = float(os.environ.get('BAT_PXU', 72))           # picture pixels per model unit (the battery is 1.9 units tall)
GLOW = float(os.environ.get('BAT_GLOW', 1.2))        # how brightly its yellow bolt glows

if SRC.lower().endswith(".blend"): bpy.ops.wm.open_mainfile(filepath=SRC)
else:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=SRC)
ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
for o in list(bpy.data.objects):
    if o is not ob: bpy.data.objects.remove(o)
me = ob.data
me.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4)
co = np.empty(len(me.vertices) * 3, np.float32)
me.vertices.foreach_get("co", co)
co = co.reshape(-1, 3)
lo_, hi_ = co.min(0), co.max(0)
base = co[co[:, 2] < lo_[2] + 0.05 * (hi_[2] - lo_[2])]   # the foot of the can
foot = Vector(((base[:, 0].min() + base[:, 0].max()) / 2, (base[:, 1].min() + base[:, 1].max()) / 2, lo_[2]))
me.transform(Matrix.Translation(-foot))
co = co - np.array(foot, np.float32)
R = float(np.sqrt((co[:, :2] ** 2).sum(1)).max())    # its radius across the floor
HT = float(co[:, 2].max())                           # its height, to the top of the + terminal
print("BOX", lo_.round(3), hi_.round(3), "FOOT", tuple(round(v, 3) for v in foot), "R", round(R, 3), "HT", round(HT, 3))

pivot = bpy.data.objects.new("Turn", None)           # turns the battery about its foot
bpy.context.scene.collection.objects.link(pivot)
ob.parent = pivot

# its bolt glows: where the base colour is strongly yellow (red and green high, blue low), that colour is emitted too
mat = ob.material_slots[0].material
nt = mat.node_tree
bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
col = next(l.from_socket for l in nt.links if l.to_node == bs and l.to_socket.name == "Base Color")
sep = nt.nodes.new("ShaderNodeSeparateColor"); nt.links.new(col, sep.inputs[0])
mn = nt.nodes.new("ShaderNodeMath"); mn.operation = 'MINIMUM'
nt.links.new(sep.outputs[0], mn.inputs[0]); nt.links.new(sep.outputs[1], mn.inputs[1])
yel = nt.nodes.new("ShaderNodeMath"); yel.operation = 'SUBTRACT'
nt.links.new(mn.outputs[0], yel.inputs[0]); nt.links.new(sep.outputs[2], yel.inputs[1])
mask = nt.nodes.new("ShaderNodeMapRange")
mask.inputs["From Min"].default_value, mask.inputs["From Max"].default_value = 0.25, 0.5
nt.links.new(yel.outputs[0], mask.inputs["Value"])
em = nt.nodes.new("ShaderNodeMix"); em.data_type = 'RGBA'
nt.links.new(mask.outputs["Result"], em.inputs[0])
em.inputs[6].default_value = (0, 0, 0, 1)
nt.links.new(col, em.inputs[7])
nt.links.new(em.outputs[2], bs.inputs["Emission Color"])
bs.inputs["Emission Strength"].default_value = GLOW

sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.device = 'GPU'
sc.cycles.samples = 24 if PREVIEW else 128
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_percentage = 100
sc.render.filter_size = 1.2
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'Medium High Contrast'
sc.view_settings.exposure = float(os.environ.get('BAT_EXPOSURE', 0.0))
for o in list(bpy.data.lights): bpy.data.lights.remove(o)
for c in list(bpy.data.cameras): bpy.data.cameras.remove(c)

world = bpy.data.worlds.new("W")
sc.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 1.0, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.3

# the camera: orthographic, looking down at ELEV degrees from the -Y side; the picture fits the battery at any turn
el = math.radians(ELEV)
dirv = Vector((0, -math.cos(el), math.sin(el)))      # from the battery toward the camera
right, up = Vector((1, 0, 0)), Vector((0, math.sin(el), math.cos(el)))
sub = co[::5]
xs, ys = [], []
for a in np.radians(np.arange(0, 360, 15)):
    c_, s_ = math.cos(a), math.sin(a)
    p = sub @ np.array([[c_, s_, 0], [-s_, c_, 0], [0, 0, 1]], np.float32)
    xs.append(p @ np.array(right, np.float32)); ys.append(p @ np.array(up, np.float32))
xs, ys = np.concatenate(xs), np.concatenate(ys)
x0, x1 = -float(np.abs(xs).max()) * 1.04, float(np.abs(xs).max()) * 1.04   # symmetric about the foot
y0, y1 = float(ys.min()) - 0.04 * R, float(ys.max()) + 0.04 * R
FW, FH = int(math.ceil((x1 - x0) * PXU / 2)) * 2, int(math.ceil((y1 - y0) * PXU / 2)) * 2
cam_d = bpy.data.cameras.new("cam")
cam_d.type = 'ORTHO'
cam_d.ortho_scale = max(FW, FH) / PXU
cam_d.sensor_fit = 'AUTO'
cam = bpy.data.objects.new("cam", cam_d)
sc.collection.objects.link(cam)
sc.camera = cam
look = up * ((y0 + y1) / 2)
cam.location = look + dirv * 30
cam.rotation_euler = (-dirv).to_track_quat('-Z', 'Y').to_euler()
cam_d.clip_end = 100
sc.render.resolution_x, sc.render.resolution_y = FW, FH
print("FRAME", FW, FH)

def light(name, kind, size, energy, loc, color=(1, 1, 1)):
    l = bpy.data.lights.new(name, kind); l.shape, l.size, l.energy, l.color = 'DISK', size, energy, color
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o)
    o.location = Vector(loc); o.rotation_euler = (-o.location).to_track_quat('-Z', 'Y').to_euler()
# the laser cannon's studio: a soft key from over the camera, a cool rim either side from behind, a little fill from below
light("Key", 'AREA', 3.0, 120, (0, -2.6, 4.2))
light("RimL", 'AREA', 2.0, 70, (-2.6, 2.4, 2.2), (0.75, 0.88, 1.0))
light("RimR", 'AREA', 2.0, 70, (2.6, 2.4, 2.2), (0.75, 0.88, 1.0))
light("Fill", 'AREA', 3.0, 25, (0, -3.5, 0.8))

def to_px(p):                                        # a world point to picture pixels (x right, y down)
    from bpy_extras.object_utils import world_to_camera_view
    v = world_to_camera_view(sc, cam, p)
    return [round(v.x * FW, 2), round((1 - v.y) * FH, 2)]

frames = []
for i, h in enumerate(HEADS):
    pivot.rotation_euler = (0, 0, math.radians(h))
    bpy.context.view_layer.update()
    p = os.path.join(OUT, f"f_{i}.png")
    frames.append(p)
    sc.render.filepath = p
    bpy.ops.render.render(write_still=True)

N = len(frames)
sheet = np.zeros((FH, N * FW, 4), np.float32)
for i, p in enumerate(frames):
    im = bpy.data.images.load(p)
    sheet[:, i * FW:(i + 1) * FW] = np.array(im.pixels[:], np.float32).reshape(FH, FW, 4)[::-1]
    bpy.data.images.remove(im)
    os.remove(p)
img = bpy.data.images.new("sheet", N * FW, FH, alpha=True)
img.colorspace_settings.name = 'sRGB'
img.pixels = sheet[::-1].ravel()
img.filepath_raw = os.path.join(OUT, "battery.webp")
img.file_format = 'WEBP'
img.save(quality=int(os.environ.get('BAT_Q', 90)))

meta = {"fw": FW, "fh": FH, "foot": to_px(Vector((0, 0, 0))), "top": to_px(Vector((0, 0, HT))), "px": PXU, "r": round(R, 3), "ht": round(HT, 3), "head": HEADS[0]}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
