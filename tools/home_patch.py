# Paints the robot out of the home screen's painting, in the patch the live Lumen Bot is drawn over.
#
#   <venv>/bin/python tools/home_patch.py <out dir>        (needs numpy, opencv-python-headless and pillow)
#
# Reads HOMEPIC (the painting, 941 x 1672) from index.html. The painted robot is found by GrabCut, seeded with its white
# plastic as robot and the dark door as background; the visor and the rim's left end, which stand outside the head's
# outline, come in with the head's convex hull. Where the door behind it is symmetric, the robot's pixels take the door's
# own mirror image; the rest is inpainted (Telea). The floor's reflection of the feet stays: the model's feet stand
# exactly where the painting's did. Writes:
#   home_patch.webp   the painting's BOX, robot gone, stretched to PATCH x PATCH (a power of two, so it mipmaps), its
#                     alpha opaque over the robot and fading out FEATHER px beyond it: everywhere it is see-through
#                     the painting underneath shows, so its edge never shows
#   home_mask.png     the robot's mask over the whole painting, for checking by eye
import base64, io, os, re, sys
import numpy as np, cv2
from PIL import Image

PAGE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'index.html')
BOX = (300, 560, 650, 1060)        # x0 y0 x1 y1 in the painting: everywhere the robot can reach
PATCH, FEATHER = 512, 18

def painting():
    m = re.search(r"^const HOMEPIC = 'data:image/webp;base64,([^']+)';", open(PAGE, encoding='utf-8').read(), re.M)
    if not m: sys.exit('index.html has no HOMEPIC')
    return cv2.cvtColor(np.array(Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGB')), cv2.COLOR_RGB2BGR)

def robot_mask(im):
    H, W = im.shape[:2]
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV); s, v = hsv[..., 1], hsv[..., 2]
    x0, y0, x1, y1 = 325, 575, 620, 1045      # round the painted robot
    gc = np.full((H, W), cv2.GC_BGD, np.uint8); gc[y0:y1, x0:x1] = cv2.GC_PR_BGD
    roi = np.zeros((H, W), bool); roi[y0:y1, x0:x1] = True
    white = roi & (v > 150) & (s < 70)
    gc[white] = cv2.GC_PR_FGD
    core = cv2.erode(white.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
    gc[core] = cv2.GC_FGD
    gc[roi & (v < 95) & ~core] = cv2.GC_PR_BGD
    cv2.grabCut(im, gc, None, np.zeros((1, 65)), np.zeros((1, 65)), 10, cv2.GC_INIT_WITH_MASK)
    fg = ((gc == cv2.GC_FGD) | (gc == cv2.GC_PR_FGD)).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(fg)
    fg = (lab == 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])).astype(np.uint8)
    ff = fg.copy(); cv2.floodFill(ff, np.zeros((H + 2, W + 2), np.uint8), (0, 0), 1)
    n2, lab2, st2, _ = cv2.connectedComponentsWithStats(1 - ff)       # holes: the visor's glass
    for i in range(1, n2):
        if st2[i, cv2.CC_STAT_AREA] < 20000: fg[lab2 == i] = 1
    head = fg.copy(); head[818:] = 0                                   # the head, above the neck
    cv2.fillConvexPoly(fg, cv2.convexHull(cv2.findNonZero(head)), 1)
    fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    return cv2.dilate(fg, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11)))

def door_axis(im):
    """the door's centre line, halfway between the orange lamps either side of it"""
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV)
    lamp = (hsv[..., 0] > 8) & (hsv[..., 0] < 28) & (hsv[..., 2] > 200) & (hsv[..., 1] > 120)
    lamp[:690] = 0; lamp[880:] = 0; lamp[:, :250] = 0; lamp[:, 700:] = 0
    xs = np.nonzero(lamp)[1]
    return (xs[xs < 470].mean() + xs[xs > 470].mean()) / 2

def main(out):
    os.makedirs(out, exist_ok=True)
    im = painting(); H, W = im.shape[:2]
    mask = robot_mask(im)
    ax = door_axis(im)
    fill = im.copy(); left = mask.copy()
    ys, xs = np.nonzero(mask)
    xm = np.round(2 * ax - xs).astype(int); ok = (xm >= 0) & (xm < W)
    ok[ok] &= mask[ys[ok], xm[ok]] == 0
    fill[ys[ok], xs[ok]] = im[ys[ok], xm[ok]]; left[ys[ok], xs[ok]] = 0
    clean = cv2.inpaint(fill, left, 7, cv2.INPAINT_TELEA)
    x0, y0, x1, y1 = BOX
    d = cv2.distanceTransform((1 - mask[y0:y1, x0:x1]).astype(np.uint8), cv2.DIST_L2, 5)
    alpha = np.clip(1 - (d - 2) / FEATHER, 0, 1)
    rgba = np.dstack([cv2.cvtColor(clean[y0:y1, x0:x1], cv2.COLOR_BGR2RGB), np.round(alpha * 255).astype(np.uint8)])
    pic = Image.fromarray(rgba, 'RGBA').resize((PATCH, PATCH), Image.LANCZOS)
    pic.save(os.path.join(out, 'home_patch.webp'), quality=88, method=6)
    cv2.imwrite(os.path.join(out, 'home_mask.png'), mask * 255)
    print(f'door axis {ax:.1f}, robot {int(mask.sum())} px, {int(ok.sum())} mirrored; '
          f'home_patch.webp {os.path.getsize(os.path.join(out, "home_patch.webp")) // 1024} KB')

if __name__ == '__main__':
    if len(sys.argv) != 2: sys.exit('usage: home_patch.py <out dir>')
    main(sys.argv[1])
