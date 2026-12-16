#!/usr/bin/env python3
"""The frame your rank sits in on Home, from the owner's picture (a neon frame with 1,948 in it, on a clear ground).

  python3 tools/rank_frame.py source_assets/home/rank-frame.webp        (needs Pillow, numpy and scipy)

Takes the number out (its place is filled in smoothly from the dark glass round it), crops to the frame and writes
media/home/rank.webp. The live number goes on top: js/ui/rank.js, whose numerals are traced from the same picture.
"""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

W = 560                                        # px across: 136 pt, four times over
a = np.array(Image.open(sys.argv[1]).convert('RGBA')).astype(float)
gold = (a[..., 0] > 40) & (a[..., 0] > 1.25 * a[..., 2]) & (a[..., 3] > 200)     # the number: the only thing redder than it is blue
lab, n = ndimage.label(gold)
for i, s in enumerate(ndimage.find_objects(lab), 1):
    if (lab[s] == i).sum() < 400: gold[lab == i] = False                             # (not specks of the neon)
hole = ndimage.binary_dilation(gold, iterations=9)
ys, xs = np.where(hole); box = (slice(ys.min() - 2, ys.max() + 3), slice(xs.min() - 2, xs.max() + 3)); print('number', xs.min(), ys.min(), xs.max(), ys.max())
h = hole[box]
for c in range(3):                             # Laplace's equation over the hole: as smooth as the glass round it
    v = a[box][..., c]; v[h] = v[~h].mean()
    for _ in range(9000):
        m = (np.roll(v, 1, 0) + np.roll(v, -1, 0) + np.roll(v, 1, 1) + np.roll(v, -1, 1)) / 4; v[h] = m[h]
    a[box][..., c] = v
ys, xs = np.where(a[..., 3] > 12); x0, x1, y0, y1 = xs.min() - 1, xs.max() + 2, ys.min() - 1, ys.max() + 2; print('frame', x0, y0, x1, y1, 'shape', round((x1 - x0) / (y1 - y0), 4))
p = a[y0:y1, x0:x1]; k = p[..., 3:] / 255                                            # (shrunk with its edges weighted, so none turn dark)
size = (W, round(W * (y1 - y0) / (x1 - x0)))
ch = [np.array(Image.fromarray(q.astype(np.float32)).resize(size, Image.LANCZOS)) for q in [*np.moveaxis(p[..., :3] * k, 2, 0), k[..., 0]]]
al = np.clip(ch[3], 0, 1); rgb = [np.clip(q / np.maximum(al, 1e-3), 0, 255) for q in ch[:3]]
out = os.path.join(os.path.dirname(__file__), '..', 'media', 'home'); os.makedirs(out, exist_ok=True)
Image.fromarray(np.dstack([*rgb, al * 255]).round().astype(np.uint8)).save(os.path.join(out, 'rank.webp'), quality=90, method=6)
print(size, os.path.getsize(os.path.join(out, 'rank.webp')), 'bytes')
