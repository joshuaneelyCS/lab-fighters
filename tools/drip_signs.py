#!/usr/bin/env python3
# The signs the owner's alphabet doesn't have: $, % and € (2026-12-17). Until then they came from a plain typeface, thin, with no
# ink line and jammed against the number ("where it says 4.99, the dollar sign ... it just looks weird, and unspaced").
# They are made from the alphabet: the $ is the owner's own S with a bar through it, the % two of their 0s and a bar, the € their C
# with two bars. The bars are
# painted as the letters are: their white and lavender by the depth under the edge (drip_letters.shading), their ink line, the lime shine.
#
#   <venv>/bin/python tools/drip_signs.py <alphabet.webp> [--css css/type.css] [--sheet out.png]
#   (needs numpy, pillow, opencv-python-headless and scipy; not fonttools)
#
# They go into css/type.css as a small second face of 'Drip' that the browser uses for these characters alone (unicode-range), after
# the alphabet's own face, which drip_font.py writes and which this leaves as it is. The face is made as drip_font.py makes its own: the
# pictures in an sbix table at the same four sizes, and an outline of the white paint for an engine that draws no pictures.
import argparse, base64, os, re, struct, sys
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import drip_font as F, drip_letters as D
K, U = D.K, F.UPM / F.EM_PX
LIME = np.array([168, 219, 20], np.float32) / 255


def capsule(shape, a, b, r0, r1):
    """A stroke from a to b (x, y in picture pixels), r0 and r1 its half widths at either end, as a mask at K times the size."""
    yy, xx = np.mgrid[0:shape[0] * K, 0:shape[1] * K] / K; v = np.subtract(b, a); t = np.clip(((xx - a[0]) * v[0] + (yy - a[1]) * v[1]) / (v @ v), 0, 1)
    return np.hypot(xx - a[0] - v[0] * t, yy - a[1] - v[1] * t) < r0 + (r1 - r0) * t


def paint(mask, shade, dark, line, shine=None):
    """A shape painted as the letters are (premultiplied, K times the size). shine: the stretch that has the lime on it, as a mask."""
    dep, (iy, ix) = D.edt(mask, return_indices=True); out = D.edt(~mask); yy, xx = np.indices(mask.shape)
    ang = (np.arctan2(iy - yy, ix - xx) + np.pi) / (2 * np.pi) * shade.shape[1] + 1.5; ext = np.concatenate([shade[:, -2:], shade, shade[:, :2]], 1)
    at = [np.clip(dep / K * 2 - .5, 0, shade.shape[0] - 1), ang]; w = np.maximum(ndi.gaussian_filter(mask.astype(np.float32), K), .05)
    col = np.stack([ndi.gaussian_filter(np.where(mask, ndi.map_coordinates(ext[..., c], at, order=1, mode='nearest'), 0), K) / w for c in range(3)], 2)
    if shine is not None:
        s = ndi.gaussian_filter((shine & mask).astype(np.float32), .5 * K)[..., None]; col = col * (1 - s) + LIME * s
    cov = np.clip((dep - out) / K + .5, 0, 1)[..., None]; a = np.clip(line + .5 - out / K, 0, 1); a[mask] = 1
    return np.concatenate([(cov * col + (1 - cov) * dark) * a[..., None], a[..., None]], 2)


over = lambda top, under: top + under * (1 - top[..., 3:])
def put(canvas, pic, x, y):                    # pic (K times the size) over the canvas, its corner at x, y (picture pixels)
    x, y = round(x * K), round(y * K); h, w = pic.shape[:2]; canvas[y:y + h, x:x + w] = over(pic, canvas[y:y + h, x:x + w])


def signs(P):
    """{character: (its picture, its ink's left and width, its baseline)}, in picture pixels at EM_PX to the em."""
    parts = {c: D.Parts(D.clear_mist(P[c]['img'])) for c in F.ROWS[0] + F.ROWS[2] + F.ROWS[4]}; shade = D.shading(list(parts.values()))
    def clean(c):                              # the letter without drip or splatter, at the font's size, K times over; and its ink's box
        s = parts[c]; m = D.unsplat(D.dry(s, D.shading([s], shade)), s); r = next(r for r in F.ROWS if c in r)
        k = F.CAP_PX / np.median([P[q]['bot'] - P[q]['top'] for q in r]); p = P[c]
        m = cv2.resize(m.astype(np.float32), None, fx=k, fy=k, interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_CUBIC)
        ys, xs = np.nonzero(m[..., 3] > .5); return m[ys.min():ys.max() + 1, xs.min():xs.max() + 1], s.dark, s.line * k
    out = {}
    # $: a bar through the S, leaning as the alphabet's stems do; it shows over and under the S, and behind it
    S, dark, line = clean('S'); S = cv2.resize(S, None, fx=.92, fy=.90, interpolation=cv2.INTER_AREA); h, w = S.shape[0] / K, S.shape[1] / K; up, pad = 27, 30; H, W = int(h + 2 * up + 2 * pad), int(w + 2 * pad); c = np.zeros((H * K, W * K, 4), np.float32)
    cx, cy, lean, r = W / 2 + 1, H / 2, .30, 13.5; y0, y1 = pad + line + r, H - pad - line - r; a, b = (cx + (cy - y0) * lean, y0), (cx + (cy - y1) * lean, y1)
    bar = capsule((H, W), a, b, r, r - 1); glint = capsule((H, W), (a[0] - 4.5, a[1] - 4.5), (a[0] - 9.5, a[1] + 13), 3.8, 2)
    put(c, paint(bar, shade, dark, line, glint), 0, 0); put(c, S, pad, pad + up); out['$'] = (c, pad + up + h - 5)
    # %: two small 0s either side of a longer, steeper lean
    O, dark, line = clean('0'); z = .56; o = cv2.resize(O, None, fx=z * 1.04, fy=z, interpolation=cv2.INTER_AREA); oh, ow = o.shape[0] / K, o.shape[1] / K
    h = F.CAP_PX; W, H = int(2 * ow + 16 + 2 * pad), int(h + 2 * pad); c = np.zeros((H * K, W * K, 4), np.float32); r = 10.5
    a, b = (W / 2 + 32, pad + line + r), (W / 2 - 32, pad + h - line - r); bar = capsule((H, W), a, b, r, r - 1); glint = capsule((H, W), (a[0] - 5, a[1] - 2), (a[0] - 12, a[1] + 11), 3.2, 1.6)
    put(c, o, pad, pad - 2); put(c, o, W - pad - ow, pad + h - oh + 2); put(c, paint(bar, shade, dark, line, glint), 0, 0); out['%'] = (c, pad + h)
    # €: the owner's C, its stroke a little thinner so there is room inside it, and two bars through its back. They are one shape with
    # it, painted in one go (bars laid over the C bury it, bars behind it leave two stubs); the top one stops short of the C's tip, or it reads as an e
    C, dark, line = clean('C'); C = cv2.resize(C, None, fx=1.06, fy=1.10, interpolation=cv2.INTER_CUBIC); h, w = C.shape[0] / K, C.shape[1] / K; left, r = 24, 8.5
    W, H = int(w + left + 2 * pad), int(h + 2 * pad); c = np.zeros((H * K, W * K, 4), np.float32); put(c, C, pad + left, pad); col = c[..., :3]
    body = (c[..., 3] > .6) & (col.mean(2) > .36); lime = body & (col[..., 1] - col[..., 2] > .28); body = D.edt(ndi.binary_opening(body, iterations=2)) > 6 * K; bars = np.zeros_like(body); glints = bars.copy()
    for y, x in ((.43, .50), (.62, .58)):      # how far down each bar is, and how far into the C it reaches
        lean = .25 * (.5 - y) * h; a, b = (pad + line + r + lean, pad + h * y + 2), (pad + left + w * x + lean, pad + h * y - 5)
        bars |= capsule((H, W), a, b, r, r - 1); glints |= capsule((H, W), (a[0] - 1, a[1] - r * .45), (a[0] + 9, a[1] - r * .55), 2.8, 1.5)
    out['€'] = (paint(body | bars, shade, dark, line, lime | (glints & ~body)), pad + h)
    L = {}
    for ch, (c, base) in out.items():
        im = D.down(c); ys, xs = np.nonzero(im[..., 3] > 8); x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1; im = im[y0:y1, x0:x1]
        ink = np.nonzero((im[..., 3] > 128).any(0))[0]; L[ch] = dict(img=im, by=base - y0, bl=float(ink[0]), bw=float(ink[-1] + 1 - ink[0]))
    for c, g in L.items(): g['adv'] = g['bw'] - F.OVERLAP; g['ox'] = g['bl'] + g['bw'] / 2 - g['adv'] / 2; g['adv'] += 14 * (c == '$')      # (a little air between the $ and its number)
    return L


# ---------- the face, written by hand (the tables as Apple's and Microsoft's TrueType pages give them) ----------
def glyph(g):
    """A simple TrueType glyph: the white paint's outline, and the two specks at the picture's corners that place the picture (drip_font.outline)."""
    img, ox, by = g['img'], g['ox'], g['by']; lum = img[..., :3].astype(int).mean(2); m = ((img[..., 3] > 160) & (lum > 150)).astype(np.uint8); rings = []
    for c in cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)[0]:
        q = cv2.approxPolyDP(c, 1.2, True)[:, 0, :].astype(float)
        if cv2.contourArea(c) >= 12 and len(q) > 2: rings.append([(round((x - ox) * U), round((by - y) * U)) for x, y in q][::-1])
    h, w = img.shape[:2]
    for x, y in ((-ox * U, (by - h) * U), ((w - ox) * U, by * U)): x, y = round(x), round(y); rings.append([(x, y), (x + 1, y), (x, y + 1)])
    pts = [p for r in rings for p in r]; xs, ys = [p[0] for p in pts], [p[1] for p in pts]; box = (min(xs), min(ys), max(xs), max(ys)); n = -1; ends = []
    for r in rings: n += len(r); ends.append(n)
    d = lambda v: b''.join(struct.pack('>h', b - a) for a, b in zip([0] + v[:-1], v))
    b = struct.pack('>5h', len(rings), *box) + struct.pack(f'>{len(ends)}H', *ends) + struct.pack('>H', 0) + b'\x01' * len(pts) + d(xs) + d(ys); return b + b'\0' * (-len(b) % 4), box, len(pts), len(rings)


def face(L):
    names = sorted(L, key=ord); G = {c: glyph(L[c]) for c in names}; n = len(names) + 2; adv = [round(F.SPACE * F.UPM)] * 2 + [round(L[c]['adv'] * U) for c in names]      # (glyph 0: none such; 1: a space)
    asc, desc = round(F.ASC * F.UPM), round(F.DESC * F.UPM); box = [f(G[c][1][i] for c in names) for i, f in enumerate((min, min, max, max))]; lsb = [0, 0] + [G[c][1][0] for c in names]
    T = {}
    T['head'] = struct.pack('>IIIIHHqqhhhhHHhhh', 0x10000, 0x10000, 0, 0x5F0F3CF5, 3, F.UPM, 3848601600, 3848601600, *box, 0, 8, 2, 1, 0)
    T['hhea'] = struct.pack('>IhhhHhhhhhhhhhhhH', 0x10000, asc, -desc, 0, max(adv), min(lsb), min(a - G[c][1][2] for a, c in zip(adv[2:], names)), box[2], 1, 0, 0, 0, 0, 0, 0, 0, n)
    T['maxp'] = struct.pack('>IHHHHHHHHHHHHHH', 0x10000, n, max(g[2] for g in G.values()), max(g[3] for g in G.values()), 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0)
    T['OS/2'] = struct.pack('>HhHHHhhhhhhhhhhh10s4I4sHHHhhhHHIIhhHHH', 4, round(sum(adv) / n), 400, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 50, 260, 0, bytes(10), 1, 0, 0, 0, b'BCHM', 0xC0, 32, ord(names[-1]),
                            asc, -desc, 0, max(asc, box[3] + 200), max(desc, 200 - box[1]), 1, 0, round(F.CAP_PX * U), round(F.CAP_PX * U), 0, 32, 1)
    T['hmtx'] = b''.join(struct.pack('>Hh', a, l) for a, l in zip(adv, lsb))
    seg = [(32, 1)] + [(ord(c), i + 2) for i, c in enumerate(names)] + [(0xFFFF, 0)]; k = len(seg); e = int(np.log2(k)); q = 2 ** e * 2
    sub = struct.pack('>HHHH', k * 2, q, e, k * 2 - q) + b''.join(struct.pack('>H', c) for c, _ in seg) + b'\0\0' + b''.join(struct.pack('>H', c) for c, _ in seg) + b''.join(struct.pack('>H', (g - c) % 65536) for c, g in seg) + bytes(2 * k)
    T['cmap'] = struct.pack('>HHHHIHHI', 0, 2, 0, 3, 20, 3, 1, 20) + struct.pack('>HHH', 4, len(sub) + 6, 0) + sub
    off = [0, 0, 0]; [off.append(off[-1] + len(G[c][0])) for c in names]; T['loca'] = struct.pack(f'>{n + 1}I', *off); T['glyf'] = b''.join(G[c][0] for c in names)
    rec = [(1, 'Drip'), (2, 'Regular'), (3, 'Bad Chemistry: Drip signs'), (4, 'Drip Signs'), (5, 'Version 1.000'), (6, 'DripSigns-Regular')]; s, r = b'', b''
    for i, t in rec: t = t.encode('utf-16-be'); r += struct.pack('>6H', 3, 1, 0x409, i, len(t), len(s)); s += t
    T['name'] = struct.pack('>HHH', 0, len(rec), 6 + len(r)) + r + s; T['post'] = struct.pack('>IIhhIIIII', 0x30000, 0, -100, 50, 0, 0, 0, 0, 0)
    strikes = []
    for ppem, colours in F.STRIKES.items():
        data = [b'', b''] + [struct.pack('>hh4s', 0, 0, b'png ') + F.png(F.scaled(L[c]['img'], ppem / F.EM_PX), colours) for c in names]; at = [4 + 4 * (n + 1)]
        for x in data: at.append(at[-1] + len(x))
        strikes.append(struct.pack('>HH', ppem, 72) + struct.pack(f'>{n + 1}I', *at) + b''.join(data)); strikes[-1] += b'\0' * (-len(strikes[-1]) % 4)
    at = [8 + 4 * len(strikes)]; [at.append(at[-1] + len(x)) for x in strikes]; T['sbix'] = struct.pack('>HHI', 1, 1, len(strikes)) + struct.pack(f'>{len(strikes)}I', *at[:-1]) + b''.join(strikes)
    total = lambda b: sum(struct.unpack(f'>{(len(b) + 3) // 4}I', b + b'\0' * (-len(b) % 4))) & 0xFFFFFFFF
    k = len(T); e = int(np.log2(k)); q = 2 ** e * 16; head = struct.pack('>IHHHH', 0x10000, k, q, e, k * 16 - q); at = 12 + 16 * k; body = b''; spot = 0
    for t in sorted(T):
        if t == 'head': spot = at + len(body) + 8
        head += struct.pack('>4sIII', t.encode(), total(T[t]), at + len(body), len(T[t])); body += T[t] + b'\0' * (-len(T[t]) % 4)
    f = bytearray(head + body); f[spot:spot + 4] = struct.pack('>I', (0xB1B0AFBA - total(bytes(f))) & 0xFFFFFFFF); return bytes(f)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('alphabet'); ap.add_argument('--css'); ap.add_argument('--sheet'); ap.add_argument('--ttf'); o = ap.parse_args()
    P = F.cut(o.alphabet); L = signs(P); data = face(L); print({c: (g['img'].shape[:2], round(g['adv'])) for c, g in L.items()}, len(data), 'bytes')
    if o.ttf: open(o.ttf, 'wb').write(data)
    if o.sheet:
        out = Image.new('RGBA', (sum(g['img'].shape[1] + 30 for g in L.values()) + 30, 290), (70, 150, 50, 255)); x = 30
        for g in L.values(): out.alpha_composite(Image.fromarray(g['img'], 'RGBA'), (x, round(220 - g['by']))); x += g['img'].shape[1] + 30
        out.convert('RGB').resize((out.width * 2, out.height * 2), Image.LANCZOS).save(o.sheet)
    if o.css:
        css = open(o.css, encoding='utf-8').read(); rng = ','.join(f'U+{ord(c):02X}' for c in sorted(L, key=ord))
        new = "@font-face{font-family:'Drip';font-weight:100 900;font-display:block;unicode-range:" + rng + ';src:url(data:font/ttf;base64,' + base64.b64encode(data).decode() + ')}'; pat = r"@font-face\{font-family:'Drip';font-weight:100 900;font-display:block;unicode-range:[^}]*\}"
        if re.search(pat, css): css = re.sub(pat, lambda m: new, css, count=1)
        else: i = css.index("@font-face{font-family:'Knewave'"); css = css[:i] + new + '\n' + css[i:]
        open(o.css, 'w', encoding='utf-8').write(css); print(o.css, f'{len(new) // 1024} KB more')
