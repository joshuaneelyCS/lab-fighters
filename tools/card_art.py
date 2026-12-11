# Cuts a hex card painting out of its black background and scales it to the game's card size (440 x 508, a regular hexagon box).
#
#   python3 tools/card_art.py <painting on black> <out.webp>        (needs Pillow and numpy)
#
# The Bouncy Bomb's card (the 'ball' card) came from source_assets/bouncy_bomb/bouncy_bomb_card_src.webp; the result is BALLPIC in index.html.
import sys
from collections import deque
import numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32)
H, W = a.shape[:2]
bg = a.max(axis=2) <= 8
seen = np.zeros_like(bg)
q = deque()
for y in range(H):
    for x in (0, W - 1):
        if bg[y, x] and not seen[y, x]: seen[y, x] = True; q.append((y, x))
for x in range(W):
    for y in (0, H - 1):
        if bg[y, x] and not seen[y, x]: seen[y, x] = True; q.append((y, x))
while q:
    y, x = q.popleft()
    for yy, xx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
        if 0 <= yy < H and 0 <= xx < W and bg[yy, xx] and not seen[yy, xx]:
            seen[yy, xx] = True; q.append((yy, xx))
card = ~seen
ys, xs = np.where(card)
print('card box', xs.min(), xs.max(), ys.min(), ys.max())
x0, x1 = xs.min(), xs.max() + 1
cy = (ys.min() + ys.max() + 1) / 2
hh = (x1 - x0) / 0.8660254 / 2            # half the height of the sharp hexagon with these flat sides
y0, y1 = int(round(cy - hh)), int(round(cy + hh))
pad = max(0, -y0, y1 - H)
rgb = np.pad(a * card[..., None], ((pad, pad), (0, 0), (0, 0)))   # black outside: already premultiplied
al = np.pad(card.astype(np.float32) * 255, ((pad, pad), (0, 0)))
y0 += pad; y1 += pad
crop = lambda m: m[y0:y1, x0:x1]
OW, OH = 440, 508
R = [Image.fromarray(crop(rgb[..., i])).resize((OW, OH), Image.LANCZOS) for i in range(3)]
A = np.clip(np.asarray(Image.fromarray(crop(al)).resize((OW, OH), Image.LANCZOS)), 0, 255)
P = np.stack([np.asarray(r) for r in R], -1)
C = np.where(A[..., None] > 0.5, P * 255 / np.maximum(A[..., None], 1e-3), 0)
img = Image.fromarray(np.dstack([np.clip(C, 0, 255), A]).round().astype(np.uint8), 'RGBA')
img.save(out, 'WEBP', quality=86, method=6)
print('saved', out, img.size)
