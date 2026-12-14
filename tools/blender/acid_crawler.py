# The Acid Crawler for the 3D arena (js/arena-models.js), made from the owner's own Meshy model of it (the Emerald Venom Spider: a
# pale faceted head with bronze eyes and mandibles, four green body rolls, six chunky ringed legs with hooked claws, one huge glossy
# dark-green abdomen with lime acid glowing through a crack and where it meets the body), its own paint and surface kept.
#
#   Blender -b --factory-startup --python tools/blender/acid_crawler.py -- <out dir> [--src <the Meshy .blend>] [--render] [--groups]
#
# Runs in the background (no window). Writes <out dir>/crawler.glb and <out dir>/crawler.json (its rig, for the game's pose code,
# tools/arena3d/arena3d.mjs crawlerPose). The Meshy file is kept out of git with the other Meshy sources:
# source_assets/acid_crawler/emerald_venom_spider.blend. --render also writes pictures of it as built (crawler-view-*.png), --groups
# pictures of which bone moves which part (crawler-groups-*.png).
#
# What is done to it:
#   reduced   from 827k triangles to 12k, its colour and roughness maps kept as Meshy painted them; the fine shape the
#             reduction loses is baked from the full model into a normal map, so it still looks as sculpted
#   straightened  Meshy left it walking round a bend, seen from above: its spine (head, the four rolls, the abdomen) is unbent onto
#             one straight line, each leg carried with the part of the body it grows from, then turned to face forward and set on
#             the floor at the game's size
#   rigged    each leg cut at its two dark rings into a coxa (Cn: from the body to the first ring), a femur (Fn: to the second) and
#             a tibia with its claw (Tn), and posed straight in the plane the game's leg solver keeps it in, so a leg turns only about
#             the middles of its rings and never comes away from the body; the head (head) nods and turns, the mandibles (JL, JR)
#             close, the abdomen (sac) swells about where it meets the body
#   glowing   the emissive map is not a colour but masks the game lights (arena3d.mjs acid()): R the acid inside the abdomen (all of
#             it a little, most where it meets the body), G the lime Meshy painted on it (its crack and the glow at its front),
#             which blaze as it fills
#
# Everything is in the rig's own space: x to its right, y forward (where it walks), z up, its feet on z = 0, in model units (the
# game draws 0.276 board units per unit). The glTF is written y up, front -Z, as the arena's other models.
import bpy, sys, os, json, math, heapq
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = argv[0] if argv and not argv[0].startswith('--') else os.path.join(ROOT, 'source_assets/arena')
SRC = argv[argv.index('--src') + 1] if '--src' in argv else os.path.join(ROOT, 'source_assets/acid_crawler/emerald_venom_spider.blend')
os.makedirs(OUT, exist_ok=True)

TRIS = 12000                       # triangles kept
K = 78.0                           # model units per Meshy unit (it stands 50 high, as the crawler always has)
LIFT = 1.5                         # its belly lifted this far off the floor, on its legs
# Meshy's bend, seen from above (Meshy units): its spine starts at the head's middle H0, runs back along +y and turns by TH degrees
# toward +x between S1 and S2 along it, to the abdomen (whose middle, seen from above, is AB)
SPINE = dict(h0=(-0.13, -0.68), s1=0.3, s2=0.95, th=34.0)
AB = dict(c=(0.251, 0.497), r=0.47)
Y0 = 0.62                          # how far along the straightened spine the rig's middle is (from the head's middle, Meshy units)
NECKY, BODYY = 0.16, 0.55          # where the head joins the first roll, and the body's middle (along the spine, Meshy units)
GAIT = dict(reach=12.0, lift=7.0)  # how far a foot moves fore and aft of where it rests, walking, and how high it lifts (model units)
REST = 0.76                        # a resting leg reaches about this share of its full length from its first ring to its foot
TILT = 0.3                         # its coxa slopes up out of the body no more than this (radians; Meshy raised some higher, out of reach of the floor)
JAW = dict(y=59.5, z=19.5, x=13.0)   # the mandibles: in front of this (y), below this (z), this near the middle (rig units, as built)
SAC_GROW = 0.5                     # the abdomen grows this share of the game's swell (1.85 full: the abdomen alone is huge already)
TEX = 1024                         # the colour map; the normal map, the roughness and the glow masks half that


def gpu(sc):
    sc.render.engine = 'CYCLES'
    try:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type = 'METAL'; prefs.get_devices()
        for d in prefs.devices: d.use = True
        sc.cycles.device = 'GPU'
    except Exception as e:
        print("no GPU:", e); sc.cycles.device = 'CPU'


def only(*obs):
    for o in bpy.context.scene.objects:
        if o: o.select_set(False)
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]


def N(nt, kind, **kw):
    n = nt.nodes.new(kind)
    for k, v in kw.items():
        if k in n.inputs: n.inputs[k].default_value = v
        else: setattr(n, k, v)
    return n


def L(nt, a, b): nt.links.new(a, b)


def image(name, size, data, pixels=None):
    im = bpy.data.images.new(name, size, size, alpha=False, float_buffer=False)
    im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
    if pixels is not None: im.pixels[:] = pixels.ravel()
    return im


def px(im): return np.array(im.pixels[:], np.float32).reshape(im.size[1], im.size[0], 4)


def resized(src, name, size, data):
    """A copy of one of Meshy's maps at the game's size."""
    im = src.copy(); im.scale(size, size)
    out = image(name, size, data, px(im)); bpy.data.images.remove(im)
    return out


# ---------------------------------------------------------------- the legs' joints: the same solve as the game's (arena3d.mjs legSolve)
def leg_solve(P, S, F):
    """A leg (its lengths P) from its socket S to its foot F: its heading, and its coxa's, femur's and tibia's starts and slopes."""
    S, F = Vector(S), Vector(F)
    psi = math.atan2(F.y - S.y, F.x - S.x)
    u = Vector((math.cos(psi), math.sin(psi), 0))
    H = S + P['coxa'] * (math.cos(P['tilt']) * u + Vector((0, 0, math.sin(P['tilt']))))
    h = (F - H).to_2d().dot(u.to_2d()); v = F.z - H.z      # (along its heading, signed: a foot may come in under the knee)
    fe, ti = P['femur'], P['tibia']
    D = min(max(math.hypot(h, v), abs(fe - ti) + 0.01), fe + ti - 0.01)
    t1 = math.atan2(v, h) + math.acos(max(-1, min(1, (fe ** 2 + D ** 2 - ti ** 2) / (2 * fe * D))))
    Kn = H + fe * (math.cos(t1) * u + Vector((0, 0, math.sin(t1))))
    t2 = math.atan2(F.z - Kn.z, (F - Kn).to_2d().dot(u.to_2d()))
    return psi, [(S, P['tilt']), (H, t1), (Kn, t2)]


def frame(o, psi, th):              # a segment's frame: its x along it, at o, heading psi, sloping up th (arena3d.mjs segFrame)
    return Matrix.Translation(Vector(o)) @ Matrix.Rotation(psi, 4, 'Z') @ Matrix.Rotation(-th, 4, 'Y')


def frame_along(a, b):              # the frame of a segment from a to b
    d = Vector(b) - Vector(a)
    return frame(a, math.atan2(d.y, d.x), math.atan2(d.z, d.to_2d().length))


# ---------------------------------------------------------------- the mesh's own structure
def adjacency(me):
    e = np.zeros(len(me.edges) * 2, np.int32); me.edges.foreach_get('vertices', e); e = e.reshape(-1, 2)
    adj = [[] for _ in range(len(me.vertices))]
    for a, b in e: adj[a].append(b); adj[b].append(a)
    return adj


def parts(adj, mask):
    """The connected pieces of the vertices in mask."""
    lab = -np.ones(len(adj), int); out = []
    for s0 in np.where(mask)[0]:
        if lab[s0] >= 0: continue
        st = [s0]; lab[s0] = len(out); c = []
        while st:
            x = st.pop(); c.append(x)
            for y in adj[x]:
                if mask[y] and lab[y] < 0: lab[y] = len(out); st.append(y)
        out.append(np.array(c))
    return out


def vertex_colours(me, im):
    """Each vertex's colour in a map (the mean over its corners)."""
    P = px(im)[..., :3]; H, W = P.shape[:2]
    uv = np.zeros(len(me.loops) * 2, np.float32); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
    lv = np.zeros(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lv)
    c = P[np.clip((uv[:, 1] * H).astype(int), 0, H - 1), np.clip((uv[:, 0] * W).astype(int), 0, W - 1)]
    acc = np.zeros((len(me.vertices), 3)); np.add.at(acc, lv, c); n = np.bincount(lv, minlength=len(me.vertices))
    return acc / np.maximum(n, 1)[:, None]


# ---------------------------------------------------------------- 1. reduce it, keeping its look
def reduce_and_bake(sc):
    hi = bpy.data.objects['Mesh_0']
    for o in list(bpy.data.objects):
        if o is not hi: bpy.data.objects.remove(o)
    lo = hi.copy(); lo.data = hi.data.copy(); lo.name = 'crawler'; sc.collection.objects.link(lo)
    n0 = sum(len(p.vertices) - 2 for p in hi.data.polygons)
    m = lo.modifiers.new('dec', 'DECIMATE'); m.decimate_type = 'COLLAPSE'; m.ratio = TRIS / n0; m.use_collapse_triangulate = True
    m.delimit = {'UV'}
    only(lo); bpy.ops.object.modifier_apply(modifier='dec')
    print("REDUCED", n0, "->", sum(len(p.vertices) - 2 for p in lo.data.polygons), "triangles")
    # the full model's surface (its normal map included) into the reduced one's normal map, on Meshy's own UVs
    mat = hi.data.materials[0].copy(); lo.data.materials.clear(); lo.data.materials.append(mat)
    nrm = image('crawler_nrm', TEX // 2, True)
    t = mat.node_tree.nodes.new('ShaderNodeTexImage'); t.image = nrm; mat.node_tree.nodes.active = t
    sc.cycles.samples = 4; sc.render.bake.margin = 4
    only(lo, hi); bpy.context.view_layer.objects.active = lo
    bpy.ops.object.bake(type='NORMAL', use_selected_to_active=True, cage_extrusion=0.012, max_ray_distance=0.05, normal_space='TANGENT')
    nrm.pack(); mat.node_tree.nodes.remove(t)
    print("baked normals", round(float(px(nrm)[..., :3].mean()), 3))
    bpy.data.objects.remove(hi)
    return lo, mat, nrm


# ---------------------------------------------------------------- 2. straighten it and stand it up
def straighten(lo):
    me = lo.data; V = np.array([v.co[:] for v in me.vertices]); n = len(V)
    h0 = np.array(SPINE['h0']); th_all = math.radians(SPINE['th'])
    ds = 0.004; s = np.arange(-0.6, 2.0, ds)
    th = np.clip((s - SPINE['s1']) / (SPINE['s2'] - SPINE['s1']), 0, 1) * th_all
    Tn = np.c_[np.sin(th), np.cos(th)]           # along the spine, as Meshy bent it
    Rn = np.c_[np.cos(th), -np.sin(th)]          # across it
    C = np.zeros((len(s), 2)); i0 = int(np.argmin(abs(s))); C[i0] = h0
    for i in range(i0 + 1, len(s)): C[i] = C[i - 1] + Tn[i - 1] * ds
    for i in range(i0 - 1, -1, -1): C[i] = C[i + 1] - Tn[i] * ds
    def nearest(P2):
        k = np.empty(len(P2), int)
        for a in range(0, len(P2), 2000):
            d2 = ((P2[a:a + 2000, None, :] - C[None, :, :]) ** 2).sum(-1); k[a:a + 2000] = d2.argmin(1)
        return k
    k = nearest(V[:, :2]); d = V[:, :2] - C[k]; D = np.linalg.norm(d, axis=1)
    ka = int(nearest(np.array([AB['c']]))[0])
    print("abdomen off the spine by", round(float(np.linalg.norm(C[ka] - AB['c'])), 3), "at", round(float(s[ka]), 3))
    body = (D < 0.27) | (np.linalg.norm(V[:, :2] - AB['c'], axis=1) < AB['r']) | ((V[:, 1] < -0.5) & (D < 0.22))
    adj = adjacency(me)
    legs = []
    for c in parts(adj, ~body):
        if len(c) > 200: legs.append(c)
        else: body[c] = True                      # scraps (bits of the mandibles and joints) go with the body
    assert len(legs) == 6, [len(c) for c in legs]
    along = s[k] + (d * Tn[k]).sum(1); across = (d * Rn[k]).sum(1)
    for c in legs:                                # each leg carried rigidly with the place on the spine it grows from
        edge = [x for x in c if any(body[y] for y in adj[x])]
        kk = int(nearest(V[edge, :2].mean(0)[None])[0])
        dd = V[c, :2] - C[kk]; along[c] = s[kk] + dd @ Tn[kk]; across[c] = dd @ Rn[kk]
    rolls = body & (along > 0.3) & (along < 0.85)
    mid = (across[rolls].max() + across[rolls].min()) / 2
    floor = V[~body, 2].min()
    # unbent, then turned to face +y (its head is at the start of the spine) and set on the floor: its right side goes to +x
    P = np.c_[-(across - mid), (Y0 - along), V[:, 2] - floor] * K
    for i, v in enumerate(me.vertices): v.co = P[i]
    me.update()
    print("STRAIGHT: the rolls' middles across", [round(float(P[body & (abs(along - a) < 0.03), 0].max() + P[body & (abs(along - a) < 0.03), 0].min()) / 2, 2) for a in (0.0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1.3)])
    return P, body, legs, adj, along


# ---------------------------------------------------------------- 3. its legs: found, measured, posed for the solver
def legs_rig(lo, P, body, legs, adj, col):
    lum = col @ np.array([0.2126, 0.7152, 0.0722])
    found = []
    for c in legs:
        inleg = np.zeros(len(P), bool); inleg[c] = True
        edge = [x for x in c if any(body[y] for y in adj[x])]
        g = np.full(len(P), np.inf); pq = [(0.0, x) for x in edge]
        for x in edge: g[x] = 0
        heapq.heapify(pq)
        while pq:                                 # how far each of its vertices is from the body, along the leg
            dd, x = heapq.heappop(pq)
            if dd > g[x]: continue
            for y in adj[x]:
                if inleg[y]:
                    nd = dd + float(np.linalg.norm(P[x] - P[y]))
                    if nd < g[y]: g[y] = nd; heapq.heappush(pq, (nd, y))
        rings = sorted([r for r in parts(adj, inleg & (lum < 0.3)) if len(r) >= 8], key=lambda r: g[r].mean())
        assert len(rings) >= 2, len(rings)
        H = P[rings[-2]].mean(0); Kn = P[rings[-1]].mean(0); F = P[c[int(np.argmax(g[c]))]]
        for _ in range(2):                        # the body's own surface round its root goes back to the body
            S = P[edge].mean(0); u = (H - S) / np.linalg.norm(H - S); cl = np.linalg.norm(H - S)
            t = (P[c] - S) @ u; rad = np.linalg.norm(P[c] - S - t[:, None] * u, axis=1)
            r0 = np.median(rad[(t > 0.3 * cl) & (t < 0.9 * cl)]) if ((t > 0.3 * cl) & (t < 0.9 * cl)).any() else 6.0
            off = c[(t < -1.0) | ((t < 0.3 * cl) & (rad > 1.3 * r0))]
            body[off] = True; inleg[off] = False; c = c[inleg[c]]
            edge = [x for x in c if any(body[y] for y in adj[x])]
        S = P[edge].mean(0)
        found.append(dict(c=c, S=S, H=H, K=Kn, F=F))
        print("  leg at", S.round(1).tolist(), "rings", H.round(1).tolist(), Kn.round(1).tolist(), "claw", F.round(1).tolist())
    # in order: front, middle, back pair (by where they join the body), left then right
    found.sort(key=lambda f: -f['S'][1])
    order = []
    for p in range(3):
        pair = sorted(found[2 * p:2 * p + 2], key=lambda f: f['S'][0])
        for f, side in zip(pair, 'LR'): f.update(pair=p, side=side); order.append(f)
    # each leg's own lengths, as Meshy made it
    for f in order:
        S, H, Kn, F = (Vector(f[k]) for k in 'SHKF')
        f['P'] = dict(coxa=(H - S).length, tilt=math.asin(max(-1, min(1, (H.z - S.z) / (H - S).length))),
                      femur=(Kn - H).length, tibia=(F - Kn).length)
    # where each pair rests its feet: the same both sides, as near the way Meshy had them pointing as lets each leg bend about REST of
    # its reach, and reach its foot all through a stride (a reach ahead of its rest to a reach behind) without straightening, its foot
    # always well beyond its first ring (the solver turns the whole leg toward its foot: a foot inside the ring would fold it back)
    for p in range(3):
        a, b = order[2 * p], order[2 * p + 1]
        for f in (a, b): f['S*'] = Vector(f['S']) + Vector((0, 0, LIFT))
        tilt = min(TILT, (a['P']['tilt'] + b['P']['tilt']) / 2)
        for f in (a, b): f['P']['tilt'] = tilt
        F0 = Vector(((abs(a['F'][0]) + abs(b['F'][0])) / 2, (a['F'][1] + b['F'][1]) / 2, 0))
        S = Vector(((abs(a['S'][0]) + abs(b['S'][0])) / 2, (a['S'][1] + b['S'][1]) / 2, 0))
        Lm = max(f['P']['femur'] + f['P']['tibia'] for f in (a, b)); base = math.atan2(F0.y - S.y, F0.x - S.x)
        def fits(f, F):                           # how far its first ring is from its foot (a share of its length); how far beyond it
            Pl = f['P']; L_ = Pl['femur'] + Pl['tibia']; psi, segs = leg_solve(Pl, f['S*'], F); Hs = segs[1][0]
            u = Vector((math.cos(psi), math.sin(psi), 0))
            return (F - Hs).length / L_, (F - Hs).to_2d().dot(u.to_2d()) / L_
        best = None
        for da in range(-50, 51, 2):
            for hk in np.linspace(0.2, 1.6, 71):
                a_ = base + math.radians(da); F = Vector((S.x + hk * Lm * math.cos(a_), S.y + hk * Lm * math.sin(a_), 0))
                st, rest, ok = [], [], True
                for f, sx in ((a, -1), (b, 1)):
                    for dy in (-GAIT['reach'], 0, GAIT['reach']):
                        k_, out = fits(f, Vector((sx * F.x, F.y + dy, 0)))
                        st.append(k_); ok = ok and k_ <= 0.96 and k_ >= 0.45 and out >= 0.15
                        if dy == 0: rest.append(k_)
                if not ok: continue
                sc_ = abs(da) / 12 + sum(abs(r - REST) for r in rest) * 6
                if best is None or sc_ < best[0]: best = (sc_, F, st, da)
        assert best, p
        F = best[1]
        print("PAIR", p, "rests its feet at", tuple(round(v, 1) for v in F), "turned", best[3], "deg; stretch through a stride", [round(v, 2) for v in best[2]])
        for f, sx in ((a, -1), (b, 1)): f['F*'] = Vector((sx * F.x, F.y, 0))
    # cut each leg at the middles of its rings and pose each piece where the solver has it resting
    me = lo.data
    for i, f in enumerate(order):
        S, H, Kn, F = (Vector(f[k]) for k in 'SHKF')
        nH = ((H - S).normalized() + (Kn - H).normalized()).normalized()
        nK = ((Kn - H).normalized() + (F - Kn).normalized()).normalized()
        psi, segs = leg_solve(f['P'], f['S*'], f['F*'])
        was = [frame_along(S, H), frame_along(H, Kn), frame_along(Kn, F)]
        now = [frame(o, psi, t) for o, t in segs]
        piece = {}
        for x in f['c']:
            p = Vector(P[x])
            q = 0 if (p - H).dot(nH) < 0 else (1 if (p - Kn).dot(nK) < 0 else 2)
            piece[int(x)] = q
            me.vertices[int(x)].co = now[q] @ was[q].inverted() @ p
        f['piece'] = piece; f['bones'] = ['C%d' % i, 'F%d' % i, 'T%d' % i]
        f['joints'] = [tuple(o) for o, t in segs]
        print("LEG", i, f['side'], f['pair'], {k: round(v, 2) for k, v in f['P'].items()}, "resting slopes",
              [round(math.degrees(t), 1) for o, t in segs], "pieces", np.bincount(list(piece.values()), minlength=3).tolist())
    for x in np.where(body)[0]: me.vertices[int(x)].co.z += LIFT
    me.update()
    return order


# ---------------------------------------------------------------- 4. the rest of its body on its bones
def body_weights(lo, body, along):
    """Each body vertex's share of head, body, sac (the abdomen) and the mandibles (JL, JR)."""
    me = lo.data; P = np.array([v.co[:] for v in me.vertices]); n = len(P)
    W = {}
    def sm(a, b, x):
        t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
    head = sm(NECKY + 0.05, NECKY - 0.04, along)
    # the abdomen: its smooth round shell (not the rolls in front of it), and everything behind them
    back = body & (along > 1.2)
    c = np.array([0.0, (Y0 - 1.276) * K, float(np.median(P[back, 2]))])
    for _ in range(5):                            # its middle and radius, fitted to the back of it
        A = np.c_[2 * P[back], np.ones(back.sum())]; bb = (P[back] ** 2).sum(1)
        sol, *_ = np.linalg.lstsq(A, bb, rcond=None); c = sol[:3]; R = math.sqrt(sol[3] + (c ** 2).sum())
    r = np.linalg.norm(P - c, axis=1)
    shell = (np.abs(r - R) < 0.04 * K) & (along > 0.8)
    sac = (((along > 1.0) | shell) & body).astype(float)
    # the mandibles: the two hooks under the front of its head, in front of its face and below its eyes
    jaw = body & (P[:, 1] > JAW['y']) & (P[:, 2] < JAW['z']) & (np.abs(P[:, 0]) < JAW['x'])
    W['JL'] = (jaw & (P[:, 0] < 0)).astype(float); W['JR'] = (jaw & (P[:, 0] > 0)).astype(float)
    piv = []
    for b in ('JL', 'JR'):                        # each turns about the middle of its root
        m = W[b] > 0; root = m & (P[:, 1] < P[m, 1].min() + 2.5)
        piv.append(P[root].mean(0))
    jp = np.array([(abs(piv[0][0]) + abs(piv[1][0])) / 2, (piv[0][1] + piv[1][1]) / 2, (piv[0][2] + piv[1][2]) / 2])
    W['sac'] = sac; W['head'] = head * body * (1 - sac) * (1 - W['JL'] - W['JR'])
    # smoothed a little where they meet, so the shell and the head bend away from the body without tearing
    adj = adjacency(me); bi = np.where(body)[0]
    nbs = {int(x): [y for y in adj[x] if body[y]] for x in bi}
    for _ in range(3):
        for b in ('head', 'sac', 'JL', 'JR'):
            w = W[b]; nw = w.copy()
            for x, nb in nbs.items():
                if nb: nw[x] = 0.5 * w[x] + 0.5 * float(np.mean(w[nb]))
            W[b] = nw
    W['head'] = body * np.clip(np.maximum(W['head'], head * (1 - W['sac'])) - W['JL'] - W['JR'], 0, 1)
    W['body'] = body * np.clip(1 - W['head'] - W['sac'] - W['JL'] - W['JR'], 0, 1)
    print("JAWS at", jp.round(1).tolist())
    print("WEIGHTS", {b: int((w > 0.5).sum()) for b, w in W.items()}, "abdomen radius", round(float(R), 1), "middle", c.round(1).tolist())
    return W, c, R, jp


# ---------------------------------------------------------------- 5. its glow masks
def glow_masks(sc, lo, mat, col_img, W, centre, R):
    me = lo.data
    me.attributes.new('abd', 'FLOAT', 'POINT').data.foreach_set('value', np.clip(W['sac'], 0, 1).astype(np.float32))
    # G: the lime Meshy painted (bright, saturated, yellow-green: not the olive legs), from its colour map
    P = px(col_img)[..., :3]; g = P[..., 1]; b = P[..., 2]
    lime = np.clip((g - 0.42) / 0.3, 0, 1) * np.clip((0.42 - b / np.maximum(g, 1e-3)) / 0.2, 0, 1)
    lm = np.ones(P.shape[:2] + (4,), np.float32); lm[..., :3] = lime[..., None]
    lime_img = image('crawler_lime', col_img.size[0], True, lm)
    glow = image('crawler_glow', TEX // 2, True)
    nt = mat.node_tree; out = [n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'][0]
    em = N(nt, 'ShaderNodeEmission'); L(nt, em.outputs[0], out.inputs['Surface'])
    att = N(nt, 'ShaderNodeAttribute', attribute_name='abd')
    geo = N(nt, 'ShaderNodeNewGeometry')
    # R: all of the abdomen a little, most at its front where the acid shows through, where it meets the body
    front = Vector((0, centre[1] + 0.75 * R, centre[2] + 0.1 * R))
    dist = N(nt, 'ShaderNodeVectorMath', operation='DISTANCE'); L(nt, geo.outputs['Position'], dist.inputs[0]); dist.inputs[1].default_value = front
    near = N(nt, 'ShaderNodeMapRange', interpolation_type='SMOOTHSTEP'); L(nt, dist.outputs['Value'], near.inputs['Value'])
    near.inputs['From Min'].default_value = 0.2 * R; near.inputs['From Max'].default_value = 1.5 * R
    near.inputs['To Min'].default_value = 1.0; near.inputs['To Max'].default_value = 0.14
    r_ = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); L(nt, near.outputs[0], r_.inputs[0]); L(nt, att.outputs['Fac'], r_.inputs[1])
    tl = nt.nodes.new('ShaderNodeTexImage'); tl.image = lime_img
    g_ = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); L(nt, tl.outputs['Color'], g_.inputs[0]); L(nt, att.outputs['Fac'], g_.inputs[1])
    cc = N(nt, 'ShaderNodeCombineColor'); L(nt, r_.outputs[0], cc.inputs['Red']); L(nt, g_.outputs[0], cc.inputs['Green'])
    L(nt, cc.outputs[0], em.inputs['Color'])
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = glow; nt.nodes.active = t
    sc.cycles.samples = 1; only(lo)
    bpy.ops.object.bake(type='EMIT')
    glow.pack()
    G = px(glow); print("glow masks: R mean", round(float(G[..., 0].mean()), 3), "G mean", round(float(G[..., 1].mean()), 4))
    for nd in (em, att, geo, dist, near, r_, tl, g_, cc, t): nt.nodes.remove(nd)
    bsdf = [n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'][0]; L(nt, bsdf.outputs[0], out.inputs['Surface'])
    me.attributes.remove(me.attributes['abd'])
    bpy.data.images.remove(lime_img)
    return glow


# ---------------------------------------------------------------- build, rig, export
def main():
    bpy.ops.wm.open_mainfile(filepath=SRC)
    sc = bpy.context.scene; gpu(sc)
    lo, mat, nrm = reduce_and_bake(sc)
    col_src = bpy.data.images['Image_0']; mr_src = bpy.data.images['Image_1']
    col = vertex_colours(lo.data, col_src)
    P, body, legs, adj, along = straighten(lo)
    order = legs_rig(lo, P, body, legs, adj, col)
    W, centre, R, jp = body_weights(lo, body, along)
    # the maps the game gets: Meshy's colour and roughness at the game's size, the baked normals, the glow masks
    col_img = resized(col_src, 'crawler_col', TEX, False)
    mr_img = resized(mr_src, 'crawler_rough', TEX // 2, True)
    glow = glow_masks(sc, lo, mat, col_img, W, centre, R)
    nt = mat.node_tree; bsdf = [n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'][0]
    for nd in list(nt.nodes):
        if nd.type in ('TEX_IMAGE', 'SEPARATE_COLOR', 'NORMAL_MAP'): nt.nodes.remove(nd)
    def tex(im):
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = im; return t
    L(nt, tex(col_img).outputs[0], bsdf.inputs['Base Color'])
    sp = N(nt, 'ShaderNodeSeparateColor'); L(nt, tex(mr_img).outputs[0], sp.inputs[0])
    L(nt, sp.outputs['Green'], bsdf.inputs['Roughness']); L(nt, sp.outputs['Blue'], bsdf.inputs['Metallic'])
    nm = N(nt, 'ShaderNodeNormalMap'); L(nt, tex(nrm).outputs[0], nm.inputs['Color']); L(nt, nm.outputs[0], bsdf.inputs['Normal'])
    L(nt, tex(glow).outputs[0], bsdf.inputs['Emission Color']); bsdf.inputs['Emission Strength'].default_value = 1.0
    mat.name = 'acid_chitin'
    for im in (col_img, mr_img): im.pack()
    # bones: every one straight under the armature, at the point it turns about (the game sets each in the model's own space)
    lift = Vector((0, 0, LIFT))
    neck = Vector((0, (Y0 - NECKY) * K, 0.30 * K)) + lift
    bodyp = Vector((0, (Y0 - BODYY) * K, 0.20 * K)) + lift
    ped = Vector((0, centre[1] + 0.92 * R, 0.6 * LIFT))   # the abdomen swells from the bottom of where it meets the body: its belly stays off the floor
    jaw = Vector(jp)
    me = lo.data
    for b, w in W.items():
        vg = lo.vertex_groups.new(name=b)
        for x in np.where(w > 1e-3)[0]: vg.add([int(x)], float(w[x]), 'REPLACE')
    for f in order:
        vgs = [lo.vertex_groups.new(name=b) for b in f['bones']]
        for x, q in f['piece'].items(): vgs[q].add([x], 1.0, 'REPLACE')
    arm = bpy.data.armatures.new('crawler_rig'); ao = bpy.data.objects.new('crawler_rig', arm); sc.collection.objects.link(ao)
    only(ao); bpy.ops.object.mode_set(mode='EDIT')
    heads = {'root': Vector((0, 0, 0)), 'body': bodyp, 'head': neck, 'sac': ped, 'JL': Vector((-jaw.x, jaw.y, jaw.z)), 'JR': jaw}
    for f in order:
        for b, o in zip(f['bones'], f['joints']): heads[b] = Vector(o)
    for nme, h in heads.items():
        bn = arm.edit_bones.new(nme); bn.head = h; bn.tail = h + Vector((0, 0, 4)); bn.use_deform = True
    bpy.ops.object.mode_set(mode='OBJECT')
    lo.parent = ao
    md = lo.modifiers.new('rig', 'ARMATURE'); md.object = ao; md.use_vertex_groups = True
    rnd = lambda v: [round(float(a), 3) for a in v]
    meta = {'unit': 0.276, 'body': rnd(bodyp), 'neck': rnd(neck), 'ped': rnd(ped), 'jaw': rnd(jaw),
            'gait': GAIT, 'grow': SAC_GROW,
            'legs': [dict(side=f['side'], pair=f['pair'], bones=f['bones'], socket=rnd(f['S*']), foot=rnd(f['F*']),
                          **{k: round(v, 4) for k, v in f['P'].items()}) for f in order],
            'plates': [], 'sac': {'c': rnd(centre), 'r': round(float(R), 2)}}
    json.dump(meta, open(os.path.join(OUT, 'crawler.json'), 'w'), indent=1)
    print("CRAWLER tris", sum(len(p.vertices) - 2 for p in me.polygons), "verts", len(me.vertices))
    path = os.path.join(OUT, 'crawler.glb')
    only(lo, ao)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=False, export_yup=True,
                              export_normals=True, export_tangents=False, export_texcoords=True, export_vertex_color='NONE', export_attributes=False,
                              export_skins=True, export_animations=False, export_def_bones=False, export_image_format='WEBP',
                              export_image_quality=86, export_materials='EXPORT', export_rest_position_armature=True)
    pack(path)
    print("WROTE", path, os.path.getsize(path), "bytes")
    if '--groups' in argv: groups_picture(sc, lo, OUT)
    if '--render' in argv: preview(sc, lo)


def pack(path):
    """The GLB made smaller as glTF allows: its UVs as 16-bit and its bone weights as 8-bit fractions (not 32-bit floats)."""
    import struct
    b = open(path, 'rb').read()
    jl = struct.unpack('<I', b[12:16])[0]; js = json.loads(b[20:20 + jl]); bl = struct.unpack('<I', b[20 + jl:24 + jl])[0]
    bin_ = b[28 + jl:28 + jl + bl]
    views = [bytes(bin_[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]) for v in js['bufferViews']]
    for m in js['meshes']:
        for p in m['primitives']:
            for key, ct, scale in (('TEXCOORD_0', 5123, 65535), ('WEIGHTS_0', 5121, 255)):
                if key not in p['attributes']: continue
                a = js['accessors'][p['attributes'][key]]
                if a['componentType'] != 5126: continue
                k = 2 if a['type'] == 'VEC2' else 4
                v = np.frombuffer(views[a['bufferView']], np.float32, a['count'] * k, a.get('byteOffset', 0)).reshape(-1, k)
                q = np.round(np.clip(v, 0, 1) * scale)
                if key == 'WEIGHTS_0':                # (still adding up to exactly 1)
                    i = q.argmax(1); q[np.arange(len(q)), i] += scale - q.sum(1)
                views[a['bufferView']] = q.astype(np.uint16 if ct == 5123 else np.uint8).tobytes()
                a['componentType'] = ct; a['normalized'] = True; a.pop('byteOffset', None); a.pop('min', None); a.pop('max', None)
                js['bufferViews'][a['bufferView']].pop('byteStride', None)
    out = b''
    for v, view in zip(views, js['bufferViews']):
        out += b'\0' * (-len(out) % 4); view['byteOffset'] = len(out); view['byteLength'] = len(v); out += v
    out += b'\0' * (-len(out) % 4); js['buffers'][0]['byteLength'] = len(out)
    j = json.dumps(js, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4)
    glb = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(j) + 8 + len(out)) + struct.pack('<II', len(j), 0x4E4F534A) + j + struct.pack('<II', len(out), 0x004E4942) + out
    open(path, 'wb').write(glb)


def groups_picture(sc, ob, out):
    """Which bone moves which part (each its own colour), to look at: from above, from the front, and under its head."""
    me = ob.data; n = len(me.vertices)
    pal = {'body': (0.6, 0.6, 0.6), 'head': (0.95, 0.85, 0.2), 'sac': (0.2, 0.5, 0.95), 'JL': (1, 0.2, 0.2), 'JR': (1, 0.2, 0.8),
           'C': (0.2, 0.85, 0.3), 'F': (0.9, 0.5, 0.1), 'T': (0.6, 0.2, 0.9)}
    col = np.zeros((n, 3)); tot = np.zeros(n)
    for vg in ob.vertex_groups:
        c = np.array(pal.get(vg.name, pal.get(vg.name[0], (0, 0, 0))))
        for v in me.vertices:
            for g in v.groups:
                if g.group == vg.index: col[v.index] += g.weight * c; tot[v.index] += g.weight
    col /= np.maximum(tot, 1e-6)[:, None]
    a = me.color_attributes.new('groups', 'FLOAT_COLOR', 'POINT')
    for i in range(n): a.data[i].color = (*col[i], 1)
    sc.render.engine = 'BLENDER_WORKBENCH'; sc.display.shading.light = 'STUDIO'; sc.display.shading.color_type = 'VERTEX'
    sc.render.resolution_x = 900; sc.render.resolution_y = 700
    cam = bpy.data.objects.new('gcam', bpy.data.cameras.new('gcam')); sc.collection.objects.link(cam); sc.camera = cam
    cam.data.type = 'ORTHO'
    for name, loc, look, scale in (('top', (0, -5, 400), (0, -5, 0), 170), ('front', (0, 300, 20), (0, 0, 20), 120),
                                   ('under', (0, 160, -60), (0, 40, 10), 70), ('q', (-200, 180, 160), (0, 0, 15), 160)):
        cam.location = loc; cam.data.ortho_scale = scale
        d = Vector(look) - Vector(loc); cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(out, 'crawler-groups-%s.png' % name); bpy.ops.render.render(write_still=True)
    me.color_attributes.remove(a); sc.render.engine = 'CYCLES'


def preview(sc, ob):
    """Pictures of it as built (resting pose), to look at: from above as the battle camera sees it, the reference's angle, side, front."""
    sc.cycles.samples = 48; sc.render.resolution_x = 1200; sc.render.resolution_y = 800; sc.render.film_transparent = False
    w = sc.world or bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True
    bg = [n for n in w.node_tree.nodes if n.type == 'BACKGROUND'][0]; bg.inputs[0].default_value = (1, 1, 1, 1); bg.inputs[1].default_value = 0.9
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sc.collection.objects.link(sun)
    sun.data.energy = 3.0; sun.rotation_euler = (math.radians(35), math.radians(-30), math.radians(-40))
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
    sc.view_settings.view_transform = 'Standard'
    nt = ob.data.materials[0].node_tree; b = [n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'][0]   # its glow as the game lights it (lime), not the masks
    gl = [l.from_node for l in nt.links if l.to_socket == b.inputs['Emission Color']][0]
    sp = N(nt, 'ShaderNodeSeparateColor'); L(nt, gl.outputs[0], sp.inputs[0])
    k1 = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); L(nt, sp.outputs['Red'], k1.inputs[0]); k1.inputs[1].default_value = 0.35
    k2 = N(nt, 'ShaderNodeMath', operation='MULTIPLY'); L(nt, sp.outputs['Green'], k2.inputs[0]); k2.inputs[1].default_value = 0.9
    k = N(nt, 'ShaderNodeMath', operation='ADD'); L(nt, k1.outputs[0], k.inputs[0]); L(nt, k2.outputs[0], k.inputs[1])
    mx = N(nt, 'ShaderNodeMix', data_type='RGBA'); L(nt, k.outputs[0], mx.inputs['Factor'])
    mx.inputs['A'].default_value = (0, 0, 0, 1); mx.inputs['B'].default_value = (0.55, 0.95, 0.12, 1)
    L(nt, mx.outputs['Result'], b.inputs['Emission Color'])
    for name, loc, look, lens in (('top', (0, -60, 420), (0, -6, 0), 70), ('ref', (-150, 230, 190), (0, -2, 14), 55),
                                  ('side', (-330, -10, 30), (0, -10, 22), 60), ('front', (0, 330, 60), (0, 0, 18), 60)):
        cam.location = loc; cam.data.lens = lens
        d = Vector(look) - Vector(loc); cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(OUT, 'crawler-view-%s.png' % name); bpy.ops.render.render(write_still=True)


main()
