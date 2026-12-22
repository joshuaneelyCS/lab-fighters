# A song's cover art, from any picture to the label of its record (Customize, Music).
#   <venv>/bin/python tools/vinyl/cover.py <picture> <song id> [--fit 0.9] [--fill 050505]      (needs pillow)
# Writes media/covers/<song id>.webp: the middle square of the picture, which the label shows as a circle with the record's hole in its
# middle. --fit: how much of the label the picture takes (1 unless said): smaller brings in a title the circle would cut, and the
# picture's own edges, mirrored, fill the rest (--fill: a plain colour does instead, for a picture with something at its edges the mirror would repeat). Then give the song its line in js/config.js (LF_CONFIG.songs): cover: 'media/covers/<song id>.webp?v=1'.
import os, sys
from PIL import Image, ImageOps
a = sys.argv[1:]; fit = 1.0; fill = None
if '--fit' in a: i = a.index('--fit'); fit = float(a[i + 1]); del a[i:i + 2]
if '--fill' in a: i = a.index('--fill'); fill = '#' + a[i + 1]; del a[i:i + 2]
src, name = a; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../media/covers'); os.makedirs(out, exist_ok=True)
im = Image.open(src).convert('RGBA'); flat = Image.new('RGBA', im.size, (61, 61, 61, 255)); flat.alpha_composite(im)
p = os.path.normpath(os.path.join(out, name + '.webp')); sq = min(flat.size); pic = ImageOps.fit(flat.convert('RGB'), (sq, sq), Image.LANCZOS)
if fit < 1:
    m = round(sq * (1 / fit - 1) / 2); big = Image.new('RGB', (sq + 2 * m, sq + 2 * m), fill or 0); side = ImageOps.mirror(pic)
    for x in (0,) if fill else (-1, 0, 1):
        for y in (0,) if fill else (-1, 0, 1): t = side if x else pic; big.paste(ImageOps.flip(t) if y else t, (m + x * sq, m + y * sq))
    pic = big
pic.resize((336, 336), Image.LANCZOS).save(p, quality=88, method=6); print(p, f'{os.path.getsize(p) / 1024:.0f} KB')
