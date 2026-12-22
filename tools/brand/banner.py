# The YouTube banner (2560x1440): the game's own robots, constructs and logo over a chemical reaction in the lab, thrown out
# in the graffiti arena's spray colours. Everything that matters sits in YouTube's strip (y 508-931, all 2560 wide on a
# computer, the middle 1546 on a phone); the rest is seen only on a TV. Run by tools/brand/make-banner.sh, which renders the
# pieces into <work dir> first:
#   python tools/brand/banner.py <work dir> <out.png> [opponent's skin, default toxic] [--guides]   (numpy, pillow, scipy)
import sys, os, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

W, H = 2560, 1440
CX, CY = 1280, 708          # the reaction's centre, behind the logo
FLOOR = 932                 # where the wall meets the floor (the robots' feet)
rng = np.random.default_rng(7)
WORK, out_p = sys.argv[1], sys.argv[2]; opp = sys.argv[3] if len(sys.argv) > 3 and not sys.argv[3].startswith('--') else 'toxic'
GUIDES = '--guides' in sys.argv

def hexc(h): h = h.lstrip('#'); return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32) / 255
MAG, PINK, CYAN, LIME, BLUE, PURP, YEL, ORNG = map(hexc, ['ff2bd6', 'ff3d8b', '22e6ff', 'c6ff2e', '3d6bff', '9370ff', 'ffe13c', 'ff8a2a'])

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)

def blur(a, s):
    if s <= 0: return a
    if s < 10: return ndimage.gaussian_filter(a, (s, s) + (0,) * (a.ndim - 2))
    f = s / 5; h, w = a.shape[:2]; sh = (max(1, int(h / f)), max(1, int(w / f)))
    small = ndimage.zoom(a, (sh[0] / h, sh[1] / w) + (1,) * (a.ndim - 2), order=1)
    small = ndimage.gaussian_filter(small, (5, 5) + (0,) * (a.ndim - 2))
    return ndimage.zoom(small, (h / small.shape[0], w / small.shape[1]) + (1,) * (a.ndim - 2), order=1)[:h, :w]

def over(dst, rgb, a):
    a = a[..., None] if a.ndim == 2 else a
    dst *= (1 - a); dst += rgb * a

# ---------------------------------------------------------------- 1. the wall: deep violet, lit from the reaction
dx, dy = (xx - CX) / 1.0, (yy - CY) / 0.62
r = np.hypot(dx, dy)
img = np.zeros((H, W, 3), np.float32)
base_far, base_mid, base_near = hexc('12062e'), hexc('3a0f78'), hexc('a2179e')
t = np.clip(r / 1500, 0, 1)
img[:] = base_near * (1 - np.clip(t / 0.45, 0, 1))[..., None] + base_mid * (np.clip(t / 0.45, 0, 1) * (1 - np.clip((t - 0.45) / 0.55, 0, 1)))[..., None] + base_far * np.clip((t - 0.45) / 0.55, 0, 1)[..., None]
# a cooler side and a warmer side, so it isn't one flat purple
side = np.clip((xx - CX) / 1280, -1, 1)
img += (np.clip(side, 0, 1) ** 1.2)[..., None] * hexc('0b3a8a') * 0.55 * (1 - t[..., None] * 0.4)
img += (np.clip(-side, 0, 1) ** 1.2)[..., None] * hexc('7a0a5a') * 0.45 * (1 - t[..., None] * 0.4)

# hex tiles (the cards' and cooldowns' shape): bevelled, with glowing seams
R = 58.0; rin = R * math.sqrt(3) / 2
def hexgrid(x, y, R=R):
    q = (math.sqrt(3) / 3 * x - y / 3) / R; rr = (2 / 3 * y) / R; s = -q - rr
    rq, rr_, rs = np.round(q), np.round(rr), np.round(s)
    dq, dr, ds = np.abs(rq - q), np.abs(rr_ - rr), np.abs(rs - s)
    m1 = (dq > dr) & (dq > ds); m2 = ~m1 & (dr > ds)
    rq = np.where(m1, -rr_ - rs, rq); rr_ = np.where(m2, -rq - rs, rr_)
    hx = R * math.sqrt(3) * (rq + rr_ / 2); hy = R * 1.5 * rr_
    return rq, rr_, x - hx, y - hy
gx, gy = xx - CX, yy - CY
cq, cr, lx, ly = hexgrid(gx, gy)
qd = np.maximum(np.abs(lx), 0.5 * np.abs(lx) + math.sqrt(3) / 2 * np.abs(ly))
edge = rin - qd                                   # px to the tile's edge
cellrand = (np.sin(cq * 12.9898 + cr * 78.233) * 43758.5453) % 1
seam = np.clip(1 - edge / 2.2, 0, 1)
bevel = np.clip(1 - edge / 9, 0, 1) * (1 - seam)
# the bevel's normal leans away from the tile's centre; light comes from the reaction
nx, ny = lx / (np.hypot(lx, ly) + 1e-3), ly / (np.hypot(lx, ly) + 1e-3)
lxv, lyv = -(gx) / (np.hypot(gx, gy) + 1), -(gy) / (np.hypot(gx, gy) + 1)
lit = np.clip(nx * lxv + ny * lyv, -1, 1)
near = np.exp(-(r / 900) ** 2)
img *= (0.86 + 0.22 * cellrand[..., None] * (1 - near[..., None] * 0.6))
img += (bevel * np.clip(lit, 0, 1))[..., None] * (hexc('ff8fe0') * 0.32 * (0.25 + near[..., None]))
img -= (bevel * np.clip(-lit, 0, 1))[..., None] * 0.10
seamcol = MAG[None, None] * np.clip(1 - side, 0, 1)[..., None] * 0.6 + CYAN[None, None] * np.clip(side + 0.2, 0, 1)[..., None] * 0.6 + PURP * 0.4
glow_seam = seam * (0.35 + 0.65 * np.exp(-(r / 1100) ** 2)) * (0.55 + 0.45 * (cellrand > 0.82))
img += glow_seam[..., None] * seamcol * 0.55
img += blur(glow_seam, 6)[..., None] * seamcol * 0.35
img = np.clip(img, 0, None)

# ---------------------------------------------------------------- 2. the reaction's light: rays, burst
ang = np.arctan2(yy - CY, xx - CX)
rays = np.zeros_like(r)
for k, (f, ph, w) in enumerate([(7, .3, .5), (11, 1.7, .35), (17, 2.9, .3), (23, .9, .2), (5, 2.2, .4)]):
    rays += w * np.clip(np.sin(ang * f + ph), 0, 1) ** 6
rays = rays * np.exp(-(r / 1100) ** 1.5) * np.clip(r / 120, 0, 1)
img += rays[..., None] * hexc('ffb0f0') * 0.42

core = np.exp(-(np.hypot((xx - CX) / 1.0, (yy - CY) / 0.7) / 260) ** 2)
img += core[..., None] * hexc('fff1a8') * 0.55
img += np.exp(-(np.hypot((xx - CX) / 1.0, (yy - CY) / 0.62) / 420) ** 2)[..., None] * hexc('ff9a2a') * 0.30
img += np.exp(-(r / 620) ** 2)[..., None] * hexc('e81fb8') * 0.30
img += np.exp(-(np.hypot((xx - CX) / 1.7, (yy - CY) / 0.5) / 300) ** 2)[..., None] * LIME * 0.35

# ---------------------------------------------------------------- 3. spray paint thrown out by the reaction (on the wall)
def splat_mask(cx, cy, Rr, theta, seed, drips=True):
    g = np.random.default_rng(seed)
    S = 2; pad = int(Rr * 3.2); w = h = pad * 2
    im = Image.new('L', (w * S, h * S), 0); d = ImageDraw.Draw(im)
    N = 220; th = np.linspace(0, 2 * np.pi, N, endpoint=False)
    N = 720; th = np.linspace(0, 2 * np.pi, N, endpoint=False)
    rad = np.ones(N) * Rr * 0.46
    for k in range(2, 12): rad += Rr * 0.09 / k ** 0.8 * np.sin(k * th + g.uniform(0, 6.28))
    tips = []
    for _ in range(g.integers(14, 24)):                # splash arms, mostly flung away from the reaction
        a0 = theta + g.normal(0, 1.0) if g.random() < 0.75 else g.uniform(0, 6.28)
        wdt = g.uniform(0.012, 0.035); ht = Rr * g.uniform(0.15, 1.15) * (1.25 if abs(np.angle(np.exp(1j * (a0 - theta)))) < 0.6 else 0.8)
        dd = np.angle(np.exp(1j * (th - a0))); rad += ht * np.exp(-(np.abs(dd) / wdt) ** 1.3)
        tips.append((a0, np.interp(a0 % (2 * np.pi), th, rad), wdt))
    pts = [((pad + math.cos(a) * q) * S, (pad + math.sin(a) * q) * S) for a, q in zip(th, rad)]
    d.polygon(pts, fill=255)
    for a0, q, wdt in tips:                            # a ball of paint at an arm's end, and a few more flying on
        rb = max(1.5, q * wdt * g.uniform(0.7, 1.3)); px, py = pad + math.cos(a0) * q, pad + math.sin(a0) * q
        if 0 < px < w and 0 < py < h: d.ellipse([(px - rb) * S, (py - rb) * S, (px + rb) * S, (py + rb) * S], fill=255)
        for j in range(g.integers(0, 4)):
            q2 = q + rb * (2 + j * g.uniform(1.5, 3)); r2 = rb * g.uniform(0.3, 0.75) * 0.8 ** j; px, py = pad + math.cos(a0) * q2, pad + math.sin(a0) * q2
            if 0 < px < w and 0 < py < h: d.ellipse([(px - r2) * S, (py - r2) * S, (px + r2) * S, (py + r2) * S], fill=255)
    for _ in range(g.integers(40, 80)):                # droplets
        a0 = theta + g.normal(0, 1.1); dist = Rr * (0.7 + g.exponential(0.6)); rr = Rr * g.uniform(0.008, 0.045) * max(0.3, 1.4 - dist / Rr / 2)
        px, py = pad + math.cos(a0) * dist, pad + math.sin(a0) * dist
        if not (0 < px < w and 0 < py < h): continue
        el = g.uniform(1, 2.6)
        ca, sa = math.cos(a0), math.sin(a0)
        poly = [((px + ca * rr * el * math.cos(u) - sa * rr * math.sin(u)) * S, (py + sa * rr * el * math.cos(u) + ca * rr * math.sin(u)) * S) for u in np.linspace(0, 6.28, 20)]
        d.polygon(poly, fill=255)
    if drips:
        for _ in range(g.integers(2, 5)):
            a0 = g.uniform(0.5, 2.6); q = np.interp(a0, th, rad) * 0.85
            x0, y0 = pad + math.cos(a0) * q, pad + math.sin(a0) * q
            L = min(h - 4 - y0, Rr * g.uniform(0.3, 1.1)); wd = Rr * g.uniform(0.014, 0.032)
            if L < 6: continue
            poly = [((x0 - wd) * S, y0 * S), ((x0 + wd) * S, y0 * S), ((x0 + wd * 0.55) * S, (y0 + L) * S), ((x0 - wd * 0.55) * S, (y0 + L) * S)]
            d.polygon(poly, fill=255)
            d.ellipse([(x0 - wd * 1.05) * S, (y0 + L - wd * 1.2) * S, (x0 + wd * 1.05) * S, (y0 + L + wd * 1.0) * S], fill=255)
    m = np.asarray(im.resize((w, h), Image.LANCZOS)).astype(np.float32) / 255
    # overspray: a soft halo of fine dots
    halo = ndimage.gaussian_filter(m, Rr * 0.22)
    dots = (g.random(m.shape) < 0.20).astype(np.float32)
    m = np.maximum(m, np.clip(halo * 1.6, 0, 1) * dots * 0.8)
    m = np.maximum(m, halo * 0.07)
    return m, int(cx - pad), int(cy - pad)

def paste_mask(dst_a, m, x0, y0):
    h, w = m.shape; xa, ya = max(0, x0), max(0, y0); xb, yb = min(W, x0 + w), min(H, y0 + h)
    if xa >= xb or ya >= yb: return
    dst_a[ya:yb, xa:xb] = np.maximum(dst_a[ya:yb, xa:xb], m[ya - y0:yb - y0, xa - x0:xb - x0])

SPLATS = [  # (x, y, size, colour, opacity)
    (720, 330, 230, MAG, .9), (450, 640, 190, CYAN, .88), (1020, 210, 140, LIME, .9), (270, 300, 160, PURP, .85),
    (1840, 330, 230, CYAN, .9), (2110, 640, 190, MAG, .88), (1550, 200, 140, YEL, .85), (2300, 300, 170, LIME, .88),
    (1290, 95, 110, CYAN, .8), (120, 800, 130, LIME, .85), (2450, 800, 130, PURP, .85), (960, 880, 110, BLUE, .75), (1610, 880, 110, PINK, .75),
    (560, 110, 120, BLUE, .8), (2010, 100, 120, MAG, .8),
]
def fbm(seed, oct=5):
    g = np.random.default_rng(seed); acc = np.zeros((H, W), np.float32); amp = 1; tot = 0
    for o in range(oct):
        n = 6 * 2 ** o; small = g.random((n * H // W + 2, n + 2)).astype(np.float32)
        acc += amp * ndimage.zoom(small, (H / small.shape[0], W / small.shape[1]), order=3)[:H, :W]; tot += amp; amp *= 0.55
    return acc / tot
TEX = fbm(3)
TEX = (TEX - TEX.mean()) / TEX.std()
for i, (sx, sy, sz, col, op) in enumerate(SPLATS):
    a = np.zeros((H, W), np.float32)
    m, x0, y0 = splat_mask(sx, sy, sz, math.atan2(sy - CY, sx - CX), 100 + i)
    paste_mask(a, m, x0, y0)
    a *= (yy < FLOOR + 4)          # paint stays on the wall
    lightk = 0.75 + 0.5 * np.exp(-(np.hypot(xx - CX, (yy - CY) / 0.62) / 900) ** 2)
    tone = (1 + 0.10 * TEX)[..., None]
    over(img, col * lightk[..., None] * tone, a * op * np.clip(0.86 + 0.12 * TEX, 0.6, 1))
    img += blur(a, 14)[..., None] * col * 0.12        # neon paint glows a little

# ---------------------------------------------------------------- helpers to place pictures
def load(p):
    im = Image.open(os.path.join(WORK, p)).convert('RGBA'); return im.crop(im.getbbox())

def put(layer, im, cx, cy, height=None, scale=None, rot=0, flip=False, anchor='c'):
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    k = scale if scale else height / im.height
    im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    if rot: im = im.rotate(rot, Image.BICUBIC, expand=True)
    x0 = round(cx - im.width / 2); y0 = round(cy - im.height / 2) if anchor == 'c' else round(cy - im.height)
    layer.alpha_composite(im, (x0, y0)) if 0 <= x0 and 0 <= y0 and x0 + im.width <= W and y0 + im.height <= H else _paste_clip(layer, im, x0, y0)
    return (x0, y0, x0 + im.width, y0 + im.height)

def _paste_clip(layer, im, x0, y0):
    tmp = Image.new('RGBA', (W, H), (0, 0, 0, 0)); tmp.paste(im, (x0, y0)); layer.alpha_composite(tmp)

def comp_layer(img, layer, glow=None, glow_s=18, glow_k=0.6, shadow=0, shadow_off=(0, 0), trail=None):
    L = np.asarray(layer).astype(np.float32) / 255; a = L[..., 3]; rgb = L[..., :3]
    if shadow:
        sa = blur(np.roll(a, shadow_off, (0, 1)), shadow); img *= (1 - sa[..., None] * 0.65)
    if trail is not None:                            # a smear back toward the reaction
        (tdx, tdy, n, col) = trail; acc = np.zeros_like(a)
        for i in range(1, n + 1):
            acc = np.maximum(acc, np.roll(a, (round(tdy * i), round(tdx * i)), (0, 1)) * (1 - i / (n + 1)) ** 1.5)
        acc = blur(acc, 3) * (1 - a)
        img += acc[..., None] * col * 0.75
    if glow is not None:
        img += (blur(a, glow_s) * (1 - a * 0.7))[..., None] * glow * glow_k
    over(img, rgb / np.maximum(a[..., None], 1e-4) * (a[..., None] > 0), a)

# ---------------------------------------------------------------- 4. the robots, braced either side, on a glossy floor
bots = Image.new('RGBA', (W, H), (0, 0, 0, 0))
BH = 384
lb = put(bots, load('robots/L-classic.png'), 676, FLOOR + 6, height=BH, anchor='b')
rb = put(bots, load(f'robots/R-{opp}.png'), 1900, FLOOR + 6, height=BH * 0.985, anchor='b')
B = np.asarray(bots).astype(np.float32) / 255
ba = B[..., 3]
# rim light: the reaction's colour on the sides facing it
img += (blur(ba, 26) * (1 - ba))[..., None] * hexc('ff7be6') * 0.55
over(img, B[..., :3] / np.maximum(ba[..., None], 1e-4) * (ba[..., None] > 0), ba)
# a flare in the hero's outstretched hand
hand = np.argwhere(ba > 0.5); hand = hand[hand[:, 1] < 1280]; hy, hx = hand[np.argmax(hand[:, 1])]
fr = np.hypot(xx - hx - 4, yy - hy); fa = np.arctan2(yy - hy, xx - hx - 4)
flare = np.exp(-(fr / 22) ** 2) * 1.4 + np.exp(-(fr / 70) ** 2) * 0.5 + (np.abs(np.cos(2 * fa)) ** 60) * np.exp(-(fr / 120)) * 0.9
img += flare[..., None] * (LIME * 0.6 + hexc('ffffff') * 0.5)

# the floor: a glossy dark plate that mirrors the wall and the robots
fl = yy >= FLOOR
refl = img[FLOOR - 1::-1][:H - FLOOR]
depth_t = (np.arange(H - FLOOR, dtype=np.float32) / (H - FLOOR))[:, None, None]
floor = hexc('0e0724') * (0.8 + 0.6 * np.exp(-((xx[FLOOR:] - CX) / 900) ** 2))[..., None]
rf = (blur(refl, 3) * (1 - depth_t) + blur(refl, 18) * depth_t) * (0.32 * (1 - depth_t) ** 2.2)
img[FLOOR:] = floor + rf
HZ = 772; s0 = (FLOOR - HZ) / 22.0
fy, fx = yy[FLOOR:], xx[FLOOR:]
Zr = (FLOOR - HZ) / (fy - HZ)
U, V = (fx - CX) / s0 * Zr, 160 * Zr
_, _, flx, fly = hexgrid(U * 10, V * 10, R=80)
fq = np.maximum(np.abs(flx), 0.5 * np.abs(flx) + math.sqrt(3) / 2 * np.abs(fly)); fedge = (80 * math.sqrt(3) / 2 - fq) / 10   # in floor units
px_per_unit = s0 / Zr
fseam = np.clip(1 - fedge * px_per_unit / 2.0, 0, 1) * np.clip(1.2 - (fy - FLOOR) / 700, 0, 1)
fcol = MAG[None, None] * np.clip(1 - side[FLOOR:], 0, 1)[..., None] * 0.6 + CYAN[None, None] * np.clip(side[FLOOR:] + 0.2, 0, 1)[..., None] * 0.6 + PURP * 0.4
img[FLOOR:] += fseam[..., None] * fcol * 0.35 + blur(fseam, 4)[..., None] * fcol * 0.25
img[FLOOR:] += (np.exp(-((xx[FLOOR:] - CX) / 700) ** 2) * np.exp(-((yy[FLOOR:] - FLOOR) / 40)))[..., None] * hexc('ff6ad5') * 0.6
img[FLOOR - 2:FLOOR + 2] += hexc('ff9cec') * 0.35 * np.exp(-((xx[0] - CX) / 1100) ** 2)[:, None]
# contact shadows under the feet
for (x0, y0, x1, y1) in (lb, rb):
    cxs = (x0 + x1) / 2; sh = np.exp(-(((xx - cxs) / ((x1 - x0) * 0.55)) ** 2 + ((yy - FLOOR - 4) / 10) ** 2))
    img *= (1 - sh[..., None] * 0.55)

# ---------------------------------------------------------------- 5. the constructs, flung out by the reaction
GROUND = [  # file, x, base y, height, glow colour (nearer the camera = lower and bigger)
    ('hand', 150, 1105, 170, PINK), ('bear', 470, 1235, 270, CYAN), ('bomb2', 880, 1375, 200, MAG), ('egg', 1280, 1150, 150, LIME),
    ('mirror', 1660, 1330, 230, CYAN), ('puffs', 2090, 1250, 250, ORNG), ('fungus', 2420, 1120, 200, PINK),
]
for f, x, by, hgt, col in GROUND:
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); bx = put(lay, load(f'cons/{f}.png'), x, by + 4, height=hgt, anchor='b')
    sh = np.exp(-(((xx - x) / ((bx[2] - bx[0]) * 0.55)) ** 2 + ((yy - by) / (hgt * 0.07)) ** 2)); img *= (1 - sh[..., None] * 0.7)
    ref = Image.new('RGBA', (W, H), (0, 0, 0, 0)); im = load(f'cons/{f}.png'); k = hgt / im.height
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS).transpose(Image.FLIP_TOP_BOTTOM); _paste_clip(ref, im, round(x - im.width / 2), by - 2)
    RA = np.asarray(ref).astype(np.float32) / 255; fade = np.clip(1 - (yy - by) / (hgt * 0.6), 0, 1) ** 1.5 * 0.32
    over(img, blur(RA[..., :3], 2), blur(RA[..., 3], 2) * fade)
    comp_layer(img, lay, glow=col, glow_s=20, glow_k=0.55)
FLY = [  # file, x, y, height, rotation, glow colour
    ('cannon', 330, 250, 300, -8, MAG), ('crawler', 2230, 250, 300, 10, LIME), ('star', 1000, 120, 150, 25, CYAN), ('star2', 1620, 130, 120, -30, PINK),
    ('bomb', 300, 660, 200, 14, MAG), ('frog', 2300, 690, 230, -6, PURP), ('battery', 2455, 395, 145, 18, YEL), ('star', 100, 610, 105, -40, CYAN),
]
for f, x, y, hgt, rot, col in FLY:
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); put(lay, load(f'cons/{f}.png'), x, y, height=hgt, rot=rot)
    vx, vy = x - CX, (y - CY) * 1.3; n = math.hypot(vx, vy); step = hgt * 0.035
    comp_layer(img, lay, glow=col, glow_s=22, glow_k=0.7, trail=(-vx / n * step, -vy / n * step, 10, col))

# ---------------------------------------------------------------- 6. the logo
logo = Image.new('RGBA', (W, H), (0, 0, 0, 0))
lg = put(logo, load('logo.png'), CX + 4, 722, height=398)
LA = np.asarray(logo).astype(np.float32)[..., 3] / 255
halo = blur(ndimage.grey_dilation((LA > 0.2).astype(np.float32), size=(15, 15)), 10)
img *= (1 - halo[..., None] * 0.62)
wide = blur(LA, 60); img *= (1 - wide[..., None] * 0.55)
rim = np.clip(blur(LA, 110) - blur(LA, 45) * 0.9, 0, 1); img += rim[..., None] * hexc('ffc46b') * 0.6
img *= (1 - blur(np.roll(LA, (14, 0), (0, 1)), 12)[..., None] * 0.6)       # a deep shadow lifts it off the burst
img += (blur(LA, 40) * (1 - LA))[..., None] * hexc('fff1c4') * 0.35
comp_layer(img, logo)

# ---------------------------------------------------------------- 7. sparks and bubbles in the air
sp = np.zeros((H, W), np.float32); bub = Image.new('L', (W, H), 0); db = ImageDraw.Draw(bub)
for _ in range(240):
    a0 = rng.uniform(0, 6.28); dist = 250 + rng.exponential(420); x = CX + math.cos(a0) * dist * 1.5; y = CY + math.sin(a0) * dist
    if 0 <= x < W and 0 <= y < FLOOR - 10: sp[int(y), int(x)] = rng.uniform(0.5, 1.0)
for _ in range(60):
    x, y, rr = rng.uniform(0, W), rng.uniform(0, FLOOR), rng.uniform(4, 16)
    if abs(x - CX) < 480 and abs(y - CY) < 260: continue
    db.ellipse([x - rr, y - rr, x + rr, y + rr], outline=int(rng.uniform(90, 200)), width=2)
spk = blur(sp, 1.2) * 18; img += np.clip(spk, 0, 1.5)[..., None] * hexc('fff6d0') + blur(sp, 6)[..., None] * 40 * hexc('ff8ae6') * 0.4
img += (np.asarray(bub).astype(np.float32) / 255)[..., None] * hexc('c7f4ff') * 0.45

# ---------------------------------------------------------------- 8. finish: a soft roll-off for the bright parts, a gentle vignette
vig = 1 - 0.38 * np.clip((np.hypot((xx - CX) / W, (yy - CY) / H) * 2 - 0.45), 0, 1) ** 1.4
img *= vig[..., None]
img = np.where(img > 0.82, 0.82 + (1 - np.exp(-(img - 0.82) * 3.2)) * 0.18 / 1.0, img)
lum = img.mean(-1, keepdims=True); img = lum + (img - lum) * 1.12
out = Image.fromarray((np.clip(img, 0, 1) * 255 + rng.normal(0, 1.2, img.shape)).clip(0, 255).astype(np.uint8))
if GUIDES:
    d = ImageDraw.Draw(out)
    d.rectangle([0, 508, W - 1, 931], outline=(255, 255, 0), width=3)          # desktop: the whole width, 423 tall
    d.rectangle([507, 508, 2053, 931], outline=(0, 255, 255), width=3)         # every device: 1546 x 423
    d.rectangle([352, 508, 2207, 931], outline=(255, 120, 0), width=2)         # tablet: 1855 wide
out.save(out_p)
print('saved', out_p, 'logo', lg, 'bots', lb, rb)
