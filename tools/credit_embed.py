#!/usr/bin/env python3
# Puts the two currencies into index.html, from what tools/blender/credit_plate.py wrote: the credit (the owner's rose gold bar) and
# the Platinum Credit (the same bar in white platinum; the code calls it bucks):
#   - the i-coin and i-bucks icons: each at rest (SVG, so every U.ic('coin') and <use href="#i-bucks"> shows it). Keep them still: an
#     <animate> in one repaints every page that shows it, every frame. The glint over them is .crg in css/progression.css, cut
#     to their outline (meta.json's), so a new shape means new points there;
#   - <style id="creditArt">: the spin sheets as --credit-spin and --platinum-spin, their frame count --credit-n and frame shape
#     --credit-ar, for the spinning ones (.crspin and .crspin.pt in css/progression.css).
#
#   python3 tools/credit_embed.py [source_assets/credit/out] [index.html]
import base64, json, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets', 'credit', 'out')
PAGE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')

meta, plat = (json.load(open(os.path.join(SRC, n))) for n in ('meta.json', 'platinum.json'))
assert meta == plat, 'the two credits must share one shape and one spin: render both again'
url = lambda n: 'data:image/webp;base64,' + base64.b64encode(open(os.path.join(SRC, n), 'rb').read()).decode()
W, H = meta['w'], meta['h']
s = open(PAGE, encoding='utf-8').read()
for sym, pic in (('i-coin', 'credit.webp'), ('i-bucks', 'platinum.webp')):
    new = f'<symbol id="{sym}" viewBox="0 0 {W} {H}"><image href="{url(pic)}" width="{W}" height="{H}"/></symbol>'
    s, n = re.subn(rf'<symbol id="{sym}" .*?</symbol>', lambda _: new, s, count=1, flags=re.S); assert n == 1, f'no {sym} symbol'
style = (f'<style id="creditArt">:root{{--credit-spin:url({url("credit_spin.webp")});--platinum-spin:url({url("platinum_spin.webp")});'
         f'--credit-n:{meta["n"]};--credit-ar:{meta["fw"]}/{meta["fh"]}}}</style>')
s, n = re.subn(r'<style id="creditArt">.*?</style>', lambda _: style, s, count=1, flags=re.S); assert n == 1, 'no <style id="creditArt">'
open(PAGE, 'w', encoding='utf-8').write(s)
print(f'i-coin, i-bucks {W}x{H}; spins {meta["n"]} x {meta["fw"]}x{meta["fh"]}; {len(style)} chars')
