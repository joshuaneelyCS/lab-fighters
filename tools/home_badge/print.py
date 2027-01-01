# What is printed and sprayed on the researcher badge (tools/home_badge/badge.py): the game's logo between two lines, the hazard tape
# under the name, and the paint. Flat art at 14 px to a unit (1 unit = 1 px of the badge at its drawn size, badge.py: W x H), so its
# edges are sharp at any size it is shown.
#   python tools/home_badge/print.py <out dir> [clearance 1-10] [index.html]       (numpy, pillow, scipy; looks.py: how each clearance's looks)
# Writes print.png (colour, and how much of it: the alpha) and paint.png (how thick the paint lies: the gloss and the bump).
import sys, re, io, os, base64
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter
from looks import look
OUT = sys.argv[1]; N = int(sys.argv[2]) if len(sys.argv) > 2 else 1; L = look(N); HTML = sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'index.html')
W, H, K = 236, 66, 14                                              # (as in badge.py)
w, h = W * K, H * K
VIOLET, LIME, INK, AMBER = (139, 92, 255), (178, 240, 22), (20, 16, 43), (255, 196, 0)
DARK = L['face'] == 'dark'; C1 = tuple(int(L['c'][i:i + 2], 16) for i in (1, 3, 5)); LINES = (196, 204, 226) if DARK else INK
if N > 1: VIOLET, AMBER = C1, C1                                   # (the big splash and the tape in the clearance's colour; the first has the logo's violet, and amber)
if N == 6: LIME = (139, 92, 255)                                   # (lime on lime: the logo's other colour)
col = np.zeros((h, w, 3), np.float32); al = np.zeros((h, w), np.float32); wet = np.zeros((h, w), np.float32)
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); X, Y = (xx + .5) / K, (yy + .5) / K      # in units, y down

def lay(a, c, paint=0.0):                                         # a: how much of it, 0..1, over what is there
    global col, al, wet
    c = np.asarray(c, np.float32); o = a + al * (1 - a); k = np.where(o > 0, a / np.maximum(o, 1e-6), 0)[..., None]
    col = col * (1 - k) + c * k; al = o; wet = np.maximum(wet * (1 - a), a * paint)
def near(x0, x1, y0, y1):                                          # the part of the picture round there (in units): a drop is only worked out where it lies
    return slice(max(0, int(y0 * K)), max(0, min(h, int(y1 * K) + 2))), slice(max(0, int(x0 * K)), max(0, min(w, int(x1 * K) + 2)))
def edge(d): return np.clip(.5 - d * K, 0, 1)                      # a shape's edge, one pixel wide; d: how far outside it, in units

# ---- paint: blobs run together where they meet, a burst of drops thrown out from the middle, and what ran down before it dried
def splat(cx, cy, r, seed, color, drips=(), drops=70, far=2.6, squash=1.0):
    g = np.random.default_rng(seed); f = np.zeros((h, w), np.float32)
    def ball(x, y, q, k=1.0, sq=squash):
        R = 3.2 * q; b = near(x - R, x + R, y - R * max(sq, .1), y + R * max(sq, .1)); f[b] += k * np.exp(-(((X[b] - x) / q) ** 2 + ((Y[b] - y) / (q * sq)) ** 2) * 2.2)
    ball(cx, cy, r * .9, 1.6)
    for i in range(22): a = g.uniform(0, 2 * np.pi); q = r * g.uniform(.62, 1.04); ball(cx + np.cos(a) * q, cy + np.sin(a) * q * squash, r * g.uniform(.10, .27), 1.0)
    for x, y1, q in drips:                                         # what ran: wide where it leaves the paint, a thin neck, and a full round drop at its end
        for t in np.linspace(0, 1, 60): yv = cy + (y1 - cy) * t; ball(x, yv, q * (1.5 - .62 * t ** .5), .62, 1.0)
        ball(x, y1, q * 1.75, 1.1, 1.15)
    d = np.clip((f - .5) * 2.4 * K / 3 / max(r / 8, 1) + .5, 0, 1)
    for i in range(drops):                                         # drops: the farther, the smaller, and drawn out the way they flew
        a = g.uniform(0, 2 * np.pi); t = g.random() ** 1.35; q = r * (1.02 + (far - 1) * t); s = max(.13, r * .085 * g.random() ** 1.9 * (1.3 - t) + .12)
        px, py = cx + np.cos(a) * q, cy + np.sin(a) * q * (squash + .12); R = 1.8 * s + .3; b = near(px - R, px + R, py - R, py + R); u = (X[b] - px) * np.cos(a) + (Y[b] - py) * np.sin(a); v = -(X[b] - px) * np.sin(a) + (Y[b] - py) * np.cos(a)
        d[b] = np.maximum(d[b], edge(np.sqrt((u / g.uniform(1.0, 1.7)) ** 2 + v ** 2) - s))
    lay(d, color, 1.0)

# ---- faintly over the whole face, under everything: each clearance's own ground
def ground(kind):
    a = np.zeros((h, w), np.float32)
    if kind == 'hex':                                              # a honeycomb, as the cards' slots are
        s = 5.2; q = np.stack([X / (s * 1.732), Y / (s * 1.5)]); best = np.full((h, w), 9e9, np.float32); two = best.copy()
        r0 = np.round(Y / (s * 1.5))
        for dr in (-1, 0, 1):
            r = r0 + dr; off = np.where(r % 2 == 0, 0, s * .866); cx0 = np.round((X - off) / (s * 1.732)) * s * 1.732 + off
            for dx in (-1, 0, 1): d = np.hypot(X - cx0 - dx * s * 1.732, Y - r * s * 1.5); two = np.where(d < best, best, np.minimum(two, d)); best = np.minimum(best, d)
        a = edge((two - best) / 2 - .16) * (.10 + .30 * np.clip((X - 90) / 150, 0, 1))
    elif kind == 'cracks':                                         # hot cracks, as in cooling metal: brighter toward the splash
        g = np.random.default_rng(4); d0, d1 = np.full((h, w), 9e9, np.float32), np.full((h, w), 9e9, np.float32)
        for x, y in zip(g.uniform(-10, W + 10, 90), g.uniform(-8, H + 8, 90)): q = np.hypot(X - x, Y - y); d1 = np.where(q < d0, d0, np.minimum(d1, q)); d0 = np.minimum(d0, q)
        a = edge((d1 - d0) / 2 - .17) * (.08 + .55 * np.clip((X - 80) / 150, 0, 1) ** 1.4)
    elif kind == 'stars':                                          # far stars, and a ring of light round nothing
        g = np.random.default_rng(9)
        for _ in range(210): x, y, r = g.uniform(0, W), g.uniform(0, H), .12 + .42 * g.random() ** 4; b = near(x - 1, x + 1, y - 1, y + 1); a[b] = np.maximum(a[b], edge(np.hypot(X[b] - x, Y[b] - y) - r) * g.uniform(.35, .95))
        d = np.hypot((X - 196), (Y - 30) * 1.9); a = np.maximum(a, np.exp(-((d - 24) / 2.0) ** 2) * .24 + np.exp(-((d - 24) / 7.0) ** 2) * .10)
    elif kind == 'x':                                              # small crosses in rows
        u, v = (X + 3.4 * (np.floor(Y / 6.8) % 2)) % 6.8 - 3.4, Y % 6.8 - 3.4; d = np.minimum(np.abs(u - v), np.abs(u + v)) / 1.4142; a = edge(np.maximum(d - .26, np.maximum(np.abs(u), np.abs(v)) - 1.15)) * (.10 + .30 * np.clip((X - 90) / 150, 0, 1))
    return a
if L['ground']: lay(ground(L['ground']) * (1 - .55 * np.exp(-((Y - 41) / 9) ** 4) * (X > 62)), (225, 232, 255) if L['ground'] == 'stars' else C1)

splat(213, 5.0, 12.5, 5, VIOLET, drips=((203.5, 18.5, .95), (210, 15, .7), (218.4, 25.0, 1.2), (224, 16.5, .8)), drops=130, far=2.5, squash=.60)
splat(228, 60.5, 8.5, 12, LIME, drops=90, far=2.6, squash=.62)
splat(62, 62.5, 8.0, 8, LIME, drops=80, far=2.5, squash=.50)

# ---- the tape under the name: black and amber, its ends cut round
TX0, TX1, TY0, TY1 = 65, 227, 54.2, 60.0
def box(x0, y0, x1, y1, r):
    qx = np.abs(X - (x0 + x1) / 2) - (x1 - x0) / 2 + r; qy = np.abs(Y - (y0 + y1) / 2) - (y1 - y0) / 2 + r
    return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r
tape = edge(box(TX0, TY0, TX1, TY1, 1.6)); s = ((X + (Y - TY0) * 1.0) / 8.1) % 1.0; stripe = np.clip(.5 + (np.abs(s - .5) - .25) * 8.1 * K / 1.4142, 0, 1)[..., None]
tint = np.asarray(AMBER, np.float32) * stripe + np.asarray(INK, np.float32) * (1 - stripe); k = tape[..., None]; col = col * (1 - k) + tint * k; al = tape + al * (1 - tape); wet *= 1 - tape

# ---- the logo, the owner's, its two layers out of the loading screen, between two lines
html = open(HTML, encoding='utf-8').read()
def layer(i):
    m = re.search(r'<[^>]*id="%s"[^>]*>' % i, html).group(0); return Image.open(io.BytesIO(base64.b64decode(re.search(r'base64,([^"]+)"', m).group(1)))).convert('RGBA')
logo = layer('btChem'); logo.alpha_composite(layer('btBadPic')); logo = logo.crop(logo.getbbox())
LH = 23.5; LW = LH * logo.width / logo.height; LX, LY = (TX0 + TX1) / 2 - LW / 2 - 1, 4.2
pic = Image.new('RGBA', (w, h)); q = logo.resize((round(LW * K), round(LH * K)), Image.LANCZOS); pic.paste(q, (round(LX * K), round(LY * K))); p = np.asarray(pic).astype(np.float32)
ly = LY + LH * .66
for x0, x1 in ((TX0, LX - 3.5), (LX + LW + 3.5, 197)): lay(edge(box(x0, ly - .55, x1, ly + .55, .5)) * (1 - p[..., 3] / 255), LINES)
lay(p[..., 3] / 255, p[..., :3])

a8 = lambda a: np.clip(np.round(a), 0, 255).astype(np.uint8)
close = [gaussian_filter(col[..., i] * al, 6) / np.maximum(gaussian_filter(al, 6), 1e-4) for i in range(3)]; bled = np.where(al[..., None] > .02, col, np.stack(close, -1))    # (its colour goes on past its edge, so no grey is drawn in)
Image.fromarray(np.dstack([a8(bled), a8(al * 255)]), 'RGBA').save(os.path.join(OUT, 'print.png')); Image.fromarray(a8(gaussian_filter(wet, 3.2) * 255), 'L').save(os.path.join(OUT, 'paint.png'))
print('print', (w, h), 'logo', round(LX, 1), round(LY, 1), round(LW, 1), LH)
