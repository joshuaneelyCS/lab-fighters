#!/usr/bin/env python3
# Puts the two bigger specimen cases into index.html: CASEPICS, the toolbox (large) and the crate (advanced) that
# tools/blender/lab_box.py rendered, each with its numbers (as KITMETA), its opening frames and their glow twins, and an
# icon: the closed case in a square, for the Shop, the shelf and the rewards. Replaces CASEPICS where it is, or puts it just
# after KITPIC. The small case is the briefcase: when its frames are there too (source_assets/loot_crate/sprites, from
# tools/blender/lab_kit_case.py), they replace KITMETA and KITPIC.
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


def b64(path_or_bytes):
    data = open(path_or_bytes, 'rb').read() if isinstance(path_or_bytes, str) else path_or_bytes
    return 'data:image/webp;base64,' + base64.b64encode(data).decode()


out = []
for tier, kind in TIERS:
    d = os.path.join(SRC, kind, 'sprites')
    meta = json.load(open(os.path.join(d, 'meta.json')))
    n = len(meta['angles'])
    first = Image.open(os.path.join(d, 'case_0.webp')).convert('RGBA')
    x0, y0, x1, y1 = first.getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox()
    meta['closed'] = [x0, y0, x1, y1]
    crop = first.crop((x0, y0, x1, y1))
    fw, fh = FIT[tier]
    k = min(fw * ICON / crop.width, fh * ICON / crop.height)
    crop = crop.resize((round(crop.width * k), round(crop.height * k)), Image.LANCZOS)
    icon = Image.new('RGBA', (ICON, ICON), (0, 0, 0, 0))
    icon.alpha_composite(crop, (round(MIDX * ICON - crop.width / 2), round(FOOT * ICON - crop.height)))
    buf = io.BytesIO()
    icon.save(buf, 'WEBP', quality=86, method=6)
    meta = {k_: meta[k_] for k_ in ('w', 'h', 'angles', 'floor', 'left', 'right', 'top', 'mouth', 'emblem', 'closed', 'kind')}
    lines = [f"{tier}: {{meta: {json.dumps(meta, separators=(',', ':'))},",
             f"icon: '{b64(buf.getvalue())}',",
             "case: [" + ",\n".join(f"'{b64(os.path.join(d, f'case_{i}.webp'))}'" for i in range(n)) + "],",
             "glow: [" + ",\n".join(f"'{b64(os.path.join(d, f'glow_{i}.webp'))}'" for i in range(n)) + "]}"]
    out.append("\n".join(lines))
    print(tier, kind, 'frames', n, 'closed', meta['closed'], 'icon', len(buf.getvalue()), 'bytes')

block = ("// The bigger specimen cases: the owner's Meshy toolbox (large) and crate (advanced), their latches moved down onto the seam\n"
         "// where the lid opens and the game's logo on their emblem, rendered closed and with the lid swinging up and back\n"
         "// (tools/blender/lab_box.py; tools/case_embed.py writes this). Each: meta (as KITMETA), its frames and their glow twins\n"
         "// (as KITPIC), and an icon: the closed case in a square.\n"
         "const CASEPICS = {" + ",\n".join(out) + "};")

s = open(PAGE, encoding='utf-8').read()
m = re.search(r"^// The bigger specimen cases:.*?^const CASEPICS = \{.*?\};$", s, re.M | re.S)
if m:
    s = s[:m.start()] + block + s[m.end():]
else:
    at = s.index('const KITPIC = {')
    at = s.index('\n', s.index("]};", at)) + 1          # the end of KITPIC's statement
    s = s[:at] + block + "\n" + s[at:]

kd = os.path.join(SRC, 'loot_crate', 'sprites')         # the briefcase
if os.path.exists(os.path.join(kd, 'meta.json')):
    meta = json.load(open(os.path.join(kd, 'meta.json')))
    n = len(meta['angles'])
    meta['closed'] = list(Image.open(os.path.join(kd, 'case_0.webp')).convert('RGBA').getchannel('A').point(lambda a: 255 if a > 8 else 0).getbbox())
    meta = {k_: meta[k_] for k_ in ('w', 'h', 'angles', 'floor', 'left', 'right', 'top', 'mouth', 'emblem', 'closed')}
    m = re.search(r"^const KITMETA = \{.*?\};$", s, re.M)
    s = s[:m.start()] + f"const KITMETA = {json.dumps(meta, separators=(',', ':'))};" + s[m.end():]
    m = re.search(r"^const KITPIC = \{case: \[.*?\]\};$", s, re.M | re.S)
    s = s[:m.start()] + ("const KITPIC = {case: [" + ",\n".join(f"'{b64(os.path.join(kd, f'case_{i}.webp'))}'" for i in range(n)) + "],\n"
                         "glow: [" + ",\n".join(f"'{b64(os.path.join(kd, f'glow_{i}.webp'))}'" for i in range(n)) + "]};") + s[m.end():]
    print('small briefcase frames', n, 'closed', meta['closed'])
open(PAGE, 'w', encoding='utf-8').write(s)
print('index.html', round(len(s) / 1e6, 2), 'MB')
