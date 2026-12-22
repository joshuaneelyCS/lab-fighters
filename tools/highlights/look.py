# The highlights as a hologram (film.mjs calls it): each frame as the cameras saw it, on black, becomes light on dark glass: cyan, a
# little of its own colour left in, a bright outline, soft glow, fine lines, a flicker and a tear where one shot cuts to the next (or only
# a blink, for a quick cut), and a white flash, its colours pulled apart, where something hits.
#   python tools/highlights/look.py <dir>      reads 0000.png... and shots.json, writes h0000.png..., and still.webp
import sys, os, json, glob, numpy as np
from PIL import Image, ImageFilter
D = sys.argv[1]; J = json.load(open(os.path.join(D, 'shots.json'))); N = J['size']; CUTS = J['cuts']; KINDS = J.get('kinds') or ['tear'] * len(CUTS); HITS = J.get('flashes', [])
GLASS = np.float32([6, 40, 62]) / 255                    # the hologram's own glass, where nothing is
DARK, MID, HOT = [np.float32(c) / 255 for c in ([9, 92, 138], [64, 214, 255], [236, 254, 255])]
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32) / N
LINES = (.90 + .10 * np.cos(yy * N * np.pi * 2 / 6))[..., None]         # six pixels apart: about two on a phone's glass
EDGE = np.clip(np.minimum.reduce([xx, yy, 1 - xx, 1 - yy]) / .07, 0, 1)[..., None]; EDGE = EDGE * EDGE * (3 - 2 * EDGE)
blur = lambda a, r: np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r)), np.float32) / 255
rs = np.random.RandomState(5)
def frame(i):
    im = Image.open(os.path.join(D, '%04d.png' % i)).convert('RGB'); w = im.width // 2
    a = np.asarray(im.crop((0, 0, w, w)).resize((N, N), Image.BOX), np.float32) / 255; m = np.asarray(im.crop((w, 0, w * 2, w)).resize((N, N), Image.BOX).convert('L'), np.float32) / 255
    l = (a * np.float32([.30, .59, .11])).sum(2); l = np.maximum(l, a.max(2) * .66); l = np.clip(l * 1.14, 0, 1) ** 1.22
    t = l[..., None]; c = np.where(t < .55, DARK * (t / .55) + (MID - DARK) * (t / .55) ** 2, MID + (HOT - MID) * np.clip((t - .55) / .45, 0, 1) ** 1.3)
    sat = a.max(2) - a.min(2); k = np.clip(sat * 1.05, 0, .86)[..., None]; c = c * (1 - k) + a * k * 1.14     # its own colour, where it has one
    rim = np.clip(m - blur(m, 2.2), 0, 1) * 1.5; c = c + rim[..., None] * MID * .9                       # a lit outline
    g = blur(c, 7) * .42 + blur(c, 22) * .30
    o = GLASS * (1 - .55 * np.clip(l * 1.4, 0, 1)[..., None]) + c * LINES; o = 1 - (1 - np.clip(o, 0, 1)) * (1 - np.clip(g * np.float32([.45, .95, 1.]), 0, 1) * .75)
    since, kind = min(((i - q, KINDS[n]) for n, q in enumerate(CUTS) if i >= q), default=(99, 'hard'))
    if kind == 'tear' and since < 5:                     # a cut: a tear across it and a flash of light, gone in a sixth of a second
        k = 1 - since / 5
        for _ in range(int(7 * k) + 1):
            y = rs.randint(0, N - 20); h = rs.randint(6, 40); s = int(rs.randint(-46, 47) * k); o[y:y + h] = np.roll(o[y:y + h], s, 1)
        o = o + MID * (.34 * k * k)
    elif kind == 'flash' and since < 3:                  # a quick cut: only a blink of light
        o = o + MID * (.22 * (1 - since / 3) ** 2)
    hit = min((i - q for q in HITS if i >= q), default=99)
    if hit < 6:                                          # a hit: white light, and the colours pulled apart for a moment
        k = (1 - hit / 6) ** 2; s = int(round(9 * k))
        if s: o = np.stack([np.roll(o[..., 0], s, 1), o[..., 1], np.roll(o[..., 2], -s, 1)], 2)
        o = o + HOT * (.5 * k)
    o = o * (1 + .018 * np.sin(i * 1.9))
    return np.clip(GLASS * (1 - EDGE) + o * EDGE, 0, 1)
fs = sorted(glob.glob(os.path.join(D, '[0-9]*.png')))
for i in range(len(fs)): Image.fromarray((frame(i) * 255 + .5).astype(np.uint8)).save(os.path.join(D, 'h%04d.png' % i))
J['still'] = min(len(fs) - 1, J.get('still', len(fs) // 2)); Image.fromarray((frame(J['still']) * 255 + .5).astype(np.uint8)).save(os.path.join(D, 'still.webp'), quality=82, method=6)
