# The light on the rarer cards' frames (index.html, ".hx.rar.r-hyper" and its neighbours), as SVG pictures for CSS:
#   facets   the Hyper frame cut like a pink crystal: a ring of triangles, two rows of them along each side, lit from the top left
#   stars    the little four-point glints on the Hyper (three) and the Prime (one) frames
# The owner asked for it, 2026-12-21: the Hyper "a pink crystal light shining through", not just a pink border.
#
#   python3 tools/cards/crystal.py          prints the three url()s to paste into index.html's card CSS
#
# Every picture is drawn in the card box's own units, 100 x 115.47 (a regular hexagon, pointy top), stretched over the card.
import math, random, urllib.parse

W, H = 100, 115.47
CX, CY = W / 2, H / 2
PINK = ['#a8137a', '#cf2c9c', '#ec4fb6', '#ff74c9', '#ff9fd9', '#ffcbec', '#ffeef9']   # dark to light (they are hard-light tints: see the CSS)
LILAC = '#dcc0ff'                                                                      # one facet in about sixteen catches a little violet


def hexpt(i, ap):
    """Corner i (0 the top one, then clockwise) of the regular hexagon round the centre whose sides are ap from it."""
    R = ap / math.cos(math.pi / 6); a = math.radians(-90 + 60 * i)
    return (CX + R * math.cos(a), CY + R * math.sin(a))


def lerp(p, q, t): return (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)


def rgb(c): return tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))


def tone(t, pal):
    t = max(0.0, min(1.0, t)); n = len(pal) - 1; i = min(n - 1, int(t * n)); f = t * n - i
    a, b = rgb(pal[i]), rgb(pal[i + 1])
    return '#%02x%02x%02x' % tuple(round(a[k] + (b[k] - a[k]) * f) for k in range(3))


def num(p): return ('%.1f %.1f' % p).replace('.0 ', ' ').replace('.0', '')


def facets(pal=PINK, seed=7, seg=4, outer=50.6, mid=46.2, inner=41.5, light=(-0.55, -0.83), centre=0.36):
    """Each side in seg pieces, each piece in an outer and an inner row (the middle line wanders a little), each of those in two
    triangles. A facet is lighter the more it faces the light: the outer row faces out, the inner one in. centre: the tone of a facet
    side-on, below the middle so that pink stays the colour and only some facets go nearly white (the owner wants it pink)."""
    rnd = random.Random(seed); tris = []
    for s in range(6):
        nx, ny = math.cos(math.radians(-60 + 60 * s)), math.sin(math.radians(-60 + 60 * s))   # the side's outward normal
        face = nx * light[0] + ny * light[1]
        O = [lerp(hexpt(s, outer), hexpt(s + 1, outer), j / seg) for j in range(seg + 1)]
        I = [lerp(hexpt(s, inner), hexpt(s + 1, inner), j / seg) for j in range(seg + 1)]
        M = []
        for j in range(seg + 1):
            inside = 0 < j < seg
            ap = mid + (rnd.uniform(-1.3, 1.3) if inside else 0)
            M.append(lerp(hexpt(s, ap), hexpt(s + 1, ap), j / seg + (rnd.uniform(-0.07, 0.07) if inside else 0)))
        for j in range(seg):
            flip = (j + s) % 2
            for a, b, c, d, row in ((O[j], O[j + 1], M[j + 1], M[j], 1), (M[j], M[j + 1], I[j + 1], I[j], -1)):
                for k, tri in enumerate([(a, b, c), (a, c, d)] if flip else [(a, b, d), (b, c, d)]):
                    col = tone(centre + 0.32 * face * row + rnd.uniform(-0.34, 0.34) + (0.08 if k else -0.04), pal)
                    tris.append((tri, LILAC if rnd.random() < 0.06 else col))
    ring = 'M' + 'L'.join(num(hexpt(i, outer)) for i in range(6)) + 'ZM' + 'L'.join(num(hexpt(i, inner)) for i in range(6)) + 'Z'
    body = f'<path d="{ring}" fill="{tone(0.5, pal)}" fill-rule="evenodd"/>' + ''.join(f'<path d="M{"L".join(num(p) for p in t)}Z" fill="{c}"/>' for t, c in tris)
    return svg(body)


STAR = 'M0-7C.35-1.2 1.2-.35 7 0C1.2.35.35 1.2 0 7C-.35 1.2-1.2.35-7 0C-1.2-.35-.35-1.2 0-7Z'


def stars(spots):
    """Four-point glints on the frame (x, y in card units, and a size), each with a bright core."""
    return svg('<g fill="#fff">' + ''.join(f'<path transform="translate({x} {y}) scale({s})" d="{STAR}"/><circle cx="{x}" cy="{y}" r="{1.6 * s:.2f}"/>' for x, y, s in spots) + '</g>')


def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 115.47" preserveAspectRatio="none">{body}</svg>'


def url(s): return 'url("data:image/svg+xml,' + urllib.parse.quote(s.replace('"', "'"), safe=" =:/';,.-") + '")'


if __name__ == '__main__':
    print('facets      ', url(facets()))
    print('hyper stars ', url(stars([(25.5, 13.5, 1.0), (96.2, 64, 0.75), (8.5, 86, 0.6)])))
    print('prime star  ', url(stars([(23, 15, 0.7)])))
