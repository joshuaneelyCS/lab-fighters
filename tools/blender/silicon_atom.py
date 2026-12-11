# Renders the Silicon atom (the Meshy "Cybernetic Orb", the Si element) into the sheet the game draws it with, in the
# same form as tools/blender/atom.py makes for the other atoms (same camera framing, lights, roll and files), so it drops
# in beside them. It has its own script because its paint is its own:
#
#   Blender -b --factory-startup --python tools/blender/silicon_atom.py -- <silicon.stl> <out dir> [preview]
#
# Runs in the background (no window). The model is a ball (radius about 25, sitting on z = 0) of angular panels with
# circuit traces sculpted into its front: narrow channels ending in little round pits (the nodes). The STL has no paint,
# so it is painted here after the user's Meshy picture: dark indigo metal panels with a rainbow thin-film sheen (like a
# silicon wafer), the traces and nodes glowing cyan, and a blue glow round its rim. The traces are found by how far the
# surface dips below its own surroundings (the height smoothed over the mesh): they are its deepest channels, deeper
# than the panel seams and the surface grain. SI_TRACE_FROM / SI_TRACE_TO: the dip (model units) where a trace starts
# and is full; SI_BODY / SI_TRACE / SI_RIM (r,g,b in 0..1, linear) change the colours.
# The ball is rolled about the line of sight in ROLL steps, the lights held still: frame i is the model turned
# 360 * i / ROLL degrees clockwise on screen. Frame 0 is its picture at rest. Writes:
#   Si.webp     ROLL frames in one row on a transparent background, FR x FR each
#   meta.json   frame size, and in frame pixels the ball's centre and radius (what the game rolls it about and lands it on)
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

SYM = 'Si'
ROLL, FR = int(os.environ.get('ATOM_ROLL', 12)), int(os.environ.get('ATOM_FR', 192))   # roll steps, frame size in pixels
rgb = lambda k, d: tuple(float(v) for v in os.environ.get(k, d).split(",")) + (1.0,)
BODY = rgb('SI_BODY', '0.016,0.02,0.085')         # the panels: dark indigo metal
TRACE = rgb('SI_TRACE', '0.02,0.9,0.85')          # the circuit traces' glow: cyan
RIM = rgb('SI_RIM', '0.05,0.3,1.0')               # the glow round its rim: blue
T0, T1 = float(os.environ.get('SI_TRACE_FROM', 0.042)), float(os.environ.get('SI_TRACE_TO', 0.058))
VIEW = (0.6, -0.7, 0.4)                           # the camera's three-quarter direction, as atom.py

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
A = np.c_[2 * co, np.ones(len(co))]
sol = np.linalg.lstsq(A, (co ** 2).sum(1), rcond=None)[0]
C = Vector(sol[:3].tolist()); RB = float(math.sqrt(sol[3] + sol[:3] @ sol[:3]))   # the ball's middle and radius
REACH = float(np.sqrt(((co - sol[:3]) ** 2).sum(1)).max())
print("CENTRE", [round(v, 2) for v in C], "RADIUS", round(RB, 2), "REACH", round(REACH, 2))

pivot = bpy.data.objects.new("Roll", None)          # rolls the atom about its middle
bpy.context.scene.collection.objects.link(pivot)
pivot.location = C
for ob in meshes:
    ob.parent = pivot
    ob.matrix_parent_inverse = Matrix.Translation(-C)


# the traces: where the surface dips below its surroundings (its height above the sphere, smoothed over the mesh)
me = meshes[0].data
ev = np.empty(len(me.edges) * 2, np.int64); me.edges.foreach_get("vertices", ev); ev = ev.reshape(-1, 2)
deg = np.bincount(ev.ravel(), minlength=len(co)).astype(np.float64)
spread = lambda v: (np.bincount(ev[:, 0], v[ev[:, 1]], len(co)) + np.bincount(ev[:, 1], v[ev[:, 0]], len(co))) / np.maximum(deg, 1)
d = np.sqrt(((co - sol[:3]) ** 2).sum(1)) - RB
hs = d.copy()
for _ in range(40): hs = 0.5 * hs + 0.5 * spread(hs)
dip = hs - d
trace = np.clip((dip - T0) / (T1 - T0), 0, 1)
for _ in range(1): trace = np.maximum(trace, np.clip(spread(trace) * 1.4, 0, 1))   # closes the little gaps along a channel
halo = trace.copy()                               # a soft glow spread a little onto the panels beside each trace
for _ in range(10): halo = 0.5 * halo + 0.5 * spread(halo)
halo = np.clip(halo * 2.2, 0, 1)
seam = np.clip((dip - 0.02) / 0.015, 0, 1) * (1 - trace)   # the shallower panel seams, a little darker
print("TRACE share", round(float((trace > 0.5).mean()), 4), "HALO", round(float((halo > 0.3).mean()), 4))
col = np.stack([trace, halo, seam, np.ones_like(trace)], 1).astype(np.float32)
ca = me.color_attributes.new(name="si", type='FLOAT_COLOR', domain='POINT')
ca.data.foreach_set("color", col.ravel())

# the paint
mat = bpy.data.materials.new("Silicon")
mat.use_nodes = True
nt = mat.node_tree
for nd in list(nt.nodes): nt.nodes.remove(nd)
N = lambda kind, **kw: (lambda n: ([setattr(n, k, v) for k, v in kw.items()], n)[1])(nt.nodes.new(kind))
L = nt.links.new
def math_(op, a, b=None, clamp=False):
    m = N("ShaderNodeMath", operation=op, use_clamp=clamp)
    for v, i in ((a, 0), (b, 1)):
        if v is None: continue
        if isinstance(v, (int, float)): m.inputs[i].default_value = v
        else: L(v, m.inputs[i])
    return m.outputs[0]
def mix(fac, a, b, blend='MIX'):                  # a colour mix (inputs by index: 0 factor, 6 and 7 the colours)
    m = N("ShaderNodeMix", data_type='RGBA', blend_type=blend)
    for v, i in ((fac, 0), (a, 6), (b, 7)):
        if isinstance(v, (int, float)): m.inputs[i].default_value = v
        elif isinstance(v, tuple): m.inputs[i].default_value = v
        else: L(v, m.inputs[i])
    return m.outputs[2]
def smooth(v, lo, hi):                             # 0 below lo, 1 above hi
    m = N("ShaderNodeMapRange", interpolation_type='SMOOTHSTEP'); m.inputs["From Min"].default_value = lo; m.inputs["From Max"].default_value = hi
    L(v, m.inputs["Value"]); return m.outputs["Result"]

out = N("ShaderNodeOutputMaterial")
bs = N("ShaderNodeBsdfPrincipled")
bs.inputs["Metallic"].default_value = 0.85
bs.inputs["Coat Weight"].default_value = 0.15
bs.inputs["Coat Roughness"].default_value = 0.05
tc = N("ShaderNodeTexCoord")
at = N("ShaderNodeAttribute"); at.attribute_name = "si"
sep = N("ShaderNodeSeparateColor"); L(at.outputs["Color"], sep.inputs[0])   # R trace, G its halo, B panel seam
tr, hl, sm = sep.outputs[0], sep.outputs[1], sep.outputs[2]
# the wafer's rainbow: a thin film whose thickness drifts over the ball in broad patches (object space: it turns with it)
nz = N("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 2.2 / RB; nz.inputs["Detail"].default_value = 2.0
L(tc.outputs["Object"], nz.inputs["Vector"])
film = N("ShaderNodeMapRange"); film.inputs["To Min"].default_value = 240.0; film.inputs["To Max"].default_value = 720.0
L(nz.outputs["Fac"], film.inputs["Value"])
if float(os.environ.get('SI_FILM', 0)) > 0:      # a real thin film too (it hazes the whole ball with sky: off unless asked)
    L(film.outputs["Result"], bs.inputs["Thin Film Thickness"]); bs.inputs["Thin Film IOR"].default_value = float(os.environ['SI_FILM'])
rough = N("ShaderNodeMapRange"); rough.inputs["To Min"].default_value = 0.16; rough.inputs["To Max"].default_value = 0.3
nz2 = N("ShaderNodeTexNoise"); nz2.inputs["Scale"].default_value = 9.0 / RB; L(tc.outputs["Object"], nz2.inputs["Vector"]); L(nz2.outputs["Fac"], rough.inputs["Value"])
L(rough.outputs["Result"], bs.inputs["Roughness"])
# angular facets, as in the user's picture: each Voronoi cell of the ball tilts its surface a little its own way
# (the tilt is made in the ball's own space and turned into the world's, so it rolls with the ball)
P = N("ShaderNodeVectorMath", operation='SUBTRACT'); L(tc.outputs["Object"], P.inputs[0]); P.inputs[1].default_value = tuple(sol[:3].tolist())
U = N("ShaderNodeVectorMath", operation='SCALE'); L(P.outputs[0], U.inputs[0]); U.inputs["Scale"].default_value = 1.0 / RB
cell = N("ShaderNodeTexVoronoi", voronoi_dimensions='3D', feature='F1'); cell.inputs["Scale"].default_value = float(os.environ.get('SI_FACETS', 1.7)); L(U.outputs[0], cell.inputs["Vector"])
tilt = N("ShaderNodeVectorMath", operation='SUBTRACT'); L(cell.outputs["Color"], tilt.inputs[0]); tilt.inputs[1].default_value = (0.5, 0.5, 0.5)
tilt2 = N("ShaderNodeVectorMath", operation='SCALE'); L(tilt.outputs[0], tilt2.inputs[0]); tilt2.inputs["Scale"].default_value = float(os.environ.get('SI_TILT', 0.35))
vt = N("ShaderNodeVectorTransform", vector_type='VECTOR', convert_from='OBJECT', convert_to='WORLD'); L(tilt2.outputs[0], vt.inputs[0])
geo = N("ShaderNodeNewGeometry")
nn = N("ShaderNodeVectorMath", operation='ADD'); L(geo.outputs["Normal"], nn.inputs[0]); L(vt.outputs[0], nn.inputs[1])
nrm = N("ShaderNodeVectorMath", operation='NORMALIZE'); L(nn.outputs[0], nrm.inputs[0])
L(nrm.outputs[0], bs.inputs["Normal"]); L(nrm.outputs[0], bs.inputs["Coat Normal"])
# the wafer's rainbow, painted in: broad patches whose hue runs across them and shifts toward the rim
cs = N("ShaderNodeSeparateColor"); L(cell.outputs["Color"], cs.inputs[0])
lwf = N("ShaderNodeLayerWeight"); lwf.inputs["Blend"].default_value = 0.5
sweep = N("ShaderNodeVectorMath", operation='DOT_PRODUCT'); L(U.outputs[0], sweep.inputs[0]); sweep.inputs[1].default_value = (0.55, -0.35, 0.75)   # a line across the ball
hue = math_('FRACT', math_('ADD', math_('MULTIPLY', sweep.outputs["Value"], 2.6), math_('ADD', math_('MULTIPLY', lwf.outputs["Facing"], 0.5), cs.outputs[1])))   # streaks of spectrum across each facet
hsv = N("ShaderNodeCombineColor", mode='HSV'); L(hue, hsv.inputs[0]); hsv.inputs[1].default_value = 0.75; hsv.inputs[2].default_value = 0.42   # dim: a tint on the dark metal, not a paint over it
patch = math_('MULTIPLY', smooth(cs.outputs[2], 0.55, 0.85), float(os.environ.get('SI_RAINBOW', 0.5)))   # some facets shimmer more than others
body = mix(patch, BODY, hsv.outputs[0])
body = mix(math_('MULTIPLY', sm, 0.6), body, (0.004, 0.005, 0.015, 1))      # the seams darker
body = mix(tr, body, TRACE)                                                 # the traces lit cyan
L(body, bs.inputs["Base Color"])
# glow: the traces bright, their halo faint, and a blue rim toward the silhouette
lw = N("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.35
rim = math_('POWER', smooth(lw.outputs["Facing"], 0.4, 1.0), 1.6)
glow = mix(rim, (0, 0, 0, 1), RIM)
glow = mix(math_('MAXIMUM', tr, math_('MULTIPLY', hl, 0.22)), glow, TRACE)
L(glow, bs.inputs["Emission Color"])
st = math_('ADD', math_('MULTIPLY', tr, float(os.environ.get('SI_GLOW', 4.0))), math_('ADD', math_('MULTIPLY', hl, 0.9), math_('MULTIPLY', rim, 2.4)))
L(st, bs.inputs["Emission Strength"])
L(bs.outputs[0], out.inputs[0])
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
sc.cycles.transparent_max_bounces = 16
sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = FR
sc.render.resolution_percentage = 100
sc.render.filter_size = 1.2
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'Medium High Contrast'
sc.view_settings.exposure = float(os.environ.get('ATOM_EXPOSURE', 0.0))

world = bpy.data.worlds.new("W")
sc.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.88, 1.0, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.45

# the camera and lights: exactly atom.py's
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
bpy.context.view_layer.update()
cmat = cam.rotation_euler.to_matrix()             # screen right, screen up, toward the camera
right, up, back = cmat.col[0], cmat.col[1], cmat.col[2]

def light(name, kind_size, energy, where, color=(1, 1, 1)):   # an area light at a place given in screen terms
    Lt = bpy.data.lights.new(name, 'AREA'); Lt.shape, Lt.size, Lt.energy, Lt.color = 'DISK', kind_size * RB, energy * RB * RB, color
    o = bpy.data.objects.new(name, Lt); sc.collection.objects.link(o)
    o.location = C + (right * where[0] + up * where[1] + back * where[2]) * RB
    o.rotation_euler = (C - o.location).to_track_quat('-Z', 'Y').to_euler()
light("Key", 3.0, 190, (-3.2, 4.2, 4.0))
light("Fill", 4.0, 45, (4.0, -1.0, 3.0), (0.85, 0.92, 1.0))
light("Rim", 3.0, 700, (4.2, 2.2, -2.4), (0.75, 0.92, 1.0))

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

bpy.context.view_layer.update()
meta = {"sym": SYM, "roll": ROLL, "fr": FR, "c": to_px(C), "r": round(RB / SPAN * FR, 2), "reach": round(REACH / SPAN * FR, 2)}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
