# The Lab Assistant, 6: holo.webp without the four rows and icons it was first made with (Events, News, Promotions, Updates), since the
# game now shows the leaderboard and the highlights there (js/ui/assistant.js). Clean glass is laid over the rows, worked out as layers.py
# does (the plate, the sheen across it, the light where the beam lands), and matched to the clean band of glass above them, so the frame,
# the beam and the glow stay exactly as they were. Run it after layers.py: python3 tools/lab_assistant/glass.py (numpy, pillow)
import os, sys, json, subprocess, io, numpy as np
from PIL import Image, ImageDraw, ImageFilter
here = os.path.dirname(os.path.abspath(__file__)); root = os.path.join(here, '..', '..')
S = os.environ.get('LAB_ASSISTANT_WORK') or os.path.join(root, 'source_assets', 'lab_assistant', 'work', '')
OUT = os.path.join(root, 'media', 'assistant', 'holo.webp'); J = json.load(open(S + 'layers.json')); B = J['holo']; K = .75
lin = lambda x: np.where(x <= .04045, x / 12.92, ((np.maximum(x, 0) + .055) / 1.055) ** 2.4)
srgb = lambda x: np.where(x <= .0031308, 12.92 * x, 1.055 * np.maximum(x, 0) ** (1 / 2.4) - .055)
scr = lambda a, b: 1 - (1 - a) * (1 - np.clip(b, 0, 1))
im = Image.open(sys.argv[1] if len(sys.argv) > 1 else OUT).convert('RGBA'); W, H = im.size; old = np.asarray(im, np.float64) / 255
place = lambda q: [((x - B[0]) * K, (y - B[1]) * K) for x, y in q]
def hom(src, dst):                                        # the 3x3 that takes src's four corners to dst's
    A = []; b = []
    for (x, y), (u, v) in zip(src, dst): A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; b += [u, v]
    return np.append(np.linalg.solve(np.array(A, float), np.array(b, float)), 1).reshape(3, 3)
Q = place(J['glass'])                                     # its corners: bottom left, bottom right, top right, top left
M = hom(Q, [(0, 316), (268, 316), (268, 0), (0, 0)]); yy, xx = np.mgrid[0:H, 0:W] + .5; d = M[2, 0] * xx + M[2, 1] * yy + M[2, 2]
u = (M[0, 0] * xx + M[0, 1] * yy + M[0, 2]) / d; v = (M[1, 0] * xx + M[1, 1] * yy + M[1, 2]) / d        # panel.html's own units
pl = Image.open(S + 'panel_plate.png').convert('RGBA'); s = pl.width / 268; a = np.asarray(pl, np.float64) / 255; a = np.dstack([lin(a[..., :3]) * a[..., 3:], a[..., 3]])
n = 3; ov = [np.zeros((H, W)) for _ in range(4)]          # looked up at 3x3 points in each pixel
for j in range(n):
    for i in range(n):
        X, Y = xx - .5 + (i + .5) / n, yy - .5 + (j + .5) / n; e = M[2, 0] * X + M[2, 1] * Y + M[2, 2]
        px = np.clip((M[0, 0] * X + M[0, 1] * Y + M[0, 2]) / e * s, 0, a.shape[1] - 1).astype(int); py = np.clip((M[1, 0] * X + M[1, 1] * Y + M[1, 2]) / e * s, 0, a.shape[0] - 1).astype(int)
        for c in range(4): ov[c] += a[py, px, c] / n / n
P = np.dstack(ov); pu, pv = u / 268, v / 316; ICE, CY = np.array([1., .92, .45])[[0, 1, 2]][::-1], np.array([.05, .62, 1.])
def run(bg):
    c = np.ones((H, W, 3)) * lin(np.array(bg)); c = c * (1 - P[..., 3:] * .96) + P[..., :3] * .96
    sw = np.exp(-((pu * .8 + pv * .6 - .50) / .085) ** 2) * .10 + np.exp(-((pu * .8 + pv * .6 - .66) / .03) ** 2) * .07
    c = scr(c, (sw * P[..., 3])[..., None] * ICE); c = scr(c, (np.exp(-np.maximum(pu, 0) / .09) * .15)[..., None] * CY); return srgb(np.clip(c, 0, 1))
b1 = np.array([.12, .30, .42]); k0, k1 = run([0, 0, 0]), run(b1); al = np.clip(((1 - np.clip((k1 - k0) / b1, 0, 1)) * np.array([.15, .35, .5])).sum(2), 0, 1); al = np.maximum(al, k0.max(2) * .995)
new = np.dstack([k0 / np.maximum(al, 1e-3)[..., None], al])
band = (u > 18) & (u < 250) & (v > 62) & (v < 106)        # clean glass in the old picture: the new is brought to it, channel by channel
terms = np.stack([np.ones_like(u), pu, pu * pu], -1)
for c in range(4):
    k = np.linalg.lstsq(terms[band], (old[..., c] - new[..., c])[band], rcond=None)[0]; new[..., c] += terms @ k; print('rgba'[c], 'off by', np.abs(old[..., c] - new[..., c])[band].mean().round(4))
back = np.linalg.inv(M); at = lambda p: (lambda w: ((w[0] / w[2]) * 4, (w[1] / w[2]) * 4))(back @ np.array([p[0], p[1], 1.]))
m = Image.new('L', (W * 4, H * 4)); ImageDraw.Draw(m).polygon([at(p) for p in [(11, 104), (255, 104), (255, 289), (246, 300.5), (24, 300.5), (13, 291), (11, 286)]], fill=255)
m = np.asarray(m.resize((W, H), Image.BOX).filter(ImageFilter.GaussianBlur(1.4)), np.float64)[..., None] / 255
o = np.clip(old * (1 - m) + new * m, 0, 1); Image.fromarray((o * 255 + .5).astype(np.uint8)).save(OUT, quality=88, method=6, alpha_quality=90); print(os.path.getsize(OUT), 'bytes')
