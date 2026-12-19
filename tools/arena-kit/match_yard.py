# Makes a painted floor and the picture for round it look like one place (the Quantum Graffiti arena: two pictures from an AI, each with
# its own concrete). Both: the wormy grain an AI leaves is taken out (scratches, cracks and paint stay) and one fine grain put in, at the
# same size in the arena. Round it: the floor's concrete colour, a shade darker; its own paint specks in the floor's colours, moved to
# where a phone shows them; and the floor's paint carries on past the railing, thinning out to specks.
#   python tools/arena-kit/match_yard.py <floor picture> <picture round it> <floor out.png> <round it out.png>      (numpy, scipy, pillow)
# then import.mjs --kind floor and --kind around, and pack.mjs.
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
W, H = 1024, 2048
SIDE, FAR, NEAR, BOARD = 70, 165, 115, 800          # js/arena-kit.js AROUND
U = W / (400 + 2 * SIDE)                            # the picture round it: pixels to a board unit
rng = np.random.default_rng(7)
L = np.array([.299, .587, .114], np.float32)
blur = lambda a, s: nd.gaussian_filter(a, (s, s, 0) if a.ndim == 3 else s, mode='reflect')
def load(p, w, h): return np.asarray(Image.open(p).convert('RGB').resize((w, h), Image.LANCZOS)).astype(np.float32)
def ramp(x, a, b): return np.clip((x - a) / (b - a), 0, 1)
def colour(a): return blur(a.max(2) - a.min(2), 1.2)

def calm(a, lo, hi):
    """the fine detail that is faint goes, what stands out stays: lo, hi = how strong (of 255) is worm, and how strong is drawn"""
    out = blur(a, 4.0); prev = a
    for s, k in ((0.8, 1.0), (1.8, 1.0), (4.0, 0.8)):
        b = blur(a, s); d = prev - b; prev = b
        e = np.sqrt(blur((d @ L) ** 2, 2.2))        # how strong the detail is just here
        m = np.maximum(ramp(np.abs(d @ L), lo * k * 1.6, hi * k * 1.6), ramp(e, hi * k * .8, hi * k * 1.8))
        out = out + d * (0.16 + 0.84 * m)[..., None]
    return out

def grain(h, w, unit):
    """fine concrete: the same size in the arena whatever the picture's scale (unit: pixels to a board unit)"""
    g = np.zeros((h, w), np.float32)
    for size, k in ((0.28, 1.0), (0.7, 0.8), (2.2, 0.6)):
        n = nd.gaussian_filter(rng.standard_normal((h, w)).astype(np.float32), max(0.45, size * unit * .5), mode='wrap'); g += n / n.std() * k
    return g / g.std()

# ---------- the floor: the owner's, only calmer in its grain ----------
F = load(sys.argv[1], W, H)
paintF = ramp(colour(F) - 34, 14, 44)               # (its concrete is blue-grey: about 34 of colour in it)
k = np.clip(paintF * 1.2, 0, 1)[..., None]
f = F * k + (F * .62 + calm(F, 4, 13) * .38) * (1 - k)             # (its paint is left alone; on the bare concrete the worms are only softened)
f += grain(H, W, W / 400)[..., None] * 2.6 * (1 - k)
Image.fromarray(np.clip(f, 0, 255).astype(np.uint8)).save(sys.argv[3])
bare = np.median(F[int(H * .3):int(H * .7), int(W * .3):int(W * .6)].reshape(-1, 3), 0)

# ---------- round it ----------
# the part a phone shows, filled by the whole picture, so nothing painted is off the screen; past it, mirrored
x0, x1, y0, y1 = [round(v * U) for v in (SIDE - 34, SIDE + 434, FAR - 142, FAR + BOARD + 86)]
p = load(sys.argv[2], x1 - x0, y1 - y0)
A = np.pad(p, ((y0, H - y1), (x0, W - x1), (0, 0)), mode='reflect')
base = np.median(p[int(H * .3):int(H * .6), 250:600].reshape(-1, 3), 0)
speck = ramp(colour(A) - 16, 10, 34)
c = calm(A, 5, 16)
lum = (c @ L); lum0 = lum - blur(lum, 120) * .55 - np.median(lum) * .45      # its light and dark, its scratches and cracks
DARK = 0.9
TONE = np.array([1.16, 1.0, .915], np.float32)           # (the game's light on this darker ground turns it bluer than the floor: taken back here)
yard = bare * TONE * DARK * (1 + lum0[..., None] / max(40., base @ L) * .95)
hue = A - (A @ L)[..., None]; hue = hue / np.maximum(1, np.abs(hue).max(2, keepdims=True))
PAINTS = np.array([[255, 0, 190], [0, 226, 220], [196, 250, 0], [118, 0, 240]], np.float32)      # the floor's
ph = PAINTS - (PAINTS @ L)[:, None]; ph = ph / np.abs(ph).max(1, keepdims=True)
near = np.argmax(blur(hue, 2.0) @ ph.T, 2)
yard = yard * (1 - speck[..., None] * .92) + PAINTS[near] * .8 * speck[..., None] * .92

# the floor's paint carried on: the floor as it lies in this picture, mirrored outward over its edges
fx0, fx1, fy0, fy1 = round(SIDE * U), round((SIDE + 400) * U), round(FAR * U), round((FAR + BOARD) * U)
small = np.asarray(Image.fromarray(np.clip(f, 0, 255).astype(np.uint8)).resize((fx1 - fx0, fy1 - fy0), Image.LANCZOS)).astype(np.float32)
M = np.pad(small, ((fy0, H - fy1), (fx0, W - fx1), (0, 0)), mode='symmetric')
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
d = np.hypot(np.maximum(0, np.maximum(fx0 - xx, xx - fx1)), np.maximum(0, np.maximum(fy0 - yy, yy - fy1))) / U     # board units from the playfield
painted = ramp(colour(M) - 34, 30, 70)
# a thin mist of it on the concrete by the railing, then splats: a blob and its drops thrown about it, each splat one colour, the colour
# the floor has at the railing there; many and close at the railing, few further out
mist = (nd.gaussian_filter(painted, 5) * (1 - ramp(d, 6, 46)) ** 1.4 * .3 * (.55 + .45 * ramp(nd.gaussian_filter(rng.standard_normal((H, W)), 1.1) * 4, -1, 1.2)))[..., None]
soft = blur(M * painted[..., None], 5) / np.maximum(.02, nd.gaussian_filter(painted, 5))[..., None]
yard = yard * (1 - mist) + soft * .85 * mist
drops = np.zeros((H, W), np.float32); tint = np.zeros((H, W, 3), np.float32)
def dot(x, y, r, col):
    a, b, n = int(x), int(y), int(r * 1.8) + 3
    u0, u1, v0, v1 = max(0, a - n), min(W, a + n + 1), max(0, b - n), min(H, b + n + 1)
    if u1 <= u0 or v1 <= v0: return
    X, Y = xx[v0:v1, u0:u1] - x, yy[v0:v1, u0:u1] - y; t = np.arctan2(Y, X); w = rng.uniform(0, 6.28, 4); q = min(1., r / 5)
    edge = r * (1 + q * (.17 * np.sin(3 * t + w[0]) + .13 * np.sin(5 * t + w[1]) + .10 * np.sin(9 * t + w[2]) + .07 * np.sin(14 * t + w[3])))
    c = np.clip(edge - np.hypot(X, Y) + .5, 0, 1) * min(1, r / .8); o = c > drops[v0:v1, u0:u1]
    drops[v0:v1, u0:u1][o] = c[o]; tint[v0:v1, u0:u1][o] = col
put = 0
while put < 300:
    x, y = rng.uniform(x0, x1), rng.uniform(y0, y1); a, b = int(x), int(y); far = d[b, a]
    if not 6 < far < 84 or painted[b, a] < .7 or rng.random() > (1 - far / 92) ** 1.5: continue
    col = np.median(M[max(0, b - 3):b + 4, max(0, a - 3):a + 4].reshape(-1, 3), 0); put += 1
    if col.max() < 120: continue                       # (not the black outlines)
    r = rng.uniform(1.5, 7.5) * (1.1 - far / 140); dot(x, y, r, col); way = rng.uniform(0, 6.28)
    for _ in range(int(10 + r * 7)):
        t = way + rng.normal(0, 1.1); e = r + rng.exponential(r * 1.9 + 5); dot(x + np.cos(t) * e, y + np.sin(t) * e, max(.55, r * .42 * rng.random() ** 2.2), col)
m = (drops * .94)[..., None]
yard = yard * (1 - m) + tint * .9 * m
yard += grain(H, W, U)[..., None] * 3.0
Image.fromarray(np.clip(yard, 0, 255).astype(np.uint8)).save(sys.argv[4])
print('concrete: floor', bare.round(), 'round it was', base.round(), 'is', np.median(yard[900:1100, 400:600].reshape(-1, 3), 0).round())
