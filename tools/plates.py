# The pictures that keep thin lines off the game's buttons and plates.
#   <venv>/bin/python tools/plates.py media      (needs pillow; run it again after their art changes: tools/shop/pack.py, floor_pack.py, customize_panel/pack.py)
# A button that comes in many widths is one picture cut up (border-image): its ends, and the middle stretched between them. Wherever the cuts
# don't fall exactly on the screen's pixels (most widths, any button that is shrinking under a finger, and the whole game in phone.html's
# smaller phone), each piece's edge is drawn half clear and the dark behind came through: thin lines across the button (owner, 2026-12-17).
#   - the keys (css/steel.css, shop.css, social.css): shop/<key>-m.webp is the middle alone. It lies behind the key, a little wider than the
#     gap between its ends, so what comes through is the key's own colour. (Customize's tabs and buttons have their whole picture behind them)
#   - Customize's tiles (css/station.css) have a window, so nothing can lie behind them, but only one size: station/<tile>-w.webp is the tile
#     put together at that size, in one piece. (On a short screen they are lower, and still cut up)
import glob, os, sys
from PIL import Image
OUT = sys.argv[1]
def save(im, to): im.save(to, quality=95, method=6, alpha_quality=100, exact=True); print(os.path.relpath(to, OUT), im.size, f'{os.path.getsize(to) / 1024:.1f} KB')
CUT, MORE = 66, 6                       # where a key's ends are cut (css: border-image 0 66), and how much more than the middle this takes at each side
for f in sorted(glob.glob(os.path.join(OUT, 'shop/key-*.webp')) + glob.glob(os.path.join(OUT, 'shop/cap-?.webp'))):
    if f.endswith('-m.webp'): continue
    im = Image.open(f).convert('RGBA'); save(im.crop((CUT - MORE, 0, im.width - CUT + MORE, im.height)), f[:-5] + '-m.webp')
W, H, T, R, B, L = 92 * 4, 108 * 4, 80, 76, 160, 76     # a tile: its size (4 of the picture's pixels to the px, so its corners go in as they are) and its cuts (css: 80 76 160 76, at 20px 19px 40px)
for n in ('steel', 'blue', 'purple', 'gold'):
    im = Image.open(os.path.join(OUT, f'station/tile-{n}.webp')).convert('RGBa'); w, h = im.size; o = Image.new('RGBa', (W, H))
    xs, ys = [(0, L, 0, L), (L, w - R, L, W - R), (w - R, w, W - R, W)], [(0, T, 0, T), (T, h - B, T, H - B), (h - B, h, H - B, H)]
    for a, b, c, d in xs:
        for e, f, g, i in ys: p = im.crop((a, e, b, f)); o.paste(p if p.size == (d - c, i - g) else p.resize((d - c, i - g), Image.LANCZOS), (c, g))
    save(o.convert('RGBA'), os.path.join(OUT, f'station/tile-{n}-w.webp'))
