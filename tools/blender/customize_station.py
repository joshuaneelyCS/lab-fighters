# The customize station's models: the owner's three Meshy models made ready for the game (js/ui/station.js draws them).
#   Blender -b --factory-startup --python tools/blender/customize_station.py -- arm   <twin_arms.blend> <out folder>
#   Blender -b --factory-startup --python tools/blender/customize_station.py -- spray <spray_arm.blend> <out folder>
#   Blender -b --factory-startup --python tools/blender/customize_station.py -- can   <spray_can.blend> <out folder>
#   Blender -b --factory-startup --python tools/blender/customize_station.py -- pod   - <out folder>
# then  python tools/station_embed.py <arm> <spray> <can> <pod>   (writes js/station-arm.js and js/station-model.js)
# Meshy's models are single welded shells. This takes them apart along their own seams (labels grown over the surface from sure
# seeds, the creases costing extra), so metal turns as metal and only rubber bends; thins them; lays them out on a new texture
# and bakes the original's paint onto it: colour, normals, and one picture of occlusion, roughness and metal.
#   arm: one of the twins (the other is its mirror image): base ring, turret, beam, forearm, hand, and thirteen finger bones.
#   spray: the arm with the can on Home: mount, forearm, hand with the can.
#   can: the can the right hand holds; its body is painted by the game.
#   pod: what the arms rise out of, built here in the same look: the lift and its collar, the armoured flap, the gears.
import bpy, bmesh, sys, os, json, math, heapq
import numpy as np
np.seterr(all='ignore')
from mathutils import Vector, Matrix

what, src, out = sys.argv[sys.argv.index('--') + 1:][:3]
os.makedirs(out, exist_ok=True)
SIZE = {'arm': 2048, 'spray': 1024, 'can': 512, 'pod': 1024}[what]
TRIS = {'arm': 26000, 'spray': 13000, 'can': 2600, 'pod': 0}[what]

def arrays(me):                                    # corners, centres, normals, and the paint at each triangle's middle
    me.calc_loop_triangles(); nf = len(me.polygons)
    co = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3).astype(float)
    ls = np.empty(nf, 'i'); me.polygons.foreach_get('loop_start', ls)
    lv = np.empty(len(me.loops), 'i'); me.loops.foreach_get('vertex_index', lv)
    tri = lv[ls[:, None] + np.arange(3)]; P = co[tri]
    n = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-12)[:, None]
    return co, tri, P.mean(1), n, ls
def paint(me, img, ls):
    W, H = img.size; px = np.empty(W * H * 4, 'f'); img.pixels.foreach_get(px); px = px.reshape(H, W, 4)
    uv = np.empty(len(me.loops) * 2, 'f'); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
    u = (uv[ls] + uv[ls + 1] + uv[ls + 2]) / 3 % 1
    return px[np.clip((u[:, 1] * H).astype(int), 0, H - 1), np.clip((u[:, 0] * W).astype(int), 0, W - 1), :3].astype(float)
def linked(tri, nv):                               # pairs of triangles that share an edge
    E = np.sort(np.concatenate([tri[:, [0, 1]], tri[:, [1, 2]], tri[:, [2, 0]]]), 1); F = np.tile(np.arange(len(tri)), 3)
    k = E[:, 0].astype(np.int64) * (nv + 1) + E[:, 1]; o = np.argsort(k, kind='stable'); k = k[o]; f = F[o]
    s = k[1:] == k[:-1]; return f[:-1][s], f[1:][s]
def grow(seed, a, b, cost, n):                     # every triangle takes the label of the seed it is nearest to, over the surface
    ad = [[] for _ in range(n)]
    for i, j, c in zip(a.tolist(), b.tolist(), cost.tolist()): ad[i].append((j, c)); ad[j].append((i, c))
    lab = seed.tolist(); dist = [1e9] * n; h = []
    for i in np.nonzero(seed >= 0)[0].tolist(): dist[i] = 0; h.append((0, i))
    heapq.heapify(h)
    while h:
        d, i = heapq.heappop(h)
        if d > dist[i]: continue
        for j, c in ad[i]:
            if d + c < dist[j]: dist[j] = d + c; lab[j] = lab[i]; heapq.heappush(h, (d + c, j))
    return np.array(lab)
def even(lab, a, b, w, n, k, times=60):            # rub the ragged borders smooth
    q = np.zeros((n, k)); q[np.arange(n), np.maximum(lab, 0)] = 1
    d = np.bincount(a, w, n) + np.bincount(b, w, n) + 1e-9
    for _ in range(times):
        s = np.stack([np.bincount(a, w * q[b, c], n) + np.bincount(b, w * q[a, c], n) for c in range(k)], 1)
        q = .5 * q + .5 * s / d[:, None]
    return q.argmax(1)
def crease(cen, nor, a, b):                        # how far two neighbours lean toward each other: a valley, where parts meet
    v = cen[b] - cen[a]; L = np.linalg.norm(v, axis=1) + 1e-6
    return np.clip((np.einsum('ij,ij->i', nor[a], v) - np.einsum('ij,ij->i', nor[b], v)) / L / 2, 0, 1), L

# ---- the arm ----
P1, P2, P3 = np.array([.452, -.05, -.41]), np.array([.853, .085, .035]), np.array([.632, .110, .468])
O, HV, HN = np.array([.36, 0, .40]), np.array([0, .825, .565]), np.array([0, -.565, .825])
FING = [[(-.075, .03), (-.103, -.062), (-.138, -.138), (-.175, -.23)], [(.005, .005), (-.018, -.078), (-.052, -.158), (-.09, -.255)],
        [(.085, -.018), (.067, -.095), (.035, -.175), (.0, -.265)], [(.175, -.04), (.157, -.112), (.13, -.181), (.10, -.258)]]
THUMB = [(-.13, .115), (-.195, .03), (-.25, -.06)]
def axis_r(p, c, ax):
    ax = ax / np.linalg.norm(ax); r = p - c; return np.linalg.norm(r - np.outer(r @ ax, ax), axis=1)
def arm_parts(cen, nor, col, tri, nv):
    n = len(cen); a, b = linked(tri, nv); con, L = crease(cen, nor, a, b)
    yel = np.clip((col[:, 0] - col[:, 2] - .15) / .25, 0, 1); cost = L * (1 + 80 * con) + .012 * np.abs(yel[a] - yel[b])
    x, y, z = cen.T; q = cen - O; u, v, m = q[:, 0], q @ HV, q @ HN
    Y = (col[:, 0] > .5) & (col[:, 0] - col[:, 2] > .25); D = col.max(1) < .40; lab = np.full(n, -1)
    rr = axis_r(cen, P2, np.array([0, .995, -.09])); up = (cen - P2) @ np.array([-.52, .145, .85])
    def seg(p, q):
        p, q = np.array(p), np.array(q); t = np.clip(((cen - p) @ (q - p)) / ((q - p) @ (q - p)), 0, 1); return np.linalg.norm(cen - p - np.outer(t, q - p), axis=1), t
    lab[z < -.4985] = 0
    lab[(z > -.494) & (z < -.36) & (x < .50)] = 1                                  # the bracket and the drum in it
    lab[Y & (z < -.355) & (z > -.494)] = 1
    d, t = seg([.47, -.04, -.27], [.76, .05, -.02]); lab[(d < .055) & (x - z > 0) & (t > 0) & (t < 1)] = 2
    lab[(z > -.335) & (z < -.30) & (x < .53)] = 2                                  # the beam's foot, right down to the bracket
    lab[rr < .103] = 2; lab[(z < -.12) & (z > -.33) & (x > .60)] = 2
    foot = cen[(z > -.335) & (z < -.30) & (x < .53)][:, :2]; inside = np.ones(n, bool)     # and on down inside it: whatever stands under its outline
    for th in np.arange(0, 2 * math.pi, math.pi / 24):
        e = np.array([math.cos(th), math.sin(th)]); inside &= cen[:, :2] @ e < (foot @ e).max() + .003
    lab[inside & (z > -.43) & (z < -.33)] = 2
    lab[(D & (z < -.345) & (z > -.47) & (x > .52) & (y < -.075)) | ((z < -.345) & (z > -.47) & (x > .600))] = 5
    lab[(z > -.33) & (z < -.28) & (y > -.045) & (x < .57)] = 2; lab[(rr < .112) & (up < .05) & (z > -.07)] = 2
    lab[(rr > .1075) & (up > .045) & (z < .42) & ((x > .80) | (up > .085))] = 3
    lab[D & (z > .51) & (x > .62)] = 3; lab[Y & (z > .49) & (x > .60) & (x < .66)] = 3; lab[(x > .625) & (x < .68) & D & (z > .45) & (z < .50) & (v > .16)] = 3
    lab[((np.abs(m) < .12) & (u < .205) & (z > .1) & (v < .205)) | ((v < .09) & (u < .23) & (m < .06) & (z > .1) & (v > -.35) & (m > -.12))] = 4
    lab[(v > .215) & (u > .19)] = 3; lab[Y & (z > .48) & (x > .565)] = 3
    lab[(u < .262) & (v < .10) & (m < .025) & (m > -.12) & (z > .1)] = 4
    lab[(x > .555) & (x < .612) & (z > .41) & (z < .475) & (y > .06) & (y < .18) & ~(Y & (z > .465))] = 4            # the cup the hand hangs by
    lab = grow(lab, a, b, cost, n); lab = even(lab, a, b, np.exp(-6 * con) / L.clip(1e-4) ** .5, n, 6)
    return lab
def smooth(t): t = np.clip(t, 0, 1); return t * t * (3 - 2 * t)
def arm_bones(co, part):                           # for every corner: two bones and how much of the second. 0 base 1 turret 2 beam 3 forearm 4 hand, then 5.. fingers x3, thumb x2
    n = len(co); A = part.copy(); B = part.copy(); w = np.zeros(n)
    hz = part == 5; A[hz] = 1; B[hz] = 2; w[hz] = smooth((co[hz, 2] + .455) / .10)
    h = part == 4; q = co - O; uv = np.stack([q[:, 0], q @ HV], 1)
    best = np.full(n, 9.); who = np.zeros(n, int); arc = np.zeros(n)
    for f, J in enumerate(FING + [THUMB]):
        J = np.array(J); at = 0
        for i in range(len(J) - 1):
            p, r = J[i], J[i + 1]; ln = np.linalg.norm(r - p); t = ((uv - p) @ (r - p)) / ln ** 2
            t = np.clip(t, 0 if i else -1.5, 1 if i < len(J) - 2 else 1.6); d = np.linalg.norm(uv - p - t[:, None] * (r - p), axis=1)
            m = d < best; best[m] = d[m]; who[m] = f; arc[m] = at + t[m] * ln; at += ln
    for f in range(4):
        J = np.array(FING[f]); l = np.linalg.norm(np.diff(J, axis=0), axis=1); k = 5 + 3 * f; m = h & (who == f)
        for j, (c, hw) in enumerate([(0, .022), (l[0], .026), (l[0] + l[1], .012)]):  # knuckle, rubber, rubber
            s = smooth((arc - c + hw) / (2 * hw)); g = m & (s > 0); A[g] = 4 if j == 0 else k + j - 1; B[g] = k + j; w[g] = s[g]
    m = h & (who == 4) & (q[:, 0] < -.10); l = np.linalg.norm(np.diff(np.array(THUMB), axis=0), axis=1)
    for j, (c, hw) in enumerate([(-.012, .03), (l[0], .02)]):
        s = smooth((arc - c + hw) / (2 * hw)); g = m & (s > 0); A[g] = 4 if j == 0 else 17; B[g] = 17 + j; w[g] = s[g]
    w[A == B] = 0
    return A, B, w

# ---- the spray arm: bent at its elbow disc and at its ribbed wrist ----
E1, E2 = np.array([.440, .10, .162]), np.array([-.215, .06, -.185])
def spray_parts(cen, nor, col, tri, nv):           # 0 mount, link and disc; 1 forearm, hand and can; 2 the yellow hose; 3 the black one
    n = len(cen); a, b = linked(tri, nv); con, L = crease(cen, nor, a, b); x, y, z = cen.T; lab = np.full(n, -1)
    Y = (col[:, 0] > .5) & (col[:, 0] - col[:, 2] > .25); r = np.hypot(x - E1[0], z - E1[2]); edge = .345 + (z + .04) * .24      # the yoke's back edge
    lab[r < .122] = 0; lab[(x > .56) & (z > .115)] = 0
    lab[(x < .30) & (r > .14)] = 1; lab[(x < edge) & (z < .05) & (z > -.10) & (r > .14)] = 1; lab[(r > .132) & (x < .36) & (z > .0)] = 1
    lab[Y & (z < .085) & (x > .37) & (r > .13)] = 2; lab[~Y & (z < .02) & (x > .41) & (r > .145) & (x < .56)] = 3; lab[(z < -.15) & (x > .30)] = 3
    lab = grow(lab, a, b, L * (1 + 80 * con) + .02 * (Y[a] != Y[b]), n); return even(lab, a, b, np.exp(-6 * con) / L.clip(1e-4) ** .5, n, 4, 40)
def spray_bones(co, part):
    n = len(co); A = (part == 1).astype(int); B = A.copy(); w = np.zeros(n); x, y, z = co.T
    for p, (x0, x1) in ((2, (.62, .37)), (3, (.50, .29))): m = part == p; A[m] = 0; B[m] = 1; w[m] = smooth((x[m] - x0) / (x1 - x0))
    d = (co - E2) @ np.array([-.93, 0, -.36]); h = smooth((d + .07) / .15); h[(z > -.06) & (x < -.2)] = 1; h[x < -.36] = 1; m = (part == 1) & (h > 0); A[m] = 1; B[m] = 2; w[m] = h[m]
    return A, B, w

# ---- what every model goes through ----
def emit_setup(mat):
    nt = mat.node_tree; return nt, next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
def lay_out(lo, weight):                           # a new layout, each island sized by `weight(faces)`
    for o in bpy.data.objects: o.select_set(False)
    lo.select_set(True); bpy.context.view_layer.objects.active = lo
    while lo.data.uv_layers: lo.data.uv_layers.remove(lo.data.uv_layers[0])
    lo.data.uv_layers.new(name='uv')
    for p in lo.data.polygons: p.use_smooth = True
    lo.data.set_sharp_from_angle(angle=math.radians(40))
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(72), island_margin=0.0, area_weight=0.3, scale_to_bounds=False)
    bpy.ops.object.mode_set(mode='OBJECT')
    if weight:
        bm = bmesh.new(); bm.from_mesh(lo.data); ul = bm.loops.layers.uv.active; bm.faces.ensure_lookup_table(); seen = set()
        for f in bm.faces:
            if f.index in seen: continue
            st = [f]; seen.add(f.index); isl = []
            while st:
                g = st.pop(); isl.append(g)
                for l in g.loops:
                    o2 = l.link_loop_radial_next
                    if o2 is l or o2.face.index in seen: continue
                    if (l[ul].uv - o2.link_loop_next[ul].uv).length < 1e-5 and (l.link_loop_next[ul].uv - o2[ul].uv).length < 1e-5: seen.add(o2.face.index); st.append(o2.face)
            k = weight(isl)
            for g in isl:
                for l in g.loops: l[ul].uv = l[ul].uv * k
        bm.to_mesh(lo.data); bm.free()
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.pack_islands(rotate=True, margin_method='FRACTION', margin=0.0024, shape_method='CONCAVE')
    bpy.ops.object.mode_set(mode='OBJECT')
def baker(lo):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.device = 'CPU'
    bk = bpy.data.materials.new('bake'); bk.use_nodes = True
    if lo.data.materials:
        for i in range(len(lo.data.materials)): lo.data.materials[i] = bk
    else: lo.data.materials.append(bk)
    def target(name, data):
        im = bpy.data.images.new(name, SIZE, SIZE, alpha=False, float_buffer=False); im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
        n = bk.node_tree.nodes.new('ShaderNodeTexImage'); n.image = im; bk.node_tree.nodes.active = n; return im
    return sc, target
def save(im, name): im.filepath_raw = os.path.join(out, name); im.file_format = 'PNG'; im.save(); print('baked', name)
def emit(nt, sock):
    outn = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); em = nt.nodes.get('EM') or nt.nodes.new('ShaderNodeEmission'); em.name = 'EM'
    nt.links.new(sock, em.inputs['Color']); nt.links.new(em.outputs[0], outn.inputs['Surface'])
def bake_from(hi, lo, cage=.005, far=.016, ao=.12):
    sc, target = baker(lo); nt, bsdf = emit_setup(hi.data.materials[0])
    for o in bpy.data.objects: o.select_set(False)
    hi.select_set(True); lo.select_set(True); bpy.context.view_layer.objects.active = lo
    B = dict(use_selected_to_active=True, cage_extrusion=cage, max_ray_distance=far, margin=10)
    im = target('col', False); emit(nt, bsdf.inputs['Base Color'].links[0].from_socket); bpy.ops.object.bake(type='EMIT', **B); save(im, 'col.png')
    im = target('mr', True); emit(nt, bsdf.inputs['Metallic'].links[0].from_node.inputs[0].links[0].from_socket); bpy.ops.object.bake(type='EMIT', **B); save(im, 'mr.png')
    nt.links.new(bsdf.outputs[0], next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL').inputs['Surface'])
    im = target('nrm', True); bpy.ops.object.bake(type='NORMAL', normal_space='TANGENT', **B); save(im, 'nrm.png')
    hi.select_set(False); hi.hide_render = True; sc.cycles.samples = 48; sc.world = sc.world or bpy.data.worlds.new('w'); sc.world.light_settings.distance = ao
    im = target('ao', True); bpy.ops.object.bake(type='AO', margin=10); save(im, 'ao.png')
def corners(m):                                    # (corner data, triangles, each triangle's part)
    m.calc_loop_triangles(); nl = len(m.loops); cn = np.empty(nl * 3, 'f'); m.corner_normals.foreach_get('vector', cn); cn = cn.reshape(-1, 3)
    vi = np.empty(nl, 'i'); m.loops.foreach_get('vertex_index', vi); co = np.empty(len(m.vertices) * 3, 'f'); m.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    uu = np.empty(nl * 2, 'f'); m.uv_layers[0].data.foreach_get('uv', uu); uu = uu.reshape(-1, 2)
    tr = np.array([t.loops[:] for t in m.loop_triangles]); pt = np.array([m.polygons[t.polygon_index].material_index for t in m.loop_triangles])
    lp = np.zeros(nl, int); lp[tr.ravel()] = np.repeat(pt, 3)
    return co[vi], cn, uu, tr, lp, vi
def pack(name, pos, nrm, uv, tr, a, b, w, **more):
    row = np.concatenate([pos.round(5), nrm.round(2), uv.round(5), a[:, None], b[:, None], w.round(2)[:, None]], 1)
    uq, inv = np.unique(row, axis=0, return_inverse=True); tr = inv.ravel()[tr]; tr = tr[(tr[:, 0] != tr[:, 1]) & (tr[:, 1] != tr[:, 2]) & (tr[:, 0] != tr[:, 2])]
    np.savez(os.path.join(out, name + '.npz'), v=uq.astype('f'), t=tr.astype('i'), **more); print(name, len(uq), 'verts', len(tr), 'tris')
class Extra:                                       # hidden pieces put in at the joints, all one dark paint
    def __init__(s, spot): s.p = []; s.n = []; s.t = []; s.b = []; s.spot = spot
    def add(s, p, n, t, bone):
        k = sum(len(q) for q in s.p); s.p.append(np.array(p, float)); s.n.append(np.array(n, float)); s.t.append(np.array(t, int) + k); s.b.append(np.full(len(p), bone))
    def ball(s, c, r, bone, N=20):
        p = []; t = []
        for i in range(N // 2 + 1):
            for j in range(N + 1):
                th, ph = math.pi * i / (N // 2), 2 * math.pi * j / N; p.append((math.sin(th) * math.cos(ph), math.sin(th) * math.sin(ph), math.cos(th)))
        W = N + 1
        for i in range(N // 2):
            for j in range(N): q = i * W + j; t += [(q, q + W, q + 1), (q + 1, q + W, q + W + 1)]
        p = np.array(p); s.add(np.array(c) + p * r, p, t, bone)
    def drum(s, c, ax, r, h0, h1, bone, N=40):
        ax = np.array(ax, float); ax /= np.linalg.norm(ax); e = np.cross(ax, [1, 0, 0]); e /= np.linalg.norm(e); f = np.cross(ax, e); p = []; n = []; t = []
        for j in range(N + 1):
            d = math.cos(2 * math.pi * j / N) * e + math.sin(2 * math.pi * j / N) * f
            for h in (h0, h1): p.append(np.array(c) + d * r + ax * h); n.append(d)
        for j in range(N): q = 2 * j; t += [(q, q + 2, q + 1), (q + 1, q + 2, q + 3)]
        for h, sg in ((h0, -1), (h1, 1)):
            k = len(p); p.append(np.array(c) + ax * h); n.append(ax * sg)
            for j in range(N + 1): p.append(p[2 * j + (h == h1)]); n.append(ax * sg)
            for j in range(N): t.append((k, k + 1 + j + (sg > 0) * 0, k + 2 + j) if sg < 0 else (k, k + 1 + j, k + 2 + j))
        s.add(p, n, t, bone)
    def skirt(s, pos, tr, part, p0, to, bone, sel=None):   # a part's open rim, drawn in toward the joint
        t = tr[part == p0]; q = {}
        key = [tuple(v) for v in pos.round(4)]
        for a, b, c in t.tolist():
            for i, j in ((a, b), (b, c), (c, a)):
                if (key[j], key[i]) in q: del q[(key[j], key[i])]
                else: q[(key[i], key[j])] = (i, j)
        p = []; n = []; f = []; m = 0
        for i, j in q.values():
            A, B = pos[i], pos[j]
            if sel is not None and not sel((A + B) / 2): continue
            C, D = A + (np.array(to(A)) - A), B + (np.array(to(B)) - B); nn = np.cross(B - A, C - A); nn = -nn / (np.linalg.norm(nn) + 1e-9)
            k = len(p); p += [A, B, C, D]; n += [nn] * 4; f += [(k, k + 2, k + 1), (k + 1, k + 2, k + 3)]; m += 1
        print('skirt', p0, m, 'edges')
        if p: s.add(p, n, f, bone)
    def on(s, pos, nrm, uv, tr, a, b, w):
        if not s.p: return pos, nrm, uv, tr, a, b, w
        p, n, t, bo = np.concatenate(s.p), np.concatenate(s.n), np.concatenate(s.t), np.concatenate(s.b); k = len(pos)
        return np.concatenate([pos, p]), np.concatenate([nrm, n]), np.concatenate([uv, np.tile(s.spot, (len(p), 1))]), np.concatenate([tr, t + k]), np.concatenate([a, bo]), np.concatenate([b, bo]), np.concatenate([w, np.zeros(len(p))])
def split_parts(lo, lab, apart):                   # the shell comes apart between the pairs of labels that move against each other
    bm = bmesh.new(); bm.from_mesh(lo.data); bm.faces.ensure_lookup_table()
    for f in bm.faces: f.material_index = int(lab[f.index])
    es = [e for e in bm.edges if len(e.link_faces) == 2 and frozenset((e.link_faces[0].material_index, e.link_faces[1].material_index)) in apart]
    bmesh.ops.split_edges(bm, edges=es)
    seen = set(); kill = []                        # crumbs left at the cuts
    for f in bm.faces:
        if f in seen: continue
        st = [f]; seen.add(f); isl = []
        while st:
            g = st.pop(); isl.append(g)
            for e in g.edges:
                for h in e.link_faces:
                    if h not in seen: seen.add(h); st.append(h)
        if len(isl) < 400: kill += isl
        else: print('piece', len(isl), 'part', max(set(g.material_index for g in isl[::50]), key=[g.material_index for g in isl[::50]].count))
    bmesh.ops.delete(bm, geom=kill, context='FACES'); bm.to_mesh(lo.data); bm.free()
def thin(lo, tris, keep=None):
    for o in bpy.data.objects: o.select_set(False)
    m = lo.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, tris / len(lo.data.polygons)); m.use_collapse_triangulate = True
    if keep is not None:
        g = lo.vertex_groups.new(name='k')
        for lv in np.unique(keep): g.add(np.nonzero(keep == lv)[0].tolist(), float(lv), 'REPLACE')
        m.vertex_group = 'k'; m.invert_vertex_group = True; m.vertex_group_factor = 1.2
    bpy.context.view_layer.objects.active = lo; lo.select_set(True); bpy.ops.object.modifier_apply(modifier='d'); print('thinned to', len(lo.data.polygons))
def look(lo, name, views, res=900):                # what the owner would see, for a check by eye
    pass

if what != 'pod':
    bpy.ops.wm.open_mainfile(filepath=src, load_ui=False, use_scripts=False); sc = bpy.context.scene
    hi = next(o for o in bpy.data.objects if o.type == 'MESH')
    for o in list(bpy.data.objects):
        if o is not hi: bpy.data.objects.remove(o)
    hi.matrix_world = Matrix.Identity(4) if np.allclose(np.array(hi.matrix_world), np.eye(4), atol=1e-5) else hi.matrix_world
    bpy.context.view_layer.objects.active = hi; hi.select_set(True); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    nt, bsdf = emit_setup(hi.data.materials[0]); col_img = bsdf.inputs['Base Color'].links[0].from_node.image
    if what == 'arm':                              # one of the twins
        bm = bmesh.new(); bm.from_mesh(hi.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.x < 0], context='VERTS'); bm.to_mesh(hi.data); bm.free()
    co, tri, cen, nor, ls = arrays(hi.data); col = paint(hi.data, col_img, ls)
    def lowcopy(): lo = hi.copy(); lo.data = hi.data.copy(); lo.name = what + '_low'; sc.collection.objects.link(lo); return lo
    if what == 'arm':
        lab = arm_parts(cen, nor, col, tri, len(co)); np.savez(os.path.join(out, 'seg.npz'), lab=lab)
        print('parts', {i: int((lab == i).sum()) for i in range(6)})
        if os.environ.get('ONLY') == 'seg': sys.exit()
        lo = lowcopy(); lo.data.materials.clear()
        for i in range(6): lo.data.materials.append(bpy.data.materials.new('p%d' % i))
        split_parts(lo, lab, {frozenset(p) for p in ((0, 1), (0, 2), (0, 5), (1, 2), (2, 3), (3, 4), (2, 4))})
        me = lo.data; c2 = np.empty(len(me.vertices) * 3, 'f'); me.vertices.foreach_get('co', c2); c2 = c2.reshape(-1, 3)
        thin(lo, TRIS, np.where(c2[:, 2] < -.5, .1, np.where((c2 - O) @ HV < .02, .8, .5)))
        lay_out(lo, lambda isl: .6 if np.mean([g.calc_center_median().z for g in isl]) < -.5 else 1.0)
        bake_from(hi, lo)
        pos, nrm, uv, tr, part, vi = corners(lo.data); tp = part[tr[:, 0]]
        z = pos[tr].mean(1)[:, 2]; dark = uv[tr].mean(1)[np.argmin(np.linalg.norm(pos[tr].mean(1) - np.array([.55, -.12, -.40]), axis=1))]
        A, B, w = arm_bones(pos.astype(float), part); X = Extra(dark)
        X.skirt(pos, tr, tp, 2, lambda p: (np.array([.462, -.05, -.45]) * .55 + p * .45), 2, lambda m: m[2] < -.28 and m[0] < .58)
        X.skirt(pos, tr, tp, 3, lambda p: p + (P2 - p) * np.array([.55, .12, .55]), 3, lambda m: np.linalg.norm(m - P2) < .19)
        X.skirt(pos, tr, tp, 4, lambda p: p + (P3 - p) * .75, 4, lambda m: np.linalg.norm(m - P3) < .14)
        X.drum(P2, [0, .995, -.09], .1015, -.085, .085, 2); X.ball(P3, .052, 3); X.drum([.465, -.05, -.40], [0, 0, 1], .085, -.09, .035, 1)
        pos, nrm, uv, tr, A, B, w = X.on(pos, nrm, uv, tr, A, B, w)
        pack('mesh', pos, nrm, uv, tr, A, B, w, p1=P1, p2=P2, p3=P3)
    if what == 'spray':
        lab = spray_parts(cen, nor, col, tri, len(co)); np.savez(os.path.join(out, 'seg.npz'), lab=lab)
        print('parts', {i: int((lab == i).sum()) for i in range(4)})
        if os.environ.get('ONLY') == 'seg': sys.exit()
        lo = lowcopy(); lo.data.materials.clear()
        for i in range(4): lo.data.materials.append(bpy.data.materials.new('p%d' % i))
        split_parts(lo, lab, {frozenset((0, 1))}); thin(lo, TRIS)
        lay_out(lo, lambda isl: .35 if np.mean([g.calc_center_median().x for g in isl]) > .68 else (.6 + .4 * min(1, 2 * sum(max(0, -g.normal.y) * g.calc_area() for g in isl) / (sum(g.calc_area() for g in isl) + 1e-9))))
        bake_from(hi, lo, .006, .02)
        pos, nrm, uv, tr, part, vi = corners(lo.data); tp = part[tr[:, 0]]
        dark = uv[tr].mean(1)[np.argmin(np.linalg.norm(pos[tr].mean(1) - np.array([.44, .22, .05]), axis=1))]; A, B, w = spray_bones(pos.astype(float), part); X = Extra(dark)
        X.skirt(pos, tr, tp, 1, lambda p: p + (E1 - p) * np.array([.5, .1, .5]), 1, lambda m: np.hypot(m[0] - E1[0], m[2] - E1[2]) < .24)
        X.drum(E1, [0, 1, 0], .118, -.10, .10, 0); pos, nrm, uv, tr, A, B, w = X.on(pos, nrm, uv, tr, A, B, w)
        pack('mesh', pos, nrm, uv, tr, A, B, w, e1=E1, e2=E2)
    if what == 'can':
        lo = lowcopy(); thin(lo, TRIS); lay_out(lo, None); bake_from(hi, lo, .008, .03, .25)
        pos, nrm, uv, tr, part, vi = corners(lo.data); k = np.zeros(len(pos), int); pack('mesh', pos, nrm, uv, tr, k, k, np.zeros(len(pos)))
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, 'built.blend'), compress=True)
else:
    # ---- the pod, in the robot's own units, its middle at the origin and its top at 0; +X is outward. Parts: 0 housing, 1 flap (its hinge at
    #      HINGE, shut = laid over the top), 2 and 3 the gears. The second weight marks what shines. ----
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    sc = bpy.context.scene; HINGE = (14.6, 0, -1.2); G1, G2 = (12.4, -3.1, -.6), (12.4, 3.0, .2); objs = []
    def mat(name, base, rough, metal, edge=(.50, .50, .55), wear=.8):
        m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes; L = nt.links; N.clear(); out_ = N.new('ShaderNodeOutputMaterial'); pb = N.new('ShaderNodeBsdfPrincipled'); L.new(pb.outputs[0], out_.inputs[0])
        tc = N.new('ShaderNodeNewGeometry'); n1 = N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = .55; n1.inputs['Detail'].default_value = 8; L.new(tc.outputs['Position'], n1.inputs['Vector'])
        n2 = N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 3.2; n2.inputs['Detail'].default_value = 10; n2.inputs['Roughness'].default_value = .7; L.new(tc.outputs['Position'], n2.inputs['Vector'])
        bv = N.new('ShaderNodeBevel'); bv.samples = 12; bv.inputs['Radius'].default_value = .22
        dt = N.new('ShaderNodeVectorMath'); dt.operation = 'DOT_PRODUCT'; L.new(bv.outputs[0], dt.inputs[0]); L.new(tc.outputs['True Normal'], dt.inputs[1])
        def math_(op, a, b, clamp=False):
            q = N.new('ShaderNodeMath'); q.operation = op; q.use_clamp = clamp
            for i, v in enumerate((a, b)):
                if isinstance(v, (int, float)): q.inputs[i].default_value = v
                else: L.new(v, q.inputs[i])
            return q.outputs[0]
        ed = math_('MULTIPLY', math_('SUBTRACT', 1, dt.outputs['Value']), 9, True); wr = math_('MULTIPLY', ed, math_('MULTIPLY', math_('SUBTRACT', n2.outputs[0], .34), 3.4, True), True); wr = math_('MULTIPLY', wr, wear, True)
        tone = N.new('ShaderNodeMix'); tone.data_type = 'RGBA'; tone.inputs['A'].default_value = (*[c * .72 for c in base], 1); tone.inputs['B'].default_value = (*[min(1, c * 1.28) for c in base], 1); L.new(math_('MULTIPLY', math_('SUBTRACT', n1.outputs[0], .3), 2.4, True), tone.inputs['Factor'])
        cm = N.new('ShaderNodeMix'); cm.data_type = 'RGBA'; L.new(wr, cm.inputs['Factor']); L.new(tone.outputs['Result'], cm.inputs['A']); cm.inputs['B'].default_value = (*edge, 1)
        ro = math_('SUBTRACT', math_('ADD', rough, math_('MULTIPLY', math_('SUBTRACT', n2.outputs[0], .5), .35)), math_('MULTIPLY', wr, .18), True)
        bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .10; bp.inputs['Distance'].default_value = .08; L.new(n2.outputs[0], bp.inputs['Height']); L.new(bv.outputs[0], bp.inputs['Normal']); L.new(bp.outputs[0], pb.inputs['Normal'])
        cc = N.new('ShaderNodeCombineColor'); L.new(ro, cc.inputs['Green']); cc.inputs['Blue'].default_value = metal
        e1 = N.new('ShaderNodeEmission'); L.new(cm.outputs['Result'], e1.inputs[0]); e2 = N.new('ShaderNodeEmission'); L.new(cc.outputs[0], e2.inputs[0]); m['col'] = e1.name; m['mr'] = e2.name; m['pb'] = pb.name; return m
    M = {'gun': mat('gun', (.055, .058, .072), .46, .85), 'dark': mat('dark', (.016, .017, .022), .62, .5, wear=.25), 'steel': mat('steel', (.17, .175, .20), .38, .95, (.62, .62, .68)),
         'yellow': mat('yellow', (.80, .40, .012), .42, .10, (.30, .28, .26), .7), 'bronze': mat('bronze', (.36, .17, .055), .36, .95, (.85, .60, .32), .9), 'lamp': mat('lamp', (1, .42, .03), .3, 0, (1, .6, .2), 0)}
    def put(me, part, m, at=(0, 0, 0), rot=None, bevel=.18, seg=2):
        o = bpy.data.objects.new('x', me); sc.collection.objects.link(o); me.materials.append(M[m]); o['part'] = part; o['lamp'] = int(m == 'lamp')
        o.matrix_world = Matrix.Translation(at) @ (rot.to_4x4() if rot else Matrix.Identity(4))
        if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(30); b.harden_normals = False
        objs.append(o); return o
    def prism(pts, h, part, m, at=(0, 0, 0), rot=None, bevel=.18, seg=2):   # an outline in XY, raised by h along Z
        bm = bmesh.new(); a = [bm.verts.new((x, y, 0)) for x, y in pts]; b = [bm.verts.new((x, y, h)) for x, y in pts]; n = len(pts)
        bm.faces.new(a[::-1]); bm.faces.new(b)
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('p'); bm.to_mesh(me); bm.free(); return put(me, part, m, at, rot, bevel, seg)
    def box(w, d, h, part, m, at, rot=None, bevel=.18): return prism([(-w / 2, -d / 2), (w / 2, -d / 2), (w / 2, d / 2), (-w / 2, d / 2)], h, part, m, at, rot, bevel)
    def lathe(prof, part, m, at=(0, 0, 0), rot=None, N=56, a0=0, a1=2 * math.pi, bevel=0):
        bm = bmesh.new(); full = abs(a1 - a0 - 2 * math.pi) < 1e-6; K = N if full else N + 1
        R = [[bm.verts.new((r * math.cos(a0 + (a1 - a0) * i / N), r * math.sin(a0 + (a1 - a0) * i / N), z)) for r, z in prof] for i in range(K)]
        for i in range(N):
            for j in range(len(prof) - 1): bm.faces.new((R[i][j], R[(i + 1) % K][j], R[(i + 1) % K][j + 1], R[i][j + 1]))
        if not full:
            for q in (R[0], R[-1]): bm.faces.new(q)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('l'); bm.to_mesh(me); bm.free(); return put(me, part, m, at, rot, bevel)
    def bolt(part, at, rot=None, r=.42, h=.28, m='steel'): return prism([(r * math.cos(i * math.pi / 3), r * math.sin(i * math.pi / 3)) for i in range(6)], h, part, m, at, rot, .07, 1)
    Rx = lambda d: Matrix.Rotation(math.radians(d), 3, 'X'); Ry = lambda d: Matrix.Rotation(math.radians(d), 3, 'Y'); Rz = lambda d: Matrix.Rotation(math.radians(d), 3, 'Z')
    # the housing: a drum with a stepped collar, buttresses, lamps let into its side
    lathe([(0, -2.6), (9.0, -2.6), (9.0, -.15), (9.35, .12), (10.0, .12), (10.35, -.25), (10.35, -1.5), (9.9, -1.9), (9.9, -2.5), (10.3, -2.9), (10.3, -8.6), (10.9, -9.2), (10.9, -10.8), (0, -10.8)], 0, 'gun')
    lathe([(9.02, -.9), (9.02, -.5), (9.3, -.5), (9.3, -.9)], 0, 'dark')
    for i in range(12):
        a = i * 30 + 15
        if abs((a + 180) % 360 - 180) > 40: bolt(0, (9.68 * math.cos(math.radians(a)), 9.68 * math.sin(math.radians(a)), .10), Rz(a), .30, .2)
    for a in (48, 96, 144, 192, 240, 288, 312):
        r = Rz(a); c = r @ Vector((10.4, 0, -10.6)); prism([(-1.0, -1.5), (.75, -1.15), (.75, 1.15), (-1.0, 1.5)], 9.4, 0, 'gun', c, r, .22)
        c = r @ Vector((11.15, 0, -2.6)); bolt(0, c, r @ Ry(90), .34, .2); c = r @ Vector((11.15, 0, -9.2)); bolt(0, c, r @ Ry(90), .34, .2)
    for a in (72, 120, 168, 216, 264, 300):
        w = 12 if a not in (300, 72) else 6; lathe([(10.2, -6.4), (10.48, -6.4), (10.48, -5.0), (10.2, -5.0)], 0, 'lamp', N=8, a0=math.radians(a - w), a1=math.radians(a + w))
        for z in (-6.75, -4.95): lathe([(10.2, z), (10.62, z), (10.62, z + .3), (10.2, z + .3)], 0, 'steel', N=8, a0=math.radians(a - w - 1.2), a1=math.radians(a + w + 1.2))
    # the arm of the hinge, outward, with the cheeks that carry the gears
    prism([(8.6, -5.6), (14.2, -5.0), (15.6, -3.6), (15.6, 3.6), (14.2, 5.0), (8.6, 5.6)], 6.8, 0, 'gun', (0, 0, -10.8), None, .3)
    for y in (-5.5, 4.6): prism([(9.6, -10.2), (16.2, -10.2), (16.2, -1.6), (15.2, .4), (13.9, .4), (10.6, -3.2), (9.6, -3.2)], .9, 0, 'steel', (0, y + .9, 0), Rx(90), .16)
    for y in (-5.2, 5.5): lathe([(0, 0), (1.25, 0), (1.25, .5), (.8, .62), (0, .62)], 0, 'yellow', (HINGE[0], y - (.6 if y < 0 else 0), HINGE[2]), Rx(90) if y < 0 else Rx(-90), N=24)
    lathe([(0, -4.6), (.55, -4.6), (.55, 4.6), (0, 4.6)], 0, 'steel', HINGE, Rx(90), N=16)
    lathe([(0, -5.0), (.42, -5.0), (.42, 5.0), (0, 5.0)], 0, 'steel', (G1[0], 0, G1[2]), Rx(90), N=14)
    # the flap, drawn standing up: z away from the hinge, its inside toward -X
    W, H = 7.6, 17.2; outl = [(-W, .9), (-W + 1.2, 0), (W - 1.2, 0), (W, .9), (W, H - 5.2), (W - 3.6, H), (-W + 3.6, H), (-W, H - 5.2)]
    side = Matrix(((0, 0, 1), (1, 0, 0), (0, 1, 0)))      # outline x -> y, outline y -> z, height -> x
    def flap(pts, h, m, x, bevel=.2): return prism(pts, h, 1, m, (HINGE[0] + x, 0, HINGE[2]), side, bevel)
    def inset(p, d): q = np.array(p); c = q.mean(0); return [tuple(c + (v - c) * np.array([1 - d / W, 1 - 2 * d / H])) for v in q]
    flap(outl, 1.7, 'gun', .5, .42); flap(inset(outl, 1.0), .45, 'dark', .2, .1)
    n = len(outl); ins = inset(outl, 1.25)
    for i in range(n):                                    # a raised frame all round
        j = (i + 1) % n; flap([outl[i], outl[j], ins[j], ins[i]], .75, 'gun', -.12, .16)
    for p in inset(outl, .62): 
        bolt(1, (HINGE[0] - .10, p[0], HINGE[2] + p[1]), Ry(-90), .30, .18)
    def bar(y, z, w, ang=0):
        r = Rx(ang)
        for m, ww, hh, x, t, b in (('steel', w + .9, 1.75, -.02, .34, .22), ('dark', w + .4, 1.3, -.06, .30, .1), ('lamp', w, .92, -.22, .38, .14)):
            prism([(-ww / 2, -hh / 2 + .3), (-ww / 2 + .3, -hh / 2), (ww / 2 - .3, -hh / 2), (ww / 2, -hh / 2 + .3), (ww / 2, hh / 2 - .3), (ww / 2 - .3, hh / 2), (-ww / 2 + .3, hh / 2), (-ww / 2, hh / 2 - .3)], t, 1, m, (HINGE[0] + x, y, HINGE[2] + z), r @ side, b)
    bar(0, 14.6, 5.4); bar(0, 8.4, 5.8); bar(0, 2.7, 4.4)
    prism([(-4.6, 9.7), (4.6, 9.7), (4.6, 13.2), (-4.6, 13.2)], .3, 1, 'steel', (HINGE[0] + .06, 0, HINGE[2]), side, .1)
    for i in range(9): prism([(-4.2 + i * 1.05 - .28, 10.0), (-4.2 + i * 1.05 + .28, 10.0), (-4.2 + i * 1.05 + .28, 12.9), (-4.2 + i * 1.05 - .28, 12.9)], .42, 1, 'dark', (HINGE[0] - .12, 0, HINGE[2]), side, .08)
    for y in (-5.3, 5.3): prism([(y - .45, 4.2), (y + .45, 4.2), (y + .45, 11.2), (y - .45, 11.2)], .5, 1, 'steel', (HINGE[0] - .14, 0, HINGE[2]), side, .16)
    for y in (-4.1, 4.1): lathe([(0, -.9), (1.05, -.9), (1.05, .9), (0, .9)], 1, 'steel', (HINGE[0], y, HINGE[2]), Rx(90), N=20, bevel=.1)
    for y in (-4.1, 4.1): box(1.3, 1.7, 2.4, 1, 'gun', (HINGE[0] + .55, y, HINGE[2] + .1))
    def gear(part, at, R, teeth, t):
        pts = []; r0 = R * .84
        for i in range(teeth):
            for f, r in ((-.28, r0), (-.17, R), (.17, R), (.28, r0)): a = 2 * math.pi * (i + f) / teeth; pts.append((r * math.cos(a), r * math.sin(a)))
        prism(pts, t, part, 'bronze', (at[0], at[1] + t / 2, at[2]), Rx(90), .12, 1)
        for sg in (-1, 1):
            rr = Rx(90 if sg < 0 else -90); c = (at[0], at[1] + sg * t / 2, at[2])
            lathe([(R * .66, -.05), (R * .66, .22), (R * .58, .22), (R * .54, -.05)], part, 'bronze', c, rr, N=28); lathe([(0, .5), (R * .22, .5), (R * .27, .4), (R * .27, -.05)], part, 'steel', c, rr, N=18)
            for i in range(5): a = 2 * math.pi * i / 5; q = rr @ Vector((R * .41 * math.cos(a), R * .41 * math.sin(a), -.03)); lathe([(0, .06), (R * .10, .06), (R * .10, 0)], part, 'dark', tuple(Vector(c) + q), rr, N=12)
    gear(2, G1, 4.3, 16, 2.3); gear(3, G2, 3.2, 12, 2.0)
    # one mesh
    dg = bpy.context.evaluated_depsgraph_get(); bm = bmesh.new(); lay = bm.faces.layers.int.new('part'); ll = bm.faces.layers.int.new('lamp'); names = list(M)
    for o in objs:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world); k = len(bm.faces); mi = names.index(o.data.materials[0].name); bm.from_mesh(me); bm.faces.ensure_lookup_table()
        for f in bm.faces[k:]: f[lay] = o['part']; f[ll] = o['lamp']; f.material_index = mi
    bmesh.ops.triangulate(bm, faces=bm.faces); lo = bpy.data.objects.new('pod', bpy.data.meshes.new('pod')); sc.collection.objects.link(lo); bm.to_mesh(lo.data); bm.free()
    for q in names: lo.data.materials.append(M[q])
    for o in objs: bpy.data.objects.remove(o)
    print('pod', len(lo.data.polygons)); keep = [p.material_index for p in lo.data.polygons]
    lay_out(lo, None)
    part = np.empty(len(lo.data.polygons), 'i'); lo.data.attributes['part'].data.foreach_get('value', part); lamp = np.empty(len(part), 'i'); lo.data.attributes['lamp'].data.foreach_get('value', lamp)
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.world = bpy.data.worlds.new('w'); sc.world.light_settings.distance = 4.0
    def go(name, data, kind, samples):
        im = bpy.data.images.new(name, SIZE, SIZE, alpha=False); im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; sc.cycles.samples = samples
        for m in M.values():
            nt = m.node_tree; t = nt.nodes.new('ShaderNodeTexImage'); t.image = im; nt.nodes.active = t; ou = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL')
            nt.links.new(nt.nodes[m['pb'] if kind in ('NORMAL', 'AO') else m[name]].outputs[0], ou.inputs[0])
        lo.select_set(True); bpy.context.view_layer.objects.active = lo
        bpy.ops.object.bake(type='EMIT' if kind == 'EMIT' else kind, margin=8, **({'normal_space': 'TANGENT'} if kind == 'NORMAL' else {})); save(im, name + '.png')
    go('col', False, 'EMIT', 24); go('mr', True, 'EMIT', 24); go('nrm', True, 'NORMAL', 24); go('ao', True, 'AO', 64)
    pos, nrm, uv, tr, _, vi = corners(lo.data); lt = np.array([t.polygon_index for t in lo.data.loop_triangles]); a = np.zeros(len(pos), int); w = np.zeros(len(pos)); a[tr.ravel()] = np.repeat(part[lt], 3); w[tr.ravel()] = np.repeat(lamp[lt], 3)
    pack('mesh', pos, nrm, uv, tr, a, a, w, hinge=HINGE, g1=G1, g2=G2)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, 'built.blend'), compress=True)
print('OK')
