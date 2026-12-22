# A song's cover art, from any picture to the label of its record (Customize, Music).
#   <venv>/bin/python tools/vinyl/cover.py <picture> <song id> [--fit 0.9] [--hole 0.54]      (needs pillow)
# Writes media/covers/<song id>.webp: the middle square of the picture, which the label shows as a circle with the record's hole in its
# middle. --fit: how much of the label the picture takes (1 unless said): smaller brings in a title the circle would cut. --hole: how far
# down the picture the hole goes (0.5 unless said), to miss small words. The picture's own edges, mirrored, fill what either leaves empty.
# Then give the song its line in js/config.js (LF_CONFIG.songs): cover: 'media/covers/<song id>.webp?v=1'.
import os, sys
from PIL import Image, ImageOps
a = sys.argv[1:]; opt = {'--fit': 1.0, '--hole': 0.5}
for k in opt:
    if k in a: i = a.index(k); opt[k] = float(a[i + 1]); del a[i:i + 2]
src, name = a; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../media/covers'); os.makedirs(out, exist_ok=True)
im = Image.open(src).convert('RGBA'); flat = Image.new('RGBA', im.size, (61, 61, 61, 255)); flat.alpha_composite(im)
sq = min(flat.size); pic = ImageOps.fit(flat.convert('RGB'), (sq, sq), Image.LANCZOS); side = ImageOps.mirror(pic); big = Image.new('RGB', (3 * sq, 3 * sq))
for x in range(3):
    for y in range(3): t = pic if x == 1 else side; big.paste(t if y == 1 else ImageOps.flip(t), (x * sq, y * sq))
r = sq / opt['--fit'] / 2; X, Y = 1.5 * sq, (1 + opt['--hole']) * sq
p = os.path.normpath(os.path.join(out, name + '.webp')); big.crop([round(v) for v in (X - r, Y - r, X + r, Y + r)]).resize((336, 336), Image.LANCZOS).save(p, quality=88, method=6); print(p, f'{os.path.getsize(p) / 1024:.0f} KB')
