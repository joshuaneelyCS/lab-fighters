# The Bad Pass screen's art, from tools/bad_pass/screen.py's renders to media/badpass/*.webp.
#   <venv>/bin/python tools/bad_pass/screen_pack.py <renders dir> media/badpass      (needs numpy, scipy and pillow)
# The key art gets its bloom, and rays of light out of the vault. The glass pieces (flask, empty, tube) were each taken with black
# and with white liquid in them: what differs is how much of the liquid comes through, the rest is the glass itself. So the game can
# lay the picture over a liquid of any colour and it is seen through the glass.
import os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
SRC, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True)
load = lambda n: np.asarray(Image.open(os.path.join(SRC, n + '.png')).convert('RGBA'), np.float32) / 255
def save(n, a, size=None, q=88):
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA' if a.shape[2] == 4 else 'RGB')
    if size: im = im.resize(size, Image.LANCZOS)
    p = os.path.join(OUT, n + '.webp'); im.save(p, quality=q, method=6, alpha_quality=90); print(n, im.size, f'{os.path.getsize(p) / 1024:.0f} KB')
def hero():
    a = load('hero')[..., :3] ** 2.2; H, W = a.shape[:2]; c = (0.5 + (-1.1 - 0.62) / 8.45, 0.5 - (4.75 - 4.62) / 8.45 * W / H); y, x = np.mgrid[0:H, 0:W].astype(np.float32); cx, cy = c[0] * W, c[1] * H
    hot = np.clip(a - 0.55, 0, 4) * 1.5; bloom = sum(gaussian_filter(hot, (s, s, 0)) * w for s, w in ((6, .30), (22, .30), (70, .35)))
    rays, s, k = np.zeros_like(a), gaussian_filter(hot * np.array([1, .82, .5], np.float32), (3, 3, 0)), 48                   # smeared outward from the vault's middle
    for i in range(k): f = 1 - 0.42 * i / k; rays += np.stack([map_coordinates(s[..., j], [cy + (y - cy) * f, cx + (x - cx) * f], order=1, mode='constant') for j in range(3)], -1) * (1 - i / k) / k * 2
    a = a + bloom * 0.34 + rays * 0.42
    d = np.hypot((x - cx) / W, (y - cy) / H * 0.8); a *= (1.06 - 0.34 * np.clip(d - 0.30, 0, 1) ** 1.2)[..., None]; a = np.clip(a, 0, None) ** (1 / 2.2); g = a.mean(-1, keepdims=True); a = g + (a - g) * 1.10; a = np.clip((a - 0.5) * 1.05 + 0.505, 0, 1)
    save('hero', a, (1240, round(1240 * H / W)), 86)
def glass(n, size):
    b, w = load(n + '-0'), load(n + '-1'); through = np.clip((w[..., :3] - b[..., :3]).mean(-1), 0, 1); al = np.clip(b[..., 3] - through, 0, 1)
    col = np.where(al[..., None] > 0.004, b[..., :3] * b[..., 3:] / np.maximum(al[..., None], 0.004), 0); save(n, np.dstack([np.clip(col, 0, 1), al]), size, 90)
def cut(n, h, q=88, pad=2):                                                        # to what is there, h px high
    a = load(n); ys, xs = np.where(a[..., 3] > 0.02); a = a[max(ys.min() - pad, 0):ys.max() + pad + 1, max(xs.min() - pad, 0):xs.max() + pad + 1]; save(n, a, (round(h * a.shape[1] / a.shape[0]), h), q)
DO = {'hero': hero, 'row': lambda: save('row', load('row')[..., :3], None, 86), 'bar': lambda: save('bar', load('bar')[..., :3], None, 86), 'flask': lambda: glass('flask', (204, 252)), 'empty': lambda: glass('empty', (204, 252)),
    'tube': lambda: glass('tube', (72, 24)), 'upgrade': lambda: save('upgrade', load('upgrade'), None, 90), 'claim': lambda: save('claim', load('claim'), None, 90), 'lock': lambda: cut('lock', 132), **{'bot-' + k: (lambda k=k: cut('bot-' + k, 400)) for k in ('rubber', 'splat', 'chrome')}}
for n in sys.argv[3:] or DO: DO[n]()
