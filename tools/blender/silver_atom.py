# Renders the Silver atom (the Meshy "Liquid Chrome Orb", the Ag element) into the sheet the game draws it with, in the same
# form as tools/blender/atom.py makes for the other atoms (same framing, lights, roll and files), so it drops in beside them.
# It has its own script because chrome is all reflection: it needs a studio around it to mirror, not a plain sky.
#
#   Blender -b --factory-startup --python tools/blender/silver_atom.py -- <silver.stl> <out dir> [preview]
#
# Runs in the background (no window). The STL has no paint: a ball (radius about 24, sitting on z = 0) with raised liquid
# swirls across its front (-Y). It becomes polished liquid silver: a mirror metal, the swirls a touch glossier than the
# ball, dark down where a swirl meets the ball. What it mirrors is a studio: a dark floor, a bright horizon, a pale sky,
# and the lights' softboxes as highlights. The camera looks at the swirls from a little above and to the right; the ball
# is rolled about the line of sight in ROLL steps, the studio and lights held still: frame i is the model turned
# 360 * i / ROLL degrees clockwise on screen. Frame 0 is its picture at rest. Writes:
#   Ag.webp     ROLL frames in one row on a transparent background, FR x FR each
#   meta.json   frame size, and in frame pixels the ball's centre and radius (what the game rolls it about and lands it on)
# SILVER_TINT (r,g,b in 0..1, linear) changes the metal's colour; ATOM_EXPOSURE brightens or darkens it.
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

SYM = 'Ag'
ROLL, FR = int(os.environ.get('ATOM_ROLL', 12)), int(os.environ.get('ATOM_FR', 192))   # roll steps, frame size in pixels
TINT = tuple(float(v) for v in os.environ.get('SILVER_TINT', '0.93,0.94,0.96').split(","))
VIEW = (0.22, -1.0, 0.3)                            # where the camera looks from: at the swirls, a little above and right

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.stl_import(filepath=SRC)
meshes = [o for o in bpy.data.objects if o.type == 'MESH']
pts = []
for ob in meshes:
    me = ob.data
    co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co)
    pts.append(co.reshape(-1, 3) @ np.array(ob.matrix_world.to_3x3()).T + np.array(ob.matrix_world.translation))
    for p in me.polygons: p.use_smooth = True
co = np.concatenate(pts)
lo_, hi_ = co.min(0), co.max(0)
A = np.c_[2 * co, np.ones(len(co))]                 # the ball's middle: the centre of the sphere that best fits its surface
sol = np.linalg.lstsq(A, (co ** 2).sum(1), rcond=None)[0]
C = Vector(sol[:3].tolist()); RB = float(math.sqrt(sol[3] + sol[:3] @ sol[:3]))
REACH = float(np.sqrt(((co - sol[:3]) ** 2).sum(1)).max())
print("BOX", lo_.round(2), hi_.round(2), "CENTRE", [round(v, 2) for v in C], "RADIUS", round(RB, 2), "REACH", round(REACH, 2))

# how far each vertex stands off the ball: the swirls are raised, so they shine a little more
for ob in meshes:
    me = ob.data
    v = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", v); v = v.reshape(-1, 3)
    h = np.sqrt(((v - sol[:3]) ** 2).sum(1)) - RB
    up = np.clip(h / max(1e-6, REACH - RB), 0, 1).astype(np.float32)
    at = me.color_attributes.new(name="lift", type='FLOAT_COLOR', domain='POINT')
    at.data.foreach_set("color", np.stack([up, up, up, np.ones_like(up)], 1).ravel())

pivot = bpy.data.objects.new("Roll", None)          # rolls the atom about its middle
bpy.context.scene.collection.objects.link(pivot)
pivot.location = C
for ob in meshes:
    ob.parent = pivot
    ob.matrix_parent_inverse = Matrix.Translation(-C)

mat = bpy.data.materials.new("Silver")
mat.use_nodes = True
nt = mat.node_tree
for nd in list(nt.nodes): nt.nodes.remove(nd)
out = nt.nodes.new("ShaderNodeOutputMaterial")
bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
bs.inputs["Metallic"].default_value = 1.0
# its colour: polished silver, a shade darker down in the creases where a swirl meets the ball (ambient occlusion)
ao = nt.nodes.new("ShaderNodeAmbientOcclusion"); ao.inputs["Distance"].default_value = RB * 0.12
aor = nt.nodes.new("ShaderNodeMapRange"); aor.inputs["To Min"].default_value = 0.45; aor.inputs["To Max"].default_value = 1.0
nt.links.new(ao.outputs["AO"], aor.inputs["Value"])
mul = nt.nodes.new("ShaderNodeMix"); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1.0
mul.inputs[6].default_value = (*TINT, 1); nt.links.new(aor.outputs["Result"], mul.inputs[7])
nt.links.new(mul.outputs[2], bs.inputs["Base Color"])
# its shine: a mirror, the swirls glossiest, the ball's own surface a breath softer, unevenly, like poured metal
lift = nt.nodes.new("ShaderNodeAttribute"); lift.attribute_name = "lift"
nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 60.0 / RB; nz.inputs["Detail"].default_value = 4
rr = nt.nodes.new("ShaderNodeMapRange"); rr.inputs["To Min"].default_value = 0.06; rr.inputs["To Max"].default_value = 0.16
nt.links.new(nz.outputs["Fac"], rr.inputs["Value"])
gl = nt.nodes.new("ShaderNodeMath"); gl.operation = 'MULTIPLY_ADD'; gl.inputs[1].default_value = -0.08
nt.links.new(lift.outputs["Fac"], gl.inputs[0]); nt.links.new(rr.outputs["Result"], gl.inputs[2])
nt.links.new(gl.outputs[0], bs.inputs["Roughness"])
nt.links.new(bs.outputs[0], out.inputs[0])
for ob in meshes: ob.data.materials.clear(); ob.data.materials.append(mat)

sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.device = 'GPU'
sc.cycles.samples = 32 if PREVIEW else 192
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = FR
sc.render.resolution_percentage = 100
sc.render.filter_size = 1.2
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'Medium High Contrast'
sc.view_settings.exposure = float(os.environ.get('ATOM_EXPOSURE', 0.0))

# the studio it mirrors (unseen behind it: the film is transparent): by height, a dark floor, a bright horizon, a pale sky
world = bpy.data.worlds.new("W")
sc.world = world
world.use_nodes = True
wn = world.node_tree
bg = wn.nodes["Background"]
tc = wn.nodes.new("ShaderNodeTexCoord")
sep = wn.nodes.new("ShaderNodeSeparateXYZ"); wn.links.new(tc.outputs["Generated"], sep.inputs[0])
mr = wn.nodes.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = -1.0; mr.inputs["From Max"].default_value = 1.0
wn.links.new(sep.outputs["Z"], mr.inputs["Value"])
ramp = wn.nodes.new("ShaderNodeValToRGB"); cr = ramp.color_ramp
cr.elements[0].position, cr.elements[0].color = 0.0, (0.012, 0.014, 0.018, 1)   # straight down
cr.elements[1].position, cr.elements[1].color = 1.0, (0.32, 0.4, 0.55, 1)       # straight up
for pos, col in [(0.42, (0.05, 0.055, 0.065)), (0.5, (1.6, 1.6, 1.55)), (0.56, (0.62, 0.7, 0.82))]:   # the floor's far edge, the horizon, the low sky
    cr.elements.new(pos).color = (*col, 1)
wn.links.new(mr.outputs["Result"], ramp.inputs["Fac"])
wn.links.new(ramp.outputs["Color"], bg.inputs[0])
bg.inputs[1].default_value = 1.0

# the camera: orthographic, at the swirls, the frame a little wider than the swirls reach (as atom.py)
dirv = Vector(VIEW).normalized()
SPAN = 2 * REACH * 1.06
cam_d = bpy.data.cameras.new("cam")
cam_d.type = 'ORTHO'
cam_d.ortho_scale = SPAN
cam_d.clip_end = REACH * 40
cam = bpy.data.objects.new("cam", cam_d)
sc.collection.objects.link(cam)
sc.camera = cam
cam.location = C + dirv * REACH * 12
cam.rotation_euler = (-dirv).to_track_quat('-Z', 'Y').to_euler()
cmat = cam.rotation_euler.to_matrix()             # (not matrix_world: Blender only updates that later)
right, up, back = cmat.col[0], cmat.col[1], cmat.col[2]   # screen right, screen up, toward the camera
bpy.context.view_layer.update()

def light(name, kind_size, energy, where, color=(1, 1, 1)):   # an area light at a place given in screen terms (as atom.py)
    L = bpy.data.lights.new(name, 'AREA'); L.shape, L.size, L.energy, L.color = 'DISK', kind_size * RB, energy * RB * RB, color
    o = bpy.data.objects.new(name, L); sc.collection.objects.link(o)
    o.location = C + (right * where[0] + up * where[1] + back * where[2]) * RB
    o.rotation_euler = (C - o.location).to_track_quat('-Z', 'Y').to_euler()
key = light("Key", 3.0, 190, (-3.2, 4.2, 4.0))                     # soft and warm-white, from the top left
fill = light("Fill", 4.0, 45, (4.0, -1.0, 3.0), (0.85, 0.92, 1.0))  # a little from the right
rim = light("Rim", 3.0, 700, (4.2, 2.2, -2.4), (0.75, 0.92, 1.0))   # a cool rim from behind, so it shows on the dark reveal

def to_px(p):                                     # a world point to frame pixels (x right, y down)
    from bpy_extras.object_utils import world_to_camera_view
    v = world_to_camera_view(sc, cam, p)
    return [round(v.x * FR, 2), round((1 - v.y) * FR, 2)]

frames = []
for i in range(ROLL):
    # turning it about the line of sight by -360 i / ROLL degrees turns it clockwise on screen
    pivot.matrix_world = Matrix.Translation(C) @ Matrix.Rotation(-2 * math.pi * i / ROLL, 4, back)
    p = os.path.join(OUT, f"f_{i}.png")
    frames.append(p)
    sc.render.filepath = p
    bpy.ops.render.render(write_still=True)

sheet = np.zeros((FR, ROLL * FR, 4), np.float32)
for i, p in enumerate(frames):
    im = bpy.data.images.load(p)
    px = np.array(im.pixels[:], np.float32).reshape(FR, FR, 4)[::-1]
    sheet[:, i * FR:(i + 1) * FR] = px
    bpy.data.images.remove(im)
    if not PREVIEW: os.remove(p)
img = bpy.data.images.new("sheet", ROLL * FR, FR, alpha=True)
img.colorspace_settings.name = 'sRGB'
img.pixels = sheet[::-1].ravel()
img.filepath_raw = os.path.join(OUT, f"{SYM}.webp")
img.file_format = 'WEBP'
img.save(quality=int(os.environ.get('ATOM_Q', 86)))

meta = {"sym": SYM, "roll": ROLL, "fr": FR, "c": to_px(C), "r": round(RB / SPAN * FR, 2), "reach": round(REACH / SPAN * FR, 2)}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
