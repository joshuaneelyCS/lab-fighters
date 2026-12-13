#!/usr/bin/env python3
# Puts the Silica Wall's flat picture into index.html: RIDGE, from what tools/blender/rampart_sprite.py wrote (the Meshy "Sunlit
# Stone Rampart" from the front). The 2D arena stands it up, and a smashed wall breaks into shards cut from it.
#
#   python3 tools/ridge_embed.py [source_assets/silica_wall/sprite/ridge.webp] [index.html]
import base64, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets', 'silica_wall', 'sprite', 'ridge.webp')
PAGE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')
pic = base64.b64encode(open(SRC, 'rb').read()).decode()
line = f"const RIDGE = 'data:image/webp;base64,{pic}';"
s = open(PAGE, encoding='utf-8').read()
s, n = re.subn(r"^const RIDGE = 'data:image/webp;base64,[^']*';$", lambda _: line, s, count=1, flags=re.M)
if n != 1: sys.exit('no RIDGE line in ' + PAGE)
open(PAGE, 'w', encoding='utf-8').write(s)
print('RIDGE', len(pic), 'chars')
