# Puts the cap's renders (tools/rank_tube/metal.py) into the one picture js/ui/ranktube.js loads, media/ranktube/cap.webp: on the left
# the cap in the lab's light; on the right, how much of the flask's own light each spot of it catches (red: its ring; green: the liquid).
#   python tools/rank_tube/pack.py <dir of renders>       (needs Pillow and numpy)
import sys, os
import numpy as np
from PIL import Image
d = sys.argv[1]; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'media', 'ranktube'); os.makedirs(out, exist_ok=True)
load = lambda n: np.asarray(Image.open(os.path.join(d, n + '.png')).convert('RGBA')).astype(float)
cap, ring, spill = load('cap'), load('ring'), load('spill'); h, w = cap.shape[:2]
light = np.zeros((h, w, 4)); light[..., 3] = 255
for i, p in enumerate((ring, spill)): light[..., i] = p[..., 0] * p[..., 3] / 255
img = Image.fromarray(np.concatenate([cap, light], 1).round().astype('uint8'), 'RGBA'); f = os.path.join(out, 'cap.webp'); img.save(f, quality=92, method=6, alpha_quality=100, exact=True); print(img.size, os.path.getsize(f))
