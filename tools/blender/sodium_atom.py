# Renders the Sodium atom (the Meshy "Luminous Crystal Cluster", the Na element) into the sheet the game draws it with,
# in the same form as tools/blender/atom.py makes for the other atoms (same camera framing, lights, roll and files), so
# it drops in beside them. It has its own script because its paint is its own:
#
#   Blender -b --factory-startup --python tools/blender/sodium_atom.py -- <sodium.stl or .ply> <out dir> [preview]
#
# Runs in the background (no window). The STL is one fused mesh of 7.5M triangles with no paint: a rough ball (radius
# about 21, sitting on z = 0) with salt cubes growing out of its crown. It is decimated first (the sprite is small; a
# .ply is taken as already decimated), then painted here as white crystal: the ball frosted white, cool grey down in its
# pits; the cubes clear, glossy salt crystals with a faint cool glow at their edges. The cubes are told from the ball by their flat sides: decimation leaves a flat
# side as a few big triangles and the rock as many small ones, so every big face standing off the ball's surface (a
# sphere fitted to its lower, cube-free half) starts a crystal, and the crystal spreads over the flat side it is on.
# The camera looks down on the crown from a three-quarter view; the atom is rolled about the line of sight in ROLL steps,
# the lights held still: frame i is the model turned 360 * i / ROLL degrees clockwise on screen. Frame 0 is its picture
# at rest. Writes:
#   Na.webp     ROLL frames in one row on a transparent background, FR x FR each
#   meta.json   frame size, and in frame pixels the ball's centre and radius (what the game rolls it about and lands it on)
# preview: frames 0 and 3 only, at low samples, kept as f_0.png and f_3.png.
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

SYM = 'Na'
ROLL, FR = int(os.environ.get('ATOM_ROLL', 12)), int(os.environ.get('ATOM_FR', 192))   # roll steps, frame size in pixels
KEEP = float(os.environ.get('NA_DECIMATE', 0.05))  # share of the STL's triangles kept
VIEW = (0.55, -0.65, 0.55)                          # the three-quarter view, from a little higher than atom.py's: the crown shows

bpy.ops.wm.read_factory_settings(use_empty=True)
if SRC.lower().endswith(".ply"): bpy.ops.wm.ply_import(filepath=SRC)
else: bpy.ops.wm.stl_import(filepath=SRC)
ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
bpy.context.view_layer.objects.active = ob
ob.select_set(True)
if not SRC.lower().endswith(".ply"):
    dec = ob.modifiers.new("dec", 'DECIMATE'); dec.ratio = KEEP
    bpy.ops.object.modifier_apply(modifier="dec")
me = ob.data
co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3)

# the ball: the sphere that best fits its lower half, where no cubes grow
b = co[co[:, 2] < np.percentile(co[:, 2], 45)]
sol = np.linalg.lstsq(np.c_[2 * b, np.ones(len(b))], (b ** 2).sum(1), rcond=None)[0]
C = Vector(sol[:3].tolist()); RB = float(math.sqrt(sol[3] + sol[:3] @ sol[:3]))
REACH = float(np.sqrt(((co - sol[:3]) ** 2).sum(1)).max())   # how far the cubes reach from its middle
print("FACES", len(me.polygons), "CENTRE", [round(v, 2) for v in C], "RADIUS", round(RB, 2), "REACH", round(REACH, 2))

# crystal or rock, per face
n = len(me.polygons)
cen = np.empty(n * 3, np.float32); me.polygons.foreach_get("center", cen); cen = cen.reshape(-1, 3)
area = np.empty(n, np.float32); me.polygons.foreach_get("area", area)
nrm = np.empty(n * 3, np.float32); me.polygons.foreach_get("normal", nrm); nrm = nrm.reshape(-1, 3)
off = np.linalg.norm(cen - sol[:3], axis=1) - RB    # how far each face stands off the ball's surface
BIG = np.percentile(area, float(os.environ.get('NA_BIG', 97)))
crys = (area > BIG) & (off > float(os.environ.get('NA_SEED_OFF', 0.6)))
# faces that meet along an edge
le = np.empty(len(me.loops), np.int32); me.loops.foreach_get("edge_index", le)
lt = np.empty(n, np.int32); me.polygons.foreach_get("loop_total", lt)
lf = np.repeat(np.arange(n), lt)
o = np.argsort(le, kind='stable'); le, lf = le[o], lf[o]
same = le[1:] == le[:-1]
fa, fb = lf[:-1][same], lf[1:][same]
flat = (nrm[fa] * nrm[fb]).sum(1) > math.cos(math.radians(float(os.environ.get('NA_FLAT', 9))))
fa, fb = fa[flat], fb[flat]
for _ in range(400):                               # spread each crystal over the flat side it is on
    grow = crys.copy()
    grow[fb[crys[fa]]] = True; grow[fa[crys[fb]]] = True
    if (grow == crys).all(): break
    crys = grow
print("CRYSTAL faces", int(crys.sum()), "of", n, "area share", round(float(area[crys].sum() / area.sum()), 3))

for p in me.polygons: p.use_smooth = True
bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))

pivot = bpy.data.objects.new("Roll", None)          # rolls the atom about its middle
bpy.context.scene.collection.objects.link(pivot)
pivot.location = C
ob.parent = pivot
ob.matrix_parent_inverse = Matrix.Translation(-C)

def principled(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree
    for nd in list(nt.nodes): nt.nodes.remove(nd)
    bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
    nt.links.new(bs.outputs[0], nt.nodes.new("ShaderNodeOutputMaterial").inputs[0])
    return m, nt, bs

# sodium: frosted white crystal, pits cool grey (ambient occlusion), bumps catching the light (pointiness)
rock, nt, bs = principled("Sodium")
geo = nt.nodes.new("ShaderNodeNewGeometry")
ramp = nt.nodes.new("ShaderNodeValToRGB")
ramp.color_ramp.elements[0].position = 0.46; ramp.color_ramp.elements[0].color = (0.62, 0.67, 0.74, 1)
ramp.color_ramp.elements[1].position = 0.6; ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1)
nt.links.new(geo.outputs["Pointiness"], ramp.inputs["Fac"])
ao = nt.nodes.new("ShaderNodeAmbientOcclusion"); ao.inputs["Distance"].default_value = RB * 0.08
aor = nt.nodes.new("ShaderNodeMapRange"); aor.inputs["To Min"].default_value = 0.42; aor.inputs["To Max"].default_value = 1.0
nt.links.new(ao.outputs["AO"], aor.inputs["Value"])
mul = nt.nodes.new("ShaderNodeMix"); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1.0
nt.links.new(ramp.outputs["Color"], mul.inputs[6]); nt.links.new(aor.outputs["Result"], mul.inputs[7])
nt.links.new(mul.outputs[2], bs.inputs["Base Color"])
bs.inputs["Roughness"].default_value = 0.3
bs.inputs["Subsurface Weight"].default_value = 0.35
bs.inputs["Subsurface Radius"].default_value = (1.0, 1.0, 1.2)
bs.inputs["Subsurface Scale"].default_value = RB * 0.03
bs.inputs["Coat Weight"].default_value = 0.6
bs.inputs["Coat Roughness"].default_value = 0.08

# salt: clear white crystal, glossy, with a faint cool glow at its edges
salt, nt, cs = principled("Salt")
cs.inputs["Base Color"].default_value = (0.94, 0.97, 1.0, 1)
cs.inputs["Roughness"].default_value = 0.06
cs.inputs["Transmission Weight"].default_value = float(os.environ.get('NA_CLEAR', 0.55))
cs.inputs["IOR"].default_value = 1.54              # rock salt
cs.inputs["Coat Weight"].default_value = 1.0
cs.inputs["Coat Roughness"].default_value = 0.03
lw = nt.nodes.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.4
gl = nt.nodes.new("ShaderNodeValToRGB")
gl.color_ramp.elements[0].position = 0.2; gl.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1)
gl.color_ramp.elements[1].position = 0.95; gl.color_ramp.elements[1].color = (0.82, 0.92, 1.0, 1)
nt.links.new(lw.outputs["Facing"], gl.inputs["Fac"])
nt.links.new(gl.outputs["Color"], cs.inputs["Emission Color"])
cs.inputs["Emission Strength"].default_value = float(os.environ.get('NA_GLOW', 0.5))

me.materials.clear(); me.materials.append(rock); me.materials.append(salt)
me.polygons.foreach_set("material_index", crys.astype(np.int32))
me.update()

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

world = bpy.data.worlds.new("W")
sc.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.88, 1.0, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.45

# the camera: orthographic, from the three-quarter view, the frame a little wider than the cubes reach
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
bpy.context.view_layer.update()                    # so the camera's matrix is where it was just put
cmat = cam.matrix_world.to_3x3()
right, up, back = cmat.col[0], cmat.col[1], cmat.col[2]   # screen right, screen up, toward the camera

def light(name, kind_size, energy, where, color=(1, 1, 1)):   # an area light at a place given in screen terms
    L = bpy.data.lights.new(name, 'AREA'); L.shape, L.size, L.energy, L.color = 'DISK', kind_size * RB, energy * RB * RB, color
    o = bpy.data.objects.new(name, L); sc.collection.objects.link(o)
    o.location = C + (right * where[0] + up * where[1] + back * where[2]) * RB
    o.rotation_euler = (C - o.location).to_track_quat('-Z', 'Y').to_euler()
light("Key", 3.0, 190, (-3.2, 4.2, 4.0))                     # soft and warm-white, from the top left
light("Fill", 4.0, 45, (4.0, -1.0, 3.0), (0.85, 0.92, 1.0))  # a little from the right
light("Rim", 3.0, 700, (4.2, 2.2, -2.4), (0.75, 0.92, 1.0))   # a cool rim from behind, so it shows on the dark reveal

def to_px(p):                                     # a world point to frame pixels (x right, y down)
    from bpy_extras.object_utils import world_to_camera_view
    v = world_to_camera_view(sc, cam, p)
    return [round(v.x * FR, 2), round((1 - v.y) * FR, 2)]

frames = []
for i in ([0, 3] if PREVIEW else range(ROLL)):
    # turning it about the line of sight by -360 i / ROLL degrees turns it clockwise on screen
    pivot.matrix_world = Matrix.Translation(C) @ Matrix.Rotation(-2 * math.pi * i / ROLL, 4, back)
    p = os.path.join(OUT, f"f_{i}.png")
    frames.append(p)
    sc.render.filepath = p
    bpy.ops.render.render(write_still=True)
if PREVIEW: sys.exit(0)

sheet = np.zeros((FR, ROLL * FR, 4), np.float32)
for i, p in enumerate(frames):
    im = bpy.data.images.load(p)
    sheet[:, i * FR:(i + 1) * FR] = np.array(im.pixels[:], np.float32).reshape(FR, FR, 4)[::-1]
    bpy.data.images.remove(im)
    os.remove(p)
img = bpy.data.images.new("sheet", ROLL * FR, FR, alpha=True)
img.colorspace_settings.name = 'sRGB'
img.pixels = sheet[::-1].ravel()
img.filepath_raw = os.path.join(OUT, f"{SYM}.webp")
img.file_format = 'WEBP'
img.save(quality=int(os.environ.get('ATOM_Q', 86)))

meta = {"sym": SYM, "roll": ROLL, "fr": FR, "c": to_px(C), "r": round(RB / SPAN * FR, 2), "reach": round(REACH / SPAN * FR, 2)}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
