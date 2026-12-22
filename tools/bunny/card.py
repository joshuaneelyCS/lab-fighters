# The Molten Bunny's card picture: the bunny in mid-hop (tools/bunny/hop.mjs) over a floor of cooling lava it has just set alight.
#   node tools/bunny/hop.mjs hop.png && ~/.lab-fighters/content-venv/bin/python tools/bunny/card.py hop.png source_assets/cards/bunny_card.webp
# then tools/cards/make.py --all --embed --only bunny
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
N = 1200; rng = np.random.default_rng(7)
Y, X = np.mgrid[0:N, 0:N].astype(np.float32); u, v = X / N, Y / N
def noise(sig, seed):
    n = nd.gaussian_filter(np.random.default_rng(seed).standard_normal((N, N)), sig); return n / n.std()
HZ = 0.40                                        # where the floor meets the dark
d = np.clip(v - HZ, 0.004, 1); fx, fz = (u - 0.5) / d * 0.5, 0.5 / d      # the floor, seen low
pts = rng.uniform([-14, 0], [14, 26], (2600, 2))
wx, wz = fx * 1.6 + 0.10 * noise(26, 1), fz * 1.6 + 0.10 * noise(26, 2)
D, _ = cKDTree(pts).query(np.stack([wx.ravel(), wz.ravel()], 1), k=2); crack = (D[:, 1] - D[:, 0]).reshape(N, N).astype(np.float32)
far = np.clip((d - 0.01) / 0.16, 0, 1); hot = np.exp(-((u - 0.5) ** 2 / 0.05 + (v - 0.80) ** 2 / 0.022))   # hottest where it sprang from
w = 0.07 + 0.09 * np.clip(noise(60, 3) * 0.5 + 0.5, 0, 1) + 0.20 * hot
k = np.clip(1 - crack / w, 0, 1); core = np.clip(1 - crack / (w * 0.45), 0, 1)
rock = (0.055 + 0.018 * noise(3, 4) + 0.02 * noise(14, 5)) * np.clip(crack / 0.3, 0.4, 1.2)
floor = np.stack([rock * 0.8, rock * 0.75, rock * 0.95], -1) + k[..., None] * np.array([1.15, 0.22, 0.015]) + core[..., None] * np.array([0.6, 0.75, 0.22])
wall = 0.045 + 0.02 * noise(40, 6); back = np.stack([wall * 0.55 + 0.10 * np.exp(-((v - HZ) / 0.10) ** 2), wall * 0.75 + 0.02 * np.exp(-((v - HZ) / 0.10) ** 2), wall * 1.5 + 0.03], -1)      # the dark behind it is cool, so it stands out
m = np.clip((v - HZ) / 0.03, 0, 1)[..., None]; img = back * (1 - m) + floor * m * (0.35 + 0.65 * far[..., None])
soft = np.stack([nd.gaussian_filter(img[..., c], 7) for c in range(3)], -1); near = np.clip((v - 0.52) / 0.2, 0, 1)[..., None]; img = soft * (1 - near) + img * near     # out of focus far off
for s, a in ((14, 0.30), (50, 0.22), (120, 0.10)): img = img + a * np.stack([nd.gaussian_filter(np.clip(img[..., c] - 0.25, 0, 2), s) for c in range(3)], -1)
img += np.exp(-((u - 0.5) ** 2 / 0.07 + (v - 0.47) ** 2 / 0.08))[..., None] * np.array([0.07, 0.015, 0.004])
def dots(img, n, lo, hi, y0, y1, a, seed, streak=0):
    r = np.random.default_rng(seed); L = np.zeros((N, N, 3), np.float32)
    for _ in range(n):
        x, y, q = r.uniform(0, N), r.uniform(y0, y1) * N, r.uniform(lo, hi); R = int(q * 4) + 2; xs, ys = slice(max(0, int(x) - R), int(x) + R), slice(max(0, int(y) - R), int(y) + R)
        g = np.exp(-(((X[ys, xs] - x) / q) ** 2 + ((Y[ys, xs] - y) / (q * (1 + streak))) ** 2)); L[ys, xs] += g[..., None] * np.array([1.3, r.uniform(0.35, 0.8), 0.08]) * a * r.uniform(0.4, 1)
    return img + L
img = dots(img, 34, 7, 20, 0.05, 0.7, 0.30, 11); img = dots(img, 130, 1.4, 3.6, 0.05, 0.95, 1.0, 12, 0.8)
b = Image.open(sys.argv[1]).convert('RGBA'); b = b.crop(b.getbbox()); q = 0.70 * N / max(b.size); b = b.convert('RGBa').resize((round(b.width * q), round(b.height * q)), Image.LANCZOS).convert('RGBA')
P = np.zeros((N, N, 4), np.float32); x0, y0 = (N - b.width) // 2, round(0.475 * N - b.height / 2); P[y0:y0 + b.height, x0:x0 + b.width] = np.asarray(b).astype(np.float32) / 255
A = P[..., 3:]; C = P[..., :3]; l = (C @ np.array([0.3, 0.59, 0.11], np.float32))[..., None]; C = np.clip(C + (l - C) * -0.05, 0, 1) ** 2.1 * 1.15     # (a portrait is lit brighter than the arena)
sh = nd.gaussian_filter(np.roll(P[..., 3], round(0.27 * N), 0), (14, 40)) * np.clip((v - 0.6) / 0.1, 0, 1); img = img * (1 - 0.45 * sh[..., None])
glow = np.stack([nd.gaussian_filter(P[..., 3], 46) * c for c in (0.30, 0.055, 0.008)], -1); img = (img + glow) * (1 - A) + C * A
hi = np.clip(C * A - 0.55, 0, 1); img += 0.45 * np.stack([nd.gaussian_filter(hi[..., c], 16) for c in range(3)], -1)
img = dots(img, 26, 1.6, 4.5, 0.35, 0.95, 1.1, 13, 1.0)
img = 1 - np.exp(-1.25 * np.clip(img, 0, None)); img = np.clip(img * 1.12, 0, 1) ** 0.92
img *= (1 - 0.45 * np.clip(np.hypot(u - 0.5, v - 0.5) / 0.7, 0, 1) ** 2.5)[..., None]
Image.fromarray((np.clip(img, 0, 1) * 255).astype(np.uint8)).save(sys.argv[2], quality=93); print('wrote', sys.argv[2])
