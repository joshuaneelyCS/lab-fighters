#!/usr/bin/env python3
# Puts the owner's painted battle arena (source_assets/arena_floor/lab-arena.webp: a lab floor between glass walls, with
# equipment beyond the far wall) into index.html as ARENAPIC, the picture the 3D arena lays on its floor.
#
# The painting is drawn from a little off straight down: its floor is wider at the near end than the far end, and the far
# half is a little shorter than the near half. The arena's camera adds its own tilt, so the painting is first straightened
# into a true top-down picture: every painted row's floor (between the walls' inner faces) is stretched to one width, and
# the rows are spaced so the painted centre line lands half way. What is round the floor (walls, equipment) is straightened
# the same way, and its outer edges are stretched outward so the camera never looks past them.
#
# ARENAPIC = {src, w, h, fl: [x, y, w, h], light, lamp}: the straightened picture and, in its pixels, the floor the board covers
# (the outer edges of the two hazard stripes, the walls' inner faces); the map of the sunny patches on that floor, and where
# their light comes from (see below). Replaced where it is (on its own line before KITPIC's the first time).
#
#   ~/nova-brain/.venv-voicelab/bin/python -I tools/arena_floor_embed.py [source.webp] [index.html] [straightened.png] [light.png]
import base64, io, json, os, re, sys
from PIL import Image, ImageFilter

here = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets', 'arena_floor', 'lab-arena.webp')
PAGE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')

# measured on the 851 x 1848 painting: the floor's top (far) and bottom (near) edges, the walls' inner faces there, and the
# painted centre line
YT, XLT, XRT = 288, 56, 794
YB, XLB, XRB = 1640, 38, 812
YM = 925
UNITS = 50 / 92.5      # the painted tiles are about 92.5 px: the board's tiles are 50 units
PAD = 120              # source pixels the painting is stretched out by on every side

im = Image.open(SRC).convert('RGB')
W0, H0 = im.size
assert (W0, H0) == (851, 1848), f'measured on an 851 x 1848 painting, not {W0} x {H0}'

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
LAMP_FLOOR, LAMP_UP = (-200, 0.38), 650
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
light = 'data:image/png;base64,' + base64.b64encode(mbuf.getvalue()).decode()
if len(sys.argv) > 4: mask.save(sys.argv[4])

meta = {'w': OW, 'h': OH, 'fl': [SIDE, T, FW, FH], 'lamp': [LAMP_FLOOR[0], LAMP_FLOOR[1], LAMP_UP]}
line = f"const ARENAPIC = Object.assign({json.dumps(meta, separators=(',', ':'))}, {{light: '{light}', src: 'data:image/webp;base64,{b64}'}});   // the owner's painted arena, straightened (tools/arena_floor_embed.py)"

page = open(PAGE, encoding='utf-8').read()
if re.search(r'^const ARENAPIC = ', page, re.M):
    page = re.sub(r'^const ARENAPIC = .*$', lambda m: line, page, count=1, flags=re.M)
else:
    i = page.index('\nconst KITPIC = ') + 1   # its own line, just before the Lab Kit's pictures
    page = page[:i] + line + '\n' + page[i:]
open(PAGE, 'w', encoding='utf-8').write(page)
if len(sys.argv) > 3: out.save(sys.argv[3])
print(f'arena picture: {OW}x{OH}, light map {mask.size[0]}x{mask.size[1]} ({len(mbuf.getvalue()) // 1024} KB), floor {meta["fl"]} ({FW * UNITS:.0f} x {FH * UNITS:.0f} units at its own tile size), {len(buf.getvalue()) // 1024} KB')
