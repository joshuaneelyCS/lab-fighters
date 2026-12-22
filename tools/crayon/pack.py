# The Flaming Crayon's two pictures made from the owner's: its sprite (sprite.py's render of their Meshy model, tip up) into CRAYONSPR in index.html, and their card painting with a
# little more room at its top and right (its own edges, mirrored), so the whole crayon fits the card's hexagon (tools/cards/make.py).
#   python3 tools/crayon/pack.py <render.png> <owner's picture> <out: source_assets/cards/crayon_card.webp>
import sys, re, io, base64
from PIL import Image, ImageOps
im = Image.open(sys.argv[1]).convert('RGBA'); im = im.crop(im.getbbox()); im = im.resize((120, 640), Image.LANCZOS); b = io.BytesIO(); im.save(b, 'WEBP', quality=88)
s = open('index.html').read(); s, n = re.subn(r"(?m)^const CRAYONSPR = '[^']*';", lambda m: "const CRAYONSPR = 'data:image/webp;base64," + base64.b64encode(b.getvalue()).decode() + "';", s); assert n == 1; open('index.html', 'w').write(s)
a = Image.open(sys.argv[2]).convert('RGB'); W, H = a.size; T, R = 130, 160
c = Image.new('RGB', (W + R, H + T)); c.paste(a, (0, T)); c.paste(ImageOps.flip(a.crop((0, 0, W, T))), (0, 0)); c.paste(ImageOps.mirror(c.crop((W - R, 0, W, H + T))), (W, 0)); c.save(sys.argv[3], quality=95)
print(im.size, len(b.getvalue()), c.size)
