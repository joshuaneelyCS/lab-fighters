# The emblem on every specimen case: the game's own logo (BAD CHEMISTRY) on a dark glass hexagon, in place of the flask
# the Meshy models came with. The case renders (tools/blender/lab_kit_case.py, tools/blender/lab_box.py) print it onto
# the flattened emblem plate. It is taken from the loading screen's two logo layers in index.html (#btChem, #btBadPic:
# CHEMISTRY and the purple BAD, made by tools/logo.py), so it is the same logo as on the loading screen.
#   <venv>/bin/python -I tools/case_emblem.py <index.html> <out dir>      (needs numpy and pillow)
# Writes, square, the hexagon in the middle (pointed at the sides like the cases' own; its corners at 0.96 of the half width):
#   emblem.png       what it looks like
#   emblem_glow.png  what glows (the lime, the purple and the rim), on black
#   badge.png, badge_glow.png   the same with no rim and the logo across the middle: for the crate's octagonal roof badge
import sys, re, io, base64, os
import numpy as np
from PIL import Image, ImageFilter

html_p, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
S = 1024                    # the picture's size
R = 0.96 * S / 2            # the hexagon's corner radius in it (the renders map the case's own hexagon onto this)
FIT = 0.86                  # the logo's width against the hexagon's (it is wide: a little of BAD's spray reaches the edges)
BADGE_FIT = 0.84            # on the crate's roof badge: the logo's width against the whole square
LOGO_Y = 0.02               # nudged up a touch (its slime drips hang below)
PLATE_IN, PLATE_OUT = (44, 30, 92), (16, 11, 38)       # deep indigo glass, lighter in the middle
RIM = (178, 236, 58)                                    # the logo's lime
SAT = float(os.environ.get("EMBLEM_SAT", 1.3))          # the logo's colours a little richer: the render's tone mapping pales them

html = open(html_p).read()
def layer(idn):
    m = re.search(r'id="%s"[^>]*?src="data:image/\w+;base64,([^"]+)"' % idn, html) or \
        re.search(r'src="data:image/\w+;base64,([^"]+)"[^>]*?id="%s"' % idn, html)
    if not m: sys.exit('no #%s in %s' % (idn, html_p))
    return Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGBA')
logo = layer('btChem')
logo.alpha_composite(layer('btBadPic'))                 # BAD is sprayed over CHEMISTRY
logo = logo.crop(logo.getbbox())

# the hexagon (pointed at the sides): distance inside its edge, in pixels (negative inside)
yy, xx = np.mgrid[0:S, 0:S].astype(np.float32) + 0.5
px, py = np.abs(xx - S / 2), np.abs(yy - S / 2)
apo = R * np.sqrt(3) / 2
d = np.maximum(py - apo, (px * np.sqrt(3) / 2 + py / 2) - apo)

# the plate: radial, lighter in the middle, with a soft sheen across its top
r = np.hypot(xx - S / 2, (yy - S / 2) * 1.15) / R
t = np.clip(r, 0, 1)[..., None] ** 1.4
plate = np.array(PLATE_IN, np.float32) * (1 - t) + np.array(PLATE_OUT, np.float32) * t
sheen = np.clip(1 - np.abs((yy - S * 0.30) / (S * 0.16)), 0, 1) ** 2 * np.clip(1 - px / (R * 0.9), 0, 1)
plate += sheen[..., None] * 16
# a thin lime rim just inside the edge
RIMLINE = np.clip(1 - np.abs(d + R * 0.075) / (R * 0.012), 0, 1)


def make(name, rim, w, clip):     # the plate, the rim (or none), the logo w px wide, clipped to clip (0-1 per pixel)
    img = plate * (1 - rim[..., None]) + np.array(RIM, np.float32) * rim[..., None]
    h = round(logo.height * w / logo.width)
    L = np.asarray(logo.resize((w, h), Image.LANCZOS)).astype(np.float32)
    x0, y0 = (S - w) // 2, round((S - h) / 2 - LOGO_Y * S)
    a = np.zeros((S, S), np.float32); col = np.zeros((S, S, 3), np.float32)
    a[y0:y0 + h, x0:x0 + w] = L[..., 3] / 255; col[y0:y0 + h, x0:x0 + w] = L[..., :3]
    a *= clip
    grey = col.mean(2, keepdims=True)
    col = np.clip(grey + (col - grey) * SAT, 0, 255)
    img = img * (1 - a[..., None]) + col * a[..., None]
    Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(os.path.join(out, name + '.png'))
    # what glows: the logo's colours (the lime tube, bolts and slime, the purple BAD; not the white letters or the outline), and the rim
    mx, mn = col.max(2), col.min(2)
    sat = (mx - mn) / np.maximum(mx, 1)
    g = np.clip((sat - 0.35) / 0.25, 0, 1) * np.clip((mx - 90) / 80, 0, 1) * a
    glow = col * g[..., None] + np.array(RIM, np.float32) * rim[..., None]
    Image.fromarray(np.clip(glow, 0, 255).astype(np.uint8)).save(os.path.join(out, name + '_glow.png'))
    print(name, S, 'logo', w, 'x', h, 'glowing', round(float((g > 0.5).mean()) * 100, 1), '% of the square')


# the front emblem: in the hexagon, with the rim, clipped a little inside it
make('emblem', RIMLINE, round(2 * R * FIT), np.clip((-d - R * 0.10) / 3, 0, 1))
# the crate's roof badge (an octagon with its own yellow ring): no rim, the logo across BADGE_FIT of the square
make('badge', np.zeros((S, S), np.float32), round(S * BADGE_FIT), np.ones((S, S), np.float32))
