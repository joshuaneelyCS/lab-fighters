# Players' heads and the room a case is opened in: tools/shop/art.py's renders, to media/social and media/kit. (The rest: floor_pack.py.)
#   <venv>/bin/python tools/shop/pack.py <renders dir> media [name ...]      (needs numpy, scipy and pillow)
# Everything that shines gets its bloom here: what is brighter than white spreads a little, as it does in a camera.
import os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
SRC, OUT = sys.argv[1], sys.argv[2]
load = lambda n: np.asarray(Image.open(os.path.join(SRC, n + '.png')).convert('RGBA'), np.float32) / 255
def save(to, a, size=None, q=86):
    if a.shape[2] == 4 and a[..., 3].min() > 0.995: a = a[..., :3]
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA' if a.shape[2] == 4 else 'RGB')
    if size: im = im.resize(size, Image.LANCZOS)
    p = os.path.join(OUT, to + '.webp'); os.makedirs(os.path.dirname(p), exist_ok=True); im.save(p, quality=q, method=6, alpha_quality=92); print(to, im.size, f'{os.path.getsize(p) / 1024:.0f} KB')
def bloom(a, k=0.4, hot=0.62, sat=1.06, con=1.04, wrap=False):
    c, al = a[..., :3] ** 2.2, a[..., 3:]; S = a.shape[1] / 1206; m = np.clip(c.max(-1, keepdims=True) - hot ** 2.2, 0, 1); h = c * al * m * 1.4; md = 'wrap' if wrap else 'constant'
    b = sum(gaussian_filter(h, (s * S, s * S, 0), mode=md) * w for s, w in ((5, .34), (20, .33), (60, .33))); o = c + b * k * 2.6; o = np.clip(o, 0, None) ** (1 / 2.2); g = o.mean(-1, keepdims=True); o = g + (o - g) * sat; o = np.clip((o - 0.5) * con + 0.5, 0, 1)
    return np.dstack([o, al[..., 0]])
def cut(a, pad=2): ys, xs = np.where(a[..., 3] > 0.02); return a[max(ys.min() - pad, 0):ys.max() + pad + 1, max(xs.min() - pad, 0):xs.max() + pad + 1]
def head(k):                                                                          # square, the head in the middle, cut off at the bottom edge
    a = cut(load('bot-' + k), 0); H, W = a.shape[:2]; s = max(H, W); o = np.zeros((s, s, 4), np.float32); x = (s - W) // 2; o[s - H:, x:x + W] = a; save('social/bot-' + k, o, (216, 216), 86)
J = {}
for f in sorted(os.listdir(SRC)):
    if f.startswith('bot-') and f.endswith('.png'): J[f[:-4]] = lambda k=f[4:-4]: head(k)
for k in ('room', 'room-small', 'room-large', 'room-advanced'): J[k] = lambda k=k: save('kit/' + k, bloom(load(k), 0.45)[..., :3], None, 80)
for n in sys.argv[3:] or J: J[n]()
