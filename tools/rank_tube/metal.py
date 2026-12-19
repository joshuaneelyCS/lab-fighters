# The rank flask's metal (js/ui/ranktube.js): its cap, modelled here after the stepped caps of the owner's Meshy "Cyan Calibration
# Tube", and the clamp that holds it, on an arm that comes out of the left wall. The rest is glass, and the game draws that live.
# And the showcase over it, where a barrel of Chemical X stands, how much you have on the plaque under it: a glass case on an arm of its own.
#   Blender -b --factory-startup -P tools/rank_tube/metal.py -- <out dir> [samples] [cap,clamp,case] [x_barrel.blend]      (headless, on the CPU, seconds)
# Seen by the home painting's own camera, almost straight on. Each is rendered three times: in the lab's light, and lit only by the
# liquid and by the rings of light (both white: the game gives them the liquid's colour). tools/rank_tube/pack.py puts them together.
# Units: 1 = a pixel of the home painting (U of them to a Blender unit); x from the glass's axis, z up from where the glass starts.
import bpy, bmesh, math, sys, os
from mathutils import Vector
arg = sys.argv[sys.argv.index('--') + 1:]; OUT = arg[0]; SPP = int(arg[1]) if len(arg) > 1 else 160
WHAT = arg[2].split(',') if len(arg) > 2 else ['cap', 'clamp', 'case']; BARREL = os.path.abspath(arg[3] if len(arg) > 3 else 'source_assets/chemx/x_barrel.blend')      # (the owner's Meshy model)
U, F, HORIZON, PX = 20.0, 2024.0, 583.6, 4.0                       # (PX: pixels rendered for each of the painting's)
R = 44.0                                                           # the glass
YABS = 650.0                                                       # where in the painting the glass starts, about
WIN = {'cap': (-58, -56, 58, 12), 'clamp': (-240, 0, 92, 60), 'case': (-300, -178, 100, 8)}      # each picture's box: x, y from there (y down); the case's from the foot of its plaque, which the game hangs where there is room

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = SPP; cy.use_denoising = True; cy.max_bounces = 6; cy.sample_clamp_indirect = 4
sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '16'

# ---------- what it is made of ----------
def mat(name, col, metal, rough, wear=0.0, grain=0.05, deep=False):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes, nt.links; b = N['Principled BSDF']
    b.inputs['Metallic'].default_value = metal
    def node(t, **k):
        n = N.new(t)
        for a, v in k.items(): setattr(n, a, v)
        return n
    def math_(op, a, b_=None, clamp=False):
        n = node('ShaderNodeMath', operation=op, use_clamp=clamp)
        for i, v in enumerate((a, b_)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: L.new(v, n.inputs[i])
        return n.outputs[0]
    geo = node('ShaderNodeNewGeometry'); tc = node('ShaderNodeTexCoord')
    n1 = node('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 1.7; n1.inputs['Detail'].default_value = 8; L.new(tc.outputs['Object'], n1.inputs['Vector'])
    n2 = node('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 14; n2.inputs['Detail'].default_value = 6; L.new(tc.outputs['Object'], n2.inputs['Vector'])
    base = node('ShaderNodeRGB'); base.outputs[0].default_value = (*col, 1); c = base.outputs[0]
    if wear:                                                       # its edges rubbed bright
        bv = node('ShaderNodeBevel', samples=6); bv.inputs['Radius'].default_value = 1.5 / U
        d = node('ShaderNodeVectorMath', operation='DOT_PRODUCT'); L.new(bv.outputs[0], d.inputs[0]); L.new(geo.outputs['Normal'], d.inputs[1])
        w = math_('MULTIPLY', math_('SUBTRACT', 1.0, d.outputs['Value']), 9.0); w = math_('MULTIPLY', math_('SUBTRACT', math_('ADD', w, math_('MULTIPLY', n2.outputs[0], 0.5)), 0.42), 2.2 * wear, True)
        mx = node('ShaderNodeMix', data_type='RGBA'); L.new(w, mx.inputs[0]); L.new(c, mx.inputs[6]); mx.inputs[7].default_value = (0.62, 0.66, 0.72, 1); c = mx.outputs[2]
        mt = node('ShaderNodeMix', data_type='FLOAT'); L.new(w, mt.inputs[0]); mt.inputs[2].default_value = metal; mt.inputs[3].default_value = 1.0; L.new(mt.outputs[0], b.inputs['Metallic'])
    if deep:                                                       # dark in its corners, and lighter toward its top: the clamp's flat sides have shape at a phone's size
        ao = node('ShaderNodeAmbientOcclusion', samples=12); ao.inputs['Distance'].default_value = 7 / U
        at = node('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Position'], at.inputs[0]); up = node('ShaderNodeMapRange'); L.new(at.outputs[2], up.inputs[0]); up.inputs[1].default_value = -55 / U; up.inputs[2].default_value = -3 / U; up.inputs[3].default_value = 0.34; up.inputs[4].default_value = 1.3
        by = math_('MULTIPLY', math_('POWER', ao.outputs['AO'], 1.8), up.outputs[0]); v = node('ShaderNodeVectorMath', operation='SCALE'); L.new(c, v.inputs[0]); L.new(by, v.inputs[3]); c = v.outputs[0]
    L.new(c, b.inputs['Base Color'])
    L.new(math_('ADD', rough - 0.10, math_('MULTIPLY', n1.outputs[0], 0.20)), b.inputs['Roughness'])
    bp = node('ShaderNodeBump'); bp.inputs['Strength'].default_value = grain; bp.inputs['Distance'].default_value = 0.02; L.new(n2.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    return m
GUN = mat('gun', (0.20, 0.225, 0.28), 0.88, 0.36, wear=0.8)
DARK = mat('dark', (0.060, 0.066, 0.085), 0.6, 0.42, wear=0.55)
STEEL = mat('steel', (0.56, 0.60, 0.66), 1.0, 0.27, grain=0.03)
RUB = mat('rubber', (0.012, 0.012, 0.015), 0.0, 0.62)
PAINT = mat('paint', (1.0, 0.30, 0.004), 0.0, 0.30, wear=0.35, deep=True); PAINT.node_tree.nodes['Principled BSDF'].inputs['Emission Color'].default_value = (1.0, 0.24, 0.0, 1)
SCREEN = mat('screen', (0.006, 0.009, 0.028), 0.0, 0.16, grain=0.0)
CAST = mat('cast', (0.33, 0.37, 0.46), 0.80, 0.33, wear=1.2, deep=True)            # the clamp's: lighter, as most of it is flat and faces you
PIT = mat('pit', (0.085, 0.095, 0.125), 0.5, 0.40, wear=0.8, deep=True)

# ---------- its shapes ----------
def put(bm, name, m, smooth=0.6):
    me = bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=smooth); o.select_set(False); return o
def ring(prof, m, n=256, hollow=False):             # turned on a lathe: [(radius, z)...], its ends closed, or hollow: a hoop (the last joined to the first)
    bm = bmesh.new(); rows = []
    for r, z in prof: rows.append([bm.verts.new((r * math.sin(2 * math.pi * i / n) / U, -r * math.cos(2 * math.pi * i / n) / U, z / U)) for i in range(n)])
    for a, b in zip(rows, rows[1:] + rows[:1] if hollow else rows[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    if not hollow:
        for row in (rows[0], rows[-1]): bm.faces.new(row)
    return put(bm, 'ring', m)
def block(x, y, z, m, bevel=1.5, turn=0):           # a box from (x0, x1), (y0, y1), (z0, z1), its edges rounded; turn: that far round the glass (degrees, to the right)
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector(((x[0] if v.co.x < 0 else x[1]) / U, (y[0] if v.co.y < 0 else y[1]) / U, (z[0] if v.co.z < 0 else z[1]) / U))
    bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel / U, segments=3, affect='EDGES', profile=0.6); o = put(bm, 'block', m); o.rotation_euler.z = math.radians(turn); return o
def rod(a, b, r, m, n=48, bevel=1.0, grip=0):       # a round bar from a to b; grip: flutes round it, that many
    a, b = Vector(a) / U, Vector(b) / U; d = (b - a); q = d.to_track_quat('Z', 'Y'); bm = bmesh.new(); rows = []; e = bevel / U
    for h, k in ((0, -bevel), (e, 0), (d.length - e, 0), (d.length, -bevel)):
        rows.append([bm.verts.new(a + q @ Vector(((r + k + (grip and 0.9 * math.cos(grip * 2 * math.pi * i / n))) / U * math.cos(2 * math.pi * i / n), (r + k + (grip and 0.9 * math.cos(grip * 2 * math.pi * i / n))) / U * math.sin(2 * math.pi * i / n), h))) for i in range(n)])
    for s, t in zip(rows, rows[1:]):
        for i in range(n): bm.faces.new((s[i], s[(i + 1) % n], t[(i + 1) % n], t[i]))
    bm.faces.new(rows[0]); bm.faces.new(rows[-1]); return put(bm, 'rod', m)
def lamp(o, name):                                  # a piece made to shine: its strength is turned up for its own render
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); out = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], out.inputs[0])
    o.data.materials.clear(); o.data.materials.append(m); return e
def cap():
    ring([(44.6, -3), (46.4, -1.6), (46.4, 1.8), (44.6, 3)], RUB)                                     # the seal
    ring([(46.6, 2), (48.4, 3.2), (49.0, 5), (48.4, 6.8), (46.6, 8)], STEEL)                          # a steel lip
    ring([(47.2, 7), (47.8, 8), (47.8, 10.6), (47.2, 11.4)], DARK)
    ring([(46.2, 11), (46.2, 17)], DARK)                                                              # (the channel the light sits in)
    ring([(47.2, 16.6), (48.4, 17.6), (48.4, 21), (47.4, 22), (47.4, 23.4), (48.4, 24.4), (48.4, 27.6), (47.4, 28.6), (47.4, 30), (48.4, 31), (48.4, 34), (46.4, 36)], GUN)   # the grip, two grooves round it
    ring([(42.4, 35.6), (43.2, 36.4), (43.2, 40), (41.4, 41.8)], DARK)                                # and the steps
    ring([(36.0, 41.4), (37.0, 42.2), (37.0, 45), (35.0, 46.6), (30, 46.6), (29, 45.4), (3, 45.4)], STEEL)
    return lamp(ring([(47.0, 11.6), (47.5, 12.4), (47.5, 15.6), (47.0, 16.4)], RUB), 'ring')
def clamp():                                        # round the neck, under the cap: z from -11 to -47
    M = -29; hoop = lambda p, m: ring([(r, M + z) for r, z in p], m, hollow=True)
    hoop([(44.4, 19.5), (47.8, 19.5), (49, 18.4), (49, -18.4), (47.8, -19.5), (44.4, -19.5)], RUB)                  # the rubber it grips with
    hoop([(47.5, 16), (52, 16), (52, -16), (47.5, -16)], PIT)                                                        # the band
    for k in (1, -1): hoop([(48, k * 18), (55, k * 18), (57, k * 16.2), (57, k * 11.2), (55.4, k * 9.8), (48, k * 9.8)], CAST)   # and its two rims
    block((-15, 15), (-60.5, -46), (M - 12.5, M + 12.5), CAST, 2.2, 22)                                              # the latch on its front, shut: its plate and its lever
    block((-10.5, 10.5), (-64.5, -54), (M - 7, M + 7), PAINT, 2.0, 22)
    # the head, on its left, with the pivot it turns on
    block((-100, -47), (-32, 32), (M - 26, M + 26), CAST, 4)
    block((-94.5, -56.5), (-35.5, -20), (M - 20.5, M + 20.5), PIT, 2.6)
    for x in (-90, -61):
        for z in (-16, 16): rod((x, -30, M + z), (x, -37.6, M + z), 2.6, STEEL, 24, 0.8)
    rod((-75.5, -30, M), (-75.5, -40, M), 13.4, CAST, 96, 1.6); rod((-75.5, -30, M), (-75.5, -42.5, M), 7, STEEL, 6, 1.0)
    eye = rod((-75.5, -30, M), (-75.5, -37.2, M), 17, RUB, 96, 0.5)
    # the arm, out of the wall: a beam with a channel down its front and a piston in it
    block((-110, -98), (-28, 28), (M - 22, M + 22), PIT, 2.4)
    block((-126, -111), (-24, 23), (M - 19.5, M + 19.5), PAINT, 2.0)
    block((-420, -104), (-18, 18), (M - 14, M + 14), PIT, 1.6)
    for k in (1, -1): block((-420, -108), (-22, 19), (M + k * 14.5 - 4, M + k * 14.5 + 4), CAST, 1.6)
    rod((-420, -20, M), (-108, -20, M), 5.2, STEEL, 48, 0.5); rod((-420, -20.5, M), (-150, -20.5, M), 8.4, CAST, 64, 1.4)
    # the screw that tightens it, on its right
    block((47, 65), (-19, 16), (M - 13.5, M + 13.5), CAST, 2.6); rod((62, -2, M), (72, -2, M), 4.8, STEEL, 48, 0.6)
    rod((68, -2, M), (82, -2, M), 15, PAINT, 144, 2.0, 12); rod((80, -2, M), (84.5, -2, M), 8, STEEL, 64, 1.2)
    return lamp(eye, 'eye')

def glass(name, back):                              # the case's: back: the half behind the barrel, dark, so that the white barrel stands out; the front only shines
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes, nt.links; N.clear(); out = N.new('ShaderNodeOutputMaterial'); mx = N.new('ShaderNodeMixShader'); L.new(mx.outputs[0], out.inputs[0]); tr = N.new('ShaderNodeBsdfTransparent')
    if back: b = N.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value = (0.016, 0.026, 0.07, 1); b.inputs['Roughness'].default_value = 0.35; mx.inputs[0].default_value = 0.90; L.new(tr.outputs[0], mx.inputs[1]); L.new(b.outputs[0], mx.inputs[2]); return m
    g = N.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = 0.09; f = N.new('ShaderNodeLayerWeight'); f.inputs['Blend'].default_value = 0.42; k = N.new('ShaderNodeMath'); k.operation = 'MULTIPLY_ADD'; L.new(f.outputs['Facing'], k.inputs[0]); k.inputs[1].default_value = 0.42; k.inputs[2].default_value = 0.05
    L.new(k.outputs[0], mx.inputs[0]); L.new(tr.outputs[0], mx.inputs[1]); L.new(g.outputs[0], mx.inputs[2]); return m
def half(r, z0, z1, m, front):                      # half a tube: the half toward you, or the one behind
    bm = bmesh.new(); n = 96; rows = []
    for z in (z0, z1): rows.append([bm.verts.new((r * math.cos(a) / U, (-1 if front else 1) * r * math.sin(a) / U, z / U)) for a in [math.pi * i / n for i in range(n + 1)]])
    for i in range(n): bm.faces.new((rows[0][i], rows[0][i + 1], rows[1][i + 1], rows[1][i]))
    o = put(bm, 'half', m); o.visible_shadow = False; return o
def case():                                         # the showcase. z from the foot of its plaque: the plaque to 62, the stage to 75, the barrel to 149, the roof to 172
    M, z0 = 30, 62
    block((-84, 84), (-62, -8), (0, z0), CAST, 6); block((-77, 77), (-65, -40), (4.5, z0 - 4.5), RUB, 5); block((-74.5, 74.5), (-66, -40), (7, z0 - 7), SCREEN, 3.8)          # the plaque, and its dark glass
    for k in (-1, 1): block((k * 88 - 6, k * 88 + 6), (-50, -14), (M - 16, M + 16), PAINT, 2.4)
    block((-420, -90), (-18, 18), (M - 14, M + 14), PIT, 1.6); block((-112, -93), (-30, 26), (M - 22, M + 22), CAST, 2.6)                                              # the arm, out of the wall, as the clamp's
    for k in (1, -1): block((-420, -108), (-22, 19), (M + k * 14.5 - 4, M + k * 14.5 + 4), CAST, 1.6)
    rod((-420, -20, M), (-108, -20, M), 5.2, STEEL, 48, 0.5)
    hoop = lambda p, m: ring([(r, z0 + z) for r, z in p], m)
    hoop([(49, -2), (50, -1), (50, 4), (48.5, 5.5)], GUN); hoop([(45, 5), (45, 10)], DARK); hoop([(47.5, 9.4), (48.5, 10.2), (48.5, 12.6), (47, 13.6), (39, 13.6)], STEEL)          # the stage, a light round it
    hoop([(45, 88.4), (47.5, 89), (48.5, 90), (48.5, 92), (47.5, 93)], STEEL); hoop([(45, 92.6), (45, 97)], DARK); hoop([(47, 96.6), (48.5, 98), (48.5, 103), (46, 105.4)], GUN); hoop([(36, 105), (37, 106), (37, 109), (35, 110.6), (4, 110.6)], DARK)      # the roof, and one round that
    half(43, z0 + 12, z0 + 89, glass('back', True), False).visible_glossy = False; half(44.5, z0 + 13, z0 + 89, glass('front', False), True)
    with bpy.data.libraries.load(BARREL) as (src, dst): dst.objects = [n for n in src.objects]
    b = [o for o in dst.objects if o and o.type == 'MESH'][0]; sc.collection.objects.link(b); z = [v.co.z for v in b.data.vertices]; k = 74 / U / (max(z) - min(z)); b.scale = (k, k, k); b.rotation_euler = (0, 0, 0); b.location = (0, 0, (z0 + 13.4) / U - min(z) * k)
    down = ring([(37, z0 + 86.8), (37, z0 + 87.6)], RUB)                                               # (and one that shines down on the barrel out of the roof)
    return [lamp(hoop([(47.2, 5.6), (47.8, 6.2), (47.8, 8.8), (47.2, 9.4)], RUB), 'stage'), lamp(hoop([(47.2, 93.2), (47.8, 93.8), (47.8, 95.8), (47.2, 96.4)], RUB), 'roof'), lamp(down, 'down')]

# ---------- the light ----------
lab, front = [], []
def area(p, size, col, e, aim=(0, 0, 0), shape=None):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.color = col; l.size = size / U
    if shape: l.shape = 'RECTANGLE'; l.size_y = shape / U
    o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = Vector(p) / U; o.rotation_euler = (Vector(aim) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; lab.append(o); return o
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']
def light(z):                                                       # the lab's, round a piece z up
    for o in lab: bpy.data.objects.remove(o)
    lab.clear(); front.clear()
    at = lambda x, y, dz: (x, y, z + dz)
    area(at(-190, -330, 260), 170, (0.80, 0.92, 1.0), 1176, at(0, 0, 0), 240)        # a big cool light, high on the left
    area(at(330, -220, 110), 70, (1.0, 0.62, 0.26), 399, at(0, 0, 0), 260)          # the door's orange lamp
    area(at(-330, 120, 60), 60, (0.12, 0.80, 1.0), 882, at(0, 0, 0), 320)           # the wall's cyan, round the edges
    area(at(330, 170, 40), 60, (0.16, 0.72, 1.0), 672, at(0, 0, 0), 300)
    area(at(-30, -260, -330), 240, (0.46, 0.30, 1.0), 546, at(0, 0, 0))             # the floor's violet and blue
    area(at(40, -420, 20), 60, (0.82, 0.92, 1.0), 231, at(0, 0, 0), 420)            # a tall soft window, straight ahead, for the metal to reflect
    front.append(area(at(-150, -420, 250), 200, (0.82, 0.92, 1.0), 3400, at(-60, 0, -29), 160))      # and one for the clamp alone, whose flat sides face you

def camera(x0, y0, x1, y1, YABS=YABS):
    W, H = x1 - x0, y1 - y0; m = max(W, H); c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); sc.camera = o
    c.sensor_fit = 'AUTO'; c.sensor_width = 36; c.lens = 36 * F / m; c.clip_end = 1000; o.rotation_euler = (math.pi / 2, 0, 0)
    o.location = (0, -F / U, (YABS - HORIZON) / U); c.shift_x = (x0 + x1) / 2 / m; c.shift_y = -(YABS + (y0 + y1) / 2 - HORIZON) / m      # (the cap is at the origin: the camera is lifted instead)
    sc.render.resolution_x, sc.render.resolution_y = round(W * PX), round(H * PX)
ringlight = cap(); caps = list(sc.collection.objects); eye = clamp(); clamps = [o for o in sc.collection.objects if o not in caps]
was = set(sc.collection.objects); shine = case() if 'case' in WHAT else []; cases = [o for o in sc.collection.objects if o not in was]
core = ring([(R - 2, -230), (R - 2, 0)], RUB); liquid = lamp(core, 'core'); light(0)                                # (the flask, as a light: never seen itself)
def shoot(what, name, world, rings, liq, lamps):
    camera(*WIN[what], 800 if what == 'case' else YABS); core.visible_camera = False                                # (the case is seen from a little higher: the top of its stage shows)
    for o in caps: o.visible_camera = what == 'cap'; o.hide_render = what == 'case'
    for o in clamps: o.visible_camera = what == 'clamp'; o.hide_render = what != 'clamp'                             # (each casts its shadow on the other, but the cap turns with the glass, so none of the clamp's is on it)
    for o in cases: o.hide_render = what != 'case'
    bg.inputs[0].default_value = (0.035, 0.065, 0.125, 1); bg.inputs[1].default_value = world; liquid.inputs['Strength'].default_value = liq
    PAINT.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 0.34 if lamps else 0.0       # (bright, as the painting's orange is)
    if what == 'case' and lamps: area((-70, -330, 190), 120, (1.0, 0.98, 0.95), 620, (0, 0, 112), 120)                # (a lamp for the barrel: it is white)
    for e in (ringlight, eye): e.inputs['Strength'].default_value = rings
    for e, k in zip(shine, (1.6, 1.6, 3.0)): e.inputs['Strength'].default_value = rings * k
    for o in lab: o.hide_render = not lamps or what == 'cap' and o in front
    sc.render.filepath = os.path.join(OUT, f'{what}-{name}.png'); bpy.ops.render.render(write_still=True)
for what in WHAT:
    light(80 if what == 'case' else 0); shoot(what, 'lab', 1.0, 0.0, 0.0, True); shoot(what, 'ring', 0.0, 1.0, 0.0, False)
    if what != 'case': shoot(what, 'spill', 0.0, 0.0, 5.0, False)
