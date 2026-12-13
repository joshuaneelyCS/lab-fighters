# The menu bar's background (#nav, css/progression.css): the owner's glossy capsule with its metal rim. Trims it to the
# capsule, cleans the faint alpha round it, scales it to 240 px tall (sharp at 3x for a ~76 px bar) and writes it into
# index.html as --nav-bar (<style id="navBarArt">). The page stretches only its straight middle (border-image), so its
# rounded ends and rim keep their shape at any width; the slice numbers it prints are the ones css/progression.css uses.
#   <venv>/bin/python tools/navbar_embed.py [source_assets/nav/nav-bar.webp] [index.html]     (needs numpy and pillow)
import sys, os, io, re, base64, numpy as np
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets/nav/nav-bar.webp')
html_p = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')
H = 240
im = Image.open(src).convert('RGBA'); a = np.array(im)
a[..., 3] = np.where(a[..., 3] < 12, 0, a[..., 3])          # the faint haze left round the capsule
ys, xs = np.where(a[..., 3] > 128)
m = 4
box = (xs.min() - m, ys.min() - m, xs.max() + 1 + m, ys.max() + 1 + m)
cap = Image.fromarray(a).crop(box)
k = H / cap.height; W = round(cap.width * k)
cap = cap.resize((W, H), Image.LANCZOS)
b = io.BytesIO(); cap.save(b, 'WEBP', quality=88, method=6, alpha_quality=95)
url = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
tag = f'<style id="navBarArt">:root{{--nav-bar:url({url})}}</style>'
html = open(html_p, encoding='utf-8').read()
old = re.compile(r'<style id="navBarArt">.*?</style>')
if old.search(html): html = old.sub(lambda _: tag, html, count=1)
else:
    i = html.index('<style id="creditArt">'); html = html[:i] + '<!-- the menu bar\'s glossy capsule (tools/navbar_embed.py) -->\n' + tag + '\n' + html[i:]
open(html_p, 'w', encoding='utf-8').write(html)
print(f'nav bar: {W}x{H}, {len(b.getvalue()) // 1024} KB; slice: {H // 2} (top, bottom), {round(210 * k * 386 / 386)} (left, right): the ends')
