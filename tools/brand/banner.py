# The YouTube banner (2560x1440): the game's logo between two of its robots squaring up, in a dark lab lit by neon.
# Kept clean on purpose (the owner, 2026-12-21: the first one was "too cluttery", "fuzzy", the logo hard to see): few things,
# colour from coloured light rather than a bright wash, no soft halos or grain, and the logo always on a dark patch.
# Everything that matters sits in YouTube's strip (y 508-931; a computer shows all 2560 wide, a phone the middle 1546);
# the rest is seen only on a TV. Run by tools/brand/make-banner.sh, which renders the robots and the logo into <work dir>:
#   python tools/brand/banner.py <work dir> <out.png> [opponent's skin, default toxic] [--guides]   (numpy, pillow, scipy)
import sys, os, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

W, H = 2560, 1440
CX = 1280
STRIP = (508, 931)
FLOOR = 1088                # the robots' feet: below the strip, so a computer shows them from the knees up
WORK, out_p = sys.argv[1], sys.argv[2]
opp = sys.argv[3] if len(sys.argv) > 3 and not sys.argv[3].startswith('--') else 'toxic'
GUIDES = '--guides' in sys.argv

def hexc(h): h = h.lstrip('#'); return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32) / 255
MAG, CYAN, LIME, PURP, BLUE = map(hexc, ['ff2bd6', '1fd2ff', 'c6ff2e', '9370ff', '2f6bff'])
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

def blur(a, s):
    if s <= 0: return a
    if s < 12: return ndimage.gaussian_filter(a, (s, s) + (0,) * (a.ndim - 2))
    f = s / 6; h, w = a.shape[:2]
    small = ndimage.zoom(a, (1 / f, 1 / f) + (1,) * (a.ndim - 2), order=1)
    small = ndimage.gaussian_filter(small, (6, 6) + (0,) * (a.ndim - 2))
    return ndimage.zoom(small, (h / small.shape[0], w / small.shape[1]) + (1,) * (a.ndim - 2), order=1)[:h, :w]

def over(dst, rgb, a):
    a = a[..., None] if a.ndim == 2 else a
    dst *= (1 - a); dst += rgb * a

def light(x, y, sx, sy, col, k):                    # a soft pool of coloured light
    return np.exp(-(((xx - x) / sx) ** 2 + ((yy - y) / sy) ** 2))[..., None] * col * k

# ---------------------------------------------------------------- 1. the lab wall: deep violet, two neon lights high up
img = np.zeros((H, W, 3), np.float32)
v = np.clip(yy / FLOOR, 0, 1)[..., None]
img[:] = hexc('0c0526') * (1 - v) + hexc('241058') * v
img += light(560, 260, 820, 620, MAG, 0.62)          # magenta behind the hero
img += light(2000, 260, 820, 620, CYAN, 0.48)        # cyan behind the opponent
img += light(CX, 740, 900, 360, PURP, 0.30)          # the logo's own soft violet
img += light(CX, FLOOR, 1400, 120, hexc('ff5fd0'), 0.25)

# hex tiles (the cards' and cooldowns' shape): crisp seams that catch whatever light falls on them
R = 62.0; rin = R * math.sqrt(3) / 2
def hexgrid(x, y, R=R):
    q = (math.sqrt(3) / 3 * x - y / 3) / R; r = (2 / 3 * y) / R; s = -q - r
    rq, rr, rs = np.round(q), np.round(r), np.round(s)
    dq, dr, ds = np.abs(rq - q), np.abs(rr - r), np.abs(rs - s)
    m1 = (dq > dr) & (dq > ds); m2 = ~m1 & (dr > ds)
    rq = np.where(m1, -rr - rs, rq); rr = np.where(m2, -rq - rs, rr)
    return rq, rr, x - R * math.sqrt(3) * (rq + rr / 2), y - R * 1.5 * rr
cq, cr, lx, ly = hexgrid(xx - CX, yy - 720)
edge = rin - np.maximum(np.abs(lx), 0.5 * np.abs(lx) + math.sqrt(3) / 2 * np.abs(ly))
seam = np.clip(1.4 - edge / 1.4, 0, 1)
bevel = np.clip(1 - edge / 8, 0, 1) * (1 - seam)
cellrand = (np.sin(cq * 12.9898 + cr * 78.233) * 43758.5453) % 1
lum = img.copy()
img *= (0.94 + 0.08 * cellrand[..., None])
fadeh = np.clip(lum.mean(-1) / 0.35, 0.25, 1)[..., None]
img *= (1 - seam[..., None] * 0.32 * fadeh)          # the gaps are a little darker...
img += (bevel * np.clip(-ly / (np.abs(ly) + 4), 0, 1))[..., None] * lum * 0.35   # ...the tiles' top edges catch the light
wall = (yy < FLOOR)[..., None]
img = np.where(wall, img, 0)

# ---------------------------------------------------------------- 2. two spray-paint splashes, one behind each robot
def splat_mask(Rr, theta, seed):
    g = np.random.default_rng(seed); S = 3; pad = int(Rr * 2.6); w = h = pad * 2
    im = Image.new('L', (w * S, h * S), 0); d = ImageDraw.Draw(im)
    N = 900; th = np.linspace(0, 2 * np.pi, N, endpoint=False); rad = np.ones(N) * Rr * 0.5
    for k in range(2, 12): rad += Rr * 0.08 / k ** 0.8 * np.sin(k * th + g.uniform(0, 6.28))
    tips = []
    for _ in range(g.integers(18, 28)):
        a0 = theta + g.normal(0, 1.1) if g.random() < 0.7 else g.uniform(0, 6.28)
        wdt = g.uniform(0.025, 0.06); ht = Rr * g.uniform(0.08, 0.42)
        rad += ht * np.exp(-(np.abs(np.angle(np.exp(1j * (th - a0)))) / wdt) ** 1.3)
        tips.append((a0, np.interp(a0 % (2 * np.pi), th, rad), wdt))
    d.polygon([((pad + math.cos(a) * q) * S, (pad + math.sin(a) * q) * S) for a, q in zip(th, rad)], fill=255)
    for a0, q, wdt in tips:
        rb = max(2, q * wdt * g.uniform(0.8, 1.3))
        for j in range(1 + g.integers(0, 3)):
            q2 = q + (0 if j == 0 else rb * (2 + j * g.uniform(1.5, 3))); r2 = rb * (1 if j == 0 else g.uniform(0.35, 0.7) * 0.8 ** j)
            px, py = pad + math.cos(a0) * q2, pad + math.sin(a0) * q2
            if r2 < pad and 0 < px < w and 0 < py < h: d.ellipse([(px - r2) * S, (py - r2) * S, (px + r2) * S, (py + r2) * S], fill=255)
    for _ in range(g.integers(50, 80)):                # drops flung out round it
        a0 = theta + g.normal(0, 1.2); dist = Rr * (0.75 + g.exponential(0.45)); r2 = Rr * g.uniform(0.01, 0.045) * max(0.3, 1.3 - dist / Rr / 2)
        px, py = pad + math.cos(a0) * dist, pad + math.sin(a0) * dist
        if r2 < pad and 0 < px - r2 and px + r2 < w and 0 < py - r2 and py + r2 < h: d.ellipse([(px - r2) * S, (py - r2) * S, (px + r2) * S, (py + r2) * S], fill=255)
    for _ in range(g.integers(2, 4)):                  # drips
        a0 = g.uniform(0.6, 2.5); q = np.interp(a0, th, rad) * 0.85; x0, y0 = pad + math.cos(a0) * q, pad + math.sin(a0) * q
        L = min(h - 4 - y0, Rr * g.uniform(0.3, 0.9)); wd = Rr * g.uniform(0.016, 0.03)
        if L > 6:
            d.polygon([((x0 - wd) * S, y0 * S), ((x0 + wd) * S, y0 * S), ((x0 + wd * .6) * S, (y0 + L) * S), ((x0 - wd * .6) * S, (y0 + L) * S)], fill=255)
            d.ellipse([(x0 - wd * 1.1) * S, (y0 + L - wd * 1.2) * S, (x0 + wd * 1.1) * S, (y0 + L + wd) * S], fill=255)
    return np.asarray(im.resize((w, h), Image.LANCZOS)).astype(np.float32) / 255, pad

def splat(x, y, Rr, col, op, seed, theta):
    m, pad = splat_mask(Rr, theta, seed); a = np.zeros((H, W), np.float32)
    x0, y0 = int(x - pad), int(y - pad); xa, ya, xb, yb = max(0, x0), max(0, y0), min(W, x0 + m.shape[1]), min(H, y0 + m.shape[0])
    a[ya:yb, xa:xb] = m[ya - y0:yb - y0, xa - x0:xb - x0]
    a *= (yy < FLOOR)
    shade = (0.72 + 0.4 * np.exp(-(((xx - x) / (Rr * 1.6)) ** 2 + ((yy - y + Rr * .3) / (Rr * 1.6)) ** 2)))[..., None]
    over(img, col * shade, a * op)
splat(560, 560, 300, CYAN, 0.92, 21, math.pi * 1.15)
splat(2000, 560, 300, MAG, 0.92, 34, -math.pi * 0.15)

# ---------------------------------------------------------------- helpers to place pictures
def load(p):
    im = Image.open(os.path.join(WORK, p)).convert('RGBA'); return im.crop(im.getbbox())
def place(im, cx, y, height, anchor='b'):
    k = height / im.height; im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    x0 = round(cx - im.width / 2); y0 = round(y - im.height) if anchor == 'b' else round(y - im.height / 2)
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); lay.paste(im, (x0, y0)); A = np.asarray(lay).astype(np.float32) / 255
    return A[..., :3], A[..., 3], (x0, y0, x0 + im.width, y0 + im.height)
def unpremul(rgb, a): return np.where(a[..., None] > 0, rgb, 0)

# ---------------------------------------------------------------- 3. the floor: glossy, dark, mirroring the wall
refl = img[FLOOR - 1::-1][:H - FLOOR]
dep = (np.arange(H - FLOOR, dtype=np.float32) / (H - FLOOR))[:, None, None]
img[FLOOR:] = hexc('0a0420') + refl * 0.30 * (1 - dep) ** 2
img[FLOOR - 1:FLOOR + 1] += hexc('ff9ae8') * 0.25

# ---------------------------------------------------------------- 4. the robots, squaring up, with their reflections
BH = 566
robots = [('L-classic.png', 690, BH), (f'R-{opp}.png', 1862, BH * 0.99)]
boxes = []
for f, x, hgt in robots:
    rgb, a, box = place(load('robots/' + f), x, FLOOR + 8, hgt); boxes.append(box)
    cxs = (box[0] + box[2]) / 2
    sh = np.exp(-(((xx - cxs) / ((box[2] - box[0]) * 0.5)) ** 2 + ((yy - FLOOR - 2) / 9) ** 2)); img *= (1 - sh[..., None] * 0.75)
    fl = rgb[::-1]; fa = a[::-1]; shift = 2 * (FLOOR + 8) - H                 # mirrored about the feet
    rr_, ra = np.roll(fl, shift, 0), np.roll(fa, shift, 0)
    k = np.clip(1 - (yy - FLOOR) / 260, 0, 1) ** 1.6 * 0.28 * (yy >= FLOOR)
    over(img, unpremul(rr_, ra), ra * k)
    over(img, unpremul(rgb, a), a)

# ---------------------------------------------------------------- 5. the logo, big, on a dark patch so every letter reads
logo = load('logo.png')
lrgb, la, lbox = place(logo, CX, 722, 396, anchor='c')
solid = ndimage.binary_dilation(la > 0.35, iterations=10).astype(np.float32)
plate = blur(solid, 18)
img *= (1 - plate[..., None] * 0.72)                                   # a deep shadow under it
glow = np.clip(blur(solid, 60) - plate, 0, 1)                           # the light spills out from behind it
img += glow[..., None] * (LIME * 0.35 + hexc('ffffff') * 0.15)
sh = np.roll(la, (10, 6), (0, 1)); img *= (1 - blur(sh, 4)[..., None] * 0.6)
over(img, unpremul(lrgb, la), la)

# ---------------------------------------------------------------- 6. finish: a gentle vignette, a touch of punch, crisp
vig = 1 - 0.30 * np.clip(np.hypot((xx - CX) / W, (yy - 720) / H) * 2 - 0.55, 0, 1) ** 1.3
img *= vig[..., None]
g = img.mean(-1, keepdims=True); img = g + (img - g) * 1.08
out = Image.fromarray((np.clip(img, 0, 1) * 255 + 0.5).astype(np.uint8))
out = out.filter(ImageFilter.UnsharpMask(radius=1.2, percent=45, threshold=2))
if GUIDES:
    d = ImageDraw.Draw(out)
    d.rectangle([0, STRIP[0], W - 1, STRIP[1]], outline=(255, 255, 0), width=3)       # a computer: the whole width, 423 tall
    d.rectangle([507, STRIP[0], 2053, STRIP[1]], outline=(0, 255, 255), width=3)    # every phone: 1546 x 423
out.save(out_p)
print('saved', out_p, 'logo', lbox, 'robots', boxes)
