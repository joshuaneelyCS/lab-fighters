# The versions of each letter that tools/drip_font.py puts in the Drip font. The owner's alphabet has a purple drip and a purple
# splatter on every letter, and set as words that gives itself away as one stamp per letter ("having drips on every single
# letter gets redundant ... determine which ones have drips so it looks natural", 2026-12-14). So the letters are taken apart:
#   clean   no drip and no splatter: the drip cut off, the foot it ran from closed with its ink line, and the purple pool in
#           the foot painted over with the letters' own white and lavender
#   splat   the clean letter with its splatter behind it
#   drip    the owner's letter as painted
#   run     no splatter, and the drip run on further, or not so far: each letter its own length (RUN)
# Which one a word gets is the font's business (drip_font.py: rules). Everything is worked at K times the picture's size, so
# the new edges come out as soft as the painted ones.
import numpy as np, cv2
from scipy import ndimage as ndi

K = 4
SMALL = set('.,:;\'"+-')       # the little marks: only ever clean (bar a full-size ! ? &)
# how much further each letter's drip runs in its 'run' version, in picture pixels (the painted ones are some 25 long)
RUN = dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?&',
               [13, -8, 16, 11, -7, 15, 9, 14, -8, 16, 12, -6, 15, 10, 16, -8, 12, 15, 10, 14, -7, 16, 11, 14, -8, 12,
                14, -7, 12, 15, 10, -8, 13, 11, 15, -7, 8, -7, 10]))
edt = ndi.distance_transform_edt


def up(img):                   # RGBA bytes -> premultiplied floats, K times the size
    f = img.astype(np.float32) / 255; a = f[..., 3:]
    h, w = img.shape[:2]
    return np.clip(cv2.resize(np.concatenate([f[..., :3] * a, a], 2), (w * K, h * K), interpolation=cv2.INTER_CUBIC), 0, 1)


def down(pm):
    h, w = pm.shape[:2]
    q = cv2.resize(pm.astype(np.float32), (w // K, h // K), interpolation=cv2.INTER_AREA); a = q[..., 3:]
    rgb = np.where(a > 1e-4, q[..., :3] / np.maximum(a, 1e-4), 0)
    return np.round(np.clip(np.concatenate([rgb, a], 2), 0, 1) * 255).astype(np.uint8)


def clear_mist(img):
    """The spray mist goes (alpha under 28), the rest stretched to match: every shadow set under a word tinted it too."""
    g = img.copy()
    g[..., 3] = np.clip((g[..., 3].astype(np.float32) - 28) * 255 / 220, 0, 255).astype(np.uint8)
    g[g[..., 3] == 0] = 0
    return g


class Parts:
    """A letter taken apart (masks at K times its size): paint, the purple pool in its foot, its drips, the longest drip."""
    def __init__(s, img, small=False):
        s.pm = up(img); s.small = small
        s.a = s.pm[..., 3]; s.rgb = s.pm[..., :3] / np.maximum(s.a[..., None], 1e-3)
        lum = s.rgb.mean(2); r, g, b = s.rgb[..., 0], s.rgb[..., 1], s.rgb[..., 2]
        n, lab, st, _ = cv2.connectedComponentsWithStats(((s.a > .5) & (lum > .33)).astype(np.uint8), connectivity=4)
        s.paint = np.zeros(lum.shape, bool)                 # light pieces with white in them (the splatter has none)
        for i in range(1, n):
            m = lab == i
            if st[i, 4] > 60 * K * K and ((lum > .8) & m).sum() > .25 * st[i, 4]: s.paint |= m
        purple = ndi.binary_opening(s.paint & (r - g > .15) & (b > .5), iterations=2)
        # the drips: purple bits of the paint too thin for a disc narrower than any stroke
        k = int((13 if small else 25) * K) | 1
        body = cv2.morphologyEx(s.paint.astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k))) > 0
        n, lab, st, _ = cv2.connectedComponentsWithStats((s.paint & ~body).astype(np.uint8), connectivity=8)
        is_drip = [i for i in range(1, n) if st[i, 4] > 4 * K * K and (purple & (lab == i)).sum() > .4 * st[i, 4]]
        s.drips = np.isin(lab, is_drip)
        s.main = lab == max(is_drip, key=lambda i: st[i, 4]) if is_drip else None
        s.pool = np.zeros_like(s.paint)
        if is_drip:                                          # the purple joined to a drip (the lavender shading is not)
            _, l2, _, _ = cv2.connectedComponentsWithStats(ndi.binary_dilation(purple | s.drips, iterations=K).astype(np.uint8), connectivity=8)
            s.pool = purple & np.isin(l2, [i for i in np.unique(l2[s.drips]) if i])
        s.ink = (s.a > .5) & ~s.paint & (lum < .25)
        s.dark = np.median(s.rgb[s.ink], axis=0)
        s.solid = ndi.binary_fill_holes(s.ink | s.paint)     # the letter's whole shape, ink line and all


def shading(parts, base=None):
    """The letters' shading, learnt from their clean feet: colour by the depth under the edge and the way the edge faces.
    With `base` (all the letters'), one letter's own, falling back on it."""
    nd, na = 60, 36
    acc, cnt = np.zeros((nd, na, 3)), np.zeros((nd, na))
    for s in parts:
        dep, (iy, ix) = edt(ndi.binary_fill_holes(s.paint), return_indices=True)
        yy, xx = np.indices(dep.shape); ang = np.arctan2(iy - yy, ix - xx)
        ys = np.nonzero(s.paint.any(1))[0]
        ok = (s.paint & (np.abs(dep - edt(s.paint)) < 1) & (yy > (ys[0] + ys[-1]) / 2) & (edt(~(s.pool | s.drips)) > 5 * K)
              & (s.rgb[..., 1] <= s.rgb[..., 0] + .03) & (s.rgb.mean(2) > .5))         # (not the lime)
        at = np.minimum((dep[ok] / K * 2).astype(int), nd - 1), ((ang[ok] + np.pi) / (2 * np.pi) * na).astype(int) % na
        np.add.at(acc, at, s.rgb[ok]); np.add.at(cnt, at, 1)
    f = lambda v: ndi.gaussian_filter1d(ndi.gaussian_filter1d(v, 1.0, axis=1, mode='wrap'), .5, axis=0)
    acc, cnt = f(acc), f(cnt)[..., None]
    return acc / np.maximum(cnt, 1e-6) if base is None else (acc + base * 25) / (cnt + 25)


def ease(mask, near, sigma):
    """The mask with the stretches of its outer edge close to the pool (`near`, px) redrawn: the same turn from end to end,
    spread evenly along the way, so the lumps the paint ran from are gone and a rounded foot stays round."""
    cs, hier = cv2.findContours(mask.astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    out = np.zeros(mask.shape, np.uint8)
    for k, c in enumerate(cs):
        c = c[:, 0, :].astype(float)
        if len(c) < 40 or hier[0][k][3] >= 0: continue
        ring = np.r_[c, c[:1]]; L = np.r_[0, np.cumsum(np.hypot(*np.diff(ring, axis=0).T))]; n = int(L[-1])
        q = np.stack([np.interp(np.arange(n), L, ring[:, i]) for i in (0, 1)], 1)
        q = ndi.gaussian_filter1d(q, K, axis=0, mode='wrap')
        z = near[np.clip(q[:, 1].round().astype(int), 0, mask.shape[0] - 1), np.clip(q[:, 0].round().astype(int), 0, mask.shape[1] - 1)] < 2.5
        z = ndi.binary_closing(np.r_[z, z, z], iterations=10 * K)[n:2 * n]
        if z.any() and not z.all():
            s = int(np.nonzero(~z)[0][0]); q, z = np.roll(q, -s, 0), np.roll(z, -s)
            lab, m = ndi.label(z)
            for i in range(1, m + 1):
                ii = np.nonzero(lab == i)[0]
                if len(ii) < 12 * K: continue
                a, b = ii[0], ii[-1]; p = q[a:b + 1]; v = np.diff(p, axis=0)
                th = np.unwrap(np.arctan2(v[:, 1], v[:, 0])); pad = int(4 * sigma * K)
                th = np.pad(th, pad, mode='reflect', reflect_type='odd') if pad < len(th) else np.pad(th, pad, mode='edge')
                th = ndi.gaussian_filter1d(th, sigma * K)[pad:-pad]
                u = np.r_[p[:1], p[0] + np.cumsum(np.stack([np.cos(th), np.sin(th)], 1) * np.hypot(*v.T)[:, None], 0)]
                q[a:b + 1] = u + np.linspace(0, 1, len(u))[:, None] * (p[-1] - u[-1])
        cv2.fillPoly(out, [np.round(q * 16).astype(np.int32)], 1, shift=4)
    for k in range(len(cs)):                                 # the holes as they were
        if hier[0][k][3] >= 0: cv2.drawContours(out, cs, k, 0, -1); cv2.drawContours(out, cs, k, 1, 1)
    return out > 0


def dry(s, shade):
    """The letter without its drips and its pool (premultiplied, K times the size), its splatter still there."""
    if s.main is None: s.line = 11.0; return s.pm
    near = edt(~s.drips) / K; pool = edt(~(s.pool | s.drips)) / K
    foot = ease(s.paint & ~s.drips, pool, 4 if s.small else 9)
    inside = np.where(foot, edt(foot) - .5, .5 - edt(~foot)) / K            # px under the new edge (minus: outside it)
    yy, xx = np.indices(foot.shape)
    # the ink line's width hereabouts, clear of the drips
    rim = s.solid & ~ndi.binary_erosion(s.solid) & (near > 15) & (near < 45) & (inside < -6) & (yy > np.nonzero(s.drips)[0].min() - 25 * K)
    t = s.line = min(max(float(np.median(-inside[rim])) if rim.sum() > 50 else 11.0, 9.5), 13)
    splat = ~s.solid & (s.a > .08) & (s.rgb[..., 2] > .4) & (s.rgb[..., 0] > .25)
    w = np.clip((t + 7 - np.minimum(near, pool + 2)) / 5, 0, 1); w = w * w * (3 - 2 * w)    # 1 by the drip, easing to 0
    a = w * np.clip(t + inside + .5, 0, 1) + (1 - w) * s.a
    a = np.where(splat, np.maximum(a, s.a), a)
    # the foot's paint, from the letters' shading
    dep, (iy, ix) = edt(foot, return_indices=True)
    ang = (np.arctan2(iy - yy, ix - xx) + np.pi) / (2 * np.pi) * shade.shape[1] + 1.5
    ext = np.concatenate([shade[:, -2:], shade, shade[:, :2]], 1); at = [np.clip(dep / K * 2 - .5, 0, shade.shape[0] - 1), ang]
    wt = np.maximum(ndi.gaussian_filter(foot.astype(np.float32), K), .05)
    col = np.stack([ndi.gaussian_filter(np.where(foot, ndi.map_coordinates(ext[..., c], at, order=1, mode='nearest'), 0), K) / wt for c in range(3)], 2)
    cov = np.clip(inside + .5, 0, 1)[..., None]
    redo = np.clip(1 - (np.minimum(pool, edt(~(s.paint ^ foot)) / K) - 2) / 4, 0, 1)[..., None]
    c = redo * (cov * col + (1 - cov) * s.dark) + (1 - redo) * s.rgb
    c = np.where(((inside < -.6) & (w > .02) & ~splat)[..., None], s.dark, c)
    c = np.where((splat & (inside < .5 - t))[..., None], s.rgb, c)
    return np.concatenate([c * a[..., None], a[..., None]], 2)


def unsplat(pm, s):
    """Only the letter's own shape: no splatter."""
    solid = ndi.binary_opening(ndi.binary_fill_holes((pm[..., 3] > .5) & ~((s.rgb[..., 2] > .4) & ~s.paint & ~s.solid)), iterations=3 * K)
    out = pm * np.clip((edt(solid) - edt(~solid)) / K + 1.2, 0, 1)[..., None]
    stain = (edt(~s.paint) > 1.2 * K) & (edt(~s.drips) > (s.line + 2) * K)                  # purple left along the ink line
    out[..., :3] = np.where(stain[..., None], s.dark * out[..., 3:], out[..., :3])
    return out


def rerun(s, dry_pm, dl):
    """The letter as painted, but its longest drip dl px longer (or shorter)."""
    ys = np.nonzero(s.main.any(1))[0]; y0, n = ys[0], len(ys)
    wide = s.main.sum(1).astype(float)
    y = y0 + int(n * .3) + int(np.argmin(wide[y0 + int(n * .3):y0 + int(n * .6)]))       # the drip's waist
    tip = s.main.copy(); tip[:y] = False
    tip_d = edt(~tip) / K
    ink = np.clip(s.line + .5 - tip_d, 0, 1); ink[:y] = 0
    col = np.where((s.paint & s.main)[..., None] | (tip_d < 2)[..., None], s.rgb, s.dark)
    piece = np.concatenate([col * ink[..., None], ink[..., None]], 2)
    off = np.clip((s.line + 3.5 - tip_d) / 3, 0, 1); off[:y] = 0                           # the old drip off ...
    out = s.pm * (1 - off[..., None]) + dry_pm * off[..., None]
    h, w = out.shape[:2]; grow = max(0, dl) * K
    out = np.concatenate([out, np.zeros((grow, w, 4), out.dtype)], 0); lay = np.zeros_like(out)   # ... and the new one on
    if dl >= 0:
        lay[y:y + grow] = piece[y]; lay[y + grow:] = piece[y:h]
    else: lay[y:h + dl * K] = piece[y - dl * K:]
    return lay + out * (1 - lay[..., 3:])


def versions(pieces):
    """pieces: {character: RGBA crop} -> {character: {'clean', 'splat', 'drip', 'run': RGBA}} ('clean' alone for the marks)."""
    P = {c: Parts(img, c in SMALL) for c, img in pieces.items()}
    common = shading([s for c, s in P.items() if c not in SMALL])
    V = {}
    for c, s in P.items():
        d = dry(s, shading([s], common))
        V[c] = {'clean': down(unsplat(d, s))}
        if c in SMALL: continue
        V[c].update(splat=down(d), drip=pieces[c], run=down(unsplat(rerun(s, d, RUN[c]), s) if RUN[c] < 0 else rerun(s, d, RUN[c])))
    return V
