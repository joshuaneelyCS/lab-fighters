#!/usr/bin/env python3
# Packs the customize station's models (tools/blender/customize_station.py's four output folders) into the two files the game loads
# by itself in an idle moment on Home (js/ui/station.js): js/station-arm.js, the arm with the can that reaches in from the right,
# and js/station-model.js, the twin arms, the can one of them holds, and the pods they rise from.
#   python tools/station_embed.py <arm> <spray> <can> <pod>      (needs Pillow and numpy)
import sys, os, io, json, base64, zlib
import numpy as np
from PIL import Image
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); arm, spray, can, pod = sys.argv[1:5]
def b64(b): return base64.b64encode(b).decode()
def webp(im, q): f = io.BytesIO(); im.save(f, 'WEBP', quality=q, method=6); return 'data:image/webp;base64,' + b64(f.getvalue())
def model(src, size, orm, q=(84, 88, 82), **more):
    d = np.load(os.path.join(src, 'mesh.npz')); v, t = d['v'], d['t']; pos, nrm, uv, ab, w = v[:, :3], v[:, 3:6], v[:, 6:8], v[:, 8:10], v[:, 10:11]
    seen = np.unique(t); m = np.full(len(v), -1); m[seen] = np.arange(len(seen)); pos, nrm, uv, ab, w, t = pos[seen], nrm[seen], uv[seen], ab[seen], w[seen], m[t]
    first = np.full(len(pos), len(t) * 3); np.minimum.at(first, t.ravel(), np.arange(t.size)); o = np.argsort(first); back = np.empty_like(o); back[o] = np.arange(len(o))
    pos, nrm, uv, ab, w, t = pos[o], nrm[o], uv[o], ab[o], w[o], back[t]          # corners in the order they are drawn
    lo, hi = pos.min(0), pos.max(0); c, h = (lo + hi) / 2, (hi - lo) / 2; nrm = nrm / np.maximum(np.linalg.norm(nrm, axis=1, keepdims=True), 1e-6); assert len(pos) < 65536
    blob = b''.join([np.round((pos - c) / h * 32767).astype('<i2').tobytes(), np.round(np.clip(uv, 0, 1) * 65535).astype('<u2').tobytes(), t.astype('<u2').tobytes(),
                     np.round(nrm * 127).astype('i1').tobytes(), np.concatenate([ab, np.round(w * 255)], 1).astype('u1').tobytes()])
    def pic(n, s): return Image.open(os.path.join(src, n)).convert('RGB').resize((s, s), Image.LANCZOS)
    ao, mr = pic('ao.png', orm).split()[0], pic('mr.png', orm).split()
    maps = {'col': webp(pic('col.png', size), q[0]), 'nrm': webp(pic('nrm.png', size), q[1]), 'orm': webp(Image.merge('RGB', (ao, mr[1], mr[2])), q[2])}
    meta = {'verts': len(pos), 'tris': len(t), 'c': [round(float(x), 5) for x in c], 'h': [round(float(x), 5) for x in h], **{k: [round(float(x), 5) for x in d[k]] for k in more.get('keep', ())}}
    print(os.path.basename(src), meta['verts'], 'verts', meta['tris'], 'tris', {k: len(x) // 1024 for k, x in maps.items()}, 'KB'); return {'meta': meta, 'mesh': b64(zlib.compress(blob, 9)), **maps}
def write(name, var, what, data):
    f = os.path.join(root, 'js', name)
    with open(f, 'w') as o: o.write('// ' + what + '\n// (tools/blender/customize_station.py, packed by tools/station_embed.py). Don\'t edit: rebuild.\nwindow.' + var + ' = ' + json.dumps(data, separators=(',', ':')) + ';\n')
    print(f, os.path.getsize(f) // 1024, 'KB')
write('station-arm.js', 'LFStationArm', "The spray-can arm on Home: the owner's Meshy \"Graffiti Gearspray\"", model(spray, 1024, 512, keep=('e1', 'e2')))
write('station-model.js', 'LFStationModel', "The customize station: the owner's Meshy \"Twin Industrial Robot Arms\" (one, the other is its mirror image) and \"Silver Spray Can\", and the pods they rise from",
      {'arm': model(arm, 1024, 512, q=(88, 90, 84), keep=('p1', 'p2', 'p3')), 'can': model(can, 512, 256), 'pod': model(pod, 1024, 512, keep=('hinge', 'g1', 'g2'))})
