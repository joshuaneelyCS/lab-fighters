# Renders the Rubber Hand (the Meshy "Giant Orange Hand Sign") into the sprite sheet the game animates it with.
#
#   Blender -b --factory-startup --python tools/blender/rubber_hand.py -- <hand.stl> <out dir> [preview]
#
# Runs in the background (no window). The model is a static open hand on a rod (Z up, palm toward -Y, thumb toward -X),
# so the fingers are posed here: each finger (and the thumb) bends in one smooth curve from its knuckle toward the palm,
# like rubber rather than bone, by moving the mesh's own vertices. The camera looks at the palm from a little toward the
# wrist (HAND_TILT degrees), as the game's camera sees a hand lying in front of you, fingers away; image right = +X.
# Frames 0-7 close the hand: 0 splayed wide (reaching), 1 relaxed open, 7 a fist. Frames 8-15 are a looping idle
# wriggle, the fingers waving sideways one after another. The key light is to the left at the palm's height and the fill
# comes from the camera, so the game can mirror a frame top to bottom (the other side's hand) and keep its light. Writes:
#   rubber_hand.webp  16 frames on a transparent background, COLS per row
#   meta.json         frame size, pixels per model unit, and the palm centre and wrist in frame pixels (from the frame's
#                     top left), so the game can put the palm where it wants and join its arm at the wrist
import bpy, bmesh, sys, math, json, os
import numpy as np
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
STL, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
os.makedirs(OUT, exist_ok=True)

FR, COLS = 112, 8                  # frame size in pixels, frames per row
CURL = [-0.16, 0.0, 0.17, 0.34, 0.51, 0.68, 0.84, 1.0]   # how closed each of frames 0-7 is
WRIGGLE = 8                        # frames in the idle loop
FIST = 4.0                         # radians the middle finger turns through in a fist (the others turn as far per unit length)
THUMB = 2.6                        # radians the thumb turns through
ZCUT = 23.6                        # the rod below this is the game's own stretchy arm
PALM, WRIST = (0.3, -2.6, 35.2), (0.28, 0.12, 23.6)   # the palm's face, and the middle of the rod's cut end (model units)

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.stl_import(filepath=STL)
ob = bpy.context.selected_objects[0]
me = ob.data
bm = bmesh.new(); bm.from_mesh(me)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < ZCUT], context='VERTS')
bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=0)   # close the cut end
bm.to_mesh(me); bm.free()
for p in me.polygons: p.use_smooth = True
n = len(me.vertices)
co0 = np.empty(n * 3); me.vertices.foreach_get("co", co0); co0 = co0.reshape(-1, 3)
x, y, z = co0.T
print("VERTS", n)

def axis(sel, lo, hi, key):
    """a digit's axis: from the middle of a slice across its base (key between lo and hi) to the middle of its tip cap"""
    P = co0[sel]; k = P @ np.array(key)
    base = P[(k > lo) & (k < hi)].mean(0)
    cap = P[k > k.max() - 1.2].mean(0)
    u = (cap - base) / np.linalg.norm(cap - base)
    return base, u, cap + u * 1.1                  # the tip: the cap's middle plus its round end

digits = []                        # each: base (knuckle) B, axis u, palm-side bend direction n, length L, reach radius
for name, x0, x1, zs, kz in [("index", -7.6, -2.45, 43.0, 40.6), ("middle", -2.1, 3.0, 43.6, 40.9),
                              ("ring", 3.4, 8.05, 43.4, 40.7), ("pinky", 8.3, 12.6, 41.6, 39.3)]:
    key = (0.45, 0, 0.9) if name == "pinky" else (0, 0, 1)
    sel = (x > x0) & (x < x1) & (z > zs - 0.5)
    lo = (co0[sel] @ np.array(key)).min()
    c, u, tip = axis(sel, lo, lo + 1.4, key)
    B = c + u * (kz - c[2]) / u[2]                 # where the finger leaves the palm
    digits.append(dict(name=name, B=B, u=u, L=float((tip - B) @ u), rad=2.9))
sel = (x < -7.7) & (z > 31.5) & (z < 41.5)
c, u, tip = axis(sel, 7.7, 8.6, (-1, 0, 0))
B = c + u * (-6.2 - c[0]) / u[0]
digits.append(dict(name="thumb", B=B, u=u, L=float((tip - B) @ u), rad=3.1))
Lmid = digits[1]["L"]
for d in digits:
    print("DIGIT", d["name"], d["B"].round(2), d["u"].round(3), round(d["L"], 2))

# each vertex goes with the digit whose axis it is nearest, if it's beyond that digit's knuckle; the weight eases off
# toward the digit's edge so the webbing between fingers stretches instead of tearing
best = np.full(n, -1); bestd = np.full(n, 1e9); sv = np.zeros(n)
for j, d in enumerate(digits):
    r = co0 - d["B"]; s = r @ d["u"]; perp = np.linalg.norm(r - np.outer(s, d["u"]), axis=1)
    ok = (s > -0.3) & (perp < d["rad"] + 1.2) & (perp < bestd)
    best[ok] = j; bestd[ok] = perp[ok]; sv[ok] = s[ok]
wt = np.zeros(n)
for j, d in enumerate(digits):
    m = best == j
    wt[m] = np.clip((d["rad"] + 1.2 - bestd[m]) / 1.7, 0, 1) * np.clip((sv[m] + 0.3) / 0.8, 0, 1)
print("ASSIGNED", [int((best == j).sum()) for j in range(len(digits))])

def bend(P, d, ang, nv):
    """bend the points P of digit d through `ang` radians over its length, in one even curve toward direction nv"""
    if abs(ang) < 1e-6: return P
    k = ang / d["L"]; R = 1 / k
    r = P - d["B"]; s = np.maximum(r @ d["u"], 0); w = r @ nv
    side = r - np.outer(r @ d["u"], d["u"]) - np.outer(w, nv)   # along the bend axis: unchanged
    phi = s * k
    C = d["B"] + R * nv
    out = C + (R - w)[:, None] * (-np.cos(phi)[:, None] * nv + np.sin(phi)[:, None] * d["u"]) + side
    under = (r @ d["u"]) < 0                         # just below the knuckle: as it was
    out[under] = P[under]
    return out

def perp(v, u):
    v = np.array(v, float); v = v - (v @ u) * u; return v / np.linalg.norm(v)
for d in digits:
    d["n"] = perp((0.55, -1, 0) if d["name"] == "thumb" else (0, -1, 0), d["u"])   # closing: toward the palm (the thumb across it)
    d["lat"] = perp((1, 0, 0), d["u"])                                              # wriggling: sideways, in the palm's plane

def posed(curls, waves=None):
    """curls: how closed each digit is, -0.2 (splayed back) to 1 (a fist); waves: sideways bends, in radians"""
    co = co0.copy()
    for j, d in enumerate(digits):
        m = best == j
        if not m.any(): continue
        b = co0[m]
        if waves and waves[j]: b = bend(b, d, waves[j], d["lat"])
        b = bend(b, d, curls[j] * (THUMB if d["name"] == "thumb" else FIST * d["L"] / Lmid), d["n"])
        co[m] = co0[m] + (b - co0[m]) * wt[m][:, None]
    return co

frames = [([c] * 5, None) for c in CURL]
for i in range(WRIGGLE):
    a = 2 * math.pi * i / WRIGGLE
    frames.append(([0.05] * 4 + [0.03], [0.26 * math.sin(a - 0.9 * j) for j in range(4)] + [0.14 * math.sin(a + 1.4)]))
poses = [posed(*f) for f in frames]

TILT = math.radians(float(os.environ.get('HAND_TILT', 24)))
fwd = np.array([0, math.cos(TILT), math.sin(TILT)]); up = np.array([0, -math.sin(TILT), math.cos(TILT)]); rt = np.array([1.0, 0, 0])
allp = np.concatenate(poses)
h0, h1 = (allp @ rt).min(), (allp @ rt).max(); v0, v1 = (allp @ up).min(), (allp @ up).max()
vw = float(max(h1 - h0, v1 - v0) * 1.05)              # one frame that every pose fits
mid = rt * (h0 + h1) / 2 + up * (v0 + v1) / 2 + fwd * float(np.mean(allp @ fwd))
print("FRAME", round(vw, 2), mid.round(2))

sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'; prefs.get_devices()
for dv in prefs.devices: dv.use = True
sc.cycles.device = 'GPU'
sc.cycles.samples = 32 if PREVIEW else 160
sc.cycles.use_denoising = False
sc.render.film_transparent = True
sc.render.resolution_x = sc.render.resolution_y = FR
sc.render.filter_size = 1.2
sc.view_settings.view_transform = 'Standard'
sc.view_settings.look = 'Medium High Contrast'
sc.view_settings.exposure = float(os.environ.get('HAND_EXPOSURE', 0.55))

mat = bpy.data.materials.new("Rubber"); mat.use_nodes = True
bs = mat.node_tree.nodes["Principled BSDF"]
bs.inputs["Base Color"].default_value = (1.0, 0.30, 0.008, 1)      # once lit, about the game's rubber orange (#f7931e)
bs.inputs["Roughness"].default_value = 0.34
bs.inputs["Subsurface Weight"].default_value = 0.15
bs.inputs["Subsurface Radius"].default_value = (1.0, 0.35, 0.08)
bs.inputs["Subsurface Scale"].default_value = 0.5
bs.inputs["Coat Weight"].default_value = float(os.environ.get('HAND_COAT', 0.06))
bs.inputs["Coat Roughness"].default_value = 0.12
me.materials.append(mat)

world = bpy.data.worlds.new("W"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.82, 0.86, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = float(os.environ.get('HAND_WORLD', 0.45))

cam_d = bpy.data.cameras.new("cam"); cam_d.type = 'ORTHO'; cam_d.ortho_scale = vw
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
cam.location = Vector(mid - fwd * 60)
cam.rotation_euler = Vector(fwd).to_track_quat('-Z', 'Y').to_euler()   # image up = `up`, image right = +X

C0 = Vector(mid)
def light(name, loc, energy, size):
    L = bpy.data.lights.new(name, 'AREA'); L.energy = energy; L.shape, L.size = 'DISK', size
    o = bpy.data.objects.new(name, L); sc.collection.objects.link(o); o.location = C0 + Vector(loc)
    o.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
key = float(os.environ.get('HAND_KEY', 3000))
light("Key", (-34, -30, 0), key, 22)               # to the left, level with the palm: stays to the left when the game mirrors it
light("Fill", tuple(-fwd * 40), key * 0.3, 30)      # from the camera
light("Rim", (22, 26, 0), key * 0.55, 16)          # behind, to the right: a light edge against the floor

for i, co in enumerate(poses):
    me.vertices.foreach_set("co", co.ravel()); me.update()
    sc.render.filepath = os.path.join(OUT, f"f_{i:02d}.png")
    bpy.ops.render.render(write_still=True)

N = len(frames); rows = math.ceil(N / COLS)
sheet = np.zeros((rows * FR, COLS * FR, 4), np.float32)
for i in range(N):
    p = os.path.join(OUT, f"f_{i:02d}.png")
    im = bpy.data.images.load(p)
    px = np.array(im.pixels[:], np.float32).reshape(FR, FR, 4)[::-1]
    r, c = divmod(i, COLS)
    sheet[r * FR:(r + 1) * FR, c * FR:(c + 1) * FR] = px
    bpy.data.images.remove(im)
    if not PREVIEW: os.remove(p)
out = bpy.data.images.new("sheet", COLS * FR, rows * FR, alpha=True)
out.colorspace_settings.name = 'sRGB'
out.pixels = sheet[::-1].ravel()
out.filepath_raw = os.path.join(OUT, "rubber_hand.webp")
out.file_format = 'WEBP'
out.save(quality=88)

s = FR / vw                                           # pixels per model unit
fp = lambda q: [round(float(FR / 2 + (np.array(q) - mid) @ rt * s), 2), round(float(FR / 2 - (np.array(q) - mid) @ up * s), 2)]
meta = {"n": N, "cols": COLS, "fr": FR, "curl": len(CURL), "s": round(s, 4), "palm": fp(PALM), "wrist": fp(WRIST)}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
