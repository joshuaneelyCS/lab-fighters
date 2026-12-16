#!/usr/bin/env python3
# Puts one of the owner's painted battle arenas into index.html, as the picture the 3D arena lays on its floor:
#   lab   source_assets/arena_floor/lab-arena.webp: a lab floor between glass walls, with equipment beyond the far wall.
#         ARENAPIC: practice, the Sandbox and training.
#   club  source_assets/arena_floor/club-arena.webp: a night-club floor between neon walls, a stage beyond the far wall (the
#         lighting truss, speakers, the DJ's corner). CLUBPIC: matches against someone else (FIGHT, duels).
#
# The painting is drawn from a little off straight down: its floor is wider at the near end than the far end, and the far
# half is a little shorter than the near half. The arena's camera adds its own tilt, so the painting is first straightened
# into a true top-down picture: every painted row's floor (between the walls' inner faces) is stretched to one width, and
# the rows are spaced so the painted centre line lands half way. What is round the floor (walls, equipment) is straightened
# the same way, and its outer edges are stretched outward so the camera never looks past them.
#
# ARENAPIC (CLUBPIC) = {src, w, h, fl: [x, y, w, h], light, lamp}: the straightened picture and, in its pixels, the floor the board
# covers (the outer edges of the two hazard stripes, the walls' inner faces); the map of the sunny patches on that floor (the lab
# only: the club's is empty), and where the light comes from (see below). Replaced where it is (on its own line before KITPIC's
# the first time).
#
#   ~/nova-brain/.venv-voicelab/bin/python -I tools/arena_floor_embed.py [lab|club] [source.webp] [index.html] [straightened.png] [light.png]
import base64, io, json, math, os, re, sys
from PIL import Image, ImageDraw, ImageFilter

here = os.path.dirname(os.path.abspath(__file__))
args = sys.argv[1:]
ROOM = args.pop(0) if args and args[0] in ('lab', 'club') else 'lab'
# measured on each painting: its size; the floor's top (far) and bottom (near) edges, the walls' inner faces there, and the
# painted centre line; the name it goes into the page as
disc = lambda x, y, r: [(x + r * math.cos(i * math.pi / 18), y + r * math.sin(i * math.pi / 18)) for i in range(36)]
ROOMS = {
    'lab': dict(file='lab-arena.webp', size=(851, 1848), YT=288, XLT=56, XRT=794, YB=1640, XLB=38, XRB=812, YM=925, name='ARENAPIC', what="the owner's painted arena",
                # the two round drain covers painted in its tiles, in straightened pixels: painted out (the owner, 2026-12-16)
                erase=[disc(207, 782, 37), disc(711, 1429, 38)], grain=0.12),   # (smooth tiles: hardly any grain)
    # the club: the stripes' outer edges (the far one's top, the near one's bottom, where the lamp ledge covers it) and the walls'
    # neon panels' inner faces; the neon centre line. Its light: the lighting truss over the stage, high over the far end
    'club': dict(file='club-arena.webp', size=(920, 2000), YT=287, XLT=59, XRT=860, YB=1808, XLB=10, XRB=910, YM=997.5, name='CLUBPIC', what="the owner's painted club arena",
                 lamp=((200, -0.3), 1100),
                 # the painted DJ booth in the top right corner (its decks, laptop and headphones), in straightened pixels: painted out,
                 # because the game's own booth stands there (its records spin, its lights play the song) with the DJ behind it. First the
                 # stage's railing is carried on across where the booth's front stood (copied from between two of its posts further left),
                 # then the stage floor behind it is painted over the booth
                 patch=[((540, 312, 705, 392), (745, 312)), ((540, 312, 610, 392), (910, 312))],
                 erase=[[(688, 268), (722, 230), (860, 224), (921, 230), (926, 300), (986, 304), (980, 320), (690, 320)]]),
}
R = ROOMS[ROOM]
SRC = args[0] if len(args) > 0 else os.path.join(here, '..', 'source_assets', 'arena_floor', R['file'])
PAGE = args[1] if len(args) > 1 else os.path.join(here, '..', 'index.html')
YT, XLT, XRT, YB, XLB, XRB, YM = (R[k] for k in ('YT', 'XLT', 'XRT', 'YB', 'XLB', 'XRB', 'YM'))
UNITS = 50 / 92.5      # the lab's painted tiles are about 92.5 px: the board's tiles are 50 units
PAD = 120              # source pixels the painting is stretched out by on every side

im = Image.open(SRC).convert('RGB')
W0, H0 = im.size
assert (W0, H0) == R['size'], f'measured on a {R["size"][0]} x {R["size"][1]} painting, not {W0} x {H0}'

# the painting stretched outward: each edge's last pixels drawn out across the pad
src = Image.new('RGB', (W0 + 2 * PAD, H0 + 2 * PAD))
src.paste(im, (PAD, PAD))
src.paste(im.crop((0, 0, 1, H0)).resize((PAD, H0)), (0, PAD))
src.paste(im.crop((W0 - 1, 0, W0, H0)).resize((PAD, H0)), (W0 + PAD, PAD))
src.paste(src.crop((0, PAD, W0 + 2 * PAD, PAD + 1)).resize((W0 + 2 * PAD, PAD)), (0, 0))
src.paste(src.crop((0, PAD + H0 - 1, W0 + 2 * PAD, PAD + H0)).resize((W0 + 2 * PAD, PAD)), (0, PAD + H0))

# painted row y -> how far down the floor (v: 0 at its far edge, 1 at its near edge): a projective map through the three
# measured rows, v = (a*y + b) / (c*y + 1)
def solve3(ys, vs):
    # a*y + b - c*y*v = v for each pair
    m = [[y, 1, -y * v, v] for y, v in zip(ys, vs)]
    for i in range(3):
        p = max(range(i, 3), key=lambda r: abs(m[r][i])); m[i], m[p] = m[p], m[i]
        for r in range(3):
            if r != i:
                f = m[r][i] / m[i][i]
                m[r] = [a - f * b for a, b in zip(m[r], m[i])]
    return [m[i][3] / m[i][i] for i in range(3)]
a, b, c = solve3([YT, YM, YB], [0, 0.5, 1])
v_of = lambda y: (a * y + b) / (c * y + 1)
y_of = lambda v: (v - b) / (a - c * v)            # its inverse
xl = lambda y: XLT + (XLB - XLT) * (y - YT) / (YB - YT)
xr = lambda y: XRT + (XRB - XRT) * (y - YT) / (YB - YT)

# the straightened picture: the floor FW px wide (the near edge's painted width) and FH tall (the floor's length in
# tiles, at the same scale), with what is round it
FW = XRB - XLB
far_scale = FW / (XRT - XLT)                      # the far half is drawn smaller: straightened, it grows to FW
FH = round((YM - YT) * (1 + far_scale) / 2 + (YB - YM))
SIDE = 70                                         # straightened pixels kept beyond each wall's inner face
top_v, bot_v = v_of(0 - PAD * 0.6), v_of(H0 + PAD * 0.6)
T = round(-top_v * FH)
OH = T + round(bot_v * FH)
OW = FW + 2 * SIDE

def at(X, Y):                                     # straightened (X, Y) -> where it is in the padded painting
    u, v = (X - SIDE) / FW, (Y - T) / FH
    y = y_of(v)
    return xl(y) + u * (xr(y) - xl(y)) + PAD, y + PAD

mesh, BAND = [], 6
for Y in range(0, OH, BAND):
    Y1 = min(OH, Y + BAND)
    q = [*at(0, Y), *at(0, Y1), *at(OW, Y1), *at(OW, Y)]
    mesh.append(((0, Y, OW, Y1), q))
out = src.transform((OW, OH), Image.MESH, mesh, Image.BICUBIC)

def patch(img, moves):
    # each (box, to): what is in box copied to the point to, its sides blended into what is there over 10 px (its top over 8)
    import numpy as np
    a = np.asarray(img, dtype=np.float32).copy()
    for (x0, y0, x1, y1), (tx, ty) in moves:
        src = a[y0:y1, x0:x1].copy(); w, h = x1 - x0, y1 - y0
        k = np.clip(np.minimum(np.arange(w), w - 1 - np.arange(w)) / 10, 0, 1)[None, :, None] * np.clip(np.arange(h) / 8, 0, 1)[:, None, None]   # (its top too)
        a[ty:ty + y1 - y0, tx:tx + w] = src * k + a[ty:ty + y1 - y0, tx:tx + w] * (1 - k)
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))
def erase(img, polys, rough=1):
    # what is under each polygon, painted out: the colours round its edge drawn smoothly across it (a membrane, solved coarse
    # to fine), with a fine grain over it (rough: how much of it), so it reads as more of the same floor
    import numpy as np
    from scipy import ndimage
    a = np.asarray(img, dtype=np.float32)
    m = Image.new('L', img.size, 0); d = ImageDraw.Draw(m)
    for q in polys: d.polygon(q, fill=255)
    M = np.asarray(m, dtype=np.float32) / 255 > 0.5
    ys, xs = np.nonzero(M); y0, y1, x0, x1 = max(0, ys.min() - 24), ys.max() + 25, max(0, xs.min() - 24), xs.max() + 25
    A, K = a[y0:y1, x0:x1].copy(), M[y0:y1, x0:x1]
    fill = A.copy()
    for f in (8, 4, 2, 1):            # coarse to fine: each level starts from the last one's answer
        h, w = K.shape[0] // f, K.shape[1] // f
        small = np.asarray(Image.fromarray(fill.clip(0, 255).astype(np.uint8)).resize((w, h), Image.BOX), dtype=np.float32)
        known = ~np.asarray(Image.fromarray((K * 255).astype(np.uint8)).resize((w, h), Image.BOX)).astype(bool)
        orig = np.asarray(Image.fromarray(A.clip(0, 255).astype(np.uint8)).resize((w, h), Image.BOX), dtype=np.float32)
        for _ in range(400 if f > 1 else 250):
            avg = ndimage.uniform_filter(small, size=(3, 3, 1), mode='nearest')
            small = np.where(known[..., None], orig, avg)
        fill = np.where(K[..., None], np.asarray(Image.fromarray(small.clip(0, 255).astype(np.uint8)).resize((K.shape[1], K.shape[0]), Image.BICUBIC), dtype=np.float32), A)
    rng = np.random.default_rng(7)     # a concrete grain over it
    grain = ndimage.gaussian_filter(rng.normal(0, 1, K.shape), 0.8) * 9 + ndimage.gaussian_filter(rng.normal(0, 1, K.shape), 4) * 14
    fill = fill * (1 + rough * grain[..., None] / 255)
    soft = ndimage.gaussian_filter(K.astype(np.float32), 3)[..., None]
    A = A * (1 - soft) + fill * soft
    a[y0:y1, x0:x1] = A
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))
if R.get('patch'): out = patch(out, R['patch'])
if R.get('erase'): out = erase(out, R['erase'], R.get('grain', 1))

buf = io.BytesIO()
out.save(buf, 'WEBP', quality=84, method=6)
b64 = base64.b64encode(buf.getvalue()).decode()
# ---------- the sunlight: where it falls on the floor, and where it comes from ----------
# The painting's floor has two sunny patches by the left wall, crossed by the shadows of a window's bars. LIGHT is a map
# of them over the floor (white in full sun): the warm, bright, peach-tinted pixels, leaving out the green and purple
# paint (filled in from the light round the green splash), the yellow stripes, the glowing centre line and the right half
# (only the walls' lamps glow there). The bars' shadows run up and to the right on the far patch and down and to the
# right on the near one: they meet LAMP_FLOOR (board units across, and a share of the board's length down), off the left
# wall, where the window's light comes from; LAMP_UP is how high it is (its shadows: about 2/3 as long as things are tall
# mid-board).
LAMP_FLOOR, LAMP_UP = R.get('lamp', ((-200, 0.38), 650))
fl_rect = out.crop((SIDE, T, SIDE + FW, T + FH))
fp = fl_rect.load()
mask = Image.new('L', fl_rect.size); mp = mask.load()
green = Image.new('L', fl_rect.size); gp = green.load()
for y in range(FH):
    v = y / FH
    if v < 0.022 or v > 0.978 or abs(v - 0.5) < 0.012: continue
    for x in range(FW // 2 + 60):
        r, g, b_ = fp[x, y]
        if r < g - 3: gp[x, y] = 255; continue          # green paint
        if b_ > r + 12: continue                          # purple paint
        w = (r - b_) + 0.35 * ((r + g + b_) / 3 - 200)
        mp[x, y] = max(0, min(255, int((w - 4) / 30 * 255)))
round_green = mask.filter(ImageFilter.MaxFilter(31)).point(lambda q: int(q * 0.85))
mask = Image.composite(round_green, mask, green.filter(ImageFilter.MaxFilter(5)))
mask = mask.filter(ImageFilter.GaussianBlur(3)).resize((FW // 4, FH // 4), Image.LANCZOS)
mbuf = io.BytesIO(); mask.save(mbuf, 'PNG', optimize=True)
light = 'data:image/png;base64,' + base64.b64encode(mbuf.getvalue()).decode() if ROOM == 'lab' else ''   # (the club has no sun)
if len(args) > 3: mask.save(args[3])

meta = {'w': OW, 'h': OH, 'fl': [SIDE, T, FW, FH], 'lamp': [LAMP_FLOOR[0], LAMP_FLOOR[1], LAMP_UP]}
NAME = R['name']
line = f"const {NAME} = Object.assign({json.dumps(meta, separators=(',', ':'))}, {{light: '{light}', src: 'data:image/webp;base64,{b64}'}});   // {R['what']}, straightened (tools/arena_floor_embed.py)"

page = open(PAGE, encoding='utf-8').read()
if re.search(rf'^const {NAME} = ', page, re.M):
    page = re.sub(rf'^const {NAME} = .*$', lambda m: line, page, count=1, flags=re.M)
else:
    i = page.index('\nconst KITPIC = ') + 1   # its own line, just before the Lab Kit's pictures
    page = page[:i] + line + '\n' + page[i:]
open(PAGE, 'w', encoding='utf-8').write(page)
if len(args) > 2: out.save(args[2])
print(f'{NAME}: {OW}x{OH}, light map {mask.size[0]}x{mask.size[1]} ({len(mbuf.getvalue()) // 1024} KB), floor {meta["fl"]} ({FW * UNITS:.0f} x {FH * UNITS:.0f} units at the lab\'s tile size), {len(buf.getvalue()) // 1024} KB')
