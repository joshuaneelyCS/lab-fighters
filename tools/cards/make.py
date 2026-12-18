# Makes a construct's card: its picture behind glass, in the owner's hex frame (frame.webp, the owner's own picture, 2026-12-18).
# Every construct card is made with this, so they all share the one frame.
#
#   python3 tools/cards/make.py <art> <out.webp> [--hex cx,cy,a] [--zoom z] [--shift dx,dy] [--embed NAME] [--preview p.png]
#   python3 tools/cards/make.py --all [DIR] [--preview] [--embed] [--only spear,wall]   (the game's cards, as cards.json lists them)
#
# Needs Pillow, numpy and scipy (~/.lab-fighters/content-venv/bin/python has them).
#
# <art>   any picture. What shows through the window is a regular pointy-top hexagon of it:
#         --hex cx,cy,a  its centre and half-width (centre to the flat side), in the art's pixels;
#         without it, the biggest such hexagon that fits the picture, at its centre.
#         --zoom 1.2 shows less of it (closer), --shift dx,dy moves that hexagon (art pixels).
#         A picture with transparency is laid on the lab-night backdrop first.
# out     440 x 508 webp with transparency round the frame: the card box every card face fills (.hx, a regular hexagon).
#         --embed NAME writes it into index.html as the data URL of `const NAME` (STARPIC, WALLPIC...) instead.
#
# A new construct's card: put its picture in source_assets/cards/ (a painting or a render, ideally 1000 px or more across, the
# construct in the middle with room round it: the window is a hexagon), add it to cards.json with the name of its picture
# constant, add `const NAMEPIC = 'data:image/webp;base64,'` to index.html (and the card to its ART and LOAD.ready lists), then
#   python3 tools/cards/make.py --all /tmp/cards --preview --only <id>      look at /tmp/cards/<id>.png
#   python3 tools/cards/make.py --all --embed --only <id>                    into index.html
# and run tests/card-frame.test.mjs.
#
# Layers, back to front: the art; the glass (a shadow where the art meets the frame, a cool sheen from above, a wide and a
# thin glare across the top left, a faint shine along the bottom); the owner's frame, whose own bevel is glass too.
import argparse, base64, io, json, math, os, re, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
OW, OH = 440, 508                 # the card box (a regular hexagon: 508 = 440 / cos 30)
S = 2                             # worked at twice that, then scaled down
WW, WH = OW * S, OH * S


def premul_resize(im, size, box=None):
    return im.convert('RGBa').resize(size, Image.LANCZOS, box=box).convert('RGBA')


def frame():
    """The owner's frame cut to its own edge and fitted to the card box (it is 2% squatter than a regular hexagon)."""
    fr = Image.open(os.path.join(HERE, 'frame.webp')).convert('RGBA')
    a = np.asarray(fr)[..., 3]
    ys, xs = np.where(a > 128)
    fr = premul_resize(fr, (WW, WH), box=(int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1))
    f = np.asarray(fr).astype(np.float32) / 255
    f[..., 3] = np.where(f[..., 3] < 4 / 255, 0, f[..., 3])       # no haze round the outside
    return f


def window(fa):
    """The see-through middle: where the frame is less than solid, joined to the centre."""
    lab, _ = nd.label(fa < 0.98)
    win = lab == lab[WH // 2, WW // 2]
    ys, xs = np.where(win)
    cx, cy = (xs.min() + xs.max() + 1) / 2, (ys.min() + ys.max() + 1) / 2
    dx, dy = np.abs(xs + 0.5 - cx), np.abs(ys + 0.5 - cy)
    need = float(np.max(np.maximum(dx, 0.5 * dx + 0.8660254 * dy)))   # the smallest regular hexagon round it
    return win, cx, cy, need


def backdrop(w, h):
    """Lab night behind a picture that has no background of its own."""
    y, x = np.mgrid[0:h, 0:w].astype(np.float32)
    r = np.hypot((x - w / 2) / w, (y - h * 0.45) / h)
    top, edge = np.array([0.20, 0.24, 0.42]), np.array([0.04, 0.05, 0.11])
    t = np.clip(r / 0.7, 0, 1)[..., None]
    return top * (1 - t) + edge * t


def art_layer(path, hexspec, zoom, shift, cx, cy, need):
    im = Image.open(path)
    im = im.convert('RGBA') if im.mode in ('RGBA', 'LA', 'P') else im.convert('RGB')
    W, H = im.size
    if im.mode == 'RGBA' and np.asarray(im)[..., 3].min() < 250:
        bg = Image.fromarray((backdrop(W, H) * 255).astype(np.uint8), 'RGB').convert('RGBA')
        bg.alpha_composite(im)
        im = bg
    im = im.convert('RGB')
    if hexspec: hx, hy, ha = hexspec
    else: hx, hy, ha = W / 2, H / 2, min(W / 2, H / 2 * 0.8660254)
    ha /= zoom
    hx, hy = hx + shift[0], hy + shift[1]
    A = need + 3 * S                                # a little past the window, under the frame
    k = ha / A                                      # art pixels per work pixel
    pad = int(max(W, H))                            # edge pixels repeat where the box runs off the picture
    big = Image.fromarray(np.pad(np.asarray(im), ((pad, pad), (pad, pad), (0, 0)), mode='edge'))
    box = (hx - cx * k + pad, hy - cy * k + pad, hx + (WW - cx) * k + pad, hy + (WH - cy) * k + pad)
    out = big.resize((WW, WH), Image.LANCZOS, box=box)
    return np.asarray(out).astype(np.float32) / 255, k


GL = {'pane': 0.16, 'thin': 0.42, 'film': 0.14, 'faint': 0.12}   # how strong each reflection is


def screen(base, light, amt):
    amt = amt[..., None] if amt.ndim == 2 else amt
    return 1 - (1 - base) * (1 - np.clip(light * amt, 0, 1))


def glass(rgb, win, fa, cx, cy):
    y, x = np.mgrid[0:WH, 0:WW].astype(np.float32)
    seen = (fa < 0.5) & win                                       # where the art is more than half seen
    d = nd.distance_transform_edt(seen) / S                       # card pixels in from the frame's inner edge
    # set back behind the glass: a soft shadow where the art meets the frame
    rgb = rgb * (1 - 0.42 * np.exp(-d / 7.0))[..., None]
    # the glass itself: the faintest cool tint
    rgb = rgb * 0.95 + np.array([0.80, 0.88, 1.0]) * 0.05
    u = (x - cx) / WW, (y - cy) / WH
    # a cool sheen from above, gone by the middle
    top = np.clip(1 - (y / WH) / 0.55, 0, 1) ** 2
    rgb = screen(rgb, np.array([0.82, 0.9, 1.0]), 0.16 * top)
    # glare, across the top left ("/"): the pane catching a light, with a crisp lower edge, brightest in the corner;
    # under it a thin bright streak, then a fainter one; all fade along their length
    t = (u[0] * 0.5 + u[1] * 0.8660254)                           # across the bands (up-left is negative)
    s = (u[0] * 0.8660254 - u[1] * 0.5)                           # along them
    along = np.exp(-((s + 0.06) / 0.5) ** 2)
    edge = -0.20
    pane = np.clip((edge - t) / 0.006 + 0.5, 0, 1) * (0.55 + 0.45 * np.clip((edge - t) / 0.3, 0, 1))
    thin = np.exp(-((t - (edge + 0.055)) / 0.009) ** 2)
    faint = np.exp(-((t - (edge + 0.10)) / 0.02) ** 2)
    rgb = screen(rgb, np.array([0.9, 0.95, 1.0]), GL['pane'] * pane * along)
    film = np.stack([np.exp(-((t - (edge + 0.07)) / 0.012) ** 2), np.zeros_like(t), np.exp(-((t - (edge + 0.04)) / 0.012) ** 2)], -1)
    rgb = screen(rgb, np.array([1.0, 1.0, 1.0]), GL['thin'] * thin * along)
    rgb = screen(rgb, np.array([0.55, 0.85, 1.0]) * film[..., :1] + np.array([1.0, 0.6, 0.9]) * film[..., 2:], (GL['film'] * along)[..., None])   # a thin-film tint either side of it
    rgb = screen(rgb, np.array([0.9, 0.95, 1.0]), GL['faint'] * faint * along)
    # a faint shine along the bottom, as glass catches the room's light
    low = np.clip(((y / WH) - 0.72) / 0.28, 0, 1) ** 2
    rgb = screen(rgb, np.array([0.75, 0.85, 1.0]), 0.10 * low)
    return rgb


def make(art, hexspec=None, zoom=1.0, shift=(0, 0)):
    f = frame()
    fa = f[..., 3]
    win, cx, cy, need = window(fa)
    rgb, k = art_layer(art, hexspec, zoom, shift, cx, cy, need)
    if k < 0.45: print(f'  note: the art is shown {1 / k / S:.2f}x its size; a bigger picture would be sharper', file=sys.stderr)
    rgb = glass(rgb, win, fa, cx, cy)
    under = nd.binary_dilation(win, iterations=6 * S) & (fa > 0.02) | win   # the art reaches under the frame, never past it
    under = nd.gaussian_filter(under.astype(np.float32), 0.7)
    # the frame over the art (both premultiplied)
    out_rgb = f[..., :3] * fa[..., None] + rgb * under[..., None] * (1 - fa[..., None])
    out_a = fa + under * (1 - fa)
    col = np.where(out_a[..., None] > 1e-4, out_rgb / np.maximum(out_a[..., None], 1e-4), 0)
    im = Image.fromarray(np.dstack([np.clip(col, 0, 1), np.clip(out_a, 0, 1)]).__mul__(255).round().astype(np.uint8), 'RGBA')
    return premul_resize(im, (OW, OH))


def save(im, out=None, embed=None, preview=None):
    buf = io.BytesIO()
    im.save(buf, 'WEBP', quality=88, method=6)
    data = buf.getvalue()
    if out:
        open(out, 'wb').write(data)
        print('saved', out, len(data), 'bytes')
    if embed:
        path = os.path.join(ROOT, 'index.html')
        html = open(path, encoding='utf-8').read()
        url = 'data:image/webp;base64,' + base64.b64encode(data).decode()
        html, n = re.subn(r"(const %s = ')data:image/[a-z]+;base64,[A-Za-z0-9+/=]+(')" % re.escape(embed), lambda m: m.group(1) + url + m.group(2), html)
        if n != 1: sys.exit(f'const {embed} not found in index.html')
        open(path, 'w', encoding='utf-8').write(html)
        print('embedded', embed, len(data), 'bytes')
    if preview:
        bg = Image.new('RGBA', im.size, (14, 18, 34, 255))
        bg.alpha_composite(im)
        bg.convert('RGB').save(preview)


def nums(s, n):
    v = [float(x) for x in s.split(',')]
    if len(v) != n: raise argparse.ArgumentTypeError(f'needs {n} numbers')
    return v


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('art', nargs='?')
    p.add_argument('out', nargs='?')
    p.add_argument('--hex', type=lambda s: nums(s, 3))
    p.add_argument('--zoom', type=float, default=1.0)
    p.add_argument('--shift', type=lambda s: nums(s, 2), default=(0, 0))
    p.add_argument('--embed', nargs='?', const=True)
    p.add_argument('--preview', nargs='?', const=True, help='a png on the lab-night colour, to look at')
    p.add_argument('--all', nargs='?', const='', metavar='DIR', help='every card in cards.json; webp (and with --preview, png) files go in DIR')
    p.add_argument('--only', help='with --all: just these cards (spear,wall...)')
    p.add_argument('--src', default=os.path.join(ROOT, 'source_assets', 'cards'),
                   help='where cards.json\'s pictures are (with --all; source_assets is in the main folder, not in worktrees)')
    o = p.parse_args()
    if o.all is not None:
        if not os.path.isdir(o.src): o.src = os.path.join(os.path.expanduser('~'), 'lab-fighters', 'source_assets', 'cards')
        only = o.only.split(',') if o.only else None
        for k, c in json.load(open(os.path.join(HERE, 'cards.json'))).items():
            if k.startswith('_') or (only and k not in only): continue
            print(k, '<-', c['art'])
            im = make(os.path.join(o.src, c['art']), c.get('hex'), c.get('zoom', 1.0), c.get('shift', (0, 0)))
            d = o.all
            save(im, os.path.join(d, k + '.webp') if d else None, c['const'] if o.embed else None,
                 os.path.join(d, k + '.png') if d and o.preview else None)
    else:
        if not o.art: p.error('give a picture, or --all')
        pv = o.preview if isinstance(o.preview, str) else (os.path.splitext(o.out)[0] + '.png' if o.preview and o.out else None)
        save(make(o.art, o.hex, o.zoom, o.shift), o.out, o.embed if isinstance(o.embed, str) else None, pv)
