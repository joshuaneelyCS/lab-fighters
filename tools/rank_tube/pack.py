# Puts the renders of the flask's metal (tools/rank_tube/metal.py) into the pictures js/ui/ranktube.js loads, media/ranktube/cap.webp and
# clamp.webp: on the left the piece in the lab's light; on the right, how much of the flask's own light each spot of it catches (red:
# the rings of light; green: the liquid).
#   python tools/rank_tube/pack.py <dir of renders> [cap,clamp]       (needs Pillow and numpy)
import sys, os
import numpy as np
from PIL import Image
d = sys.argv[1]; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'media', 'ranktube'); os.makedirs(out, exist_ok=True)
def save(what, half, **k):
    img = Image.new('RGBA', (half[0].width * 2, half[0].height)); img.paste(half[0], (0, 0)); img.paste(half[1], (half[0].width, 0))
    f = os.path.join(out, what + '.webp'); img.save(f, method=6, **k); print(what, img.size, os.path.getsize(f))
which = sys.argv[2].split(',') if len(sys.argv) > 2 else ['cap', 'clamp']
for what in ('cap', 'clamp'):
    if what not in which: continue
    lab, ring, spill = (np.asarray(Image.open(os.path.join(d, f'{what}-{n}.png')).convert('RGBA')).astype(float) for n in ('lab', 'ring', 'spill')); h, w = lab.shape[:2]
    light = np.zeros((h, w, 4)); light[..., 3] = 255
    for i, p in enumerate((ring, spill)): light[..., i] = p[..., :3].mean(-1) * p[..., 3] / 255
    half = [Image.fromarray(a.round().astype('uint8'), 'RGBA').resize((w * 3 // 4, h * 3 // 4), Image.LANCZOS) for a in (lab, light)]    # (3 px to each of the painting's: a little more than the sharpest phone shows)
    save(what, half, quality=92, alpha_quality=100, exact=True)
