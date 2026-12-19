# The template for a big picture round an arena (arena-assets/guides/around-template.png): where the arena stands on it and what a
# phone's screen puts over it. The zones are board units, measured on a 17 Pro Max (LF.cam.unproject of each thing's corners).
#   python tools/arena-kit/around_template.py <zones.json> arena-assets/guides/around-template.png     (pillow)
import json, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../..')
Z = json.load(open(sys.argv[1])); W, H = 1024, 2048; SIDE, FAR, NEAR, BOARD = 70, 165, 115, 800   # js/arena-kit.js AROUND
h = Z.pop('board', 749.49); TW, TH = 400 + 2 * SIDE, FAR + BOARD + NEAR
def px(p):
    x, y = p; v = FAR + y if y <= 0 else FAR + y / h * BOARD if y < h else FAR + BOARD + y - h
    return ((x + SIDE) / TW * W, v / TH * H)
def font(n):
    f = ImageFont.truetype('/System/Library/Fonts/SFNS.ttf', n)
    try: f.set_variation_by_axes([100, 28, 400, 800])
    except Exception: pass
    return f
ground = Image.open(os.path.join(ROOT, 'arena-assets/grounds/yard-concrete.webp')).convert('RGB').resize((760, 760))
im = Image.new('RGB', (W, H)); [im.paste(ground, (x, y)) for x in range(0, W, 760) for y in range(0, H, 760)]
im = im.convert('RGBA'); seen = Z.pop('seen')
def lay(poly, fill, line=None, width=4):
    global im
    o = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(o); d.polygon(poly, fill=fill)
    if line: d.line(poly + [poly[0]], fill=line, width=width, joint='curve')
    im = Image.alpha_composite(im, o)
def say(cx, cy, t, n, col=(255, 255, 255, 255)):
    d = ImageDraw.Draw(im); f = font(n); b = d.multiline_textbbox((0, 0), t, font=f, align='center', spacing=4); w, hh = b[2] - b[0], b[3] - b[1]
    d.rounded_rectangle([cx - w / 2 - 9, cy - hh / 2 - 7, cx + w / 2 + 9, cy + hh / 2 + 7], 8, fill=(12, 12, 18, 225)); d.multiline_text((cx - w / 2 - b[0], cy - hh / 2 - b[1]), t, font=f, fill=col, align='center', spacing=4)
# off the screen: red; on it: green
m = Image.new('L', im.size, 255); side = lambda a, b: [(a[0] + (b[0] - a[0]) * k / 24, a[1] + (b[1] - a[1]) * k / 24) for k in range(25)]
vis = [px(p) for a, b in zip(seen, seen[1:] + seen[:1]) for p in side(a, b)]; ImageDraw.Draw(m).polygon(vis, fill=0)
im = Image.composite(Image.alpha_composite(im, Image.new('RGBA', im.size, (255, 80, 80, 90))), Image.alpha_composite(im, Image.new('RGBA', im.size, (110, 255, 110, 60))), m)
lay(vis, (0, 0, 0, 0), (120, 255, 120, 255), 5)
a, b = px((-12, -12)), px((412, h + 12)); board = [a, (b[0], a[1]), b, (a[0], b[1])]; lay(board, (24, 24, 32, 255), (255, 255, 255, 255), 5)
say(W / 2, H * .5, 'THE ARENA STANDS HERE\nleave plain concrete under it', 38)
for k, q in Z.items():
    p = [px(c) for c in q]; lay(p, (255, 180, 50, 110), (255, 190, 60, 255), 3); say(sum(c[0] for c in p) / 4, sum(c[1] for c in p) / 4, k, 17)
say(W / 2 + 10, px((0, -38))[1], 'DESIGN HERE', 34, (140, 255, 140, 255)); y = px((0, h + 74))[1]; say(W * .5, y, 'DESIGN HERE', 34, (140, 255, 140, 255))
say(W / 2, 24, 'OFF THE SCREEN: keep the concrete going', 22, (255, 170, 170, 255)); say(W / 2, H - 22, 'OFF THE SCREEN: keep the concrete going', 22, (255, 170, 170, 255))
im.convert('RGB').save(sys.argv[2], optimize=True); print(sys.argv[2], im.size, os.path.getsize(sys.argv[2]) // 1024, 'KB')
