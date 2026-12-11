# Renders the Hydrogen atom (the Meshy "Luminous Crystal Orb", the H element) into the sheet the game draws it with, in
# the same form as tools/blender/atom.py makes for the other atoms (same camera framing, lights, roll and files), so it
# drops in beside them. It has its own script because its paint is its own:
#
#   Blender -b --factory-startup --python tools/blender/hydrogen_atom.py -- <hydrogen.stl> <out dir> [preview]
#
# Runs in the background (no window). The STL is a plain ball (radius about 25, sitting on z = 0; its surface varies by
# under a tenth of a unit), so all of its look is painted here, as a glowing crystal orb of clear glass with a hint of
# yellow (the user's choice): nearly clear through its middle, so a little of what is behind it shows, warming to amber
# toward its rim where you look through more of it, cut into crystal facets (3D Voronoi cells, each a slightly
# different shade) whose seams glow white, a warm light from inside that is brightest in the middle, and a few sparks
# deep in it. The paint is in the ball's own space, so it turns with the ball. H_CLEAR / H_EDGE / H_CORE / H_SEAM
# (r,g,b in 0..1, linear) change the colours, H_OPACITY how solid its middle is.
# The ball is rolled about the line of sight in ROLL steps, the lights held still: frame i is the model turned
# 360 * i / ROLL degrees clockwise on screen. Frame 0 is its picture at rest. Writes:
#   H.webp      ROLL frames in one row on a transparent background, FR x FR each
#   meta.json   frame size, and in frame pixels the ball's centre and radius (what the game rolls it about and lands it on)
# Its see-through middle makes Blender's sheet (lossless alpha) about 190 KB; the game's copy is that sheet re-encoded with a
# lossy alpha, about 75 KB:  python -c "from PIL import Image; Image.open('H.webp').save('H.webp', quality=86, alpha_quality=60, method=6)"
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

SYM = 'H'
ROLL, FR = int(os.environ.get('ATOM_ROLL', 12)), int(os.environ.get('ATOM_FR', 192))   # roll steps, frame size in pixels
rgb = lambda k, d: tuple(float(v) for v in os.environ.get(k, d).split(",")) + (1.0,)
CLEAR = rgb('H_CLEAR', '0.85,0.68,0.26')          # the glass looking straight through it: nearly clear, a hint of yellow
EDGE = rgb('H_EDGE', '0.55,0.32,0.05')            # toward its rim, through more of it: a warm amber
CORE = rgb('H_CORE', '1.0,0.86,0.5')              # the light inside: warm white
SEAM = rgb('H_SEAM', '1.0,0.96,0.78')             # the glowing seams between facets: white with a little yellow
OPACITY = float(os.environ.get('H_OPACITY', 0.72))   # its middle lets this little of what's behind it through (1: none)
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

# the paint
mat = bpy.data.materials.new("Hydrogen")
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
bs.inputs["Roughness"].default_value = 0.16
bs.inputs["Coat Weight"].default_value = 1.0
bs.inputs["Coat Roughness"].default_value = 0.03
bs.inputs["Specular IOR Level"].default_value = 0.5
tc = N("ShaderNodeTexCoord")
# a point on the ball as a unit vector from its middle (object space, so the paint turns with it)
P = N("ShaderNodeVectorMath", operation='SUBTRACT'); L(tc.outputs["Object"], P.inputs[0])
P.inputs[1].default_value = tuple(sol[:3].tolist())   # the middle, in the mesh's own coordinates (it was imported in place)
U = N("ShaderNodeVectorMath", operation='SCALE'); L(P.outputs[0], U.inputs[0]); U.inputs["Scale"].default_value = 1.0 / RB
# crystal facets: big cells, each its own shade, with seams along their edges
fac = N("ShaderNodeTexVoronoi", voronoi_dimensions='3D', feature='F1'); fac.inputs["Scale"].default_value = float(os.environ.get('H_FACETS', 1.8)); fac.inputs["Randomness"].default_value = 0.9
L(U.outputs[0], fac.inputs["Vector"])
edge = N("ShaderNodeTexVoronoi", voronoi_dimensions='3D', feature='DISTANCE_TO_EDGE'); edge.inputs["Scale"].default_value = fac.inputs["Scale"].default_value; edge.inputs["Randomness"].default_value = 0.9
L(U.outputs[0], edge.inputs["Vector"])
seam = math_('SUBTRACT', 1.0, smooth(edge.outputs["Distance"], 0.0, float(os.environ.get('H_SEAM_W', 0.035))))   # 1 on a seam
shade = N("ShaderNodeSeparateColor"); L(fac.outputs["Color"], shade.inputs[0])
tint = N("ShaderNodeMapRange"); tint.inputs["To Min"].default_value = 0.8; tint.inputs["To Max"].default_value = 1.2; L(shade.outputs[0], tint.inputs["Value"])
# sparks deep inside: small cells' middles
sp = N("ShaderNodeTexVoronoi", voronoi_dimensions='3D', feature='F1'); sp.inputs["Scale"].default_value = 9.0; L(U.outputs[0], sp.inputs["Vector"])
spark = math_('SUBTRACT', 1.0, smooth(sp.outputs["Distance"], 0.0, 0.11))
spr = N("ShaderNodeSeparateColor"); L(sp.outputs["Color"], spr.inputs[0])
spark = math_('MULTIPLY', spark, smooth(spr.outputs[1], 0.72, 0.8))   # only some cells have one
# the light inside: brightest where the ball faces you, through the middle
lw = N("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.45
facing = lw.outputs["Facing"]                      # 0 looking straight in, 1 at the rim
inner = math_('POWER', math_('SUBTRACT', 1.0, smooth(facing, 0.0, 0.55)), 2.0)
glass = mix(smooth(facing, 0.15, 0.95), CLEAR, EDGE)          # clear in the middle, amber at the rim
body = mix(1.0, glass, tint.outputs["Result"], 'MULTIPLY')    # each facet catching the light a little differently
body = mix(math_('MULTIPLY', seam, 0.5), body, SEAM)
L(body, bs.inputs["Base Color"])
glow = mix(inner, (0, 0, 0, 1), mix(1.0, CORE, tint.outputs["Result"], 'MULTIPLY'))
glow = mix(math_('MULTIPLY', seam, math_('ADD', 0.35, math_('MULTIPLY', inner, 0.65))), glow, SEAM)   # the seams glow, more toward the middle
glow = mix(spark, glow, (1, 1, 1, 1))
L(glow, bs.inputs["Emission Color"])
bs.inputs["Emission Strength"].default_value = float(os.environ.get('H_GLOW', 0.9))
# see-through: its middle lets a little of what's behind it through, its rim and seams are solid, its far side adds nothing
op = N("ShaderNodeMapRange"); op.inputs["To Min"].default_value = OPACITY; op.inputs["To Max"].default_value = 1.0; L(facing, op.inputs["Value"])
geo = N("ShaderNodeNewGeometry")
opac = math_('MULTIPLY', math_('MAXIMUM', op.outputs["Result"], seam), math_('SUBTRACT', 1.0, geo.outputs["Backfacing"]))
tr = N("ShaderNodeBsdfTransparent"); ms = N("ShaderNodeMixShader")
L(opac, ms.inputs[0]); L(tr.outputs[0], ms.inputs[1]); L(bs.outputs[0], ms.inputs[2])
L(ms.outputs[0], out.inputs[0])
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
