# The researcher badge's render (tools/home_badge/badge.py) made into the picture Home shows: its colours a little fuller, and its shadow on the
# room behind it.
#   python tools/home_badge/pack.py <work> [clearance 1-10] [media/home]       (numpy, pillow, scipy; looks.py)
import sys, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, shift
from looks import look, name, LINE
d = sys.argv[1]; N = int(sys.argv[2]) if len(sys.argv) > 2 else 1; L = look(N); out = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'media', 'home'); os.makedirs(out, exist_ok=True)
PX, TO = 6, 4                                                      # pixels to a unit: rendered, and kept (the biggest badge on the sharpest phone shows 3.2)
a = np.asarray(Image.open(os.path.join(d, 'badge.png')).convert('RGBA')).astype(np.float32) / 255; c, al = a[..., :3], a[..., 3]
g = c.mean(-1, keepdims=True); c = np.clip(g + (c - g) * 1.14, 0, 1); c = np.clip((c - .5) * 1.06 + .505, 0, 1)
sh = np.maximum(shift(gaussian_filter(al, 2.6 * PX), (2.4 * PX, 0)) * .62, gaussian_filter(al, .7 * PX) * .55); sh[:int(20 * PX)] *= np.linspace(0, 1, 20 * PX)[:, None] ** 2     # (none of it up behind the bar)
if L['line']:                                                      # its light on the air: the line round the face, and the slits in the clamps and the fins (badge.py), blurred
    t = np.array([int(L['c'][i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255; W, H = 236, 66; yy, xx = np.mgrid[0:al.shape[0], 0:al.shape[1]].astype(np.float32) / PX; u, v = xx - 8, H + 36 - yy
    def box(x0, z0, x1, z1, r): qx, qz = np.abs(u - (x0 + x1) / 2) - (x1 - x0) / 2 + r, np.abs(v - (z0 + z1) / 2) - (z1 - z0) / 2 + r; return np.hypot(np.maximum(qx, 0), np.maximum(qz, 0)) + np.minimum(np.maximum(qx, qz), 0) - r
    on = lambda d: np.clip(.5 - d * PX, 0, 1); i, k = LINE; lit = on(np.abs(box(i + k / 2, i + k / 2, W - i - k / 2, H - i - k / 2, 12 - i - k / 2)) - k / 2)
    if L['guards']: lit *= ~((np.minimum(u, W - u) < 23) & (np.minimum(v, H - v) < 21))      # (the corners are under their guards)
    if L['lugs']: lit = np.maximum(lit, np.maximum(on(box(-3.1, 28.6, -1.3, 37.4, .85)), on(box(W + 1.3, 28.6, W + 3.1, 37.4, .85))))
    if L['fins']: lit = np.maximum(lit, np.maximum(on(box(35, H + 1, 58, H + 2.5, .7)), on(box(W - 58, H + 1, W - 35, H + 2.5, .7))))
    g = gaussian_filter(lit, 1.2 * PX) * .75 + gaussian_filter(lit, 3.4 * PX) * .9; c = 1 - (1 - c) * (1 - np.clip(g, 0, 1)[..., None] * t * .8)
o = al + sh * (1 - al); rgb = (c * al[..., None] + np.array([4, 10, 24]) / 255 * (sh * (1 - al))[..., None]) / np.maximum(o, 1e-5)[..., None]
im = Image.fromarray(np.round(np.dstack([rgb, o]) * 255).clip(0, 255).astype(np.uint8), 'RGBA'); w, h = im.size
pre = np.asarray(im).astype(np.float32); pre[..., :3] *= pre[..., 3:] / 255; small = np.dstack([np.asarray(Image.fromarray(pre[..., i]).resize((w * TO // PX, h * TO // PX), Image.LANCZOS)) for i in range(4)]); small[..., :3] /= np.maximum(small[..., 3:], 1e-3) / 255
f = os.path.join(out, name(N)); Image.fromarray(small.round().clip(0, 255).astype(np.uint8), 'RGBA').save(f, quality=90, method=6, alpha_quality=95); print(f, (w * TO // PX, h * TO // PX), os.path.getsize(f))
