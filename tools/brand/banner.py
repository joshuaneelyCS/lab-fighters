# The YouTube banner (2560x1440): the game's logo between two of its robots squaring up, in a dark lab lit by neon.
# Kept clean on purpose (the owner, 2026-12-21: the first one was "too cluttery", "fuzzy", the logo hard to see): few things,
# colour from coloured light rather than a bright wash, no soft halos or grain, and the logo always on a dark patch.
# Everything that matters sits in YouTube's strip (y 508-931; a computer shows all 2560 wide, a phone the middle 1546);
# the rest is seen only on a TV. Run by tools/brand/make-banner.sh, which renders the robots and the logo into <work dir>:
#   python tools/brand/banner.py <work dir> <out.png> [opponent's skin, default toxic] [--guides]   (numpy, pillow, scipy)
import sys, os, math, json, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

W, H = 2560, 1440
CX = 1280
STRIP = (508, 931)
# One camera for the whole picture, the one the robots are drawn with (banner-robots.json): level, at a robot's knee height
CAM = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'banner-robots.json')))[0]
PPU = 11.0                  # pixels per model unit where the robots stand (a robot is 50 tall)
GROUND = 1100               # the floor under the robots' middles: below the strip, so a computer shows them from the knees up
WALLB = 40                  # the wall stands this far behind them (model units)
FOC = PPU * CAM['far']      # the camera's focal length in pixels
HZ = GROUND - CAM['high'] * PPU                                          # the horizon, at the camera's height
FLOOR = round(HZ + CAM['high'] * FOC / (CAM['far'] + WALLB))             # where the wall meets the floor, behind both robots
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

# ---------------------------------------------------------------- 3. the floor: polished dark tiles that mirror the wall
# (the owner, 2026-12-21: from far away it "looks like a black line"; it should read as the glossy floor it is)
n = H - FLOOR
refl = img[FLOOR - 1::-1][:n].copy()                                  # a level camera: the wall's mirror image is the wall turned over
dep = (np.arange(n, dtype=np.float32) / n)[:, None, None]
mix = np.clip(dep * 1.6, 0, 1)
mirror = blur(refl, 1.0) * (1 - mix) + blur(refl, 10) * mix          # sharp by the wall, softer nearer us
fres = 0.66 - 0.40 * dep ** 0.8                                       # it mirrors most where you look along it
fy, fx = yy[FLOOR:], xx[FLOOR:]
def streak(x, col, k):                                                # a light's reflection, stretched down the floor
    return np.exp(-((fx - x) / 240) ** 2 - ((fy - FLOOR) / 560) ** 2)[..., None] * col * k
floor = hexc('0b0424') * (1 - dep * 0.3) + streak(560, MAG, 0.30) + streak(2000, CYAN, 0.24) + streak(CX, PURP, 0.14)
# tile seams in the same perspective as the robots: 16-unit tiles, seen from the camera's height
Z = CAM['high'] * FOC / (fy - HZ); X = (fx - CX) * Z / FOC; T = 16.0
du = np.abs(X - np.round(X / T) * T) * FOC / Z
dv = np.abs(Z - np.round(Z / T) * T) * CAM['high'] * FOC / Z ** 2
seam = np.clip(1.3 - np.minimum(du, dv) / 1.1, 0, 1) * np.clip(0.45 + (fy - FLOOR) / 160, 0, 1)
lip = np.clip(1.3 - np.abs(dv - 2.2) / 1.0, 0, 1) * (1 - seam) * (np.round(Z / T) * T > Z)   # each tile's far edge catches light
img[FLOOR:] = (floor + mirror * fres) * (1 - seam[..., None] * 0.5) + lip[..., None] * (floor + hexc('3a1a70')) * 0.5
img[FLOOR - 1:FLOOR + 2] += hexc('ff9ae8') * 0.35
img[FLOOR:] += np.exp(-((fy - FLOOR) / 10))[..., None] * hexc('ff7ae0') * 0.18 * np.exp(-((fx - CX) / 1500) ** 2)[..., None]

# ---------------------------------------------------------------- 4. the robots, standing on it: contact shadows, then their reflections
# Each robot comes with its own mirror image in the floor (robots.mjs, up -1), drawn in the same frame, so every sole meets its
# reflection exactly; both are drawn to one scale, the floor under the robot's middle at GROUND.
K = PPU * (CAM['z1'] - CAM['z0']) / CAM['h']                         # source pixels to banner pixels
COL0 = -CAM['x0'] / (CAM['x1'] - CAM['x0']) * CAM['w']; ROW0 = CAM['z1'] / (CAM['z1'] - CAM['z0']) * CAM['h']
def lay(arr, x):                                                      # a picture in the robots' frame, put in the banner
    im = Image.fromarray(arr) if isinstance(arr, np.ndarray) else arr
    im = im.resize((round(im.width * K), round(im.height * K)), Image.LANCZOS)
    x0, y0 = round(x - COL0 * K), round(GROUND - ROW0 * K)
    big = Image.new(im.mode, (W, H), 0); big.paste(im, (x0, y0)); return np.asarray(big).astype(np.float32) / 255
def shadows(a, r):                                                    # where the soles touch, in the robots' frame
    hgt = r.shape[0]; foot = np.zeros(r.shape, np.float32); lift = []
    for c in range(a.shape[1]):
        if not (a[:, c] > 0.5).any() or not (r[:, c] > 0.5).any(): continue
        b = a.shape[0] - 1 - np.argmax(a[::-1, c] > 0.5); t = np.argmax(r[:, c] > 0.5); lift.append(t - b)
        if t - b <= 6: foot[min(t, b) - 2:b + 3, c] = 1               # this column stands on the floor
    tight = ndimage.gaussian_filter(foot, (3, 6))                     # right at the sole
    soft = ndimage.gaussian_filter(foot, (12, 46)); soft /= max(soft.max(), 1e-6)   # the light the foot keeps off around it
    body = np.exp(-(((np.arange(a.shape[1]) - COL0) / 170) ** 2)[None, :] - (((np.arange(hgt) - ROW0) / 22) ** 2)[:, None])
    return np.clip(tight * 2.2, 0, 1), np.clip(soft * 1.3, 0, 1), body.astype(np.float32), min(lift) if lift else 0
BOTS = [('L-classic', 690), (f'R-{opp}', 1862)]
boxes = []
for f, x in BOTS:
    src = Image.open(os.path.join(WORK, 'robots', f + '.png')).convert('RGBA')
    rsrc = Image.open(os.path.join(WORK, 'robots', f + '-refl.png')).convert('RGBA')
    tight, soft, body, lift = shadows(np.asarray(src)[..., 3] / 255, np.asarray(rsrc)[..., 3] / 255)
    if lift > 6: print(f'WARNING: {f} stands {lift} px off the floor: give it a drop in banner-robots.json')
    T_, S_, B_ = (lay((m * 255).astype(np.uint8), x) for m in (tight, soft, body))
    img *= (1 - (T_ * 0.9 + S_ * 0.62 + B_ * 0.4).clip(0, 0.94))[..., None]
    R4 = lay(rsrc, x); ra = R4[..., 3]; rp = R4[..., :3] * ra[..., None]  # premultiplied, so blurring keeps its edges clean
    far_ = np.clip((yy - GROUND) / 260, 0, 1)[..., None]
    rp = rp * (1 - far_) + blur(rp, 4) * far_; ra = ra * (1 - far_[..., 0]) + blur(ra, 4) * far_[..., 0]
    k = 0.55 * np.clip(1 - (yy - GROUND + 20) / 470, 0, 1) ** 1.3 * (yy >= FLOOR)
    rp *= (1 - np.maximum(T_ * 0.75, S_ * 0.35))[..., None]                                   # the soles' edges, where they meet the floor, are in shade
    img = img * (1 - (ra * k)[..., None]) + rp * k[..., None]
    A4 = lay(src, x); a = A4[..., 3]; rgb = A4[..., :3] * (1 - T_ * 0.55)[..., None]
    over(img, rgb, a)
    ys, xs = np.where(a > 0.5); boxes.append((xs.min(), ys.min(), xs.max(), ys.max()))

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
