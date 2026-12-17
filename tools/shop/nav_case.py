# The Shop tab's case in the bottom bar: the owner's picture (store-case.webp) has U-Bucks notes standing behind its credits; this
# takes the notes out and stands Stars there instead.
#   <venv>/bin/python tools/shop/nav_case.py source_assets      (needs numpy and pillow; tools/star_embed.py first)
#   node tools/nav_icon_embed.mjs n-shop source_assets/shop/store-case-stars.webp
import os, sys
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter
SA = sys.argv[1]; pic = Image.open(os.path.join(SA, 'shop/store-case.webp')).convert('RGBA'); star = Image.open(os.path.join(SA, 'stars/star-cut.png')).convert('RGBA'); S = pic.size
def area(pts, soft=1.2, up=4):
    m = Image.new('L', (S[0] * up, S[1] * up)); ImageDraw.Draw(m).polygon([(x * up, y * up) for x, y in pts], fill=255); return m.resize(S, Image.LANCZOS).filter(ImageFilter.GaussianBlur(soft))
COINS = [(250, 624), (305, 605), (412, 615), (470, 682), (495, 679), (602, 662), (622, 669), (704, 740), (710, 721), (757, 659), (845, 637), (945, 649), (962, 662)]      # the top edge of the credits in front
notes = area([(236, 640), (296, 376), (315, 359), (612, 404), (775, 389), (788, 396), (793, 414), (855, 414), (863, 452), (934, 453), (942, 479), (972, 480), (978, 515), (996, 526), (994, 548), (962, 662)] + COINS[::-1])
front = ImageChops.invert(area([(0, 0), (S[0], 0), (S[0], 662), (962, 662)] + COINS[::-1] + [(236, 640), (0, 640)]))
# what was behind the notes: the dark of the lid, warmer near its lamp, and the rest of its left edge
back = Image.new('RGB', S, (24, 21, 24)); lamp = Image.new('L', S); ImageDraw.Draw(lamp).ellipse((420, 240, 860, 520), fill=70); back.paste((120, 66, 22), (0, 0), lamp.filter(ImageFilter.GaussianBlur(60)))
back.paste((128, 124, 134), (0, 0), area([(243, 490), (268, 490), (300, 628), (262, 628)]))
out = pic.copy(); out.paste(back, (0, 0), ImageChops.multiply(notes, pic.getchannel('A')))
for cx, cy, w, turn, lit in ((405, 545, 330, 14, 0.94), (838, 553, 330, -13, 0.94), (618, 500, 390, -2, 1.06)):
    s = star.resize((w, round(w * star.height / star.width)), Image.LANCZOS).rotate(turn, Image.BICUBIC, expand=True); l = Image.new('RGBA', S); l.paste(s, (round(cx - s.width / 2), round(cy - s.height / 2))); a = l.getchannel('A')
    sh = ImageChops.multiply(a.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(7)), ImageChops.invert(front)); sh = ImageChops.multiply(sh, pic.getchannel('A')); out.paste((16, 6, 14), (0, 0), sh.point(lambda v: round(v * 0.8)))
    out.paste(ImageEnhance.Brightness(l.convert('RGB')).enhance(lit), (0, 0), ImageChops.multiply(a, ImageChops.invert(front)))
out.putalpha(pic.getchannel('A')); out.save(os.path.join(SA, 'shop/store-case-stars.webp'), quality=94, method=6)
