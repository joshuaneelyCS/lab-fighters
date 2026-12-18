# OLD (until 2026-12-18): cards are now made with tools/cards/make.py, in the owner's frame. This cut the old painted cards
# (frame and all) out of their background.
#
# Cuts a hex card painting out of its background and scales it to the game's card size (440 x 508, a regular hexagon box).
#
#   python3 tools/card_art.py <painting> <out.webp>        (needs Pillow and numpy)
#
# The painting is either on black (the black round the frame is cut away) or already transparent round the frame
# (its own alpha is the cut: a faint haze outside goes, and the inside is made fully opaque).
# The Bouncy Bomb's card (the 'ball' card) came from source_assets/bouncy_bomb/bouncy_bomb_card_src.webp; the result is BALLPIC in index.html.
# The Laser Cannon's (the 'laser' card) came from source_assets/laser/laser_card_art.webp (transparent); the result is LASERPIC.
# The Lithium Battery's (the 'battery' card) came from source_assets/lithium/battery_card_src.webp (on black); the result is BATTERYPIC.
import sys
from collections import deque
import numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGBA')
a = np.asarray(im.convert('RGB')).astype(np.float32)
H, W = a.shape[:2]
alpha = np.asarray(im.getchannel('A')).astype(np.float32)
if (alpha < 8).mean() > 0.05:              # already cut out: keep its edge, drop the haze, fill the inside
    card = np.clip((alpha - 16) / (240 - 16), 0, 1)
else:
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
    card = (~seen).astype(np.float32)
ys, xs = np.where(card > 0.5)
print('card box', xs.min(), xs.max(), ys.min(), ys.max())
x0, x1 = xs.min(), xs.max() + 1
cy = (ys.min() + ys.max() + 1) / 2
hh = (x1 - x0) / 0.8660254 / 2            # half the height of the sharp hexagon with these flat sides
y0, y1 = int(round(cy - hh)), int(round(cy + hh))
pad = max(0, -y0, y1 - H)
rgb = np.pad(a * card[..., None], ((pad, pad), (0, 0), (0, 0)))   # black outside: already premultiplied
al = np.pad(card * 255, ((pad, pad), (0, 0)))
y0 += pad; y1 += pad
crop = lambda m: m[y0:y1, x0:x1]
OW, OH = 440, 508
R = [Image.fromarray(crop(rgb[..., i])).resize((OW, OH), Image.LANCZOS) for i in range(3)]
A = np.clip(np.asarray(Image.fromarray(crop(al)).resize((OW, OH), Image.LANCZOS)), 0, 255)
P = np.stack([np.asarray(r) for r in R], -1)
C = np.where(A[..., None] > 0.5, P * 255 / np.maximum(A[..., None], 1e-3), 0)
A = np.where(A >= 250, 255, np.where(A <= 2, 0, A))   # no ringing: the inside stays solid, the outside clear
img = Image.fromarray(np.dstack([np.clip(C, 0, 255), A]).round().astype(np.uint8), 'RGBA')
img.save(out, 'WEBP', quality=86, method=6)
print('saved', out, img.size)
