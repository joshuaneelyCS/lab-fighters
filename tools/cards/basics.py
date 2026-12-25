# Alpha 2.0: puts the basics' pictures (tools/cards/basics.mjs) behind glass in the owner's frame: media/cards/<card>-<0 to 3>.webp, 330 across.
#   ~/.lab-fighters/content-venv/bin/python tools/cards/basics.py <folder of pictures>
import os, sys, glob
from multiprocessing import Pool
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make as M

OUT = os.path.join(M.ROOT, 'media', 'cards')


def cut(p):  # s-<card>-<n>.png: the model by itself, trimmed to a square, for its panel in the Lab
    im = Image.open(p).convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').point(lambda a: 255 if a > 10 else 0).getbbox()
    n = max(x1 - x0, y1 - y0); sq = Image.new('RGBA', (n, n)); sq.paste(im.crop((x0, y0, x1, y1)), ((n - x1 + x0) // 2, n - y1 + y0))
    out = os.path.join(OUT, os.path.splitext(os.path.basename(p))[0] + '.webp')
    M.premul_resize(sq, (min(n, 320),) * 2).save(out, 'WEBP', quality=84, method=6)
    return os.path.getsize(out)


def one(p):
    if os.path.basename(p).startswith('s-'): return cut(p)
    im = M.premul_resize(M.make(p, zoom=1.04), (330, 381))
    out = os.path.join(OUT, os.path.splitext(os.path.basename(p))[0] + '.webp')
    im.save(out, 'WEBP', quality=84, method=6)
    return os.path.getsize(out)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    L = sorted(glob.glob(os.path.join(sys.argv[1], '*_*-[0-3].png')))
    with Pool(6) as pool: S = pool.map(one, L)
    print(len(S), 'pictures,', sum(S) // 1024, 'KB')
