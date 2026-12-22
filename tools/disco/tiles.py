# The Disco Ball's tile map, read off the owner's own model (source_assets/disco/disco.stl): which of its surface is bar and which is tile, and which tile. The ball repeats every quarter turn,
# so one quarter is kept: 128 across (0-90 degrees round), 256 down (its top to its foot), two bytes each: how much it is a bar (0-255), and the number of the tile it is on or nearest to.
#   ~/.lab-fighters/content-venv/bin/python -I tools/disco/tiles.py <disco.stl> <out dir> [look.png]      -> <out dir>/disco.json
import numpy as np, sys, json, base64
from scipy import ndimage as nd
MID, R = 25.48, 24.405                 # its middle's height and its radius in the model's own units (a sphere fitted to it)
d = open(sys.argv[1], 'rb').read(); n = int.from_bytes(d[80:84], 'little')
v = np.frombuffer(d, dtype=np.dtype([('n', '<3f4'), ('v', '<9f4'), ('a', '<u2')]), offset=84, count=n)['v'].reshape(-1, 3, 3)
v = v[v[:, :, 2].mean(1) > 2.2]        # (without its foot)
p = np.concatenate([v.mean(1), v[:, 0], v[:, 1], v[:, 2], (v[:, 0] + v[:, 1]) / 2, (v[:, 1] + v[:, 2]) / 2, (v[:, 2] + v[:, 0]) / 2]) - [0, 0, MID]
r = np.linalg.norm(p, axis=1); W, H = 256, 512
u = np.mod(np.arctan2(p[:, 1], p[:, 0]) / (np.pi / 2), 1); t = np.arccos(np.clip(p[:, 2] / r, -1, 1)) / np.pi
ix = np.minimum((u * W).astype(int), W - 1), np.minimum((t * H).astype(int), H - 1)
S, K = np.zeros((H, W)), np.zeros((H, W)); np.add.at(S, ix[::-1], r); np.add.at(K, ix[::-1], 1)
S = np.tile(S, 3); K = np.tile(K, 3)
g = lambda a, s: nd.gaussian_filter(a, s, mode=('nearest', 'wrap'))
M = g(S, 0.8) / np.maximum(g(K, 0.8), 1e-6)
wide = nd.median_filter(M, size=(25, 25), mode='nearest')
hp = M - wide; bar = np.clip((np.abs(hp) - 0.035) / 0.05, 0, 1); bar = nd.grey_closing(bar, size=(5, 5)); bar[M == 0] = 0
lab, m = nd.label(bar < 0.4); size = nd.sum(np.ones_like(lab), lab, range(m + 1))
keep = np.isin(lab, [i for i in range(1, m + 1) if size[i] > 220]); idx = nd.distance_transform_edt(~keep, return_distances=False, return_indices=True); L = lab[tuple(idx)]
q = slice(W, 2 * W); L, bar = L[:, q], bar[:, q]
# the same tile on both edges of the quarter is one tile
par = {}
def f(a):
    while par.get(a, a) != a: a = par[a]
    return a
ids = {a: i for i, a in enumerate(sorted(set(L.ravel())))}
out = np.zeros((256, 128, 2), np.uint8); out[:, :, 0] = (bar.reshape(256, 2, 128, 2).mean((1, 3)) * 255).round(); out[:, :, 1] = np.vectorize(ids.get)(L[::2, ::2]) % 256
print('tiles in a quarter', len(ids), 'bar share', round(float(bar.mean()), 3))
json.dump({'w': 128, 'h': 256, 'map': base64.b64encode(out.tobytes()).decode()}, open(sys.argv[2] + '/disco.json', 'w'))
if len(sys.argv) > 3:
    from PIL import Image
    c = np.random.default_rng(3).integers(40, 230, (256, 3)); im = c[out[:, :, 1]] * (1 - out[:, :, :1] / 255.) + 255 * (out[:, :, :1] / 255.); Image.fromarray(np.tile(im, (1, 2, 1)).astype('uint8')).resize((768, 768), 0).save(sys.argv[3])
