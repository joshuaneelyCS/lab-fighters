# The three cards the owner kept in their original paintings (cards.json's _keep: the Salt Ninja Star, Silica Wall and Rubber Hand)
# were painted on a pointed hexagon, and its tips showed past the frame's rounded corners, at the top and the bottom (the owner,
# 2026-12-21: "round them out"). This trims each painting to the frame's own outline (frame.webp: the same rounded corners every
# other card has) and puts it back in index.html. Nothing inside the frame changes.
#
#   python3 tools/cards/round_kept.py [--preview DIR]
#
# It always starts from the untouched paintings, source_assets/cards/<id>_old_card.webp, so running it again changes nothing.
# Needs Pillow, numpy and scipy (~/.lab-fighters/content-venv/bin/python has them).
import argparse, json, os, re, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, HERE)
from make import OW, OH, premul_resize, save   # noqa: E402


def outline():
    """How much of each pixel lies inside the frame's outline: 1 inside it, its own soft edge round the outside."""
    fa = np.asarray(premul_resize(Image.open(os.path.join(HERE, 'frame.webp')).convert('RGBA'), (OW, OH)))[..., 3] / 255
    return np.where(nd.binary_fill_holes(fa > 0.5), 1.0, fa)


def trim(path, m):
    im = np.asarray(Image.open(path).convert('RGBA')).astype(np.float32)
    if im.shape[:2] != (OH, OW): sys.exit(f'{path} is not {OW} x {OH}')
    im[..., 3] *= m
    return Image.fromarray(np.round(im).astype(np.uint8), 'RGBA')


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--preview', metavar='DIR', help='also write each one as a png on the lab-night colour, to look at')
    p.add_argument('--src', default=os.path.join(ROOT, 'source_assets', 'cards'))
    o = p.parse_args()
    if not os.path.isdir(o.src): o.src = os.path.join(os.path.expanduser('~'), 'lab-fighters', 'source_assets', 'cards')   # not in worktrees
    keep = json.load(open(os.path.join(HERE, 'cards.json')))['_keep']
    art = re.search(r'const ART = \{([^}]*)\}', open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()).group(1)
    const = dict(re.findall(r'(\w+): ([A-Z]+PIC)', art))
    m = outline()
    for k in keep:
        print(k, '->', const[k])
        save(trim(os.path.join(o.src, f'{k}_old_card.webp'), m), embed=const[k], preview=os.path.join(o.preview, k + '.png') if o.preview else None)
