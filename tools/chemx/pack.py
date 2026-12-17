# Puts the barrel of Chemical X where the game looks for it (after tools/chemx/barrel.py, which says what each file is):
#   ~/.venv/bin/python tools/chemx/pack.py <barrel.py's out dir> [pics|model|all]      (needs Pillow)
# pics    index.html's i-chemx symbol (the little icon: the barrel with the menus' dark outline) and media/present/chem-x.webp (the results)
# model   js/chemx-model.js (the points) and media/chemx/nrm.webp, mat.webp (its surface)
import base64, io, json, os, re, struct, sys
from PIL import Image, ImageChops, ImageFilter
SRC = sys.argv[1]; WHAT = sys.argv[2] if len(sys.argv) > 2 else 'all'; ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); at = lambda *p: os.path.join(ROOT, *p)
def webp(im, q, **k): b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6, **k); return b.getvalue()
def fit(im, h, pad): im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()); w = round(im.width * h / im.height); o = Image.new('RGBA', (w + 2 * pad, h + 2 * pad)); o.paste(im.resize((w, h), Image.LANCZOS), (pad, pad)); return o
def outline(im, r, col=(4, 20, 27)):                          # a dark line round it, r wide
    a = im.getchannel('A'); d = a
    for _ in range(r): d = ImageChops.lighter(d, d.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.45)))
    o = Image.new('RGBA', im.size, col + (0,)); o.putalpha(d); return Image.alpha_composite(o, im)
if WHAT in ('pics', 'all'):
    ic = outline(fit(Image.open(os.path.join(SRC, 'icon.png')).convert('RGBA'), 208, 8), 6); b = webp(ic, 88, alpha_quality=95)
    f = at('index.html'); s = open(f, encoding='utf8', newline='').read()
    new = f'<symbol id="i-chemx" viewBox="0 0 {ic.width} {ic.height}"><image href="data:image/webp;base64,{base64.b64encode(b).decode()}" width="{ic.width}" height="{ic.height}"/></symbol>'
    s, n = re.subn(r'<symbol id="i-chemx"[\s\S]*?</symbol>', lambda m: new, s); assert n == 1, 'index.html: no i-chemx'
    open(f, 'w', encoding='utf8', newline='').write(s); print('i-chemx', ic.size, len(b), 'bytes')
    p = fit(Image.open(os.path.join(SRC, 'pic.png')).convert('RGBA'), 420, 4); b = webp(p, 90, alpha_quality=95); os.makedirs(at('media/present'), exist_ok=True); open(at('media/present/chem-x.webp'), 'wb').write(b); print('chem-x.webp', p.size, len(b), 'bytes')
if WHAT in ('model', 'all'):
    J = json.load(open(os.path.join(SRC, 'barrel.json'))); out = {}; os.makedirs(at('media/chemx'), exist_ok=True)
    for k, p in J['parts'].items():                             # a point: where (3 shorts, 1 = 32767), which way it faces (3 signed bytes), what it is (a byte), its place on the textures (2 shorts)
        v = bytearray()
        for a, n, uv, m in zip(p['p'], p['n'], p['uv'], p['m']): v += struct.pack('<3h3bB2H', *(round(max(-1, min(1, c)) * 32767) for c in a), *(round(max(-1, min(1, c)) * 127) for c in n), m, *(round(max(0, min(1, c)) * 65535) for c in uv))
        t = [i for q in p['t'] for i in q]; assert max(t) < 65536; out[k] = {'n': len(t), 'v': base64.b64encode(bytes(v)).decode(), 't': base64.b64encode(struct.pack(f'<{len(t)}H', *t)).decode()}
    js = "// The barrel of Chemical X for the pour on Home (js/ui/pour.js): made by tools/chemx (barrel.py, pack.py) from the owner's Meshy model. Don't edit by hand.\nwindow.LFChemX = " + json.dumps({'mouth': J['mouth'], 'lip': J['lip'], 'floor': J['floor'], 'cut': J['cut'], 'parts': out}, separators=(',', ':')) + ';\n'
    open(at('js/chemx-model.js'), 'w').write(js); print('js/chemx-model.js', len(js))
    for n, q in (('nrm', 90), ('mat', 84)): b = webp(Image.open(os.path.join(SRC, n + '.png')).convert('RGB'), q); open(at('media/chemx', n + '.webp'), 'wb').write(b); print(n, len(b))
