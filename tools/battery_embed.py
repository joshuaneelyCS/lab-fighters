#!/usr/bin/env python3
# Puts the Lithium Battery's arena picture into index.html: the CELLPIC picture and its CELLM numbers, from what
# tools/blender/thunder_battery.py wrote. Replaces them where they are, or puts them just before drawCell().
#
#   python3 tools/battery_embed.py [source_assets/lithium/model] [index.html]
import base64, json, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets', 'lithium', 'model')
PAGE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')
UNIT = 19   # arena units per model unit: the battery (1.15 units across) stands about 22 arena units wide

meta = json.load(open(os.path.join(SRC, 'meta.json')))
pic = base64.b64encode(open(os.path.join(SRC, 'battery.webp'), 'rb').read()).decode()
r2 = lambda v: round(v, 2)
M = {'fw': meta['fw'], 'fh': meta['fh'], 'foot': [r2(v) for v in meta['foot']], 'top': [r2(v) for v in meta['top']], 'look': round(UNIT / meta['px'], 4)}
js = json.dumps(M, separators=(', ', ': '))
js = re.sub(r'"(\w+)":', r'\1:', js)
pic_line = f"const CELLPIC = 'data:image/webp;base64,{pic}';"
meta_line = f"const CELLM = {js};"

s = open(PAGE, encoding='utf-8').read()
if re.search(r"^const CELLPIC = '[^']*';$", s, re.M):
    s = re.sub(r"^const CELLPIC = '[^']*';$", lambda _: pic_line, s, count=1, flags=re.M)
    s = re.sub(r"^const CELLM = .*;$", lambda _: meta_line, s, count=1, flags=re.M)
else:
    at = s.index('function drawCell(')
    block = ("// The Lithium Battery: the Meshy \"Thunder Battery\" (a black cell with steel ends and a glowing yellow bolt) in its own paint, rendered by\n"
             "// tools/blender/thunder_battery.py looking down at the arena's angle, like the laser cannon. A battery never turns, so it is one picture.\n"
             "// foot: the floor point under the middle of its base (pixels); top: the top of its + terminal; look: arena units per picture pixel\n"
             f"{pic_line}\n{meta_line}\n"
             "const cellImg = new Image(); cellImg.src = CELLPIC;\n"
             "const cellOk = () => cellImg.complete && cellImg.naturalWidth > 0;\n")
    s = s[:at] + block + s[at:]
open(PAGE, 'w', encoding='utf-8').write(s)
print('CELLPIC', len(pic), 'chars;', meta_line)
