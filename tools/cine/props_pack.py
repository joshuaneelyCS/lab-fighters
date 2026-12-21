# Puts the films' real things (js/cine-props.js) where the game looks for them, after tools/cine/guitar.py or flask.py (which say what each file is):
#   ~/.venv/bin/python tools/cine/props_pack.py guitar|flask <their out dir>      (needs Pillow)
# guitar  js/guitar-model.js: the points (where: 3 shorts, 1 = 32767; which way it faces: 3 signed bytes and a spare; its place on the pictures: 2 shorts), three pictures
# flask   js/flask-model.js: its outline, and its scale as a picture and where on it that goes (angles from +x, heights)
import base64, io, json, os, struct, sys
from PIL import Image, ImageFilter
WHAT, SRC = sys.argv[1:3]; ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); b64 = lambda b: base64.b64encode(b).decode(); at = lambda n: os.path.join(SRC, n)
def webp(im, q): b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6); print('  picture', im.size, len(b.getvalue())); return 'data:image/webp;base64,' + b64(b.getvalue())
def put(f, name, says, out): js = f"// {says} Don't edit by hand.\nwindow.{name} = " + json.dumps(out, separators=(',', ':')) + ';\n'; open(os.path.join(ROOT, 'js', f), 'w').write(js); print('js/' + f, len(js), 'bytes')
if WHAT == 'guitar':
    J = json.load(open(at('guitar.json'))); v = bytearray(); T = [i for t in J['t'] for i in t]; assert len(J['p']) < 65536 and max(abs(c) for p in J['p'] for c in p) <= 1
    for p, n, uv in zip(J['p'], J['n'], J['uv']): v += struct.pack('<3h3bx2H', *(round(c * 32767) for c in p), *(round(max(-1, min(1, c)) * 127) for c in n), *(round(max(0, min(1, c)) * 65535) for c in uv))
    pic = lambda n, s, q: webp(Image.open(at(n + '.png')).convert('RGB').resize((s, s), Image.LANCZOS), q)
    put('guitar-model.js', 'LFGuitarModel', 'The Punk\'s guitar (js/cine-props.js draws it): the owner\'s Meshy "Crimson Electric Guitar", made light by tools/cine/guitar.py and props_pack.py.',
        {'n': len(T), 'stride': 14 + 0, 'v': b64(bytes(v)), 't': b64(struct.pack(f'<{len(T)}H', *T)), 'pics': {'col': pic('col', 1024, 86), 'nrm': pic('nrm', 512, 86), 'mat': pic('mat', 512, 80)}})
else:
    J = json.load(open(at('flask.json'))); im = Image.open(at('marks.png')).convert('L'); w = 512; im = im.resize((im.width * 3, im.height * 3), Image.BICUBIC).filter(ImageFilter.GaussianBlur(2.6)).point(lambda v: max(0, min(255, int((v - 95) * 3.4)))).resize((w, w), Image.LANCZOS)
    im.save(at('marks512.png')); put('flask-model.js', 'LFFlaskModel', 'The flask of Experiment Gone Right (js/cine-props.js draws it): the outline and the scale of the owner\'s Meshy "Green Chemistry Flask", read off by tools/cine/flask.py and props_pack.py.', {'prof': J['prof'], 'at': J['at'], 'marks': webp(im.convert('RGB'), 88)})
