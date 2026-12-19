# The Tree Wall's six ages for the 3D arena, from the owner's Meshy model (2026-12-19): one sheet of six rows of trees, from sprouts to a braided
# wall of old trunks, each of them only a front, its back sliced off flat.
#
#   Blender -b --factory-startup --python tools/tree/stages.py -- <braided_forest.blend> <out dir>      (about 4 minutes, in the background, no window)
#
# Then:  <python with Pillow> tools/tree/pack.py <out dir> ~/lab-fighters/source_assets/arena     and     node tools/arena3d/embed.mjs
#
# For each age: what stands behind its flat back is cut off and the back itself opened (the arena gives it a real one: tools/arena3d/tree.mjs mirrors the
# front round, shallower and uneven, so nothing has to be stored twice); it is cut from up to 890 thousand triangles to BUDGET; laid out flat as one skin
# with no seams, starting from how it looks from the front and letting it relax (arap below); and the full model's paint, relief and shade are baked onto that.
# Every point also gets the middle of the branch it is on (by how far it is through the wood to the other side), so that the arena can make wood thicker and
# thinner, and where it is a leaf. Points are (x: -0.5..0.5 across, s: up from the floor, d: toward you from the plane of its back), in widths of its age.
import bpy, bmesh, sys, os, json, math, time
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

SRC, OUT = sys.argv[sys.argv.index('--') + 1:][:2]; os.makedirs(OUT, exist_ok=True)
BOX = [(-2, -.1, .46, 2), (-.1, 2, .46, 2), (-2, -.02, -.14, .46), (-.02, 2, -.14, .46), (-2, -.005, -2, -.14), (-.005, 2, -2, -.14)]   # where each is on the sheet: x0, x1, z0, z1
BUDGET = [640, 2000, 3300, 4300, 5200, 6200]             # triangles of each front
TILE = [0.30, 0.52, 0.66, 0.74, 0.96, 1.0]               # how big each is on the picture, against the last
BACK = 0.72                                              # how deep its back is against its front (tree.mjs has the same)
ATLAS = 1024

log = lambda *a: print('TREE', *a, flush=True)
def get(me, what, n, dtype=np.float32, src=None):
    a = np.empty(len(src if src is not None else me.vertices) * n, dtype); (src if src is not None else me.vertices).foreach_get(what, a); return a.reshape(-1, n) if n > 1 else a
def tris(me): return get(me, 'vertex_index', 1, np.int32, me.loops).reshape(-1, 3)
def solo(o):
    for x in bpy.context.view_layer.objects: x.select_set(False)
    bpy.context.view_layer.objects.active = o; o.select_set(True)

def parts(n, F):                                         # which loose part each point is in
    p = np.arange(n)
    while True:
        m = p[F].min(1); q = p.copy()
        for j in range(3): np.minimum.at(q, F[:, j], m)
        q = q[q]
        if (q == p).all(): return p
        p = q

def cg(A, b, x, it=160):                                 # solves A x = b
    r = b - A(x); p = r.copy(); rs = (r * r).sum(0)
    for _ in range(it):
        Ap = A(p); al = rs / np.maximum((p * Ap).sum(0), 1e-30); x = x + al * p; r = r - al * Ap; rn = (r * r).sum(0)
        if rn.max() < 1e-14: break
        p = r + rn / np.maximum(rs, 1e-30) * p; rs = rn
    return x

def arap(P, F, uv, w, it=60):                            # lays triangles F of points P out flat, each as close to its own shape as it can be, from a first guess uv; w: how much each counts
    a, b, c = P[F[:, 0]], P[F[:, 1]], P[F[:, 2]]; e1 = b - a; L = np.maximum(np.linalg.norm(e1, axis=1), 1e-9); ex = e1 / L[:, None]; ac = c - a; x2 = (ac * ex).sum(1); h = np.maximum(np.linalg.norm(ac - ex * x2[:, None], axis=1), 1e-9)
    X = np.zeros((len(F), 3, 2)); X[:, 1, 0] = L; X[:, 2, 0] = x2; X[:, 2, 1] = h
    s = np.sign((uv[F[:, 1], 0] - uv[F[:, 0], 0]) * (uv[F[:, 2], 1] - uv[F[:, 0], 1]) - (uv[F[:, 1], 1] - uv[F[:, 0], 1]) * (uv[F[:, 2], 0] - uv[F[:, 0], 0])); X[:, 2, 1] *= np.where(s.sum() < 0, -1, 1)
    E = [(0, 1, 2), (1, 2, 0), (2, 0, 1)]; W = []
    for i, j, k in E:
        u, v = X[:, i] - X[:, k], X[:, j] - X[:, k]; cot = (u * v).sum(1) / np.maximum(np.abs(u[:, 0] * v[:, 1] - u[:, 1] * v[:, 0]), 1e-12); W.append(np.clip(cot, .05, 8) * w)
    n = len(P); I = np.concatenate([F[:, i] for i, j, k in E]); J = np.concatenate([F[:, j] for i, j, k in E]); WW = np.concatenate(W); deg = np.bincount(I, WW, n) + np.bincount(J, WW, n) + 1e-6
    def A(x): return np.stack([deg * x[:, q] - np.bincount(I, WW * x[J, q], n) - np.bincount(J, WW * x[I, q], n) for q in range(2)], 1)
    for _ in range(it):
        C = np.zeros((len(F), 2, 2))
        for (i, j, k), ww in zip(E, W): C += ww[:, None, None] * np.einsum('ni,nj->nij', uv[F[:, i]] - uv[F[:, j]], X[:, i] - X[:, j])
        th = np.arctan2(C[:, 1, 0] - C[:, 0, 1], C[:, 0, 0] + C[:, 1, 1]); co, si = np.cos(th), np.sin(th); B = np.zeros((n, 2))
        for (i, j, k), ww in zip(E, W):
            d = X[:, i] - X[:, j]; r = np.stack([co * d[:, 0] - si * d[:, 1], si * d[:, 0] + co * d[:, 1]], 1) * ww[:, None]
            for q in range(2): B[:, q] += np.bincount(F[:, i], r[:, q], n) - np.bincount(F[:, j], r[:, q], n)
        uv = cg(A, B + 1e-6 * uv, uv)              # (1e-6: each loose part stays where it is)
    return uv

bpy.ops.wm.open_mainfile(filepath=SRC)
ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]; me = ob.data; mat = me.materials[0]; sc = bpy.context.scene
for o in list(bpy.data.objects):
    if o is not ob: bpy.data.objects.remove(o)
AGES = []
for a, (x0, x1, z0, z1) in enumerate(BOX):
    t0 = time.time(); bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not (x0 < v.co.x < x1 and z0 < v.co.z < z1)], context='VERTS')
    flat = [f for f in bm.faces if f.normal.y > .97]; h, e = np.histogram([f.calc_center_median().y for f in flat], bins=400, range=(-.07, .07), weights=[f.calc_area() for f in flat]); yb = (e[h.argmax()] + e[h.argmax() + 1]) / 2 - .0012
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, yb, 0), plane_no=(0, 1, 0), clear_outer=True)
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
    z = min(v.co.z for v in bm.verts); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.normal.z < -.8 and f.calc_center_median().z < z + .006], context='FACES')   # what it stands on is never seen
    hm = bpy.data.meshes.new(f'hi{a}'); bm.to_mesh(hm); bm.free()
    F, n = tris(hm), len(hm.vertices); p = parts(n, F); cnt = np.bincount(p, minlength=n); drop = cnt[p] < .012 * n     # leaves hanging in the air
    bm = bmesh.new(); bm.from_mesh(hm); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm, geom=[bm.verts[i] for i in np.where(drop)[0]], context='VERTS'); bm.to_mesh(hm); bm.free(); hm.materials.append(mat)
    hi = bpy.data.objects.new(f'hi{a}', hm); sc.collection.objects.link(hi)
    lm = hm.copy(); lo = bpy.data.objects.new(f'lo{a}', lm); sc.collection.objects.link(lo); solo(lo)
    md = lo.modifiers.new('d', 'DECIMATE'); md.ratio = BUDGET[a] / len(lm.polygons); md.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
    P, F = get(lm, 'co', 3).astype(np.float64), tris(lm)
    rim = np.zeros(len(P), bool); bm = bmesh.new(); bm.from_mesh(lm)
    for ed in bm.edges:
        if ed.is_boundary:
            for v in ed.verts: rim[v.index] = True
    bm.free(); rim &= P[:, 1] > yb - .012; P[rim, 1] = yb; lm.vertices.foreach_set('co', P.astype(np.float32).ravel()); lm.update()
    N = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); ar = np.linalg.norm(N, axis=1) / 2; N /= np.maximum(ar[:, None] * 2, 1e-20)
    # can it be seen from the front?
    bv = BVHTree.FromPolygons([tuple(q) for q in P], [tuple(map(int, f)) for f in F]); seen = np.zeros(len(F), bool)
    for i, f in enumerate(F):
        if N[i, 1] > .1: continue
        k = 0
        for w in ((.6, .2, .2), (.2, .6, .2), (.2, .2, .6)):
            o = Vector((P[f[0]] * w[0] + P[f[1]] * w[1] + P[f[2]] * w[2] + N[i] * 2e-4).tolist()); k += bv.ray_cast(o, Vector((0, -1, 0)))[0] is None
        seen[i] = k >= 2
    uv = arap(P, F, P[:, [0, 2]].copy(), np.where(seen, 1.0, .04) * np.sqrt(ar / ar.mean() + .05))
    AGES.append(dict(hi=hi, lo=lo, P=P, F=F, N=N, ar=ar, seen=seen, uv=uv, rim=rim, yb=yb))
    q = uv[F]; ua = np.abs(np.cross(q[:, 1] - q[:, 0], q[:, 2] - q[:, 0])) / 2; r = np.sqrt(ua / np.maximum(ar, 1e-12))[seen]
    log('age', a + 1, 'tris', len(F), 'points', len(P), 'seen', seen.mean().round(2), 'laid out at', np.percentile(r, [5, 50, 95]).round(2), 'size', np.ptp(uv, 0).round(3), round(time.time() - t0, 1), 's')
bpy.data.objects.remove(ob)

# all six on one picture: shelves, the biggest first
def shelves(k):
    y, x, row, at = .004, .004, 0, {}
    for a in sorted(range(6), key=lambda a: -TILE[a]):
        w, h = np.ptp(AGES[a]['uv'], 0) * TILE[a] * k
        if x + w > .996: x, y, row = .004, y + row + .006, 0
        at[a] = (x, y, TILE[a] * k); x += w + .006; row = max(row, h)
    return at if y + row <= .996 and max(v[0] for v in at.values()) < 1 and all(at[a][0] + np.ptp(AGES[a]['uv'], 0)[0] * at[a][2] <= .997 for a in at) else None
k = 2.0
while not shelves(k): k *= .99
AT = shelves(k); log('packed at', round(k, 3))
for a, A in enumerate(AGES): A['uv'] = (A['uv'] - A['uv'].min(0)) * AT[a][2] + np.array(AT[a][:2])

# the bake: the full model's paint, relief and shade onto each front's own place in the picture
sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.render.bake.margin = 6; sc.render.bake.use_clear = False
try:
    pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
    for d in pr.devices: d.use = True
    sc.cycles.device = 'GPU'
except Exception as ex: log('no GPU', ex)
w = bpy.data.worlds.new('w'); sc.world = w; w.light_settings.distance = .12
bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=3); fm = bpy.data.meshes.new('floor'); bm.to_mesh(fm); bm.free(); floor = bpy.data.objects.new('floor', fm); sc.collection.objects.link(floor)
IM = {k: bpy.data.images.new(k, ATLAS, ATLAS, alpha=True, float_buffer=False, is_data=k != 'colour') for k in ('colour', 'relief', 'shade')}
for im in IM.values(): im.generated_color = (0, 0, 0, 0)
bk = bpy.data.materials.new('bake'); bk.use_nodes = True; node = bk.node_tree.nodes.new('ShaderNodeTexImage'); bk.node_tree.nodes.active = node
for A in AGES: A['hi'].hide_render = A['lo'].hide_render = True
for a, A in enumerate(AGES):
    t0 = time.time(); hi = A['hi']; hi.hide_render = False; P, F, N = A['P'], A['F'], A['N']
    bmh = bpy.data.objects.new('back', hi.data); sc.collection.objects.link(bmh); bmh.scale = (1, -BACK, 1); bmh.location = (0, A['yb'] * (1 + BACK), 0); floor.location = (0, 0, P[:, 2].min() + .001)
    V = np.where(A['seen'] | (N[:, 1] < .1))[0]; V = V[np.argsort(A['seen'][V], kind='stable')]                        # (those in view last: where two share a spot on the picture, what you see wins)
    m = bpy.data.meshes.new('b'); used, inv = np.unique(F[V], return_inverse=True); m.from_pydata(P[used].tolist(), [], inv.reshape(-1, 3).tolist()); u = m.uv_layers.new(name='u'); u.data.foreach_set('uv', A['uv'][F[V]].astype(np.float32).ravel())
    m.materials.append(bk); m.polygons.foreach_set('use_smooth', [True] * len(V)); m.update(); b = bpy.data.objects.new('b', m); sc.collection.objects.link(b)
    for x in bpy.context.view_layer.objects: x.select_set(False)
    hi.select_set(True); b.select_set(True); bpy.context.view_layer.objects.active = b
    for kind, im in (('DIFFUSE', 'colour'), ('NORMAL', 'relief'), ('AO', 'shade')):
        node.image = IM[im]; bmh.hide_render = floor.hide_render = kind != 'AO'
        kw = dict(type=kind, use_selected_to_active=True, cage_extrusion=.006, max_ray_distance=.016, margin=6, use_clear=False)
        if kind == 'DIFFUSE': kw['pass_filter'] = {'COLOR'}
        bpy.ops.object.bake(**kw)
    bpy.data.objects.remove(b); bpy.data.objects.remove(bmh); hi.hide_render = True; log('baked', a + 1, round(time.time() - t0, 1), 's')
for k, im in IM.items():
    im.filepath_raw = os.path.join(OUT, k + '.png'); im.file_format = 'PNG'; im.save()
px = np.empty(ATLAS * ATLAS * 4, np.float32); IM['colour'].pixels.foreach_get(px); px = px.reshape(ATLAS, ATLAS, 4)

# the middle of every branch, what is leaf, and all of it in the tree's own measure
for a, A in enumerate(AGES):
    P, F = A['P'], A['F']; yb = A['yb']; x0, x1 = P[:, 0].min(), P[:, 0].max(); W = x1 - x0; Q = np.stack([(P[:, 0] - (x0 + x1) / 2) / W, (P[:, 2] - P[:, 2].min()) / W, np.maximum(0, yb - P[:, 1]) / W], 1)
    M = Q * [1, 1, -BACK]; n = len(Q); AF = np.concatenate([F, F[:, ::-1] + n]); AP = np.concatenate([Q, M])                # both its halves
    G = F[:, [0, 2, 1]] if np.cross(Q[F[:, 1]] - Q[F[:, 0]], Q[F[:, 2]] - Q[F[:, 0]])[:, 2][A['seen']].mean() < 0 else F    # (seen from the front, turning left)
    fn = np.cross(Q[G[:, 1]] - Q[G[:, 0]], Q[G[:, 2]] - Q[G[:, 0]]); vn = np.zeros_like(Q)
    for j in range(3): np.add.at(vn, G[:, j], fn)
    vn[A['rim'], 2] = 0; vn /= np.maximum(np.linalg.norm(vn, axis=1), 1e-12)[:, None]
    bv = BVHTree.FromPolygons([tuple(q) for q in AP], [tuple(map(int, f)) for f in AF]); mid = Q.copy(); th = np.full(n, .02)
    for i in range(n):
        h = bv.ray_cast(Vector((Q[i] - vn[i] * 1e-4).tolist()), Vector((-vn[i]).tolist())); L = min(h[3], .16) if h[0] is not None else .02; mid[i] = Q[i] - vn[i] * L / 2; th[i] = L
    mid[:, 2] *= .5; nb = np.concatenate([F[:, [0, 1]], F[:, [1, 2]], F[:, [2, 0]]]); nb = np.concatenate([nb, nb[:, ::-1]]); dg = np.maximum(1, np.bincount(nb[:, 0], minlength=n))
    off = mid - Q
    for _ in range(3): mid = .4 * mid + .6 * np.stack([np.bincount(nb[:, 0], mid[nb[:, 1], j], n) / dg for j in range(3)], 1)
    uv = A['uv']; c = px[np.clip((uv[:, 1] * ATLAS).astype(int), 0, ATLAS - 1), np.clip((uv[:, 0] * ATLAS).astype(int), 0, ATLAS - 1), :3]
    c = np.stack([np.bincount(nb[:, 0], c[nb[:, 1], j], n) / dg for j in range(3)], 1) * .5 + c * .5; leaf = np.clip((c[:, 1] - c[:, 0] * 1.02) / .10, 0, 1) * np.clip((Q[:, 1] / Q[:, 1].max() - (.02 if a == 0 else .24)) / .08, 0, 1)
    foot = Q[Q[:, 1] < .018]; h, e = np.histogram(foot[:, 0], bins=60, range=(-.5, .5)); log('age', a + 1, 'width', round(W, 3), 'high', Q[:, 1].max().round(3), 'deep', Q[:, 2].max().round(3), 'leaf', leaf.mean().round(2), 'feet', ''.join(' .:*#'[min(4, int(v))] for v in h))
    np.savez(os.path.join(OUT, f'age{a + 1}.npz'), P=Q, N=vn, F=G, uv=uv, mid=mid, leaf=leaf, rim=A['rim'])
log('done')
