# The Home screen's picture: the owner's painting of the lab (source_assets/home_lab/painting.webp) with its painted platform
# taken out of the floor and the FIGHT tube's base, rendered by tools/blender/home_platform.py, standing there instead.
#   python tools/home_platform.py <that script's out folder>     (needs numpy, opencv-python-headless, pillow and OpenEXR)
# Writes HOMEPIC in index.html (one line; nothing else in the page is touched).
import base64, io, os, re, sys
import cv2, numpy as np, OpenEXR
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); OUT = sys.argv[1]
EXPOSE, MIRROR = 1.15, 2.4         # the render's brightness; how strongly the polished floor shows it
CROP = (60, 930, 881, 1420)        # what was rendered (home_platform.py's BX), in the painting's px
im = np.array(Image.open(os.path.join(ROOT, 'source_assets/home_lab/painting.webp')).convert('RGB')).astype(np.float32) / 255
H, W = im.shape[:2]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
ell = lambda cx, cy, rx, ry: np.hypot((xx - cx) / rx, (yy - cy) / ry)
to_lin = lambda x: np.where(x <= .04045, x / 12.92, ((x + .055) / 1.055) ** 2.4).astype(np.float32)
to_srgb = lambda x: np.where(x <= .0031308, 12.92 * x, 1.055 * np.clip(x, 1e-6, 1) ** (1 / 2.4) - .055)

def clean():
    """the floor without the painted platform or its own amber light: the room's light carries on down the floor (a smooth fill,
    far more along the streaks than across them), with the grain and tile seams of the floor in front of it"""
    PLAT, AMBER = (470, 1126, 384, 124), ((204, 1235, 46, 125), (736, 1235, 46, 125), (470, 1235, 92, 66))
    hole = (ell(*PLAT) < 1) | np.any([ell(*e) < 1 for e in AMBER], 0)
    lin, blur = im ** 2.2, lambda a: cv2.GaussianBlur(a, (0, 0), 5)
    low = blur(lin * (~hole)[..., None]) / np.maximum(blur((~hole).astype(np.float32))[..., None], 1e-3)
    y0, y1, x0, x1 = 980, 1390, 60, 880
    f, m = low[y0:y1, x0:x1].copy(), hole[y0:y1, x0:x1]
    for x in range(f.shape[1]):
        r = np.nonzero(m[:, x])[0]
        if len(r):
            a, b = r[0] - 1, r[-1] + 1; t = ((r - a) / (b - a))[:, None]; f[r, x] = f[a, x] * (1 - t) + f[b, x] * t
    for _ in range(2500):
        n = .38 * (np.roll(f, 1, 0) + np.roll(f, -1, 0)) + .12 * (np.roll(f, 1, 1) + np.roll(f, -1, 1)); f[m] = n[m]
    low[y0:y1, x0:x1] = f
    lum = lambda a: a @ np.array([.3, .59, .11], np.float32)
    grain = np.clip(lum(lin) / np.maximum(lum(blur(lin)), 1e-3), .35, 1.9)
    moved = 1 + (cv2.remap(grain, xx, 1262 + (yy - 1002) * .72, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT) - 1) * .8
    under = np.clip((1 - ell(470, 1126, 392, 128)) * 60, 0, 1)
    fill = np.clip(low * (moved * under + grain * (1 - under))[..., None], 0, 1)
    a = np.maximum.reduce([np.clip((1 - ell(*PLAT)) * 28, 0, 1)] + [np.clip((1 - ell(*e)) * 3, 0, 1) for e in AMBER])
    a = cv2.GaussianBlur(a, (0, 0), 1.5)[..., None]
    return np.clip(lin * (1 - a) + fill * a, 0, 1) ** (1 / 2.2)

def exr(name):
    c = OpenEXR.File(os.path.join(OUT, name + '.exr')).channels(); p = c[list(c)[0]].pixels
    return (np.dstack([c[k].pixels for k in 'RGBA']) if p.ndim == 2 else p).astype(np.float32)

P = clean().astype(np.float32)
A, B, alpha = exr('with')[..., :3], exr('without')[..., :3], exr('base')[..., 3:4]   # the floor and platform, the floor alone, the platform's outline
x0, y0, x1, y1 = CROP; w, h = x1 - x0, y1 - y0
p = np.clip(cv2.resize(to_lin(P[y0:y1, x0:x1]), (A.shape[1], A.shape[0]), interpolation=cv2.INTER_CUBIC), 0, 1)
base = A * EXPOSE; base = np.where(base > .7, .7 + (1 - np.exp(-(base - .7) / .45)) * .3, base)   # its highlights roll off
floor = p * np.clip((np.minimum(A, B) + .006) / (B + .006), 0, 1) + np.maximum(A - B, 0) * MIRROR  # its shadow and its reflection, on the painted floor
c = base * alpha + floor * (1 - alpha)
lights = np.clip(A - 1.1, 0, 4) * alpha                                                            # the glow round its lights, as the painted lamps have it
c = c + sum(cv2.GaussianBlur(lights, (0, 0), s) * k for s, k in ((5, .16), (16, .11), (44, .07))) * (1 - np.clip(c, 0, 1) * .6)
out = cv2.resize(to_srgb(np.clip(c, 0, 1)).astype(np.float32), (w, h), interpolation=cv2.INTER_AREA)
ey, ex = np.mgrid[0:h, 0:w]; e = np.clip(np.minimum.reduce([ex, ey, w - 1 - ex, h - 1 - ey]) / 40, 0, 1)[..., None]
P[y0:y1, x0:x1] = P[y0:y1, x0:x1] * (1 - e) + out * e
f = io.BytesIO(); Image.fromarray((np.clip(P, 0, 1) * 255 + .5).astype(np.uint8)).save(f, 'WEBP', quality=90, method=6)
page = os.path.join(ROOT, 'index.html'); html = open(page, encoding='utf-8').read()
m = re.search(r"^const HOMEPIC = '[^']*';", html, re.M)
if not m: sys.exit('index.html has no HOMEPIC')
html = html[:m.start()] + "const HOMEPIC = 'data:image/webp;base64," + base64.b64encode(f.getvalue()).decode() + "';" + html[m.end():]
with open(page + '.tmp', 'w', encoding='utf-8') as g: g.write(html)
os.replace(page + '.tmp', page)
print(f'HOMEPIC: {W} x {H}, {len(f.getvalue()) // 1024} KB')
