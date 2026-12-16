# The Customize panel's art, from tools/customize_panel/panel.py's renders to media/station/*.webp.
#   <venv>/bin/python tools/customize_panel/pack.py <renders dir> media/station      (needs numpy, scipy and pillow)
# The lamps get their glow, the tabs' pictures a dark outline all round. css/station.css cuts the console, the keys, the buttons and the
# frames in nine: their corners keep their size, what is between them stretches. Each is drawn at 3x the screen's points (frames and keys 4x).
import os, sys
import numpy as np
from PIL import Image, ImageEnhance
from scipy.ndimage import gaussian_filter, distance_transform_edt
SRC, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True); INK = np.array([4, 20, 27], np.float32) / 255
load = lambda p: np.asarray(Image.open(p).convert('RGBA'), np.float32) / 255
def save(n, a, size=None, q=90):
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA')
    if size: im = im.resize(size, Image.LANCZOS)
    p = os.path.join(OUT, n + '.webp'); im.save(p, quality=q, method=6, alpha_quality=95); print(n, im.size, f'{os.path.getsize(p) / 1024:.0f} KB')
def vivid(a, sat, con=1.0): g = a[..., :3] @ np.array([.3, .59, .11], np.float32); a = a.copy(); a[..., :3] = np.clip((g[..., None] + (a[..., :3] - g[..., None]) * sat - .5) * con + .5, 0, 1); return a
def outlined(a, px, pad):                                                              # cut to what is there, with ink px wide round it
    ys, xs = np.where(a[..., 3] > .04); a = a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; a = np.pad(a, ((pad, pad), (pad, pad), (0, 0))); d = distance_transform_edt(a[..., 3] < .5); ink = np.clip(px - d + .5, 0, 1); al = a[..., 3:]
    al2 = np.maximum(al, ink[..., None]); return np.dstack([np.where(al2 > 0, (a[..., :3] * al + INK * (al2 - al).clip(0)) / np.maximum(al2, 1e-4), INK), al2])
def square(a, n):
    h, w = a.shape[:2]; k = max(h, w); o = np.zeros((k, k, 4), np.float32); o[..., :3] = INK; o[(k - h) // 2:(k - h) // 2 + h, (k - w) // 2:(k - w) // 2 + w] = a; return o, (n, n)
def panel():
    a = vivid(load(os.path.join(SRC, 'panel.png')), 1.12, 1.04); h, w = a.shape[:2]; k = w / 390; lit = np.zeros((h, w, 3), np.float32)
    for x0, y0, x1, y1, c in ((34, 82.6, 356, 86, (.10, .62, .85)), (22, 216, 64, 224, (.9, .42, .04)), (326, 216, 368, 224, (.9, .42, .04))): lit[int(y0 * k):int(y1 * k), int(x0 * k):int(x1 * k)] = c
    g = sum(gaussian_filter(lit, (s * k, s * k, 0)) * f for s, f in ((2.2, .55), (7, .9))); a[..., :3] = 1 - (1 - a[..., :3]) * (1 - np.clip(g, 0, 1)); save('panel', a, (1170, 858))
panel()
for n in ('key', 'key-on', 'done', 'watch'): save(n, vivid(load(os.path.join(SRC, n + '.png')), 1.18))
for n in ('steel', 'blue', 'purple', 'gold'): save('tile-' + n, vivid(load(os.path.join(SRC, f'tile-{n}.png')), 1.1))
for n in ('colour', 'dance', 'music', 'card', 'victory', 'entrance'):
    src = os.path.join(SRC, f'icon-{n}.png') if n != 'entrance' else os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../media/present/vs.webp')
    a = vivid(load(src), 1.12, 1.03); r = max(a.shape[:2]) / 150; o, size = square(outlined(a, (3.2 if n != 'entrance' else 2) * r, round(5 * r)), 150); save('tab-' + n, o, size)
