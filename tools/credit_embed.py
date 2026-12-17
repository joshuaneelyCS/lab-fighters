#!/usr/bin/env python3
# Puts the credit (the game's currency, the owner's rose gold bar) into index.html, from what tools/blender/credit_plate.py wrote:
#   - the i-coin icon: the credit at rest (SVG, so every U.ic('coin') and <use href="#i-coin"> shows it). Keep it still: an
#     <animate> in it repaints every page that shows it, every frame. The glint over it is .crg in css/progression.css, cut
#     to the credit's outline (meta.json's), so a new shape means new points there;
#   - <style id="creditArt">: the spin sheet as --credit-spin, its frame count --credit-n and frame shape --credit-ar,
#     for the spinning credits (.crspin in css/progression.css).
# Replaces them where they are (the old drawn coin the first time).
#
#   python3 tools/credit_embed.py [source_assets/credit/out] [index.html]
import base64, json, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets', 'credit', 'out')
PAGE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')

meta = json.load(open(os.path.join(SRC, 'meta.json')))
b64 = lambda n: base64.b64encode(open(os.path.join(SRC, n), 'rb').read()).decode()
W, H = meta['w'], meta['h']
sym = (f'<symbol id="i-coin" viewBox="0 0 {W} {H}"><image href="data:image/webp;base64,{b64("credit.webp")}" width="{W}" height="{H}"/></symbol>')
style = (f'<style id="creditArt">:root{{--credit-spin:url(data:image/webp;base64,{b64("credit_spin.webp")});'
         f'--credit-n:{meta["n"]};--credit-ar:{meta["fw"]}/{meta["fh"]}}}</style>')

s = open(PAGE, encoding='utf-8').read()
s, n = re.subn(r'(?:<defs id="crDefs">.*?</defs>)?<symbol id="i-coin" .*?</symbol>', lambda _: sym, s, count=1, flags=re.S)
assert n == 1, 'no i-coin symbol'
if '<style id="creditArt">' in s:
    s = re.sub(r'<style id="creditArt">.*?</style>', lambda _: style, s, count=1, flags=re.S)
else:   # just before the icon sprite
    at = s.index('<svg width="0" height="0" style="position:absolute" aria-hidden="true">')
    s = s[:at] + '<!-- the credit\'s spin (tools/credit_embed.py) -->\n' + style + '\n' + s[at:]
open(PAGE, 'w', encoding='utf-8').write(s)
print(f'i-coin {W}x{H}; spin {meta["n"]} x {meta["fw"]}x{meta["fh"]}; {len(sym) + len(style)} chars')
