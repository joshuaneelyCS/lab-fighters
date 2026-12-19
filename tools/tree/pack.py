# Packs what tools/tree/stages.py made of the owner's Meshy trees for the game: one small block of numbers, and two pictures.
#
#   ~/nova-brain/.venv-voicelab/bin/python tools/tree/pack.py <stages dir> [~/lab-fighters/source_assets/arena]     (needs Pillow and numpy)
#
# Writes tree.json there: {ages: [{n, m, high, deep}], bin, colour, relief}; tools/arena3d/embed.mjs puts it in js/arena-models.js and tools/arena3d/tree.mjs
# reads it. bin, for each age, n points and m triangles of its front: where (int16 x3, 1/32767 of its width), the middle of its branch (int16 x3), where on
# the pictures (uint16 x2), which way it faces (int8 x3), leaf (uint8), then the triangles (uint16 x3).
# The paint: Meshy's is a little grey and flat; here its own shade goes into it and it is taken toward the owner's painting (source_assets/cards/tree_card.webp):
# warm brown bark with dark furrows, yellow-green moss and leaves.
import sys, os, io, json, base64
import numpy as np
from PIL import Image, ImageFilter
D = sys.argv[1]; OUT = sys.argv[2] if len(sys.argv) > 2 else os.path.expanduser('~/lab-fighters/source_assets/arena')
ages, blob = [], b''
for a in range(1, 7):
    z = np.load(os.path.join(D, f'age{a}.npz')); P, N, F, uv, mid, leaf = (z[k] for k in ('P', 'N', 'F', 'uv', 'mid', 'leaf')); leaf = np.clip((leaf - .08) / .26, 0, 1)   # (it was measured shyly: the middle ages' crowns are leaf too)
    # its thin flanges right in the plane of the cut go (the mirrored back has the same ones), and a point that faces nowhere looks out from the middle of its branch
    F = F[~(P[F][:, :, 2] < 1e-5).all(1)]; fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]]); vn = np.zeros_like(P)
    for j in range(3): np.add.at(vn, F[:, j], fn)
    rim = P[:, 2] < 1e-5; vn[rim, 2] = 0; unit = lambda v: v / np.maximum(np.linalg.norm(v, axis=1, keepdims=True), 1e-12); lost = np.linalg.norm(N, axis=1) < .5; was = int(lost.sum())
    for v in (vn, P - mid, np.tile([0., 0, 1], (len(P), 1))): k = lost & (np.linalg.norm(v, axis=1) > 1e-9); N[k] = unit(v[k]); lost &= ~k
    # the points in the order the triangles come to them (a phone draws that faster)
    o = np.unique(F.ravel(), return_index=True); order = o[0][np.argsort(o[1])]; new = np.full(len(P), -1); new[order] = np.arange(len(order)); F = new[F]; P, N, uv, mid, leaf = P[order], N[order], uv[order], mid[order], leaf[order]
    i16 = lambda x: np.clip(np.round(x * 32767), -32767, 32767).astype('<i2').tobytes()
    b = i16(P) + i16(mid) + np.clip(np.round(uv * 65535), 0, 65535).astype('<u2').tobytes() + np.clip(np.round(N * 127), -127, 127).astype('i1').tobytes() + np.clip(np.round(leaf * 255), 0, 255).astype('u1').tobytes()
    b += b'\0' * (len(b) % 2) + F.astype('<u2').tobytes(); b += b'\0' * (-len(b) % 4); blob += b
    print('age', a, 'points that faced nowhere', was, 'left', len(P), 'triangles', len(F)); ages.append({'n': len(P), 'm': len(F), 'high': round(float(P[:, 1].max()), 4), 'deep': round(float(P[:, 2].max()), 4)})
load = lambda k: np.asarray(Image.open(os.path.join(D, k + '.png')).convert('RGBA')).astype(np.float32) / 255
def fill(im, n=24):                                     # what is round the skins takes their colour, so nothing dark creeps in at their edges from far away
    c, a = im[..., :3].copy(), (im[..., 3:] > .5).astype(np.float32); c *= a
    for _ in range(n):
        s = sum(np.roll(c, d, (0, 1)) for d in ((0, 1), (0, -1), (1, 0), (-1, 0))); w = sum(np.roll(a, d, (0, 1)) for d in ((0, 1), (0, -1), (1, 0), (-1, 0))); c = np.where(a > 0, c, s / np.maximum(w, 1)); a = np.maximum(a, (w > 0) * 1.0)
    return c
col, rel, ao = load('colour'), load('relief'), load('shade')
on = col[..., 3:]; ao[..., 3] = on[..., 0]
A = fill(ao)[..., :1]; A = np.asarray(Image.fromarray((A[..., 0] * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.2))).astype(np.float32)[..., None] / 255
c = fill(col); lum = (c * [.3, .59, .11]).sum(-1, keepdims=True)
green = np.clip((c[..., 1:2] - c[..., :1] * 1.0) / .10, 0, 1)                           # moss and leaves
bark = np.clip((lum - .13) / .38, 0, 1) ** 1.35                                         # its furrows dark, its ridges light
wood = np.array([.085, .050, .026]) * (1 - bark) + np.array([.60, .445, .300]) * bark
leafy = np.clip((lum - .12) / .42, 0, 1) ** 1.1; leaf = np.array([.13, .20, .03]) * (1 - leafy) + np.array([.80, .90, .25]) * leafy
out = (c * .25 + wood * .75) * (1 - green) + (c * .25 + leaf * .75) * green
out = np.clip(out * (.30 + .70 * np.clip(A * 1.15, 0, 1) ** 1.1), 0, 1)
def webp(x, q):
    b = io.BytesIO(); Image.fromarray((np.clip(x, 0, 1) * 255 + .5).astype('uint8')).save(b, 'WEBP', quality=q, method=6); return 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
r = fill(rel); r[..., 2] = np.maximum(r[..., 2], .5)
half = np.asarray(Image.fromarray((r * 255).astype('uint8')).resize((768, 768), Image.LANCZOS)) / 255
j = {'ages': ages, 'bin': base64.b64encode(blob).decode(), 'colour': webp(out, 80), 'relief': webp(half, 72)}
Image.fromarray((out * 255).astype('uint8')).save(os.path.join(D, 'painted.png'))
json.dump(j, open(os.path.join(OUT, 'tree.json'), 'w')); print({k: len(v) for k, v in j.items() if k != 'ages'}, ages)
