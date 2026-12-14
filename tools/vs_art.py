# The versus screen's VS (js/present.js, css/present.css .px-vs): cut from the owner's sheet of battle art (a VS on a lime
# burst with purple paint splattered round it; a blank burst; a purple splat; two slashes) and split into layers, so the
# VS can slam down on its own and its paint splatter out from behind it as it lands.
#   <venv>/bin/python -I tools/vs_art.py [sheet] [out dir]      (needs pillow; the sheet is transparent)
#   defaults: source_assets/vs/vs-sheet.webp, media/present
# Writes, each the same size, the burst's middle at the middle (so each scales out from the same point):
#   vs.webp        the badge: the lime burst, its ink outline and the VS lettering (with the lettering's own drips)
#   vs-paint.webp  the purple paint touching the badge, from behind it
#   vs-drops.webp  the loose drops of paint round it
# (The sheet's other pieces, the blank burst, the purple splat and the slashes, aren't used.)
import sys, os
from PIL import Image

SHEET = sys.argv[1] if len(sys.argv) > 1 else 'source_assets/vs/vs-sheet.webp'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'media/present'
os.makedirs(OUT, exist_ok=True)
im = Image.open(SHEET).convert('RGBA')
W, H = im.size
px = im.load()
SOLID = 16                  # alpha above this counts as paint


def components(box, keep):
    """The connected pieces of paint inside box (x0, y0, x1, y1), as lists of pixels; keep(piece bbox) picks which."""
    x0, y0, x1, y1 = box
    seen, out = set(), []
    for y in range(y0, y1):
        for x in range(x0, x1):
            if (x, y) in seen or px[x, y][3] <= SOLID: continue
            st, piece = [(x, y)], []
            seen.add((x, y))
            while st:
                cx, cy = st.pop(); piece.append((cx, cy))
                for q in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                    if x0 <= q[0] < x1 and y0 <= q[1] < y1 and q not in seen and px[q][3] > SOLID:
                        seen.add(q); st.append(q)
            xs = [p[0] for p in piece]; ys = [p[1] for p in piece]
            if keep((min(xs), min(ys), max(xs), max(ys)), len(piece)): out.append(piece)
    return out


def components_of(pixels):
    """pixels (a set) in their connected pieces."""
    left, out = set(pixels), []
    while left:
        st = [left.pop()]; piece = set(st)
        while st:
            c = st.pop()
            for q in ((c[0] + 1, c[1]), (c[0] - 1, c[1]), (c[0], c[1] + 1), (c[0], c[1] - 1)):
                if q in left: left.discard(q); piece.add(q); st.append(q)
        out.append(piece)
    return out


def grow(pixels, by):
    """pixels (a set) and everything within `by` of them (a square neighbourhood)."""
    out = set(pixels)
    for _ in range(by):
        out |= {(x + dx, y + dy) for (x, y) in out for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))}
    return out


# ---------- the VS: the bottom-left of the sheet (the blank burst starts just right of it, at x 572) ----------
VS_BOX = (0, 520, 571, H)
vs_pieces = components(VS_BOX, lambda b, n: (b[0] + b[2]) / 2 < 566)
vs_px = {p for piece in vs_pieces for p in piece}


def kind(c):
    r, g, b, a = c
    if a <= 128: return 'edge'
    if max(r, g, b) < 75: return 'ink'                            # the outline (and the burst's darkest shading)
    if b - g > 100 and r - g > 40: return 'purple'                # the splattered paint
    if g > 90 and g > b + 40: return 'lime'                       # the burst
    if min(r, g, b) > 120: return 'light'                         # the lettering, and its pale lavender drips
    return 'other'


# the badge's own pixels: everything that is not purple paint, then whatever they enclose (the paint inside the lettering
# stays with it): flood the outside in from the edges, through transparency and purple paint only
xs = [p[0] for p in vs_px]; ys = [p[1] for p in vs_px]
bx0, by0, bx1, by1 = min(xs) - 2, min(ys) - 2, max(xs) + 3, max(ys) + 3
solid = {p for p in vs_px if kind(px[p]) in ('ink', 'lime', 'light', 'other')}
outside, st = set(), [(bx0, by0)]
outside.add((bx0, by0))
while st:
    x, y = st.pop()
    for q in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if bx0 <= q[0] < bx1 and by0 <= q[1] < by1 and q not in outside and q not in solid:
            outside.add(q); st.append(q)
badge = {(x, y) for y in range(by0, by1) for x in range(bx0, bx1) if (x, y) not in outside and px[x, y][3] > 0}
# its soft outer edge: the half-transparent pixels round it that aren't purple paint
soft = {p for p in grow(badge, 1) - badge if 0 <= p[0] < W and 0 <= p[1] < H and px[p][3] > 0 and kind(px[p]) != 'purple'}
badge |= soft
# specks of light not joined to it (the sheet's little sparkles) go with the drops
main = max(components_of(badge), key=len)
specks = badge - main
badge = main
# the thin purple rim round the burst (and where each splash meets it) stays on the badge: all the paint within RIM px of it
RIM = 7
badge |= {p for p in grow(badge, RIM) if p in vs_px or 0 <= p[0] < W and 0 <= p[1] < H and 0 < px[p][3] <= SOLID}

# the paint: the rest of the VS's pixels; the pieces touching the badge are its splash, the loose ones its drops
paint = vs_px - badge - specks
near = grow(badge, 2)
splash, drops = set(), set()
seen = set()
for p in paint:
    if p in seen: continue
    st, piece = [p], []
    seen.add(p)
    while st:
        c = st.pop(); piece.append(c)
        for q in ((c[0] + 1, c[1]), (c[0] - 1, c[1]), (c[0], c[1] + 1), (c[0], c[1] - 1)):
            if q in paint and q not in seen: seen.add(q); st.append(q)
    (splash if any(c in near for c in piece) else drops).update(piece)
drops |= specks
# the faint, almost transparent pixels round everything (below SOLID) go with whatever they touch
faint = {(x, y) for y in range(by0, by1) for x in range(bx0, bx1) if 0 < px[x, y][3] <= SOLID and (x, y) not in badge}
for p in faint:
    nb = [(p[0] + dx, p[1] + dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1)]
    (drops if any(q in drops for q in nb) else splash).add(p)

# the middle: the lime burst's centre
lime = [p for p in badge if kind(px[p]) == 'lime']
cx = round(sum(p[0] for p in lime) / len(lime)); cy = round(sum(p[1] for p in lime) / len(lime))
allx = [p[0] for p in vs_px | faint]; ally = [p[1] for p in vs_px | faint]
half = max(cx - min(allx), max(allx) - cx, cy - min(ally), max(ally) - cy) + 6
S = 2 * half
print('VS: centre', (cx, cy), 'size', S, 'badge', len(badge), 'splash', len(splash), 'drops', len(drops))


def layer(pixels, name):
    out = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    o = out.load()
    for (x, y) in pixels:
        o[x - cx + half, y - cy + half] = px[x, y]
    out.save(os.path.join(OUT, name), 'WEBP', quality=92, method=6, alpha_quality=100)
    print(name, os.path.getsize(os.path.join(OUT, name)), 'bytes')


layer(badge, 'vs.webp')
layer(splash, 'vs-paint.webp')
layer(drops, 'vs-drops.webp')
