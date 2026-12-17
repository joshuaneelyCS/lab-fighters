# A song's cover art, from any picture to the label of its record (Customize, Music).
#   <venv>/bin/python tools/vinyl/cover.py <picture> <song id>      (needs pillow)
# Writes media/covers/<song id>.webp: the middle square of the picture, which the label shows as a circle with the record's hole in its
# middle. Then give the song its line in js/config.js (LF_CONFIG.songs): cover: 'media/covers/<song id>.webp?v=1'.
import os, sys
from PIL import Image, ImageOps
src, name = sys.argv[1:3]; out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../media/covers'); os.makedirs(out, exist_ok=True)
im = Image.open(src).convert('RGBA'); flat = Image.new('RGBA', im.size, (61, 61, 61, 255)); flat.alpha_composite(im)
p = os.path.normpath(os.path.join(out, name + '.webp')); ImageOps.fit(flat.convert('RGB'), (336, 336), Image.LANCZOS).save(p, quality=88, method=6); print(p, f'{os.path.getsize(p) / 1024:.0f} KB')
