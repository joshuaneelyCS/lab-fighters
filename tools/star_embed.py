# Stars, the premium currency (pro.bucks in the save): puts the owner's red star into the game as the i-bucks icon, and cuts it out
# for the Blender pictures (tools/bad_pass/screen.py star(), used by the Shop's piles and the Bad Pass's key art).
#   <venv>/bin/python tools/star_embed.py [source_assets/stars]      (needs numpy, scipy and pillow)
# In:  <dir>/star.webp, the star with nothing round it.
# Out: <dir>/star-cut.png; <dir>/star.npz, the same star blown up like a balloon (front and back, the picture on both); and
#      <symbol id="i-bucks"> in index.html.
import base64, io, os, re, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
DIR = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'source_assets/stars')
a = np.asarray(Image.open(os.path.join(DIR, 'star.webp')).convert('RGBA'), np.float32)
# the picture's own edge, without the faint glow round the star: the game and the renders light it themselves
hard = a[..., 3] > 200; lab, n = nd.label(hard); m = nd.binary_fill_holes(lab == 1 + np.argmax(nd.sum(hard, lab, range(1, n + 1))))
inner = nd.binary_erosion(m, iterations=2); near = nd.distance_transform_edt(~inner, return_distances=False, return_indices=True); col = a[..., :3][near[0], near[1]]      # its own colour carried outward under the soft edge
al = np.where(nd.binary_dilation(m, iterations=2), np.clip((a[..., 3] / 255 - 0.35) / 0.6, 0, 1), 0); al[inner] = 1
ys, xs = np.where(al > 0.02); p = 4; y0, y1, x0, x1 = ys.min() - p, ys.max() + p + 1, xs.min() - p, xs.max() + p + 1
cut = Image.fromarray(np.dstack([col, al * 255])[y0:y1, x0:x1].round().astype(np.uint8), 'RGBA')
cut.save(os.path.join(DIR, 'star-cut.png')); print('star-cut.png', cut.size)
# the solid star: its outline from the middle, all the way round; how far it swells is how a skin held at that outline would
A = np.asarray(cut, np.float32)[..., 3] / 255; H, W = A.shape; k = 200 / W; g = np.asarray(Image.fromarray(A).resize((200, round(H * k)), Image.BILINEAR)) > 0.5; g = np.pad(g, 2); u = np.zeros(g.shape)
for _ in range(9000): u = np.where(g, (np.roll(u, 1, 0) + np.roll(u, -1, 0) + np.roll(u, 1, 1) + np.roll(u, -1, 1) + 1) / 4, 0)
sw = np.sqrt(u / u.max()); cy, cx = H * 0.54, W * 0.5; N, R = 300, 40; th = np.linspace(0, 2 * np.pi, N, endpoint=False); rr = np.arange(0, W)
ray = nd.map_coordinates(A, [cy - np.outer(rr, np.sin(th)), cx + np.outer(rr, np.cos(th))], order=1); r = np.array([np.max(np.nonzero(ray[:, i] > 0.5)) for i in range(N)], np.float32); r = nd.gaussian_filter1d(r, 1.2, mode='wrap') - 1.5
t = np.sin(np.linspace(0, np.pi / 2, R + 1))[1:]; X, Y = cx + np.outer(t * 1.0, r * np.cos(th)), cy - np.outer(t, r * np.sin(th)); up = nd.map_coordinates(sw, [Y * k + 2, X * k + 2], order=1); up[-1] = 0; top = nd.map_coordinates(sw, [[cy * k + 2], [cx * k + 2]], order=1)[0]
X, Y, up = np.append(cx, X.ravel()), np.append(cy, Y.ravel()), np.append(top, up.ravel()); n = len(X)
v = np.concatenate([np.stack([(X - W / 2) / W, -0.17 * s_ * up, (H / 2 - Y) / W], 1) for s_ in (1, -1)]); uv = np.tile(np.stack([X / W, 1 - Y / H], 1), (2, 1)); F = []      # one unit across, its face toward -y
for b_ in (0, n):
    I = lambda j, i: b_ + 1 + j * N + i % N
    q = [(b_, b_, I(0, i), I(0, i + 1)) for i in range(N)] + [(I(j, i), I(j + 1, i), I(j + 1, i + 1), I(j, i + 1)) for j in range(R - 1) for i in range(N)]; F += [f_[::-1] for f_ in q] if b_ else q
np.savez(os.path.join(DIR, 'star.npz'), v=v.astype(np.float32), uv=uv.astype(np.float32), f=np.array(F, np.int32)); print('star.npz', len(v), 'corners')
w = 264; h = round(w * cut.height / cut.width); pre = np.asarray(cut, np.float32) / 255; pre = np.dstack([pre[..., :3] * pre[..., 3:], pre[..., 3]])
s = np.dstack([np.asarray(Image.fromarray(pre[..., i]).resize((w, h), Image.LANCZOS)) for i in range(4)]).clip(0, 1)      # shrunk with its edge weighed in, or the edge goes dark
s = np.dstack([np.where(s[..., 3:] > 0.004, s[..., :3] / np.maximum(s[..., 3:], 0.004), 0), s[..., 3]]).clip(0, 1)
b = io.BytesIO(); Image.fromarray((s * 255).round().astype(np.uint8), 'RGBA').save(b, 'WEBP', quality=88, method=6, alpha_quality=92)
sym = f'<symbol id="i-bucks" viewBox="0 0 {w} {h}"><image href="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}" width="{w}" height="{h}"/></symbol>'
f = os.path.join(ROOT, 'index.html'); html = open(f, encoding='utf8', newline='').read()
new, k = re.subn(r'<symbol id="i-bucks"[\s\S]*?</symbol>', lambda _: sym, html); assert k == 1, 'index.html should have one i-bucks symbol'
open(f, 'w', encoding='utf8', newline='').write(new); print(f'i-bucks: {w}x{h}, {len(sym) // 1024} KB as text')
