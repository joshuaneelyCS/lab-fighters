# The clip factory's editor (tools/content/make.mjs plans each clip; this draws it): every frame of the finished clip from the
# filmed frames, through the camera the plan gives (a window into the 1080x1920 frame, smoothly moved and zoomed), with the
# words (cards.mjs's pictures) laid over it; ffmpeg encodes them with the sound the plan mixes.
#   <venv>/bin/python tools/content/edit.py PLAN.json
# PLAN: {fps, w, h, out, look: {gamma, contrast, sat, glow, at} or null (make.mjs look), cards: {id: {file, x, y, w, h}},
#        frames: [{src, crop: [x, y, w, h], dim: 0-1, ov: [[card id, alpha, scale, x, y], ...]}],   (x, y: where the card's centre goes)
#        audio: {inputs: [ffmpeg args...], filter: "...", map: "[aout]"}}
#   <venv>/bin/python tools/content/edit.py --lum FOOTAGE_DIR   (how bright each filmed frame is, 0-255, into lum.json: for cutting round fades)
import sys, json, subprocess, os
from PIL import Image, ImageChops, ImageEnhance, ImageFilter, ImageStat

if sys.argv[1] == '--lum':
    d = sys.argv[2]; out = []
    for f in sorted(os.listdir(os.path.join(d, 'frames'))):
        im = Image.open(os.path.join(d, 'frames', f)); im.draft('L', (135, 240))   # (a JPEG decoded at an eighth of its size: quick)
        out.append(round(ImageStat.Stat(im.convert('L')).mean[0], 1))
    json.dump(out, open(os.path.join(d, 'lum.json'), 'w')); sys.exit(0)

plan = json.load(open(sys.argv[1]))
W, H, FPS = plan['w'], plan['h'], plan['fps']
cards = {k: Image.open(v['file']).convert('RGBA') for k, v in plan['cards'].items()}
sized = {}
def card(cid, alpha, scale):
    key = (cid, round(alpha, 2), round(scale, 3))
    if key not in sized:
        if len(sized) > 400: sized.clear()
        im = cards[cid]
        if abs(scale - 1) > 1e-3: im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
        if alpha < 0.999:
            a = im.getchannel('A').point(lambda v: round(v * alpha)); im = im.copy(); im.putalpha(a)
        sized[key] = im
    return sized[key]

# the look (make.mjs look): lifted (gamma), a little contrast, richer colour, and a soft glow from what is brighter than `at`
L = plan.get('look')
if L:
    def curve(i):
        x = (i / 255) ** L['gamma']; x += (x * x * (3 - 2 * x) - x) * L['contrast']
        return round(min(1, max(0, x)) * 255)
    CURVE = [curve(i) for i in range(256)] * 3
    GLOW = [0 if v < L['at'] else round((v - L['at']) / (255 - L['at']) * 255 * L['glow']) for v in range(256)] * 3
def looked(im):
    if not L: return im
    im = ImageEnhance.Color(im.point(CURVE)).enhance(L['sat'])
    lights = im.resize((im.width // 8, im.height // 8), Image.BOX).point(GLOW).filter(ImageFilter.GaussianBlur(5))
    return ImageChops.screen(im, lights.resize(im.size, Image.BICUBIC))

a = plan['audio']
cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-'] + a['inputs'] + [
    '-filter_complex', a['filter'], '-map', '0:v', '-map', a['map'],
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-r', str(FPS),
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-shortest', plan['out']]
p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
last, img = None, None
for i, fr in enumerate(plan['frames']):
    if fr['src'] != last:
        img = Image.open(fr['src']).convert('RGB'); last = fr['src']
    x, y, w, h = fr['crop']
    out = img.copy() if (abs(x) < 0.01 and abs(y) < 0.01 and abs(w - W) < 0.01 and abs(h - H) < 0.01 and img.size == (W, H)) \
        else img.resize((W, H), Image.BICUBIC, box=(x, y, x + w, y + h))
    out = looked(out)
    if fr.get('dim'): out = ImageEnhance.Brightness(out).enhance(1 - fr['dim'])
    for cid, alpha, scale, cx, cy in fr.get('ov', []):
        if alpha <= 0.004: continue
        im = card(cid, alpha, scale)
        out.paste(im, (round(cx - im.width / 2), round(cy - im.height / 2)), im)
    p.stdin.write(out.tobytes())
    if i % 300 == 0: print(f'  frame {i} of {len(plan["frames"])}', flush=True)
p.stdin.close()
sys.exit(p.wait())
