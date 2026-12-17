# The present on Home, 2: present.py's pictures as media/gift/present.webp and floor.webp (its shadow, its light and its reflection on
# the floor). python3 tools/gift/pack.py <present.py's out folder> [media/gift]   (numpy and pillow)
import sys, os, numpy as np; from PIL import Image
S = sys.argv[1]; OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'media', 'gift'); os.makedirs(OUT, exist_ok=True)
EXP, SIZE = 1.0, (840, 1008)                                           # 2.8 pixels to one of the painting's: sharp at 3x on every phone
srgb = lambda x: np.where(x <= .0031308, 12.92 * x, 1.055 * np.maximum(x, 1e-9) ** (1 / 2.4) - .055)
def tone(x):                                                           # bright light rolls off softly and keeps its colour
    m = x.max(-1, keepdims=True); t = np.where(m > .6, .6 + .4 * (1 - np.exp(-(m - .6) / .4)), m); y = x * t / np.maximum(m, 1e-6); return y + (1 - y) * np.clip((m - 1.1) / 6, 0, .6)
def save(name, rgb, al, q, SIZE=SIZE):
    im = np.dstack([np.clip(rgb, 0, 1), np.clip(al, 0, 1)]); pm = np.dstack([im[..., :3] * im[..., 3:], im[..., 3:]])
    ch = [np.asarray(Image.fromarray(pm[..., i].astype(np.float32), 'F').resize(SIZE, Image.LANCZOS if name == 'present' else Image.BOX)) for i in range(4)]
    A = np.clip(ch[3], 0, 1); C = np.stack([np.where(A > 1e-3, c / np.maximum(A, 1e-3), 0) for c in ch[:3]], -1)
    p = os.path.join(OUT, name + '.webp'); Image.fromarray((np.dstack([np.clip(C, 0, 1), A]) * 255 + .5).astype(np.uint8)).save(p, quality=q, method=6, alpha_quality=92); ys, xs = np.where(A > .5); print(name, os.path.getsize(p), 'bytes; solid', xs.min(initial=0), ys.min(initial=0), xs.max(initial=0), ys.max(initial=0), 'of', SIZE)
p = np.load(os.path.join(S, 'present.npy')); a = np.clip(p[..., 3:], 0, 1)
save('present', srgb(tone(np.where(a > 1e-4, p[..., :3] / np.maximum(a, 1e-4), 0) * EXP)), a[..., 0], 90)
on, off = (np.load(os.path.join(S, n + '.npy'))[..., :3] for n in ('floor_on', 'floor_off'))
add = srgb(np.maximum(on - off, 0) * 1.0) * (np.maximum(on - off, 0) > 0); lum = lambda x: x @ np.array([.3, .5, .2])
sh = np.clip(1 - lum(on) / np.maximum(lum(off), 1e-5), 0, 1) ** .8 * .85
h, w = sh.shape; yy, xx = np.mgrid[0:h, 0:w]; edge = np.clip(np.minimum.reduce([xx, w - 1 - xx, yy, h - 1 - yy]) / (w * .16), 0, 1); edge = edge * edge * (3 - 2 * edge)
add = np.clip(add * edge[..., None], 0, 1); A = np.maximum(sh * edge, add.max(-1)); save('floor', np.where(A[..., None] > 1e-3, add / np.maximum(A[..., None], 1e-3), 0), A, 80, (270, 324))   # (soft: half the size is plenty)
