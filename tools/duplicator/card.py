# The Duplicator's card picture put right, as the owner asked (2026-12-21): in their painting the hologram stood behind the whole device; it stands along the middle, one pair of
# yellow pucks in front of it and the other pair behind, seen through it (the fourth, hidden before, is the front right one again, further off).
#   ~/.lab-fighters/content-venv/bin/python tools/duplicator/card.py <owner's picture> source_assets/cards/duplicator_card.webp      then tools/cards/make.py
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
im = Image.open(sys.argv[1]).convert('RGB'); K = 4; X0, Y0, X1, Y1 = 300, 780, 1010, 930; size = ((X1 - X0) * K, (Y1 - Y0) * K)
A = im.crop((X0, Y0, X1, Y1)).resize(size, Image.LANCZOS)
q = lambda P: [((x - X0) * K, (y - Y0) * K) for x, y in P]
def mask(P, soft=1.2): m = Image.new('L', size); ImageDraw.Draw(m).polygon(q(P), fill=255); return np.asarray(m.filter(ImageFilter.GaussianBlur(soft * K / 2)), np.float32)[..., None] / 255
def glow(P, w, blur): m = Image.new('L', size); ImageDraw.Draw(m).line(q(P), fill=255, width=int(w * K)); return np.asarray(m.filter(ImageFilter.GaussianBlur(blur * K)), np.float32)[..., None] / 255
line = lambda x: 885.5 + (847.5 - 885.5) * (x - 350) / (890 - 350)          # where the hologram meets the device now
L, R = 350, 953
a = np.asarray(A, np.float32); src = a.copy()
# the two front pucks stay as they are, over it all
fl = [(399, 910), (400, 903), (406, 888), (412, 883), (420, 879.5), (430, 877), (445, 875.6), (462, 875.2), (478, 876), (490, 878), (500, 881.5), (510, 886.5), (516, 905), (516, 910)]
fr = [(866, 865), (868, 862), (877, 850), (884, 846.8), (892, 845), (900, 843.4), (925, 842.3), (945, 843.4), (958, 846.5), (970, 852), (975, 857), (980, 873), (980, 880), (912, 880), (900, 869)]
front = np.maximum(mask(fl, 0.8), mask(fr, 0.8))
# the fourth puck: the front right one, smaller, further off
s = 0.86; pc = im.crop((860, 836, 986, 880)); pc = pc.resize((int(126 * s * K), int(44 * s * K)), Image.LANCZOS)
pm = Image.new('L', (126 * 4, 44 * 4)); ImageDraw.Draw(pm).polygon([((x - 860) * 4, (y - 836) * 4) for x, y in fr], fill=255); pm = pm.filter(ImageFilter.GaussianBlur(2)).resize(pc.size, Image.LANCZOS)
base = Image.fromarray(a.astype(np.uint8)); base.paste(pc, (int((860 - 63 * s + 3 - X0) * K), int((831 - 12 * s - X0 * 0 - Y0) * K)), pm); b = np.asarray(base, np.float32)
# the glass: everything behind it seen through it, down to its new foot
yy, xx = np.mgrid[0:size[1], 0:size[0]].astype(np.float32); yy = yy / K + Y0; xx = xx / K + X0; foot = line(xx)
glass = mask([(L, 700), (R, 700), (R, line(R)), (L, line(L))], 0.8)
low = np.clip((yy - 800) / 80, 0, 1)[..., None]; cy = np.array([0, 214, 232], np.float32) * (1 - low) + np.array([0, 244, 250], np.float32) * low
was = 873 - 0.0562 * (xx - 427)                                         # its old foot
behind = np.maximum(mask([(318, 868), (326, 860), (340, 855.5), (360, 854), (396, 854), (412, 857), (424, 868), (426, 884), (404, 892), (356, 895), (340, 892)], 1.0), np.asarray(Image.fromarray((np.abs(b - a).max(-1) > 1).astype(np.uint8) * 255).filter(ImageFilter.GaussianBlur(3)), np.float32)[..., None] / 255)
fresh = np.clip((yy - was + 5) / 3, 0, 1)[..., None] * (xx > 424)[..., None]   # between its old foot and its new one: more glass
seen = b * 0.50 + cy * 0.56
out = a * (1 - glass) + glass * (a * (1 - np.maximum(behind, fresh)) + np.maximum(behind, fresh) * np.where(behind > fresh, seen, a * 0.25 + cy * 0.75))
for gx in (379.5, 406.8): out += glass * behind * glow([(gx, 780), (gx, line(gx))], 0.9, 0.4) * np.array([40, 60, 60])
white = np.array([238, 255, 255], np.float32); cyan = np.array([0, 235, 245], np.float32)
def lamp(P, w):
    global out
    g = np.clip(glow(P, w * 3, 3.2) * 1.0, 0, 0.75); out = out * (1 - g) + cyan * g; c = np.clip(glow(P, w, 0.45) * 1.15, 0, 1); out = out * (1 - c) + white * c
lamp([(L, line(L)), (R, line(R))], 2.6)
g = np.clip(glow([(L, 852), (L, line(L))], 8, 3.2), 0, 0.75); out = out * (1 - g) + cyan * g; c = np.clip(glow([(L, 848), (L, line(L))], 3.0, 0.45) * 1.15, 0, 1); out = out * (1 - c) + white * c
out = out * (1 - front) + src * front
P = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).resize((X1 - X0, Y1 - Y0), Image.LANCZOS); im.paste(P, (X0, Y0)); im.save(sys.argv[2], quality=95)
