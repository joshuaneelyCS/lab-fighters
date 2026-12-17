# Lays the hazmat robot's mesh (index.html's LUMENBOT) out flat for its painted skin, and bakes how much light reaches each
# part of it. The first half of making js/bot-skin.js; tools/robot_skin.py paints the other.
#
#   node tools/rig/dump.mjs <dir>                                            the mesh as plain arrays
#   Blender -b --factory-startup --python tools/blender/robot_unwrap.py -- <dir> [size]
#   python tools/robot_skin.py <dir>                                         paints it, writes js/bot-skin.js
#
# Runs in the background (no window). The mesh is cut into charts along lines nobody looks at closely (round the helmet through
# the ears, down the inside and outside of each limb); every pixel of the paint is worked out from where it is on the robot, so
# no seam shows however it is cut. The helmet gets more of the sheet than the soles: it is what the close-ups show.
# Writes into <dir>: uv.f32 (a corner each: 3 per triangle), chart.u8 (a triangle each), ao.npy (size x size, 0-1)
import bpy, bmesh, sys, os, json, math
import numpy as np
argv = sys.argv[sys.argv.index("--") + 1:]
D, SIZE = argv[0], int(argv[1]) if len(argv) > 1 else 2048
rd = lambda n, t, k: np.fromfile(os.path.join(D, n), t).reshape(-1, k)
P, T, B, W = rd("P.f32", "f4", 3), rd("T.u16", "u2", 3).astype(int), rd("bone.u8", "u1", 4), rd("w.f32", "f4", 4)
names = json.load(open(os.path.join(D, "names.json")))["names"]; at = json.load(open(os.path.join(D, "at.json"))); AT, HEAD = at["AT"], at["HEAD"]
n = len(P); F = np.zeros((n, len(names)), "f4")
for k in range(4): np.add.at(F, (np.arange(n), B[:, k]), W[:, k])
g = lambda *a: F[:, [names.index(x) for x in a]].sum(1)
tri = lambda v: v[T].mean(1)
C = tri(P); fn = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); area = np.linalg.norm(fn, axis=1) / 2; fn /= np.maximum(np.linalg.norm(fn, axis=1), 1e-9)[:, None]

# ---------- charts: which part, then which half of it ----------
hc, hr = np.array(HEAD["c"]), HEAD["r"]
parts = {"head": tri(g("head")), "trunk": tri(g("pelvis", "spine", "chest", "neck", "clavL", "clavR"))}
for s in "LR":
    parts["arm" + s] = tri(g(*[b + s for b in ("shoulder", "upper", "fore", "cuff")]))
    parts["hand" + s] = tri(g(*[b + s for b in ("hand", "fing", "ftip", "index", "itip", "thumb")]))
    parts["leg" + s] = tri(g(*[b + s for b in ("hip", "thigh", "shin")]))
    parts["foot" + s] = tri(g(*[b + s for b in ("foot", "toe")]))
keys = list(parts); lab = np.argmax(np.stack([parts[k] for k in keys]), 0)
chart = np.zeros(len(T), int); SCALE = {}
def put(m, i, k): chart[m] = i; SCALE[i] = k
i = 1
for a, k in enumerate(keys):
    m = lab == a
    if k == "head":
        fwd = C[:, 1] < hc[1] + 1.0                                       # round through the ears, a little behind the middle
        put(m & fwd, i, 1.5); put(m & ~fwd, i + 1, 1.15); i += 2
    elif k == "trunk":
        fr = C[:, 1] < 0.4 + 0.05 * (C[:, 2] - 17); put(m & fr, i, 1.2); put(m & ~fr, i + 1, 1.1); i += 2
    else:
        s = k[-1]; J = AT[s]
        if k[:3] == "arm": p0, p1, kk = J["shoulder"], J["wrist"], 1.0
        elif k[:3] == "leg": p0, p1, kk = J["hip"], J["ankle"], 1.0
        elif k[:4] == "hand":                                              # fingers are little tubes: a glove is cut by the six ways its skin faces
            d = np.array(J["grip"]) - np.array(J["wrist"]); d /= np.linalg.norm(d); e = np.cross(d, [0, 1, 0]); e /= np.linalg.norm(e); ax = np.stack([e, np.cross(d, e), d])
            nv = np.zeros((n, 3)); [np.add.at(nv, T[:, j], fn * area[:, None]) for j in range(3)]
            for it in range(4): q = nv[T].sum(1); nv = np.zeros((n, 3)); [np.add.at(nv, T[:, j], q) for j in range(3)]; nv /= np.maximum(np.linalg.norm(nv, axis=1), 1e-9)[:, None]
            q = nv[T].sum(1) @ ax.T; way = np.abs(q).argmax(1) * 2 + (np.take_along_axis(q, np.abs(q).argmax(1)[:, None], 1)[:, 0] > 0)
            for w_ in range(6): put(m & (way == w_), i, 1.1); i += 1
            continue
        else:
            sole = (fn[:, 2] < -0.75) & (C[:, 2] < 1.2); put(m & sole, i, 0.45)
            ax = np.array(J["toe"]) - np.array(J["heel"]); sd = np.cross([0, 0, 1], ax / np.linalg.norm(ax)); side = (C - np.array(J["heel"])) @ sd > 0
            put(m & ~sole & side, i + 1, 1.0); put(m & ~sole & ~side, i + 2, 1.0); i += 3; continue
        o, d = np.array(p0), np.array(p1) - np.array(p0); d /= np.linalg.norm(d)
        fr = (C - o) @ np.cross(np.cross(d, [0, -1, 0]), d) > 0           # its front half, and its back half
        put(m & fr, i, kk); put(m & ~fr, i + 1, kk * 0.95); i += 2
# no crumbs: a patch cut off from its chart joins the one it touches most
eu = np.sort(np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1); tid = np.tile(np.arange(len(T)), 3); o = np.lexsort((eu[:, 1], eu[:, 0])); eu, tid = eu[o], tid[o]
same = (eu[1:] == eu[:-1]).all(1); PA = np.c_[tid[:-1][same], tid[1:][same]]
def islands():
    par = np.arange(len(T))
    def find(x):
        while par[x] != x: par[x] = par[par[x]]; x = par[x]
        return x
    for a, b in PA[chart[PA[:, 0]] == chart[PA[:, 1]]]:
        ra, rb = find(a), find(b)
        if ra != rb: par[ra] = rb
    return np.array([find(x) for x in range(len(T))])
hand = {c: bool(np.mean([keys[x][:4] == "hand" for x in lab[chart == c]]) > 0.5) for c in np.unique(chart)}
for it in range(12):
    isl = islands(); u, inv, cnt = np.unique(isl, return_inverse=True, return_counts=True); ch = chart[u]; big = {c: cnt[ch == c].max() for c in np.unique(ch)}
    small = np.array([cnt[j] < 60 or (cnt[j] < big[ch[j]] and cnt[j] < 400 and not hand[ch[j]]) for j in range(len(u))]); n_ = 0
    for j in np.nonzero(small)[0]:
        m = inv == j; e = PA[(m[PA[:, 0]]) ^ (m[PA[:, 1]])]; nb = np.where(m[e[:, 0]], e[:, 1], e[:, 0])
        if len(nb): chart[m] = np.bincount(chart[nb]).argmax(); n_ += 1
    if not n_: break
isl = islands()                                                           # (a glove's patches facing one way are charts of their own)
for c in [c for c in np.unique(chart) if hand[c]]:
    for j in np.unique(isl[chart == c])[1:]: SCALE[chart.max() + 1] = SCALE[c]; chart[isl == j] = chart.max() + 1
print("charts", len(np.unique(chart)), "islands", len(np.unique(islands())))

# ---------- unwrapped, scaled by what each deserves, packed ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
me = bpy.data.meshes.new("bot"); me.from_pydata(P.tolist(), [], T.tolist()); me.update(); me.shade_smooth()
ob = bpy.data.objects.new("bot", me); sc = bpy.context.scene; sc.collection.objects.link(ob); bpy.context.view_layer.objects.active = ob; ob.select_set(True)
me.uv_layers.new(name="skin")
bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table()
for e in bm.edges: e.seam = bool(len(e.link_faces) != 2 or chart[e.link_faces[0].index] != chart[e.link_faces[1].index])
bm.to_mesh(me); bm.free()
bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.unwrap(method="MINIMUM_STRETCH", margin=0.001)
bpy.ops.uv.select_all(action="SELECT"); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode="OBJECT")
uv = np.zeros(len(T) * 6, "f4"); me.uv_layers[0].data.foreach_get("uv", uv); uv = uv.reshape(-1, 3, 2)
for c in np.unique(chart): m = chart == c; ce = uv[m].reshape(-1, 2).mean(0); uv[m] = ce + (uv[m] - ce) * SCALE.get(c, 1)
me.uv_layers[0].data.foreach_set("uv", uv.ravel()); me.update()
bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.uv.select_all(action="SELECT")
bpy.ops.uv.pack_islands(rotate=True, rotate_method="ANY", scale=True, margin_method="FRACTION", margin=6 / 2048, shape_method="CONCAVE")
bpy.ops.object.mode_set(mode="OBJECT"); u_ = np.zeros(len(T) * 6, "f4"); me.uv_layers[0].data.foreach_get("uv", u_); uv = u_.reshape(-1, 3, 2)
ua = np.abs(np.cross(uv[:, 1] - uv[:, 0], uv[:, 2] - uv[:, 0])) / 2; flip = np.cross(uv[:, 1] - uv[:, 0], uv[:, 2] - uv[:, 0]) < 0
print("sheet filled %.0f%%, flipped %d, px per unit at 2048: helmet front %.1f, trunk %.1f" % (ua.sum() * 100, flip.sum(), 2048 * math.sqrt(ua[chart == 1].sum() / area[chart == 1].sum()), 2048 * math.sqrt(ua[chart == 3].sum() / area[chart == 3].sum())))
uv.astype("f4").tofile(os.path.join(D, "uv.f32")); chart.astype("u1").tofile(os.path.join(D, "chart.u8"))

# ---------- how much light gets in: ambient occlusion, baked by Cycles ----------
sc.render.engine = "CYCLES"; pf = bpy.context.preferences.addons["cycles"].preferences
try:
    pf.compute_device_type = "METAL"; pf.get_devices()
    for d in pf.devices: d.use = True
    sc.cycles.device = "GPU"
except Exception as e: print("baking on the CPU:", e)
sc.cycles.samples = 256; sc.world = bpy.data.worlds.new("w"); sc.world.light_settings.distance = 9.0
mat = bpy.data.materials.new("m"); mat.use_nodes = True; me.materials.append(mat); img = bpy.data.images.new("ao", SIZE, SIZE, float_buffer=True); img.colorspace_settings.name = "Non-Color"
tn = mat.node_tree.nodes.new("ShaderNodeTexImage"); tn.image = img; mat.node_tree.nodes.active = tn
sc.render.bake.margin = 8; bpy.ops.object.bake(type="AO")
px = np.zeros(SIZE * SIZE * 4, "f4"); img.pixels.foreach_get(px); ao = px.reshape(SIZE, SIZE, 4)[::-1, :, 0]
np.save(os.path.join(D, "ao.npy"), ao.astype("f2")); print("AO", ao.min(), ao.mean())
