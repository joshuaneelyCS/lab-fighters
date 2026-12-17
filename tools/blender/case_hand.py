# The Rubber Hand up close, for the progression cases (js/arena3d.js's LFArena3D.cases; tools/arena3d/cases/): the owner's same Meshy
# hand as the battle's (tools/blender/arena_models.py hand), but finer, standing up, and with every digit able to bend on its own, so it
# can hold, throw and catch. Writes js/case-hand.js, a plain script the screen loads the first time it opens.
#
#   Blender -b --factory-startup --python tools/blender/case_hand.py -- <source_assets dir> <repo dir> [triangles]
#
# Runs in the background (no window). In the script: the wrist's middle at the origin, fingers up (+Y), the palm toward +Z, the thumb
# toward -X, in the hand's own units (about 25 tall). Per vertex: place, normal (from the full model, so its creases show), shade (how
# open it is, 0-255), which digit it is on (0 index, 1 middle, 2 ring, 3 pinky, 4 thumb, 255 none) and how fully it goes with it.
# digits: each one's root B, the way it points u, the way it curls n, its side lat and its length L; a digit bends as one even rubbery
# curve from its root (as arena_models.py's does), which the game works out itself (tools/arena3d/cases/hand.mjs).
import bpy, bmesh, sys, os, json, math, base64
import numpy as np
from mathutils.kdtree import KDTree

np.seterr(all="ignore")                                 # (numpy on macOS warns about matrix products that come out fine)

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, REPO, TRIS = argv[0], argv[1], int(argv[2]) if len(argv) > 2 else 14000
ZCUT = 23.6                                              # below this is the rod Meshy stood it on: the game's own stretchy arm instead
WRIST = np.array((0.28, 0.12, 23.6))

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 64


def only(ob):
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob


def get(me, what="vertices", attr="co"):
    c = getattr(me, what); a = np.empty(len(c) * 3, np.float32); c.foreach_get(attr, a); return a.reshape(-1, 3).astype(np.float64)


bpy.ops.wm.stl_import(filepath=os.path.join(SRC, 'rubber_hand', 'rubber_hand_meshy.stl'))
ob = bpy.context.selected_objects[0]; ob.name = 'hand'; only(ob)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
me = ob.data
bm = bmesh.new(); bm.from_mesh(me)
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < ZCUT], context='VERTS')
bm.to_mesh(me); bm.free()
for p in me.polygons: p.use_smooth = True
full, fulln = get(me), get(me, "vertex_normals", "vector")
print("FULL", len(full), "verts")
x, y, z = full.T

# ---------- the digits, found as arena_models.py finds them ----------
digits = []


def axis(sel, lo, hi, key):
    P = full[sel]; k = P @ np.array(key)
    base = P[(k > lo) & (k < hi)].mean(0); cap = P[k > k.max() - 1.2].mean(0)
    u = (cap - base) / np.linalg.norm(cap - base)
    return base, u, cap + u * 1.1


for name, x0, x1, zs, kz in [("index", -7.6, -2.45, 43.0, 40.6), ("middle", -2.1, 3.0, 43.6, 40.9), ("ring", 3.4, 8.05, 43.4, 40.7), ("pinky", 8.3, 12.6, 41.6, 39.3)]:
    key = (0.45, 0, 0.9) if name == "pinky" else (0, 0, 1)
    sel = (x > x0) & (x < x1) & (z > zs - 0.5)
    lo = (full[sel] @ np.array(key)).min()
    c, u, tip = axis(sel, lo, lo + 1.4, key)
    B = c + u * (kz - c[2]) / u[2]
    digits.append(dict(name=name, B=B, u=u, L=float((tip - B) @ u), rad=2.9))
sel = (x < -7.7) & (z > 31.5) & (z < 41.5)
c, u, tip = axis(sel, 7.7, 8.6, (-1, 0, 0))
B = c + u * (-6.2 - c[0]) / u[0]
digits.append(dict(name="thumb", B=B, u=u, L=float((tip - B) @ u), rad=3.1))


def perp(v, u):
    v = np.array(v, float); v = v - (v @ u) * u; return v / np.linalg.norm(v)


for d in digits:
    d["n"] = perp((0.55, -1, 0) if d["name"] == "thumb" else (0, -1, 0), d["u"])
    d["lat"] = perp((1, 0, 0), d["u"])

# ---------- fewer triangles, its normals still the full model's ----------
m = ob.modifiers.new("dec", 'DECIMATE'); m.ratio = min(1, TRIS / len(me.polygons)); m.use_collapse_triangulate = True
bpy.ops.object.modifier_apply(modifier=m.name)
me = ob.data
for p in me.polygons: p.use_smooth = True
co, own = get(me), get(me, "vertex_normals", "vector")
tree = KDTree(len(full))
for i, v in enumerate(full): tree.insert(v, i)
tree.balance()
nrm = np.zeros_like(co)
for i, v in enumerate(co):                                # the full model's normals round it, the nearest counting most
    for _, j, r in tree.find_n(v, 7):
        if fulln[j] @ own[i] > 0.2: nrm[i] += fulln[j] / (0.04 + r)
bad = np.linalg.norm(nrm, axis=1) < 1e-6
nrm[bad] = own[bad]
nrm /= np.linalg.norm(nrm, axis=1, keepdims=True)

# ---------- how open each point is (its creases dark) ----------
sc.world = bpy.data.worlds.new("W"); sc.world.light_settings.distance = 4.0
ca = me.color_attributes.new("ao", 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = ca
me.materials.clear(); me.materials.append(bpy.data.materials.new("tmp"))
sc.render.bake.target = 'VERTEX_COLORS'; only(ob); bpy.ops.object.bake(type='AO')
ao = np.empty(len(me.vertices) * 4, np.float32); ca.data.foreach_get("color", ao); ao = ao.reshape(-1, 4)[:, 0]

# ---------- which digit each point goes with, and how fully ----------
n = len(co); best = np.full(n, 255); bestd = np.full(n, 1e9); sv = np.zeros(n); wt = np.zeros(n)
for j, d in enumerate(digits):
    r = co - d["B"]; s = r @ d["u"]; pp = np.linalg.norm(r - np.outer(s, d["u"]), axis=1)
    ok = (s > -0.3) & (pp < d["rad"] + 1.2) & (pp < bestd)
    best[ok] = j; bestd[ok] = pp[ok]; sv[ok] = s[ok]
for j, d in enumerate(digits):
    k = best == j
    wt[k] = np.clip((d["rad"] + 1.2 - bestd[k]) / 1.7, 0, 1) * np.clip((sv[k] + 0.3) / 0.8, 0, 1)

# ---------- standing up, the wrist at the origin, and packed ----------
turn = lambda v: np.stack([v[..., 0], v[..., 2], -v[..., 1]], -1)
P, N = turn(co - WRIST), turn(nrm)
idx = np.array([p.vertices[:] for p in me.polygons], np.uint32)
lo, hi = P.min(0), P.max(0)
q = np.round((P - lo) / (hi - lo) * 65535).astype('<u2')
b64 = lambda a: base64.b64encode(a.tobytes()).decode()
f = lambda v: [round(float(t), 4) for t in v]
assert n < 65536
out = dict(n=n, tris=len(idx), lo=f(lo), hi=f(hi),
           digits=[dict(name=d["name"], B=f(turn(d["B"] - WRIST)), u=f(turn(d["u"])), n=f(turn(d["n"])), lat=f(turn(d["lat"])), L=round(d["L"], 4), r=d["rad"]) for d in digits],
           pos=b64(q), nrm=b64(np.round(N * 127).astype('i1')), ao=b64(np.round(np.clip(ao, 0, 1) * 255).astype('u1')),
           dig=b64(best.astype('u1')), wt=b64(np.round(wt * 255).astype('u1')), idx=b64(idx.astype('<u2')))
path = os.path.join(REPO, 'js', 'case-hand.js')
with open(path, 'w') as fh:
    fh.write("// The Rubber Hand up close, for the progression cases (tools/blender/case_hand.py, from the owner's Meshy hand). Don't edit: rebuild.\n"
             "window.LFCaseHand = " + json.dumps(out, separators=(',', ':')) + ";\n")
print("HAND", n, "verts", len(idx), "tris", os.path.getsize(path), "bytes; lo", f(lo), "hi", f(hi))
for d in out["digits"]: print("  ", d["name"], "B", d["B"], "u", d["u"], "n", d["n"], "L", d["L"])
