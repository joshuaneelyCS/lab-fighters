# The Shop's and the Social tab's art, from tools/shop/art.py's renders to media/shop, media/social and media/kit.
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
J = {'wall': lambda: save('shop/wall', bloom(load('wall'), 0.30, wrap=True)[..., :3], (804, 1200), 80), 'tape': lambda: save('shop/tape', load('tape'), None, 88), 'hero': lambda: save('shop/hero', bloom(load('hero'), 0.20, 0.95)[..., :3], None, 84), 'radar': lambda: save('social/radar', bloom(load('radar'), 0.5), None, 86), 'card': lambda: save('social/card', bloom(load('card'), 0.35), None, 88)}
for t in 'cva': J['beam-' + t] = lambda t=t: save('shop/beam-' + t, bloom(load('beam-' + t), 0.5), None, 88)
for t in 'cvag':
    for w in ('t3', 't2'): J[f'{w}-{t}'] = lambda t=t, w=w: save(f'shop/{w}-{t}', bloom(load(f'{w}-{t}'), 0.5), None, 86)
def pile(n):                                                                          # cut to what is in it, its colours a little stronger (the Stars are strong enough)
    a = cut(bloom(load(n), 0.22, 0.9), 2); c = a[..., :3]; g = c.mean(-1, keepdims=True); a[..., :3] = np.clip(g + (c - g) * (1.06 if n[0] == 'b' else 1.28), 0, 1) ** 1.12; h, w = a.shape[:2]; save('shop/' + n, a, (440, round(h * 440 / w)), 86)
for n in ('cr-m', 'cr-l', 'bk-s', 'bk-m', 'bk-l'): J[n] = lambda n=n: pile(n)
for n in ('t1-g', 'ts-c', 'ts-v', 'ts-a', 'ts-g'): J[n] = lambda n=n: save('shop/' + n, bloom(load(n), 0.5), None, 86)
J['tw-v'] = lambda: save('shop/tw-v', bloom(load('tw-v'), 0.5), None, 86)
for k in ('blue', 'violet', 'green', 'orange', 'grey'): J['key-' + k] = lambda k=k: save('shop/key-' + k, load('key-' + k), (360, 132), 92)
for k in ('skins', 'dances', 'songs', 'arenas', 'assets', 'backgrounds'): J['p-' + k] = lambda k=k: save('shop/p-' + k, bloom(load('p-' + k), 0.20, 0.95)[..., :3], None, 82)
for k in ('duel', 'practice'): J['p-' + k] = lambda k=k: save('social/p-' + k, bloom(load('p-' + k), 0.16, 0.96)[..., :3], None, 84)
def duel():                                                                           # the lightning lights the air round it: violet near it, blue further out
    a = bloom(load('p-duel'), 0.16, 0.96)[..., :3] ** 2.2; z = load('p-duel-z')[..., 3]; S = a.shape[1] / 549
    for s, w, c in ((2.2, 1.1, (.85, .72, 1)), (9, 1.25, (.60, .28, 1)), (30, 1.1, (.30, .20, 1))): a = a + gaussian_filter(z, s * S)[..., None] * w * np.array(c)
    save('social/p-duel', np.clip(a, 0, 1) ** (1 / 2.2), None, 84)
J['p-duel'] = duel
for k in ('on', 'off', 'ask'): J['row-' + k] = lambda k=k: save('social/row-' + k, bloom(load('row-' + k), 0.5), None, 88)
for f in sorted(os.listdir(SRC)):
    if f.startswith('bot-') and f.endswith('.png'): J[f[:-4]] = lambda k=f[4:-4]: head(k)
for k in ('room', 'room-small', 'room-large', 'room-advanced'): J[k] = lambda k=k: save('kit/' + k, bloom(load(k), 0.45)[..., :3], None, 80)
for n in sys.argv[3:] or J: J[n]()
