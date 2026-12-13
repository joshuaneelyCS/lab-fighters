# The game's logo for the loading screen, as two layers in one frame: CHEMISTRY (the user's own cut-out, transparent)
# and BAD (the purple spray paint, lifted off the full logo, which is on white), so the page can slam one in and spray
# the other on (index.html, the loading screen). Writes the two pictures into index.html's #btChem and #btBadPic.
#   <venv>/bin/python tools/logo.py <full logo> <CHEMISTRY alone> [index.html]     (needs numpy and pillow)
#   the originals: source_assets/logo/bad-chemistry.webp and chemistry.webp
import sys, re, io, base64, numpy as np
from PIL import Image, ImageFilter

full_p, chem_p = sys.argv[1], sys.argv[2]
html_p = sys.argv[3] if len(sys.argv) > 3 else 'index.html'
FRAME_W = 1200                          # the layers' width (the page draws them at most ~1100 px wide)
gray = lambda a: a[..., 0] * .3 + a[..., 1] * .59 + a[..., 2] * .11

full = np.asarray(Image.open(full_p).convert('RGB')).astype(np.float32)
chem = Image.open(chem_p).convert('RGBA')
def on_white(c):
    a = np.asarray(c).astype(np.float32); al = a[..., 3:4] / 255
    return a[..., :3] * al + 255 * (1 - al)

# 1. where CHEMISTRY sits in the full logo: the scale and offset that best line up the two dark outlines (the purple
#    paint has no dark pixels), found by FFT cross-correlation, coarse then at full size
A = (gray(full) < 90).astype(np.float32)
def score(s, k):
    Ak = np.asarray(Image.fromarray((A * 255).astype(np.uint8)).resize((A.shape[1] // k, A.shape[0] // k), Image.BILINEAR)).astype(np.float32) / 255
    w, h = round(chem.width * s / k), round(chem.height * s / k)
    Bk = (gray(on_white(chem.resize((w, h), Image.BILINEAR))) < 90).astype(np.float32)
    sh = (Ak.shape[0] + h, Ak.shape[1] + w)
    c = np.fft.irfft2(np.fft.rfft2(Ak, s=sh) * np.conj(np.fft.rfft2(Bk, s=sh)), s=sh)
    i = np.unravel_index(np.argmax(c), c.shape)
    return c[i] / Bk.sum(), i
best = max((score(s, 4) + (s,) for s in np.arange(0.9, 1.4, 0.01)), key=lambda r: r[0])
best = max((score(s, 1) + (s,) for s in np.arange(best[2] - 0.012, best[2] + 0.012, 0.002)), key=lambda r: r[0])
match, (y, x), s = best
print(f'CHEMISTRY lined up: {match:.0%} of its outline, scale {s:.3f}, at {x}, {y}')
cw, ch = round(chem.width * s), round(chem.height * s)
layer = Image.new('RGBA', (full.shape[1], full.shape[0]), (0, 0, 0, 0))
layer.alpha_composite(chem.resize((cw, ch), Image.LANCZOS), (int(x), int(y)))

# 2. BAD: un-composite the paint (one flat purple) from what's under it, pixel by pixel
L = np.asarray(layer).astype(np.float32); la = L[..., 3:4] / 255
bg = L[..., :3] * la + 255 * (1 - la)
P = np.median(full[(full[..., 2] - full[..., 1] > 90) & (la[..., 0] < 0.02)], axis=0)
D = P - bg
a = np.clip(((full - bg) * D).sum(-1) / np.maximum((D * D).sum(-1), 1), 0, 1)
a = np.where(((full[..., 2] - full[..., 1] > 25) | (a > 0.6)) & (a > 0.1), a, 0)
a = np.clip((a - 0.1) / 0.9, 0, 1)
# the two renders differ by a pixel or so along CHEMISTRY's outlines, which leaves thin purple traces there: along those
# edges keep only paint that's part of a solid patch (the drips over the letters); then drop specks a pixel or two across
g = gray(bg); gy, gx = np.gradient(g)
E = np.asarray(Image.fromarray(((np.hypot(gx, gy) > 18) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(7))) > 0
N = np.asarray(Image.fromarray(((a > 0.3) * 255).astype(np.uint8)).filter(ImageFilter.BoxBlur(5))).astype(np.float32) / 255
a = np.where(E & (N < 0.5), 0, a)
solid = np.asarray(Image.fromarray(((a > 0.25) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(5))) > 0
a = np.where(solid, a, 0)
a[int(y + ch * 0.79):] = 0                 # nothing of BAD reaches that low: a trace under the splatter
bad = np.zeros((*a.shape, 4), np.uint8); bad[..., :3] = P.astype(np.uint8); bad[..., 3] = (a * 255).astype(np.uint8)
bad = Image.fromarray(bad)
print('BAD: paint', P.round().tolist(), 'covering', bad.getbbox())

# 3. one frame for both (BAD's mist reaches a little above CHEMISTRY), FRAME_W wide
bb, cb = bad.getbbox(), layer.getbbox()
box = (min(bb[0], cb[0]) - 6, min(bb[1], cb[1]) - 49, max(bb[2], cb[2]) + 6, max(bb[3], cb[3]) + 6)
k = FRAME_W / (box[2] - box[0]); FH = 628   # the page's frame (its canvas and the strokes' coordinates): 1200 x 628
box = (box[0], box[1], box[2], box[1] + round(FH / k))
print(f'frame {FRAME_W} x {FH}')
def webp(im):
    b = io.BytesIO(); im.crop(box).resize((FRAME_W, FH), Image.LANCZOS).save(b, 'WEBP', quality=82, method=6, alpha_quality=90)
    return base64.b64encode(b.getvalue()).decode()
pics = {'btChem': webp(layer), 'btBadPic': webp(bad)}

html = open(html_p, encoding='utf-8').read()
for id_, b64 in pics.items():
    html, n = re.subn(r'(<img id="' + id_ + r'"[^>]*? src=")data:image/webp;base64,[^"]*(")', lambda m: m.group(1) + 'data:image/webp;base64,' + b64 + m.group(2), html)
    if n != 1: sys.exit(f'{id_}: found {n} times in {html_p}')
    print(f'{id_}: {len(b64) * 3 // 4 // 1024} KB')
open(html_p, 'w', encoding='utf-8').write(html)
