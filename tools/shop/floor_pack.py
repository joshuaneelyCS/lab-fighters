# The Shop's things on the concrete floor: tools/shop/floor.py's renders (and packs.py's), put back together, to media/shop; and the floor itself, from
# the owner's two pictures of it (source_assets/shop/floor), relit so that a pool of light lies under each thing that stands on it.
#   <venv>/bin/python tools/shop/floor_pack.py <renders dir> <source_assets/shop/floor> media [name ...]      (needs numpy, scipy and pillow)
# A thing is kept over nothing (its own shade and its reflection with it, see-through), so it lies on whatever floor is behind it.
import os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom
SRC, OWN, OUT = sys.argv[1:4]
img = lambda p: np.asarray(Image.open(p).convert('RGBA'), np.float32) / 255
load = lambda n: img(os.path.join(SRC, n + '.png'))
lum = lambda a: a[..., 0] * .2126 + a[..., 1] * .7152 + a[..., 2] * .0722
lin, srgb = lambda a: np.clip(a, 0, None) ** 2.2, lambda a: np.clip(a, 0, 1) ** (1 / 2.2)
def save(to, a, size=None, q=86):
    if a.shape[2] == 4 and a[..., 3].min() > 0.995: a = a[..., :3]
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8), 'RGBA' if a.shape[2] == 4 else 'RGB')
    if size: im = im.resize(size, Image.LANCZOS)
    p = os.path.join(OUT, to + '.webp'); os.makedirs(os.path.dirname(p), exist_ok=True); im.save(p, quality=q, method=6, alpha_quality=90); print(to, im.size, f'{os.path.getsize(p) / 1024:.0f} KB')
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def scale(x): return float(os.environ.get('S', 1)) * x
# more light on a thing than it was rendered with (the owner found them dark, 2026-12-18): its shade, its reflection and the floor keep theirs. k: how many times the light; what would burn out rolls off instead
def lit(c, k, t=.62):
    a = lin(c) * k; v = a.max(-1, keepdims=True); w = np.where(v > t, t + (1 - t) * (1 - np.exp(-(v - t) / (1 - t))), v); b = a * (w / np.maximum(v, 1e-5))
    return srgb(b + (w - lum(b)[..., None]) * smooth(.78, 1, w) * .35)                       # (and the brightest go a little toward white, as light does)

# ---------- the owner's floor ----------
# dusk: its wide one, worn concrete. Its own light is divided out, which leaves how the concrete takes light at each spot
def concrete(w):
    a = lin(img(os.path.join(OWN, 'floor-dusk.webp'))[..., :3]); h = 560                  # its horizon
    f = lum(a[h:]); k = np.linspace(6, 46, f.shape[0])
    wide = gaussian_filter(f, (14, 34)) * .5 + gaussian_filter(f, (5, 14)) * .5; d = f / np.maximum(wide, 1e-4)
    q = np.arange(f.shape[0]) / f.shape[0]; d = 1 + (d - 1) * (smooth(0, .13, q) * (1 - smooth(.60, .96, q)))[:, None] * 1.5
    im = Image.fromarray(np.clip(d, 0.2, 2.6).astype(np.float32)); return np.asarray(im.resize((w, round(d.shape[0] * w / d.shape[1])), Image.LANCZOS), np.float32)
PAGE = np.array([0x0f, 0x09, 0x1b], np.float32) / 255                                       # the Shop's own dark, which every floor fades into
def row(to, w, h, hz, pools, back=1.0, low=1.0, seed=0, q=82, drawn=None):
    """w by h css px at 3x; hz: the horizon; pools: [(x, y, half width, strength, colour)]"""
    W, H, Z = w * 3, h * 3, hz * 3; y, x = np.mgrid[0:H, 0:W].astype(np.float32); d = concrete(max(W, 1170)); d = d[:, :W] if seed % 2 == 0 else d[:, ::-1][:, :W]
    tex = np.ones((H, W), np.float32); n = min(H - Z, d.shape[0]); tex[Z:Z + n] = d[:n]; tex = np.clip(tex, .35, 2.2)
    if H - Z > n: tex[Z + n:] = d[::-1][:H - Z - n]
    on = smooth(-14, 64, y - Z); dep = np.clip((y - Z) / (H - Z), 0, 1)
    out = np.zeros((H, W, 3), np.float32) + lin(PAGE)
    out += np.array([.012, .005, .026])[None, None] * back * np.exp(-((y - Z) / (H * .22)) ** 2)[..., None]       # the haze over the horizon
    out += np.array([.014, .010, .023])[None, None] * low * (on * np.sin(np.pi * np.clip(dep, 0, 1)) ** .8 * tex ** 1.15)[..., None]   # the floor in its own low light
    for px, py, r, s, c in pools:
        c = lin(np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)]) / 255); X, Y, R = px * 3, py * 3, r * 3
        g = np.exp(-((x - X) / R) ** 2) * np.exp(-((y - Y) / (R * .62)) ** 2) * on; core = np.exp(-((x - X) / (R * .42)) ** 2) * np.exp(-((y - Y) / (R * .42)) ** 2) * on
        out += (c[None, None] * ((g * .30 + core * .75) * s * tex ** 1.5)[..., None]); haze = np.exp(-((x - X) / (R * 1.1)) ** 2) * np.exp(-((y - Z) / (R * .62)) ** 2)
        out += c[None, None] * (haze * s * .085 * back)[..., None]
    if drawn is not None: out += drawn(x / 3, y / 3) * (tex ** 1.2 * on)[..., None]                                                  # light drawn on it: the radar's rings
    edge = smooth(0, H * .20, y) * (1 - smooth(H * .74, H, y)); out = lin(PAGE) + (out - lin(PAGE)) * edge[..., None]
    out = srgb(out); rng = np.random.default_rng(3); out += (rng.random((H, W, 1)) - .5) / 255 * 1.6                         # (a breath of grain: no bands in the dark)
    save(to, out, None, q)

# ---------- a thing, its shade and its reflection ----------
def thing(n, key, to=None, size=None, refl=1.0, shade=1.0, pad=0, hz0=.36, q=88, tex=True, glow=None, top=0, k=1.0):
    o, g, g0, d, d0 = (load(n + '-o'), load(n + '-g'), load(key + '-g0'), load(n + '-d'), load(key + '-d0')); H, W = o.shape[:2]; o = np.dstack([lit(o[..., :3], k), o[..., 3]]) if k != 1 else o
    s = np.clip(gaussian_filter(lum(lin(d)), 1) / np.maximum(gaussian_filter(lum(lin(d0)), 1), 1e-4), 0, 1); s = 1 - (1 - s) * shade
    r = np.clip(gaussian_filter(lin(g[..., :3]) - lin(g0[..., :3]), (2.6, 1.6, 0)), 0, None) * refl; v = lum(r)[..., None]; r = np.clip(v + gaussian_filter(r - v, (14, 10, 0)) * .8 - .006, 0, None)     # (a little soft: rough concrete, and no specks of colour)
    y = np.arange(H)[:, None] / H
    if tex: t = concrete(W * 3)[:, W:W * 2]; z = np.ones((H, W), np.float32); k = min(H // 2, t.shape[0]); z[H - k:] = np.maximum(t[20:20 + k], 0); r *= (z ** 1.6)[..., None]
    x = np.arange(W)[None] / W; hz = smooth(hz0, hz0 + .12, y) * smooth(0, .07, x) * (1 - smooth(.93, 1, x)); under = gaussian_filter(o[..., 3].max(0), W * .022)[None]; r *= np.clip(under * 1.1, 0, 1)[..., None]; r *= ((1 - smooth(.80, .99, y)) ** 1.5 * hz)[..., None]; s = 1 - (1 - s) * hz; s = 1 - (1 - s) * (1 - smooth(.84, 1.0, y))
    rs = srgb(r); ar = rs.max(-1); ar = np.clip(ar, 0, 1); cr = rs / np.maximum(ar, 1e-4)[..., None]                                      # the reflection: light over whatever is there
    ash = 1 - s ** .45; a = ar + ash * (1 - ar); c = cr * (ar / np.maximum(a, 1e-4))[..., None]                                            # over its shade
    oa = o[..., 3]; A = oa + a * (1 - oa); C = (o[..., :3] * oa[..., None] + c * (a * (1 - oa))[..., None]) / np.maximum(A, 1e-4)[..., None]
    if glow is not None: L = glow(H, W); k = np.clip(L.max(-1), 0, 1); C = srgb(lin(C * A[..., None]) + L); A = np.maximum(A, srgb(k)); C = C / np.maximum(A, 1e-4)[..., None]      # (light in the air: added to what is there, and over nothing it is see-through)
    if top: A = A * smooth(0, top, y)                                                                                                        # (what comes down from above the picture, from out of the dark)
    out = np.dstack([C, A]); save(to or 'shop/' + n, out, size, q)
def close(n):                                                                              # the stacks, cut in close: they stand in half the page's width
    p = os.path.join(OUT, 'shop/c-stack%d.webp' % n); im = Image.open(p).convert('RGBA'); w = 428; im.crop((270 - w // 2, 92, 270 + w // 2, 92 + w)).save(p, quality=90, method=6)
J = {}
for k in ('small', 'large', 'advanced'): J['c-' + k] = lambda k=k: thing('c-' + k, 'c', size=(540, 504), hz0=.42, k=1.9)
for n in (2, 3): J['c-advanced%d' % n] = lambda n=n: thing('c-advanced%d' % n, 'c%d' % n, size=(1110, 504), hz0=.42, k=1.9)          # the bundles for real money
for n in (2, 3): J['c-stack%d' % n] = lambda n=n: (thing('c-stack%d' % n, 's%d' % n, size=(540, 540), hz0=.42, k=1.9), close(n))
for k, w in (('s', 32), ('m', 48), ('l', 62)):
    J[f'cr-{k}'] = lambda k=k, w=w: thing(f'cr-{k}', f'm{w}', size=(360, 420), k=2.9)
for k, b in (('stack', 1.3), ('rack', 1.35), ('tray', 1.5), ('case', 1.7), ('pallet', 1.4), ('vault', 1.6)): J['pc-' + k] = lambda k=k, b=b: thing('pc-' + k, 'pc-' + k, size=(360, 420), hz0=.10, k=b)      # the Platinum Credits packs (tools/shop/packs.py), seen from higher up
# ---------- atoms: the game's own (ATOMS in index.html), standing on the floor, its magenta light on their far side ----------
def atom(sym):
    import base64, io, re
    if sym not in SHEET: SHEET[sym] = re.search(r"^ATOMS\.%s = \{roll: \d+, fr: (\d+), c: \[([\d.]+), ([\d.]+)\], r: ([\d.]+), src: 'data:image/webp;base64,([^']+)'" % sym, open(os.path.join(OUT_ROOT, 'index.html')).read(), re.M).groups()
    fr, cx, cy, r, b = SHEET[sym]; fr = int(fr); r = float(r); im = Image.open(io.BytesIO(base64.b64decode(b))).convert('RGBA').crop((0, 0, fr, fr)); return im, r / (fr / 2)
SHEET = {}; OUT_ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..'))
def atoms(to, put, W=360, H=420):                                                          # put: [(symbol, x, where it stands y, how wide)] in css px of a 120 by 140 tile, the far ones first
    C = np.zeros((H, W, 3), np.float32); A = np.zeros((H, W), np.float32); RC, RA, SH = C.copy(), A.copy(), A.copy(); Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
    for sym, x, y, d in put:
        x, y, d = x * 3, y * 3, round(d * 3); im, k = atom(sym); R = d; d = round(d / k); a = np.asarray(im.resize((d, d), Image.LANCZOS), np.float32) / 255; c, al = lin(a[..., :3]), a[..., 3]; v, u = (np.mgrid[0:d, 0:d] / (d - 1) * 2 - 1) / k; q = np.sqrt(u * u + v * v); y += (d - R) // 2
        c = c * (.92 - .30 * smooth(.1, 1, v))[..., None]; rim = smooth(.70, .99, q); c = c + lin(np.array([.90, .28, 1.0])) * (rim * np.clip(u * .85 - v * .45, 0, 1) * .95)[..., None] + lin(np.array([.58, .38, 1.0])) * (rim * np.clip(-u * .9 - v * .2, 0, 1) * .35)[..., None] + lin(np.array([.8, .2, .95])) * (smooth(.55, 1, v) * .16)[..., None]; c = lin(lit(srgb(c), 2.1))
        x0, y0 = round(x - d / 2), round(y - d); y -= (d - R) // 2; sl = np.s_[y0:y0 + d, x0:x0 + d]; C[sl] = C[sl] * (1 - al[..., None]) + c * al[..., None]; A[sl] = A[sl] + al * (1 - A[sl])
        n = min(d, H - round(y)); sl = np.s_[round(y):round(y) + n, x0:x0 + d]; g = (d - R) // 2; n = min(n, d - g); sl = np.s_[round(y):round(y) + n, x0:x0 + d]; k = al[::-1][g:g + n] * np.exp(-np.arange(n) / (R * .42))[:, None]; RC[sl] = RC[sl] * (1 - k[..., None]) + c[::-1][g:g + n] * k[..., None]; RA[sl] = RA[sl] + k * (1 - RA[sl])
        SH = np.maximum(SH, np.exp(-((X - x) / (R * .40)) ** 2 - ((Y - y - 1) / (R * .085)) ** 2) * .92)
    t = np.ones((H, W), np.float32); k = concrete(W * 3)[:, W:W * 2]; n = min(H // 2, k.shape[0]); t[H - n:] = k[20:20 + n] if k.shape[0] >= n + 20 else k[:n]
    r = gaussian_filter(RC, (5, 3, 0)) * (.62 * t ** 1.5)[..., None] * (1 - smooth(.88, 1, Y / H))[..., None]; rs = srgb(r); ar = rs.max(-1); cr = rs / np.maximum(ar, 1e-4)[..., None]; s = gaussian_filter(SH, 2)
    b = ar + s * (1 - ar); cb = cr * (ar / np.maximum(b, 1e-4))[..., None]; O = A + b * (1 - A); out = np.dstack([(srgb(C / np.maximum(A, 1e-4)[..., None]) * A[..., None] + cb * (b * (1 - A))[..., None]) / np.maximum(O, 1e-4)[..., None], O]); save('shop/' + to, out, None, 88)
two, three = lambda a, b: [(a, 41, 99, 50), (b, 78, 107, 54)], lambda a, b, c: [(a, 33, 99, 41), (c, 89, 99, 41), (b, 61, 109, 46)]

# ---------- the flask sprayed on the wall behind the offer (a mask for tools/shop/floor.py's hero) ----------
def sprayed(im, q, to):                                                                    # a drawing as a spray can leaves it: soft at its edges, dust round it
    n = im.width; a = np.asarray(im, np.float32) / 255; soft = gaussian_filter(a, 2.2); halo = gaussian_filter(a, 26) * .42; speck = (q.random((n, n)) < gaussian_filter(a, 40) * .030).astype(np.float32); speck = np.clip(gaussian_filter(speck, 1.3) * 7, 0, 1)
    a = np.clip(np.maximum(np.maximum(soft, halo * (.7 + .6 * q.random((n, n)))), speck * .8), 0, 1); o = np.dstack([np.ones((n, n, 3), np.float32), a]); Image.fromarray((o * 255).astype(np.uint8), 'RGBA').save(os.path.join(SRC, to + '.png')); print(to)
def graffiti():
    from PIL import ImageDraw, ImageFilter
    n = 1400; q = np.random.default_rng(11); P = lambda pts: [(x * n, y * n) for x, y in pts]; lay = lambda: Image.new('L', (n, n), 0)
    im = lay(); d = ImageDraw.Draw(im); w = int(n * .034); body = [(.42, .14), (.42, .36), (.225, .70), (.245, .765), (.755, .765), (.775, .70), (.58, .36), (.58, .14)]
    d.line(P(body), fill=255, width=w, joint='curve'); d.line(P([(.365, .135), (.635, .135)]), fill=255, width=int(w * 1.25)); [d.ellipse([x * n - w * .62, .135 * n - w * .62, x * n + w * .62, .135 * n + w * .62], fill=255) for x in (.365, .635)]
    liq = [(.318, .56)] + [(.318 + .364 * t, .56 + .016 * np.sin(t * 9)) for t in np.linspace(0, 1, 30)] + [(.735, .70), (.725, .735), (.275, .735), (.265, .70)]; d.polygon(P(liq), fill=210)
    for x, y, r in ((.44, .64, .030), (.56, .67, .020), (.52, .605, .014), (.39, .70, .014)): d.ellipse([(x - r) * n, (y - r) * n, (x + r) * n, (y + r) * n], fill=0)
    for x, y, r in ((.49, .47, .019), (.53, .40, .013), (.47, .33, .010)): d.ellipse([(x - r) * n, (y - r) * n, (x + r) * n, (y + r) * n], outline=230, width=int(w * .3))
    for x, l, r in ((.27, .10, .008), (.33, .19, .010), (.385, .07, .007), (.46, .145, .009), (.53, .22, .011), (.60, .09, .007), (.665, .16, .009), (.73, .07, .007)):                        # where it ran
        d.line(P([(x, .76), (x, .76 + l)]), fill=240, width=int(r * 2 * n)); d.ellipse([(x - r * 1.35) * n, (.76 + l - r) * n, (x + r * 1.35) * n, (.76 + l + r * 1.9) * n], fill=240)
    sprayed(im, q, 'graffiti')
J['graffiti'] = graffiti
def halo():                                                                                # the ring behind you on the Social tab: gone round twice, quickly, and it ran
    from PIL import ImageDraw
    n = 1400; q = np.random.default_rng(5); im = Image.new('L', (n, n), 0); d = ImageDraw.Draw(im); t = np.linspace(0, 1, 260); c = .46
    for r0, a0, turn, w0, v in ((.335, -2.2, 1.06, .040, 255), (.318, 1.1, .62, .020, 215)):
        for k in t: a = a0 + k * turn * 2 * np.pi; r = r0 + .010 * np.sin(a * 2 + 1) + .012 * (k - .5); w = w0 * (.75 + .35 * np.sin(k * np.pi)) / 2; x, y = .5 + r * np.cos(a), c + r * np.sin(a); d.ellipse([(x - w) * n, (y - w) * n, (x + w) * n, (y + w) * n], fill=v)
    for a, l, r in ((.35, .09, .007), (.62, .16, .010), (.86, .07, .007), (1.18, .20, .011), (1.45, .10, .008), (1.80, .24, .011), (2.12, .12, .008), (2.48, .17, .009), (2.80, .06, .006)):
        x, y = .5 + .335 * np.cos(a), c + .335 * np.sin(a); d.line([(x * n, y * n), (x * n, (y + l) * n)], fill=240, width=int(r * 2 * n)); d.ellipse([(x - r * 1.35) * n, (y + l - r) * n, (x + r * 1.35) * n, (y + l + r * 1.9) * n], fill=240)
    sprayed(im, q, 'halo')
J['halo'] = halo
def hero():                                                                                # its floor takes the owner's concrete, and it all goes down into the page's dark
    a, o = lin(load('hero')[..., :3]), load('hero-o')[..., 3]; H, W = a.shape[:2]; h = img(os.path.join(SRC, 'hero.png')); y = np.arange(H)[:, None] / H; Z = HZ
    d = concrete(W); t = np.ones((H, W), np.float32); k = min(H - int(Z * H), d.shape[0]); t[int(Z * H):int(Z * H) + k] = np.clip(d[:k], .35, 2.2); m = smooth(Z, Z + .04, y) * (1 - o); a = a * (1 + (t ** 1.4 - 1) * m)[..., None]
    hot = np.clip(a.max(-1, keepdims=True) - .75, 0, 4); g = a * (hot > 0) ; a = a + sum(gaussian_filter(g, (s, s, 0)) * w for s, w in ((6, .18), (26, .22), (80, .25)))
    f = srgb(a); a = lin(lit(f, 1.3)) * (1 - o[..., None]) + lin(lit(f, 1.7)) * o[..., None]                             # (its wall a little brighter, the cases well lit)
    x = np.arange(W)[None] / W; dark = 1 - .55 * (1 - smooth(.0, .52, x)) * smooth(.30, .55, y); P = lin(PAGE); e = smooth(0, .20, y) * (1 - smooth(.80, 1, y)); e = e[..., None]
    out = srgb(P + (a * dark[..., None] - P) * e); save('shop/hero', out + (np.random.default_rng(2).random((H, W, 1)) - .5) / 255 * 1.6, (1170, round(1170 * H / W)), 84)
HZ = .66; J['hero'] = hero
def poster(k): a = load('p-' + k)[..., :3]; v = lum(a)[..., None]; save('shop/p-' + k, lit(np.clip(v + (a - v) * .92, 0, 1) ** 1.06, 1.35), None, 82)
for k in ('skins', 'dances', 'songs', 'arenas', 'assets', 'backgrounds'): J['p-' + k] = lambda k=k: poster(k)
for k, v in {'salt': two('Na', 'Cl'), 'silica': two('Si', 'O'), 'acid': two('H', 'F'), 'polymer': two('C', 'H'), 'optics': three('C', 'O', 'Ag'), 'lithium': two('Li', 'C')}.items(): J['a-' + k] = lambda k=k, v=v: atoms('a-' + k, v)
J['a-mix'] = lambda: atoms('a-mix', three('Na', 'Cl', 'O'))
J['stage'] = lambda: row('shop/stage', 340, 190, 74, [(170, 146, 112, .62, M)], back=1.3)
M, L = '#d02ff0', '#b9a0ee'                                                                # the owner's floor has two lights on it: magenta, and a soft lilac white
J['row3'] = lambda: row('shop/row3', 390, 214, 43, [(x, 112, 58, s, c) for x, s, c in ((70, .70, L), (195, .90, M), (320, .90, M))], low=1.5)
J['row2'] = lambda: row('shop/row2', 390, 250, 70, [(x, 138, 84, s, c) for x, s, c in ((102, .70, L), (288, .90, M))], seed=1, low=1.5)
J['row1'] = lambda: row('shop/row1', 390, 230, 70, [(195, 136, 150, .72, M)], seed=0, low=1.5)
for k in 'vpgd': J['cap-' + k] = lambda k=k: save('shop/cap-' + k, load('cap-' + k), (360, 132), 92)
# ---------- the Social tab (tools/shop/social.py), to media/social ----------
def bolt(H, W):                                                                            # the lightning lights the air round it: white, then violet, then magenta further out
    z = load('duel-z')[..., 3]; S = W / 540; return sum(gaussian_filter(z, s * S)[..., None] * w * np.array(c) for s, w, c in ((2.2, .9, (.85, .72, 1)), (9, 1.0, (.60, .28, 1)), (30, .8, (.42, .12, .9))))
J['duel'] = lambda: thing('duel', 'du', 'social/duel', (540, 504), hz0=.46, glow=bolt, top=.15)
J['practice'] = lambda: thing('practice', 'du', 'social/practice', (540, 504), hz0=.46)
for f in sorted(os.listdir(SRC)) if os.path.isdir(SRC) else []:
    if f.startswith('stand-') and f.endswith('-o.png'): J[f[:-6]] = lambda k=f[:-6]: thing(k, 'st', 'social/' + k, None, hz0=.47, q=84)
def rings(cx, cy, rx, ry):                                                                 # the radar: rings and spokes of light, as from a projector overhead, seen from where you stand
    def f(x, y):
        u, v = (x - cx) / rx, (y - cy) / ry; r = np.hypot(u, v); a = np.arctan2(v, u); px = np.sqrt(rx * ry); out = np.zeros(x.shape + (3,), np.float32); near = np.clip(.62 + .5 * v, .3, 1.2)
        def line(d, w, s, c): out[...] += (np.exp(-(d / w) ** 2) * s + np.exp(-(d / (w * 5)) ** 2) * s * .16)[..., None] * (np.array(c) * near[..., None])
        for R, w, s in ((.30, 1.0, .30), (.64, 1.0, .34), (.985, 1.7, 1.05)): line((r - R) * px, w * near, s, (.86, .34, 1.0))
        for k in range(12): b = a - np.pi / 6 * k; line(np.where(np.cos(b) > 0, np.sin(b) * r * px, 99), .8, .10 * smooth(.08, .30, r) * (1 - smooth(.96, .985, r)), (.80, .40, 1.0))
        t = np.abs(((a / (np.pi / 36)) + .5) % 1 - .5) * (np.pi / 36) * r * px; out[...] += (np.exp(-(t / .9) ** 2) * smooth(.90, .915, r) * (1 - smooth(.95, .965, r)) * .42)[..., None] * np.array([.86, .40, 1.0])
        out[...] += ((r < 1) * (.030 + .05 * np.clip(1 - r, 0, 1) ** 2))[..., None] * np.array([.75, .22, 1.0]); return out
    return f
J['radar'] = lambda: row('social/radar', 390, 250, 52, [(195, 152, 150, .34, M)], drawn=rings(195, 152, 172, 66), back=1.2)
def top():                                                                                 # as the Shop's offer, with nobody on it yet: you stand there
    a = lin(load('top')[..., :3]); H, W = a.shape[:2]; y = np.arange(H)[:, None] / H; x = np.arange(W)[None] / W; d = concrete(W); Z = .772; t = np.ones((H, W), np.float32); k = min(H - int(Z * H), d.shape[0]); t[int(Z * H):int(Z * H) + k] = np.clip(d[:k], .35, 2.2); a = a * (1 + (t ** 1.4 - 1) * smooth(Z, Z + .04, y))[..., None]
    g = a * (np.clip(a.max(-1, keepdims=True) - .75, 0, 4) > 0); a = a + sum(gaussian_filter(g, (s, s, 0)) * w for s, w in ((6, .18), (26, .22), (80, .25)))
    P = lin(PAGE); e = (smooth(0, .16, y) * (1 - smooth(.86, 1, y)) * (1 - .34 * np.exp(-((x - .72) / .26) ** 2) * np.exp(-((y - .62) / .12) ** 2)))[..., None]; out = srgb(P + (a - P) * e); save('social/top', out + (np.random.default_rng(2).random((H, W, 1)) - .5) / 255 * 1.6, (1170, round(1170 * H / W)), 84)
J['top'] = top
if __name__ == '__main__':
    for n in sys.argv[4:] or J: J[n]()
