#!/usr/bin/env python3
# Packs the FIGHT tube (tools/blender/fight_tube.py's output folder) into js/tube-model.js, which the game loads by itself in an
# idle moment on Home (js/ui/tube.js).    python tools/tube_embed.py <folder>      (needs Pillow and numpy)
import sys, os, io, json, base64, zlib
import numpy as np
from PIL import Image
src = sys.argv[1]; root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
d = np.load(os.path.join(src, 'mesh.npz')); v, t = d['v'], d['t']
pos, nrm, uv = v[:, :3], v[:, 3:6], v[:, 6:8]
lo, hi = pos.min(0), pos.max(0); c, h = (lo + hi) / 2, (hi - lo) / 2
nrm = nrm / np.maximum(np.linalg.norm(nrm, axis=1, keepdims=True), 1e-6)
assert len(v) < 65536
blob = b''.join([np.round((pos - c) / h * 32767).astype('<i2').tobytes(), np.round(np.clip(uv, 0, 1) * 65535).astype('<u2').tobytes(),
                 t.astype('<u2').tobytes(), np.round(nrm * 127).astype('i1').tobytes()])
def b64(b): return base64.b64encode(b).decode()
def webp(im, q): f = io.BytesIO(); im.save(f, 'WEBP', quality=q, method=6); return 'data:image/webp;base64,' + b64(f.getvalue())
def pic(n, s): return Image.open(os.path.join(src, n)).convert('RGB').resize((s, s), Image.LANCZOS)
ao, mr = pic('ao.png', 1024).split()[0], pic('mr.png', 1024).split()
maps = {'col': webp(pic('col.png', 2048), 84), 'nrm': webp(pic('nrm.png', 1024), 88), 'orm': webp(Image.merge('RGB', (ao, mr[1], mr[2])), 82)}
meta = {'verts': len(v), 'tris': len(t), 'c': [round(float(x), 5) for x in c], 'h': [round(float(x), 5) for x in h]}
hoses = {k: {a: [round(x, 4) for x in b] for a, b in q.items()} for k, q in json.load(open(os.path.join(src, 'hoses.json'))).items()}
out = os.path.join(root, 'js/tube-model.js')
with open(out, 'w') as f:
    f.write("// The FIGHT tube's model: the owner's Meshy \"Aqua Stasis Chamber\" (tools/blender/fight_tube.py, packed by tools/tube_embed.py).\n"
            "// Only its cap: its base stands in the Home painting, its glass and its hoses are the game's own (js/ui/tube.js). Don't edit: rebuild.\n")
    f.write('window.LFTubeModel = ' + json.dumps({'meta': meta, 'hoses': hoses, 'mesh': b64(zlib.compress(blob, 9)), **maps}, separators=(',', ':')) + ';\n')
print(out, os.path.getsize(out), 'bytes', {k: len(x) for k, x in maps.items()}, meta)
