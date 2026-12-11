# Renders the Bouncy Bomb (the Meshy "Cracked Cheer Bomb") into the rolling sprite sheet the game draws it with (the 'ball' card).
#
#   Blender -b --factory-startup --python tools/blender/bouncy_bomb.py -- <bomb.glb> <out dir> [preview]
#
# Runs in the background (no window). Use the textured GLB: the STL is the same mesh (704,606 triangles) without its paint.
# The camera looks straight down, image up = world +Y. Frame 0 has the smiley face toward the camera and the fuse cap
# toward the top of the frame; each next frame rolls the bomb 360/N degrees further toward the top of the frame (the way
# a ball rolling up the screen turns), so the game rotates the sheet to the direction of travel and steps through it by
# distance / radius. The light comes from the camera and an even sky, so the shading looks the same at any rotation: the
# game adds the fixed shine and shade on top. Writes:
#   ball_roll.webp  N frames on a transparent background, COLS per row
#   meta.json       frame size, the sphere's radius in frame pixels, and where the fuse tip is in each frame
#                   ([dx, dy] from the frame centre in pixels, y down, and how much it faces the camera, -1 to 1)
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
GLB, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

N, COLS, FR = 24, 6, 96           # frames, frames per row, frame size in pixels
RIM = float(os.environ.get('BOMB_RIM', 1.6))   # how bright the warm ring round its edge is

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=GLB)
ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
me = ob.data
co = np.empty(len(me.vertices) * 3, np.float32)
me.vertices.foreach_get("co", co)
co = co.reshape(-1, 3) @ np.array(ob.matrix_world.to_3x3()).T + np.array(ob.matrix_world.translation)

# the sphere: a least-squares fit to everything below the cap's collar
zmax = co[:, 2].max()
body = co[co[:, 2] < zmax - 0.35]
A = np.c_[2 * body, np.ones(len(body))]
sol = np.linalg.lstsq(A, (body ** 2).sum(1), rcond=None)[0]
cen = sol[:3]
R = math.sqrt(sol[3] + (cen ** 2).sum())
tip = co[co[:, 2] > zmax - 0.015].mean(0)          # the middle of the cap's top
MARGIN = float(np.sqrt(((co - cen) ** 2).sum(1)).max()) / R * 1.04   # the frame's half width, in sphere radii: the cap fits at any turn
print("SPHERE", cen.round(4), round(R, 4), "TIP", tip.round(4), "ZMAX", round(float(zmax), 4), "MARGIN", round(MARGIN, 3))

pivot = bpy.data.objects.new("Roll", None)
bpy.context.scene.collection.objects.link(pivot)
pivot.location = Vector(cen)
ob.parent = pivot
ob.matrix_parent_inverse = Matrix.Translation(-Vector(cen))

sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.device = 'GPU'
sc.cycles.samples = 32 if PREVIEW else 192
sc.cycles.use_denoising = False                   # tiny frames: the denoiser smears the painted smile
sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = FR
sc.render.resolution_percentage = 100
sc.render.filter_size = 1.2
sc.view_settings.view_transform = 'Standard'      # keeps the paint's own browns and creams
sc.view_settings.look = 'Medium High Contrast'
sc.view_settings.exposure = float(os.environ.get('BOMB_EXPOSURE', 0.3))

world = bpy.data.worlds.new("W")
sc.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.7, 0.68, 0.66, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.35

cam_d = bpy.data.cameras.new("cam")
cam_d.type = 'ORTHO'
cam_d.ortho_scale = 2 * R * MARGIN
cam = bpy.data.objects.new("cam", cam_d)
sc.collection.objects.link(cam)
sc.camera = cam
cam.location = Vector(cen) + Vector((0, 0, 6))
cam.rotation_euler = (0, 0, 0)                     # looking down -Z, image up = +Y

head = bpy.data.lights.new("Head", 'AREA')         # a broad soft light on the camera's axis: the same at any rotation
head.shape, head.size, head.energy = 'DISK', 7.0, 420
lo = bpy.data.objects.new("Head", head)
sc.collection.objects.link(lo)
lo.location = Vector(cen) + Vector((0, 0, 4))
bpy.ops.mesh.primitive_torus_add(major_radius=3.0, minor_radius=0.12, location=Vector(cen) + Vector((0, 0, -0.2)))
ring = bpy.context.active_object                   # a ring of warm light round its edge, like the lit fuse on the card
ring.visible_camera = False
rm = bpy.data.materials.new("RimGlow")
rm.use_nodes = True
nt = rm.node_tree
for nd in list(nt.nodes): nt.nodes.remove(nd)
em = nt.nodes.new("ShaderNodeEmission")
em.inputs["Color"].default_value = (1.0, 0.5, 0.2, 1)
em.inputs["Strength"].default_value = RIM
nt.links.new(em.outputs[0], nt.nodes.new("ShaderNodeOutputMaterial").inputs[0])
ring.data.materials.append(rm)

hv = Vector(tip) - Vector(cen)
fuse = []
for i in range(N):
    ang = -math.pi / 2 - i * 2 * math.pi / N
    pivot.rotation_euler = (ang, 0, 0)
    v = Matrix.Rotation(ang, 3, 'X') @ hv
    s = FR / (2 * R * MARGIN)                      # pixels per unit
    fuse.append([round(v.x * s, 2), round(-v.y * s, 2), round(v.z / hv.length, 3)])
    if PREVIEW and i % 3: continue
    sc.render.filepath = os.path.join(OUT, f"f_{i:02d}.png")
    bpy.ops.render.render(write_still=True)

# the sheet: every frame in one image, COLS per row
rows = math.ceil(N / COLS)
sheet = np.zeros((rows * FR, COLS * FR, 4), np.float32)
for i in range(N):
    p = os.path.join(OUT, f"f_{i:02d}.png")
    if not os.path.exists(p): continue
    im = bpy.data.images.load(p)
    px = np.array(im.pixels[:], np.float32).reshape(FR, FR, 4)[::-1]   # Blender's rows run bottom to top
    r, c = divmod(i, COLS)
    sheet[r * FR:(r + 1) * FR, c * FR:(c + 1) * FR] = px
    bpy.data.images.remove(im)
    os.remove(p)
out = bpy.data.images.new("sheet", COLS * FR, rows * FR, alpha=True)
out.colorspace_settings.name = 'sRGB'
out.pixels = sheet[::-1].ravel()
out.filepath_raw = os.path.join(OUT, "ball_roll.webp")
out.file_format = 'WEBP'
out.save(quality=88)                               # as it is: the frames already went through the view transform

meta = {"n": N, "cols": COLS, "fr": FR, "r": round(FR / (2 * MARGIN), 2), "fuse": fuse}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
