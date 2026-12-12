# Renders the Cosmic Credit (the Meshy "Cosmic Credit", the game's currency) into the pictures the game draws credits with.
#
#   Blender -b --factory-startup --disable-autoexec --python tools/blender/cosmic_credit.py -- <credit.blend or .glb> <out dir> [preview]
#
# Runs in the background (no window). The credit is a hexagonal silver coin with a blue opal face and a raised credit sign.
# Meshy's back face has a broken sign, so here the front half is kept and copied round onto the back (turned 180 degrees
# about the upright axis, not mirrored, so the sign reads the right way round from behind too). That makes a spin repeat
# every half turn: the sheet is N frames over 180 degrees and loops. To make it shine, the silver is polished (its
# roughness map scaled down) and reflects a bright sky over a dark floor, and the opal glows from inside, its pink and
# cyan flecks most of all. Writes:
#   credit.webp       the credit at rest, turned a little so its edge shows, on a transparent background
#   credit_spin.webp  N frames in one row, the credit spinning about its upright axis (half a turn)
#   meta.json         the picture sizes, and the outline of the resting credit (for the glint that sweeps over it)
import bpy, bmesh, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

N = int(os.environ.get('CR_N', 16))                  # spin frames over half a turn
TURN = float(os.environ.get('CR_TURN', 16))          # the resting credit's turn about its upright axis, degrees
ELEV = float(os.environ.get('CR_ELEV', 9))           # the camera a little above it, degrees
PXU_S = float(os.environ.get('CR_PXU', 112))         # resting picture: pixels per model unit (the credit is 1.68 units tall)
PXU_N = float(os.environ.get('CR_PXU_SPIN', 104))    # spin frames
ROUGH = float(os.environ.get('CR_ROUGH', 0.5))       # the silver's roughness, as a share of Meshy's
GLOW = float(os.environ.get('CR_GLOW', 0.35))        # the opal's glow
FLECK = float(os.environ.get('CR_FLECK', 3.2))       # and its bright flecks'

if SRC.lower().endswith(".blend"): bpy.ops.wm.open_mainfile(filepath=SRC)
else:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=SRC)
ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
for o in list(bpy.data.objects):
    if o is not ob: bpy.data.objects.remove(o)
me = ob.data
me.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4)
co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
mid = (co.min(0) + co.max(0)) / 2
me.transform(Matrix.Translation(-Vector(mid.tolist())))

# the back made from the front: cut at the middle of the rim, keep the front (-Y), and a copy turned half a turn about Z
bm = bmesh.new(); bm.from_mesh(me)
bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], dist=1e-6, plane_co=(0, 0, 0), plane_no=(0, 1, 0), clear_outer=True)
dup = bmesh.ops.duplicate(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:])
bmesh.ops.rotate(bm, verts=[e for e in dup['geom'] if isinstance(e, bmesh.types.BMVert)], cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi, 3, 'Z'))
bm.to_mesh(me); bm.free()
for p in me.polygons: p.use_smooth = True
co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)
print("BOX", co.min(0).round(3), co.max(0).round(3), "VERTS", len(co))

pivot = bpy.data.objects.new("Turn", None)           # turns the credit about its upright axis
bpy.context.scene.collection.objects.link(pivot)
ob.parent = pivot

# the material: polished silver, and an opal that glows (where the paint is strongly coloured; brightest in its flecks)
mat = ob.material_slots[0].material
nt = mat.node_tree
bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
col = next(l.from_socket for l in nt.links if l.to_node == bs and l.to_socket.name == "Base Color")
rl = next(l for l in nt.links if l.to_node == bs and l.to_socket.name == "Roughness")
mul = nt.nodes.new("ShaderNodeMath"); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = ROUGH
nt.links.new(rl.from_socket, mul.inputs[0]); nt.links.new(mul.outputs[0], bs.inputs["Roughness"])
hsv = nt.nodes.new("ShaderNodeSeparateColor"); hsv.mode = 'HSV'; nt.links.new(col, hsv.inputs[0])
sat = nt.nodes.new("ShaderNodeMapRange"); sat.inputs["From Min"].default_value, sat.inputs["From Max"].default_value = 0.22, 0.45
nt.links.new(hsv.outputs[1], sat.inputs["Value"])
lum = nt.nodes.new("ShaderNodeRGBToBW"); nt.links.new(col, lum.inputs[0])
fl = nt.nodes.new("ShaderNodeMapRange"); fl.inputs["From Min"].default_value, fl.inputs["From Max"].default_value = 0.32, 0.7
nt.links.new(lum.outputs[0], fl.inputs["Value"])
fk = nt.nodes.new("ShaderNodeMath"); fk.operation = 'MULTIPLY_ADD'; fk.inputs[1].default_value = FLECK; fk.inputs[2].default_value = GLOW
nt.links.new(fl.outputs["Result"], fk.inputs[0])
st = nt.nodes.new("ShaderNodeMath"); st.operation = 'MULTIPLY'
nt.links.new(sat.outputs["Result"], st.inputs[0]); nt.links.new(fk.outputs[0], st.inputs[1])
nt.links.new(col, bs.inputs["Emission Color"])
nt.links.new(st.outputs[0], bs.inputs["Emission Strength"])

sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.device = 'GPU'
sc.cycles.samples = 24 if PREVIEW else 160
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_percentage = 100
sc.render.filter_size = 1.2
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'Medium High Contrast'
sc.view_settings.exposure = float(os.environ.get('CR_EXPOSURE', 0.0))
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
el_[0].position, el_[0].color = 0.0, (0.05, 0.07, 0.15, 1)
el_[1].position, el_[1].color = 1.0, (1.0, 1.0, 1.0, 1)
m1 = el_.new(0.45); m1.color = (0.26, 0.31, 0.46, 1)
m2 = el_.new(0.52); m2.color = (0.78, 0.84, 0.96, 1)
wl.new(ramp.outputs[0], wn["Background"].inputs[0])
wn["Background"].inputs[1].default_value = float(os.environ.get('CR_SKY', 0.9))

def light(name, size, energy, loc, color=(1, 1, 1), sy=None):
    l = bpy.data.lights.new(name, 'AREA'); l.energy, l.color = energy, color
    if sy: l.shape, l.size, l.size_y = 'RECTANGLE', size, sy
    else: l.shape, l.size = 'DISK', size
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o)
    o.location = Vector(loc); o.rotation_euler = (-o.location).to_track_quat('-Z', 'Y').to_euler()
# a long strip key from the upper left (a crisp streak on the silver), a cool rim from behind on the right, a soft front fill
light("Key", 4.0, 420, (-2.6, -3.6, 3.2), sy=0.45)
light("Rim", 3.0, 300, (3.0, 2.6, 2.4), (0.8, 0.9, 1.0), sy=0.6)
light("RimL", 2.0, 120, (-3.2, 2.2, 1.0), (0.85, 0.8, 1.0))
light("Fill", 5.0, 110, (0.6, -4.5, -0.6))

cam_d = bpy.data.cameras.new("cam"); cam_d.type = 'ORTHO'; cam_d.clip_end = 100
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
el = math.radians(ELEV)
dirv = Vector((0, -math.cos(el), math.sin(el)))      # from the credit toward the camera
right, up = Vector((1, 0, 0)), Vector((0, math.sin(el), math.cos(el)))
cam.location = dirv * 30
cam.rotation_euler = (-dirv).to_track_quat('-Z', 'Y').to_euler()
sub = co[::3]

def project(turns):                                  # picture coordinates (x right, y up, model units) of the credit at these turns
    xs, ys = [], []
    for a in np.radians(turns):
        c_, s_ = math.cos(a), math.sin(a)
        p = sub @ np.array([[c_, s_, 0], [-s_, c_, 0], [0, 0, 1]], np.float32)
        xs.append(p @ np.array(right, np.float32)); ys.append(p @ np.array(up, np.float32))
    return np.concatenate(xs), np.concatenate(ys)

def frame(turns, pxu, pad=0.03):                     # a picture centred on the credit that fits it at every one of these turns
    xs, ys = project(turns)
    hx, hy = float(np.abs(xs).max()) * (1 + pad) + 2 / pxu, float(np.abs(ys).max()) * (1 + pad) + 2 / pxu
    W, H = int(math.ceil(hx * pxu)) * 2, int(math.ceil(hy * pxu)) * 2
    cam_d.ortho_scale = max(W, H) / pxu
    sc.render.resolution_x, sc.render.resolution_y = W, H
    return W, H

def render(turns, name):
    paths = []
    for i, h in enumerate(turns):
        pivot.rotation_euler = (0, 0, math.radians(h))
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
    img.save(quality=int(os.environ.get('CR_Q', 88)))

def hull(px):                                        # convex hull of 2D points (monotone chain), anticlockwise
    pts = sorted(set(map(tuple, px.tolist())))
    def half(ps):
        h = []
        for p in ps:
            while len(h) >= 2 and (h[-1][0] - h[-2][0]) * (p[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (p[0] - h[-2][0]) <= 0: h.pop()
            h.append(p)
        return h
    lo, hi = half(pts), half(pts[::-1])
    return lo[:-1] + hi[:-1]

# the credit at rest
SW, SH = frame([TURN], PXU_S)
render([TURN], "credit.webp")
xs, ys = project([TURN])
px = np.round(np.stack([SW / 2 + xs * PXU_S, SH / 2 - ys * PXU_S], 1), 1)
H_ = hull(px)
out = [H_[0]]                                         # its outline, simplified: points at least 4 px apart
for p in H_[1:]:
    if math.dist(p, out[-1]) >= 4: out.append(p)

# the spin: half a turn, starting face on
turns = [180 * i / N for i in range(N)]
FW, FH = frame(turns, PXU_N)
render(turns, "credit_spin.webp")

meta = {"w": SW, "h": SH, "outline": out, "fw": FW, "fh": FH, "n": N, "turn": TURN, "elev": ELEV}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps({k: v for k, v in meta.items() if k != 'outline'}), "OUTLINE", len(out))
