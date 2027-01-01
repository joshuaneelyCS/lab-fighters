# The researcher badge at the top of Home (js/ui/hub.js): a hard ID card that hangs by a steel snap from the bar of balances, modelled anew after
# the owner's Meshy "Paint Splattered Clipboard Banner" (its outline, the hump with its slot, the strap and its stud) with clean edges,
# and in the game's colours: pearl, deep violet, and the violet and lime of the logo.
# One for each lab clearance, each a step up from the one before (looks.py). For clearance n:
#   python tools/home_badge/print.py <work> n                                                  what is printed on it
#   Blender -b --factory-startup -P tools/home_badge/badge.py -- <work> n [samples]            badge.png (headless, seconds)
#   python tools/home_badge/pack.py <work> n                                                   media/home/badge.webp, badge-2.webp ... badge-10.webp
# Units: 1 = 1 px of the badge at its drawn size (U of them to a Blender unit); x from its left edge, z up from its foot. Straight on, with
# no perspective, so the page knows where everything on it is: your robot goes in WINDOW, your name between the logo and the tape.
import bpy, bmesh, math, sys, os
from mathutils import Vector
arg = sys.argv[sys.argv.index('--') + 1:]; OUT = arg[0]; N = int(arg[1]) if len(arg) > 1 else 1; SPP = int(arg[2]) if len(arg) > 2 else 200
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from looks import look, LINE
LK = look(N); DARK = LK['face'] == 'dark'
U, PX = 20.0, 6                                                    # (PX: pixels rendered for each unit)
W, H, HUMP = 236, 66, 10.5                                         # the card, and how far its hump stands over it
WINDOW = (8, 8, 55, 58)                                            # the photo: x0, z0, x1, z1
PIC = (-8, -8, W + 8, H + 36)                                      # the picture's box (pack.py and the page know it too)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SPP; cy.use_denoising = True; cy.max_bounces = 6; cy.sample_clamp_indirect = 4
pr = bpy.context.preferences.addons['cycles'].preferences
try:
    pr.compute_device_type = 'METAL'; pr.get_devices()
    for d in pr.devices: d.use = True
    cy.device = 'GPU'
except Exception: cy.device = 'CPU'
sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '16'
lin = lambda c: tuple((v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in c)
hexc = lambda s: lin(tuple(int(s[i:i + 2], 16) / 255 for i in (1, 3, 5)))

# ---------- what it is made of ----------
def mat(name, col, metal=0.0, rough=0.35, coat=0.0, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough
    b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = 0.12
    if emit: b.inputs['Emission Color'].default_value = (*col, 1); b.inputs['Emission Strength'].default_value = emit
    return m
def shade(m, lo, hi, z0, z1, x=0.0):                               # lighter toward its top (and, x, its left)
    nt = m.node_tree; N, L = nt.nodes, nt.links; g = N.new('ShaderNodeNewGeometry'); s = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], s.inputs[0]); r = N.new('ShaderNodeMapRange'); L.new(s.outputs[2], r.inputs[0])
    r.inputs[1].default_value = z0 / U; r.inputs[2].default_value = z1 / U; mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; L.new(r.outputs[0], mx.inputs[0]); mx.inputs[6].default_value = (*lo, 1); mx.inputs[7].default_value = (*hi, 1)
    L.new(mx.outputs[2], N['Principled BSDF'].inputs['Base Color']); return mx
def holo(m, z=.9):                                                 # a mirror with every colour in it, faintly: they run across it, and turn with its slopes
    nt = m.node_tree; N_, L = nt.nodes, nt.links; g = N_.new('ShaderNodeNewGeometry'); s = N_.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], s.inputs[0]); q = N_.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Normal'], q.inputs[0])
    def op(k, a, b, c=None):
        o = N_.new('ShaderNodeMath'); o.operation = k
        for i, v in enumerate((a, b, c)):
            if v is None: continue
            if isinstance(v, (int, float)): o.inputs[i].default_value = v
            else: L.new(v, o.inputs[i])
        return o.outputs[0]
    t = op('FRACT', op('ADD', op('MULTIPLY', op('ADD', s.outputs[0], op('MULTIPLY', s.outputs[2], z)), .17), op('MULTIPLY', op('ADD', q.outputs[0], q.outputs[2]), .22)), 0); r = N_.new('ShaderNodeValToRGB'); L.new(t, r.inputs[0]); e = r.color_ramp.elements
    for i, (p, c) in enumerate([(0, '#eef4ff'), (.16, '#3fd2ff'), (.34, '#7f6bff'), (.52, '#ff62cf'), (.68, '#ffd45e'), (.84, '#52f5b4'), (1, '#eef4ff')]): el = e[0] if i == 0 else e[len(e) - 1] if i == 6 else e.new(p); el.position = p; el.color = (*hexc(c), 1)
    L.new(r.outputs[0], N_['Principled BSDF'].inputs['Base Color']); return m
def sheen(m, col, f=1.9):                                          # a metal that has a room to mirror: broad bands of light and dark lie aslant across it
    nt = m.node_tree; N_, L = nt.nodes, nt.links; g = N_.new('ShaderNodeNewGeometry'); d = N_.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; L.new(g.outputs['Position'], d.inputs[0]); d.inputs[1].default_value = (f, 0, f * 1.3)
    s = N_.new('ShaderNodeMath'); s.operation = 'SINE'; L.new(d.outputs['Value'], s.inputs[0]); r = N_.new('ShaderNodeMapRange'); L.new(s.outputs[0], r.inputs[0]); r.inputs[1].default_value = -1; r.interpolation_type = 'SMOOTHSTEP'
    mx = N_.new('ShaderNodeMix'); mx.data_type = 'RGBA'; L.new(r.outputs[0], mx.inputs[0]); mx.inputs[6].default_value = (*(v * .52 for v in col), 1); mx.inputs[7].default_value = (*(min(1, v * 1.12 + .05) for v in col), 1); L.new(mx.outputs[2], N_['Principled BSDF'].inputs['Base Color']); return m
FRAME = mat('frame', hexc('#1d1548'), 0.25, 0.30, 0.45) if N == 1 else holo(mat('frame', (1, 1, 1), 1.0, 0.16)) if LK['rim'] == 'holo' else sheen(mat('frame', hexc(LK['rim']), LK['metal'], 0.24, 0.5), hexc(LK['rim']), .8)
BEZEL = FRAME if N < 4 else mat('bezel', hexc('#0b0a16'), 0.6, 0.25, 0.4)
WARE = {None: None, 'steel': lambda: sheen(mat('ware', (1, 1, 1), 1.0, 0.20), (0.74, 0.78, 0.86)), 'gold': lambda: sheen(mat('ware', (1, 1, 1), 1.0, 0.20), hexc('#ffbe3d')), 'holo': lambda: holo(mat('ware', (1, 1, 1), 1.0, 0.12), -1.3)}[LK['ware']]; WARE = WARE and WARE()
LIGHT = mat('light', hexc(LK['c']), 0, .5, 0, 1.05) if LK['line'] else None
if LIGHT: LIGHT.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0, 0, 0, 1)     # (only its own light: the lamps would turn its colour)
BACK = mat('back', hexc('#0d0a22'), 0.1, 0.45)
STEEL = mat('steel', (0.62, 0.66, 0.74), 1.0, 0.22)
GUN = mat('gun', (0.10, 0.105, 0.16), 0.9, 0.32, 0.2)
PHOTO = mat('photo', hexc('#4a2fb4'), 0, 0.5, 0, 0.0); shade(PHOTO, *((hexc('#8f5dff'), hexc('#2a1a72')) if N == 1 else (tuple(v * .80 for v in hexc(LK['c'])), tuple(v * .10 + .004 for v in hexc(LK['c'])))), WINDOW[1], WINDOW[3])
FACE = mat('face', hexc('#eef1fb'), 0.0, 0.34, 0.5 if DARK else 0.15); base = shade(FACE, *((hexc('#0c0b17'), hexc('#2b2a3f')) if DARK else (hexc('#d3d9ee'), hexc('#f7f9ff'))), 0, H * .9)
def printed(m, under):                                             # the print on it, and the paint: glossier than the card, and a little thick
    nt = m.node_tree; N, L = nt.nodes, nt.links; b = N['Principled BSDF']; tc = N.new('ShaderNodeNewGeometry'); mp = N.new('ShaderNodeVectorMath'); mp.operation = 'MULTIPLY'; L.new(tc.outputs['Position'], mp.inputs[0]); mp.inputs[1].default_value = (U / W, 0, U / H)
    sp = N.new('ShaderNodeSeparateXYZ'); L.new(mp.outputs[0], sp.inputs[0]); cb = N.new('ShaderNodeCombineXYZ'); L.new(sp.outputs[0], cb.inputs[0]); L.new(sp.outputs[2], cb.inputs[1])
    def im(f, raw):
        t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(OUT, f)); t.extension = 'CLIP'; t.interpolation = 'Cubic'; L.new(cb.outputs[0], t.inputs[0])
        if raw: t.image.colorspace_settings.name = 'Non-Color'
        return t
    p, q = im('print.png', False), im('paint.png', True); p.image.alpha_mode = 'CHANNEL_PACKED'
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'; L.new(p.outputs[1], mx.inputs[0]); L.new(under.outputs[2], mx.inputs[6]); L.new(p.outputs[0], mx.inputs[7]); L.new(mx.outputs[2], b.inputs['Base Color'])
    r = N.new('ShaderNodeMapRange'); L.new(q.outputs[0], r.inputs[0]); r.inputs[3].default_value = 0.34; r.inputs[4].default_value = 0.16; L.new(r.outputs[0], b.inputs['Roughness'])
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.55; bp.inputs['Distance'].default_value = 0.045; L.new(q.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
printed(FACE, base)

# ---------- its shapes ----------
def rounded(pts, n=20):                                            # a closed outline: (x, z, how round that corner is)
    out = []
    for i, (x, z, r) in enumerate(pts):
        p, a, b = Vector((x, z)), Vector(pts[i - 1][:2]), Vector(pts[(i + 1) % len(pts)][:2]); u, v = (a - p).normalized(), (b - p).normalized(); half = math.acos(max(-1, min(1, u.dot(v)))) / 2
        if r <= 0 or abs(half - math.pi / 2) < 1e-4: out.append(p); continue
        t = r / math.tan(half); c = p + (u + v).normalized() * (r / math.sin(half)); s, e = p + u * t - c, p + v * t - c; a0 = math.atan2(s.y, s.x); d = (math.atan2(e.y, e.x) - a0 + math.pi) % (2 * math.pi) - math.pi
        for k in range(n + 1): w = a0 + d * k / n; out.append(c + Vector((math.cos(w), math.sin(w))) * r)
    return out
def rect(x0, z0, x1, z1, r): return [(x0, z0, r), (x1, z0, r), (x1, z1, r), (x0, z1, r)]
def plate(loops, y, thick, bevel, m, inset=0.0, name='plate'):     # cut from a sheet: its front is at y (toward you: smaller), its edges rounded; loops: the outline, and the holes in it
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = max(thick / 2 - bevel, 0.01) / U; cu.bevel_depth = bevel / U; cu.bevel_resolution = 6; cu.offset = -(bevel + inset) / U
    for k, l in enumerate(loops):
        if k and inset: l = grown(l, -inset)                       # (the offset draws a hole out as it draws the outline in)
        pts = rounded(l) if len(l[0]) == 3 else [Vector(p) for p in l]; area = sum(a.x * b.y - b.x * a.y for a, b in zip(pts, pts[1:] + pts[:1]))
        if (area > 0) != (k == 0): pts = pts[::-1]
        s = cu.splines.new('POLY'); s.points.add(len(pts) - 1); s.use_cyclic_u = True
        for q, p in zip(s.points, pts): q.co = (p.x / U, p.y / U, 0, 1)
    o = bpy.data.objects.new(name, cu); sc.collection.objects.link(o); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (0, (y + thick / 2) / U, 0)
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.convert(target='MESH'); o.data.materials.clear(); o.data.materials.append(m); bpy.ops.object.shade_smooth_by_angle(angle=0.6); o.select_set(False); return o
def stud(x, z, prof, m, n=128):                                    # turned on a lathe, facing you: [(radius, y)...]
    bm = bmesh.new(); rows = [[bm.verts.new(((x + r * math.cos(2 * math.pi * i / n)) / U, y / U, (z + r * math.sin(2 * math.pi * i / n)) / U)) for i in range(n)] for r, y in prof]
    for a, b in zip(rows, rows[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    bm.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('stud'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('stud', me); sc.collection.objects.link(o); me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=0.7); o.select_set(False); return o
def grown(l, d):                                                   # a rectangle let out by d
    x0, z0, x1, z1 = l[0][0], l[0][1], l[2][0], l[2][1]; return rect(x0 - d, z0 - d, x1 + d, z1 + d, l[0][2] + d)
C, T = W / 2, H + HUMP
CARD = [(0, 0, 12), (W, 0, 12), (W, H, 12), (C + 52, H, 12), (C + 36, T, 11), (C - 36, T, 11), (C - 52, H, 12), (0, H, 12)]
SLOT = rect(C - 22, H + .6, C + 22, H + 6.2, 2.75)
WIN = rect(*WINDOW, 5)
plate([CARD, SLOT], 0, 9, 2.4, FRAME, name='frame')                                     # the dark card
plate([rect(0, 0, W, H, 12), grown(WIN, 1.4)], -2.6, 5, 1.15, FACE, 3.0, 'face')       # and the pearl face on it, the dark left as a rim all round
plate([grown(SLOT, 1.5), SLOT], -3.4, 4, 0.8, STEEL, name='eyelet')
def flip(l, x=False, z=False):                                     # the same piece on the other side, or at the top
    l = [(W - a if x else a, H - b if z else b, r) for a, b, r in l]; return l
def rivet(x, z, r, y): stud(x, z, [(r, y + .6), (r, y)] + [(r * math.cos(a), y - r * .55 * math.sin(a)) for a in [k * math.pi / 2 / 8 for k in range(1, 8)]], STEEL if LK['ware'] == 'gold' else WARE, 48)
if LK['line']: a, b = LINE; plate([rect(a, a, W - a, H - a, 12 - a), rect(a + b, a + b, W - a - b, H - a - b, 12 - a - b)], -3.9, 1.4, .5, LIGHT, name='line')
if LK['guards']:                                                   # on its corners: an angle of metal with a rivet on each arm
    G = [(-1.8, -1.8, 13.4), (27, -1.8, 1.0), (22.6, 4.6, 1.0), (10.5, 4.6, 5.0), (4.6, 10.5, 5.0), (4.6, 20.6, 1.0), (-1.8, 25, 1.0)]
    for x in (False, True):
        for z in (False, True): plate([flip(G, x, z)], -5.4, 11, 0.9, WARE, name='guard'); [rivet(*flip([(*p, 0)], x, z)[0][:2], 1.15, -5.4) for p in ((18.5, 1.5), (1.5, 16.8))]
if LK['lugs']:                                                     # on its sides, a clamp with a slit of the light
    G = [(-5.6, 25.5, 1.6), (3.4, 23.5, 1.0), (3.4, 42.5, 1.0), (-5.6, 40.5, 1.6)]; S = rect(-3.1, 28.6, -1.3, 37.4, .85)
    for x in (False, True): plate([flip(G, x), flip(S, x)], -5.0, 9, 0.8, WARE, name='lug'); plate([flip(grown(S, .5), x)], -2.6, 1, .2, LIGHT, name='lug light')
if LK['fins']:                                                     # on its shoulders, rising to the hump, each with its light
    G = [(17, H - 2.2, 1.0), (63.5, H - 2.2, 1.0), (68, H + 2.4, 1.0), (62, H + 4.6, 1.4), (31, H + 4.6, 2.4), (23, H + 1.6, 1.4)]; S = [(34, H + 1.0, .7), (57, H + 1.0, .7), (59, H + 2.5, .7), (36, H + 2.5, .7)]
    for x in (False, True): plate([flip(G, x), flip(S, x)], -5.0, 9, 0.8, WARE, name='fin'); plate([flip(rect(32, H + .4, 61, H + 3.1, .8), x)], -2.4, 1, .2, LIGHT, name='fin light')
    if LK['fins'] > 1:                                             # the second step: blades behind them
        B = [(28, H + 1, .8), (60, H + 1, .8), (74, H + 11.6, .8), (52, H + 8.4, 1.4)]
        for x in (False, True): plate([flip(B, x)], 1.2, 4, 0.9, WARE, name='blade')
plate([grown(WIN, 1.5), WIN], -3.6, 4, 0.85, BEZEL, name='bezel'); plate([grown(WIN, 1.0)], -0.6, 1, 0.1, PHOTO, name='photo')
STRAP = [(C - 8.2, H - 2.4, 3.2), (C + 8.2, H - 2.4, 3.2), (C + 8.2, H + 60, 1), (C - 8.2, H + 60, 1)]
plate([STRAP], -6.2, 3.2, 0.9, GUN, name='strap'); plate([STRAP], 8, 3.2, 0.9, GUN, name='strap behind')
stud(C, H + 3.4, [(5.6, -5.9), (5.6, -7.0), (5.1, -7.5), (4.5, -7.5), (4.2, -7.2)], GUN)
stud(C, H + 3.4, [(4.3, -6.6), (4.3, -7.4)] + [(4.3 * math.cos(a), -7.4 - 2.5 * math.sin(a)) for a in [k * math.pi / 2 / 14 for k in range(1, 14)]], STEEL)

# ---------- the light: the lab's, as on Home ----------
def area(p, size, col, e, aim, tall=None):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.color = col; l.size = size / U
    if tall: l.shape = 'RECTANGLE'; l.size_y = tall / U
    o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = Vector(p) / U; o.rotation_euler = (Vector(aim) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False
wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; bg = wd.node_tree.nodes['Background']; bg.inputs[0].default_value = (0.80, 0.85, 1.0, 1); bg.inputs[1].default_value = 0.50
area((C - 120, -330, H + 240), 220, (1.0, 0.985, 0.96), 2300, (C - 10, 0, H / 2), 160)             # the key, high on the left
area((C + 60, -120, H + 150), 300, (0.86, 0.92, 1.0), 380, (C, 0, H / 2), 40)                        # a strip along the top: the edges' light
area((C + 230, -160, 10), 60, (0.35, 0.82, 1.0), 190, (C + 60, 0, H / 2), 220)                      # the wall's cyan, on the right
area((C, -150, -130), 260, (0.66, 0.45, 1.0), 170, (C, 0, H / 2), 60)                                # the floor's violet, from below

x0, z0, x1, z1 = PIC; w, h = x1 - x0, z1 - z0; c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = max(w, h) / U; o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); sc.camera = o
o.location = ((x0 + x1) / 2 / U, -40, (z0 + z1) / 2 / U); o.rotation_euler = (math.pi / 2, 0, 0); sc.render.resolution_x, sc.render.resolution_y = round(w * PX), round(h * PX)
sc.render.filepath = os.path.join(OUT, 'badge.png'); bpy.ops.render.render(write_still=True)
