# The keepers' shops, from tools/shop/keepers.py's renders, and what they sell, from tools/shop/goods.py's, to media/shop.
#   <venv>/bin/python tools/shop/keepers_pack.py <renders dir> media/shop [what: beau,dizzy,brick,lab] [goods renders dir]      (numpy, scipy and pillow)
# k-<shop>: the sign on its shelf, with its keeper's shade on the wall behind; k-<shop>-row: a shelf; k-<shop>-bot: the keeper, moving (an animated
# picture, see-through round it), and k-<shop>-still: one moment of it. k-lab: the plain shelf the other names stand on. goods/<kind>-<id>: the things.
import os, sys, glob, io, math
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
SRC, OUT = sys.argv[1], sys.argv[2]; WHAT = (sys.argv[3] if len(sys.argv) > 3 else 'beau,dizzy,brick,lab').split(','); GOODS = sys.argv[4] if len(sys.argv) > 4 else None
LEN = {'beau': 3600, 'dizzy': 1875, 'brick': 2400}; STILL = {'beau': 0.10, 'dizzy': 0.14, 'brick': 0.05}; RIGHT = ('dizzy',)     # ms once round; the moment of the still one; whose keeper stands at the right
op = lambda p: np.asarray(Image.open(p).convert('RGBA'), np.float32) / 255
im = lambda a: Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA')
def save(n, i, q=86, **k): p = os.path.join(OUT, n + '.webp'); i.save(p, quality=q, method=6, alpha_quality=92, **k); print(n, i.size, os.path.getsize(p) // 1024, 'KB')
def shop(w):
    h = op(os.path.join(SRC, w + '-head.png')); fr = sorted(glob.glob(os.path.join(SRC, w + '-keep-*.png'))); n = len(fr); k0 = Image.open(fr[round(STILL[w] * n)]).convert('RGBA')
    H, W = h.shape[:2]; CT, ST = math.cos(math.radians(13)), math.sin(math.radians(13)); top = (-.8 * CT - 2.2 * ST) + 196 / 40; s = W / 390                       # (keepers.py: V0, HEAD_V, SV)
    p = np.zeros((H, W), np.float32); a = np.asarray(k0.resize((round(180 * s), round(208 * s)), Image.LANCZOS), np.float32)[..., 3] / 255; x = W - a.shape[1] if w in RIGHT else 0; y = round((top - 4.90) * 40 * s); y0 = max(0, -y); b = a[y0:y0 + H]; p[max(0, y):max(0, y) + b.shape[0], x:x + a.shape[1]] = b
    sh = np.clip(gaussian_filter(np.roll(p, (round(6 * s), round((-7 if w in RIGHT else 9) * s)), (0, 1)), 7 * s), 0, 1) * .62; h[..., :3] *= (1 - sh * (h[..., 3] > .02))[..., None]
    save('k-' + w, im(h)); r = Image.open(os.path.join(SRC, w + '-row.png')).convert('RGB'); save('k-%s-row' % w, r, 84); save('k-%s-still' % w, k0, 88)
    F = []
    for f in fr: q = np.asarray(Image.open(f).convert('RGBA')).copy(); q[q[..., 3] < 3] = 0; F.append(Image.fromarray(q))
    p = os.path.join(OUT, 'k-%s-bot.webp' % w); d = [round(LEN[w] * (i + 1) / n) - round(LEN[w] * i / n) for i in range(n)]; F[0].save(p, save_all=True, append_images=F[1:], duration=d, loop=0, quality=72, alpha_quality=80, method=5, minimize_size=False); print('k-%s-bot' % w, n, 'frames', os.path.getsize(p) // 1024, 'KB')
def goods(d):
    os.makedirs(os.path.join(OUT, 'goods'), exist_ok=True)
    for f in sorted(glob.glob(os.path.join(d, '*.png'))):
        if os.path.basename(f) == 'sheet.png': continue
        a = op(f); a[..., :3] = np.clip(a[..., :3] * 1.22, 0, 1) ** .88; n = os.path.basename(f)[:-4]; k = im(a).resize((300, 300), Image.LANCZOS); p = os.path.join(OUT, 'goods', n + '.webp'); k.save(p, quality=86, method=6, alpha_quality=90)
    print(len(glob.glob(os.path.join(OUT, 'goods', '*.webp'))), 'things for sale have a picture')
for w in WHAT:
    if w == 'lab': save('k-lab', im(op(os.path.join(SRC, 'lab-head.png'))))
    elif w in LEN: shop(w)
if GOODS: goods(GOODS)
