# Paints the hazmat robot's skin: the plain white suit it has always worn, its silver goggle frame and blue glass, as real
# materials. ONLY the materials: the owner wants the suit's design left alone (no straps, stripes, panels, badges or marks), so
# what is here is how white paint, coated cloth, steel and glass catch the light, and the shadow in lines the model already has.
# Writes js/bot-skin.js, which js/avatar.js dresses the robot in everywhere it is drawn (Home, the versus and results screens,
# the winners' films, the 3D arena, the DJ and the crowd).
#
#   node tools/rig/dump.mjs <dir>                                                        the mesh as plain arrays
#   Blender -b --factory-startup --python tools/blender/robot_unwrap.py -- <dir>         laid out flat, its soft shadows baked
#   <venv>/bin/python tools/robot_skin.py <dir> [--size 1024] [--ss 4] [--env]      (needs numpy, scipy and pillow)
#   node tools/rig/lab.mjs                                                               (the animation lab's own copy)
#
# Nothing here is drawn by hand: every pixel knows where it is on the robot (rest pose: 50 tall, Z up, facing -Y) and works out
# its paint from that, so there are no seams and any size can be made.
# Three sheets come out of it (webp, the same layout, --size pixels a side: all of it is smooth, so 1024 looks the same as 2048
# with the robot's face across a phone, in a quarter of the memory):
#   col   the colour it is painted. Where the suit takes a player's colour (LF_CONFIG.skins) it is the white that colour goes over
#   nrm   which way the surface leans (red, green: along the sheet's own axes), and what it is (blue: 1 the suit's own paint,
#         half the goggles' glass, 0 bare metal)
#   orm   how much light gets in (red), how rough it is (green), and the goggles' glass (blue)
# and a fourth, env: the lab all round it as each roughness sees it (octahedral, the square root of the light / ENV_MAX; see env()).
# The mesh itself stays in index.html (LUMENBOT). The sheets cut it along its charts, so this file also carries a list of vertices:
# src (which of LUMENBOT's each one is), where it is on the sheets, and its tangent. Weights painted again (tools/rig/skin.mjs)
# need nothing here; a new model needs all of it again.
import sys, os, json, zlib, base64, io
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter, distance_transform_edt, spline_filter
from scipy.spatial import cKDTree
from PIL import Image
np.seterr(all="ignore")
argv = sys.argv[1:]; D = argv[0]
opt = lambda k, d: type(d)(argv[argv.index(k) + 1]) if k in argv else d
SIZE, SS = opt("--size", 1024), opt("--ss", 4); OUT = opt("--out", os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "js", "bot-skin.js"))
PREVIEW = opt("--preview", ""); R_ = SIZE * SS
f4 = np.float32

# ---------------------------------------------------------------- the mesh, cut along its charts
rd = lambda n, t, k: np.fromfile(os.path.join(D, n), t).reshape(-1, k)
P, N, T = rd("P.f32", "f4", 3), rd("N.f32", "f4", 3), rd("T.u16", "u2", 3).astype(int)
B, W, MAT = rd("bone.u8", "u1", 4), rd("w.f32", "f4", 4), rd("mat.u8", "u1", 2) / 255
UV, CH = rd("uv.f32", "f4", 3 * 2).reshape(-1, 3, 2).copy(), np.fromfile(os.path.join(D, "chart.u8"), "u1"); UV[..., 1] = 1 - UV[..., 1]   # (v down the sheet, as it is sent to the GPU)
names = json.load(open(os.path.join(D, "names.json")))["names"]; at = json.load(open(os.path.join(D, "at.json"))); AT, HC, HR = at["AT"], np.array(at["HEAD"]["c"]), at["HEAD"]["r"]
F = np.zeros((len(P), len(names)), f4)
for k in range(4): np.add.at(F, (np.arange(len(P)), B[:, k]), W[:, k])
g = lambda *a: F[:, [names.index(x) for x in a]].sum(1)
key = T.ravel().astype(np.int64) * 256 + np.repeat(CH, 3); uk, first, inv = np.unique(key, return_index=True, return_inverse=True)
SRC = (uk // 256).astype(int); IDX = inv.reshape(-1, 3); VUV = UV.reshape(-1, 2)[first]
# tangents: along the sheet's own u, a corner each, shared round each new vertex
e1, e2 = P[T[:, 1]] - P[T[:, 0]], P[T[:, 2]] - P[T[:, 0]]; d1, d2 = UV[:, 1] - UV[:, 0], UV[:, 2] - UV[:, 0]; det = d1[:, 0] * d2[:, 1] - d2[:, 0] * d1[:, 1]; det = np.where(np.abs(det) < 1e-12, 1e-12, det)
PU = ((e1 * d2[:, 1:2] - e2 * d1[:, 1:2]) / det[:, None]).astype(f4); PV = ((e2 * d1[:, :1] - e1 * d2[:, :1]) / det[:, None]).astype(f4)   # how the robot moves as you go along the sheet
VT = np.zeros((len(SRC), 3)); area = np.abs(det)[:, None]
for j in range(3): np.add.at(VT, IDX[:, j], PU / np.linalg.norm(PU, axis=1)[:, None] * area)
VN = N[SRC]; VN = VN / np.linalg.norm(VN, axis=1)[:, None]; VT -= VN * (VT * VN).sum(1)[:, None]; VT /= np.maximum(np.linalg.norm(VT, axis=1), 1e-9)[:, None]
SGN = float(np.sign((np.cross(N[T[:, 0]], PU) * PV).sum(1).mean()))           # (one hand all over the sheet: no chart is mirrored)
VN, VT = np.round(VN * 127) / 127, np.round(VT * 127) / 127                     # as they are stored

# ---------------------------------------------------------------- every pixel: where it is on the robot
def raster():
    tri, b1, b2 = np.full((R_, R_), -1, np.int32), np.zeros((R_, R_), f4), np.zeros((R_, R_), f4)
    Q = UV * R_ - 0.5; lo = np.floor(Q.min(1)).astype(int); hi = np.ceil(Q.max(1)).astype(int)
    for i in range(len(T)):
        x0, y0 = max(lo[i, 0], 0), max(lo[i, 1], 0); x1, y1 = min(hi[i, 0], R_ - 1), min(hi[i, 1], R_ - 1)
        X, Y = np.meshgrid(np.arange(x0, x1 + 1), np.arange(y0, y1 + 1)); a, b, c = Q[i]; dn = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
        if abs(dn) < 1e-9: continue
        u = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / dn; v = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / dn
        m = (u >= -1e-4) & (v >= -1e-4) & (u + v <= 1 + 1e-4); yy, xx = Y[m], X[m]; tri[yy, xx] = i; b1[yy, xx] = u[m]; b2[yy, xx] = v[m]
    return tri, b1, b2
cache = os.path.join(D, f"raster{R_}.npz")
if os.path.exists(cache) and os.path.getmtime(cache) > os.path.getmtime(os.path.join(D, "uv.f32")): z = np.load(cache); TRI, B1, B2 = z["t"], z["a"], z["b"]
else: TRI, B1, B2 = raster(); np.savez(cache, t=TRI, a=B1, b=B2)
ON = TRI >= 0; YX = np.nonzero(ON); t_ = TRI[ON]; BC = np.stack([1 - B1[ON] - B2[ON], B1[ON], B2[ON]], 1).astype(f4)
mix = lambda A, ix=T: (A[ix[t_]] * (BC if A.ndim == 1 else BC[:, :, None])).sum(1).astype(f4)
p = mix(P); n = mix(VN, IDX); n /= np.linalg.norm(n, axis=1)[:, None]; tn = mix(VT, IDX); tn /= np.linalg.norm(tn, axis=1)[:, None]; bn = np.cross(n, tn) * SGN
M = len(p); print(f"{R_} px, {M / R_ / R_ * 100:.0f}% of it robot, {len(SRC)} vertices ({len(P)} before its charts were cut)")
def sheet(v, fill=0.0): o = np.full((R_, R_) + v.shape[1:], fill, f4); o[ON] = v; return o
def blur(v, s): return (gaussian_filter(sheet(v), s * R_ / 2048) / np.maximum(gaussian_filter(ON.astype(f4), s * R_ / 2048), 1e-4))[ON]
ao = np.load(os.path.join(D, "ao.npy")).astype(f4); k_ = R_ // ao.shape[0] if R_ >= ao.shape[0] else 1
ao = map_coordinates(ao, [(YX[0] + .5) * ao.shape[0] / R_ - .5, (YX[1] + .5) * ao.shape[0] / R_ - .5], order=1, mode="nearest")

# ---------------------------------------------------------------- brushes
dot = lambda a, b: (a * np.asarray(b, f4)).sum(-1)
nz = lambda v: np.asarray(v, float) / np.linalg.norm(v)
def ss(x, a, b): q = np.clip((x - a) / (b - a), 0, 1); return q * q * (3 - 2 * q)   # 0 at a, 1 at b (either way round)
VOL = [spline_filter(np.random.default_rng(i).random((48, 48, 48)).astype(f4), mode="grid-wrap") for i in range(3)]
def noise(q, s, i=0): return map_coordinates(VOL[i % 3], (q * s + 7.3 * i).T, order=3, mode="grid-wrap", prefilter=False).clip(0, 1).astype(f4)   # smooth, 0-1, s: how fine (cells a unit)
def fbm(q, s, o=4, i=0, k=.5):
    v, a, t = 0, 1, 0
    for j in range(o): v = v + noise(q, s * 2 ** j, i + j) * a; t += a; a *= k
    return v / t
class Paint:                          # the robot so far, a number a pixel: colour, roughness, what it is, height, glass
    col = np.zeros((M, 3), f4); rough = np.zeros(M, f4); kind = np.ones(M, f4); h = np.zeros(M, f4); glass = np.zeros(M, f4)
    def on(s, m, col=None, rough=None, kind=None):
        m = np.clip(m, 0, 1)
        if col is not None: s.col += (np.asarray(col, f4) - s.col) * m[:, None]
        if rough is not None: s.rough += (rough - s.rough) * m
        if kind is not None: s.kind += (kind - s.kind) * m
K = Paint()
WHITE, STEEL = (.890, .897, .910), (.70, .725, .76)                               # as you see them (sRGB)
mid = fbm(p, .55, 4, 1)

# ---------------------------------------------------------------- whose pixel it is
H = ss(mix(g("head")), .35, .65)                                                # the helmet
r_h = np.linalg.norm(p - HC, axis=1); H = np.where((r_h < HR + 2.2) & (p[:, 2] > 28.4) & (mix(g("head")) > .3), np.maximum(H, ss(r_h, HR * .9, HR * .955)), H)
LIMB = {}
def curve(pts, phi):                  # a line round a limb: how far along it is at each way round (points every so many degrees, smoothed)
    x = np.array([q[0] - 180 for q in pts], float); y = np.array([q[1] for q in pts], float); a = np.arange(-180, 180); v = np.interp(a, x, y, period=360)
    return np.interp(phi, a, gaussian_filter(v, 13, mode="wrap"), period=360).astype(f4)
RING = {  # where the model's own bands are, read off it unrolled: [way round, how far along]
    "armL": dict(top=[(0, 2.6), (50, 2.85), (100, 3.05), (150, 3.25), (200, 3.45), (250, 3.5), (300, 3.0), (340, 2.65)], bot=[(0, 3.5), (80, 3.9), (150, 4.0), (200, 4.2), (270, 4.2), (320, 3.6)], ring=[(0, 8.3), (50, 7.3), (100, 6.72), (150, 6.95), (200, 7.5), (250, 8.05), (300, 8.55), (345, 8.5)]),
    "armR": dict(top=[(0, 3.8), (60, 3.5), (130, 3.3), (180, 3.35), (230, 3.75), (280, 4.0), (330, 3.9)], bot=[(0, 4.65), (60, 4.35), (130, 4.2), (180, 4.25), (230, 4.5), (280, 4.75), (330, 4.75)], ring=[(0, 7.6), (60, 6.98), (100, 7.1), (150, 8.2), (200, 8.95), (235, 9.1), (300, 8.3), (340, 7.75)]),
    "legL": dict(top=[(0, 5.2), (60, 5.2), (110, 5.35), (170, 5.7), (250, 5.8), (320, 5.5)], bot=[(0, 7.0), (80, 7.1), (180, 6.95), (250, 7.1), (320, 7.05)], ring=[(0, 11.9), (40, 11.1), (80, 10.9), (120, 11.3), (160, 11.7), (210, 11.5), (250, 12.0), (300, 13.0), (340, 12.8)]),
    "legR": dict(top=[(0, 5.95), (50, 5.4), (110, 5.05), (150, 5.45), (200, 6.1), (260, 6.25), (320, 6.15)], bot=[(0, 7.3), (80, 7.1), (130, 7.2), (200, 7.7), (270, 7.8), (320, 7.6)], ring=[(0, 11.9), (50, 11.3), (100, 11.0), (140, 11.5), (180, 12.7), (215, 13.5), (260, 13.0), (310, 12.2)])}
for s in "LR":
    J = AT[s]
    for nm, o, e, w_ in (("arm" + s, J["shoulder"], J["wrist"], g(*[b + s for b in ("shoulder", "upper", "fore", "cuff", "hand", "fing", "ftip", "index", "itip", "thumb")])),
                         ("leg" + s, J["hip"], J["ankle"], g(*[b + s for b in ("hip", "thigh", "shin", "foot", "toe")]))):
        o, e = np.array(o), np.array(e); d = nz(e - o); x = nz(np.cross([0, 1, 0], d)); y = np.cross(d, x); q = p - o.astype(f4)
        t = dot(q, d); X, Y = dot(q, x), dot(q, y); phi = np.degrees(np.arctan2(Y, X)); L = dict(t=t, phi=phi, r=np.hypot(X, Y), w=mix(w_), o=o, d=d, x=x, y=y)
        # the band's crest, found on the model itself near the line read off it: the cuffs sit on their rings
        c0 = curve(RING[nm]["ring"], phi); m = (L["w"] > .5) & (np.abs(t - c0) < .75)
        best = np.full(360, np.nan)
        for a in range(0, 360, 4):
            j = m & (np.abs((phi - (a - 180) + 180) % 360 - 180) < 4)
            if j.sum() > 60: tb, rb = (t - c0)[j], L["r"][j]; bins = np.digitize(tb, np.arange(-.7, .71, .1)); v = np.array([rb[bins == i].mean() if (bins == i).sum() > 3 else np.nan for i in range(1, 15)]); v = v - np.polyval(np.polyfit(np.arange(14)[~np.isnan(v)], v[~np.isnan(v)], 1), np.arange(14)); best[a] = -.65 + .1 * np.nanargmax(v)
        a = np.arange(360); ok = ~np.isnan(best); off = gaussian_filter(np.interp(a, a[ok], np.clip(best[ok], -.4, .4), period=360), 16, mode="wrap") if ok.sum() > 8 else np.zeros(360)
        L["ring"] = t - c0 - np.interp(phi, a - 180, off, period=360).astype(f4); L["top"] = t - curve(RING[nm]["top"], phi); L["bot"] = t - curve(RING[nm]["bot"], phi); LIMB[nm] = L
arm = {s: LIMB["arm" + s]["w"] * (1 - H) for s in "LR"}; leg = {s: LIMB["leg" + s]["w"] * (1 - H) for s in "LR"}
trunk = np.clip(1 - H - arm["L"] - arm["R"] - leg["L"] - leg["R"], 0, 1)

# ---------------------------------------------------------------- the suit: white all over, a coated cloth that creases softly where it bends
body = 1 - H
K.on(np.ones(M, f4), WHITE, .36, 1.)
K.rough += (mid - .5) * .08                                                      # (no weave or grain: on a phone that is finer than a pixel, and turns a clean highlight to speckle)
def folds(q, along, round_, s=1.0, i=0):                                        # creases running round a limb, or across a bend: sharp-topped, broken up
    v = np.stack([along * .62 * s, round_ * .17 * s, np.full_like(along, 3.1 * i)], 1); wv = v + (fbm(q, .22 * s, 2, i)[:, None] - .5) * np.array([1.5, .5, 0], f4)
    a = fbm(wv, 1.0, 3, i); return (1 - np.abs(2 * a - 1)) ** 2.2
fold = np.zeros(M, f4)
for s in "LR":
    A, L = LIMB["arm" + s], LIMB["leg" + s]; i = 0 if s == "L" else 2
    fa = folds(p, A["t"], A["phi"] / 57.3 * 2.4, 1.15, i); fl = folds(p, L["t"], L["phi"] / 57.3 * 3.2, .95, i + 1)
    fold += arm[s] * fa * (.45 * ss(A["t"], -1, 1.2) * ss(A["top"], 0, -.5) + .75 * ss(A["bot"], .05, .5) * ss(A["ring"], -.4, -1.2))
    fold += leg[s] * fl * (.75 * ss(L["t"], 0, 2.5) * ss(L["top"], 0, -.5) + .70 * ss(L["bot"], .05, .6) * ss(L["ring"], -.4, -1.5))
cx = .55 + .5 * ss(p[:, 2], 28, 18); xt = p[:, 0] - cx; zt = p[:, 2]
fold += trunk * folds(p, zt * .9, xt * .9, .95, 4) * (.25 + .5 * ss(np.abs(zt - 16), 3.2, .6))
fold *= body; K.h += .085 * fold
boot = np.maximum(ss(mix(g("footL", "toeL")), .4, .7), ss(mix(g("footR", "toeR")), .4, .7)) * body; K.rough -= .07 * boot

# ---------------------------------------------------------------- the helmet: the same white, sprayed on a hard shell and polished
gi = MAT[T][:, :, 0].min(1) > .9; ri = MAT[T].sum(2).max(1) > .5; ed = np.sort(np.concatenate([T[:, [0, 1]], T[:, [1, 2]], T[:, [2, 0]]]), 1); ti = np.tile(np.arange(len(T)), 3); o = np.lexsort((ed[:, 1], ed[:, 0])); ed, ti = ed[o], ti[o]; sm = (ed[1:] == ed[:-1]).all(1)
def edge_of(inside):                  # the line round a patch of triangles, as points close together
    x = inside[ti[:-1][sm]] != inside[ti[1:][sm]]; E = ed[:-1][sm][x]; k = np.linspace(0, 1, 24, endpoint=False)[:, None, None]; return (P[E[:, 0]] * (1 - k) + P[E[:, 1]] * k).reshape(-1, 3)
dist = lambda E: cKDTree(E).query(p, distance_upper_bound=6, workers=-1)[0].clip(0, 6).astype(f4)
DG, DR = dist(edge_of(gi)), dist(edge_of(ri)); inG, inR = gi[t_], ri[t_]; DG = np.where(inG, DG, -DG); DR = np.where(inR, -DR, DR)            # inside the glass > 0; outside its frame > 0
K.h *= 1 - H; K.on(H, WHITE, .26, 1.)                                            # (as smooth as can be: any grain here would be the picture's compression, not paint)
# the goggles: their silver frame, polished, and the glass
gv = MAT[:, 0] > .9; vf = nz(P[gv].mean(0) - HC); vr = nz(np.cross([0, 0, 1], -vf)); vu = np.cross(-vf, vr); fr = P[T[ri].ravel()] - HC; ca_, cb_ = [(x.min() + x.max()) / 2 for x in (fr @ vr, fr @ vu)]
rim = H * ss(DR, .02, -.02); br = noise(np.stack([np.arctan2(dot(p - HC, vu) - cb_, dot(p - HC, vr) - ca_) * 1.2, DG * 5, DG * 0], 1).astype(f4), 2.6, 1)
K.h *= 1 - rim; K.on(rim, STEEL, .20, 0.); K.rough += rim * (br - .5) * .05
K.glass = (H * inG).astype(f4); K.h *= 1 - K.glass; K.on(K.glass, (.5, .5, .5), .04, .5)

# ---------------------------------------------------------------- the shadow in the lines the model has: it gathers a little grey, and shines less
deep = ss(1 - ao, .30, .85) * (1 - K.glass) * (1 - rim); K.col *= (1 - np.array([.26, .24, .21], f4) * deep[:, None]); K.rough += .10 * deep

# ---------------------------------------------------------------- heights to leaning surfaces, and out
hs = sheet(K.h)
def step(ax):                         # how it rises along the sheet, from whichever neighbours are on the robot
    f_, b_ = np.roll(hs, -1, ax), np.roll(hs, 1, ax); same_ = lambda k: (np.roll(ON, k, ax) & ON)
    mf, mb = same_(-1), same_(1); d_ = np.where(mf, f_ - hs, 0) + np.where(mb, hs - b_, 0); return (d_ / np.maximum(mf.astype(f4) + mb, 1) * R_)[ON]
hu, hv = step(1), step(0); Pu, Pv = PU[t_], PV[t_]; E_, F_, G_ = dot(Pu, Pu), dot(Pu, Pv), dot(Pv, Pv); dt = np.maximum(E_ * G_ - F_ * F_, 1e-9)
grad = Pu * ((hu * G_ - hv * F_) / dt)[:, None] + Pv * ((hv * E_ - hu * F_) / dt)[:, None]; gl_ = np.linalg.norm(grad, axis=1); grad *= (np.minimum(gl_, 1.6) / np.maximum(gl_, 1e-6))[:, None]
n2 = n - grad; n2 /= np.linalg.norm(n2, axis=1)[:, None]; nx, ny = dot(n2, tn), dot(n2, bn)
AOo = np.clip(ao * (1 - .94 * K.glass * ss(DG, .50, .02)) * (1 - .80 * H * (1 - K.glass) * ss(DG, -.20, -.02)), 0, 1)                          # (and the line where the glass meets its frame)
rgh = np.clip(K.rough, .03, .90)
def out(ch):                          # a sheet from its channels: the paint carried out past each chart's edge, then made small
    A = np.stack([sheet(np.clip(c_, 0, 1).astype(f4)) for c_ in ch], -1); ix = distance_transform_edt(~ON, return_distances=False, return_indices=True); A = A[ix[0], ix[1]]
    if SS > 1: A = A.reshape(SIZE, SS, SIZE, SS, 3).mean((1, 3))
    return Image.fromarray(np.uint8(np.round(A * 255)))
SHEETS = dict(col=out(list(K.col.T)), nrm=out([nx * .5 + .5, ny * .5 + .5, K.kind]), orm=out([AOo, rgh, K.glass]))

# ---------------------------------------------------------------- the lab round it, as light
ENV_MAX, ENV_BIG, ENV_SMALL = 14.0, 512, 128
LEVELS = [(.07, 0, 0, ENV_BIG), (.22, ENV_BIG, 0, ENV_SMALL), (.42, ENV_BIG, ENV_SMALL, ENV_SMALL), (.70, ENV_BIG, ENV_SMALL * 2, ENV_SMALL), (1.0, ENV_BIG, ENV_SMALL * 3, ENV_SMALL)]   # roughness, where on the sheet; the last is what a matt surface gathers
def room(d, spec=True):               # the light coming from direction d (the camera's own axes: x right, y up, z toward the camera): a photo studio set up in the lab
    x, y, z = d[..., 0], d[..., 1], d[..., 2]; C = np.zeros(d.shape, f4); add = lambda k, c: np.add(C, k[..., None] * np.array(c, f4), out=C)
    add(ss(y, -1, 1) ** 1.3, (.150, .165, .190)); add(ss(y, .2, -1), (.040, .052, .062)); add(ss(z, -.2, .9) * ss(np.abs(y), .9, .1), (.050, .056, .066))
    def panel(c, up, w, h, e, soft=.04, r=.12):                                  # a softbox facing the robot: w x h (half sizes, seen from it)
        c = nz(c); X = nz(np.cross(up, c)); Y = np.cross(c, X); k = np.maximum(d @ c.astype(f4), 1e-3); u, v = (d @ X.astype(f4)) / k, (d @ Y.astype(f4)) / k; qx, qy = np.abs(u) - w + r, np.abs(v) - h + r; sd = np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r; return ss(sd, soft, -soft) * (d @ c.astype(f4) > .05) * e
    U = [0, 1, 0]
    if spec: add(panel([-.62, .70, .50], U, .40, .30, 1.) * (1 - .55 * ss(np.abs((d @ nz(np.cross(U, nz([-.62, .70, .50]))).astype(f4))), .035, .02)), (13.0, 12.2, 11.0))      # the key: a window, high on the left
    add(panel([.10, .97, .10], [0, 0, 1], .85, .10, 1., .03, .08), (5.6, 6.4, 6.9)); add(panel([.62, .78, .20], [0, 0, 1], .07, .50, 1., .03, .06), (4.0, 5.2, 5.8))                   # ceiling tubes
    add(panel([1., .18, -.22], U, .15, .95, 1., .07), (1.3, 4.6, 6.2)); add(panel([.86, -.10, .40], U, .04, .60, 1., .03, .04), (1.5, 2.6, 3.1))                                        # cyan on its right: the glowing tanks
    add(panel([-1., -.10, -.40], U, .10, .85, 1., .06), (4.6, 2.7, 1.1))                              # amber on its left: the lamps
    add(panel([.0, -1., -.20], [0, 0, 1], .95, .75, 1., .5), (.26, .32, .36))                                # the lit floor
    add(panel([.0, .62, -.80], U, .9, .20, 1., .12), (2.0, 2.6, 3.0)); add(panel([.35, .10, .94], U, .55, .34, 1., .30), (.30, .33, .38))                                               # light from behind; a soft fill in front
    return C
def octa(sz):                         # the sheet's square to directions (an octahedron unfolded: z toward the camera in its middle)
    q = (np.arange(sz) + .5) / sz * 2 - 1; X, Y = np.meshgrid(q, q); Z = 1 - np.abs(X) - np.abs(Y); t = np.maximum(-Z, 0); X, Y = X + np.where(X >= 0, -t, t), Y + np.where(Y >= 0, -t, t); v = np.stack([X, Y, Z], -1); return (v / np.linalg.norm(v, axis=-1, keepdims=True)).astype(f4)
def env():
    A = np.zeros((ENV_BIG, ENV_BIG + ENV_SMALL, 3), f4); ga = np.pi * (3 - 5 ** .5)
    for rgh_, X0, Y0, sz in LEVELS:
        d = octa(sz); up = np.where(np.abs(d[..., 2:]) < .9, np.array([0, 0, 1], f4), np.array([1, 0, 0], f4)); tx = np.cross(up, d); tx /= np.linalg.norm(tx, axis=-1, keepdims=True); ty = np.cross(d, tx); acc, wt = 0, 0; ns = 48 if sz == ENV_BIG else 700
        for i in range(ns):
            u, f = (i + .5) / ns, i * ga
            if rgh_ >= 1: ct = np.sqrt(1 - u); st = np.sqrt(u); l = tx * (st * np.cos(f)) + ty * (st * np.sin(f)) + d * ct; w_ = 1.                                                           # all it gathers (cosine), without the key: the shader lights that itself, with its shadow
            else: al = rgh_ * rgh_; ct = np.sqrt((1 - u) / (1 + (al * al - 1) * u)); st = np.sqrt(1 - ct * ct); h = tx * (st * np.cos(f)) + ty * (st * np.sin(f)) + d * ct; l = h * (2 * ct) - d; w_ = max(2 * ct * ct - 1, 0)
            if w_ > 0: acc = acc + room(l.astype(f4), rgh_ < 1) * w_; wt += w_
        v = acc / wt
        if rgh_ >= 1: v = v * .55 + (v @ np.array([.21, .72, .07], f4))[..., None] * np.array([.94, 1., 1.035], f4) * .45                                                     # (white stays white: the lab's colours show in its shine, hardly in its shade)
        A[Y0:Y0 + sz, X0:X0 + sz] = v
    return Image.fromarray(np.uint8(np.round(np.sqrt(np.clip(A / ENV_MAX, 0, 1)) * 255)))
ec = os.path.join(D, "env.png")
if "--env" in argv or not os.path.exists(ec): env().save(ec)
SHEETS["env"] = Image.open(ec).convert("RGB")

# ---------------------------------------------------------------- js/bot-skin.js
def webp(im, q): b_ = io.BytesIO(); im.save(b_, "WEBP", **(dict(quality=q, use_sharp_yuv=True) if q else dict(lossless=True)), method=6); return b_.getvalue()
blob = SRC.astype("<u2").tobytes() + IDX.astype("<u2").tobytes() + np.round(np.clip(VUV, 0, 1) * 65535).astype("<u2").tobytes() + np.round(VT * 127).astype(np.int8).tobytes()
pack = {k: webp(v, q) for (k, v), q in zip(SHEETS.items(), (88, 90, 88, 0))}; mesh = zlib.compress(blob, 9); b64 = lambda b_: base64.b64encode(b_).decode()
meta = dict(verts=len(SRC), tris=len(T), base=len(P), size=SIZE, hand=SGN, envMax=ENV_MAX, env=dict(w=ENV_BIG + ENV_SMALL, h=ENV_BIG, levels=[[r, x, y, s] for r, x, y, s in LEVELS]))
js = "// The hazmat robot's painted skin (made by tools/robot_skin.py; not edited by hand): its sheets, the lab as light, and the mesh cut along them.\n" + "const BOTSKIN = {meta: " + json.dumps(meta, separators=(",", ":")) + ", mesh: '" + b64(mesh) + "', " + ", ".join(f"{k}: 'data:image/webp;base64,{b64(v)}'" for k, v in pack.items()) + "};\n"
open(OUT, "w").write(js); print("now run: node tools/rig/lod.mjs (the matches' lighter robot)"); print("wrote", OUT, len(js) // 1024, "KB:", {k: len(v) // 1024 for k, v in pack.items()}, "mesh", len(mesh) // 1024)
if PREVIEW:
    for k, v in SHEETS.items(): v.save(os.path.join(PREVIEW, f"sheet_{k}.png"))
