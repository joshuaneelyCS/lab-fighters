# The mystery crate on Home, 2: crate.py's pictures as media/crate/*.webp. python3 tools/crate/pack.py <crate.py's out folder> [media/crate]   (numpy and pillow)
#   a, b, c.webp        the crate in the room's light: sealed, unlocked, open
#   a-l, b-l, c-l.webp  grey, three pictures one under the other: the light that leaks out of it, the light of the liquid in its lock (both the square root of a third
#                       of it, the haze round them with it), and the hole in the lock's glass. js/ui/crate.js colours and adds them
#   floor, floor-l.webp its shadow and its reflection; and, one under the other, the two lights on the floor
#   icon.webp           it, small, for the flask's ring and the clearances
import sys, os, json, numpy as np; from PIL import Image, ImageFilter
S = sys.argv[1]; OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'media', 'crate'); os.makedirs(OUT, exist_ok=True)
meta = json.load(open(os.path.join(S, 'meta.json'))); X0, Y0, X1, Y1 = meta['box']; K = 2.3; SIZE = (round((X1 - X0) * K), round((Y1 - Y0) * K)); SMALL = (SIZE[0] // 3, SIZE[1] // 3)      # K: pixels to one of the painting's, sharp at 3x on every phone
srgb = lambda x: np.where(x <= .0031308, 12.92 * x, 1.055 * np.maximum(x, 1e-9) ** (1 / 2.4) - .055)
def tone(x): m = x.max(-1, keepdims=True); t = np.where(m > .6, .6 + .4 * (1 - np.exp(-(m - .6) / .4)), m); y = x * t / np.maximum(m, 1e-6); return y + (1 - y) * np.clip((m - 1.1) / 6, 0, .6)
L = lambda n: np.load(os.path.join(S, n + '.npy')); lum = lambda x: x[..., :3] @ np.array([.3, .5, .2])
def fit(a, size, how=Image.LANCZOS): return np.asarray(Image.fromarray(a.astype(np.float32), 'F').resize(size, how))
def blur(a, r): h, w = a.shape; k = 4 if r > 10 else 1; s = Image.fromarray(a.astype(np.float32), 'F').resize((w // k, h // k), Image.BOX); f = np.asarray(s); n = max(1, int(r / k)); ker = np.exp(-(np.arange(-3 * n, 3 * n + 1) / n) ** 2 / 2); ker /= ker.sum(); f = np.apply_along_axis(lambda v: np.convolve(v, ker, 'same'), 0, f); f = np.apply_along_axis(lambda v: np.convolve(v, ker, 'same'), 1, f); return np.asarray(Image.fromarray(f.astype(np.float32), 'F').resize((w, h), Image.BICUBIC))
def rgba(name, rgb, al, size, q):
    pm = [fit(rgb[..., i] * al, size) for i in range(3)]; A = np.clip(fit(al, size), 0, 1); C = np.stack([np.where(A > 1e-3, c / np.maximum(A, 1e-3), 0) for c in pm], -1)
    p = os.path.join(OUT, name + '.webp'); im = Image.fromarray((np.dstack([np.clip(C, 0, 1), A]) * 255 + .5).astype(np.uint8)); im.save(p, quality=q, method=6, alpha_quality=95); print(name, os.path.getsize(p), 'bytes', im.size); return im
def grey(name, parts, size, q):
    a = np.vstack([np.clip(fit(x, size), 0, 1) for x in parts]); p = os.path.join(OUT, name + '.webp'); Image.fromarray((a * 255 + .5).astype(np.uint8), 'L').convert('RGB').save(p, quality=q, method=6); print(name, os.path.getsize(p), 'bytes')
enc = lambda x: np.sqrt(np.clip(x / 3, 0, 1)); px = L('a_base').shape[1] / (X1 - X0)
def haze(x, a): b = np.minimum(x, 5); return x + a * (.055 * blur(b, 2.2 * px) + .05 * blur(b, 7 * px) + .06 * blur(b, 19 * px))
for s in 'abc':
    b = L(s + '_base'); al = np.clip(b[..., 3], 0, 1); col = srgb(tone(np.where(al[..., None] > 1e-4, b[..., :3] / np.maximum(al[..., None], 1e-4), 0))); im = rgba(s, col, al, SIZE, 90)
    ys, xs = np.where(al > .5); print('  it stands from', [round(float(v), 1) for v in (X0 + xs.min() / px, Y0 + ys.min() / px)], 'to', [round(float(v), 1) for v in (X0 + xs.max() / px, Y0 + ys.max() / px)])
    grey(s + '-l', [enc(haze(lum(L(s + '_seam')), 1)), enc(haze(lum(L(s + '_key')), 1)), np.clip(L(s + '_mask')[..., 0], 0, 1)], SIZE, 88)
    if s == 'a':                                                       # small, with its light on, cut out
        T = np.array([.43, .025, 1.]); lin = np.where(al[..., None] > 1e-4, b[..., :3] / np.maximum(al[..., None], 1e-4), 0) + (np.minimum(lum(L('a_seam')), 1.6)[..., None] + np.minimum(lum(L('a_key')), 1.1)[..., None] * .9) * T; m = 6; x0, x1, y0, y1 = xs.min() - m, xs.max() + m, ys.min() - m, ys.max() + m
        c = srgb(tone(lin * 1.25))[y0:y1, x0:x1]; h, w = c.shape[:2]; rgba('icon', c, al[y0:y1, x0:x1], (round(180 * w / max(w, h)), round(180 * h / max(w, h))), 88)
on, off = L('floor_a_on')[..., :3], L('floor_off')[..., :3]; add = np.maximum(on - off, 0); add = srgb(add) * (add > 0); sh = np.clip(1 - lum(on) / np.maximum(lum(off), 1e-5), 0, 1) ** .8 * .85
h, w = sh.shape; yy, xx = np.mgrid[0:h, 0:w]; edge = np.clip(np.minimum.reduce([xx, w - 1 - xx, yy, (h - 1 - yy) * 1.4]) / (w * .16), 0, 1); edge = edge * edge * (3 - 2 * edge)
add = np.clip(add * edge[..., None], 0, 1); A = np.maximum(sh * edge, add.max(-1)); rgba('floor', np.where(A[..., None] > 1e-3, add / np.maximum(A[..., None], 1e-3), 0), A, SMALL, 82)
low = np.clip((h - 1 - yy) / (w * .07), 0, 1); low = low * low * (3 - 2 * low); grey('floor-l', [enc(lum(L('floor_a_seam')) * low), enc(lum(L('floor_a_key')) * low)], SMALL, 85); print(json.dumps(meta['states'])); print(json.dumps(meta['key']))
