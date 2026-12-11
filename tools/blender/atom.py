# Renders one of the user's Meshy atom models (Carbon: the "Slate Shell Sphere") into the sheet the game draws that atom with.
#
#   Blender -b --factory-startup --python tools/blender/atom.py -- <atom.stl or .glb> <out dir> <symbol> [preview]
#
# Runs in the background (no window). A GLB keeps its own paint; an STL has none, so it gets the element's LOOK here.
# The atom is seen from a fixed three-quarter VIEW, and rolled about the line of sight in ROLL steps, the lights held
# still: frame i is the model turned 360 * i / ROLL degrees clockwise on screen. So the game can spin it as it tumbles
# and its shine stays on top, where the light is. Frame 0 is its picture at rest. Writes:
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

# how each element looks, for a model with no paint of its own: colour (linear RGB), metalness, roughness, and the
# three-quarter direction the camera looks from (model space, z up). Carbon is graphite: dark slate with a pencil-lead sheen.
LOOKS = {
    'C': dict(base=(0.07, 0.08, 0.098), metal=0.5, rough=0.32, edge=(0.34, 0.37, 0.42), view=(0.6, -0.7, 0.4)),
}
LOOK = LOOKS.get(SYM, dict(base=(0.3, 0.3, 0.32), metal=0.1, rough=0.45, edge=(0.6, 0.6, 0.62), view=(0.6, -0.7, 0.4)))

bpy.ops.wm.read_factory_settings(use_empty=True)
if SRC.lower().endswith(".stl"): bpy.ops.wm.stl_import(filepath=SRC)
else: bpy.ops.import_scene.gltf(filepath=SRC)
meshes = [o for o in bpy.data.objects if o.type == 'MESH']
pts = []
for ob in meshes:
    me = ob.data
    co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co)
    pts.append(co.reshape(-1, 3) @ np.array(ob.matrix_world.to_3x3()).T + np.array(ob.matrix_world.translation))
    for p in me.polygons: p.use_smooth = True
co = np.concatenate(pts)
lo_, hi_ = co.min(0), co.max(0)
# the ball's middle: the centre of the sphere that best fits its surface (the flakes on one side pull a box's centre off it)
A = np.c_[2 * co, np.ones(len(co))]
sol = np.linalg.lstsq(A, (co ** 2).sum(1), rcond=None)[0]
C = Vector(sol[:3].tolist()); RB = float(math.sqrt(sol[3] + sol[:3] @ sol[:3]))   # its middle, and the ball's own radius
REACH = float(np.sqrt(((co - sol[:3]) ** 2).sum(1)).max())                         # and how far the flakes reach from it
print("BOX", lo_.round(2), hi_.round(2), "CENTRE", [round(v, 2) for v in C], "RADIUS", round(RB, 2), "REACH", round(REACH, 2))

pivot = bpy.data.objects.new("Roll", None)          # rolls the atom about its middle
bpy.context.scene.collection.objects.link(pivot)
pivot.location = C
for ob in meshes:
    ob.parent = pivot
    ob.matrix_parent_inverse = Matrix.Translation(-C)

if SRC.lower().endswith(".stl"):
    mat = bpy.data.materials.new("Atom")
    mat.use_nodes = True
    nt = mat.node_tree
    for nd in list(nt.nodes): nt.nodes.remove(nd)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bs = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bs.inputs["Metallic"].default_value = LOOK['metal']
    bs.inputs["Coat Weight"].default_value = 0.35
    bs.inputs["Coat Roughness"].default_value = 0.12
    # the edges of its flakes catch the light (pointiness: convex is high), its cracks go dark (ambient occlusion)
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.5
    ramp.color_ramp.elements[0].color = (*LOOK['base'], 1)
    ramp.color_ramp.elements[1].position = 0.62
    ramp.color_ramp.elements[1].color = (*LOOK['edge'], 1)
    nt.links.new(geo.outputs["Pointiness"], ramp.inputs["Fac"])
    ao = nt.nodes.new("ShaderNodeAmbientOcclusion"); ao.inputs["Distance"].default_value = RB * 0.08
    aor = nt.nodes.new("ShaderNodeMapRange"); aor.inputs["To Min"].default_value = 0.25; aor.inputs["To Max"].default_value = 1.0
    nt.links.new(ao.outputs["AO"], aor.inputs["Value"])
    mul = nt.nodes.new("ShaderNodeMix"); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1.0
    nt.links.new(ramp.outputs["Color"], mul.inputs[6]); nt.links.new(aor.outputs["Result"], mul.inputs[7])
    nt.links.new(mul.outputs[2], bs.inputs["Base Color"])
    # a little unevenness in the sheen, like pressed graphite
    nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 6.0 / RB * 10; nz.inputs["Detail"].default_value = 6
    rr = nt.nodes.new("ShaderNodeMapRange"); rr.inputs["To Min"].default_value = LOOK['rough'] - 0.1; rr.inputs["To Max"].default_value = LOOK['rough'] + 0.14
    nt.links.new(nz.outputs["Fac"], rr.inputs["Value"]); nt.links.new(rr.outputs["Result"], bs.inputs["Roughness"])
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

world = bpy.data.worlds.new("W")
sc.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.88, 1.0, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.45

# the camera: orthographic, from the element's three-quarter view, the frame a little wider than the flakes reach
dirv = Vector(LOOK['view']).normalized()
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
