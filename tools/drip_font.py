#!/usr/bin/env python3
# The game's lettering: the owner's drip alphabet (2026-12-14), "the main text I want you to use for the game, especially
# during battles, names, everything". The picture (source_assets/fonts/drip-alphabet.webp, not in git: white paint letters
# with an ink outline, a lime shine, lavender drips and purple splatter, on a transparent ground) is cut into its 47 pieces
# here and made into a colour font, 'Drip', so the browser itself sets every word from the owner's letters, in the page and
# on canvas alike. The letters go in as pictures (an 'sbix' table, Apple's colour-bitmap format, drawn by the iPhone app's
# WebKit and by Chrome on the Mac) at four sizes, so small text isn't a squashed big picture. Each also carries an outline of
# its white paint (no ink, no splatter): an engine that can't draw the pictures sets that instead, plain but readable.
#
#   <venv>/bin/python -I tools/drip_font.py <alphabet.webp> [--css css/type.css] [--ttf out.ttf] [--sheet out.png]
#   (needs numpy, pillow, opencv-python-headless, scipy and fonttools[woff])
#
# What it does with the picture:
#   - each letter is a solid piece of the picture; the splatter dots and the faint spray mist go to the nearest letter
#   - its baseline is the bottom of its ink outline with the drips trimmed off (an opening with a 29 px disc), so the drips
#     hang below the line as in the picture; the dots of . , : ; sit on the line, ' " + - keep their height in their row
#   - each row is scaled so its capitals stand CAP_PX tall (the last row, 7 8 9 ! ? and the marks, was drawn smaller)
#   - each letter's ink outline runs OVERLAP under the next letter, as painted letters do; the digits all take the same
#     width, so the match timer and counters don't jitter
#   - lower case is the capitals (the picture has only capitals); curly quotes and dashes use the straight ones; the few
#     marks the game's text needs that the picture lacks (middle dot, bullet, times sign, ellipsis, the subscript digits
#     of SiO2) are made from its own pieces
import argparse, base64, io, re, sys
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import newTable
from fontTools.ttLib.tables.sbixStrike import Strike
from fontTools.ttLib.tables.sbixGlyph import Glyph as SbixGlyph

ROWS = ['ABCDEFG', 'HIJKLMN', 'OPQRSTU', 'VWXYZ', '0123456', '789!?.,:;\'"+-&']
NAMES = {'0': 'zero', '1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight',
         '9': 'nine', '!': 'exclam', '?': 'question', '.': 'period', ',': 'comma', ':': 'colon', ';': 'semicolon',
         "'": 'quotesingle', '"': 'quotedbl', '+': 'plus', '-': 'hyphen', '&': 'ampersand'}
ALSO = {'quotesingle': '\u2018\u2019\u201a\u2032', 'quotedbl': '\u201c\u201d\u201e\u2033',   # curly quotes, dashes and odd spaces
        'hyphen': '\u2010\u2011\u2012\u2013\u2014\u2212', 'space': '\u00a0\u2007\u2009\u202f'}
CAPS = set('ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?&')   # the pieces that stand on the line and set their row's size
DIGITS = set('0123456789')
DIGIT_NAMES = {NAMES[c] for c in DIGITS}
UPM = 1024
EM_PX = 236           # picture pixels (after a row's scaling) to the em: capitals CAP_PX tall stand 0.68 em
CAP_PX = 160
OVERLAP = 28          # picture pixels of each letter's ink outline that the next letter paints over
SPACE = 0.24          # the word space, in em
STRIKES = (40, 80, 144, EM_PX)   # the picture sizes in the font, in pixels to the em (EM_PX: the picture's own resolution)
ASC, DESC = 0.8, 0.2  # the line box: the capitals sit in the middle of it; drips and splatter run over its edges


def cut(path):
    """The picture's pieces, in reading order: each with its crop (RGBA, the other letters' pixels cleared) and, in whole
    picture coordinates, the crop's corner, its ink's top, left and right, and its baseline (the ink's bottom, drips off)."""
    im = np.array(Image.open(path).convert('RGBA'))
    al = im[..., 3]
    n, lab, st, _ = cv2.connectedComponentsWithStats((al > 128).astype(np.uint8), connectivity=8)
    big = [i for i in range(1, n) if st[i, 4] > 1500]
    big.sort(key=lambda i: st[i, 1] + st[i, 3] / 2)        # rows: where the pieces' centres jump down the picture
    rows, last = [], None
    for i in big:
        cy = st[i, 1] + st[i, 3] / 2
        if last is None or cy - last > 90: rows.append([])
        rows[-1].append(i); last = cy
    if [len(r) for r in rows] != [len(r) for r in ROWS]:
        sys.exit(f'expected rows of {[len(r) for r in ROWS]} pieces, found {[len(r) for r in rows]}')
    d, (iy, ix) = ndi.distance_transform_edt(~np.isin(lab, big), return_indices=True)
    owner = lab[iy, ix]                                    # every inked pixel (splatter, mist) goes to the nearest letter
    owner[(al == 0) | (d > 45)] = 0
    disc = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (29, 29))
    P = {}
    for r, ids in enumerate(rows):
        for ch, i in zip(ROWS[r], sorted(ids, key=lambda i: st[i, 0])):
            m = owner == i
            ys, xs = np.nonzero(m)
            y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
            g = im[y0:y1, x0:x1].copy()
            g[~m[y0:y1, x0:x1]] = 0
            g[..., 3][g[..., 3] >= 248] = 255             # the picture's paint is 253, not quite opaque
            body = (lab[y0:y1, x0:x1] == i).astype(np.uint8)
            bys, bxs = np.nonzero(body)
            oys = np.nonzero(cv2.morphologyEx(body, cv2.MORPH_OPEN, disc))[0]
            P[ch] = dict(row=r, img=g, x0=x0, y0=y0, top=y0 + bys.min(), left=x0 + bxs.min(), right=x0 + bxs.max() + 1,
                         bot=y0 + (oys.max() if len(oys) else bys.max()) + 1)
    return P


def layout(P):
    """The font's glyphs, by name: each a picture (a crop of the alphabet), its scale, its baseline and origin in the scaled
    crop, its ink's left and width there, its advance (all in picture pixels at EM_PX to the em) and the characters it sets."""
    L = {}
    for r, row in enumerate(ROWS):
        caps = [c for c in row if c in CAPS]
        s = CAP_PX / np.median([P[c]['bot'] - P[c]['top'] for c in caps])
        line = np.median([P[c]['bot'] for c in caps])
        for c in row:
            p = P[c]
            base = p['bot'] if c in CAPS else P['.']['bot'] if c in '.,' else P[':']['bot'] if c in ':;' else line
            L[NAMES.get(c, c)] = dict(img=p['img'], s=s, by=(base - p['y0']) * s, bl=(p['left'] - p['x0']) * s,
                                      bw=(p['right'] - p['left']) * s, chars=[c] + ([c.lower()] if c.isalpha() else []))
    dig = float(np.median([L[NAMES[c]]['bw'] for c in DIGITS])) - OVERLAP
    for name, g in L.items(): g['adv'] = dig if name in DIGIT_NAMES else g['bw'] - OVERLAP
    # the few marks the game's text uses that the picture lacks, made from its own pieces:
    def like(src, chars, k=1.0, up=0.0):   # a piece k times its size, raised by `up` (picture pixels; down if negative)
        g = dict(L[src]); g.update(s=g['s'] * k, by=g['by'] * k + up, bl=g['bl'] * k, bw=g['bw'] * k, chars=chars)
        g['adv'] = (dig if src in DIGIT_NAMES else g['bw'] - OVERLAP) * k
        return g
    dot = L['period']
    L['periodcentered'] = like('period', ['\u00b7', '\u2022'], up=CAP_PX / 2 - dot['bw'] / 2)       # · and •, mid-height
    L['multiply'] = like('X', ['\u00d7'], k=0.62, up=CAP_PX * 0.19)                                 # ×, a small X
    for i, c in enumerate('0123456789'):                                                             # ₀ to ₉: SiO₂
        L[NAMES[c] + '.sub'] = like(NAMES[c], [chr(0x2080 + i)], k=0.6, up=-CAP_PX * 0.16)
    step = round(dot['adv'] / dot['s'])                                                              # …, three dots
    h, w = dot['img'].shape[:2]
    three = Image.new('RGBA', (w + 2 * step, h))
    for i in range(3): three.alpha_composite(Image.fromarray(dot['img'], 'RGBA'), (i * step, 0))
    L['ellipsis'] = dict(dot, img=np.array(three), bw=dot['bw'] + 2 * step * dot['s'], adv=dot['adv'] * 3,
                         chars=['\u2026'])
    for g in L.values(): g['ox'] = g['bl'] + g['bw'] / 2 - g['adv'] / 2   # the ink centred on its advance
    return L


def scaled(img, k):
    """The crop scaled by k, resampled on premultiplied colour so the ink edges don't fringe."""
    im = Image.fromarray(img, 'RGBA').convert('RGBa')
    w, h = max(1, round(img.shape[1] * k)), max(1, round(img.shape[0] * k))
    return im.resize((w, h), Image.LANCZOS).convert('RGBA')


def png(im):
    """PNG with a 256-colour palette (alpha in it): a fifth of the size of full colour, and no difference to see."""
    b = io.BytesIO()
    im.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(b, 'PNG', optimize=True)
    return b.getvalue()


def outline(img, ox, by, u):
    """A TrueType outline of the white paint (light, opaque pixels: no ink, no splatter), for engines that draw no pictures."""
    a = img[..., 3].astype(np.int32)
    lum = img[..., :3].astype(np.int32).mean(axis=2)
    m = ((a > 160) & (lum > 150)).astype(np.uint8)
    pen = TTGlyphPen(None)
    cs, hier = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    for c in cs:
        if cv2.contourArea(c) < 12: continue
        pts = cv2.approxPolyDP(c, 1.2, True)[:, 0, :].astype(float)
        if len(pts) < 3: continue
        xy = [(round((x - ox) * u), round((by - y) * u)) for x, y in pts]
        # findContours gives outer rings one way round and holes the other; TrueType wants outer rings clockwise (y up):
        # cv2's outer rings are clockwise in y-down, so counter-clockwise once flipped: reverse every ring
        xy = xy[::-1]
        pen.moveTo(xy[0])
        for q in xy[1:]: pen.lineTo(q)
        pen.closePath()
    # and two specks, at the picture's corners, so the outline's box is the picture's: WebKit (CoreText, and Chrome on the
    # Mac through it) draws an sbix picture from that box's corner, adding the picture's own offset to it, and clips it to
    # the box. So the offsets in the sbix table stay 0 and the box alone places the picture.
    H, W = img.shape[:2]
    for x, y in ((-ox * u, (by - H) * u), ((W - ox) * u, by * u)):
        x, y = round(x), round(y)
        pen.moveTo((x, y)); pen.lineTo((x + 1, y)); pen.lineTo((x, y + 1)); pen.closePath()
    return pen.glyph()


def build(P):
    L = layout(P)
    u = UPM / EM_PX
    order = ['.notdef', 'space'] + list(L)
    cmap = {0x20: 'space'}
    for name, g in L.items():
        for ch in g['chars']: cmap[ord(ch)] = name
    for name, chars in ALSO.items():
        for ch in chars: cmap[ord(ch)] = name
    glyphs = {'.notdef': TTGlyphPen(None).glyph(), 'space': TTGlyphPen(None).glyph()}
    metrics = {'.notdef': (round(SPACE * UPM), 0), 'space': (round(SPACE * UPM), 0)}
    sbix = newTable('sbix'); sbix.version, sbix.flags, sbix.strikes = 1, 1, {}
    for ppem in STRIKES: sbix.strikes[ppem] = Strike(ppem=ppem, resolution=72)
    for name, g in L.items():
        glyphs[name] = outline(np.array(scaled(g['img'], g['s'])), g['ox'], g['by'], u)
        glyphs[name].recalcBounds(None)
        metrics[name] = (round(g['adv'] * u), glyphs[name].xMin)
        for ppem in STRIKES:
            im = scaled(g['img'], g['s'] * ppem / EM_PX)
            sbix.strikes[ppem].glyphs[name] = SbixGlyph(glyphName=name, graphicType='png ', imageData=png(im),
                                                        originOffsetX=0, originOffsetY=0)   # (see outline())
    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    a, d = round(ASC * UPM), round(DESC * UPM)
    fb.setupHorizontalHeader(ascent=a, descent=-d, lineGap=0)
    ymax = max(getattr(g, 'yMax', 0) for g in glyphs.values()); ymin = min(getattr(g, 'yMin', 0) for g in glyphs.values())
    fb.setupOS2(sTypoAscender=a, sTypoDescender=-d, sTypoLineGap=0, usWinAscent=max(a, ymax + 200),
                usWinDescent=max(d, -ymin + 200), sCapHeight=round(CAP_PX * u), sxHeight=round(CAP_PX * u),
                fsSelection=0x40 | 0x80, achVendID='BCHM', usWeightClass=400, version=4)
    fb.setupNameTable({'familyName': 'Drip', 'styleName': 'Regular', 'uniqueFontIdentifier': 'Bad Chemistry: Drip',
                       'fullName': 'Drip', 'psName': 'Drip-Regular', 'version': 'Version 1.000',
                       'copyright': "Bad Chemistry's drip lettering, from the owner's alphabet"})
    fb.setupPost()
    fb.setupMaxp()
    fb.font['sbix'] = sbix
    return fb.font, L


def embed(font, css_path):
    b = io.BytesIO(); font.flavor = 'woff2'; font.save(b); data = b.getvalue(); font.flavor = None
    css = open(css_path, encoding='utf-8').read()
    # every weight is this one face: no faked bold on the pictures
    face = ("@font-face{font-family:'Drip';font-weight:100 900;font-display:block;src:url(data:font/woff2;base64,"
            + base64.b64encode(data).decode() + ")}")
    pat = r"@font-face\{font-family:'Drip';[^}]*\}"
    if re.search(pat, css): css = re.sub(pat, lambda m: face, css, count=1)
    else:
        i = css.index('@font-face')
        css = css[:i] + face + '\n' + css[i:]
    open(css_path, 'w', encoding='utf-8').write(css)
    print(f'{css_path}: Drip, {len(data)} bytes of woff2 ({len(data) * 4 // 3 // 1024} KB as text)')


def sheet(L, path):
    """Every glyph on its line, as the font sets them: for checking the cut by eye."""
    from PIL import ImageDraw
    W, H = 1700, 1500
    out = Image.new('RGBA', (W, H), (36, 20, 54, 255))
    dr = ImageDraw.Draw(out)
    x, base = 40, 220
    for name, g in L.items():
        if x + g['adv'] > W - 60: x, base = 40, base + 210
        if x == 40: dr.line([(20, base), (W - 20, base)], fill=(90, 200, 255, 255))
        out.alpha_composite(scaled(g['img'], g['s']), (round(x - g['ox']), round(base - g['by'])))
        x += g['adv'] + 24
    out.convert('RGB').save(path)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('alphabet'); ap.add_argument('--css'); ap.add_argument('--ttf'); ap.add_argument('--sheet')
    o = ap.parse_args()
    P = cut(o.alphabet)
    font, L = build(P)
    if o.ttf: font.save(o.ttf); print(o.ttf, 'written')
    if o.sheet: sheet(L, o.sheet)
    if o.css: embed(font, o.css)
