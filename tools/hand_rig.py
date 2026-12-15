#!/usr/bin/env python3
# Gives the Lumen Bot's gloves their own bones, so its hands can bend at the wrist, clench and open, point, and stick a
# thumb out (js/avatar.js). tools/blender/lumen_bot.py rigs the robot down to the forearms (each glove rode on its
# forearm, stiff as a club); this splits each forearm's weight in the mesh LUMENBOT carries (index.html) into
#   hand.<side>    the glove from the cuff down, turning at the wrist
#   fing.<side>    the middle, ring and little fingers, curling at the knuckles  ->  ftip.<side>  their last joints
#   index.<side>   the index finger, the same, on its own (for pointing)        ->  itip.<side>  its last joints
#   thumb.<side>   the thumb, swinging out from the palm at its root
# The glove is a loose fist hanging at the robot's side: knuckles down and out, the fingers curled under it into the
# palm, the thumb along the front of the palm (all found from slices through the mesh). Each part's weight is painted
# from where it lies in the glove's own frame (along the forearm, out through the back of the hand, forward to the
# thumb), then smoothed over the mesh so the creases bend rather than tear. Only the skeleton's bones and weights in
# the mesh change (the home robot's five groups, the shape and the paint stay byte for byte), and meta gets the new
# bones and a 'hand' entry: per side the glove's frame and its joints, for js/avatar.js.
#   python3 tools/hand_rig.py            (needs numpy; Blender's own python has it.) Run again after
#                                        tools/lumen_embed.py: re-embedding the robot drops the hands' bones.
#                                        Then tools/blender/lumen_tidy.py, which makes the robot again at full
#                                        detail (it carries these bones' weights over), and last of all
#                                        node tools/rig/skin.mjs, which paints it to the skeleton in js/rig.js.
import base64, json, os, re, sys, zlib
import numpy as np
np.seterr(all="ignore")        # numpy on macOS warns about matmuls that come out fine

PAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')
html = open(PAGE, encoding='utf-8').read()
m = re.search(r'^const LUMENBOT = .*$', html, re.M)
line = m.group(0)
meta, _ = json.JSONDecoder().raw_decode(line, line.index('{meta: ') + 7)
mesh_b64 = re.search(r"mesh: '([^']+)'", line).group(1)
raw = bytearray(zlib.decompress(base64.b64decode(mesh_b64)))
n, t = meta['verts'], meta['tris']
o = 0
def take(l):
    global o; o += l; return o - l
OFF = dict(pos=take(n * 6), idx=take(t * 6), nrm=take(n * 3), mat=take(n * 2), ao=take(n), bone5=take(n * 2), w5=take(n), uv=take(n * 2), bone=take(n * 3), w=take(n * 2))
assert o == len(raw), 'LUMENBOT mesh is not the layout this reads'
q = meta['q']
P = np.frombuffer(bytes(raw), '<i2', n * 3, OFF['pos']).reshape(n, 3) / 32767 * np.array(q['h']) + np.array(q['c'])
P = np.where(np.abs(P) < 1e9, P, 0)
TRI = np.frombuffer(bytes(raw), '<u2', t * 3, OFF['idx']).reshape(t, 3).astype(int)
FB = np.frombuffer(bytes(raw), 'u1', n * 3, OFF['bone']).reshape(n, 3).astype(int)
FW2 = np.frombuffer(bytes(raw), 'u1', n * 2, OFF['w']).reshape(n, 2) / 255
J = meta['joints']

# ---------- the skeleton as lumen_bot.py made it (any hand bones from an earlier run folded back into the forearms) ----------
BASE = 13
bones = meta['bones'][:BASE]
names = [b['name'] for b in bones]
assert names[4] == 'fore.L' and names[6] == 'fore.R', names
W = np.zeros((n, BASE))
w3 = np.c_[FW2, np.maximum(0, 1 - FW2.sum(1))]
old = [b['name'] for b in meta['bones']]
for k in range(3):
    for i in range(n):
        b = FB[i, k]
        nm = old[b] if b < len(old) else 'pelvis'
        if '.' in nm and nm.split('.')[0] in ('hand', 'fing', 'ftip', 'index', 'itip', 'thumb'):
            nm = 'fore.' + nm.split('.')[1]
        W[i, names.index(nm)] += w3[i, k]

# ---------- the glove's frame and joints ----------
def frame(side):
    s = 1 if side == 'L' else -1
    el, c = np.array(J['elbow' + side]), np.array(J['hand' + side])
    d = (c - el) / np.linalg.norm(c - el)             # down the forearm, through the fist
    ov = np.array([s, 0, 0.]); ov -= d * (ov @ d); ov /= np.linalg.norm(ov)   # out through the back of the hand
    f = np.cross(d, ov) * s                            # forward, to the thumb
    return s, c, d, ov, f

def smooth(x, adj, mask, it):
    # x averaged with its neighbours over the mesh (only where mask), it times
    for _ in range(it):
        y = x.copy()
        for i in np.nonzero(mask)[0]:
            nb = adj[i]
            y[i] = 0.5 * x[i] + 0.5 * x[nb].mean(0)
        x = y
    return x

adj = [[] for _ in range(n)]
for a, b, c_ in TRI:
    adj[a] += [b, c_]; adj[b] += [a, c_]; adj[c_] += [a, b]
adj = [np.array(sorted(set(a))) for a in adj]
ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))

NEW = ['hand', 'fing', 'ftip', 'index', 'itip', 'thumb']
PARENT = {'hand': 'fore', 'fing': 'hand', 'ftip': 'fing', 'index': 'hand', 'itip': 'index', 'thumb': 'hand'}
HAND, DUMP = {}, {}
Wn = np.zeros((n, BASE + 12))
Wn[:, :BASE] = W
f3 = lambda v: [round(float(x), 3) for x in v]
for side in ('L', 'R'):
    s, c, d, ov, f = frame(side)
    fi = names.index('fore.' + side)
    L = P - c
    td, to, tf = L @ d, L @ ov, L @ f
    arm = W[:, fi] + W[:, names.index('upper.' + side)] > 0.05
    near = arm & (np.linalg.norm(L, axis=1) < 8)
    # the parts, painted (0..1 each) where they lie in the glove. The thumb is a short stub down the front of the palm
    # (its root at d -2, its tip at d -0.5, about 1.8 to the palm side and 1.9 forward); the fingers hang below the
    # knuckles' line (d -0.55) and curl under into the palm, their tips the part up the palm side; the index is the front
    # lobe (f over 0.9)
    hand = ss(-4.0, -2.5, td) * near                   # from the cuff down
    a, b = np.array([-1.6, -2.3, 1.9]), np.array([-1.9, -0.5, 1.8])   # the thumb's middle line, (o, d, f)
    Q = np.c_[to, td, tf]
    k = np.clip((Q - a) @ (b - a) / ((b - a) @ (b - a)), 0, 1)
    rad = np.linalg.norm(Q - (a + k[:, None] * (b - a)), axis=1)
    thumb = ss(1.6, 1.1, rad) * ss(-2.7, -1.9, td) * ss(-0.2, -0.55, td) * ss(-0.8, -1.2, to)   # (the index's tip curls in just under its tip)
    fing = ss(-0.85, -0.3, td) * (1 - thumb)
    tip = ss(-0.1, -1.0, to) * ss(1.9, 1.2, td)       # past the middle knuckles, up the palm side
    idx = ss(0.55, 1.15, tf)                           # the front finger
    # smoothed over the mesh, so the creases are soft
    sm = near & (td > -5)
    hand = smooth(hand[:, None], adj, sm, 4)[:, 0]
    thumb = smooth(thumb[:, None], adj, sm, 2)[:, 0] * (hand > 0.2)
    fing = smooth(fing[:, None], adj, sm, 2)[:, 0] * (hand > 0.2)
    tip = smooth(tip[:, None], adj, sm, 2)[:, 0]
    idx = smooth(idx[:, None], adj, sm, 1)[:, 0]
    thumb = np.clip(thumb, 0, 1); fing = np.clip(fing, 0, 1) * (1 - thumb)
    # the forearm's weight shared out: hand, then of the hand's share the thumb and the fingers, the fingers' split
    # between knuckle and tip, and between index and the rest
    wf = W[:, fi]
    part = {}
    part['hand'] = wf * hand * (1 - thumb - fing)
    part['thumb'] = wf * hand * thumb
    fg = wf * hand * fing
    part['fing'] = fg * (1 - tip) * (1 - idx)
    part['ftip'] = fg * tip * (1 - idx)
    part['index'] = fg * (1 - tip) * idx
    part['itip'] = fg * tip * idx
    Wn[:, fi] = wf * (1 - hand)
    DUMP[side] = part
    base = BASE + (0 if side == 'L' else 6)
    for k, nm in enumerate(NEW):
        Wn[:, base + k] = part[nm]
    # joints (in the rest pose, model units) and the glove's frame
    wrist = c - 3.0 * d + 0.6 * ov
    mcp = c + 2.5 * ov + 0.0 * d
    pip = c - 1.0 * ov + 0.9 * d
    cmc = c - 1.0 * ov - 2.5 * d + 1.5 * f
    HAND[side] = {'d': f3(d), 'o': f3(ov), 'f': f3(f), 'wrist': f3(wrist), 'mcp': f3(mcp), 'pip': f3(pip), 'cmc': f3(cmc)}
    heads = {'hand': wrist, 'fing': mcp - 0.8 * f, 'ftip': pip - 0.8 * f, 'index': mcp + 1.8 * f, 'itip': pip + 1.8 * f, 'thumb': cmc}
    tails = {'hand': c + 2 * d, 'fing': pip - 0.8 * f, 'ftip': pip - 0.8 * f + 1.2 * ov - 1.0 * d, 'index': pip + 1.8 * f, 'itip': pip + 1.8 * f + 1.2 * ov - 1.0 * d, 'thumb': cmc + 3 * d}
    for nm in NEW:
        par = PARENT[nm] + '.' + side
        bones.append({'name': nm + '.' + side, 'head': f3(heads[nm]), 'tail': f3(tails[nm]), 'parent': None, '_par': par})
    print(side, {k: round(float((v > 0.5).sum())) for k, v in part.items()}, 'verts mostly each part')

if '--dump' in sys.argv:
    np.savez(sys.argv[sys.argv.index('--dump') + 1], **{side + '_' + k: v for side in DUMP for k, v in DUMP[side].items()})
allnames = [b['name'] for b in bones]
for b in bones:
    if '_par' in b: b['parent'] = allnames.index(b.pop('_par'))
assert len(allnames) <= 255

# ---------- each vertex its three heaviest bones, packed as lumen_bot.py packs them ----------
fo = np.argsort(-Wn, axis=1)[:, :3]
fw = Wn[np.arange(n)[:, None], fo]
fw /= np.maximum(fw.sum(1, keepdims=True), 1e-9)
w8 = np.clip(np.round(fw[:, :2] * 255), 0, 255).astype(np.uint8)
over = w8.astype(int).sum(1) > 255                       # rounding must leave the third its share (>= 0)
w8[over, 1] = 255 - w8[over, 0]
raw[OFF['bone']:OFF['bone'] + n * 3] = fo.astype(np.uint8).tobytes()
raw[OFF['w']:OFF['w'] + n * 2] = w8.tobytes()
meta['bones'] = bones
meta['hand'] = HAND
new_mesh = base64.b64encode(zlib.compress(bytes(raw), 9)).decode()
new_meta = json.dumps(meta, separators=(',', ':'))
i0 = line.index('{meta: ') + 7
_, end = json.JSONDecoder().raw_decode(line, i0)
line2 = line[:i0] + new_meta + line[end:]
line2 = line2.replace("mesh: '" + mesh_b64 + "'", "mesh: '" + new_mesh + "'")
html = html[:m.start()] + line2 + html[m.end():]
with open(PAGE + '.tmp', 'w', encoding='utf-8') as fh: fh.write(html)
os.replace(PAGE + '.tmp', PAGE)
print(f'LUMENBOT: {len(allnames)} bones, line {len(line) // 1024} -> {len(line2) // 1024} KB')
