# Renders the Mirror (the Meshy "Industrial Mirror", the 'mirror' card) into the sheet the game draws it with in the arena.
#
#   Blender -b --factory-startup --disable-autoexec --python tools/blender/industrial_mirror.py -- <mirror.blend or .glb> <out dir> [preview]
#
# Runs in the background (no window). The model keeps its own Meshy paint: a riveted steel frame on two feet, and a
# glass face painted with its own reflections. As Meshy made it the face looks along -Y with Z up. Here the floor point
# under the middle of the face is moved to the origin (where the game puts the mirror, on the line beams bounce off).
# The camera looks down at ELEV degrees above the floor from the -Y side, like the laser cannon's, so the face looks
# at you. The game turns a mirror up to TURN degrees either way; frame i is the mirror turned so its face line runs at
# STEP * i degrees clockwise on screen (the model turns a little further, since the floor is seen at a slant).
# A mirror turned the other way is the same frame flipped left to right (the model and the lights are symmetric).
# The glass is made a little metallic so it catches a soft studio as it turns. Writes:
#   mirror.webp   N frames in one row on a transparent background, FW x FH each
#   meta.json     frame size, the floor point under the face in a frame, where the face line's right end is in each frame,
#                 each frame's top edge, and the glass's four corners in each frame (top left first, clockwise)
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

STEP = float(os.environ.get('MIRROR_STEP', 5))       # degrees between frames, on screen
TURN = float(os.environ.get('MIRROR_TURN', 70))      # the most the game turns a mirror either way (CARDS.mirror.turn)
N = int(round(TURN / STEP)) + 1
ELEV = float(os.environ.get('MIRROR_ELEV', 50))      # camera height above the floor in degrees (as the laser cannon's)
PXU = float(os.environ.get('MIRROR_PXU', 96))        # frame pixels per model unit (the face is 1.64 units wide)
SHINE = float(os.environ.get('MIRROR_SHINE', 0.45))  # how metallic the glass is made, so it catches the studio
ONLY = [int(v) for v in os.environ.get('MIRROR_ONLY', '').split(',') if v]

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
nP = len(me.polygons)
cen = np.empty(nP * 3, np.float32); me.polygons.foreach_get("center", cen); cen = cen.reshape(-1, 3)
nor = np.empty(nP * 3, np.float32); me.polygons.foreach_get("normal", nor); nor = nor.reshape(-1, 3)
mid = (lo_ + hi_) / 2
face = (nor[:, 1] < -0.9) & (np.abs(cen[:, 0] - mid[0]) < 0.35 * (hi_[0] - lo_[0])) & (np.abs(cen[:, 2] - mid[2]) < 0.3 * (hi_[2] - lo_[2]))
FACEY = float(np.median(cen[face, 1]))               # the glass, facing -Y
gl = cen[(nor[:, 1] < -0.9) & (np.abs(cen[:, 1] - FACEY) < 0.005)]
GX0, GX1 = np.percentile(gl[:, 0], [1, 99]); GZ0, GZ1 = np.percentile(gl[:, 2], [1, 99])   # its rectangle (corners chamfered), for the game's cracks
band = co[np.abs(co[:, 2] - mid[2]) < 0.3 * (hi_[2] - lo_[2])]   # the frame at the glass's height (not the feet)
W = float(band[:, 0].max() - band[:, 0].min())       # the face's width, frame and all: the game's mirror width
foot = Vector(((band[:, 0].min() + band[:, 0].max()) / 2, FACEY, lo_[2]))
me.transform(Matrix.Translation(-foot))
co = co - np.array(foot, np.float32)
R = float(np.sqrt((co[:, :2] ** 2).sum(1)).max())
HT = float(co[:, 2].max())
GLASS = [Vector((float(x) - foot.x, 0, float(z) - foot.z)) for x, z in ((GX0, GZ1), (GX1, GZ1), (GX1, GZ0), (GX0, GZ0))]   # top left, top right, bottom right, bottom left
print("GLASS", [tuple(round(v, 3) for v in g) for g in GLASS])
print("BOX", lo_.round(3), hi_.round(3), "FOOT", tuple(round(v, 3) for v in foot), "W", round(W, 3), "R", round(R, 3), "HT", round(HT, 3))

pivot = bpy.data.objects.new("Turn", None)           # turns the mirror about the floor point under its face
bpy.context.scene.collection.objects.link(pivot)
ob.parent = pivot

# the glass: keep its painted reflections, but make it a little metallic and glossier, so it catches the studio as it turns.
# The glass is where the paint says not metal and very smooth; the steel frame keeps its own maps
mat = ob.material_slots[0].material
nt = mat.node_tree
bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
def src(name): return next(l.from_socket for l in nt.links if l.to_node == bs and l.to_socket.name == name)
metal, rough = src("Metallic"), src("Roughness")
glass = nt.nodes.new("ShaderNodeMapRange")           # 1 on the glass (roughness under ~0.12), 0 on the steel
glass.inputs["From Min"].default_value, glass.inputs["From Max"].default_value = 0.16, 0.11
nt.links.new(rough, glass.inputs["Value"])
gm = nt.nodes.new("ShaderNodeMath"); gm.operation = 'MULTIPLY'; gm.inputs[1].default_value = SHINE
nt.links.new(glass.outputs["Result"], gm.inputs[0])
mm = nt.nodes.new("ShaderNodeMath"); mm.operation = 'MAXIMUM'
nt.links.new(metal, mm.inputs[0]); nt.links.new(gm.outputs[0], mm.inputs[1])
nt.links.new(mm.outputs[0], bs.inputs["Metallic"])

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
sc.view_settings.exposure = float(os.environ.get('MIRROR_EXPOSURE', 0.0))
for o in list(bpy.data.lights): bpy.data.lights.remove(o)
for c in list(bpy.data.cameras): bpy.data.cameras.remove(c)

# a soft studio for the glass to reflect: the arena's pale floor below the horizon, a bright band at it, a cool sky above.
# The glass faces the camera, which looks down at it, so mostly it shows the floor behind you; turned, it sweeps the band
world = bpy.data.worlds.new("W")
sc.world = world
world.use_nodes = True
wn = world.node_tree
bg = wn.nodes["Background"]
tc = wn.nodes.new("ShaderNodeTexCoord")
sp = wn.nodes.new("ShaderNodeSeparateXYZ"); wn.links.new(tc.outputs["Generated"], sp.inputs[0])
ramp = wn.nodes.new("ShaderNodeValToRGB"); wn.links.new(sp.outputs["Z"], ramp.inputs[0])
el_ = ramp.color_ramp.elements
el_[0].position, el_[0].color = 0.0, (0.55, 0.6, 0.64, 1)      # the floor, far below
el_[1].position, el_[1].color = 1.0, (0.5, 0.62, 0.8, 1)       # the sky overhead
for p, c in [(0.4, (0.78, 0.82, 0.85, 1)), (0.49, (1.0, 1.0, 1.0, 1)), (0.52, (1.5, 1.5, 1.45, 1)), (0.56, (0.75, 0.84, 0.95, 1))]:
    e = el_.new(p); e.color = c
wn.links.new(ramp.outputs["Color"], bg.inputs[0])
bg.inputs[1].default_value = float(os.environ.get('MIRROR_WORLD', 0.55))
# the lights and camera don't see the world directly (the background is transparent), only the glass and steel do

# the camera: orthographic, looking down at ELEV degrees from the -Y side. The frame fits the mirror at every turn
el = math.radians(ELEV)
dirv = Vector((0, -math.cos(el), math.sin(el)))      # from the mirror toward the camera
right, up = Vector((1, 0, 0)), Vector((0, math.sin(el), math.cos(el)))

def theta(a):                                        # the model's turn for a face line at a degrees on screen
    return math.atan(math.tan(math.radians(a)) / math.sin(el)) if a < 89.9 else math.pi / 2

sub = co[::5]
xs, ys = [], []
for i in range(N):
    for sg in (1, -1):
        t = -sg * theta(STEP * i)
        c_, s_ = math.cos(t), math.sin(t)
        p = sub @ np.array([[c_, s_, 0], [-s_, c_, 0], [0, 0, 1]], np.float32)
        xs.append(p @ np.array(right, np.float32)); ys.append(p @ np.array(up, np.float32))
xs, ys = np.concatenate(xs), np.concatenate(ys)
x0, x1 = -float(np.abs(xs).max()) * 1.04, float(np.abs(xs).max()) * 1.04   # symmetric, so a flipped frame keeps its foot
y0, y1 = float(ys.min()) - 0.03 * R, float(ys.max()) + 0.03 * R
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
print("FRAME", FW, FH, "N", N)

def light(name, size, energy, loc, color=(1, 1, 1)):
    l = bpy.data.lights.new(name, 'AREA'); l.shape, l.size, l.energy, l.color = 'DISK', size, energy, color
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o)
    o.location = Vector(loc); o.rotation_euler = (Vector((0, 0, 0.9)) - o.location).to_track_quat('-Z', 'Y').to_euler()
# as the laser cannon's: a soft key from over the camera, a cool rim either side from behind, a little fill from below
# the camera; all mirror-symmetric in x, so a flipped frame is lit the same way
K = float(os.environ.get('MIRROR_KEY', 1.0))
light("Key", 3.0, 120 * K, (0, -2.6, 4.2))
light("RimL", 2.0, 70, (-2.6, 2.4, 2.2), (0.75, 0.88, 1.0))
light("RimR", 2.0, 70, (2.6, 2.4, 2.2), (0.75, 0.88, 1.0))
light("Fill", 3.0, 25, (0, -3.5, 0.8))

def to_px(p):                                        # a world point to frame pixels (x right, y down)
    from bpy_extras.object_utils import world_to_camera_view
    v = world_to_camera_view(sc, cam, p)
    return [round(v.x * FW, 2), round((1 - v.y) * FH, 2)]

frames, ends, glass, idx = [], [], [], (ONLY or range(N))
for i in idx:
    # turning the model by -t about Z turns it clockwise on screen: its right end comes toward you (down the screen)
    t = theta(STEP * i)
    pivot.rotation_euler = (0, 0, -t)
    bpy.context.view_layer.update()
    ends.append(to_px(Matrix.Rotation(-t, 4, 'Z') @ Vector((W / 2, 0, 0))))
    glass.append([to_px(Matrix.Rotation(-t, 4, 'Z') @ g) for g in GLASS])
    p = os.path.join(OUT, f"f_{i}.png")
    frames.append(p)
    sc.render.filepath = p
    bpy.ops.render.render(write_still=True)

n = len(frames)
sheet = np.zeros((FH, n * FW, 4), np.float32)
tops = []
for i, p in enumerate(frames):
    im = bpy.data.images.load(p)
    px = np.array(im.pixels[:], np.float32).reshape(FH, FW, 4)[::-1]
    sheet[:, i * FW:(i + 1) * FW] = px
    tops.append(int(np.argmax((px[:, :, 3] > 0.5).any(1))))   # its top edge in the frame (pixels), for what the game puts above it
    bpy.data.images.remove(im)
    if not PREVIEW: os.remove(p)
img = bpy.data.images.new("sheet", n * FW, FH, alpha=True)
img.colorspace_settings.name = 'sRGB'
img.pixels = sheet[::-1].ravel()
img.filepath_raw = os.path.join(OUT, "mirror.webp")
img.file_format = 'WEBP'
img.save(quality=int(os.environ.get('MIRROR_Q', 88)))

meta = {"n": n, "step": STEP, "fw": FW, "fh": FH, "foot": to_px(Vector((0, 0, 0))), "px": PXU, "w": round(W, 4), "end": ends, "top": tops, "glass": glass}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
