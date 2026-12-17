# What the Quantum Graffiti suit is made on (suit.py): sheets whose every pixel knows the spot of the robot it lies on, noise and dots in
# space, and layers of paint laid on them. Nothing here knows what is painted.
import numpy as np
from scipy.ndimage import distance_transform_edt, gaussian_filter, map_coordinates, spline_filter
f32 = np.float32
def ss(x, a, b): q = np.clip((x - a) / (b - a), 0, 1); return q * q * (3 - 2 * q)
def mix(a, b, t): return a + (b - a) * t
def unit(v): return v / np.maximum(np.linalg.norm(v, axis=-1, keepdims=True), 1e-9)
def rgb(h): return np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)], f32)

# ---------- chance, the same every time ----------
VOL = [spline_filter(np.random.default_rng(70 + i).random((48, 48, 48)), mode='grid-wrap').astype(f32) for i in range(4)]
def noise(P, s, i=0): q = P.T * s + np.array([[3.7 * i], [11.3 * i], [5.1 * i]]); return map_coordinates(VOL[i % 4], q, order=3, mode='grid-wrap', prefilter=False).astype(f32) * 1.9 - .95      # about -1..1, features 1 / s across
def fbm(P, s, n=4, i=0): return sum(noise(P, s * 2.03 ** k, i + k) * .55 ** k for k in range(n)) / sum(.55 ** k for k in range(n))
def hashed(c, i): q = (c[..., 0] * 73856093) ^ (c[..., 1] * 19349663) ^ (c[..., 2] * 83492791) ^ (i * 2654435761 % 4294967291); q = (q ^ (q >> 13)) * 1274126177 & 0x7fffffff; return ((q ^ (q >> 16)) & 0xffff).astype(f32) / 65535
NEAR = np.array([[x, y, z] for x in (-1, 0, 1) for y in (-1, 0, 1) for z in (-1, 0, 1)])
def cells(P, size, i=0):                                # cracked mud: how far to the nearest cell's middle, how far from a crack, a number for each cell
    q = P / size; c = np.floor(q).astype(np.int64); f1 = np.full(len(P), 9, f32); f2 = f1.copy(); who = np.zeros(len(P), f32)
    for o in NEAR:
        k = c + o; d = np.linalg.norm(k + np.stack([hashed(k, i + j) for j in (1, 2, 3)], -1) - q, axis=-1).astype(f32); n = d < f1; f2 = np.where(n, f1, np.minimum(f2, d)); who = np.where(n, hashed(k, i + 9), who); f1 = np.where(n, d, f1)
    return f1 * size, (f2 - f1) * size, who
def dots(P, size, dens, r=(.10, .42), i=0):              # specks of spray, no two alike: dens (0..1) how many there are where; r: how big, of a cell
    out = np.zeros(len(P), f32); w = np.where(dens > .004)[0]
    if not len(w): return out
    q = P[w] / size; c = np.floor(q).astype(np.int64); a = np.zeros(len(w), f32); dn = dens[w]
    for o in NEAR:
        k = c + o; R = r[0] + (r[1] - r[0]) * hashed(k, i + 4) ** 2.5; d = np.linalg.norm(k + np.stack([hashed(k, i + j) for j in (1, 2, 3)], -1) - q, axis=-1); a = np.maximum(a, (hashed(k, i + 5) < dn) * ss(d, R, R * .72))
    out[w] = a; return out

# ---------- a sheet ----------
class Sheet:
    # uv: each point's place (0..1), P, G, T: where it is, the way it faces, its tangent; more: anything else each point carries
    def __init__(s, n, uv, P, G, T, idx, more, pad=5):
        at = np.full((n, n), -1, np.int32); V = np.concatenate([P, G, T, more], 1).astype(f32); k = V.shape[1]; A = np.zeros((n, n, k), f32); D = np.zeros((n, n, 6), f32); xy = uv * n
        for t, (a, b, c) in enumerate(idx):
            p0, p1, p2 = xy[a], xy[b], xy[c]; e1, e2 = p1 - p0, p2 - p0; det = e1[0] * e2[1] - e1[1] * e2[0]
            if abs(det) < 1e-9: continue
            x0, y0 = np.floor(np.minimum(np.minimum(p0, p1), p2) - .5).astype(int); x1, y1 = np.ceil(np.maximum(np.maximum(p0, p1), p2) + .5).astype(int); x0, y0 = max(x0, 0), max(y0, 0); x1, y1 = min(x1, n), min(y1, n)
            X, Y = np.meshgrid(np.arange(x0, x1) + .5 - p0[0], np.arange(y0, y1) + .5 - p0[1]); u = (X * e2[1] - Y * e2[0]) / det; v = (e1[0] * Y - e1[1] * X) / det; m = (u >= -1e-3) & (v >= -1e-3) & (u + v <= 1.001)
            if not m.any(): continue
            A[y0:y1, x0:x1][m] = V[a] + u[m][:, None] * (V[b] - V[a]) + v[m][:, None] * (V[c] - V[a]); at[y0:y1, x0:x1][m] = t
            d1, d2 = P[b] - P[a], P[c] - P[a]; D[y0:y1, x0:x1][m] = np.concatenate([(d1 * e2[1] - d2 * e1[1]) / det, (d2 * e1[0] - d1 * e2[0]) / det])      # how far a step of one pixel goes on the robot
        has = at >= 0; far, (iy, ix) = distance_transform_edt(~has, return_indices=True); s.has = has; s.n = n
        s.y, s.x = np.where(far <= pad); qy, qx = iy[s.y, s.x], ix[s.y, s.x]; a = A[qy, qx]; d = D[qy, qx]; s.du, s.dv = d[:, :3], d[:, 3:]
        s.P = a[:, :3] + s.du * (s.x - qx)[:, None] + s.dv * (s.y - qy)[:, None]; s.G, s.T, s.more = unit(a[:, 3:6]), unit(a[:, 6:9]), a[:, 9:]; s.far, s.iy, s.ix = far, iy, ix; s.real = far[s.y, s.x] == 0
        m = len(s.P); s.col = np.zeros((m, 3), f32); s.h = np.zeros(m, f32); s.rough = np.full(m, .8, f32); s.mat = np.ones(m, f32); s.paint = np.zeros(m, f32); s.ao = np.ones(m, f32)
    def image(s, v):                                    # its pixels as a picture, the empty ones filled with whatever is nearest
        v = np.asarray(v, f32); o = np.zeros((s.n, s.n) + v.shape[1:], f32); o[s.y, s.x] = v; w = np.zeros((s.n, s.n), bool); w[s.y, s.x] = True; _, (iy, ix) = distance_transform_edt(~w, return_indices=True); return o[iy, ix]
    def slope(s, h):                                    # how the height h leans, on the robot itself
        H = s.image(h); gx = np.zeros_like(H); gy = np.zeros_like(H); gx[:, 1:-1] = (H[:, 2:] - H[:, :-2]) / 2; gy[1:-1] = (H[2:] - H[:-2]) / 2; a, b = gx[s.y, s.x], gy[s.y, s.x]
        E, F, K = (s.du ** 2).sum(1), (s.du * s.dv).sum(1), (s.dv ** 2).sum(1); q = np.maximum(E * K - F * F, 1e-12); return (s.du * ((a * K - b * F) / q)[:, None] + s.dv * ((b * E - a * F) / q)[:, None])
    # a layer of paint: a (0..1) where it is, its colour, how thick it lies (robot units), how rough it dries. thin: a mist that leaves the cloth to be seen
    def lay(s, a, col, h=0., rough=None, thin=False):
        a = np.asarray(a, f32); k = a[:, None]; s.col = s.col * (1 - k) + np.asarray(col, f32) * k
        if rough is not None: s.rough = mix(s.rough, np.asarray(rough, f32), a)
        if not thin: s.mat = np.where(s.mat < .3, mix(s.mat, .5, ss(a, .3, .7)), mix(s.mat, .5, a)); s.paint = np.maximum(s.paint, a)
        s.h = s.h + np.asarray(h, f32) * (a if np.ndim(h) == 0 else 1)
    def chart(s, C, n, up, reach):                      # laying a flat picture on it at C, facing n: which pixels are near, and where each is on the picture, in robot units (true to size on a ball)
        r = unit(np.cross(up, n)); u = np.cross(n, r); w = np.where(np.linalg.norm(s.P - C, axis=1) < reach)[0]; d = s.P[w] - C; x, y, z = d @ r, d @ u, d @ n
        t = np.maximum(np.hypot(x, y), 1e-6); p = np.arctan2(np.abs(z), t); k = np.linalg.norm(d, axis=1) * np.where(p > 1e-4, p / np.sin(np.maximum(p, 1e-4)), 1) / t; return w, x * k, y * k
    def decal(s, D, C, n, up, size, only=None, turn=0., face=-.15):      # D: an Art; size: half its side
        t = np.radians(turn); r = unit(np.cross(up, n)); u = np.cross(n, r); up = u * np.cos(t) + r * np.sin(t); w, x, y = s.chart(C, n, up, size * 1.6); ok = (np.abs(x) < size) & (np.abs(y) < size) & (s.G[w] @ n > face); w, x, y = w[ok], x[ok], y[ok]
        if not len(w): return
        Q = Sub(s, w)
        q = [(size - y) / size * D.n / 2 - .5, (x + size) / size * D.n / 2 - .5]; get = lambda v: map_coordinates(v, q, order=1, mode='nearest'); on = np.ones(len(w), f32) if only is None else only[w]
        for a, col, h, rough, thin in D.L:
            k = get(a) * on; Q.lay(k, col if np.ndim(col) == 1 else np.stack([get(col[..., i]) for i in range(3)], -1), (get(h) if np.ndim(h) else h) * k, rough, thin)
        Q.back()

class Sub:                                               # some of a sheet's pixels (w), to paint on alone and put back
    def __init__(s, S, w): s.S, s.w = S, w; s.P, s.G, s.col, s.h, s.rough, s.mat, s.paint = (getattr(S, k)[w] for k in ('P', 'G', *Sub.OWN))
    OWN = ('col', 'h', 'rough', 'mat', 'paint'); lay = Sheet.lay; chart = Sheet.chart; decal = Sheet.decal
    def back(s):
        for k in Sub.OWN: getattr(s.S, k)[s.w] = getattr(s, k)

# ---------- pictures, for decals ----------
R2 = np.random.default_rng(5)
def grain(n, px, i=0): g = gaussian_filter(np.random.default_rng(900 + i).random((n, n)), px, mode='wrap'); g -= g.mean(); return (g / g.std() / 2.6).astype(f32)      # about -1..1, blotches px across
def inside(m): return (distance_transform_edt(m) - distance_transform_edt(~m)).astype(f32)                                   # px in from the edge (out: < 0)
def specks(n, dens, k, r=(1, 7), i=0):                  # k drops flung about, kept where dens (a picture, 0..1) lets them
    g = np.random.default_rng(300 + i); out = np.zeros((n, n), f32)
    for x, y, q, c in zip(g.random(k) * n, g.random(k) * n, r[0] + (r[1] - r[0]) * g.random(k) ** 3.2, g.random(k)):
        if c > dens[int(y), int(x)]: continue
        m = int(q + 2); x0, y0 = int(x) - m, int(y) - m; X, Y = np.meshgrid(np.arange(2 * m + 1) + x0 - x, np.arange(2 * m + 1) + y0 - y); b = ss(np.hypot(X, Y), q + .7, q - .7); a0, b0, a1, b1 = max(y0, 0), max(x0, 0), min(y0 + 2 * m + 1, n), min(x0 + 2 * m + 1, n); out[a0:a1, b0:b1] = np.maximum(out[a0:a1, b0:b1], b[a0 - y0:a1 - y0, b0 - x0:b1 - x0])
    return out
class Art:
    def __init__(s, n=1024): s.n = n; s.L = []
    def put(s, a, col, h=0., rough=.8, thin=False): s.L.append((np.clip(a, 0, 1).astype(f32), np.asarray(col, f32), h if np.ndim(h) == 0 else np.asarray(h, f32), rough, thin)); return s
