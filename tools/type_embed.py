#!/usr/bin/env python3
# Puts the game's spray-paint font into css/type.css: the woff2 written into its @font-face as data, unchanged, so the face
# works offline in the app and on file:// (where Chrome refuses a font from a separate file). The font is Knewave
# (Copyright (c) 2010 Tyler Finck, SIL Open Font License 1.1, its licence beside it in css/fonts/Knewave-OFL.txt), from
# Google Fonts; under its licence a changed copy may not keep its name, so it goes in whole.
#
#   python3 tools/type_embed.py [font.woff2]   (default source_assets/fonts/Knewave.woff2; source_assets is not in git)
import base64, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'source_assets/fonts/Knewave.woff2')
CSS = os.path.join(ROOT, 'css/type.css')
data = open(SRC, 'rb').read()
if data[:4] != b'wOF2': sys.exit(f'{SRC}: not a woff2 font')
css = open(CSS, encoding='utf-8').read()
pat = r"(@font-face\{font-family:'Knewave';[^}]*src:url\(data:font/woff2;base64,)[^)]*(\))"
if not re.search(pat, css): sys.exit("css/type.css: no @font-face for 'Knewave' to fill")
css = re.sub(pat, lambda m: m.group(1) + base64.b64encode(data).decode() + m.group(2), css, count=1)
open(CSS, 'w', encoding='utf-8').write(css)
print(f'css/type.css: Knewave, {len(data)} bytes of woff2 ({len(data) * 4 // 3 // 1024} KB as text)')
