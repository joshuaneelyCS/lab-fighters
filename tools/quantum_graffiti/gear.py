# The Quantum Graffiti suit's armour: on each forearm and shin a sleeve with thick plates standing off it, bolted and strapped on, the boots'
# treaded soles, and the black goggles. Built round the robot as it is (its limbs measured, so they sit snug), each rigid on one joint. Here is their shape
# and what every spot of them is; design.py colours them.
import numpy as np
from scipy.ndimage import gaussian_filter, maximum_filter1d
from scipy.spatial import cKDTree
from scipy.interpolate import RegularGridInterpolator
from surface import ss, mix, unit, noise, fbm
KINDS = ['sleeve', 'edge', 'plate', 'wall', 'bolt', 'strap', 'buckle', 'sole', 'rim', 'lens']                              # what a point of it is; LIMBS: whose
LIMBS = ['shinL', 'shinR', 'foreL', 'foreR', 'footL', 'footR', 'head']
# each limb's true middle line (the joints lie off it): a point level with its upper joint, the way down it, the way it looks (out, or ahead)
LINE = {'shinL': ((6.432, .916, 11.753), (.225, .181, -.957), (0, -1, 0)), 'shinR': ((-5.033, .076, 11.794), (-.335, .131, -.933), (0, -1, 0)),
        'foreL': ((10.103, 2.199, 22.55), (.528, -.05, -.848), (.85, -.5, 0)), 'foreR': ((-8.112, 2.443, 22.522), (-.489, -.168, -.856), (-.85, -.5, 0))}
R = {'shin': 4.0, 'fore': 3.1}                                                                                # (how far round is x / R)
mir = lambda *p: [(x, s) for x, s in p] + [(-x, s) for x, s in reversed(p) if x]
# the plates, lowest first: outline in (round, down) units, its foot and its top above the limb, how far a keel down its middle stands out
# further, how far it swells, its bolts
PLATES = {'shin': [('shin', mir((0, .55), (2.75, .75), (3.05, 2.2), (2.25, 4.1), (1.15, 5.05), (0, 5.2)), .10, 1.30, .55, .0, [(2.05, 2.35), (1.35, 4.15)]),
                   ('wing', [(3.75, .35), (5.55, .75), (5.55, 2.9), (4.55, 3.75), (3.55, 2.6)], .10, .85, 0, .12, [(4.6, 1.2), (4.6, 2.6)]), ('wing', [(-3.75, .35), (-3.55, 2.6), (-4.55, 3.75), (-5.55, 2.9), (-5.55, .75)], .10, .85, 0, .12, [(-4.6, 1.2), (-4.6, 2.6)]),
                   ('knee', mir((0, -2.05), (1.75, -1.75), (2.75, -.55), (2.45, .85), (1.25, 1.75), (0, 1.95)), .75, 1.95, 0, .62, [(1.95, -.45), (1.35, .95)])],
          'fore': [('arm', mir((0, -1.75), (1.35, -.75), (2.55, .15), (2.35, 2.1), (1.45, 3.35), (0, 3.6)), .08, 1.25, .50, .0, [(1.85, .55), (1.45, 2.45)]),
                   ('top', mir((0, .15), (1.05, .45), (1.25, 1.35), (.75, 2.35), (0, 2.6)), 1.15, 1.75, .22, .10, [])]}
STRAPS = {'shin': [(1.05, 1.95), (2.95, 3.85)], 'fore': [(1.15, 2.05)]}
def poly(x, s, pts):                                                                                           # how far inside a convex outline (< 0: outside)
    p = np.array(pts, float); q = np.roll(p, -1, 0); d = np.full(np.shape(x), 1e9); mid = p.mean(0)
    for a, b in zip(p, q): n = np.array([-(b - a)[1], (b - a)[0]]); n /= np.linalg.norm(n); n *= np.sign((mid - a) @ n); d = np.minimum(d, (x - a[0]) * n[0] + (s - a[1]) * n[1])
    return d
def edges(kind, x): a = np.abs(x); return (mix(-.95, .55, ss(a, 1.9, 4.6)), mix(4.75, 4.2, ss(a, 1.4, 3.2))) if kind == 'shin' else (mix(-.45, .55, ss(a, 1.5, 4.2)), mix(3.55, 3.1, ss(a, 1.2, 3.4)))      # where its sleeve begins and ends, round the limb
def frame(limb): a, w, f = (np.array(v, float) for v in LINE[limb]); w = unit(w); f = unit(f - w * (f @ w)); return a, w, f, np.cross(w, f)

class Mesh:                                                                                                    # points in charts (each a flat piece of the sheet, in robot units), packed at the end
    def __init__(s): s.V, s.F, s.n, s.C = [], [], 0, []
    def chart(s, scale=1.): s.C.append([scale, np.inf, np.inf, -np.inf, -np.inf]); return len(s.C) - 1
    def add(s, c, P, G, T, uv, bone, w, limb, kind, which, x, t, idx):
        k = len(P); q = s.C[c]; q[1:] = [*np.minimum(q[1:3], uv.min(0)), *np.maximum(q[3:5], uv.max(0))]; f = lambda v: np.broadcast_to(np.asarray(v, float).reshape(-1, 1), (k, 1)); s.V.append(np.concatenate([P, G, T, uv, np.broadcast_to(bone, (k, 4)), np.broadcast_to(w, (k, 4)), f(limb), f(KINDS.index(kind)), f(which), f(x), f(t), f(c)], 1)); s.F.append(np.asarray(idx) + s.n); s.n += k
    def done(s, pad=.006):                                                                                     # shelves, tallest first, as big as they will go
        V, F = np.concatenate(s.V), np.concatenate(s.F); B = [((q[3] - q[1]) * q[0], (q[4] - q[2]) * q[0]) for q in s.C]; order = sorted(range(len(B)), key=lambda i: -B[i][1])
        def lay(k):
            x = y = h = 0; at = {}
            for i in order:
                w, t = B[i][0] * k + 2 * pad, B[i][1] * k + 2 * pad
                if x + w > 1: x, y, h = 0, y + h, 0
                if w > 1 or y + t > 1: return None
                at[i] = (x + pad, y + pad); x += w; h = max(h, t)
            return at
        a, b = 0., 1.
        for _ in range(40): m = (a + b) / 2; a, b = (m, b) if lay(m) else (a, m)
        at = lay(a); c = V[:, -1].astype(int); k = np.array([q[0] * a for q in s.C]); o = np.array([at[i] for i in range(len(B))]); lo = np.array([q[1:3] for q in s.C]); V[:, 9:11] = o[c] + (V[:, 9:11] - lo[c]) * k[c][:, None]; s.scale = k; return V.astype(np.float32), F.astype(np.int32)
def strip(nu, nv): i, j = np.meshgrid(np.arange(nu), np.arange(nv - 1), indexing='ij'); a = (i * nv + j).ravel(); return np.concatenate([np.c_[a, a + nv, a + 1], np.c_[a + 1, a + nv, a + nv + 1]])      # (nu + 1) x nv points as triangles
def facing(P, idx, G): a, b, c = (P[idx[:, k]] for k in range(3)); bad = (np.cross(b - a, c - a) * (G[idx].mean(1))).sum(1) < 0; idx = idx.copy(); idx[bad] = idx[bad][:, ::-1]; return idx      # wound so each triangle looks the way its points do
def normals(P):                                                                                                 # of a wrapped grid (nu + 1, nv, 3)
    u = np.empty_like(P); u[1:-1] = P[2:] - P[:-2]; u[0] = u[-1] = P[1] - P[-2]; v = np.empty_like(P); v[:, 1:-1] = P[:, 2:] - P[:, :-2]; v[:, 0] = P[:, 1] - P[:, 0]; v[:, -1] = P[:, -1] - P[:, -2]; return unit(np.cross(u, v)), unit(u)

class Limb:                                                                                                     # a forearm or shin: its skin, as a place to build on
    def __init__(s, rob, name):
        s.name, s.kind, s.side = name, name[:-1], name[-1]; s.a, s.w, s.f, s.r = a, w, f, r = frame(name); js = {'shin': ('shin', 'thigh', 'foot'), 'fore': ('fore', 'cuff', 'hand', 'upper', 'thumb')}[s.kind]; m = rob.weight(*[j + s.side for j in js]) > .5; d = rob.P[m] - a; t, th, rho = d @ w, np.arctan2(d @ r, d @ f), np.hypot(d @ r, d @ f); s.R = R[s.kind]; s.half = np.pi * s.R; S = np.linspace(-2.2, 5.6, 32); TH = np.linspace(-np.pi, np.pi, 25)[:-1]; g = np.zeros((24, 32))
        for i, q in enumerate(TH):
            for j, z in enumerate(S): k = (np.abs((th - q + np.pi) % (2 * np.pi) - np.pi) < .2) & (np.abs(t - z) < .3); g[i, j] = rho[k].max() if k.any() else 0
        g = np.where(g > 0, np.minimum(g, {'shin': 4.15, 'fore': 3.4}[s.kind]), np.median(g[g > 0])); g = maximum_filter1d(g, 3, axis=0, mode='wrap'); g = gaussian_filter(np.pad(g, ((24, 24), (0, 0)), 'wrap'), (1.6, 1.8), mode='nearest')[24:48]; s.S = S; s.rho = RegularGridInterpolator((np.append(TH, np.pi), S), np.concatenate([g, g[:1]]), bounds_error=False, fill_value=None); s.bone = np.array([rob.J[s.kind + s.side], 0, 0, 0.]); s.id = LIMBS.index(name)
    def at(s, x, t, up): x, t, up = np.broadcast_arrays(np.asarray(x, float), np.asarray(t, float), np.asarray(up, float)); q = x / s.R; rr = s.rho(np.stack([(q + np.pi) % (2 * np.pi) - np.pi, np.clip(t, s.S[0], s.S[-1])], -1)); return s.a + s.w * t[..., None] + (s.f * np.cos(q)[..., None] + s.r * np.sin(q)[..., None]) * (rr + up)[..., None]
    def out(s, x): q = np.asarray(x, float) / s.R; return s.f * np.cos(q)[..., None] + s.r * np.sin(q)[..., None]
    def put(s, M, c, P, G, T, uv, kind, which, x, t): G = unit(G); T = np.broadcast_to(T, G.shape); T = unit(T - G * (T * G).sum(-1, keepdims=True) + 1e-7); sh = P.shape; p, g = P.reshape(-1, 3), G.reshape(-1, 3); M.add(c, p, g, T.reshape(-1, 3), uv.reshape(-1, 2), s.bone, np.array([1., 0, 0, 0]), s.id, kind, which, np.broadcast_to(x, sh[:2]).ravel(), np.broadcast_to(t, sh[:2]).ravel(), facing(p, strip(sh[0] - 1, sh[1]), g))

def sleeve(M, L, nu=64):                                                                                        # the liner the plates are bolted to, its rims rolled
    X = np.linspace(-L.half, L.half, nu + 1); hi, lo = edges(L.kind, X); c = M.chart(.42); tan = np.cross(np.broadcast_to(L.w, (nu + 1, 3)), L.out(X)); roll = [(0, .10, 0), (.02, .42, .30), (.16, .62, .62), (.36, .62, .86), (.52, .42, 1.10), (.60, .26, 1.28)]
    prof = [(hi + a, u, q) for a, u, q in roll] + [(hi + .6 + (lo - hi - 1.2) * k, np.full(nu + 1, .24), None) for k in (.2, .4, .6, .8)] + [(lo - a, u, -q) for a, u, q in roll[::-1]]; t = np.stack([np.broadcast_to(p[0], (nu + 1,)) for p in prof], 1); up = np.stack([np.broadcast_to(p[1], (nu + 1,)) for p in prof], 1); x = np.repeat(X[:, None], t.shape[1], 1); P = L.at(x, t, up); G, _ = normals(P); G *= np.sign((G * L.out(x)).sum(-1).mean()); v = np.concatenate([np.zeros((nu + 1, 1)), np.cumsum(np.linalg.norm(np.diff(P, axis=1), axis=2), 1)], 1); L.put(M, c, P, G, tan[:, None], np.stack([x, v], -1), 'sleeve', 0, x, t)
    for e, s_ in ((0, hi), (-1, lo)):                                                                            # the way in, at either end
        c = M.chart(.3); sg = -1 if e == 0 else 1; inn = np.stack([P[:, e], L.at(X, s_ - sg * .5, np.full(nu + 1, -.25))], 1); L.put(M, c, inn, -np.repeat(L.out(X)[:, None], 2, 1) + sg * L.w * .8, tan[:, None], np.stack([np.repeat(X[:, None], 2, 1), np.tile([0, .6], (nu + 1, 1))], -1), 'edge', 0, np.repeat(X[:, None], 2, 1), np.repeat(s_[:, None], 2, 1))
def rounded(pts, r=.22, step=.34):                                                                               # an outline with its corners taken off, and the way out at each point of it
    p = np.array(pts, float); o = []
    for a, b, c in zip(np.roll(p, 1, 0), p, np.roll(p, -1, 0)): u, v = unit(a - b), unit(c - b); k = min(r, .45 * np.linalg.norm(a - b), .45 * np.linalg.norm(c - b)); e = [b + u * k, b + (u + v) * k * .30, b + v * k]; nxt = c + unit(b - c) * min(r, .45 * np.linalg.norm(c - b)); m = max(1, int(np.linalg.norm(nxt - e[-1]) / step)); o += e + [e[-1] + (nxt - e[-1]) * q / m for q in range(1, m)]
    o = np.array(o); o = np.concatenate([o, o[:1]]); d = np.empty_like(o); d[1:-1] = o[2:] - o[:-2]; d[0] = d[-1] = o[1] - o[-2]; n = unit(np.c_[d[:, 1], -d[:, 0]]); n *= np.sign(((o - p.mean(0)) * n).sum(1).mean()); return o, n
def plate(M, L, which, name, pts, foot, top, keel, dome, bolts):
    O, N = rounded(pts); mid = np.array(pts, float).mean(0); half = np.abs(np.array(pts, float) - mid).max(0); c = M.chart(1.5); bev = .24; m = len(O)
    def high(x, t): d = poly(x, t, pts); r2 = ((x - mid[0]) / half[0]) ** 2 + ((t - mid[1]) / half[1]) ** 2; return top + keel * np.clip(1 - np.abs(x) / (half[0] * .98), 0, 1) + dome * np.clip(1 - r2, 0, 1) ** .8 - .10 * ss(d, .62, .74) * (name in ('knee', 'shin', 'arm'))      # (its middle let in a little)
    tan = lambda x: np.cross(np.broadcast_to(L.w, (*np.shape(x), 3)), L.out(x)); inward = lambda k: mid + (O - mid) * k
    # its side: from the sleeve up to the bevel
    lv = np.array([0, .5, 1.]); hs = high(*(O - N * .02).T); up = foot + (hs[:, None] - bev - foot) * lv; x, t = np.repeat(O[:, :1], 3, 1), np.repeat(O[:, 1:], 3, 1); P = L.at(x, t, up); wall = hs - bev - foot; G = np.repeat((tan(O[:, 0]) * N[:, :1] + L.w * N[:, 1:])[:, None], 3, 1); uv = O[:, None] + N[:, None] * (bev * 1.15 + wall[:, None] * (1 - lv))[..., None]; L.put(M, c, P, G, np.repeat(unit(tan(O[:, 0]) * -N[:, 1:] + L.w * N[:, :1])[:, None], 3, 1) * -1, uv, 'wall', which, uv[..., 0], uv[..., 1])
    # the bevel
    I_ = O - N * bev; hb = high(*I_.T); P = np.stack([L.at(*O.T, hs - bev), L.at(*I_.T, hb)], 1); G = np.repeat((tan(O[:, 0]) * N[:, :1] + L.w * N[:, 1:] + L.out(O[:, 0]) * 1.1)[:, None], 2, 1); uv = np.stack([O + N * bev * 1.15, I_ + N * .0], 1); L.put(M, c, P, G, tan(O[:, 0])[:, None], uv, 'plate', which, uv[..., 0], uv[..., 1])
    # its face: rings in to the middle, creased down the keel
    ks = np.array([1, .86, .72, .55, .36, .18, 0.]); Q = mid + (I_ - mid)[:, None] * ks[None, :, None]; x, t = Q[..., 0], Q[..., 1]; hh = high(x, t); hh[:, 0] = hb; P = L.at(x, t, hh); e = .06; sx = np.where(x >= 0, 1, -1) if keel else np.ones_like(x); x1 = x + sx * e; gx = (high(x1, t) - high(x, t)) / (sx * e); gt = (high(x, t + e) - high(x, t - e)) / (2 * e); G = L.out(x) - tan(x) * gx[..., None] - L.w * gt[..., None]; L.put(M, c, P, G, tan(x), np.stack([x, t], -1), 'plate', which, x, t)
    for bx, bt in bolts:
        for sg in ((1, -1) if mid[0] == 0 else (1,)): bolt(M, L, which, sg * bx, bt, high(np.array(sg * bx), np.array(bt)))
def bolt(M, L, which, x, t, h, r=.27, tall=.24):                                                                # a domed head on a washer
    c = M.chart(.7); n = 10; a = np.linspace(0, 2 * np.pi, n + 1); prof = [(1.45, -.03, 0, 1.), (1.42, .07, .6, .6), (1.0, .08, 1, .05), (.95, .55, .9, .35), (.62, .90, .5, .9), (0, 1.0, 0, 1)]; ci, si = np.cos(a), np.sin(a); e1, e3 = np.cross(L.w, L.out(x)), L.out(x); c0 = L.at(x, t, h); P = np.stack([c0 + (e1 * ci[:, None] + L.w * si[:, None]) * r * q + e3 * tall * z for q, z, _, _ in prof], 1); G = np.stack([(e1 * ci[:, None] + L.w * si[:, None]) * o + e3 * z for _, _, o, z in prof], 1); s = np.array([1.5, 1.25, .95, .7, .4, 0]) * r * 1.2; L.put(M, c, P, G, e1, np.stack([ci[:, None] * s, si[:, None] * s], -1), 'bolt', which, np.repeat(a[:, None], 6, 1), np.tile(s / (r * 1.8), (n + 1, 1)))
def strap(M, L, which, s0, s1, nu=26):                                                                          # round the back from plate to plate, with a buckle
    c = M.chart(.45); x0 = {'shin': 5.4, 'fore': 2.5}[L.kind]; X = np.linspace(x0, 2 * L.half - x0, nu + 1); prof = [(s0, .20), (s0 + .02, .52), (s0 + .12, .60), (s1 - .12, .60), (s1 - .02, .52), (s1, .20)]; x = np.repeat(X[:, None], 6, 1); t = np.tile([p[0] for p in prof], (nu + 1, 1)); P = L.at(x, t, np.tile([p[1] for p in prof], (nu + 1, 1))); tan = np.cross(np.broadcast_to(L.w, (nu + 1, 3)), L.out(X)); g = np.array([(-1, .1), (-.9, .5), (-.2, 1), (.2, 1), (.9, .5), (1, .1)]); G = L.w * g[None, :, :1] + L.out(X)[:, None] * g[None, :, 1:]; L.put(M, c, P, G, tan[:, None], np.stack([x, t + np.tile([-.3, 0, .02, -.02, 0, .3], (nu + 1, 1))], -1), 'strap', which, x, t)
    for bx in ({'shin': (8.2,), 'fore': (4.6,)}[L.kind]): block(M, L, which, bx, (s0 + s1) / 2, .62, (s1 - s0) / 2 + .16, .55, .92)
def block(M, L, which, x, t, hw, ht, foot, top): b = .10; O = np.array([(-hw, -ht), (hw, -ht), (hw, ht), (-hw, ht)]); c = M.chart(); m = mir_ = [(x + a, t + q) for a, q in O]; tan = lambda v: np.cross(np.broadcast_to(L.w, (*np.shape(v), 3)), L.out(v)); p, n = rounded(m, .14, .9); mid = np.array([x, t]); lv = np.array([0, 1.]); P = L.at(np.repeat(p[:, :1], 2, 1), np.repeat(p[:, 1:], 2, 1), foot + (top - b - foot) * np.tile(lv, (len(p), 1))); G = np.repeat((tan(p[:, 0]) * n[:, :1] + L.w * n[:, 1:])[:, None], 2, 1); uv = p[:, None] + n[:, None] * ((1 - lv) * .35)[None, :, None]; L.put(M, c, P, G, L.out(p[:, 0])[:, None], uv, 'buckle', which, uv[..., 0] - x, uv[..., 1] - t); i = p - n * b; Q = np.stack([p, i, np.broadcast_to(mid, p.shape)], 1); P = L.at(Q[..., 0], Q[..., 1], np.tile([top - b, top, top], (len(p), 1))); G = L.out(Q[..., 0]) + (tan(p[:, 0]) * n[:, :1] + L.w * n[:, 1:])[:, None] * np.array([.8, .25, 0])[None, :, None]; L.put(M, c, P, G, tan(Q[..., 0]), Q, 'buckle', which, Q[..., 0] - x, Q[..., 1] - t)
def armour(M, rob, name):
    L = Limb(rob, name); sleeve(M, L)
    for k, (s0, s1) in enumerate(STRAPS[L.kind]): strap(M, L, k, s0, s1)
    for k, p in enumerate(PLATES[L.kind]): plate(M, L, k, *p)

# the goggles: a wide rectangle with every corner rounded off, lying round the helmet as a ski goggle does, over the ones it was made with.
# GOG: the way they look, along their width, up them; half their width and height, in degrees round the helmet; how square they are
def look(lon, lat, roll): a, b, c = np.radians((lon, lat, roll)); f = np.array([np.sin(a) * np.cos(b), -np.cos(a) * np.cos(b), np.sin(b)]); x = np.array([np.cos(a), np.sin(a), 0]); u = np.cross(x, f); u = u * np.sign(u[2]); return f, x * np.cos(c) + u * np.sin(c), u * np.cos(c) - x * np.sin(c)
GOG = (*look(1, 5, 7.5), 55, 27.5, 4.2)
RIM = np.array([(-.12, 10.85), (-.10, 11.5), (-.05, 12.02), (.05, 12.26), (.22, 12.42), (.50, 12.50), (.86, 12.51), (.96, 12.50), (1.00, 12.48), (1.24, 12.28), (1.28, 12.23), (1.32, 11.95)])      # its rim, cut across: how far in from its edge, how far from the helmet's middle
def goggles(M, rob, nu=128):
    F, X, U, a, b, n = GOG; c0, hr = np.array(rob.M['head']['c']), rob.M['head']['r']; a, b = np.radians((a, b)) * hr; bone = np.array([rob.J['head'], 0, 0, 0.]); w = np.array([1., 0, 0, 0]); q = np.linspace(0, 2 * np.pi, 4001); o = np.stack([a * np.sign(np.cos(q)) * np.abs(np.cos(q)) ** (2 / n), b * np.sign(np.sin(q)) * np.abs(np.sin(q)) ** (2 / n)], 1); arc = np.r_[0, np.cumsum(np.linalg.norm(np.diff(o, axis=0), axis=1))]; s = np.linspace(0, arc[-1], nu + 1); O = np.stack([np.interp(s, arc, o[:, k]) for k in (0, 1)], 1)
    N = np.stack([np.sign(O[:, 0]) * np.abs(O[:, 0] / a) ** (n - 1) / a, np.sign(O[:, 1]) * np.abs(O[:, 1] / b) ** (n - 1) / b], 1); N = unit(N)
    def at(p, r): x, y = p[..., 0] / hr, p[..., 1] / hr; return c0 + (F * (np.cos(y) * np.cos(x))[..., None] + X * (np.cos(y) * np.sin(x))[..., None] + U * np.sin(y)[..., None]) * np.asarray(r, float)[..., None]
    prof = RIM; P = at(O[:, None] - N[:, None] * prof[None, :, :1], np.tile(prof[:, 1], (nu + 1, 1))); G, T = normals(P); G *= np.sign((G * (P - c0)).sum(-1).mean()); t = np.r_[0, np.cumsum(np.linalg.norm(np.diff(prof, axis=0), axis=1))]
    fold = np.abs(((s / s[-1] * 4 + 1) % 2) - 1) * s[-1] / 4; sh = P.shape[:2]; pp, g = P.reshape(-1, 3), G.reshape(-1, 3); X_, T_ = np.repeat(fold[:, None], sh[1], 1).ravel(), np.tile(t, sh[0]); M.add(M.chart(.5), pp, g, T.reshape(-1, 3), np.c_[X_, T_], bone, w, LIMBS.index('head'), 'rim', 0, X_, T_, facing(pp, strip(nu, sh[1]), g))
    ks = np.array([1, .93, .8, .6, .35, 0.]); edge = O - N * 1.22; Q = edge[:, None] * ks[None, :, None]; P = at(Q, np.tile(12.13 + .34 * (1 - ks ** 2), (nu + 1, 1))); G = unit(P - c0 + F * 2.0); T = np.broadcast_to(X, P.shape); T = unit(T - G * (T * G).sum(-1, keepdims=True)); pp, g = P.reshape(-1, 3), G.reshape(-1, 3); M.add(M.chart(.08), pp, g, T.reshape(-1, 3), Q.reshape(-1, 2), bone, w, LIMBS.index('head'), 'lens', 0, Q[..., 0].ravel(), Q[..., 1].ravel(), facing(pp, strip(nu, 6), g))

def sole(M, rob, side, nu=88):
    m = rob.weight('foot' + side, 'toe' + side) > .5; Q = rob.P[m]; c = np.r_[(Q[Q[:, 2] < 1].min(0) + Q[Q[:, 2] < 1].max(0))[:2] / 2, 0]; low = Q[Q[:, 2] < 2.6]; d = (low - c)[:, :2]; an = np.arctan2(d[:, 1], d[:, 0]); rr = np.hypot(*d.T); F = np.linspace(-np.pi, np.pi, 181)[:-1]
    rad = np.array([rr[np.abs((an - t + np.pi) % (2 * np.pi) - np.pi) < .07].max() for t in F]); rad = gaussian_filter(rad, 2.2, mode='wrap'); f = np.linspace(-np.pi, np.pi, nu + 1); rd = np.interp(f, np.append(F, np.pi), np.append(rad, rad[0])); ring = np.stack([np.cos(f), np.sin(f)], -1) * rd[:, None]; arc = np.r_[0, np.cumsum(np.linalg.norm(np.diff(ring, axis=0), axis=1))]; nrm = unit(np.stack([np.gradient(ring[:, 1]), -np.gradient(ring[:, 0])], -1)); nrm[0] = nrm[-1] = unit(nrm[0] + nrm[-1]); nrm *= np.sign((nrm * ring).sum(1).mean())
    pre = [(-2.6, -.03), (-1.2, -.03), (.22, -.03), (.52, .12), (.64, .45), (.60, 1.1), (.62, 1.75), (.50, 2.14), (.22, 2.32), (-.5, 2.38)]; tv = np.r_[0, np.cumsum([np.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(pre, pre[1:])])]; P = np.stack([np.c_[ring + nrm * o + c[:2], np.full(nu + 1, z)] for o, z in pre], 1); G, T = normals(P)
    if (G[:, 4, :2] * nrm).sum(1).mean() < 0: G = -G
    tree = cKDTree(Q[Q[:, 2] < 3]); _, i = tree.query(P.reshape(-1, 3)); who = np.where(m)[0][np.where(Q[:, 2] < 3)[0][i]]; xg = np.repeat(arc[:, None], len(pre), 1); tg = np.repeat(tv[None], nu + 1, 0); p, g = P.reshape(-1, 3), G.reshape(-1, 3); M.add(M.chart(.45), p, g, T.reshape(-1, 3), np.c_[xg.ravel(), tg.ravel()], rob.B[who], rob.W[who], LIMBS.index('foot' + side), 'sole', 0, xg.ravel(), tg.ravel(), facing(p, strip(nu, len(pre)), g))
def tread(x, z, P, bottom):                                                                                      # a sole's side and underneath: (height, dark gaps)
    u = (x % 1.75) / 1.75; gap = ss(np.abs(u - .5), .17, .13) * ss(z, 1.02, .92); line = np.exp(-((z - 1.28) / .06) ** 2); lug = np.maximum(ss(np.abs((P[:, 0] + P[:, 1] * .5) % 1.5 - .75), .15, .09), ss(np.abs((P[:, 0] - P[:, 1] * .5) % 1.5 - .75), .15, .09))
    return np.where(bottom, -.22 * lug, -.26 * gap - .10 * line), np.where(bottom, lug, np.maximum(gap, .8 * line))
