# The songs' record, from tools/vinyl/vinyl.py's renders to media/vinyl/*.webp.
#   <venv>/bin/python tools/vinyl/pack.py <source_assets/vinyl> <renders dir> media/vinyl      (needs numpy, scipy and pillow)
# record.webp is the record with a window where its label is. The window isn't empty: it holds what the light does to whatever is behind it
# (worked out from the same label in black and in white), so a cover put there is lit like the rest of the record. blank.webp is the label
# as it comes, for a song without a cover; shuffle.webp is
# Shuffle's. glow.webp lights up behind the one you picked. It prints the line css/station.css needs (.st-lab): how a flat square lies down on the label.
import json, os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
SRC, IN, OUT = sys.argv[1:4]; os.makedirs(OUT, exist_ok=True)
BOX, TALL, TOP, K = (96, 92), 84, 2, 3               # the picture (the screen's points), how tall the record stands in it, how far down, and pixels to a point
SIDE, OVER = 56, 1.03                                # the cover's square (points), and how far it goes under the window's edge
load = lambda n: np.asarray(Image.open(os.path.join(IN, n + '.png')).convert('RGBA'), np.float64) / 255
black, white = load('black'), load('white'); W = black.shape[0]; J = json.load(open(os.path.join(IN, 'where.json')))
A = black[..., 3:]; ys, xs = np.where(A[..., 0] > .5); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
b = black[..., :3] * A                                                  # the light off the label, whatever its colour
a = ((white[..., :3] - black[..., :3]).mean(2) * A[..., 0]); a = np.clip((a - .03) / (np.percentile(a[a > .3], 90) - .03), 0, 1)[..., None]   # how much of its colour comes back
al = np.maximum(A - a, b.max(2, keepdims=True)); rec = np.dstack([b, al])
# cut to the box, with its shade on the panel
s = TALL * K / (y1 - y0); n = round(W * s); small = lambda q: np.dstack([np.asarray(Image.fromarray(q[..., i].astype(np.float32)).resize((n, n), Image.LANCZOS)) for i in range(q.shape[2])])
rec, sil = np.clip(small(rec), 0, 1), np.clip(small(A), 0, 1); w, h = BOX[0] * K, BOX[1] * K; ox, oy = round(w / 2 - (x0 + x1) / 2 * s), round(TOP * K - y0 * s)
def place(q):
    o = np.zeros((h + 400, w + 400, q.shape[2])); o[200 + oy:200 + oy + n, 200 + ox:200 + ox + n] = q; return o[200:200 + h, 200:200 + w]
rec, sil = place(rec), place(sil)
sh = np.maximum(np.roll(gaussian_filter(sil, (3 * K * .8, 3 * K * .8, 0)), (round(3.5 * K), K), (0, 1)) * .55, np.roll(gaussian_filter(sil, (K * .5, K * .5, 0)), (round(1.4 * K), 0), (0, 1)) * .8)
edge = np.clip(np.minimum.outer(np.minimum(np.arange(h), np.arange(h)[::-1]), np.full(w, 1e9)) / (2.5 * K), 0, 1)[..., None]; edge = edge * np.clip(np.minimum(np.arange(w), np.arange(w)[::-1]) / (2.5 * K), 0, 1)[None, :, None]   # (it fades out before the picture ends)
sh *= edge * (1 - sil); al = np.clip(rec[..., 3:] + sh, 0, 1); rgb = np.where(al > 1e-4, (rec[..., :3] + sh * np.array([2, 10, 22]) / 255) / np.maximum(al, 1e-4), 0)
def save(name, q, **o): p = os.path.join(OUT, name + '.webp'); im = Image.fromarray((np.clip(q, 0, 1) * 255 + .5).astype(np.uint8)); im.save(p, method=6, **o); print(name, im.size, f'{os.path.getsize(p) / 1024:.0f} KB')
save('record', np.dstack([rgb, al]), quality=92, alpha_quality=100, exact=True)
# the light round the one you picked: a pale line along its edge, gold past that (GLOW points wider than the box on every side)
GLOW = 10; from_ = np.pad(sil[..., 0], GLOW * K); from scipy.ndimage import distance_transform_edt; far = distance_transform_edt(from_ < .5) / K
line, gold = np.clip(2.6 - far + .5, 0, 1), np.exp(-(np.maximum(far - 2, 0) / 4.2) ** 2) * .95; H, Wd = far.shape
side = lambda m: np.clip(np.minimum(np.arange(m), np.arange(m)[::-1]) / (3 * K), 0, 1); gold = gold * side(H)[:, None] * side(Wd)[None, :]; q = np.maximum(line, gold)
save('glow', np.dstack([np.where(line[..., None] > 0, np.array([255, 243, 168]) / 255 * line[..., None] + np.array([255, 198, 46]) / 255 * (1 - line[..., None]), np.array([255, 198, 46]) / 255), q]), quality=80, alpha_quality=90, exact=True)
P = Image.open(os.path.join(SRC, 'picture.webp')).convert('RGB'); r = 592.5 * .645; P.crop([round(v) for v in (621.5 - r, 623.5 - r, 621.5 + r, 623.5 + r)]).resize((252, 252), Image.LANCZOS).save(os.path.join(OUT, 'blank.webp'), quality=88, method=6)
# Shuffle's cover: two arrows that cross, on violet (a picture, not an SVG: Chrome draws an SVG's lines far too thin on a label that leans back)
from PIL import ImageDraw
N = 1008; yy, xx = np.mgrid[0:N, 0:N] / N; t = np.clip(np.hypot(xx - .5, yy - .36) / .66, 0, 1)[..., None]; hue = [np.array(c, float) for c in ((186, 148, 255), (112, 58, 240), (62, 18, 178))]
art = Image.fromarray(np.where(t < .6, hue[0] + (hue[1] - hue[0]) * t / .6, hue[1] + (hue[2] - hue[1]) * (t - .6) / .4).astype(np.uint8)); pen = ImageDraw.Draw(art)
bez = lambda a, b, c, d: [tuple((1 - k) ** 3 * np.array(a) + 3 * (1 - k) ** 2 * k * np.array(b) + 3 * (1 - k) * k * k * np.array(c) + k ** 3 * np.array(d)) for k in np.linspace(0, 1, 60)]
down, up = [(.20, .34), (.27, .34)] + bez((.27, .34), (.46, .34), (.46, .66), (.66, .66)) + [(.70, .66)], [(.20, .66), (.27, .66)] + bez((.27, .66), (.46, .66), (.46, .34), (.66, .34)) + [(.70, .34)]
def line(pts, wide, col):
    for x, y in [(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k) for a, b in zip(pts, pts[1:]) for k in np.linspace(0, 1, 12)]: pen.ellipse([(x - wide / 2) * N, (y - wide / 2) * N, (x + wide / 2) * N, (y + wide / 2) * N], fill=col)
def head(x, y, grow, col): line([(x - .035, y - .085), (x + .085, y), (x - .035, y + .085), (x - .035, y - .085)], .05 + grow, col); pen.polygon([(q[0] * N, q[1] * N) for q in ((x - .035, y - .085), (x + .085, y), (x - .035, y + .085))], fill=col)
INK, WHITE = (24, 8, 66), (255, 255, 255)
for pts, y in ((up, .34), (down, .66)): line(pts, .148, INK); head(.72, y, .05, INK); line(pts, .092, WHITE); head(.72, y, 0, WHITE)
art.resize((252, 252), Image.LANCZOS).save(os.path.join(OUT, 'shuffle.webp'), quality=90, method=6)
# where a flat square goes: the projection that takes its corners to the label's
mid = np.array(J['mid']); C = [(np.array(c) - mid) * OVER + mid for c in J['corners']]; C = [((c[0] * W * s + ox) / K, (c[1] * W * s + oy) / K) for c in C]
M, v = [], []
for (u, t), (X, Y) in zip(((0, 0), (SIDE, 0), (SIDE, SIDE), (0, SIDE)), C): M += [[u, t, 1, 0, 0, 0, -u * X, -t * X], [0, 0, 0, u, t, 1, -u * Y, -t * Y]]; v += [X, Y]
q = np.linalg.solve(np.array(M), np.array(v)); f = lambda z: f'{z:.6f}'.rstrip('0').rstrip('.')
print(f'.st-lab: width and height {SIDE}px, transform:matrix3d(' + ','.join(f(z) if z else '0' for z in (q[0], q[3], 0, q[6], q[1], q[4], 0, q[7], 0, 0, 1, 0, q[2], q[5], 0, 1)) + ')')
