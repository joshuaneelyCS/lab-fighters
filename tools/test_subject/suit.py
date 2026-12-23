#!/usr/bin/env python3
# The Test Subject suit (the testers' own: LF_CONFIG.skins 'subject'): where its glowing seams run, how each part of it is made, the
# cracks in its visor and its patch, made into js/bot-subject.js (js/avatar.js wears it: SUBJECT there).
#   node tools/quantum_graffiti/mesh.mjs <dir>                                                      the robot
#   <venv>/bin/python tools/test_subject/suit.py <dir> [--out js/bot-subject.js] [--png dir]        (numpy, scipy, pillow, fonttools, brotli; a minute)
# Two pictures come out of it, 1024 square:
#   sub  laid out as the robot's own sheets. Red: how near a seam is (1 on it, 0 at REACH away), so its line is as sharp as
#        whoever draws it needs; green: how rough it is there; blue: how scuffed and scorched
#   det  its top half is the visor, looked at straight on (VISOR): red, green: which way each shard leans (a half: not at all);
#        blue: a crack (up to a half), a piece gone (above it). Its bottom half is the patch on its chest (PATCH), its colours as they are
# Robot units: 50 tall, z up, facing -y; its own left is +x. VISOR, PATCH and REACH are in js/avatar.js (SUBJECT) too.
import sys, os, io, re, json, base64, argparse
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.ndimage import gaussian_filter, distance_transform_edt, label
from scipy.spatial import cKDTree
from scipy.interpolate import PchipInterpolator
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); sys.path.insert(0, os.path.join(ROOT, 'tools', 'quantum_graffiti'))
from surface import Sheet, ss, mix, unit, noise, fbm, rgb
A = argparse.ArgumentParser(); A.add_argument('src'); A.add_argument('--out', default=os.path.join(ROOT, 'js', 'bot-subject.js')); A.add_argument('--png'); A = A.parse_args()
REACH = 1.2
VISOR = 8.6                            # half the width of the square of visor on the picture
N = 1024

# ---------- the robot ----------
M = json.load(open(A.src + '/mesh.json')); r = lambda f, t, k: np.fromfile(f'{A.src}/{f}.bin', t).reshape(-1, k)
P = r('pos', np.int16, 3) / 32767 * M['q']['h'] + M['q']['c']; G = unit(r('lean', np.int16, 3) / 32767.); T = unit(r('tan', np.int8, 3) / 127.)
uv = r('at', np.uint16, 2) / 65535.; B = r('bone', np.uint8, 4).astype(int); W = r('w', np.uint8, 4) / 255.; idx = r('idx', np.uint16, 3).astype(int)
J = M['joints']; bones = np.zeros((len(P), len(J)), np.float32)
for k in range(4): np.add.at(bones, (np.arange(len(P)), B[:, k]), W[:, k])
S = Sheet(N, uv, P, G, T, idx, bones, pad=6)
own = lambda f: np.asarray(Image.open(f'{A.src}/{f}.webp').convert('RGB').resize((N, N), Image.LANCZOS), np.float32)[S.y, S.x] / 255
nrm, orm = own('nrm'), own('orm'); metal = 1 - ss(nrm[:, 2], .12, .38); glass = ss(orm[:, 2], .35, .65)
on = lambda *j: S.more[:, [J[k] for k in j]].sum(1)
both = lambda *k: [j + q for j in k for q in 'LR']
HC, HR = np.array(M['head']['c']), M['head']['r']; head = on('head') > .5
tree = {}
def skin(p, part):                     # the spot of its skin nearest p, on those joints only
    if part not in tree: m = bones[:, [J[k] for k in part]].sum(1) > .4; tree[part] = (cKDTree(P[m]), P[m], G[m])
    t, Q, Gq = tree[part]; d, i = t.query(p, k=5); w = 1 / (d + .05) ** 2; w /= w.sum(1, keepdims=True); g = unit((Gq[i] * w[..., None]).sum(1))
    return p - g * (((p[:, None] - Q[i]) * Gq[i]).sum(-1) * w).sum(1)[:, None]

# ---------- its seams ----------
near = np.full(len(S.P), 9., np.float32)
def join(d, where=None): near[:] = np.minimum(near, np.where(True if where is None else where, d, 9.))
def line(pts, part, where=None):       # through pts, lying on those joints' skin
    p = np.array(pts, float); q = PchipInterpolator(np.arange(len(p)), p)(np.linspace(0, len(p) - 1, 500))
    for _ in range(3): q = skin(q, tuple(part)); q = gaussian_filter(q, (6, 0), mode='nearest')
    q = skin(q, tuple(part)); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]; t = np.linspace(0, l[-1], int(l[-1] / .03)); q = np.stack([np.interp(t, l, q[:, k]) for k in range(3)], 1)
    join(cKDTree(q).query(S.P)[0], where if where is not None else on(*part) > .02)
def ring(c, n, where): n = unit(np.array(n, float)); s = (S.P - c) @ n; join(np.abs(s) / np.sqrt(np.maximum(1 - (S.G @ n) ** 2, .12)), where)      # where a plane cuts it
way = unit(S.P - HC)
def arc(pts, where): join(cKDTree(unit(np.array(pts))).query(way)[0] * HR, where)      # on the helmet, a ball: pts are ways out from its middle
u = np.linspace(0, 1, 2500); hood = head & (metal < .5) & (glass < .5)
for s in (-1, 1):                      # over its crown, from the visor to its nape, drawing together behind
    th = np.radians(20 + 160 * u); x = s * mix(.44, .27, ss(u, .1, 1)); c = np.sqrt(1 - x * x); arc(np.stack([x, -np.cos(th) * c, np.sin(th) * c], 1), hood)
lon = np.radians(48 + 264 * u); lat = np.radians(-6 - 6 * np.cos(lon)); arc(np.stack([np.sin(lon) * np.cos(lat), -np.cos(lon) * np.cos(lat), np.sin(lat)], 1), hood)      # and round behind it, from one end of the visor to the other
th = np.radians(-82 * u); arc(np.stack([0 * th, -np.cos(th), np.sin(th)], 1), hood)                                                                                    # down its chin
body = ('chest', 'spine', 'pelvis', 'neck', 'clavL', 'clavR'); torso = on('chest', 'spine', 'pelvis', 'neck', *both('clav', 'hip')) > .45
line([(1.1, -1.6, 28.4), (1.1, -4.0, 25), (1.1, -4.9, 21), (1.1, -4.0, 17.5), (1.1, -2.2, 15.6)], body, torso & (S.G[:, 1] < .2))      # its zip
line([(1.1, 4.6, 28.2), (1.1, 5, 25), (1.1, 4.4, 21), (1.1, 3.6, 17.5), (1.1, 2.4, 15.8)], body, torso & (S.G[:, 1] > -.2))            # its spine
for q, s in (('L', 1), ('R', -1)):
    a = {k: np.array(v) for k, v in M['at'][q].items()}; arm = on(*[k + q for k in ('clav', 'shoulder', 'upper', 'fore')])
    line([a['shoulder'] + (-2.2 * s, 0, 2.6), a['shoulder'] + (.4 * s, 0, 2.6), a['elbow'] + (2.0 * s, 0, 1.6), a['wrist'] + (2.2 * s, 0, 1.2)], [k + q for k in ('clav', 'shoulder', 'upper', 'fore')], arm > .3)      # down its arm
    ring(a['shoulder'] + (-.2 * s, 0, 0), (s, 0, -.25), (on('shoulder' + q, 'upper' + q, 'clav' + q, 'chest') > .5) & (S.P[:, 0] * s > (3 if s > 0 else 1)) & (S.P[:, 2] > 22.4))                                    # its sleeve
    ring(a['wrist'] + (-.75 * s, 0, 1.05), a['wrist'] - a['elbow'], on('fore' + q, 'cuff' + q, 'hand' + q) > .5)                                                                                                  # its cuff
    side = ('chest', 'spine', 'pelvis', 'hip' + q, 'thigh' + q, 'shin' + q); line([(1.1 + 5.2 * s, .5, 22.3), (1.1 + 5.6 * s, 0, 20), a['hip'] + (2.6 * s, 0, .6), a['knee'] + (3.4 * s, .6, 1.6), a['knee'] + (3.6 * s, .8, -1), a['ankle'] + (3.4 * s, .3, 1.0)], side, on(*side) > .5)      # down its side, from under its arm to its boot
    ring(a['ankle'] + (0, 0, 1.0), a['ankle'] - a['knee'] + np.array([0, 0, -6]), on('shin' + q, 'foot' + q) > .5)                                                                                                  # the top of its boot
    ring((0, 0, 1.75), (0, 0, 1), (on('foot' + q, 'toe' + q) > .5) & (S.G[:, 2] > -.3))                                                                                                                              # and above its sole
near[(metal > .5) | (glass > .5)] = 9
seam = 1 - np.clip(near / REACH, 0, 1)

# ---------- what it is made of, and what it has been through ----------
glove, boot = on(*both('hand', 'fing', 'ftip', 'index', 'itip', 'thumb')), on(*both('foot', 'toe'))
rough = np.where(head, .34, .56); rough = mix(rough, .44, ss(np.maximum(glove, boot), .3, .7)) + .05 * fbm(S.P, .8, 3)
scorch = ss(fbm(S.P, .16, 3, 1), .05, .75)                                                          # burnt, in patches
g = np.random.default_rng(23); scr = np.zeros(len(S.P), np.float32)
def scrape(c, n, spread, long, part):  # n fine scratches round c, most of them the one way
    a0 = g.normal(size=3)
    for _ in range(n):
        p = np.array(c) + g.normal(size=3) * spread; a = unit(a0 + g.normal(size=3) * .28); q = p + np.linspace(-.5, .5, 60)[:, None] * a * long * g.uniform(.4, 1.3); q = skin(q, part); d, i = cKDTree(q).query(S.P, distance_upper_bound=.3); i = np.minimum(i, 59)
        scr[:] = np.maximum(scr, ss(d, .075, .02) * np.sin(np.pi * (i + .5) / 60) ** .5 * g.uniform(.35, 1))
scrape(HC + HR * unit(np.array([.75, -.45, .62])), 15, 1.5, 3.4, ('head',)); scrape(HC + HR * unit(np.array([-.7, .5, .45])), 9, 1.3, 3.0, ('head',)); scrape(HC + HR * unit(np.array([.35, .8, .5])), 7, 1.1, 2.6, ('head',))
for q, s in (('L', 1), ('R', -1)): scrape(np.array(M['at'][q]['toe']) + (0, 1.5, 3), 9, .9, 2.0, ('foot' + q, 'toe' + q)); scrape(np.array(M['at'][q]['knee']) + (0, -3, 0), 7, .8, 1.6, ('thigh' + q, 'shin' + q))
wear = np.clip(.5 + .5 * scr * (metal < .5) - .45 * scorch, 0, 1)                                      # (a half: neither)
sheet = np.stack([S.image(seam), np.round(S.image(np.clip(rough, 0, 1)) * 96) / 96, np.round(S.image(wear) * 96) / 96], -1)

# ---------- its visor: hit once, up on its own left ----------
n = 1024; g = np.random.default_rng(11); xy = (np.arange(n) + .5) / n * 2 - 1; X, Y = np.meshgrid(xy * VISOR, -xy * VISOR); hit = np.array([3.3, 1.0]); crack = np.zeros((n, n), np.float32); cut = np.zeros((n, n), bool)
def split(pts, w0, w1):                # a crack along pts, thinning from w0 to w1
    pts = np.array(pts); k = max(2, int(np.linalg.norm(np.diff(pts, axis=0), axis=1).sum() / .01)); t = np.linspace(0, len(pts) - 1, k); q = np.stack([np.interp(t, np.arange(len(pts)), pts[:, j]) for j in (0, 1)], 1)
    lo, hi = q.min(0) - .5, q.max(0) + .5; w = (X > lo[0]) & (X < hi[0]) & (Y > lo[1]) & (Y < hi[1]); d, i = cKDTree(q).query(np.stack([X[w], Y[w]], 1)); wd = mix(w0, w1, i / k); crack[w] = np.maximum(crack[w], ss(d, wd * .55 + .022, wd * .55 - .010)); cut[w] |= d < .03
def wander(p, a, length, w0, w1, bend=.16, step=.55, fork=.0):
    pts = [np.array(p, float)]; far = 0
    while far < length:
        a += g.normal() * bend; s = step * g.uniform(.6, 1.4); pts.append(pts[-1] + s * np.array([np.cos(a), np.sin(a)])); far += s
        if g.random() < fork: wander(pts[-1], a + g.choice([-1, 1]) * g.uniform(.45, .85), (length - far) * g.uniform(.35, .7), w0 * .6, .004, bend, step, 0)
    split(pts, w0, w1); return pts
ways = np.sort(np.radians(np.array([8, 52, 97, 140, 172, 196, 228, 262, 305]) + g.uniform(-6, 6, 9))); spokes = []
for a, l in zip(ways, (6, 5, 5, 8, 13, 9.5, 7, 5, 5.5)): spokes.append(wander(hit + .28 * np.array([np.cos(a), np.sin(a)]), a, l, .055, .010, fork=.22))
for k, R in enumerate((.62, 1.25, 2.15)):      # rings from spoke to spoke, some of them never finished
    for i in range(len(ways)):
        if g.random() < (.05, .22, .50)[k]: continue
        a, b = ways[i], ways[(i + 1) % len(ways)] + (2 * np.pi if i == len(ways) - 1 else 0); f = R * g.uniform(.85, 1.18, 2); m = (a + b) / 2; rm = R * g.uniform(.80, .95)
        split([hit + f[0] * np.array([np.cos(a), np.sin(a)]), hit + rm * np.array([np.cos(m), np.sin(m)]), hit + f[1] * np.array([np.cos(b), np.sin(b)])], .035, .022)
v = np.array([(.50, .10), (.22, .42), (-.18, .36), (-.52, .08), (-.30, -.34), (.10, -.46), (.44, -.24)]) * .92 + hit; im = Image.new('L', (n, n)); ImageDraw.Draw(im).polygon([((x / VISOR + 1) * n / 2, (1 - y / VISOR) * n / 2) for x, y in v], fill=255)      # the piece that is gone
gone = gaussian_filter(np.asarray(im, np.float32) / 255, 1.2); split(np.r_[v, v[:1]], .05, .05)
lab, m = label(~cut); lean = np.random.default_rng(4).normal(0, 1, (m + 1, 2)) * .34; size = np.bincount(lab.ravel()); lean[size > .10 * n * n] = 0; far, near_ = distance_transform_edt(lab == 0, return_indices=True); lab = lab[near_[0], near_[1]]
tilt = np.clip(lean[lab], -1, 1); tilt = np.stack([gaussian_filter(tilt[..., k], .8) for k in (0, 1)], -1); blue = np.clip(crack * .5 * (1 - gone) + gone, 0, 1)
visor = np.concatenate([tilt * .5 + .5, blue[..., None]], -1)

# ---------- its patch: sewn, 512 px for its whole width ----------
def font(w):
    t = open(os.path.join(ROOT, 'css', 'type.css')).read(); b = re.search(r"font-family:'Exo';font-weight:%d;font-display:block;src:url\(data:font/woff2;base64,([^)]+)\)" % w, t).group(1)
    from fontTools.ttLib import TTFont; f = TTFont(io.BytesIO(base64.b64decode(b))); f.flavor = None; o = io.BytesIO(); f.save(o); return o
F9 = font(900); K = 2; w, h = 1024 * K, 1024 * K; GREEN, BONE, DARK = '#58f52a', '#e9efe2', '#10140f'
im = Image.new('RGB', (w, h), DARK); d = ImageDraw.Draw(im); box = lambda q, r, c: d.rounded_rectangle([q * K, (192 + q) * K, w - q * K, h - (192 + q) * K], r * K, fill=c)
box(0, 96, GREEN); box(50, 58, DARK)
def fit(text, y, wide, tall, col):     # a line of lettering, as wide and as tall as it is told
    f = ImageFont.truetype(io.BytesIO(F9.getvalue()), 400 * K); a = f.getbbox(text); t = Image.new('L', (a[2] - a[0], a[3] - a[1])); ImageDraw.Draw(t).text((-a[0], -a[1]), text, 255, f); t = t.resize((wide * K, tall * K), Image.LANCZOS); im.paste(Image.new('RGB', t.size, col), ((w - t.size[0]) // 2, y * K), t)
fit('TEST', 288, 640, 190, BONE); fit('SUBJECT', 536, 820, 190, GREEN)
p = np.asarray(im.resize((n, n), Image.LANCZOS), np.float32) / 255; yy, xx = np.mgrid[0:n, 0:n]
lum = p.max(-1); th = .5 + .5 * np.sin((xx * .92 + yy * .38) * 2 * np.pi / 13); twill = .5 + .5 * np.sin((xx - yy) * 2 * np.pi / 11)      # its threads: slanted where it is sewn, a twill where it isn't
p = p * mix(.78 + .34 * twill, .74 + .36 * th, ss(lum, .3, .6))[..., None]
patch = np.clip(p, 0, 1)
det = np.zeros((n, n, 3), np.uint8); det[:512] = (visor[256:768] * 255 + .5).astype(np.uint8); det[512:] = np.array([16, 20, 15]); det[512:, 102:922] = np.asarray(Image.fromarray((patch[187:837] * 255 + .5).astype(np.uint8)).resize((820, 520), Image.LANCZOS))[4:516]      # (both true to size: the visor's square less its empty top and bottom)

out = {}; pics = {'sub': (sheet * 255 + .5).astype(np.uint8), 'det': det}
for k, v in pics.items():
    im = Image.fromarray(v); f = io.BytesIO(); im.save(f, 'WEBP', **({'lossless': True, 'quality': 100} if k == 'sub' else {'quality': 93}), method=4); out[k] = 'data:image/webp;base64,' + base64.b64encode(f.getvalue()).decode(); print(k, im.size, len(f.getvalue()) // 1024, 'KB')
    if A.png: im.save(f'{A.png}/subject-{k}.png')
open(A.out, 'w').write('// The Test Subject suit (made by tools/test_subject/suit.py; not edited by hand): its seams, the cracks in its visor, its patch.\nwindow.LFSubject = ' + json.dumps({'pics': out}) + ';\n')
