# Renders the Water Bearer (the Meshy "Aqua Cub Sparkle", the 'bear' card) into the sheet the game draws it with.
#
#   Blender -b --factory-startup --python tools/blender/water_bearer.py -- <bear.stl or .glb> <out dir> [preview]
#
# Runs in the background (no window). The STL has no paint, so the bear gets a glowing water-jelly material here,
# after its card painting: deep blue inside, pale cyan at the edges, glossy highlights; and its sculpted face (the eye
# rings, the muzzle and the nose, found with a depth scan of the front of this mesh) is painted in: dark glossy eyes
# with a glint, a pale muzzle and a dark nose, so it reads as a face at sprite size. The model stands on z = 0
# facing -Y. The camera looks down at ELEV degrees above the floor (a little lower than the arena's own angle, so its
# face shows when it walks at you) and the bear is turned to
# DIRS headings: frame i faces 360 * i / DIRS degrees clockwise from straight down the screen (frame 0: walking at you,
# its face to the camera; DIRS / 2: walking away, its back to the camera). Writes:
#   water_bearer.webp  DIRS frames in one row on a transparent background, FR x FR each
#   meta.json          frame size, the floor point under the bear in each frame (where its feet stand), and its size
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

DIRS, FR, ELEV = 8, 128, int(os.environ.get('BEAR_ELEV', 46))   # headings, frame size in pixels, camera height above the floor in degrees

bpy.ops.wm.read_factory_settings(use_empty=True)
if SRC.lower().endswith(".stl"): bpy.ops.wm.stl_import(filepath=SRC)
else: bpy.ops.import_scene.gltf(filepath=SRC)
ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
me = ob.data
co = np.empty(len(me.vertices) * 3, np.float32)
me.vertices.foreach_get("co", co)
co = co.reshape(-1, 3) @ np.array(ob.matrix_world.to_3x3()).T + np.array(ob.matrix_world.translation)
lo_, hi_ = co.min(0), co.max(0)
foot = Vector(((lo_[0] + hi_[0]) / 2, (lo_[1] + hi_[1]) / 2, lo_[2]))   # the floor point under its middle
R = float(np.sqrt(((co[:, :2] - np.array(foot[:2])) ** 2).sum(1)).max())   # its reach from that point, across the floor
HT = float(hi_[2] - lo_[2])
print("BOX", lo_.round(2), hi_.round(2), "R", round(R, 2), "HT", round(HT, 2))
for p in me.polygons: p.use_smooth = True

# its face, painted from where this mesh's sculpted features are (object space: x across, -y forward, z up).
# Each is an ellipse seen from the front (x, z centre, x, z half-sizes), on the front of the head only.
EYES = [(-10.0, 27.5, 2.5, 3.2), (5.3, 26.5, 2.5, 3.1)]
MUZZLE, NOSE = (-2.8, 22.3, 6.0, 4.8), (-3.0, 24.1, 2.5, 1.7)
FRONT = -24.0                                      # only vertices this far forward (the face, not the back of the head)
loc = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", loc); loc = loc.reshape(-1, 3)
def ell(e, grow=1.0, soft=0.14):                   # 1 inside the ellipse, fading to 0 just outside it
    k = np.sqrt(((loc[:, 0] - e[0]) / (e[2] * grow)) ** 2 + ((loc[:, 2] - e[1]) / (e[3] * grow)) ** 2)
    return np.clip((1 + soft - k) / (2 * soft), 0, 1) * (loc[:, 1] < FRONT)
EYE = 1.2                                          # the eyes a little bigger than their rings, like the card's
eye = np.maximum.reduce([ell(e, EYE) for e in EYES])
glint = np.maximum.reduce([ell((e[0] - 1.0, e[1] + 1.5, 0.85, 0.95), soft=0.3) for e in EYES])   # a catch-light high in each eye
nose = ell(NOSE)
muz = ell(MUZZLE) * (1 - nose)
col = np.stack([np.maximum(eye, nose), muz, glint, np.ones_like(eye)], 1).astype(np.float32)
fa = me.color_attributes.new(name="face", type='FLOAT_COLOR', domain='POINT')
fa.data.foreach_set("color", col.ravel())
print("FACE verts", int((eye > 0.5).sum()), int((muz > 0.5).sum()), int((nose > 0.5).sum()), int((glint > 0.5).sum()))

pivot = bpy.data.objects.new("Turn", None)          # turns the bear about the floor point under it
bpy.context.scene.collection.objects.link(pivot)
pivot.location = foot
ob.parent = pivot
ob.matrix_parent_inverse = Matrix.Translation(-foot)

# water jelly: a blue body that glows brighter toward its silhouette, with a clear glossy coat
mat = bpy.data.materials.new("Jelly")
mat.use_nodes = True
nt = mat.node_tree
for nd in list(nt.nodes): nt.nodes.remove(nd)
out = nt.nodes.new("ShaderNodeOutputMaterial")
bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
BODY = (0.04, 0.36, 1.0, 1)                         # light glowing water blue, like the card painting
bs.inputs["Base Color"].default_value = BODY
bs.inputs["Roughness"].default_value = 0.18
bs.inputs["Subsurface Weight"].default_value = 0.6
bs.inputs["Subsurface Radius"].default_value = (0.6, 1.2, 2.0)
bs.inputs["Subsurface Scale"].default_value = 3.0
bs.inputs["Coat Weight"].default_value = 1.0
bs.inputs["Coat Roughness"].default_value = 0.05
lw = nt.nodes.new("ShaderNodeLayerWeight")
lw.inputs["Blend"].default_value = 0.5
ramp = nt.nodes.new("ShaderNodeValToRGB")          # facing: deep blue; edge-on: pale glowing cyan
ramp.color_ramp.elements[0].position = 0.3
ramp.color_ramp.elements[0].color = (0.02, 0.2, 0.62, 1)
ramp.color_ramp.elements[1].position = 0.95
ramp.color_ramp.elements[1].color = (0.6, 0.97, 1.0, 1)
nt.links.new(lw.outputs["Facing"], ramp.inputs["Fac"])
# the face: R dark (eyes and nose), G pale (muzzle), B a white catch-light
fc = nt.nodes.new("ShaderNodeAttribute"); fc.attribute_name = "face"
sep = nt.nodes.new("ShaderNodeSeparateColor"); nt.links.new(fc.outputs["Color"], sep.inputs[0])
def mix(fac, a, b):                                # a colour mix (inputs and outputs by index: the colour ones)
    m = nt.nodes.new("ShaderNodeMix"); m.data_type = 'RGBA'
    for v, i in ((fac, 0), (a, 6), (b, 7)):
        if isinstance(v, tuple): m.inputs[i].default_value = v if i else v[0]
        else: nt.links.new(v, m.inputs[i])
    return m.outputs[2]
base = mix(sep.outputs[1], BODY, (0.86, 0.97, 1.0, 1))      # body, then the pale muzzle
base = mix(sep.outputs[0], base, (0.004, 0.01, 0.045, 1))                    # dark eyes and nose
base = mix(sep.outputs[2], base, (1, 1, 1, 1))                               # the catch-lights
nt.links.new(base, bs.inputs["Base Color"])
glow = mix(sep.outputs[1], ramp.outputs["Color"], (0.75, 0.97, 1.0, 1))     # the muzzle glows pale
glow = mix(sep.outputs[0], glow, (0, 0, 0, 1))                               # the eyes and nose don't glow
glow = mix(sep.outputs[2], glow, (1, 1, 1, 1))                               # the catch-lights shine
nt.links.new(glow, bs.inputs["Emission Color"])
rough = nt.nodes.new("ShaderNodeMapRange"); rough.inputs["To Min"].default_value = 0.18; rough.inputs["To Max"].default_value = 0.06
nt.links.new(sep.outputs[0], rough.inputs["Value"]); nt.links.new(rough.outputs["Result"], bs.inputs["Roughness"])   # glossier eyes
sss = nt.nodes.new("ShaderNodeMapRange"); sss.inputs["To Min"].default_value = 0.6; sss.inputs["To Max"].default_value = 0.0
nt.links.new(sep.outputs[0], sss.inputs["Value"]); nt.links.new(sss.outputs["Result"], bs.inputs["Subsurface Weight"])
bs.inputs["Emission Strength"].default_value = float(os.environ.get('BEAR_GLOW', 1.0))
# a full body of water, not a thin shell: its middle is OPACITY jelly, so just a hint of the floor shows through,
# thickening to solid toward the silhouette; its far side adds nothing; the eyes and nose stay solid, the muzzle mostly
OPACITY = float(os.environ.get('BEAR_OPACITY', 0.8))
geo = nt.nodes.new("ShaderNodeNewGeometry")
op = nt.nodes.new("ShaderNodeMapRange"); op.inputs["To Min"].default_value = OPACITY; op.inputs["To Max"].default_value = 1.0
nt.links.new(lw.outputs["Facing"], op.inputs["Value"])
def math_(kind, a, b):
    m = nt.nodes.new("ShaderNodeMath"); m.operation = kind
    for v, i in ((a, 0), (b, 1)):
        if isinstance(v, float): m.inputs[i].default_value = v
        else: nt.links.new(v, m.inputs[i])
    return m.outputs[0]
solid = math_('MAXIMUM', sep.outputs[0], math_('MULTIPLY', sep.outputs[1], 0.8))
opac = math_('MAXIMUM', op.outputs["Result"], solid)
opac = math_('MULTIPLY', opac, math_('SUBTRACT', 1.0, geo.outputs["Backfacing"]))
tr = nt.nodes.new("ShaderNodeBsdfTransparent")
mix_s = nt.nodes.new("ShaderNodeMixShader")
nt.links.new(opac, mix_s.inputs[0]); nt.links.new(tr.outputs[0], mix_s.inputs[1]); nt.links.new(bs.outputs[0], mix_s.inputs[2])
nt.links.new(mix_s.outputs[0], out.inputs[0])
me.materials.clear(); me.materials.append(mat)

sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.device = 'GPU'
sc.cycles.samples = 32 if PREVIEW else 160
sc.cycles.use_denoising = True
sc.cycles.transparent_max_bounces = 16
sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = FR
sc.render.resolution_percentage = 100
sc.render.filter_size = 1.2
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'Medium High Contrast'
sc.view_settings.exposure = float(os.environ.get('BEAR_EXPOSURE', -0.2))

world = bpy.data.worlds.new("W")
sc.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.85, 1.0, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.35

# the camera: orthographic, looking down at ELEV degrees from the -Y side, so image up is the far side of the arena
el = math.radians(ELEV)
SPAN = 2 * max(R * 1.06, (R * math.sin(el) + HT * math.cos(el)) * 0.62)   # wide enough for every heading
cam_d = bpy.data.cameras.new("cam")
cam_d.type = 'ORTHO'
cam_d.ortho_scale = SPAN
cam = bpy.data.objects.new("cam", cam_d)
sc.collection.objects.link(cam)
sc.camera = cam
look = foot + Vector((0, 0, HT * 0.42))            # aim a little up the body, so the frame holds it standing at any heading
dirv = Vector((0, -math.cos(el), math.sin(el)))
cam.location = look + dirv * 300
cam.rotation_euler = (-dirv).to_track_quat('-Z', 'Y').to_euler()
cam_d.clip_end = 1000

key = bpy.data.lights.new("Key", 'AREA')           # soft light from over the camera's shoulder, and a cool rim from behind
key.shape, key.size, key.energy = 'DISK', 120, 2.6e5
ko = bpy.data.objects.new("Key", key); sc.collection.objects.link(ko)
ko.location = foot + Vector((-60, -120, 160)); ko.rotation_euler = (foot - ko.location).to_track_quat('-Z', 'Y').to_euler()
rim = bpy.data.lights.new("Rim", 'AREA')
rim.shape, rim.size, rim.energy = 'DISK', 90, 1.8e5
rim.color = (0.6, 0.85, 1.0)
ro = bpy.data.objects.new("Rim", rim); sc.collection.objects.link(ro)
ro.location = foot + Vector((40, 150, 90)); ro.rotation_euler = (foot - ro.location).to_track_quat('-Z', 'Y').to_euler()

def to_px(p):                                     # a world point to frame pixels (x right, y down)
    from bpy_extras.object_utils import world_to_camera_view
    v = world_to_camera_view(sc, cam, p)
    return [round(v.x * FR, 2), round((1 - v.y) * FR, 2)]

frames = []
for i in range(DIRS):
    # frame i walks at screen heading 90 + 360 i / DIRS degrees (canvas angles, y down: 90 is straight down the screen)
    # the model faces -Y (toward the camera): turning it by -360 i / DIRS about Z turns its face clockwise on screen
    pivot.rotation_euler = (0, 0, -2 * math.pi * i / DIRS)
    p = os.path.join(OUT, f"f_{i}.png")
    frames.append(p)
    sc.render.filepath = p
    bpy.ops.render.render(write_still=True)

sheet = np.zeros((FR, DIRS * FR, 4), np.float32)
for i, p in enumerate(frames):
    im = bpy.data.images.load(p)
    px = np.array(im.pixels[:], np.float32).reshape(FR, FR, 4)[::-1]
    sheet[:, i * FR:(i + 1) * FR] = px
    bpy.data.images.remove(im)
    os.remove(p)
img = bpy.data.images.new("sheet", DIRS * FR, FR, alpha=True)
img.colorspace_settings.name = 'sRGB'
img.pixels = sheet[::-1].ravel()
img.filepath_raw = os.path.join(OUT, "water_bearer.webp")
img.file_format = 'WEBP'
img.save(quality=90)

meta = {"dirs": DIRS, "fr": FR, "foot": to_px(foot), "px": round(FR / SPAN, 4), "r": round(R, 2), "ht": round(HT, 2)}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
