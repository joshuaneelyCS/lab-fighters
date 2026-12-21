# The flask of Experiment Gone Right (js/cine-props.js draws it): read off the owner's Meshy "Green Chemistry Flask" (an STL: its shape, no colours). Blender, no window:
#   /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python tools/cine/flask.py -- <flask.stl> <out dir>
# then props_pack.py puts it where the game looks. It is round, so all that is kept is its outline (radius by height, taken on the side with nothing on it: flask.json) and
# its raised scale, 50 to 250 mL, as a picture of what stands out round the front (marks.png). The bubbles Meshy raised on the glass beside the scale are left
# out (the owner, 2026-12-21).
import bpy, json, os, struct, sys
import numpy as np
SRC, OUT = sys.argv[sys.argv.index('--') + 1:][:2]; os.makedirs(OUT, exist_ok=True)
b = open(SRC, 'rb').read(); n = struct.unpack('<I', b[80:84])[0]
T = np.frombuffer(b, np.dtype([('n', '<3f4'), ('v', '<9f4'), ('a', '<u2')]), n, 84)['v'].reshape(-1, 3, 3).astype(float)
lo, hi = T.reshape(-1, 3).min(0), T.reshape(-1, 3).max(0); T = (T - (lo + hi) / 2) * 2 / (hi - lo).max()          # -1 to 1 up its axis
g = [(1, 0, 0), (0, 1, 0), (0, 0, 1), (1/3, 1/3, 1/3), (.5, .5, 0), (0, .5, .5), (.5, 0, .5), (.6, .2, .2), (.2, .6, .2), (.2, .2, .6)]      # (points all over its surface, not only its corners)
P = np.concatenate([T[:, 0] * i + T[:, 1] * j + T[:, 2] * k for i, j, k in g]); r = np.hypot(P[:, 0], P[:, 1]); a = np.arctan2(P[:, 1], P[:, 0]); z = P[:, 2]
back = (a > 0.3) & (a < 2.6); Z = np.concatenate([np.linspace(-0.995, -0.8, 16), np.linspace(-0.76, 0.56, 12), np.linspace(0.60, 0.995, 26)]); prof = []      # (the marks are round the front, toward -y)
for q in Z: m = back & (abs(z - q) < 0.01); prof.append([round(float(np.percentile(r[m], 98)), 4), round(float(q), 4)])
pr = np.array(prof); A0, A1, Z0, Z1, W, H = -2.9, 0.35, -0.80, 0.36, 900, 620
m = (z > Z0) & (z < Z1) & (a > A0) & (a < A1); out = r[m] - np.interp(z[m], pr[:, 1], pr[:, 0])
G = np.full((H, W), -1.0); x = ((a[m] - A0) / (A1 - A0) * W).astype(int).clip(0, W - 1); y = ((Z1 - z[m]) / (Z1 - Z0) * H).astype(int).clip(0, H - 1); np.maximum.at(G, (y, x), out)
for _ in range(6):                                              # (a pixel no point fell in: as its neighbours)
    e = G < -0.5; N = np.max([np.roll(G, s, ax) for s in (-1, 1) for ax in (0, 1)], 0); G[e] = N[e]
M = G > 0.006; D = M.copy()
for s in (-1, 1):
    for ax in (0, 1): D |= np.roll(M, s, ax)
seen = np.zeros_like(D); parts = []
for y0, x0 in zip(*np.nonzero(D)):
    if seen[y0, x0]: continue
    st, c = [(y0, x0)], []; seen[y0, x0] = True
    while st:
        i, j = st.pop(); c.append((i, j))
        for u, v in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if 0 <= u < H and 0 <= v < W and D[u, v] and not seen[u, v]: seen[u, v] = True; st.append((u, v))
    parts.append(np.array(c))
tall = max(parts, key=lambda c: np.ptp(c[:, 0])); X = tall[:, 1].min(); keep = np.zeros_like(M)      # the scale's long upright: everything from it on is the scale, what is before it the bubbles
for c in parts:
    ok = c[:, 1].min() >= X and len(c) > 40; print('PART', len(c), 'x', c[:, 1].min(), c[:, 1].max(), 'y', c[:, 0].min(), c[:, 0].max(), 'kept' if ok else 'left out')
    if ok: keep[c[:, 0], c[:, 1]] = True
keep &= M; ys, xs = np.nonzero(keep); x0, x1, y0, y1 = xs.min() - 5, xs.max() + 6, ys.min() - 5, ys.max() + 6; K = keep[y0:y1, x0:x1].astype(np.float32)[::-1]
im = bpy.data.images.new('marks', K.shape[1], K.shape[0]); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(np.stack([K, K, K, np.ones_like(K)], 2).ravel()); im.filepath_raw = os.path.join(OUT, 'marks.png'); im.file_format = 'PNG'; im.save()
json.dump({'prof': prof, 'at': [round(float(v), 4) for v in (A0 + x0 / W * (A1 - A0), A0 + x1 / W * (A1 - A0), Z1 - y1 / H * (Z1 - Z0), Z1 - y0 / H * (Z1 - Z0))]}, open(os.path.join(OUT, 'flask.json'), 'w')); print('FLASK outline', len(prof), 'marks', K.shape, prof[::6])
