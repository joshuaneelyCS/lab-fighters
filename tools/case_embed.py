#!/usr/bin/env python3
# Puts the specimen cases' still pictures into index.html, for the Shop and the rewards: KITPIC, the closed briefcase (small), with
# its numbers (KITMETA), and CASEICON, the closed toolbox (large) and crate (advanced) in a square. Cases open only in 3D
# (tools/arena3d/kit.mjs, js/case-models.js), so nothing of a lid opening goes in. The pictures are the first frames that
# tools/blender/lab_box.py and tools/blender/lab_kit_case.py render; the briefcase's are only replaced when they are there.
#
#   python3 tools/case_embed.py [source_assets] [index.html]     (needs Pillow: a venv)
import base64, io, json, os, re, sys
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets')
PAGE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')
TIERS = [('large', 'toolbox'), ('advanced', 'crate')]
# the icon: a square ICON px wide, the closed case at most this wide and tall in it, its foot at FOOT and centred at MIDX
# (the briefcase's own icon is its whole first frame: about 0.71 wide, 0.65 tall, its foot at 0.80). The bigger the tier, the
# more of the square its case fills, so in a row of icons the crate is the biggest and the briefcase the smallest.
ICON, FOOT, MIDX = 480, 0.82, 0.53
FIT = {'large': (0.86, 0.62), 'advanced': (0.84, 0.80)}


def b64(data):
    return 'data:image/webp;base64,' + base64.b64encode(data).decode()


def closed(im):                                         # the box around what is in the picture
    return im.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()


def put(s, pattern, new):
    m = re.search(pattern, s, re.M | re.S)
    if not m:
        sys.exit('not found in the page: ' + pattern)
    return s[:m.start()] + new + s[m.end():]


s = open(PAGE, encoding='utf-8').read()
out = []
for tier, kind in TIERS:
    first = Image.open(os.path.join(SRC, kind, 'sprites', 'case_0.webp')).convert('RGBA')
    crop = first.crop(closed(first))
    fw, fh = FIT[tier]
    k = min(fw * ICON / crop.width, fh * ICON / crop.height)
    crop = crop.resize((round(crop.width * k), round(crop.height * k)), Image.LANCZOS)
    icon = Image.new('RGBA', (ICON, ICON), (0, 0, 0, 0))
    icon.alpha_composite(crop, (round(MIDX * ICON - crop.width / 2), round(FOOT * ICON - crop.height)))
    buf = io.BytesIO()
    icon.save(buf, 'WEBP', quality=86, method=6)
    out.append(f"{tier}: '{b64(buf.getvalue())}'")
    print(tier, kind, 'icon', len(buf.getvalue()), 'bytes')
s = put(s, r"^const CASEICON = \{.*?\};$", "const CASEICON = {" + ",\n".join(out) + "};")

first = os.path.join(SRC, 'loot_crate', 'sprites', 'case_0.webp')        # the briefcase
if os.path.exists(first):
    im = Image.open(first).convert('RGBA')
    meta = {'w': im.width, 'h': im.height, 'closed': list(closed(im))}
    s = put(s, r"^const KITMETA = \{.*?\};$", f"const KITMETA = {json.dumps(meta, separators=(',', ':'))};")
    s = put(s, r"^const KITPIC = '[^']*';$", f"const KITPIC = '{b64(open(first, 'rb').read())}';")
    print('small briefcase closed', meta['closed'])
open(PAGE, 'w', encoding='utf-8').write(s)
print('index.html', round(len(s) / 1e6, 2), 'MB')
