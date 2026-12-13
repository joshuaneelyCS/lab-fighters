#!/usr/bin/env python3
# The loading screen's poster (index.html, #boot): puts a painting (a WebP) in as #btPic and gives the page its size and
# how many of its rows are the core (the 9:16 painting itself: the rest is extension above and below it, which a shorter
# screen may lose; tools/poster_extend.py makes such a poster). The title (tools/logo.py) and the loading bar are drawn over
# it by the page, placed on the screen.
#
#   python3 tools/poster_embed.py [source_assets/loading/loading-screen.webp] [index.html] [core rows (default: all)]
import base64, os, re, struct, sys

here = os.path.dirname(os.path.abspath(__file__))
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets/loading/loading-screen.webp')
html_p = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')
data = open(src, 'rb').read()

def webp_size(b):                       # a WebP's width and height, from its first chunk
    if b[:4] != b'RIFF' or b[8:12] != b'WEBP': raise SystemExit(f'{src}: not a WebP')
    kind = b[12:16]
    if kind == b'VP8X': return 1 + int.from_bytes(b[24:27], 'little'), 1 + int.from_bytes(b[27:30], 'little')
    if kind == b'VP8 ': w, h = struct.unpack('<HH', b[26:30]); return w & 0x3fff, h & 0x3fff
    if kind == b'VP8L': v = int.from_bytes(b[21:25], 'little'); return 1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)
    raise SystemExit(f'{src}: unknown WebP chunk {kind!r}')

w, h = webp_size(data)
core = int(sys.argv[3]) if len(sys.argv) > 3 else h
html = open(html_p, encoding='utf-8').read()
pic = re.compile(r'(<img id="btPic" class="bt-pic" alt="" src=")data:image/[a-z]+;base64,[A-Za-z0-9+/=]+(")')
art = re.compile(r'(\.bt-art\{[^}]*?--pw:)\d+;--ph:\d+;--po:\d+')
if len(pic.findall(html)) != 1 or len(art.findall(html)) != 1: raise SystemExit('index.html: expected one #btPic and one .bt-art')
html = pic.sub(lambda m: m.group(1) + 'data:image/webp;base64,' + base64.b64encode(data).decode() + m.group(2), html)
html = art.sub(lambda m: f'{m.group(1)}{w};--ph:{h};--po:{core}', html)
open(html_p, 'w', encoding='utf-8').write(html)
print(f'poster: {w}x{h} (core {core} rows), {len(data) // 1024} KB')
