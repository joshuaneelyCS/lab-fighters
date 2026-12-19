# Puts the renders of the flask's metal (tools/rank_tube/metal.py) into the pictures js/ui/ranktube.js loads, media/ranktube/cap.webp and
# clamp.webp: on the left the piece in the lab's light; on the right, how much of the flask's own light each spot of it catches (red:
# the rings of light; green: the liquid).
# case.webp, the showcase over it, the same way, but that its light is white and as see-through as it is dark: the page paints it on.
#   python tools/rank_tube/pack.py <dir of renders> [cap,clamp,case]       (needs Pillow and numpy)
import sys, os
import numpy as np
from PIL import Image
d = sys.argv[1]; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'media', 'ranktube'); os.makedirs(out, exist_ok=True)
def save(what, half, **k):
    img = Image.new('RGBA', (half[0].width * 2, half[0].height)); img.paste(half[0], (0, 0)); img.paste(half[1], (half[0].width, 0))
    f = os.path.join(out, what + '.webp'); img.save(f, method=6, **k); print(what, img.size, os.path.getsize(f))
which = sys.argv[2].split(',') if len(sys.argv) > 2 else ['cap', 'clamp', 'case']
for what in ('cap', 'clamp'):
    if what not in which: continue
    lab, ring, spill = (np.asarray(Image.open(os.path.join(d, f'{what}-{n}.png')).convert('RGBA')).astype(float) for n in ('lab', 'ring', 'spill')); h, w = lab.shape[:2]
    light = np.zeros((h, w, 4)); light[..., 3] = 255
    for i, p in enumerate((ring, spill)): light[..., i] = p[..., :3].mean(-1) * p[..., 3] / 255
    half = [Image.fromarray(a.round().astype('uint8'), 'RGBA').resize((w * 3 // 4, h * 3 // 4), Image.LANCZOS) for a in (lab, light)]    # (3 px to each of the painting's: a little more than the sharpest phone shows)
    save(what, half, quality=92, alpha_quality=100, exact=True)
if 'case' in which:
    lab, ring = (Image.open(os.path.join(d, f'case-{n}.png')).convert('RGBA') for n in ('lab', 'ring')); size = (lab.width * 5 // 8, lab.height * 5 // 8)      # (2.5 px to each of the painting's)
    def shrink(im): a = np.asarray(im).astype(np.float32); a = np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3:]]); s = np.dstack([np.asarray(Image.fromarray(a[..., i]).resize(size, Image.LANCZOS)) for i in range(4)]).clip(0, 255); return s
    a, b = shrink(lab), shrink(ring); a[..., :3] = (a[..., :3] / np.maximum(a[..., 3:], 1e-3) * 255 * 1.10).clip(0, 255); lit = b[..., :3].mean(-1); lit = (lit / 255) ** 0.8 * 255
    save('case', [Image.fromarray(v.round().clip(0, 255).astype('uint8'), 'RGBA') for v in (a, np.dstack([np.full_like(lit, 255)] * 3 + [lit]))], quality=90, alpha_quality=96)
