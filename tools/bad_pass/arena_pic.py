# The picture of an arena that comes with a suit, for the Bad Pass's screen and its gift: the arena cut out of a battle screenshot
# with nothing on it but the canvases (440x956 at 3x, safe areas 62 and 34 as on a 17 Pro Max), its ground taken away.
#   python tools/bad_pass/arena_pic.py <bare screenshot.png> media/badpass/arena-<floor>.webp     (pillow)
import sys
from PIL import Image, ImageDraw, ImageFilter
im = Image.open(sys.argv[1]).convert('RGB'); k = im.width / 660
line = [(15, 140), (24, 134), (42, 134), (50, 158), (610, 158), (618, 134), (636, 134), (645, 140), (663, 1292), (652, 1301), (8, 1301), (-3, 1292)]   # its rail, lamps and all
m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon([(x * k, y * k) for x, y in line], fill=255)
im.putalpha(m.filter(ImageFilter.GaussianBlur(k)))
im = im.crop((0, round(130 * k), im.width, round(1304 * k))).resize((440, round(440 * 1174 / 660)), Image.LANCZOS)
im.save(sys.argv[2], quality=82, method=6, alpha_quality=90); print(im.size, len(open(sys.argv[2], 'rb').read()) // 1024, 'KB')
