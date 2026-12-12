#!/usr/bin/env python3
# Puts the Cosmic Credit (the game's currency) into index.html, from what tools/blender/cosmic_credit.py wrote:
#   - the i-coin icon: the credit at rest, with a glint that sweeps over it and a star that twinkles on its corner every
#     few seconds (SVG, so every U.ic('coin') and <use href="#i-coin"> shows it), plus its clip and gradients (crDefs);
#   - <style id="creditArt">: the spin sheet as --credit-spin, its frame count --credit-n and frame shape --credit-ar,
#     for the spinning credits (.crspin in css/progression.css).
# Replaces them where they are (the old drawn coin the first time).
#
#   python3 tools/credit_embed.py [source_assets/credit/out] [index.html]
import base64, json, math, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets', 'credit', 'out')
PAGE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')
DUR = 4.2   # seconds between glints

meta = json.load(open(os.path.join(SRC, 'meta.json')))
b64 = lambda n: base64.b64encode(open(os.path.join(SRC, n), 'rb').read()).decode()
W, H = meta['w'], meta['h']
out = meta['outline']
cx, cy = sum(p[0] for p in out) / len(out), sum(p[1] for p in out) / len(out)
pts = ' '.join(f'{x:g},{y:g}' for x, y in out)
tr = max(out, key=lambda p: (p[0] - cx) / W - (p[1] - cy) / H)   # the top right corner, where the star twinkles
sx, sy = round(tr[0] + (cx - tr[0]) * 0.3, 1), round(tr[1] + (cy - tr[1]) * 0.3, 1)
R = round(W * 0.17, 1)
star = f'M0 {-R}Q0 0 {R} 0Q0 0 0 {R}Q0 0 {-R} 0Q0 0 0 {-R}Z'
x0, x1 = -round(W * 0.7), round(W * 1.25)
defs = ('<defs id="crDefs">'
        f'<clipPath id="crClip"><polygon points="{pts}"/></clipPath>'
        '<linearGradient id="crGl"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'
        '<radialGradient id="crTw"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#d8f3ff" stop-opacity=".8"/><stop offset="1" stop-color="#7cc8ff" stop-opacity="0"/></radialGradient>'
        '</defs>')
sym = (f'<symbol id="i-coin" viewBox="0 0 {W} {H}">'
       f'<image href="data:image/webp;base64,{b64("credit.webp")}" width="{W}" height="{H}"/>'
       f'<g class="crfx" clip-path="url(#crClip)"><rect x="{x0}" y="-20" width="{round(W * 0.36)}" height="{H + 40}" fill="url(#crGl)" transform="skewX(-22)">'
       f'<animate attributeName="x" values="{x0};{x0};{x1};{x1}" keyTimes="0;.62;.8;1" dur="{DUR}s" repeatCount="indefinite"/></rect></g>'
       f'<g class="crfx" transform="translate({sx} {sy})"><g transform="scale(0)">'
       f'<animateTransform attributeName="transform" type="scale" values="0;0;1;.2;0;0" keyTimes="0;.72;.79;.86;.9;1" dur="{DUR}s" repeatCount="indefinite"/>'
       f'<circle r="{round(R * 0.75, 1)}" fill="url(#crTw)"/><path d="{star}" fill="#fff">'
       f'<animateTransform attributeName="transform" type="rotate" values="0;0;70;70" keyTimes="0;.72;.9;1" dur="{DUR}s" repeatCount="indefinite"/></path></g></g>'
       '</symbol>')
style = (f'<style id="creditArt">:root{{--credit-spin:url(data:image/webp;base64,{b64("credit_spin.webp")});'
         f'--credit-n:{meta["n"]};--credit-ar:{meta["fw"]}/{meta["fh"]}}}</style>')

s = open(PAGE, encoding='utf-8').read()
s, n = re.subn(r'(?:<defs id="crDefs">.*?</defs>)?<symbol id="i-coin" .*?</symbol>', lambda _: defs + sym, s, count=1, flags=re.S)
assert n == 1, 'no i-coin symbol'
if '<style id="creditArt">' in s:
    s = re.sub(r'<style id="creditArt">.*?</style>', lambda _: style, s, count=1, flags=re.S)
else:   # just before the icon sprite
    at = s.index('<svg width="0" height="0" style="position:absolute" aria-hidden="true">')
    s = s[:at] + '<!-- the Cosmic Credit\'s spin (tools/credit_embed.py) -->\n' + style + '\n' + s[at:]
open(PAGE, 'w', encoding='utf-8').write(s)
print(f'i-coin {W}x{H}, star at {sx},{sy}; spin {meta["n"]} x {meta["fw"]}x{meta["fh"]}; {len(defs + sym) + len(style)} chars')
