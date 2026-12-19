# The researcher badge's render (tools/home_badge/badge.py) made into the picture Home shows: its colours a little fuller, and its shadow on the
# room behind it.
#   python tools/home_badge/pack.py <work> [media/home]       (numpy, pillow, scipy)
import sys, os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, shift
d = sys.argv[1]; out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'media', 'home'); os.makedirs(out, exist_ok=True)
PX, TO = 6, 4                                                      # pixels to a unit: rendered, and kept (the biggest badge on the sharpest phone shows 3.2)
a = np.asarray(Image.open(os.path.join(d, 'badge.png')).convert('RGBA')).astype(np.float32) / 255; c, al = a[..., :3], a[..., 3]
g = c.mean(-1, keepdims=True); c = np.clip(g + (c - g) * 1.14, 0, 1); c = np.clip((c - .5) * 1.06 + .505, 0, 1)
sh = np.maximum(shift(gaussian_filter(al, 2.6 * PX), (2.4 * PX, 0)) * .62, gaussian_filter(al, .7 * PX) * .55); sh[:int(20 * PX)] *= np.linspace(0, 1, 20 * PX)[:, None] ** 2     # (none of it up behind the bar)
o = al + sh * (1 - al); rgb = (c * al[..., None] + np.array([4, 10, 24]) / 255 * (sh * (1 - al))[..., None]) / np.maximum(o, 1e-5)[..., None]
im = Image.fromarray(np.round(np.dstack([rgb, o]) * 255).clip(0, 255).astype(np.uint8), 'RGBA'); w, h = im.size
pre = np.asarray(im).astype(np.float32); pre[..., :3] *= pre[..., 3:] / 255; small = np.dstack([np.asarray(Image.fromarray(pre[..., i]).resize((w * TO // PX, h * TO // PX), Image.LANCZOS)) for i in range(4)]); small[..., :3] /= np.maximum(small[..., 3:], 1e-3) / 255
f = os.path.join(out, 'badge.webp'); Image.fromarray(small.round().clip(0, 255).astype(np.uint8), 'RGBA').save(f, quality=90, method=6, alpha_quality=95); print(f, (w * TO // PX, h * TO // PX), os.path.getsize(f))
