# The loading poster at a phone's shape: the owner's sharp 9:16 painting, with only the top and bottom of their extended
# (taller, softer) copy of it above and below, lined up, colour-matched and faded in so there's no seam. Then
# tools/poster_embed.py puts it in the page, with the core rows it prints.  (needs numpy and pillow)
#   python tools/poster_extend.py source_assets/loading/loading-screen-v2.jpg source_assets/loading/loading-screen-v2-tall.jpg source_assets/loading/loading-screen.webp
import sys, numpy as np
from PIL import Image
o = Image.open(sys.argv[1]).convert('RGB'); e = Image.open(sys.argv[2]).convert('RGB'); out_p = sys.argv[3]
W = o.width; O = np.asarray(o).astype(np.float32); OL = np.asarray(o.convert('L')).astype(np.float32)
best = None
for H in range(2380, 2440):                 # the extended copy's size at the original's scale, and where the original sits
    U = np.asarray(e.convert('L').resize((W, H), Image.BICUBIC)).astype(np.float32)
    for y0 in range(max(0, (H - o.height) // 2 - 30), (H - o.height) // 2 + 30):
        if y0 + o.height > H: continue
        err = np.abs(U[y0:y0 + o.height:3, ::3] - OL[::3, ::3]).mean()
        if best is None or err < best[0]: best = (float(err), H, y0)
err, H, y0 = best; h = o.height
print(f'fit: {W}x{H}, original at y {y0}..{y0 + h} (mean difference {err:.1f})')
U = np.asarray(e.resize((W, H), Image.LANCZOS)).astype(np.float32)
top = O[:60].reshape(-1, 3).mean(0) - U[y0:y0 + 60].reshape(-1, 3).mean(0)
bot = O[-60:].reshape(-1, 3).mean(0) - U[y0 + h - 60:y0 + h].reshape(-1, 3).mean(0)
out = U.copy(); out[:y0 + h // 2] += top; out[y0 + h // 2:] += bot
F = 70; r = np.arange(F, dtype=np.float32) / F; r = r * r * (3 - 2 * r)
a = np.ones((h, 1, 1), np.float32); a[:F, 0, 0] = r; a[-F:, 0, 0] = r[::-1]
out[y0:y0 + h] = O * a + out[y0:y0 + h] * (1 - a)
img = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))
img.save(out_p, 'WEBP', quality=90, method=6)
print(f'{out_p}: {W}x{H}; the original painting is rows {y0}..{y0 + h}')
