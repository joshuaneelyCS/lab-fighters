#!/usr/bin/env python3
# Puts the owner's backpack of credits (the picture for a small amount of credits) into index.html as
# <style id="creditBag">: the picture as --credit-bag and its shape as --credit-bag-ar, for .crbag (css/progression.css).
# The art is already see-through round the bag: this trims it to the bag, scales it to SIZE pixels on its longer side
# and writes it as webp. Replaces the style where it is (after <style id="creditArt"> the first time).
#
#   ~/nova-brain/.venv-voicelab/bin/python -I tools/credit_bag_embed.py [source_assets/credit/credit-bag.webp] [index.html]
import base64, io, os, re, sys
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets', 'credit', 'credit-bag.webp')
PAGE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')
SIZE = 360   # drawn at up to about 110 CSS pixels: sharp at 3x

im = Image.open(SRC).convert('RGBA')
a = im.getchannel('A').point(lambda v: 255 if v > 8 else 0)
x0, y0, x1, y1 = a.getbbox()
pad = 4
im = im.crop((max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)))
k = SIZE / max(im.size)
im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
buf = io.BytesIO()
im.save(buf, 'WEBP', quality=86, method=6)
b64 = base64.b64encode(buf.getvalue()).decode()
tag = f'<style id="creditBag">:root{{--credit-bag:url(data:image/webp;base64,{b64});--credit-bag-ar:{im.width}/{im.height}}}</style>'

page = open(PAGE, encoding='utf-8').read()
if '<style id="creditBag">' in page:
    page = re.sub(r'<style id="creditBag">.*?</style>', lambda m: tag, page, count=1, flags=re.S)
else:
    i = page.index('<style id="creditArt">')
    j = page.index('</style>', i) + len('</style>')
    page = page[:j] + '\n' + tag + page[j:]
open(PAGE, 'w', encoding='utf-8').write(page)
print(f'credit bag: {im.width}x{im.height}, {len(buf.getvalue()) // 1024} KB')
