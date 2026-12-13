#!/usr/bin/env python3
# The loading screen's poster (index.html, #boot): puts a painting (a WebP, ideally 9:16 like a phone) in as #btPic and
# sets the poster frame (.bt-art) to its shape. The title (tools/logo.py) and the loading bar are drawn over it by the page.
#
#   python3 tools/poster_embed.py [source_assets/loading/loading-screen.webp] [index.html]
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
html = open(html_p, encoding='utf-8').read()
pic = re.compile(r'(<img id="btPic" class="bt-pic" alt="" src=")data:image/[a-z]+;base64,[A-Za-z0-9+/=]+(")')
art = re.compile(r'(\.bt-art\{[^}]*?aspect-ratio:)\d+/\d+')
if len(pic.findall(html)) != 1 or len(art.findall(html)) != 1: raise SystemExit('index.html: expected one #btPic and one .bt-art')
html = pic.sub(lambda m: m.group(1) + 'data:image/webp;base64,' + base64.b64encode(data).decode() + m.group(2), html)
html = art.sub(lambda m: f'{m.group(1)}{w}/{h}', html)
open(html_p, 'w', encoding='utf-8').write(html)
print(f'poster: {w}x{h}, {len(data) // 1024} KB')
