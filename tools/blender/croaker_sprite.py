# Renders the Croaker (the owner's Meshy "Amethyst Hopper", the 'frog' card) into the little sheet the game draws it with
# where there is no 3D: the card's sketch page, and the arena when WebGL is off. Its model is frog.glb from arena_models.py.
#
#   Blender -b --factory-startup --python tools/blender/croaker_sprite.py -- <frog.glb> <out dir> [preview]
#
# Runs in the background (no window). The camera looks down at ELEV degrees above the floor, as the Water Bearer's does.
# Two frames in one row on a transparent background, FR x FR each: 0 facing you (one of theirs), 1 facing away (one of yours).
# Writes croaker.webp and meta.json (frame size, the floor point under its middle in pixels, pixels per board unit).
import bpy, sys, math, json, os
import numpy as np
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)
FR, ELEV = 160, 46

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)
obs = [o for o in bpy.data.objects if o.type == 'MESH']
pivot = bpy.data.objects.new("pivot", None); bpy.context.scene.collection.objects.link(pivot)
co = []
for ob in obs:
    m = ob.data
    v = np.empty(len(m.vertices) * 3, np.float32); m.vertices.foreach_get("co", v)
    v = v.reshape(-1, 3) @ np.array(ob.matrix_world.to_3x3()).T + np.array(ob.matrix_world.translation)
    co.append(v)
    ob.parent = pivot
co = np.concatenate(co)
lo_, hi_ = co.min(0), co.max(0)
foot = Vector(((lo_[0] + hi_[0]) / 2, (lo_[1] + hi_[1]) / 2, lo_[2]))
R = float(np.sqrt(((co[:, :2] - np.array(foot[:2])) ** 2).sum(1)).max())
HT = float(hi_[2] - lo_[2])
print("BOX", lo_.round(2), hi_.round(2), "R", round(R, 2), "HT", round(HT, 2))
for ob in obs: ob.matrix_parent_inverse = pivot.matrix_world.inverted()
pivot.location = (0, 0, 0)

sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.device = 'GPU'
sc.cycles.samples = 24 if PREVIEW else 96
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = FR
sc.render.resolution_percentage = 100
sc.render.filter_size = 1.2
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'Medium High Contrast'
world = bpy.data.worlds.new("W"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.82, 1.0, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.5

el = math.radians(ELEV)
SPAN = 2 * max(R * 1.05, (R * math.sin(el) + HT * math.cos(el)) * 0.62)
cam_d = bpy.data.cameras.new("cam"); cam_d.type = 'ORTHO'; cam_d.ortho_scale = SPAN; cam_d.clip_end = 1000
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
look = foot + Vector((0, 0, HT * 0.42))
dirv = Vector((0, -math.cos(el), math.sin(el)))
cam.location = look + dirv * 300
cam.rotation_euler = (-dirv).to_track_quat('-Z', 'Y').to_euler()
key = bpy.data.lights.new("Key", 'AREA'); key.shape, key.size, key.energy = 'DISK', 120, 2.4e5
ko = bpy.data.objects.new("Key", key); sc.collection.objects.link(ko)
ko.location = foot + Vector((-60, -120, 160)); ko.rotation_euler = (foot - ko.location).to_track_quat('-Z', 'Y').to_euler()
rim = bpy.data.lights.new("Rim", 'AREA'); rim.shape, rim.size, rim.energy = 'DISK', 90, 1.6e5; rim.color = (0.85, 0.7, 1.0)
ro = bpy.data.objects.new("Rim", rim); sc.collection.objects.link(ro)
ro.location = foot + Vector((40, 150, 90)); ro.rotation_euler = (foot - ro.location).to_track_quat('-Z', 'Y').to_euler()

def to_px(p):
    from bpy_extras.object_utils import world_to_camera_view
    v = world_to_camera_view(sc, cam, p)
    return [round(v.x * FR, 2), round((1 - v.y) * FR, 2)]

frames = []
for i, a in enumerate([math.pi, 0.0]):           # the model faces +Y once imported: turned half round it faces the camera
    pivot.rotation_euler = (0, 0, a)
    p = os.path.join(OUT, f"f_{i}.png"); frames.append(p)
    sc.render.filepath = p
    bpy.ops.render.render(write_still=True)
sheet = np.zeros((FR, len(frames) * FR, 4), np.float32)
for i, p in enumerate(frames):
    im = bpy.data.images.load(p)
    sheet[:, i * FR:(i + 1) * FR] = np.array(im.pixels[:], np.float32).reshape(FR, FR, 4)[::-1]
    bpy.data.images.remove(im); os.remove(p)
img = bpy.data.images.new("sheet", len(frames) * FR, FR, alpha=True)
img.colorspace_settings.name = 'sRGB'
img.pixels = sheet[::-1].ravel()
img.filepath_raw = os.path.join(OUT, "croaker.webp"); img.file_format = 'WEBP'; img.save(quality=88)
meta = {"n": len(frames), "fr": FR, "foot": to_px(foot), "px": round(FR / SPAN, 4), "ht": round(HT, 2)}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
