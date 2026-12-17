# The concrete of the victory films' room (js/cine-room.js): the owner's poured concrete floor (arena-assets/floors/concrete-pad.webp,
# looked at from straight above) made into a square that repeats without a seam, in grey: the room's own light colours it.
#   /Applications/Blender.app/Contents/Resources/4.3/python/bin/python3.11 tools/cine/concrete.py     (numpy; ffmpeg reads and writes)
import os, re, base64, subprocess, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..', '..')
SRC = os.path.join(ROOT, 'arena-assets/floors/concrete-pad.webp'); JS = os.path.join(ROOT, 'js/cine-room.js')
N, OV, Wd, Ht = 768, 150, 940, 1880     # the square, how much of it is blended over its far edge, the picture as used
raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', SRC, '-vf', f'scale={Wd}:{Ht}:flags=lanczos,format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
# (it is a JPEG: the ffmpeg here writes no webp)
a = np.frombuffer(raw, np.uint8).reshape(Ht, Wd).astype(np.float32) / 255
def blur(x, s):                        # a wide, soft blur (three box blurs, edges mirrored)
    r = int(s)
    for _ in range(3):
        for ax in (0, 1):
            p = np.pad(x, [(r, r) if i == ax else (0, 0) for i in (0, 1)], mode='reflect'); c = np.cumsum(p, axis=ax, dtype=np.float64)
            c = np.concatenate([np.zeros_like(np.take(c, [0], ax)), c], ax); n = x.shape[ax]
            x = ((np.take(c, range(2 * r + 1, 2 * r + 1 + n), ax) - np.take(c, range(0, n), ax)) / (2 * r + 1)).astype(np.float32)
    return x
a = a - 0.75 * (blur(a, 110) - a.mean())   # its broad patches evened out, so the repeat doesn't show
y0 = (Ht - N - OV) // 2; x0 = (Wd - N - OV) // 2; s = a[y0:y0 + N + OV, x0:x0 + N + OV]; m = s.mean(); s = s - m
k = np.arange(OV) / OV; k = k * k * (3 - 2 * k); g = 1 / np.sqrt(k * k + (1 - k) ** 2)   # (blended without going flat: the two halves' contrast kept)
t = s[:, :N].copy(); t[:, :OV] = (s[:, :OV] * k + s[:, N:N + OV] * (1 - k)) * g
u = t[:N].copy(); u[:OV] = (t[:OV] * k[:, None] + t[N:N + OV] * (1 - k)[:, None]) * g[:, None]
u = u * (0.13 / u.std()); u = np.where(u > 0.14, 0.14 + 0.16 * np.tanh((u - 0.14) / 0.16), u); u = np.clip(0.5 + u, 0, 1)   # (its few white stains held back: they would show the repeat)
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.environ.get('TMPDIR', '/tmp'), 'cine-concrete.jpg')
subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'gray', '-s', f'{N}x{N}', '-i', '-', '-c:v', 'mjpeg', '-q:v', '7', out], input=(u * 255 + 0.5).astype(np.uint8).tobytes(), check=True)
b = open(out, 'rb').read(); print(len(b) // 1024, 'KB', 'std', u.std(), 'seam', abs(u[:, 0] - u[:, -1]).mean(), abs(u[:, 400] - u[:, 401]).mean())
if os.path.exists(JS):
    js = open(JS).read(); js2 = re.sub(r"(const CONCRETE = ')[^']*(')", lambda q: q.group(1) + 'data:image/jpeg;base64,' + base64.b64encode(b).decode() + q.group(2), js, count=1)
    assert 'const CONCRETE' in js; open(JS, 'w').write(js2); print('into js/cine-room.js')
