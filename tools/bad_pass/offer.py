# The Bad Pass's offer at the top of the Shop, and the key art of its own screen, put together out of tools/bad_pass/offer.mjs's pictures of
# the suit and its arena and tools/bad_pass/offer_scene.py's vault and piles.
#   <venv>/bin/python tools/bad_pass/offer.py <source_assets/bad_pass/offer> <renders dir> media/badpass      (numpy, scipy and pillow) -> offer.webp, hero.webp
# Something new in the pass that should be seen here: a picture of it, see-through round it, and a line in LAY (its middle and its foot in the
# picture, and its height, all as shares of it; the later ones stand in front).
import os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter, map_coordinates
A, R, OUT = sys.argv[1:4]; W, H = 1170, 1010
a_ = lambda im: np.asarray(im.convert('RGBA'), np.float32) / 255
def cover(im, w, h, cx=0.5, cy=0.5):                                                   # filling w by h, its point (cx, cy) as near the middle as it goes
    k = max(w / im.width, h / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); x = min(max(round(im.width * cx - w / 2), 0), im.width - w); y = min(max(round(im.height * cy - h / 2), 0), im.height - h); return im.crop((x, y, x + w, y + h))
def rays(a, cx, cy, warm=(1, .82, .5), n=48):                                          # light smeared outward from (cx, cy), and a bloom
    h, w = a.shape[:2]; y, x = np.mgrid[0:h, 0:w].astype(np.float32); hot = np.clip(a - 0.5, 0, 4) * 1.5; bl = sum(gaussian_filter(hot, (s, s, 0)) * k for s, k in ((6, .3), (22, .3), (70, .35))); o, s = np.zeros_like(a), gaussian_filter(hot * np.array(warm, np.float32), (3, 3, 0))
    for i in range(n): f = 1 - 0.46 * i / n; o += np.stack([map_coordinates(s[..., j], [cy + (y - cy) * f, cx + (x - cx) * f], order=1, mode='constant') for j in range(3)], -1) * (1 - i / n) / n * 2
    return bl, o
def lay(a, im, cx, foot, h, shade=0.55, glow=None):                                    # a picture on it: cut to what it shows, its middle at cx, its foot at foot, h high
    im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 90 else 0).getbbox()) if h > 0 else im; h = abs(h); H_, W_ = a.shape[:2]; k = h * H_ / im.height; im = im.resize((round(im.width * k), round(h * H_)), Image.LANCZOS); x0, y0 = round(cx * W_ - im.width / 2), round(foot * H_ - im.height)
    L = Image.new('RGBA', (W_, H_)); L.paste(im, (x0, y0)); p = a_(L); al = p[..., 3:]
    if shade: a = a * (1 - shade * np.clip(gaussian_filter(np.roll(al, (10, 6), (0, 1)), (16, 16, 0)), 0, 1))
    if glow is not None: a = a + np.clip(gaussian_filter(al, (34, 34, 0)) - al, 0, 1) * np.array(glow, np.float32)
    return a * (1 - al) + p[..., :3] * al
def arena(im):                                                                         # the arena, lifted out of the dark round it: its floor, rails and lamps, and the light they throw
    im = im.convert('RGB'); a = np.asarray(im, np.float32) / 255; a = np.clip((a * 1.5) ** 0.82, 0, 1); w, h = im.size; m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon([(w * x, h * y) for x, y in AR], fill=255); m = np.asarray(m.filter(ImageFilter.GaussianBlur(34)), np.float32) / 255
    return Image.fromarray((np.dstack([a, np.clip(m * 1.25, 0, 1)]) * 255).astype(np.uint8), 'RGBA')
def ground(a, im, top):                                                                 # laid across the foot of the picture, its far end at top
    h, w = a.shape[:2]; p = im.crop((0, round(im.height * GY[0]), im.width, round(im.height * GY[1]))).resize((w, h - round(top * h)), Image.LANCZOS); L = Image.new('RGBA', (w, h)); L.paste(p, (0, h - p.height)); p = a_(L); al = p[..., 3:]; return a * (1 - al) + p[..., :3] * al
GY = eval(os.environ.get('GY', '(.16,.86)'))
AR = eval(os.environ.get('AR', '((-.2,.265),(1.2,.265),(1.2,1.2),(-.2,1.2))'))
def tone(a, sat=1.10):
    a = np.clip(a, 0, None); g = a.mean(-1, keepdims=True); return np.clip(g + (a - g) * sat, 0, 1)
def save(n, a, q=86): im = Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8)); p = os.path.join(OUT, n + '.webp'); im.save(p, quality=q, method=6); print(n, im.size, os.path.getsize(p) // 1024, 'KB')
bot = Image.open(os.path.join(A, 'bot-point.png')); ar = arena(Image.open(os.path.join(A, 'arena.png')))
def offer():
    vault, piles = (Image.open(os.path.join(R, n + '.png')) for n in ('vault', 'piles'))
    v = a_(cover(vault, W, H, .5, .5))[..., :3] ** 2.2; v = np.roll(v, -round(.045 * H), 0); cx, cy = W * .5, H * .40; bl, ry = rays(v, cx, cy); a = (v + bl * .4 + ry * .55); y = np.linspace(0, 1, H)[:, None, None]
    a = np.clip(a, 0, None) ** (1 / 2.2); a = a * (1 - .62 * np.clip((y - .56) / .2, 0, 1))                                                    # (into the dark behind the arena)
    a = ground(a, ar, .47)
    a = lay(a, Image.open(os.path.join(R, 'cards.png')), .77, .60, .255, .5, (.30, .12, .34))
    a = lay(a, bot, .40, .915, .865, .62, (.55, .20, .52)); q = piles
    a = lay(a, q.crop((0, 0, q.width // 2, q.height)), .150, .985, .185, .6); a = lay(a, q.crop((q.width // 2, 0, q.width, q.height)), .845, .985, .185, .6)
    page = np.array([15, 9, 27], np.float32) / 255; f = np.clip((y - .90) / .10, 0, 1) ** 1.6; a = tone(a); a = a * (1 - f) + page * f; save('offer', a)
def hero():                                                                            # the screen's: the suit standing whole in its arena, the vault's light behind it; the right is left dark for the gold pass (its rubber hand hangs there), and the foot goes into the page
    w, h = 1240, 760; y = np.linspace(0, 1, h)[:, None, None]; x = np.linspace(0, 1, w)[None, :, None]
    v = a_(cover(Image.open(os.path.join(R, 'wide.png')), round(w * 1.15), round(h * 1.15), .5, .5))[:h, round(w * .035):round(w * .035) + w, :3] ** 2.2 * (1 - .60 * np.clip((x - .52) / .22, 0, 1)); bl, ry = rays(v, w * .29, h * .53)
    a = np.clip(v * .92 + bl * .30 + ry * .40, 0, None) ** (1 / 2.2); a = a * (1 - .66 * np.clip((y - .68) / .14, 0, 1))
    g = ar.resize((round(ar.width * 1.34), ar.height), Image.LANCZOS); c = Image.new('RGBA', ar.size); c.paste(g, (round(ar.width * .335 - g.width / 2), 0)); a = ground(a, c, .62)                     # (the arena's middle under the suit)
    a = lay(a, bot, .285, 1.06, .69, .62, (.50, .18, .46))
    page = np.array([15, 9, 27], np.float32) / 255; f = np.clip((y - .86) / .14, 0, 1) ** 1.5; a = tone(a); save('hero', a * (1 - f) + page * f)
for n in sys.argv[4:] or ('offer', 'hero'): globals()[n]()
