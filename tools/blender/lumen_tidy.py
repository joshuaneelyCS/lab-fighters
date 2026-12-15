# Tidies the Lumen Bot (the hazmat robot: the home screen's, every player's avatar, the DJ and the club's crowd) in the
# mesh index.html carries (LUMENBOT): the robot made again from Meshy's model at its full detail, the helmet and its
# goggles made clean.
#
#   Blender -b --factory-startup --python tools/blender/lumen_tidy.py [-- <index.html> [<lumen_bot.stl> [<preview dir>]]]
#
# Runs in the background (no window). Run it after tools/lumen_embed.py and tools/hand_rig.py, and after it node tools/rig/skin.mjs: it reads the
# robot they wrote and writes it back, marked meta.tidy, and will not run on a robot that is already tidy. The STL is
# Meshy's model, the one tools/blender/lumen_bot.py was given (by default source_assets/lumen_bot/lumen_bot.stl, which
# git does not keep).
#
# tools/blender/lumen_bot.py cuts the model down to a quarter of its triangles, which left the suit lumpy and blotchy,
# its cuffs jagged and its collar's edge in spikes up into the helmet. So here the robot is the model itself, every
# triangle, placed as lumen_bot.py places it; each vertex takes the skeleton's and the home groups' weights from the
# robot's nearest point, so it moves just as it did. And the model's visor is noisy: the rim around the glass wanders
# in height and width, its edges are lumpy and the glass's edge wobbles. Here
#   helmet   every helmet vertex is put on a smooth shell (its radius a low-order polynomial of the direction from the
#            head's centre, fitted to the helmet away from the goggles: the helmet's own shape, without its bumps)
#   outline  the goggles' outline (where the rim rises off the glass) is two round ends joined by straight edges,
#            fitted to the model's own (the left end a little bigger, as Meshy made it)
#   rim      the band round the glass is cut out and meshed again as a grid that runs round the goggles, its rows on the
#            rim's features, in one cross-section all the way round: the glass, a soft groove, a steep wall to a
#            rounded crest, a straight bevel down to a small step onto the helmet. Its width and crest height vary
#            slowly round it, as the model's do (wider and taller at the ends); the glass is a smooth curved plate
#   joins    the grid meets the glass and the helmet in even strips (the cut's edges are snapped onto clean lines)
#   dome     the helmet's smooth dome is thinned to a quarter of its triangles: a smooth shell needs no more
#   suit     the model's own, every triangle: its cuffs, seams and folds are its own (smoothing it, even edge-keeping
#            smoothing, wore the cuffs away; thinning it streaked the shins and made the cuffs lumpy)
# The helmet's shading normals are the smooth surfaces' own, so no facet shows; the suit's are its full mesh's. The glass
# and chrome paint and the glass's own coordinates (for its depth and highlight in the game's shader) follow the new
# outline, and the AO is baked again. The joints, bones and matcaps are untouched.
import bpy, sys, os, re, json, math, base64, zlib
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
np.seterr(all="ignore")        # numpy on macOS warns about matmuls that come out fine

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
PAGE = argv[0] if argv else os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "index.html")
STL = argv[1] if len(argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(PAGE)), "source_assets", "lumen_bot", "lumen_bot.stl")
PREVIEW = argv[2] if len(argv) > 2 else None
VISOR_AZ = -61.38              # the visor's azimuth in the STL, as tools/blender/lumen_bot.py turns it to face -Y
if not os.path.exists(STL): sys.exit(f"no model at {STL}: give the path to Meshy's lumen_bot.stl (the one tools/blender/lumen_bot.py was given)")

S_IN, FAR = -0.9, 0.6          # the band meshed again: from this far inside the wall line (on the glass) to this far past the rim
SC = 0.26                      # the crest: this far out from the wall line
NTAU = 220                     # the grid's columns round the goggles
DOME = 0.75                    # the share of the helmet dome's triangles thinned away
BACK = 0.04                    # where a cut edge steps back along the goggles by more than this, the cut widens there

# ---------- small tools ----------
def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def sramp(x, k=0.12):
    """0 below 0, x between, 1 above 1, the corners rounded over +-k"""
    return np.where(x < -k, 0, np.where(x < k, (x + k) ** 2 / (4 * k), np.where(x < 1 - k, x, np.where(x < 1 + k, 1 - (1 + k - x) ** 2 / (4 * k), 1))))

def mesh_normals(P, T):
    """vertex normals weighted by each corner's angle, as Blender makes them"""
    f = np.cross(P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]); f /= np.maximum(np.linalg.norm(f, axis=1), 1e-12)[:, None]
    N = np.zeros_like(P)
    for k in range(3):
        e1 = P[T[:, (k + 1) % 3]] - P[T[:, k]]; e2 = P[T[:, (k + 2) % 3]] - P[T[:, k]]
        ang = np.arccos(np.clip((e1 * e2).sum(1) / np.maximum(np.linalg.norm(e1, axis=1) * np.linalg.norm(e2, axis=1), 1e-12), -1, 1))
        np.add.at(N, T[:, k], f * ang[:, None])
    return N / np.maximum(np.linalg.norm(N, axis=1), 1e-12)[:, None]

def edges(T):
    E = np.unique(np.sort(np.r_[T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]], 1), axis=0)
    return np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]]

def nbr_mean(X, ei, ej, n):
    deg = np.bincount(ei, minlength=n).astype(float)
    return np.stack([np.bincount(ei, weights=X[ej, k], minlength=n) for k in range(X.shape[1])], 1) / np.maximum(deg, 1)[:, None]

def head_sphere(P):
    """the head's sphere, least squares over the crown (as tools/blender/lumen_bot.py finds it)"""
    Hd = P[P[:, 2] > 31]
    for it in range(3):
        A = np.c_[2 * Hd, np.ones(len(Hd))]; b = (Hd ** 2).sum(1)
        sol = np.linalg.lstsq(A, b, rcond=None)[0]; hc = sol[:3]; R = math.sqrt(sol[3] + hc @ hc)
        Hd = Hd[np.abs(np.linalg.norm(Hd - hc, axis=1) - R) < 0.5]
    return hc, R

def monomials(D, deg=4):
    x, y, z = D[:, 0], D[:, 1], D[:, 2]
    return np.stack([x ** i * y ** j * z ** k for i in range(deg + 1) for j in range(deg + 1 - i) for k in range(deg + 1 - i - j)], 1)

class Shell:
    """the helmet's smooth surface: its radius from the head's centre, a polynomial (degree 4) of the direction,
    fitted robustly (bumps left out)"""
    def __init__(self, D, r):
        keep = np.ones(len(r), bool)
        for it in range(4):
            self.c = np.linalg.lstsq(monomials(D[keep]), r[keep], rcond=None)[0]
            res = r - self(D); keep = np.abs(res) < 2.2 * res[keep].std()
        self.sd = res[keep].std()
    def __call__(self, D): return monomials(D) @ self.c

class Frame:
    """the goggles' plane: directions from the head's centre by their angle from the goggles' axis (equidistant: a
    distance in the plane is an arc length on a sphere of radius R)"""
    def __init__(self, R, a):
        self.R, self.a = R, a
        up = np.array([0, 0, 1.0]); e2 = up - a * (up @ a); self.e2 = e2 / np.linalg.norm(e2); self.e1 = np.cross(self.e2, a)
        if self.e1[0] < 0: self.e1 = -self.e1
    def to2d(self, D):
        al = np.arccos(np.clip(D @ self.a, -1, 1)); x, y = D @ self.e1, D @ self.e2; n = np.maximum(np.hypot(x, y), 1e-12)
        return np.c_[x / n, y / n] * (self.R * al)[:, None]
    def dirs(self, Q):
        rho = np.hypot(Q[:, 0], Q[:, 1]); al = rho / self.R; n = np.maximum(rho, 1e-12)
        return np.cos(al)[:, None] * self.a + np.sin(al)[:, None] * ((Q[:, 0] / n)[:, None] * self.e1 + (Q[:, 1] / n)[:, None] * self.e2)

def resample_closed(C, n):
    seg = np.linalg.norm(np.roll(C, -1, 0) - C, axis=1); L = np.r_[0, np.cumsum(seg)]
    t = np.linspace(0, L[-1], n, endpoint=False); Cc = np.r_[C, C[:1]]
    return np.c_[np.interp(t, L, Cc[:, 0]), np.interp(t, L, Cc[:, 1])], L[-1]

def gauss_closed(v, sig):
    """a closed sequence blurred (sig in samples)"""
    n = len(v); k = np.arange(-(n // 2), n - n // 2); g = np.exp(-0.5 * (k / max(sig, 1e-3)) ** 2); g /= g.sum()
    return np.real(np.fft.ifft(np.fft.fft(v) * np.fft.fft(np.fft.ifftshift(g))))

class Curve:
    """a closed curve in the goggles' plane, counter-clockwise, evenly sampled; closest points and outward normals"""
    def __init__(self, C, n=2400):
        C, self.L = resample_closed(C, n)
        if (C[:, 0] * np.roll(C[:, 1], -1) - np.roll(C[:, 0], -1) * C[:, 1]).sum() < 0: C, self.L = resample_closed(C[::-1].copy(), n)
        self.C, self.n = C, n
        tg = np.roll(C, -1, 0) - np.roll(C, 1, 0); self.tg = tg / np.linalg.norm(tg, axis=1)[:, None]
        self.N = np.c_[self.tg[:, 1], -self.tg[:, 0]]
    def closest(self, Q):
        j = np.empty(len(Q), int)
        for i in range(0, len(Q), 1500):
            j[i:i + 1500] = ((Q[i:i + 1500, None, :] - self.C[None]) ** 2).sum(-1).argmin(1)
        return j.astype(float), ((Q - self.C[j]) * self.N[j]).sum(1)
    def at(self, tau):
        i0 = np.floor(tau).astype(int) % self.n; f = (tau - np.floor(tau))[:, None]; i1 = (i0 + 1) % self.n
        Nn = self.N[i0] * (1 - f) + self.N[i1] * f
        return self.C[i0] * (1 - f) + self.C[i1] * f, Nn / np.linalg.norm(Nn, axis=1)[:, None]

def disc_hull(p, n=720):
    """the outline of two discs' convex hull, p = [x1, y1, r1, x2, y2, r2]: two round ends joined by straight edges"""
    c1, r1, c2, r2 = np.array(p[0:2]), p[2], np.array(p[3:5]), p[5]
    dv = c2 - c1; u = dv / np.linalg.norm(dv); b = math.acos(np.clip((r1 - r2) / np.linalg.norm(dv), -1, 1)); base = math.atan2(u[1], u[0])
    a2 = base + np.linspace(-b, b, 200); a1 = base + np.linspace(b, 2 * math.pi - b, 200)
    return resample_closed(np.r_[c2 + r2 * np.c_[np.cos(a2), np.sin(a2)], c1 + r1 * np.c_[np.cos(a1), np.sin(a1)]], n)[0]

def nelder_mead(f, x0, step, it):
    n = len(x0); X = [np.array(x0, float)] + [np.array(x0, float) + np.eye(n)[i] * step[i] for i in range(n)]; Fv = [f(x) for x in X]
    for k in range(it):
        o = np.argsort(Fv); X = [X[i] for i in o]; Fv = [Fv[i] for i in o]
        c = np.mean(X[:-1], 0); xr = c + (c - X[-1]); fr = f(xr)
        if fr < Fv[0]:
            xe = c + 2 * (c - X[-1]); fe = f(xe); X[-1], Fv[-1] = (xe, fe) if fe < fr else (xr, fr)
        elif fr < Fv[-2]: X[-1], Fv[-1] = xr, fr
        else:
            xc = c + 0.5 * (X[-1] - c); fc = f(xc)
            if fc < Fv[-1]: X[-1], Fv[-1] = xc, fc
            else: X = [X[0] + 0.5 * (x - X[0]) for x in X]; Fv = [f(x) for x in X]
    return X[int(np.argmin(Fv))]

def fit_hull(pts):
    """the two discs whose hull follows pts best (trimmed least squares: stray points left out)"""
    x = pts[:, 0]; i1, i2 = x.argmin(), x.argmax(); h = (pts[:, 1].max() - pts[:, 1].min()) / 2
    def cost(p):
        if p[2] < 0.3 or p[5] < 0.3: return 1e9
        j, s = Curve(disc_hull(p, 360), 360).closest(pts); e = np.sort(s ** 2); return e[:int(len(e) * 0.9)].mean()
    return nelder_mead(cost, [x[i1] + h, pts[i1, 1], h, x[i2] - h, pts[i2, 1], h], [0.5, 0.3, 0.3, 0.5, 0.3, 0.3], 1500)

def boundary_loops(T):
    """the open edges of a triangle list, as loops of vertex ids in order; and vertices where an edge loop touches itself"""
    E = np.r_[T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]
    key = np.sort(E, 1); kk = key[:, 0].astype(np.int64) * 10 ** 6 + key[:, 1]
    u, inv, cnt = np.unique(kk, return_inverse=True, return_counts=True)
    nxt, bad = {}, set()
    for a, b in E[cnt[inv] == 1]:
        if a in nxt: bad.add(a)
        nxt[a] = b
    out, seen = [], set()
    for s0 in list(nxt):
        if s0 in seen: continue
        L = [s0]; seen.add(s0); v = nxt[s0]
        while v != s0 and v not in seen and v in nxt: L.append(v); seen.add(v); v = nxt[v]
        out.append(L)
    return out, bad

def zip_loops(A, B, Pa, Pb):
    """triangles joining two closed loops of vertex ids running the same way (Pa, Pb their places), marched by arc length"""
    def frac(Pp):
        c = np.r_[0, np.cumsum(np.linalg.norm(np.roll(Pp, -1, 0) - Pp, axis=1))]; return c[:-1] / c[-1]
    i0 = np.argmin(((Pa - Pb[0]) ** 2).sum(1)); A = np.roll(A, -i0); Pa = np.roll(Pa, -i0, 0)
    fa, fb = frac(Pa), frac(Pb); na, nb = len(A), len(B); i = j = 0; T = []
    while i < na or j < nb:
        ta = fa[i + 1] if i + 1 < na else 1.0; tb = fb[j + 1] if j + 1 < nb else 1.0
        if i < na and (ta <= tb or j >= nb): T.append((A[i % na], A[(i + 1) % na], B[j % nb])); i += 1
        else: T.append((A[i % na], B[(j + 1) % nb], B[j % nb])); j += 1
    return np.array(T)

def nearest_on(Pa, Ta, Pb):
    """for each point of Pb, the nearest point on the triangles (Pa, Ta): that triangle's corners, the point's
    barycentric weights in it, and how far it is"""
    bvh = BVHTree.FromPolygons([tuple(p) for p in Pa], Ta.tolist())
    fi, loc, dist = np.empty(len(Pb), int), np.empty((len(Pb), 3)), np.empty(len(Pb))
    for i, p in enumerate(Pb):
        l_, _, f_, d_ = bvh.find_nearest(Vector(p)); fi[i], loc[i], dist[i] = f_, l_, d_
    e0, e1, e2 = Pa[Ta[fi, 1]] - Pa[Ta[fi, 0]], Pa[Ta[fi, 2]] - Pa[Ta[fi, 0]], loc - Pa[Ta[fi, 0]]
    d00, d01, d11, d20, d21 = (e0 * e0).sum(1), (e0 * e1).sum(1), (e1 * e1).sum(1), (e2 * e0).sum(1), (e2 * e1).sum(1)
    den = np.maximum(d00 * d11 - d01 * d01, 1e-12); bv = (d11 * d20 - d01 * d21) / den; bw = (d00 * d21 - d01 * d20) / den
    bary = np.clip(np.c_[1 - bv - bw, bv, bw], 0, 1)
    return Ta[fi], bary / bary.sum(1)[:, None], dist

def carried(at, X):
    """a per-vertex value (n or n x k) at the points nearest_on found, blended over their triangles"""
    tri, bary = at[:2]; X = np.asarray(X, float); X1 = X[:, None] if X.ndim == 1 else X
    out = (bary[:, :, None] * X1[tri]).sum(1); return out[:, 0] if X.ndim == 1 else out

def carried_bones(at, b, w, nb, k):
    """bones (n x m) and their weights (n x m) blended the same way: each point's k heaviest, packed as
    tools/blender/lumen_bot.py packs them (the weights of all but the last; it gets what is left)"""
    Wd = np.zeros((len(b), nb))
    for j in range(b.shape[1]): np.add.at(Wd, (np.arange(len(b)), b[:, j]), w[:, j])
    Wn = carried(at, Wd); fo = np.argsort(-Wn, axis=1)[:, :k]; fw = Wn[np.arange(len(Wn))[:, None], fo]
    fw /= np.maximum(fw.sum(1, keepdims=True), 1e-9); w8 = np.clip(np.round(fw[:, :k - 1] * 255), 0, 255).astype(np.uint8)
    if k == 3:                                     # rounding must leave the third its share (>= 0)
        over = w8.astype(int).sum(1) > 255; w8[over, 1] = 255 - w8[over, 0]
    return fo.astype(np.uint8), w8

def unpack_w(w8):
    """packed weights back to one per bone"""
    w = w8 / 255; return np.c_[w, np.clip(1 - w.sum(1), 0, 1)]

# ---------- the robot, as index.html carries it ----------
html = open(PAGE, encoding='utf-8').read()
mline = re.search(r'^const LUMENBOT = .*$', html, re.M); line = mline.group(0)
i_meta = line.index('{meta: ') + 7
meta, meta_end = json.JSONDecoder().raw_decode(line, i_meta)
if meta.get('tidy'): sys.exit('LUMENBOT is already tidy: run tools/lumen_embed.py and tools/hand_rig.py first to start from the model again')
raw = zlib.decompress(base64.b64decode(re.search(r"mesh: '([^']+)'", line).group(1)))
n, t = meta['verts'], meta['tris']; _o = [0]
def take(dt, cnt, w):
    a = np.frombuffer(raw, dt, cnt * w, _o[0]).reshape(cnt, w); _o[0] += a.nbytes; return a.copy()
qi = take('<i2', n, 3); T = take('<u2', t, 3).astype(int); NRM = take('i1', n, 3); MAT = take('u1', n, 2); AO = take('u1', n, 1)
BONE5 = take('u1', n, 2); W5 = take('u1', n, 1); UV = take('i1', n, 2); BONE = take('u1', n, 3); WSK = take('u1', n, 2)
assert _o[0] == len(raw), 'LUMENBOT mesh is not the layout this reads'
P = qi / 32767 * np.array(meta['q']['h']) + np.array(meta['q']['c'])
print('LUMENBOT', n, 'verts', t, 'tris')
n0, t0 = n, t

# ---------- Meshy's whole model, every triangle: the robot above was cut down to a quarter of them, which left its suit
# lumpy, its cuffs jagged and its collar ragged. It is placed as tools/blender/lumen_bot.py places it, and takes the
# robot's skeleton and home-group weights and its glass paint (to find the goggles by), from the robot's nearest point ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.stl_import(filepath=STL)
sme = bpy.context.selected_objects[0].data
sme.transform(Matrix.Rotation(math.radians(-90 - VISOR_AZ), 4, 'Z'))
co = np.array([v.co[:] for v in sme.vertices]); feet = co[co[:, 2] < 1.0]
PS = co - np.array([(feet[:, 0].min() + feet[:, 0].max()) / 2, (feet[:, 1].min() + feet[:, 1].max()) / 2, co[:, 2].min()])
TS = np.array([p.vertices[:] for p in sme.polygons]); assert TS.shape[1] == 3
at = nearest_on(P, T, PS)
print('the whole model: %d verts %d tris, the robot off it by %.3f (median) %.3f (99%%)' % (len(PS), len(TS), np.median(at[2]), np.percentile(at[2], 99)))
BONE, WSK = carried_bones(at, BONE, unpack_w(WSK), len(meta['bones']), 3)
BONE5, W5 = carried_bones(at, BONE5, unpack_w(W5), 5, 2)
MAT = np.clip(np.round(carried(at, MAT)), 0, 255).astype(np.uint8); AO = np.round(carried(at, AO)).astype(np.uint8)
P, T, n, t = PS, TS, len(PS), len(TS)

# ---------- the head: where it is, the goggles' plane ----------
glass0 = MAT[:, 0] / 255
hc, R = head_sphere(P)
V = P - hc; r = np.linalg.norm(V, axis=1); D = V / r[:, None]
a = D[glass0 > 0.9].mean(0); a /= np.linalg.norm(a)
F = Frame(R, a)
front = (D @ a > 0.3) & (P[:, 2] > 29)
Q = F.to2d(D)                                      # (meaningful on the front; the masks below keep to it)
h0 = r - R
hw = np.where(BONE5[:, 0] == 2, W5[:, 0] / 255, 0) + np.where(BONE5[:, 1] == 2, 1 - W5[:, 0] / 255, 0)   # the head group's weight
pole = np.degrees(np.arccos(np.clip(-D[:, 2], -1, 1)))                     # from straight down: the neck
onhead = (r > R - 1.6) & (r < R + 1.6) & (P[:, 2] > 28.3)
wH = np.where(onhead, smoothstep(24, 40, pole) * smoothstep(0.35, 0.6, hw), 0)   # how much of each vertex is helmet (0 at the neck)

# ---------- the goggles' outline: where the rim rises off the glass ----------
c0 = Q[glass0 > 0.9].mean(0)
phi = np.arctan2(Q[:, 1] - c0[1], Q[:, 0] - c0[0]); rho = np.hypot(Q[:, 0] - c0[0], Q[:, 1] - c0[1])
NB = 180; bins = ((phi + math.pi) / (2 * math.pi) * NB).astype(int) % NB
up = front & (h0 > 0.3) & (rho < 14)
wr = np.full(NB, np.nan)
for k in range(NB):
    m = up & (bins == k)
    if m.sum() > 2: wr[k] = np.percentile(rho[m], 3)
ok = ~np.isnan(wr); ii = np.arange(NB); wr = np.interp(ii, ii[ok], wr[ok], period=NB)
ph = -math.pi + (ii + 0.5) * 2 * math.pi / NB
wall_old, _ = resample_closed(c0 + np.c_[wr * np.cos(ph), wr * np.sin(ph)], 512)
hull = fit_hull(wall_old)
H, HL = resample_closed(disc_hull(hull, 720), 720)
W = Curve(np.c_[gauss_closed(H[:, 0], 0.5 / (HL / 720)), gauss_closed(H[:, 1], 0.5 / (HL / 720))])
jr, sr = W.closest(wall_old)
print('goggles: ends r %.2f and %.2f, %.2f apart; the old wall line stood %.2f..%.2f off the new' % (hull[2], hull[5], np.hypot(hull[3] - hull[0], hull[4] - hull[1]), sr.min(), sr.max()))
zone = front & (rho < 16)
tau = np.zeros(n); s = np.full(n, 99.0)
tau[zone], s[zone] = W.closest(Q[zone])

# ---------- the helmet's shell, fitted away from the goggles ----------
fit = (wH >= 1) & ~(zone & (s < 3.6))
S = Shell(D[fit], r[fit])
print('shell: helmet off it by %.3f (sd)' % S.sd)
hS = r - S(D)

# ---------- round the goggles: the rim's outer edge and crest, smoothed ----------
NT = 120; tb = (tau / W.n * NT).astype(int) % NT; tr = (jr / W.n * NT).astype(int) % NT
sout, crest, off = np.full(NT, np.nan), np.full(NT, np.nan), np.full(NT, np.nan)
for k in range(NT):
    m = zone & (tb == k) & (np.abs(s) < 3.2)
    o = m & (hS > 0.08) & (s > 0.1)
    if o.sum() > 2: sout[k] = np.percentile(s[o], 95)
    c = m & (s > -0.2) & (s < 1.0)
    if c.sum() > 2: crest[k] = np.percentile(hS[c], 95)
    if (tr == k).any(): off[k] = np.median(sr[tr == k])
for v in (sout, crest, off):
    ok = ~np.isnan(v); kk = np.arange(NT); v[:] = np.interp(kk, kk[ok], v[ok], period=NT)
med7 = lambda v: np.median(np.stack([np.roll(v, k) for k in range(-3, 4)]), 0)
bin_len = W.L / NT
souts = gauss_closed(med7(sout - gauss_closed(off, 1.0 / bin_len)), 4.0 / bin_len)   # the rim's width from its own old wall
crests = gauss_closed(med7(crest), 4.0 / bin_len)
so_at = lambda tt: np.interp(tt / W.n * NT, np.arange(NT + 1), np.r_[souts, souts[:1]])
cr_at = lambda tt: np.interp(tt / W.n * NT, np.arange(NT + 1), np.r_[crests, crests[:1]])
print('rim: outer edge %.2f-%.2f out from the wall line, crest %.2f-%.2f off the shell' % (souts.min(), souts.max(), crests.min(), crests.max()))

# ---------- the glass: a smooth curved plate, its height off the shell a quadratic over the goggles' plane ----------
deep = zone & (s < -0.6)
quad = lambda Q_: np.c_[np.ones(len(Q_)), Q_[:, 0], Q_[:, 1], Q_[:, 0] ** 2, Q_[:, 0] * Q_[:, 1], Q_[:, 1] ** 2]
gk = np.linalg.lstsq(quad(Q[deep]), hS[deep], rcond=None)[0]
G = lambda Q_: quad(Q_) @ gk

def profile(sv, so, cr, g):
    """the cross-section: height off the shell at sv (out from the wall line); so the rim's outer edge, cr its crest,
    g the glass's height there. Glass with a soft groove at the wall's foot, the wall up to a rounded crest, a straight
    bevel down to 15% of the crest, a small rounded step onto the helmet"""
    rise = smoothstep(-0.03, SC, sv)
    groove = 0.12 * np.exp(-((sv + 0.07) / 0.11) ** 2)
    x = (sv - SC) / np.maximum(so - SC, 0.3)
    rim = cr * (1 - 0.85 * sramp(x)) - 0.15 * cr * smoothstep(so - 0.04, so + 0.2, sv)
    return (1 - rise) * (g - groove) + rise * rim

def rows_for(so):
    """the grid's rows across the band (out from the wall line), so each feature has its own rows: glass, groove,
    wall and crest, bevel, step, helmet"""
    seg = [(S_IN + 0.14, -0.3, 3), (-0.3, -0.1, 3), (-0.1, SC + 0.12, 9), (SC + 0.12, so - 0.12, 6), (so - 0.12, so + 0.26, 5), (so + 0.26, so + FAR - 0.14, 2)]
    out = []
    for a_, b_, k in seg: out += list(a_ + (b_ - a_) * np.arange(k) / k)
    return np.array(out + [so + FAR - 0.14])

def band_point(tt, sv):
    """the rim's surface at (column tt, s across): its place in the goggles' plane and in 3D"""
    Wp, Wn = W.at(tt); Qp = Wp + sv[:, None] * Wn; Dp = F.dirs(Qp)
    return Qp, hc + Dp * (S(Dp) + profile(sv, so_at(tt), cr_at(tt), G(Qp)))[:, None]

# ---------- cut the band out ----------
so_v = np.where(zone, so_at(tau), 0)
inband = zone & (s > S_IN) & (s < so_v + FAR)
drop = inband[T].any(1)
def ccw(L):
    Pp = Q[L]; return L if (Pp[:, 0] * np.roll(Pp[:, 1], -1) - np.roll(Pp[:, 0], -1) * Pp[:, 1]).sum() > 0 else L[::-1]
def backtracks(L):
    """the vertices of a cut edge (counter-clockwise) that step back along the wall line (by more than BACK)"""
    L = np.array(ccw(L)); dt = (np.roll(tau[L], -1) - tau[L] + W.n / 2) % W.n - W.n / 2
    b = dt * W.L / W.n < -BACK
    return set(L[b].tolist()) | set(np.roll(L, -1)[b].tolist())
for it in range(40):                               # until the hole has two clean edges (glass side, helmet side), each running
    loops, bad = boundary_loops(T[~drop])         # steadily round the goggles (where one doubles back, the cut widens there)
    loops.sort(key=len)
    stray = set(v for L in loops[:-2] for v in L) | bad
    if len(loops) >= 2: stray |= backtracks(loops[-1]) | backtracks(loops[-2])
    edge_v = np.zeros(n, bool); edge_v[[v for L in loops for v in L]] = True
    ears = ~drop & edge_v[T].all(1)               # faces with all three corners on the edge: snapped, they would fold flat
    if not stray and not ears.any() and len(loops) == 2: break
    drop |= np.isin(T, list(stray)).any(1) | ears
assert len(loops) == 2 and not stray, ('the cut has', len(loops), 'edges', len(stray), 'bad vertices')
keepT = T[~drop]
used = np.zeros(n, bool); used[keepT.ravel()] = True
l_in, l_out = sorted(loops, key=lambda L: s[L].mean())
print('cut out:', int(drop.sum()), 'faces,', int((~used).sum()), 'verts (%d passes)' % (it + 1))

# ---------- the grid: columns evenly along the wall line, rows on the features ----------
tg = np.arange(NTAU) * W.n / NTAU
rows = np.stack([rows_for(x) for x in so_at(tg)]); NR = rows.shape[1]
Qg, Pg = band_point(np.repeat(tg, NR), rows.ravel())
old_ids = np.nonzero(used)[0]; remap = -np.ones(n, int); remap[old_ids] = np.arange(len(old_ids))
base, ng = len(old_ids), NTAU * NR
gid = base + np.arange(ng).reshape(NTAU, NR)
c1 = np.roll(np.arange(NTAU), -1)
A_, B_, C_, D_ = gid[:, :-1], gid[c1, :-1], gid[c1, 1:], gid[:, 1:]
Tg = np.r_[np.stack([A_, B_, C_], -1).reshape(-1, 3), np.stack([A_, C_, D_], -1).reshape(-1, 3)]
print('grid:', NTAU, 'x', NR)

# snap the cut's edges onto clean lines, in order along the wall line, and zip them to the grid's first and last rows
Li, Lo = np.array(ccw(l_in)), np.array(ccw(l_out))
Qk = Q.copy()
for Lp, outer in ((Li, False), (Lo, True)):            # (a step straight out from the line still moves on a little)
    dt = (np.roll(tau[Lp], -1) - tau[Lp] + W.n / 2) % W.n - W.n / 2
    ln = np.linalg.norm(np.roll(Q[Lp], -1, 0) - Q[Lp], axis=1) * W.n / W.L
    adv = np.maximum(dt, 0.35 * ln); adv *= W.n / adv.sum()
    tu = (tau[Lp][0] + np.r_[0, np.cumsum(adv)[:-1]]) % W.n
    Wp, Wn = W.at(tu)
    Qk[Lp] = Wp + (so_at(tu) + FAR if outer else np.full(len(Lp), S_IN))[:, None] * Wn
Qg2 = Qg.reshape(NTAU, NR, 2)
Zi = zip_loops(remap[Li], gid[:, 0], Qk[Li], Qg2[:, 0])
Zo = zip_loops(gid[:, -1], remap[Lo], Qg2[:, -1], Qk[Lo])

# ---------- the new mesh ----------
N2 = base + ng
P_at = np.r_[P[old_ids], Pg]                      # where each vertex was (the grid's: where it is made)
Q2 = np.r_[Qk[old_ids], Qg]
zone2 = np.r_[zone[old_ids], np.ones(ng, bool)]
s2 = np.r_[s[old_ids], rows.ravel()]
so2 = np.r_[so_v[old_ids], np.repeat(so_at(tg), NR)]
tau2 = np.r_[tau[old_ids], np.repeat(tg, NR)]
wH2 = np.r_[wH[old_ids], np.ones(ng)]
grid2 = np.r_[np.zeros(base, bool), np.ones(ng, bool)]
glass_k = np.r_[(zone & (s <= S_IN))[old_ids], np.zeros(ng, bool)]        # kept vertices on the glass
D2 = np.r_[D[old_ids], F.dirs(Qg)]
D2[zone2 & ~grid2] = F.dirs(Q2[zone2 & ~grid2])
# faces out (the grid and the zips are built one way round; turn them if that is inward)
def facing(Tx):
    fn = np.cross(P2[Tx[:, 1]] - P2[Tx[:, 0]], P2[Tx[:, 2]] - P2[Tx[:, 0]]); return ((fn * (P2[Tx].mean(1) - hc)).sum(1) > 0).mean()
def place_kept():
    """the kept head vertices onto the shell (or the glass), the neck's part way, the grid and the suit where they are"""
    Pn = hc + D2 * (S(D2) + np.where(glass_k, G(Q2), 0))[:, None]
    return P_at + np.where(grid2, 0, wH2)[:, None] * (Pn - P_at)
P2 = place_kept()
Tg, Zi, Zo = [Tx if facing(Tx) > 0.5 else Tx[:, ::-1] for Tx in (Tg, Zi, Zo)]
T2 = np.r_[remap[keepT], Tg, Zi, Zo]
assert T2.min() >= 0 and T2.max() < N2 < 65536

# even out the helmet's front and the glass: slide their vertices about in the goggles' plane (they stay on the smooth
# surfaces, so this changes no shape, only how evenly the triangles lie: it unfolds the few Meshy's mesh had folded)
ei, ej = edges(T2)
near = zone2 & ~grid2 & (wH2 >= 1)
near[remap[Li]] = near[remap[Lo]] = False
for it in range(40):
    Q2 = np.where(near[:, None], nbr_mean(Q2, ei, ej, N2), Q2)
D2[near] = F.dirs(Q2[near]); P2 = place_kept()
print('mesh:', N2, 'verts', len(T2), 'tris')

# ---------- shading normals: the helmet's from its smooth surfaces, the neck's and the suit's from the mesh ----------
Nm = mesh_normals(P2, T2)
NA = np.zeros((N2, 3)); e = 0.02
g = grid2                                           # the rim: along and across the grid
_, pa = band_point(tau2[g] + 0.5, s2[g]); _, pb = band_point(tau2[g] - 0.5, s2[g])
_, pc = band_point(tau2[g], s2[g] + e); _, pd = band_point(tau2[g], s2[g] - e)
NA[g] = np.cross(pa - pb, pc - pd)
gk_ = glass_k                                       # the glass: over the goggles' plane
def onglass(Qx): Dx = F.dirs(Qx); return hc + Dx * (S(Dx) + G(Qx))[:, None]
ex, ey = np.array([e, 0]), np.array([0, e])
NA[gk_] = np.cross(onglass(Q2[gk_] + ex) - onglass(Q2[gk_] - ex), onglass(Q2[gk_] + ey) - onglass(Q2[gk_] - ey))
sh = (wH2 > 0) & ~g & ~gk_                          # the helmet: round each direction
t1 = np.where((np.abs(D2[sh][:, 2]) > 0.9)[:, None], np.cross(D2[sh], [1.0, 0, 0]), np.cross(D2[sh], [0, 0, 1.0]))
t1 /= np.linalg.norm(t1, axis=1)[:, None]; t2 = np.cross(D2[sh], t1)
def onshell(Dx): Dx = Dx / np.linalg.norm(Dx, axis=1)[:, None]; return hc + Dx * S(Dx)[:, None]
NA[sh] = np.cross(onshell(D2[sh] + e * t1) - onshell(D2[sh] - e * t1), onshell(D2[sh] + e * t2) - onshell(D2[sh] - e * t2))
NA /= np.maximum(np.linalg.norm(NA, axis=1), 1e-12)[:, None]
NA *= np.where((NA * D2).sum(1) < 0, -1, 1)[:, None]
NRM2 = np.where((wH2 >= 1)[:, None], NA, Nm)
NRM2 /= np.linalg.norm(NRM2, axis=1)[:, None]

# ---------- paint: the glass inside the wall, chrome from the wall to the top of the step ----------
glass = np.where(zone2, 1 - smoothstep(-0.1, -0.02, s2), 0) * (wH2 >= 1)
chrome = np.where(zone2, smoothstep(-0.1, -0.02, s2) * (1 - smoothstep(so2 - 0.1, so2 - 0.02, s2)), 0) * (wH2 >= 1)
# the glass's own coordinates, as tools/blender/lumen_bot.py makes them: on the plane touching the head's front, round
# the visor's centre, the glass's edge the unit circle
def touch(Dx):
    fz = -Dx[:, 1]; return np.c_[Dx[:, 0] / np.maximum(fz, 1e-3), Dx[:, 2] / np.maximum(fz, 1e-3)]
edge, _ = band_point(np.arange(0, W.n, 4.0), np.full(W.n // 4, -0.06))
E2 = touch(F.dirs(edge)); vc = E2.mean(0)
ea = np.arctan2(E2[:, 1] - vc[1], E2[:, 0] - vc[0]); er = np.hypot(E2[:, 0] - vc[0], E2[:, 1] - vc[1]); o = np.argsort(ea)
inner = lambda ang: np.interp(ang, ea[o], er[o], period=2 * math.pi)
fr = (-D2[:, 1] > 0.25) & (np.linalg.norm(P2 - hc, axis=1) < R + 3) & (P2[:, 2] > 30)
X2 = np.zeros((N2, 2)); X2[fr] = touch(D2[fr])
ang = np.arctan2(X2[:, 1] - vc[1], X2[:, 0] - vc[0]); kin = np.hypot(X2[:, 0] - vc[0], X2[:, 1] - vc[1]) / inner(ang)
uv = np.where(fr[:, None], np.c_[np.cos(ang), np.sin(ang)] * np.minimum(kin, 1.25)[:, None], 0)

# ---------- the skeleton's and the home groups' weights: new vertices take the nearest replaced vertex's ----------
gone = np.nonzero(~used)[0]
nearest = gone[np.array([((P[gone] - p) ** 2).sum(1).argmin() for p in Pg])]
src = np.r_[old_ids, nearest]
print('new vertices on the head bone:', round(float(hw[nearest].mean()), 3))

# ---------- AO, baked by Cycles into the vertices (as tools/blender/lumen_bot.py does) ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
me = bpy.data.meshes.new("bot"); me.from_pydata(P2.tolist(), [], T2.tolist()); me.update()
ob = bpy.data.objects.new("bot", me); bpy.context.scene.collection.objects.link(ob)
for p in me.polygons: p.use_smooth = True
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 128
sc.world = bpy.data.worlds.new("w"); sc.world.light_settings.distance = 7.0
mat = bpy.data.materials.new("plain"); mat.use_nodes = True; me.materials.append(mat)
bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, -0.02)); floor = bpy.context.active_object
ca = me.color_attributes.new("ao", 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = ca
bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
ao = np.array([ca.data[i].color[0] for i in range(N2)])
print('AO: mean %.2f, on the head %.2f (was %.2f, %.2f)' % (ao.mean(), ao[wH2 > 0].mean(), AO.mean() / 255, AO[wH > 0].mean() / 255))
bpy.data.objects.remove(floor)

# ---------- the helmet's dome thinned: a smooth shell needs far fewer triangles than Meshy's model gives it. The goggles,
# their joins, the neck and the suit keep every one (thinned, the suit's cuffs and folds go lumpy and its shins streak) ----------
dome = (wH2 > 0) & ~grid2 & ~glass_k
hold = ~dome
for it in range(3):                                    # and three rings of the dome round them
    h_ = hold.copy(); h_[T2[hold[T2].any(1)].ravel()] = True; hold = h_
nd = int((~hold[T2]).all(1).sum())
me3 = bpy.data.meshes.new("thin"); me3.from_pydata(P2.tolist(), [], T2.tolist()); me3.update()
ob3 = bpy.data.objects.new("thin", me3); sc.collection.objects.link(ob3)
vg = ob3.vertex_groups.new(name="hold"); vg.add([int(i) for i in np.nonzero(hold)[0]], 1.0, 'REPLACE')
bpy.ops.object.select_all(action='DESELECT'); ob3.select_set(True); bpy.context.view_layer.objects.active = ob3
dec = ob3.modifiers.new("dec", 'DECIMATE'); dec.ratio = 1 - DOME * nd / len(T2); dec.use_collapse_triangulate = True
dec.vertex_group = "hold"; dec.invert_vertex_group = True; dec.vertex_group_factor = 1000
bpy.ops.object.modifier_apply(modifier="dec")
P3 = np.array([v.co[:] for v in me3.vertices]); T3 = np.array([p.vertices[:] for p in me3.polygons])
at3 = nearest_on(P2, T2, P3)
still = {tuple(v) for v in np.round(P3, 3).tolist()}
moved = sum(tuple(v) not in still for v in np.round(P2[hold], 3).tolist())   # held vertices the thinning took (none, normally)
k3 = carried(at3, (dome & (wH2 >= 1)).astype(float))  # back onto the shell (the thinning moves them a hair)
D3 = (P3 - hc) / np.linalg.norm(P3 - hc, axis=1)[:, None]
P3 += k3[:, None] * (hc + D3 * S(D3)[:, None] - P3)
N3 = carried(at3, NRM2); N3 /= np.linalg.norm(N3, axis=1)[:, None]
B5_3, W5_3 = carried_bones(at3, BONE5[src], unpack_w(W5[src]), 5, 2)
B_3, W_3 = carried_bones(at3, BONE[src], unpack_w(WSK[src]), len(meta['bones']), 3)
glass3, chrome3, ao3, uv3 = carried(at3, glass), carried(at3, chrome), carried(at3, ao), carried(at3, uv)
print('dome thinned: %d -> %d tris (the whole robot %d -> %d), held vertices moved %d' % (nd, nd - (len(T2) - len(T3)), len(T2), len(T3), moved))

# ---------- write it back ----------
f3 = lambda v: [round(float(x), 3) for x in v]
lo, hi = P3.min(0), P3.max(0); qc, qh = np.array(f3((lo + hi) / 2)), np.array(f3((hi - lo) / 2 * 1.001))   # as meta stores them
u8 = lambda x: np.clip(np.round(np.asarray(x) * 255), 0, 255).astype(np.uint8)
blob = (np.round((P3 - qc) / qh * 32767).astype('<i2').tobytes() + T3.astype('<u2').tobytes()
        + np.round(N3 * 127).astype(np.int8).tobytes() + np.c_[u8(glass3), u8(chrome3)].tobytes() + u8(ao3).tobytes()
        + B5_3.tobytes() + W5_3.tobytes() + np.clip(np.round(uv3 * 100), -127, 127).astype(np.int8).tobytes()
        + B_3.tobytes() + W_3.tobytes())
N2 = len(P3)
meta.update(verts=int(N2), tris=int(len(T3)), q={"c": f3(qc), "h": f3(qh)}, height=round(float(P3[:, 2].max()), 3), tidy=1)
mesh64 = base64.b64encode(zlib.compress(blob, 9)).decode()
line2 = line[:i_meta] + json.dumps(meta, separators=(',', ':')) + line[meta_end:]
line2 = re.sub(r"mesh: '[^']+'", lambda _: f"mesh: '{mesh64}'", line2, count=1)
html = html[:mline.start()] + line2 + html[mline.end():]
with open(PAGE + '.tmp', 'w', encoding='utf-8') as fh: fh.write(html)
os.replace(PAGE + '.tmp', PAGE)
print('LUMENBOT tidy: %d -> %d verts, %d -> %d tris, line %d -> %d KB' % (n0, N2, t0, len(T3), len(line) // 1024, len(line2) // 1024))

# ---------- previews: the head, front and from above, for checking by eye ----------
if PREVIEW:
    os.makedirs(PREVIEW, exist_ok=True)
    me.normals_split_custom_set_from_vertices([tuple(v) for v in NRM2])
    sc.render.engine = 'BLENDER_WORKBENCH'; sc.display.shading.light = 'STUDIO'; sc.display.shading.color_type = 'SINGLE'
    sc.render.resolution_x = sc.render.resolution_y = 800
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
    cam.data.type = 'ORTHO'; cam.data.ortho_scale = 25
    from mathutils import Vector
    for name, yaw, pitch in (("front", 0, 0), ("q35", 35, 0), ("top", 20, 35)):
        y_, p_ = math.radians(yaw), math.radians(pitch)
        dv = Vector((math.sin(y_) * math.cos(p_), -math.cos(y_) * math.cos(p_), math.sin(p_)))
        cam.location = Vector(hc) + dv * 100; cam.rotation_euler = (-dv).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(PREVIEW, f"tidy_{name}.png"); bpy.ops.render.render(write_still=True)
