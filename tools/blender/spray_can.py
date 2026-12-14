# Renders the Sandbox tab's spray can (the owner's Meshy "Neon Spray Can") into the pictures the bottom bar draws it with.
#
#   Blender -b --factory-startup --disable-autoexec --python tools/blender/spray_can.py -- <spray-can.blend> <out dir> [preview]
#
# Runs in the background (no window). The can stands along Z in the file, its nozzle and paint drip facing -Y. It is posed
# like the owner's spray-can picture that the tab showed before: turned so the nozzle points to the right, leaning right,
# and seen from a little above so the cap shows. The open tab turns it, still leaning, round an upright line (the owner:
# "if you drew a line straight down... rotating at an angle"), like a can on a turntable: its top swings round toward you,
# to the left, away and back. The silver reflects a bright sky over a dark floor, and two neon rims (cyan on the left, pink
# on the right) light its edges as in the picture; they stay put as it turns. Every picture shares one framing, so the still
# and the spin's first frame line up exactly. Writes:
#   can.webp       the can at rest, on a transparent background
#   can_spin.webp  N frames in one row, a full turn starting from the resting pose
#   meta.json      the picture sizes
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

N = int(os.environ.get('SC_N', 40))                  # spin frames over a full turn
HEAD = float(os.environ.get('SC_HEAD', 32))          # the turn about the can's own axis: the nozzle to the right, degrees
ELEV = float(os.environ.get('SC_ELEV', 16))          # the camera a little above, degrees
LEAN = float(os.environ.get('SC_LEAN', 25))          # leaning right, degrees
PXU_S = float(os.environ.get('SC_PXU', 130))         # resting picture: pixels per model unit (the can is 1.9 units tall)
PXU_N = float(os.environ.get('SC_PXU_SPIN', 60))     # spin frames

bpy.ops.wm.open_mainfile(filepath=SRC)
ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
for o in list(bpy.data.objects):
    if o is not ob: bpy.data.objects.remove(o)
me = ob.data
me.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4); ob.rotation_mode = 'XYZ'
co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
mid = (co.min(0) + co.max(0)) / 2
me.transform(Matrix.Translation(-Vector(mid.tolist())))
co = co - mid
for p in me.polygons: p.use_smooth = True

def empty(name, parent=None):
    e = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(e); e.rotation_mode = 'XYZ'
    if parent: e.parent = parent
    return e
turn = empty("Turn"); lean = empty("Lean", turn); head = empty("Head", lean); ob.parent = head
head.rotation_euler = (0, 0, math.radians(HEAD))     # about its own axis: the nozzle to the right
lean.rotation_euler = (0, math.radians(LEAN), 0)     # about the axis toward the camera (at -Y): the top to the right
# turn: about the upright Z, the whole leaning can

# the material: Meshy's paint, the silver a little more polished so it catches the sky
mat = ob.material_slots[0].material
nt = mat.node_tree
bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
rl = next((l for l in nt.links if l.to_node == bs and l.to_socket.name == "Roughness"), None)
if rl:
    mul = nt.nodes.new("ShaderNodeMath"); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = float(os.environ.get('SC_ROUGH', 0.7))
    nt.links.new(rl.from_socket, mul.inputs[0]); nt.links.new(mul.outputs[0], bs.inputs["Roughness"])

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
sc.view_settings.exposure = float(os.environ.get('SC_EXPOSURE', 0.1))
for o in list(bpy.data.lights): bpy.data.lights.remove(o)
for c in list(bpy.data.cameras): bpy.data.cameras.remove(c)

# the sky the silver reflects: white overhead, a pale blue horizon, a deep blue floor
world = bpy.data.worlds.new("W"); sc.world = world; world.use_nodes = True
wn = world.node_tree.nodes; wl = world.node_tree.links
tc = wn.new("ShaderNodeTexCoord"); sx = wn.new("ShaderNodeSeparateXYZ"); wl.new(tc.outputs["Generated"], sx.inputs[0])
mr = wn.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value, mr.inputs["From Max"].default_value = -1, 1
wl.new(sx.outputs[2], mr.inputs["Value"])
ramp = wn.new("ShaderNodeValToRGB"); wl.new(mr.outputs["Result"], ramp.inputs[0])
el_ = ramp.color_ramp.elements
el_[0].position, el_[0].color = 0.0, (0.04, 0.05, 0.12, 1)
el_[1].position, el_[1].color = 1.0, (1.0, 1.0, 1.0, 1)
m1 = el_.new(0.45); m1.color = (0.22, 0.27, 0.42, 1)
m2 = el_.new(0.53); m2.color = (0.8, 0.86, 0.97, 1)
wl.new(ramp.outputs[0], wn["Background"].inputs[0])
wn["Background"].inputs[1].default_value = float(os.environ.get('SC_SKY', 0.7))

def light(name, size, energy, loc, color=(1, 1, 1), sy=None):
    l = bpy.data.lights.new(name, 'AREA'); l.energy, l.color = energy, color
    if sy: l.shape, l.size, l.size_y = 'RECTANGLE', size, sy
    else: l.shape, l.size = 'DISK', size
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o)
    o.location = Vector(loc); o.rotation_euler = (-o.location).to_track_quat('-Z', 'Y').to_euler()
RIM = float(os.environ.get('SC_RIM', 2.0))
KEY = float(os.environ.get('SC_KEY', 1.0))
light("Key", 3.0, 260 * KEY, (-0.8, -3.0, 4.2), sy=0.6)                 # a soft strip from above, in front: a streak on the silver top
light("Fill", 5.0, 70, (0.8, -4.5, -0.4))
light("Cyan", 1.2, 520 * RIM, (-3.6, 0.9, 0.4), (0.2, 0.95, 1.0), sy=4.0)    # the neon rims, grazing each side from a little behind
light("Pink", 1.2, 560 * RIM, (3.6, 0.9, 0.2), (1.0, 0.18, 0.75), sy=4.0)

cam_d = bpy.data.cameras.new("cam"); cam_d.type = 'ORTHO'; cam_d.clip_end = 100
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
el = math.radians(ELEV)
dirv = Vector((0, -math.cos(el), math.sin(el)))      # from the can toward the camera
right, up = Vector((1, 0, 0)), Vector((0, math.sin(el), math.cos(el)))
cam.rotation_euler = (-dirv).to_track_quat('-Z', 'Y').to_euler()
sub = co[::7]

def project(turns):                                  # picture coordinates (x right, y up, model units) at these turns
    L = np.array(lean.matrix_basis.to_3x3(), np.float32) @ np.array(head.matrix_basis.to_3x3(), np.float32)
    xs, ys = [], []
    for a in np.radians(turns):
        c_, s_ = math.cos(a), math.sin(a)
        p = sub @ (np.array([[c_, -s_, 0], [s_, c_, 0], [0, 0, 1]], np.float32) @ L).T
        xs.append(p @ np.array(right, np.float32)); ys.append(p @ np.array(up, np.float32))
    return np.concatenate(xs), np.concatenate(ys)

xs, ys = project([-360 * i / 36 for i in range(36)])
CX, CY = float(xs.min() + xs.max()) / 2, float(ys.min() + ys.max()) / 2   # one framing for every picture: the box round all turns
HX, HY = float(xs.max() - xs.min()) / 2 * 1.04, float(ys.max() - ys.min()) / 2 * 1.04

def frame(pxu):
    W, H = int(math.ceil(HX * pxu)) * 2, int(math.ceil(HY * pxu)) * 2
    cam_d.ortho_scale = max(W, H) / pxu
    cam.location = dirv * 30 + right * CX + up * CY
    sc.render.resolution_x, sc.render.resolution_y = W, H
    return W, H

def render(turns, name):
    paths = []
    for i, h in enumerate(turns):
        turn.rotation_euler = (0, 0, math.radians(h))
        bpy.context.view_layer.update()
        p = os.path.join(OUT, f"_f{i}.png"); paths.append(p)
        sc.render.filepath = p
        bpy.ops.render.render(write_still=True)
    W, H = sc.render.resolution_x, sc.render.resolution_y
    sheet = np.zeros((H, len(paths) * W, 4), np.float32)
    for i, p in enumerate(paths):
        im = bpy.data.images.load(p)
        sheet[:, i * W:(i + 1) * W] = np.array(im.pixels[:], np.float32).reshape(H, W, 4)[::-1]
        bpy.data.images.remove(im); os.remove(p)
    img = bpy.data.images.new(name, len(paths) * W, H, alpha=True)
    img.colorspace_settings.name = 'sRGB'
    img.pixels = sheet[::-1].ravel()
    img.filepath_raw = os.path.join(OUT, name); img.file_format = 'WEBP'
    img.save(quality=int(os.environ.get('SC_Q', 86)))

SW, SH = frame(PXU_S)
render([0], "can.webp")
FW, FH = frame(PXU_N)
render([-360 * i / N for i in range(N)], "can_spin.webp")   # turning the way that brings its top round toward you first

meta = {"w": SW, "h": SH, "fw": FW, "fh": FH, "n": N, "head": HEAD, "elev": ELEV, "lean": LEAN}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
