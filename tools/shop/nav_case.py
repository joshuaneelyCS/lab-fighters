# The Shop tab's case in the bottom bar: the owner's picture (store-case.webp) has U-Bucks notes standing behind piles of the old
# Cosmic Credits; this empties the case, and stands today's credits and Platinum Credits in it instead.
#   Blender -b --factory-startup -P tools/blender/credit_plate.py -- fill source_assets/credit/credit_plate.blend source_assets/credit/out          (and again with platinum at the end)
#   <venv>/bin/python tools/shop/nav_case.py source_assets      (needs numpy and pillow)
#   node tools/nav_icon_embed.mjs n-shop source_assets/shop/store-case-credits.webp
import os, sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter
SA = sys.argv[1]; pic = Image.open(os.path.join(SA, 'shop/store-case.webp')).convert('RGBA'); bars, plat = (Image.open(os.path.join(SA, f'credit/out/case-{k}.png')).convert('RGBA') for k in ('credit', 'platinum')); S = pic.size
def area(pts, soft=1.2, up=4):
    m = Image.new('L', (S[0] * up, S[1] * up)); ImageDraw.Draw(m).polygon([(x * up, y * up) for x, y in pts], fill=255); return m.resize(S, Image.LANCZOS).filter(ImageFilter.GaussianBlur(soft))
COINS = [(250, 624), (305, 605), (412, 615), (470, 682), (495, 679), (602, 662), (622, 669), (704, 740), (710, 721), (757, 659), (845, 637), (945, 649), (962, 662)]      # the top edge of the old credits
notes = area([(236, 640), (296, 376), (315, 359), (612, 404), (775, 389), (788, 396), (793, 414), (855, 414), (863, 452), (934, 453), (942, 479), (972, 480), (978, 515), (996, 526), (994, 548), (962, 662)] + COINS[::-1])
LIP = [(142, 812), (167, 850), (190, 880), (385, 900), (490, 912), (645, 931), (705, 936), (790, 945), (875, 950), (900, 945), (980, 900), (1005, 855), (1030, 780), (1035, 750), (1030, 728), (1002, 702), (990, 690)]      # the inside edge of its tray, round the front
tray = area(COINS + LIP[::-1] + [(205, 728), (204, 704), (212, 660)]); front = area([(0, 0), (S[0], 0), (S[0], 690)] + LIP[::-1] + [(0, 812)])      # what is emptied; and all that stands behind the tray's front
# what was behind the notes: the dark of the lid, warmer near its lamp, and the rest of its left edge
back = Image.new('RGB', S, (24, 21, 24)); lamp = Image.new('L', S); ImageDraw.Draw(lamp).ellipse((420, 240, 860, 520), fill=70); back.paste((120, 66, 22), (0, 0), lamp.filter(ImageFilter.GaussianBlur(60)))
back.paste((128, 124, 134), (0, 0), area([(243, 490), (268, 490), (300, 628), (262, 628)]))
out = pic.copy(); out.paste(back, (0, 0), ImageChops.multiply(notes, pic.getchannel('A'))); out.paste((22, 18, 26), (0, 0), tray); out.paste((150, 146, 160), (0, 0), area([(212, 660), (250, 624), (268, 626), (205, 728), (204, 704)]))
for pile in (plat, bars):                                                              # the Platinum Credits stand at the back; each pile's shadow falls on what is behind it
    a = ImageChops.multiply(pile.getchannel('A'), front); sh = ImageChops.multiply(ImageChops.multiply(a.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(10)), front), pic.getchannel('A')); out.paste((10, 5, 12), (0, 0), sh.point(lambda v: round(v * 0.75))); out.paste(pile.convert('RGB'), (0, 0), a)
out.putalpha(ImageChops.lighter(pic.getchannel('A'), a)); out.save(os.path.join(SA, 'shop/store-case-credits.webp'), quality=94, method=6)
