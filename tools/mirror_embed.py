#!/usr/bin/env python3
# Puts the Mirror's arena sheet into index.html: the MIRRORS picture and its MIRRORM numbers, from what
# tools/blender/industrial_mirror.py wrote. Replaces them where they are, or puts them just before drawMirror().
#
#   python3 tools/mirror_embed.py [source_assets/mirror/model] [index.html]
import base64, json, os, re, sys

here = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, '..', 'source_assets', 'mirror', 'model')
PAGE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, '..', 'index.html')

meta = json.load(open(os.path.join(SRC, 'meta.json')))
pic = base64.b64encode(open(os.path.join(SRC, 'mirror.webp'), 'rb').read()).decode()
r2 = lambda v: round(v, 2)
M = {'n': meta['n'], 'step': meta['step'], 'fw': meta['fw'], 'fh': meta['fh'], 'foot': [r2(v) for v in meta['foot']],
     'end': [[r2(v) for v in p] for p in meta['end']], 'top': meta['top'], 'glass': [[[round(v, 1) for v in c] for c in q] for q in meta['glass']]}
js = json.dumps(M, separators=(', ', ': '))
js = re.sub(r'"(\w+)":', r'\1:', js)
pic_line = f"const MIRRORS = 'data:image/webp;base64,{pic}';"
meta_line = f"const MIRRORM = {js};"

s = open(PAGE, encoding='utf-8').read()
if re.search(r"^const MIRRORS = '[^']*';$", s, re.M):
    s = re.sub(r"^const MIRRORS = '[^']*';$", lambda _: pic_line, s, count=1, flags=re.M)
    s = re.sub(r"^const MIRRORM = .*;$", lambda _: meta_line, s, count=1, flags=re.M)
else:
    at = s.index('function drawMirror(')
    block = ("// The Mirror: the Meshy \"Industrial Mirror\" (a riveted steel frame on two feet) in its own paint, rendered by tools/blender/industrial_mirror.py\n"
             "// looking down at the arena's angle, like the laser cannon. Frame i has its face line turned step * i degrees clockwise on screen (0: level, its\n"
             "// glass looking at you); turned the other way is the same frame flipped. foot: the floor point under the middle of its face in a frame (pixels);\n"
             "// end: the face line's right end in each frame (so it is drawn exactly as long as the mirror is); top: each frame's top edge;\n"
             "// glass: the glass's corners in each frame (top left first, clockwise), for its cracks\n"
             f"{pic_line}\n{meta_line}\n"
             "const mirrorImg = new Image(); mirrorImg.src = MIRRORS;\n"
             "const mirrorOk = () => mirrorImg.complete && mirrorImg.naturalWidth > 0;\n")
    s = s[:at] + block + s[at:]
open(PAGE, 'w', encoding='utf-8').write(s)
print('MIRRORS', len(pic), 'chars;', meta_line[:120] + '…')
