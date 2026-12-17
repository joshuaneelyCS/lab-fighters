#!/usr/bin/env python3
# The Quantum Graffiti suit (the Bad Pass's premium skin): what every part of it is made of, everything sprayed on it, its armour and the
# spray that lifts off it, made into js/bot-graffiti.js (js/avatar.js wears it).
#   node tools/quantum_graffiti/mesh.mjs <dir>                          the robot
#   <venv>/bin/python tools/quantum_graffiti/suit.py <dir> [--size 2048] [--out js/bot-graffiti.js] [--png dir]      (numpy, scipy, pillow)
# surface.py: painting on the robot itself, every pixel of a sheet knowing where on it it lies. swirl.py: the airbrush on its helmet and shoulders. gear.py: the armour, the goggles and the soles. design.py: the design.
# Robot units: 50 tall, z up, facing -y; its own left is +x.
import sys, os, io, json, base64, zlib, argparse, time
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt, map_coordinates, zoom
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from surface import *
from swirl import *
import gear as GE
A = argparse.ArgumentParser(); A.add_argument('src'); A.add_argument('--size', type=int, default=2048); A.add_argument('--out', default='js/bot-graffiti.js'); A.add_argument('--png'); A = A.parse_args(); T0 = time.time()
say = lambda *a: print(f'{time.time() - T0:6.1f}s', *a, flush=True)
INK, MAG, HOT, CYA, LIM, VIO, ORA, YEL, WHI = [rgb(h) for h in ('#0b0a12', '#ff0a7e', '#ff5cb4', '#0fe4f4', '#b4ff14', '#7a2bff', '#ff6f14', '#ffd21c', '#f4f2ff')]

# ---------- the robot ----------
class Robot:
    def __init__(s, d):
        s.M = M = json.load(open(d + '/mesh.json')); n = M['verts']; r = lambda f, t: np.fromfile(f'{d}/{f}.bin', t)
        s.P = r('pos', np.int16).reshape(-1, 3) / 32767 * M['q']['h'] + M['q']['c']; s.G = unit(r('lean', np.int16).reshape(-1, 3) / 32767.); s.T = unit(r('tan', np.int8).reshape(-1, 3) / 127.); s.uv = r('at', np.uint16).reshape(-1, 2) / 65535.; s.B = r('bone', np.uint8).reshape(-1, 4).astype(float); s.W = r('w', np.uint8).reshape(-1, 4) / 255.; s.idx = r('idx', np.uint16).reshape(-1, 3).astype(int); s.J = M['joints']; s.hand = M['hand']; s.tree = cKDTree(s.P)
    def weight(s, *names): return sum((s.W * (s.B == s.J[j])).sum(1) for j in names)
    def on(s, p):                                        # the spot of its skin nearest p, and the way that faces
        p = np.atleast_2d(p); d, i = s.tree.query(p, k=4); w = 1 / (d + .05) ** 2; w /= w.sum(1, keepdims=True); g = unit((s.G[i] * w[..., None]).sum(1)); return p - g * (((p[:, None] - s.P[i]) * s.G[i]).sum(-1) * w).sum(1)[:, None], g
R = Robot(A.src); HC, HR = np.array(R.M['head']['c']), R.M['head']['r']; both = lambda *k: [j + q for j in k for q in 'LR']
def H(lon, lat, r=None): a, b = np.radians(lon), np.radians(lat); return HC + (r or HR) * np.stack([np.sin(a) * np.cos(b), -np.cos(a) * np.cos(b), np.sin(b)], -1)      # a spot on the helmet: round it (0 in front, + to its own left), up it

# ---------- paint, on the robot ----------
def along(pts, step=.12):                                # a smooth line through pts
    p = np.atleast_2d(np.array(pts, float)); t = np.arange(len(p)); from scipy.interpolate import PchipInterpolator; f = PchipInterpolator(t, p); q = f(np.linspace(0, len(p) - 1, 400)); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(q[:, :3], axis=0), axis=1))]; m = max(2, int(l[-1] / step)); return np.stack([np.interp(np.linspace(0, l[-1], m), l, q[:, k]) for k in range(q.shape[1])], 1)
def by(P, L, reach): return np.where(((P > L[:, :3].min(0) - reach) & (P < L[:, :3].max(0) + reach)).all(1))[0]                  # the pixels anywhere near L
def near(S, L, reach):                                   # how far each pixel is from a line L (x, y, z, width...), which point of it is nearest
    d, i = cKDTree(L[:, :3]).query(S.P, distance_upper_bound=reach); i = np.minimum(i, len(L) - 1); return np.minimum(d, reach).astype(f32), i
class Can:                                               # spraying on a sheet, kept to part of it (only)
    def __init__(s, S, only=None): s.S = S; s.only = np.ones(len(S.P), f32) if only is None else only.astype(f32)
    def mist(s, C, r, col, k=.6, i=0, grit=.5): w = np.where((np.linalg.norm(s.S.P - C, axis=1) < r * 2) & (s.only > 0))[0]; S = Sub(s.S, w); only = s.only[w]; d = np.linalg.norm(S.P - C, axis=1); f = np.exp(-(d / r) ** 2 * 1.4) * only; f = f * (.8 + .35 * noise(S.P, 1.1 / r * 2, i)); S.lay(np.clip(f * k, 0, 1), col, thin=True); S.lay(dots(S.P, .30, np.clip(np.exp(-(d / r / 1.15) ** 2) * grit, 0, 1) * only, (.10, .42), 20 + i), col, .012); S.back()
    def line(s, pts, col, h=.05, rough=.82, soft=.12, wob=.12, over=.35, i=0, f=1.):      # a pass of the can. pts: (x, y, z, half width)
        L = along(pts); reach = L[:, 3].max() * 2.4 + .6; k = by(s.S.P, L, reach); S = Sub(s.S, k); only = s.only[k]; d, j = near(S, L, reach); w = L[j, 3]; e = w * (1 + wob * fbm(S.P, 1.2, 3, i)) - d; a = ss(e, -soft * .5, soft * .5) * only * f; S.h *= 1 - (.8 if rough < .4 else .25) * a; S.lay(a, col, h, rough)
        if over: S.lay(dots(S.P, .26, np.clip(np.exp(-np.maximum(-e, 0) / (w * .42)) * over, 0, 1) * only * (a < .5), (.10, .40), 40 + i), col, .012)
        S.back(); A_, E, T = np.zeros(len(s.S.P), f32), np.full(len(s.S.P), -9, f32), np.zeros(len(s.S.P), f32); A_[k], E[k], T[k] = a, e, j / len(L); return A_, E, T
    def put(s, art, p, size, turn=0., n=None, face=-.15): p, g = R.on(p); s.S.decal(art, p[0], g[0] if n is None else unit(np.array(n, float)), np.array([0, 0, 1.]) if abs(g[0][2]) < .9 else np.array([0, 1., 0]), size, s.only, turn, face)      # a picture, flat to whatever is there
    def drip(s, p, length, w, col, i=0, side=None):       # wet paint running down from p, gathered at its end
        g0 = np.random.default_rng(i); p = np.array(p, float); L = [p]; v = 0.
        while len(L) * .18 < length: p, g = R.on(p); p = p[0]; g = g[0]; dn = np.array([0, 0, -1.]) + (0 if side is None else np.array(side)); dn -= g * (dn @ g); v = v * .9 + g0.normal() * .03; q = np.cross(g, dn); p = p + unit(dn + q * v) * .18; L.append(p)
        L = np.array(L); L = np.stack([np.interp(np.linspace(0, 1, len(L) * 5), np.linspace(0, 1, len(L)), gaussian_filter(L[:, q], 1.2, mode='nearest')) for q in range(3)], 1); t = np.linspace(0, 1, len(L)); W = w * (.62 + .85 * np.exp(-t * 7) + .55 * np.exp(-((1 - t) * length / (w * 2.6)) ** 2)); k = by(s.S.P, L, w * 3); S = Sub(s.S, k); d, j = near(S, np.c_[L, W], w * 3); wj = W[j]; on = s.only[k] * (d < wj * 1.2); a = ss(d, wj, wj * .72) * on; S.h *= 1 - .85 * a; S.lay(a, col, .20 * np.sqrt(np.clip(1 - (d / wj) ** 2, 0, 1)) * a * (w / .35) ** .5, .2); S.back()
    def sweep(s, pts, cols, i=0, ends=(.18, .22), turn=.10, threads=7, k=1., back=.25, at=None, span=.5, drift=0.):      # the same airbrush as the helmet's, in one slow pass: colours running into each other across it, dying out in mist and specks all round. It lies on whatever is there (no edge where one part meets the next). pts as line's; back: what reaches a part facing away from it. at: where on the colours' wheel it starts, span: how much of it lies across, drift: how far round it has gone by the end
        L = along(pts)
        for _ in range(2): L[:, :3] = R.on(L[:, :3])[0]
        L[:, :3] = gaussian_filter(L[:, :3], (4, 0), mode='nearest'); T = unit(np.gradient(L[:, :3], axis=0)); up = R.on(L[:, :3])[1]; B = unit(np.cross(T, up)); up = np.cross(B, T); arc = np.r_[0, np.cumsum(np.linalg.norm(np.diff(L[:, :3], axis=0), axis=1))]; reach = L[:, 3].max() * 1.7; w = by(s.S.P, L, reach); S = Sub(s.S, w); P = S.P; d, j = near(S, L, reach); t = arc[j] / arc[-1]; wd = L[j, 3]; v = ((P - L[j, :3]) * B[j]).sum(1) / wd; n = len(cols)
        a = (1 - ss(d / wd, .42, 1.45)) * ss(t, 0, ends[0]) * ss(1 - t, 0, ends[1]) * mix(back, 1, ss((S.G * up[j]).sum(1), -.35, .15)); u = .5 / n + (np.clip(v * .42 + .5 + turn * np.sin(arc[j] * .55 + i) + .05 * noise(P, .30, i), 0, 1)) * (1 - 1 / n); wide = 2.4 * wd
        if at is not None: u = at + drift * t + span * (v * .42 + turn * np.sin(arc[j] * .55 + i) + .05 * noise(P, .30, i)); wide = wide / span
        c, h = airbrush(P, u, wide, cols, INK, i, threads, 1.2); a = fray(P, a, i, .17) * s.only[w] * k; S.h *= 1 - .45 * a; S.lay(a, c, h * 1.4, .5); S.back()

exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'design.py')).read())
