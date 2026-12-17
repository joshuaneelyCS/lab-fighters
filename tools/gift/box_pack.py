# The open gift box, 2: tools/gift/box.py's renders made into the game's pictures.
#   <venv>/bin/python tools/gift/box_pack.py <renders dir> media/gift      (needs numpy and pillow)
#   box.webp  the box, with room for the bow. way.webp  the eight arrows lit, side by side, day by day, each with a soft edge that fades
# into the box. panel.webp, panel-g.webp  what stands behind a gift: the Shop's own floor and light (media/shop/stage.webp), and the
# same in gold for the last one. It prints where they go, for css/daily.css: the pockets lie a little behind the box's rim, so the
# camera sees them a little smaller and nearer its middle.
import os, sys
import numpy as np
from PIL import Image
SRC, OUT = sys.argv[1], sys.argv[2]
S, T, G, M = 372., 84., 26., 34.; VIEW = (13., 76., 13., 13.); D, DEEP = 34., .62      # LAY, the view, the camera's distance and the pockets' depth: tools/gift/box.py
PLACE = [(0, 0), (1, 0), (2, 0), (2, 1), (1, 1), (0, 1), (0, 2), (1, 2), (2, 2)]
PX = 3                                                                                 # the pictures' pixels to one of the screen's
A = {n: Image.open(os.path.join(SRC, n + '.png')).convert('RGBA') for n in ('box', 'way')}; q = A['box'].width / (S + VIEW[0] + VIEW[2])
k = D / (D + DEEP); t = T * k; mid = lambda c: S / 2 + (M + T / 2 + c * (T + G) - S / 2) * k
def save(n, im, quality): p = os.path.join(OUT, n + '.webp'); im.save(p, quality=quality, method=6, alpha_quality=92); print(n, im.size, f'{os.path.getsize(p) / 1024:.0f} KB')
def cut(n, x, y, r, full, px):                                                            # a square round x, y (the box's px), r out from there; seen whole as far as full, then fading
    b = [(x - r + VIEW[0]) * q, (y - r + VIEW[1]) * q, (x + r + VIEW[0]) * q, (y + r + VIEW[1]) * q]; im = np.asarray(A[n].resize((px, px), Image.LANCZOS, box=b), np.float32)
    d = np.abs((np.arange(px) + .5) / px * 2 - 1) * r; c = 12.; a = np.maximum(d - full + c, 0); e = np.hypot(a[None], a[:, None]) - c; m = np.clip(1 - e / (r - full), 0, 1); m = m * m * (3 - 2 * m)
    return Image.fromarray(np.dstack([im[..., :3], im[..., 3] * m]).round().astype(np.uint8), 'RGBA')
box = A['box'].resize((round((S + VIEW[0] + VIEW[2]) * PX), round((S + VIEW[1] + VIEW[3]) * PX)), Image.LANCZOS); save('box', box, 86)
R = 17.; w = round(2 * R * PX); sheet = Image.new('RGBA', (w * 8, w))
for i, ((a, b), (c, d)) in enumerate(zip(PLACE, PLACE[1:])): sheet.paste(cut('way', (mid(a) + mid(c)) / 2, (mid(b) + mid(d)) / 2, R, 11.5, w), (i * w, 0))
save('way', sheet, 88)
st = Image.open(os.path.join(OUT, '..', 'shop', 'stage.webp')).convert('RGB'); w, h = st.size; e = h * .80; st = st.resize((288, 288), Image.LANCZOS, box=((w - e) / 2, h * .16, (w + e) / 2, h * .16 + e))
v = np.asarray(st, np.float32) / 255; v = np.clip(v * 1.04, 0, 1); save('panel', Image.fromarray((v * 255).round().astype(np.uint8)), 88)
l = (v @ np.array([.42, .16, .42], np.float32))[..., None] * 1.75; g = np.clip(l * np.array([1., .56, .13], np.float32) + l * l * np.array([.25, .30, .12], np.float32) + np.array([.055, .03, .05], np.float32), 0, 1); save('panel-g', Image.fromarray((g * 255).round().astype(np.uint8)), 88)
print(f'pocket {t / S:.5f}, first at {(mid(0) - t / 2) / S:.5f}, step {(mid(1) - mid(0)) / S:.5f} of the box; an arrow {2 * R / S:.5f}')
