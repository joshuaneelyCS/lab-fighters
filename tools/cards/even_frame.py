# Evens out the owner's hex frame (frame_owner.webp, 2026-12-18) into the frame every card uses (frame.webp), as the owner asked:
# all six corners rounded the same and the border the same width all the way round, where their picture had points at the top
# and bottom, slanted sides 1-2 degrees steep and an inner glass rim wider on the slanted sides than on the upright ones.
#
#   python3 tools/cards/even_frame.py [--radius 110] [--preview p.png]      (Pillow, numpy, scipy: ~/.lab-fighters/content-venv)
#
# The frame is redrawn from the owner's own pixels, glints and all. Their picture is measured as six straight sides and six
# round corners (a circle touching both sides); the new frame is a regular hexagon with six equal corners. Every point of the new
# border takes the matching point of theirs (the same side or corner, the same share of the way along it), and along each line
# in from the edge their bands (the outer tube's bright inner edge, the dark groove, the glass rim and its fade) are moved to
# depths shared by the whole border, so it is one width all the way round and every band runs round the corners concentric.
# Out: 1100 x 1270, the card box at 2.5x (make.py scales it to the card).
import argparse, math, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd

HERE = os.path.dirname(os.path.abspath(__file__))
W, H = 1100, 1270                        # the card box (440 x 508) at 2.5x
C = np.array([W / 2, H / 2])
APO = W / 2                              # centre to each flat side
# the depths of the bands on the new frame, in pixels in from the outer edge. The owner's picture: the tube's bright inner edge
# at 25-36, the groove ending at 48-53, the rim gone by 76-80 on the upright sides and 90-112 on the slanted ones (more at the points)
BANDS = {'edge': 0.0, 'hl': 28.0, 'rim': 51.0, 'fade': 92.0}
RIM_MIX = 0.5                            # how far the rim's opacity goes to the border's average (the upright sides' rim is see-through)


def owner_frame():
    fr = Image.open(os.path.join(HERE, 'frame_owner.webp')).convert('RGBA')
    a = np.asarray(fr)[..., 3]
    ys, xs = np.where(a > 128)
    f = fr.convert('RGBa').resize((W, H), Image.LANCZOS, box=(int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1))
    return np.asarray(f).astype(np.float32)          # premultiplied, 0-255


def sample(F, x, y):
    return np.stack([nd.map_coordinates(F[..., i], [y - 0.5, x - 0.5], order=1, mode='constant', cval=0) for i in range(4)], -1)


def nrm(v): return v / np.linalg.norm(v)
def cross(a, b): return float(a[0] * b[1] - a[1] * b[0])
def rot(v, a): c, s = math.cos(a), math.sin(a); return np.array([c * v[0] - s * v[1], s * v[0] + c * v[1]])


def geometry(lines, R=None, F=None):
    """Six sides (lines: point m, along d, inward n) and the corner circles between them. With R, every corner has radius R;
    with F, each corner's radius is fitted to the picture's outline. Corner j sits between side j and side j+1."""
    corners = []
    for j in range(6):
        a, b = lines[j], lines[(j + 1) % 6]
        s, _ = np.linalg.solve(np.array([a['d'], -b['d']]).T, b['m'] - a['m'])
        V = a['m'] + a['d'] * s
        bis = nrm(a['n'] + b['n'])                          # in along the bisector
        half = math.acos(np.clip(-a['n'] @ b['n'], -1, 1)) / 2  # half the corner's inside angle
        if R is None:                                        # how far in from the sharp corner the outline really is
            st = np.arange(-5, 90, 0.25)
            p = V[None] + np.outer(st, bis)
            al = nd.map_coordinates(F[..., 3], [p[:, 1] - 0.5, p[:, 0] - 0.5], order=1)
            pull = st[np.argmax(al > 128)]
            r = pull / (1 / math.sin(half) - 1)
        else: r = R
        cen = V + bis * r / math.sin(half)
        corners.append({'c': cen, 'r': r, 'n0': -a['n'], 'n1': -b['n'],
                        'span': math.atan2(cross(-a['n'], -b['n']), -a['n'] @ -b['n'])})
    for k in range(6):                                       # each side runs between its two corners' touching points
        L = lines[k]
        L['u0'] = (corners[(k + 5) % 6]['c'] - L['m']) @ L['d']
        L['u1'] = (corners[k]['c'] - L['m']) @ L['d']
    return corners


def fit_lines(F):
    lines = []
    for k in range(6):
        th = math.radians(60 * k)
        n = np.array([math.cos(th), math.sin(th)]); t = np.array([-n[1], n[0]])
        pts = []
        for u in np.arange(-170, 171, 10):                   # the outer edge along the straight middle of the side
            st = np.arange(-60, 60, 0.25)
            p = C + n * APO + t * u - np.outer(st, n)
            v = nd.map_coordinates(F[..., 3], [p[:, 1] - 0.5, p[:, 0] - 0.5], order=1)
            pts.append(p[np.argmax(v > 128)])
        P = np.array(pts); m = P.mean(0)
        d = np.linalg.svd(P - m)[2][0]
        if d @ t < 0: d = -d
        nin = np.array([d[1], -d[0]])
        if nin @ n > 0: nin = -nin
        lines.append({'m': m, 'd': d, 'n': nin})
    return lines


def ray(seg, f, lines, corners):
    """Where segment seg ('s', k) or ('c', j) is at fraction f along it: the outer point and the way in."""
    kind, i = seg
    if kind == 's':
        L = lines[i]; u = L['u0'] + (L['u1'] - L['u0']) * f
        return L['m'] + L['d'] * u, L['n']
    c = corners[i]; out = rot(c['n0'], c['span'] * f)
    return c['c'] + out * c['r'], -out


def landmarks(F, seg, lines, corners, n=24):
    """The bands' depths along lines in from the edge, n times along one segment (smoothed later, all the way round)."""
    A, Lum = F[..., 3], F[..., :3].mean(-1)
    rows = []
    for f in np.linspace(0, 1, n):
        o, w = ray(seg, f, lines, corners)
        st = np.arange(-20, 170, 0.25)
        p = o[None] + np.outer(st, w)
        a = nd.map_coordinates(A, [p[:, 1] - 0.5, p[:, 0] - 0.5], order=1)
        lum = nd.map_coordinates(Lum, [p[:, 1] - 0.5, p[:, 0] - 0.5], order=1) / np.maximum(a, 1) * 255
        e = st[np.argmax(a > 128)]
        win = (st > e + 16) & (st < e + 40)
        hl = st[win][np.argmax(lum[win])]                   # the tube's bright inner edge
        win = (st > hl + 3) & (st < e + 62)
        g = st[win][np.argmin(lum[win])]                    # the groove at its darkest
        gl = lum[st == g][0]
        rim = st[np.argmax((st > g) & (lum > gl + 70))]     # the glass rim starts
        fade = st[np.argmax((st > rim + 10) & (a < 20))]    # and is gone
        rows.append([e, hl, rim, fade])
    return np.array(rows)


def all_landmarks(F, segs, lines, corners):
    """Every segment's bands, in order round the frame (side 0, corner 0, side 1...), smoothed as one loop: no band jumps
    where a side meets a corner, and one odd reading (a glint) never bends a band."""
    n = {}
    for s in segs:
        if s[0] == 's': n[s] = max(8, int(abs(lines[s[1]]['u1'] - lines[s[1]]['u0']) / 8))
        else: n[s] = max(6, int(abs(corners[s[1]]['span']) * corners[s[1]]['r'] / 8))
    order = [x for k in range(6) for x in (('s', k), ('c', k))]
    raw = {s: landmarks(F, s, lines, corners, n[s]) for s in order}
    loop = np.concatenate([raw[s][:-1] for s in order])       # (each segment's last reading is the next one's first)
    loop = nd.median_filter(loop, size=(7, 1), mode='wrap')
    loop = nd.gaussian_filter1d(loop, 2.5, axis=0, mode='wrap')
    out, i = {}, 0
    for s in order:
        k = n[s] - 1
        out[s] = np.take(loop, np.arange(i, i + k + 1), axis=0, mode='wrap'); i += k
    return out


def build(F, R=110.0):
    lines = fit_lines(F)
    corners_s = geometry(lines, F=F)
    segs = [('s', k) for k in range(6)] + [('c', j) for j in range(6)]
    LM = all_landmarks(F, segs, lines, corners_s)
    # the new frame: a regular hexagon, every corner radius R
    tl = []
    for k in range(6):
        th = math.radians(60 * k); n = np.array([math.cos(th), math.sin(th)])
        tl.append({'m': C + n * APO, 'd': np.array([-n[1], n[0]]), 'n': -n})
    corners_t = geometry(tl, R=R)
    y, x = np.mgrid[0:H, 0:W].astype(np.float32)
    P = np.stack([x.ravel() + 0.5, y.ravel() + 0.5], -1)
    depth = np.full(len(P), 1e9, np.float32); seg = np.zeros(len(P), np.int32); frac = np.zeros(len(P), np.float32)
    for j, c in enumerate(corners_t):                       # in a corner's wedge: its distance in from the arc
        v = P - c['c']; ang = np.arctan2(v[:, 0] * c['n0'][1] - v[:, 1] * c['n0'][0], v @ c['n0'])
        ang = -ang                                          # (measured the same way round as span)
        inw = (ang >= 0) & (ang <= c['span'])
        d = c['r'] - np.linalg.norm(v, axis=1)
        m = inw & (d < depth)
        depth[m] = d[m]; seg[m] = 6 + j; frac[m] = ang[m] / c['span']
    for k, L in enumerate(tl):                              # beside a side, between its corners: its distance in from it
        v = P - L['m']; u = v @ L['d']; d = v @ L['n']
        f = (u - L['u0']) / (L['u1'] - L['u0'])
        m = (f >= 0) & (f <= 1) & (d < depth)
        depth[m] = d[m]; seg[m] = k; frac[m] = f[m]
    BX = np.array(list(BANDS.values()))

    def owner_depth(sg, f, d):
        """Target depth d at fraction f of segment sg -> the depth on the owner's with the same band there."""
        lm = LM[sg]; fi = np.clip(f, 0, 1) * (len(lm) - 1)
        i0 = np.clip(np.floor(fi).astype(int), 0, len(lm) - 2); w = (fi - i0)[:, None]
        L_px = lm[i0] * (1 - w) + lm[i0 + 1] * w
        sd = np.empty_like(d)
        below = d < BX[0]; sd[below] = L_px[below, 0] + d[below]
        past = d >= BX[-1]; sd[past] = L_px[past, -1] + (d[past] - BX[-1])
        mid = ~below & ~past
        j = np.clip(np.searchsorted(BX, d[mid], side='right') - 1, 0, len(BX) - 2)
        t = (d[mid] - BX[j]) / (BX[j + 1] - BX[j])
        rows = L_px[mid]; ar = np.arange(mid.sum())
        sd[mid] = rows[ar, j] * (1 - t) + rows[ar, j + 1] * t
        return sd

    def owner_px(sg, f, d):
        sd = owner_depth(sg, f, d)
        if sg[0] == 's':
            Ls = lines[sg[1]]; u = Ls['u0'] + (Ls['u1'] - Ls['u0']) * f
            o = Ls['m'][None] + np.outer(u, Ls['d']); wv = np.repeat(Ls['n'][None], len(f), 0)
        else:
            c = corners_s[sg[1]]; a = c['span'] * f
            ca, sa = np.cos(a), np.sin(a)
            outv = np.stack([ca * c['n0'][0] - sa * c['n0'][1], sa * c['n0'][0] + ca * c['n0'][1]], -1)
            sd = np.minimum(sd, c['r'] * 0.97)                 # never through the corner's centre
            o = c['c'][None] + outv * c['r']; wv = -outv
        p = o + wv * sd[:, None]
        return sample(F, p[:, 0], p[:, 1])

    out = np.zeros((len(P), 4), np.float32)
    for si, sg in enumerate(segs):
        m = seg == si
        if not m.any(): continue
        f, d = frac[m], depth[m]
        px = owner_px(sg, f, d)
        if sg[0] == 'c':
            # the glass rim round a corner: the two sides' rims bent round it (the owner's corners are thick there, and their
            # own pixels would fan out); the tube and groove stay the corner's own, glints and all
            j = sg[1]
            a = owner_px(('s', j), np.ones_like(f), d)
            b = owner_px(('s', (j + 1) % 6), np.zeros_like(f), d)
            w = (f * f * (3 - 2 * f))[:, None]
            rim = a * (1 - w) + b * w
            k = np.clip((d - (BANDS['rim'] + 3)) / 10, 0, 1); k = (k * k * (3 - 2 * k))[:, None]
            px = px * (1 - k) + rim * k
        out[m] = px
    out = out.reshape(H, W, 4)
    depth = depth.reshape(H, W)
    # the glass rim: part way to the border's average opacity at each depth
    db = np.clip(np.round(depth * 2).astype(int), -60, 400) + 60
    prof = np.bincount(db.ravel(), out[..., 3].ravel(), 461) / np.maximum(np.bincount(db.ravel(), None, 461), 1)
    a0 = out[..., 3]
    na = np.where(depth > BANDS['rim'] - 2, a0 * (1 - RIM_MIX) + prof[db] * RIM_MIX, a0)
    col = out[..., :3] / np.maximum(a0, 1)[..., None]
    out = np.dstack([col * na[..., None], na])
    out *= np.clip(1 - (depth - BANDS['fade']) / 6, 0, 1)[..., None]     # past the rim's fade: clear glass, nothing of the corner's middle
    out[..., 3] = np.where(out[..., 3] < 4, 0, out[..., 3])
    return out, lines, corners_s, LM


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--radius', type=float, default=110.0, help='every corner\'s outer radius, in frame pixels (the owner\'s side corners: about 100)')
    p.add_argument('--preview')
    o = p.parse_args()
    F = owner_frame()
    G, lines, cs, LM = build(F, o.radius)
    for j, c in enumerate(cs): print('owner corner', j, 'radius %.0f' % c['r'])
    for s, v in LM.items(): print(s, 'bands (edge, tube edge, rim, fade) median', np.median(v, 0).round(1), 'max fade %.0f' % v[:, 3].max())
    im = Image.fromarray(np.clip(G, 0, 255).round().astype(np.uint8), 'RGBa').convert('RGBA')
    im.save(os.path.join(HERE, 'frame.webp'), 'WEBP', quality=92, method=6)
    print('saved', os.path.join(HERE, 'frame.webp'), im.size)
    if o.preview:
        bg = Image.new('RGBA', im.size, (14, 18, 34, 255)); bg.alpha_composite(im); bg.convert('RGB').save(o.preview)
