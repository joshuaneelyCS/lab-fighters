# The Customize panel (js/ui/station.js, css/station.css), made in Blender: the console that flips up in front of your robot, its tab
# keys, the frames of its tiles, and the pictures on its tabs. Painted and worn like the robot arms beside it, in the platform's navy.
#   Blender -b --factory-startup -P tools/customize_panel/panel.py -- <art dir> <out dir> <what> [samples] [scale]
#   art dir: source_assets/bad_pass/screen (the robots, from tools/bad_pass/robots.mjs); what: panel, keys, tiles, icons, or one icon's name
# Headless. What things are made of, the lights and the robot are the Bad Pass screen's (tools/bad_pass/screen.py, all that is before its
# pictures). tools/customize_panel/pack.py turns the renders into media/station/*.webp. Sizes here are the screen's points, 40 to a unit.
import os, sys
here = os.path.dirname(os.path.abspath(__file__)); src = open(os.path.join(here, '../bad_pass/screen.py'), encoding='utf-8').read()
exec(compile(src[:src.index('\ndef hero')], 'screen.py', 'exec'))
def flat(w, h, at=(0, 0), px=3): return camera((at[0], -30, at[1]), (at[0], 0, at[1]), round(w * px), round(h * px), ortho=max(w, h) / 40)
def sun(at, col, power, soft=20):
    l = bpy.data.lights.new('s', 'SUN'); l.color = lin(col); l.energy = power; l.angle = math.radians(soft); o = bpy.data.objects.new('s', l); sc.collection.objects.link(o); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (-Vector(at)).to_track_quat('-Z', 'Y')
W, H = 390, 286
X = lambda x: (x - W / 2) / 40
Z = lambda y: (H / 2 - y) / 40
D = lambda v: v / 40                                                                   # (a depth: less is nearer)
def plate(pts, y, m, bevel=2.0, seg=4): return prism([(X(a), Z(b)) for a, b in pts][::-1], (D(y[0]), D(y[1])), m, D(bevel), seg)
def cham(x0, y0, x1, y1, c, low=None): k = c if low is None else low; return [(x0 + c, y0), (x1 - c, y0), (x1, y0 + c), (x1, y1 - k), (x1 - k, y1), (x0 + k, y1), (x0, y1 - k), (x0, y0 + c)] if k else [(x0 + c, y0), (x1 - c, y0), (x1, y0 + c), (x1, y1), (x0, y1), (x0, y0 + c)]
def ring(out, inn, y, m, bevel=2.0, seg=4):                                            # a frame: the same number of corners outside and in
    n = len(out); bm = bmesh.new(); V = [[bm.verts.new((X(a), D(yy), Z(b))) for a, b in p] for yy in y for p in (out, inn)]; fo, fi, bo, bi = V
    for i in range(n):
        j = (i + 1) % n
        for q in ((fo[i], fo[j], fi[j], fi[i]), (bo[i], bi[i], bi[j], bo[j]), (fo[i], bo[i], bo[j], fo[j]), (fi[i], fi[j], bi[j], bi[i])): bm.faces.new(q)
    if bevel: F = set(fo) | set(fi); rim = [e for e in bm.edges if (e.verts[0] in fo and e.verts[1] in fo) or (e.verts[0] in fi and e.verts[1] in fi)]; bmesh.ops.bevel(bm, geom=rim, offset=D(bevel), segments=seg, affect='EDGES', profile=0.6)
    return obj(bm, 'ring', m)
def bolt(x, y, r, m, at): lathe([(0.001, D(at) - D(r * .55)), (D(r * .72), D(at) - D(r * .55)), (D(r), D(at) - D(r * .25)), (D(r), D(at) + .1)], m, 6, (X(x), 0, Z(y)), 'Y')
def paint():                                                                           # what it's all made of
    return dict(yel=mat('yel', '#ffa800', 0.0, 0.26, coat=0.9, wear=0.4, grain=0.02), yel2=mat('yel2', '#e08a00', 0.0, 0.36, coat=0.5, wear=0.4), navy=mat('navy', '#1f5c9c', 0.15, 0.34, coat=0.5, wear=0.5, grain=0.03), deep=mat('deep', '#0a2038', 0.1, 0.42),
        gun=mat('gun', '#8fa3ba', 0.85, 0.28, wear=0.7, grain=0.03), steel=mat('steel', '#aebccd', 1.0, 0.24, wear=0.4), ink=mat('ink', '#04141b', 0.0, 0.7), amber=glow('amber', '#ff9a12', 1.25), cyan=glow('cyan', '#8df3ff', 1.6), pad=mat('pad', '#10508f', 0.0, 0.36, coat=0.6), gap=mat('gap', '#0d3a66', 0.0, 0.8))
def daylight(k=1.0):
    world('#7fa6dc', 0.85 * k); sun((-3, -8, 8), '#fff6e6', 2.6 * k, 24); sun((5, -9, 3), '#9fdcff', 0.9 * k, 40); area((0, -5, 9), (0, 0, 2), (12, 2), '#ffffff', 420 * k); area((0, -14, -3), (0, 0, 0), 10, '#bfe2ff', 260 * k)

def panel():
    daylight(); M = paint(); B = H + 40
    out, inn = cham(3, 9, W - 3, B, 26, 0), cham(12, 18, W - 12, B, 22, 0)
    plate(cham(0, 6, W, B, 27, 0), (3, 30), M['ink'], 0.5)                             # its outline
    ring(out, inn, (-10, 24), M['yel'], 3.2, 5)                                        # the painted frame
    plate(cham(9, 15, W - 9, B, 23, 0), (2, 30), M['navy'], 0.5)                       # the plate the keys stand on
    # the well: a steel lip, a dark step, its padded floor, and a strip of light under its top edge
    wo, wi, wf = cham(13, 76, W - 13, 205, 9), cham(18, 81, W - 18, 200, 7), cham(20, 83, W - 20, 198, 6)
    ring(wo, wi, (-4, 14), M['gun'], 1.8, 4)
    for o in list(sc.collection.objects):
        if o.type == 'MESH' and o.data.materials and o.data.materials[0] in (M['navy'], M['ink']):                              # (cut the well into the plate)
            c = plate(wf, (-40, 22), M['deep'], 0); c.hide_render = True; b = o.modifiers.new('well', 'BOOLEAN'); b.object = c; b.operation = 'DIFFERENCE'; b.solver = 'EXACT'
    box((X(10), X(W - 10)), (D(20.6), D(22)), (Z(208), Z(72)), M['gap'], 0)
    r = 17.5; dy = r * 1.5 + .0
    for j in range(-1, 8):
        for i in range(-1, 15): cx, cy = 12 + (i + (j % 2) / 2) * r * 1.732, 80 + j * dy; prism(hexa(D(r - 1.1), X(cx), Z(cy)), (D(16.6), D(21)), M['pad'], D(3.6), 6)
    box((X(34), X(W - 34)), (D(5), D(9)), (Z(85.4), Z(83.2)), M['cyan'], 0)
    # the channel the keys stand in
    ring(cham(17, 23, W - 17, 71, 14, 6), cham(19.5, 25.5, W - 19.5, 68.5, 12.5, 5), (-1.5, 4), M['gun'], 0.9, 3); plate(cham(19, 25, W - 19, 69, 13, 5), (1.2, 8), M['deep'], 0.2)
    # the corners: gunmetal plates over the paint, bolted on
    for s in (0, 1):
        q = lambda p: [(W - a, b) if s else (a, b) for a, b in (p[::-1] if s else p)]
        plate(q([(0, 52), (0, 31), (25, 6), (50, 6), (44, 20), (30, 20), (14, 36), (14, 46)]), (-15, 10), M['gun'], 2.2, 4)
        for x, y in ((9.5, 34), (28.5, 14.5)): bolt(W - x if s else x, y, 3.6, M['steel'], -15)
        # beside the button: a lamp behind a guard, vents, and stripes
        lx = lambda a: W - a if s else a
        x0, x1 = sorted((lx(22), lx(64)))
        plate(cham(x0 - 3, 213, x1 + 3, 227, 4), (-2.5, 8), M['gun'], 1.2); box((X(x0), X(x1)), (D(-3.4), D(2)), (Z(224), Z(216)), M['amber'], D(2), 3)
        for k in range(1, 3): a = x0 + (x1 - x0) * k / 3; box((X(a - 1.6), X(a + 1.6)), (D(-6), D(0)), (Z(227), Z(213)), M['gun'], D(0.8), 2)
        for k in range(4): yy = 233.5 + k * 5.2; box((X(x0), X(x1)), (D(-0.6), D(6)), (Z(yy + 2.4), Z(yy)), M['ink'], D(0.6), 2); box((X(x0), X(x1)), (D(-1.6), D(6)), (Z(yy + 3.3), Z(yy + 2.5)), M['navy'], D(0.3), 1)
    # the hinge it swings up on
    box((X(-4), X(W + 4)), (D(-4), D(20)), (Z(B), Z(267)), M['deep'], D(1))
    lathe([(0.001, X(-10)), (D(6.4), X(-10)), (D(6.4), X(W + 10)), (0.001, X(W + 10))], M['steel'], 48, (0, D(-8), Z(276.5)), 'X')
    for x0, x1 in ((16, 70), (W - 70, W - 16)):
        lathe([(D(5), X(x0)), (D(9.6), X(x0) + D(0.2)), (D(10.4), X(x0) + D(1.4)), (D(10.4), X(x1) - D(1.4)), (D(9.6), X(x1) - D(0.2)), (D(5), X(x1))], M['yel'], 64, (0, D(-8), Z(276.5)), 'X'); plate([(x0 + 4, 256), (x1 - 4, 256), (x1, 262), (x1, 276), (x0, 276), (x0, 262)], (-9, 6), M['yel'], 1.8)
        for x in (x0 + 11, x1 - 11): bolt(x, 263, 2.8, M['steel'], -9)
    for x0, x1 in ((80, W - 80),): lathe([(D(5), X(x0)), (D(8.6), X(x0) + D(1)), (D(8.6), X(x1) - D(1)), (D(5), X(x1))], M['gun'], 64, (0, D(-8), Z(276.5)), 'X')
    flat(W, H); shoot('panel', True)

def rr(x0, y0, x1, y1, r, n=8): return [(cx + r * math.cos(math.radians(a0 + 90 * i / n)), cy + r * math.sin(math.radians(a0 + 90 * i / n))) for cx, cy, a0 in ((x1 - r, y0 + r, -90), (x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180)) for i in range(n + 1)]
def pillow(x0, y0, x1, y1, r, y, m, bev, n=14, k=10):                                  # a round-cornered key, its edge rolled over (bev) all the way round
    P = [(y[1], 0)] + [(y[0] + bev * (1 - math.sin(math.pi / 2 * i / k)), bev * (1 - math.cos(math.pi / 2 * i / k))) for i in range(k + 1)]; bm = bmesh.new()
    R = [[bm.verts.new((X(a), D(d), Z(b))) for a, b in rr(x0 + c, y0 + c, x1 - c, y1 - c, max(r - c, 0.5), n)] for d, c in P]; q = len(R[0])
    for A, B in zip(R, R[1:]): [bm.faces.new((A[i], A[(i + 1) % q], B[(i + 1) % q], B[i])) for i in range(q)]
    bm.faces.new(R[-1]); o = obj(bm, 'pillow', m); [setattr(f, 'use_smooth', True) for f in o.data.polygons]; o.data.polygons[-1].use_smooth = False; return o
def grad(name, top, low, y0, y1, power=0.42, rough=0.3):                              # paint that runs from light at the top to deep at the foot
    m = mat(name, low, 0.0, rough, coat=0.35); N, L = m.node_tree.nodes, m.node_tree.links; g = N.new('ShaderNodeNewGeometry'); x = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], x.inputs[0]); q = N.new('ShaderNodeMapRange'); q.inputs[1].default_value = Z(y1); q.inputs[2].default_value = Z(y0); L.new(x.outputs[2], q.inputs[0])
    c = N.new('ShaderNodeMix'); c.data_type = 'RGBA'; c.inputs[6].default_value = (*lin(low), 1); c.inputs[7].default_value = (*lin(top), 1); L.new(q.outputs[0], c.inputs[0]); b = N['Principled BSDF']; L.new(c.outputs[2], b.inputs['Base Color']); L.new(c.outputs[2], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = power; return m
def keys():                                                                            # a tab's key, and the one that is on; the green and the gold button. In the middle of the picture, to be cut in nine
    daylight(0.50); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.12; I = mat('ink', '#04141b', 0, 0.7)
    def key(name, w, h, top, low, lip, r, lh, bev):
        cx, cy = W / 2, H / 2; x0, x1, y0, y1 = cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2
        made = [plate(rr(x0, y0, x1, y1, r + 2), (10, 20), I, 0.3), pillow(x0 + 2.2, y0 + 2.2, x1 - 2.2, y1 - 2.2, r, (0, 14), mat(name + 'l', lip, 0, 0.35, coat=0.5), 2.0), pillow(x0 + 2.2, y0 + 2.2, x1 - 2.2, y1 - 2.2 - lh, r, (-9, 6), grad(name + 'f', top, low, y0, y1 - lh), bev)]
        flat(w + 4, h + 4, (0, 0), 4); shoot(name, True); [bpy.data.objects.remove(o) for o in made]
    key('key', 52, 48, '#3f86cc', '#1b4c86', '#0c2746', 10, 4, 3.6)
    key('key-on', 84, 64, '#ffd83a', '#ff9a00', '#a84e00', 12, 5, 4.4)
    key('done', 120, 52, '#5bea4a', '#12a52c', '#06591a', 14, 6, 5.4)
    key('watch', 120, 52, '#ffd83a', '#ff9200', '#a84e00', 14, 6, 5.4)
def tiles():                                                                           # the frames the choices sit in, by how rare they are; gold round the one you have on
    daylight(1.1); I = mat('ink', '#04141b', 0, 0.7); bk = mat('bk', '#0b2136', 0.2, 0.5)
    for name, col, me, ro in (('steel', '#b9c9da', 0.6, 0.26), ('blue', '#2f8dff', 0.55, 0.24), ('purple', '#a24dff', 0.55, 0.24), ('gold', '#ffae12', 0.35, 0.2)):
        m = mat(name, col, me, ro, coat=0.6, wear=0.5); w, h = 96, 122; cx, cy = W / 2, H / 2; x0, x1, y0, y1 = cx - w / 2, cx + w / 2, cy - h / 2, cy + h / 2; n = 6
        made = [ring(rr(x0, y0, x1, y1, 14, n), rr(x0 + 6, y0 + 6, x1 - 6, y1 - 30, 7, n), (9, 20), I, 0), ring(rr(x0 + 2.2, y0 + 2.2, x1 - 2.2, y1 - 2.2, 12, n), rr(x0 + 7, y0 + 7, x1 - 7, y1 - 31, 7, n), (-5, 14), m, 1.9, 5),
            plate(rr(x0 + 7, y1 - 27, x1 - 7, y1 - 7, 6), (-5.6, 4), I, 0.4), plate(rr(x0 + 8.2, y1 - 25.8, x1 - 8.2, y1 - 8.2, 5), (-6, 4), bk, 1.0)]
        flat(w + 4, h + 4, (0, 0), 4); shoot('tile-' + name, True); [bpy.data.objects.remove(o) for o in made]

# ---------- the pictures on the tabs ----------
def room(): world('#6f8fc0', 0.9); area((-5, -8, 8), (0, 0, 0), 5, '#fff3e0', 900); area((6, -7, 2), (0, 0, 0), 4, '#a8e2ff', 420); area((-5, 5, 5), (0, 0, 0), (2, 6), '#5fe8ff', 700); area((5, 5, 6), (0, 0, 0), (2, 6), '#ffd08a', 900)
def look(name, to=(0, 0, 0), size=2.4, at=(0, -14, 1.6)): camera(at, to, 384, 384, ortho=size); shoot('icon-' + name, True)
CAN = -62
def icon_colour():
    room(); p = os.path.join(SRC, 'customize_station/spray_can.blend')
    with bpy.data.libraries.load(p) as (a, b): b.objects = list(a.objects)
    ms = [o for o in b.objects if o and o.type == 'MESH']; [sc.collection.objects.link(o) for o in b.objects if o]; bpy.context.view_layer.update(); lo, hi = Vector((1e9,) * 3), Vector((-1e9,) * 3)
    for o in ms:
        for c in o.bound_box: q = o.matrix_world @ Vector(c); lo = Vector(map(min, lo, q)); hi = Vector(map(max, hi, q))
    print('can', lo, hi, [(o.name, [m.name for m in o.data.materials]) for o in ms]); k = 1.9 / (hi - lo)[2]; T = Matrix.Translation((0.12, 0, -0.16)) @ Euler((0, math.radians(16), math.radians(CAN))).to_matrix().to_4x4() @ Matrix.Scale(k, 4) @ Matrix.Translation(-(lo + hi) / 2)
    for o in ms: o.matrix_world = T @ o.matrix_world
    red = mat('band', '#ff2d55', 0.1, 0.22, coat=1.0); r = (hi - lo)[0] / 2 * k; b = lathe([(r * 1.015, -0.50), (r * 1.035, -0.48), (r * 1.035, 0.22), (r * 1.015, 0.24)], red, 160, hollow=False); b.matrix_world = Matrix.Translation((0.12, 0, -0.16)) @ Euler((0, math.radians(16), math.radians(CAN))).to_matrix().to_4x4()
    for x, z, q, c in ((-0.50, 0.74, 0.10, '#ff2d55'), (-0.74, 0.92, 0.16, '#ff2d55'), (-0.78, 0.60, 0.15, '#ff4d6d'), (-1.08, 1.06, 0.15, '#ff5f7d'), (-1.10, 0.76, 0.21, '#ff2d55'), (-1.06, 0.40, 0.14, '#ff5f7d')): ball((x * 0.86 + 0.14, 0.1, z - 0.02), q * 1.12, mat('puff', c, 0, 0.45, coat=0.6, emit=c, power=0.35))
    look('colour', (-0.14, 0, 0.06), 2.4)
def icon_dance(): room(); robot('rubberUp', '#f4f7f9', 'plastic', (0, 0, 0), 14); look('dance', (0, 0, 2.62), 5.2, (0, -22, 4.2))
def icon_music():
    # the record is the owner's vinyl (source_assets/vinyl, as tools/vinyl has it), its label pink, its grooves lit by their own picture
    room(); bl, lab = mat('vinyl', '#10131a', 0.2, 0.22, coat=0.8), mat('label', '#ff3cc8', 0, 0.3, coat=1.0); hole = mat('hole', '#04141b', 0, 0.6); p = os.path.join(SRC, 'vinyl')
    bpy.ops.wm.stl_import(filepath=os.path.join(p, 'midnight-vinyl.stl')); d = bpy.context.object; d.data.transform(Matrix.Scale(1.05 / 25, 4) @ Matrix.Translation((0, 0, -25))); d.data.polygons.foreach_set('use_smooth', [True] * len(d.data.polygons))
    n = bl.node_tree.nodes; l = bl.node_tree.links; t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(p, 'picture.webp')); c = n.new('ShaderNodeTexCoord'); m = n.new('ShaderNodeMapping'); k = 592.5 / 1254 / 1.05; q = n.new('ShaderNodeSeparateXYZ'); u = n.new('ShaderNodeCombineXYZ')
    l.new(c.outputs['Object'], q.inputs[0]); l.new(q.outputs[0], u.inputs[0]); l.new(q.outputs[2], u.inputs[1]); l.new(u.outputs[0], m.inputs[0]); m.inputs['Scale'].default_value = (k, k, 1); m.inputs['Location'].default_value = (621.5 / 1254, 1 - 623.5 / 1254, 0); l.new(m.outputs[0], t.inputs[0])
    far = n.new('ShaderNodeVectorMath'); far.operation = 'LENGTH'; l.new(u.outputs[0], far.inputs[0]); on = n.new('ShaderNodeMath'); on.operation = 'LESS_THAN'; on.inputs[1].default_value = 1.02; l.new(far.outputs['Value'], on.inputs[0])
    b = next(x for x in n if x.type == 'BSDF_PRINCIPLED'); l.new(t.outputs[0], b.inputs['Emission Color']); l.new(on.outputs[0], b.inputs['Emission Strength'])
    for x in (bl, lab, hole): d.data.materials.append(x)
    for f in d.data.polygons: r = math.hypot(f.center.x, f.center.z) / 1.05; f.material_index = 0 if f.normal.y > -.5 or r > .6535 else 2 if r < .045 else 1
    d.rotation_euler = (0, 0, math.radians(-16)); d.location = (-0.22, 0.1, 0.12)
    g = mat('note', '#ffa70a', 0.12, 0.2, coat=1.0, emit='#ff8a00', power=0.10)
    for x, z in ((0.20, -0.72), (0.92, -0.56)): o = ball((x, -0.42, z), 0.235, g); o.scale = (1.25, 0.8, 0.92); o.rotation_euler = (0, math.radians(-22), 0); box((x + 0.17, x + 0.30), (-0.50, -0.36), (z + 0.05, z + 1.12), g, 0.045, 4)
    prism([(0.37, 0.16), (1.22, 0.36), (1.22, 0.68), (0.37, 0.48)], (-0.54, -0.32), g, 0.05, 4); look('music', (-0.02, 0, 0.02), 2.75)
def icon_card():
    room(); g = mat('gold', '#ffa70a', 0.12, 0.2, coat=1.0, emit='#ff8a00', power=0.10); made = [prism([(-0.78, -1.08), (0.78, -1.08), (0.78, 1.08), (-0.78, 1.08)], (-0.06, 0.10), g, 0.07, 5), prism([(-0.64, -0.94), (0.64, -0.94), (0.64, 0.94), (-0.64, 0.94)], (-0.085, 0.0), glow('sky', '#7a35ff', 1.0), 0)]
    made.append(prism([(-0.64, -0.94), (0.64, -0.94), (0.64, 0.10), (0.20, -0.10), (-0.10, 0.06), (-0.40, -0.20), (-0.64, -0.06)], (-0.095, 0.0), glow('low', '#ff8a1c', 1.15), 0))
    for i in range(7): a = math.radians(-60 + 20 * i + 90); made.append(prism([(0, -0.2), (1.1 * math.cos(a - 0.07), -0.2 + 1.1 * math.sin(a - 0.07)), (1.1 * math.cos(a + 0.07), -0.2 + 1.1 * math.sin(a + 0.07))], (-0.088, 0), glow('ray', '#b07bff', 1.1), 0)) if abs(i - 3) < 2 else None
    for o in made:
        if o: o.rotation_euler = (0, math.radians(-9), math.radians(-14))
    robot('splatPoint', '#f4f7f9', 'plastic', (0.12, -1.2, -1.12), 10, 0.037); look('card', (0.02, 0, -0.02), 2.6)
def icon_victory():
    room(); g, nv = mat('gold', '#ffa70a', 0.12, 0.2, coat=1.0, emit='#ff8a00', power=0.10), mat('base', '#2a5fc4', 0.1, 0.25, coat=1.0)
    lathe([(0.001, -0.30), (0.12, -0.30), (0.30, -0.18), (0.54, 0.12), (0.68, 0.52), (0.72, 0.96), (0.80, 1.02), (0.80, 1.10), (0.72, 1.13), (0.66, 1.08), (0.60, 0.60), (0.001, 0.0)], g, 160); lathe([(0.001, -0.78), (0.34, -0.78), (0.30, -0.70), (0.14, -0.58), (0.10, -0.42), (0.17, -0.36), (0.12, -0.28), (0.001, -0.28)], g, 120)
    lathe([(0.001, -1.14), (0.56, -1.14), (0.60, -1.10), (0.56, -0.84), (0.50, -0.78), (0.001, -0.78)], nv, 6); st = [(0.30 * (1 if i % 2 == 0 else 0.45) * math.sin(math.pi * i / 5), 0.50 + 0.30 * (1 if i % 2 == 0 else 0.45) * math.cos(math.pi * i / 5)) for i in range(10)]; prism(st, (-0.80, -0.5), mat('star', '#fff6d8', 0.1, 0.2, coat=1.0, emit='#ffe9a0', power=0.35), 0.03)
    for s in (1, -1):
        pts = [(s * (0.60 + 0.50 * math.sin(math.pi * min(1, t / 20) ** 0.8) - 0.16 * (t / 20) ** 3), 0.90 - 0.86 * t / 20) for t in range(21)]; cu = bpy.data.curves.new('h', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 0.085; cu.bevel_resolution = 8; sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
        for p, (x, z) in zip(sp.points, pts): p.co = (x, 0, z, 1)
        o = bpy.data.objects.new('h', cu); sc.collection.objects.link(o); cu.materials.append(g)
    look('victory', (0, 0, -0.01), 2.62)
ICON = {k[5:]: v for k, v in list(globals().items()) if k.startswith('icon_')}
{'panel': panel, 'keys': keys, 'tiles': tiles, **ICON}[WHAT]()
