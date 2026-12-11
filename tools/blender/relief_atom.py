# Renders one of the user's Meshy atom models whose STL comes without paint, and whose look comes from its own relief,
# into the sheet the game draws that atom with. Same form as tools/blender/atom.py makes (same camera framing, lights,
# roll and files), so they drop in beside each other; this script only paints differently:
#
#   Blender -b --factory-startup --python tools/blender/relief_atom.py -- <atom.stl> <out dir> <symbol> [preview]
#
# Runs in the background (no window). Each model is a ball (radius about 25, sitting on z = 0) with sculpted detail.
# Every vertex gets its height above the best-fit sphere, and the shader colours it by that (LOOKS):
#   O   the Meshy "Azure Tempest Sphere": a band of sculpted wind swirls across its front. The grooves deep azure, the
#       plain surface a bright sky blue, the raised swirls pale, nearly white, like wind and cloud; the smooth back gets
#       thin painted wind streaks. Azure by the user's choice, though its tile is red.
#   Li  the Meshy "Crimson Circuit Sphere": a smooth ball cut into panels by thin grooves. As the user's Meshy picture
#       shows it: brushed rose-mauve metal panels, the grooves filled with a vivid glossy red (no glow, nothing molten).
# A glossy coat and a rim glow make each read as a round, shiny ball at small sizes. ATOM_BASE / ATOM_DEEP / ATOM_PALE /
# ATOM_GLOW (r,g,b in 0..1, linear) override the look's colours.
# The ball is rolled about the line of sight in ROLL steps, the lights held still: frame i is the model turned
# 360 * i / ROLL degrees clockwise on screen. Frame 0 is its picture at rest. Writes:
#   <symbol>.webp   ROLL frames in one row on a transparent background, FR x FR each
#   meta.json       frame size, and in frame pixels the ball's centre and radius (what the game rolls it about and lands it on)
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT, SYM = argv[0], argv[1], argv[2]
PREVIEW = len(argv) > 3 and argv[3] == "preview"
os.makedirs(OUT, exist_ok=True)

ROLL, FR = int(os.environ.get('ATOM_ROLL', 12)), int(os.environ.get('ATOM_FR', 192))   # roll steps, frame size in pixels

# colours are linear RGB. deep: the bottom of a groove, base: the plain surface, pale: the top of a raised bit;
# glow: how the grooves shine (and glow_k how brightly); streaks: painted wind where the surface is smooth;
# rim: the glow toward the silhouette; view: where the camera looks from ('band': at its sculpted side, lifted by lift);
# metal (optional, default 0): how metallic it is; self (optional, default 0.22): how much its own colour glows;
# edge_tint (optional): the colour a metal reflects at a glancing angle (default white); grain (optional): a fine
# grain in the sheen, as +- roughness; fill (optional): the grooves filled with a glossy colour of
# their own (fill_rough, fill_self: its roughness and how much it glows; fill_from, fill_to: how far below its
# surroundings the surface must dip to start and to be fully filled; ATOM_FILL_FROM / ATOM_FILL_TO override them;
# fill_grow: how many steps it spreads up the groove walls)
LOOKS = {
    'O': dict(deep=(0.005, 0.07, 0.42), base=(0.02, 0.32, 0.95), pale=(0.72, 0.9, 1.0), glow=(0, 0, 0), glow_k=0.0, glow_from=0.3,
              streaks=True, rim=(0.1, 0.4, 1.0), rough=0.32, coat=0.8, view='band', lift=0.3),
    'Li': dict(deep=(0.14, 0.04, 0.06), base=(0.42, 0.17, 0.2), pale=(0.55, 0.28, 0.32), glow=(0, 0, 0), glow_k=0.0, glow_from=0.1,
               streaks=False, rim=(0.08, 0.02, 0.03), rough=0.3, coat=0.0, view=(0.55, -0.7, 0.45), lift=0.0, metal=1.0, self=0.03,
               edge_tint=(0.6, 0.3, 0.36), grain=0.1, fill=(0.87, 0.012, 0.03), fill_rough=0.22, fill_self=1.0, fill_from=0.015,
               fill_to=0.05, fill_grow=3, halo=0),
    # Cl: the Meshy "Emerald Storm Orb": a smooth emerald ball with raised lightning veins across one side, pale electric green
    'Cl': dict(deep=(0.0, 0.07, 0.025), base=(0.015, 0.34, 0.09), pale=(0.78, 1.0, 0.5), glow=(0, 0, 0), glow_k=0.0, glow_from=0.3,
               streaks=False, rim=(0.15, 0.95, 0.3), rough=0.3, coat=0.8, view='band', lift=0.3),
    # F: the Meshy "Radiant Aether Orb": a smooth ball with raised spiky tendrils all round it. Fluorine's own pale
    # yellow-green, leaning yellow (its tile is olive yellow, and chlorine is the green one), the tendrils glowing near white.
    # Its plain surface sits a little under the fitted sphere (the tendrils pull the fit out), so deep is kept bright too
    'F': dict(deep=(0.34, 0.44, 0.01), base=(0.6, 0.73, 0.03), pale=(1.0, 1.0, 0.86), glow=(0, 0, 0), glow_k=0.0, glow_from=0.3,
              streaks=False, rim=(0.9, 0.95, 0.2), rough=0.3, coat=0.8, view='band', lift=0.3, self=0.3),
}
LOOK = dict(LOOKS[SYM])
for k in ('base', 'deep', 'pale', 'glow'):
    if os.environ.get('ATOM_' + k.upper()): LOOK[k] = tuple(float(v) for v in os.environ['ATOM_' + k.upper()].split(","))
rgba = lambda c: tuple(c) + (1.0,)

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.stl_import(filepath=SRC)
ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
me = ob.data
co = np.empty(len(me.vertices) * 3, np.float32)
me.vertices.foreach_get("co", co)
co = co.reshape(-1, 3).astype(np.float64)

# the best-fit sphere, and each vertex's height above it
A = np.c_[2 * co, np.ones(len(co))]
sol = np.linalg.lstsq(A, (co ** 2).sum(1), rcond=None)[0]
cen = sol[:3]
R = math.sqrt(sol[3] + (cen ** 2).sum())
d = np.sqrt(((co - cen) ** 2).sum(1)) - R
REACH = float(np.sqrt(((co - cen) ** 2).sum(1)).max())
print("SPHERE", cen.round(3), round(R, 3), "REACH", round(REACH, 3), "D pct", [round(float(np.percentile(d, p)), 3) for p in (0.5, 1, 2, 5, 25, 50, 75, 95, 99)])

# relief, 0..1: 0.5 on the sphere, 0 deep in a groove, 1 high on a raised bit
LO, HI = float(np.percentile(d, 2)), max(float(np.percentile(d, 99.5)), 0.35)   # (a smooth ball's tiny bumps aren't raised bits)
rel = np.where(d < 0, 0.5 * (1 - np.clip(d / LO, 0, 1)), 0.5 + 0.5 * np.clip(d / HI, 0, 1))
# where the sculpted detail is: how much relief there is around each point, from a blurred latitude-longitude map of
# |height|. 1 on a sculpted band, 0 where it is smooth (which gets painted wind streaks, if the look has them)
u = (co - cen) / np.linalg.norm(co - cen, axis=1, keepdims=True)
NB = 48
bx = ((np.arctan2(u[:, 1], u[:, 0]) + math.pi) / (2 * math.pi) * NB).astype(int) % NB
by = np.clip(((np.arcsin(np.clip(u[:, 2], -1, 1)) + math.pi / 2) / math.pi * NB / 2).astype(int), 0, NB // 2 - 1)
acc = np.zeros((NB // 2, NB)); cnt = np.zeros_like(acc)
np.add.at(acc, (by, bx), np.abs(d)); np.add.at(cnt, (by, bx), 1)
m = acc / np.maximum(cnt, 1)
for _ in range(3):                                # blur, wrapping round in longitude
    m = (m + np.roll(m, 1, 1) + np.roll(m, -1, 1)) / 3
    m = (m + np.r_[m[:1], m[:-1]] + np.r_[m[1:], m[-1:]]) / 3
busy = np.clip((m[by, bx] - 0.06) / 0.14, 0, 1)
BAND = (u * busy[:, None]).sum(0); BAND /= max(np.linalg.norm(BAND), 1e-9)   # which way the sculpted band faces
print("BUSY share", round(float((busy > 0.5).mean()), 3), "BAND", BAND.round(3))
# the grooves' glow: the deep part of each groove, spread a little onto its edges over the mesh (a soft halo)
glow = np.clip((d / LO - LOOK['glow_from']) / 0.4, 0, 1) * (d < 0)   # glow_from: how deep into a groove (of LO) it starts
if LOOK['glow_k'] > 0 or 'fill' in LOOK:
    ev = np.empty(len(me.edges) * 2, np.int64); me.edges.foreach_get("vertices", ev); ev = ev.reshape(-1, 2)
    deg = np.bincount(ev.ravel(), minlength=len(co)).astype(np.float64)
    g = glow.copy()
    for _ in range(int(os.environ.get('ATOM_HALO', LOOK.get('halo', 6)))):
        s = np.bincount(ev[:, 0], g[ev[:, 1]], len(co)) + np.bincount(ev[:, 1], g[ev[:, 0]], len(co))
        g = 0.5 * g + 0.5 * s / np.maximum(deg, 1)
    glow = np.maximum(glow, np.clip(g * 1.6, 0, 1))
if 'fill' in LOOK:
    # a filled groove is found by how far the surface dips below its own surroundings (the height smoothed over the mesh),
    # not below the sphere: a ball of domed panels has shallow valleys between them, deep only where they meet
    hs = d.copy()
    for _ in range(80):
        s_ = np.bincount(ev[:, 0], hs[ev[:, 1]], len(co)) + np.bincount(ev[:, 1], hs[ev[:, 0]], len(co))
        hs = 0.5 * hs + 0.5 * s_ / np.maximum(deg, 1)
    f0, f1 = float(os.environ.get('ATOM_FILL_FROM', LOOK.get('fill_from', 0.03))), float(os.environ.get('ATOM_FILL_TO', LOOK.get('fill_to', 0.08)))
    glow = np.maximum(np.clip((hs - d - f0) / (f1 - f0), 0, 1), np.clip((d / LO - 0.5) / 0.3, 0, 1))   # and the deep junctions
    gw = glow.copy()                              # fill_grow: spread the fill this many steps over the mesh, up the groove walls
    for _ in range(LOOK.get('fill_grow', 0)):
        s_ = np.bincount(ev[:, 0], gw[ev[:, 1]], len(co)) + np.bincount(ev[:, 1], gw[ev[:, 0]], len(co))
        gw = 0.5 * gw + 0.5 * s_ / np.maximum(deg, 1)
    glow = np.maximum(glow, np.clip(gw * 2.0, 0, 1))
print("GLOW share", round(float((glow > 0.5).mean()), 4))
col = np.stack([rel, busy, glow, np.ones_like(rel)], 1).astype(np.float32)
ca = me.color_attributes.new(name="relief", type='FLOAT_COLOR', domain='POINT')
ca.data.foreach_set("color", col.ravel())
for p in me.polygons: p.use_smooth = True

C, RB = Vector(cen.tolist()), R
pivot = bpy.data.objects.new("Roll", None)        # rolls the atom about its middle
bpy.context.scene.collection.objects.link(pivot)
pivot.location = Vector(cen)
ob.parent = pivot
ob.matrix_parent_inverse = Matrix.Translation(-Vector(cen))

mat = bpy.data.materials.new("Atom")
mat.use_nodes = True
nt = mat.node_tree
for nd in list(nt.nodes): nt.nodes.remove(nd)
out = nt.nodes.new("ShaderNodeOutputMaterial")
bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
at = nt.nodes.new("ShaderNodeAttribute"); at.attribute_name = "relief"
sep = nt.nodes.new("ShaderNodeSeparateColor"); nt.links.new(at.outputs["Color"], sep.inputs[0])   # R relief, G sculpted band, B groove glow
ramp = nt.nodes.new("ShaderNodeValToRGB")          # groove, surface, raised
ramp.color_ramp.interpolation = 'EASE'
e = ramp.color_ramp.elements
e[0].position, e[0].color = 0.12, rgba(LOOK['deep'])
e[1].position, e[1].color = 0.95, rgba(LOOK['pale'])
mid = e.new(0.5); mid.color = rgba(LOOK['base'])
nt.links.new(sep.outputs[0], ramp.inputs["Fac"])
paint = ramp.outputs["Color"]
if LOOK['streaks']:
    # painted wind on the smooth side: thin wavy pale streaks running round the ball, fading out on the sculpted band
    tc = nt.nodes.new("ShaderNodeTexCoord")
    wv = nt.nodes.new("ShaderNodeTexWave"); wv.wave_type = 'BANDS'; wv.bands_direction = 'Z'
    wv.inputs["Scale"].default_value = 0.045; wv.inputs["Distortion"].default_value = 9.0
    wv.inputs["Detail"].default_value = 1.5; wv.inputs["Detail Scale"].default_value = 1.2
    nt.links.new(tc.outputs["Object"], wv.inputs["Vector"])
    sk = nt.nodes.new("ShaderNodeValToRGB")
    sk.color_ramp.elements[0].position, sk.color_ramp.elements[0].color = 0.78, (0, 0, 0, 1)
    sk.color_ramp.elements[1].position, sk.color_ramp.elements[1].color = 0.97, (1, 1, 1, 1)
    nt.links.new(wv.outputs["Fac"], sk.inputs["Fac"])
    calm = nt.nodes.new("ShaderNodeMath"); calm.operation = 'SUBTRACT'; calm.inputs[0].default_value = 0.8
    nt.links.new(sep.outputs[1], calm.inputs[1])  # 0.8 where it is smooth, about 0 on the band
    calm.use_clamp = True
    amt = nt.nodes.new("ShaderNodeMath"); amt.operation = 'MULTIPLY'
    nt.links.new(sk.outputs["Color"], amt.inputs[0]); nt.links.new(calm.outputs[0], amt.inputs[1])
    pm = nt.nodes.new("ShaderNodeMix"); pm.data_type = 'RGBA'
    nt.links.new(amt.outputs[0], pm.inputs[0]); nt.links.new(paint, pm.inputs[6]); pm.inputs[7].default_value = rgba(LOOK['pale'])
    paint = pm.outputs[2]
nt.links.new(paint, bs.inputs["Base Color"])
bs.inputs["Roughness"].default_value = LOOK['rough']
bs.inputs["Metallic"].default_value = LOOK.get('metal', 0.0)
if 'edge_tint' in LOOK: bs.inputs["Specular Tint"].default_value = rgba(LOOK['edge_tint'])   # a metal's glancing reflections in its own colour, not white
if LOOK.get('grain'):                             # a fine grain in the sheen, like brushed metal
    gt = nt.nodes.new("ShaderNodeTexCoord")
    gn = nt.nodes.new("ShaderNodeTexNoise"); gn.inputs["Scale"].default_value = 3.0; gn.inputs["Detail"].default_value = 8.0
    nt.links.new(gt.outputs["Object"], gn.inputs["Vector"])
    gr = nt.nodes.new("ShaderNodeMapRange"); gr.inputs["From Min"].default_value = 0.3; gr.inputs["From Max"].default_value = 0.7
    gr.inputs["To Min"].default_value = LOOK['rough'] - LOOK['grain']; gr.inputs["To Max"].default_value = LOOK['rough'] + LOOK['grain']
    nt.links.new(gn.outputs["Fac"], gr.inputs["Value"]); nt.links.new(gr.outputs["Result"], bs.inputs["Roughness"])
bs.inputs["Coat Weight"].default_value = LOOK['coat']
bs.inputs["Coat Roughness"].default_value = 0.08
lw = nt.nodes.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.35
rim = nt.nodes.new("ShaderNodeValToRGB")           # a glow toward the silhouette, so it reads as a ball
rim.color_ramp.elements[0].position, rim.color_ramp.elements[0].color = 0.45, (0, 0, 0, 1)
rim.color_ramp.elements[1].position, rim.color_ramp.elements[1].color = 1.0, rgba(LOOK['rim'])
nt.links.new(lw.outputs["Facing"], rim.inputs["Fac"])
em = nt.nodes.new("ShaderNodeMix"); em.data_type = 'RGBA'; em.blend_type = 'ADD'; em.inputs[0].default_value = 1.0
nt.links.new(paint, em.inputs[6]); nt.links.new(rim.outputs["Color"], em.inputs[7])
SELF = LOOK.get('self', 0.22)                     # its own colour glows a little, and the rim more
emission = em.outputs[2]
if LOOK['glow_k'] > 0:                            # and the grooves shine
    gm = nt.nodes.new("ShaderNodeMix"); gm.data_type = 'RGBA'; gm.blend_type = 'ADD'
    nt.links.new(sep.outputs[2], gm.inputs[0]); nt.links.new(emission, gm.inputs[6])
    gm.inputs[7].default_value = rgba([c * LOOK['glow_k'] / SELF for c in LOOK['glow']])
    emission = gm.outputs[2]
nt.links.new(emission, bs.inputs["Emission Color"])
bs.inputs["Emission Strength"].default_value = SELF
if 'fill' in LOOK:                                # the grooves filled with a glossy colour of their own
    fb = nt.nodes.new("ShaderNodeBsdfPrincipled")
    fb.inputs["Base Color"].default_value = rgba(LOOK['fill'])
    fb.inputs["Roughness"].default_value = LOOK.get('fill_rough', 0.25)
    fb.inputs["Coat Weight"].default_value = 0.5
    fb.inputs["Emission Color"].default_value = rgba(LOOK['fill'])
    fb.inputs["Emission Strength"].default_value = LOOK.get('fill_self', 0.0)
    fm = nt.nodes.new("ShaderNodeMapRange"); fm.inputs["From Min"].default_value = 0.25; fm.inputs["From Max"].default_value = 0.55
    nt.links.new(sep.outputs[2], fm.inputs["Value"])
    mx = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(fm.outputs["Result"], mx.inputs[0]); nt.links.new(bs.outputs["BSDF"], mx.inputs[1]); nt.links.new(fb.outputs["BSDF"], mx.inputs[2])
    nt.links.new(mx.outputs[0], out.inputs["Surface"])
else:
    nt.links.new(bs.outputs["BSDF"], out.inputs["Surface"])
me.materials.append(mat)

sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for dv in prefs.devices: dv.use = True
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

# the camera: orthographic, from the look's view (or at its sculpted band from a little above), the frame a little wider
# than the bumps reach
dirv = (Vector(BAND.tolist()) + Vector((0, 0, LOOK['lift']))).normalized() if LOOK['view'] == 'band' else Vector(LOOK['view']).normalized()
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

# the same lights as tools/blender/atom.py, so the atoms look lit alike side by side
def light(name, kind_size, energy, where, color=(1, 1, 1)):   # an area light at a place given in screen terms
    L = bpy.data.lights.new(name, 'AREA'); L.shape, L.size, L.energy, L.color = 'DISK', kind_size * RB, energy * RB * RB, color
    o = bpy.data.objects.new(name, L); sc.collection.objects.link(o)
    o.location = C + (right * where[0] + up * where[1] + back * where[2]) * RB
    o.rotation_euler = (C - o.location).to_track_quat('-Z', 'Y').to_euler()
key = light("Key", 3.0, 190, (-3.2, 4.2, 4.0))                     # soft and warm-white, from the top left
fill = light("Fill", 4.0, 45, (4.0, -1.0, 3.0), (0.85, 0.92, 1.0))  # a little from the right
rim_l = light("Rim", 2.5, 260, (3.0, 3.0, -3.5), (0.75, 0.92, 1.0)) # a cool rim from behind, so it shows on the dark reveal

bpy.context.view_layer.update()                   # so the camera's matrix is current for to_px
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
