# The Shop's and the Social tab's art (js/ui/shop.js, js/ui/social.js), made in Blender and never drawn by hand: the wall both pages
# stand on, the steel they are built of, the key art, the posters, the buttons.
#   Blender -b --factory-startup -P tools/shop/art.py -- <source_assets/shop/robots> <out dir> <what> [samples] [scale]
#   what: one of the names at the bottom of this file (or several, with commas)
#   source_assets/shop/robots: tools/bad_pass/robots.mjs, with the poses named in POSES below
#   source_assets/shop/cases:  <case>.blend, from tools/blender/lab_kit_case.py and lab_box.py with `model`
# Headless, on the GPU where Cycles has one. tools/shop/pack.py turns the renders into media/shop and media/social.
# The things it is made with (mat, box, prism, robot, credit, area...) are the Bad Pass screen's: tools/bad_pass/screen.py.
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, '../bad_pass/screen.py')).read().rsplit("\n{'hero'", 1)[0])
POSES = 'stand=idle@1 cheer=cheerup@1 flex=flex@0.4 point=point@1.2 crossed=crossed@2 wave=wave@0.8 beckon=beckon@0.9 fists=fists@1 leap=leap@1 danceA=dance@1.1 danceB=dance@2.3 danceC=dance@3.6 wiggle=wiggle@1.2 dj=dj@12 ready=ready@1'
CYAN, VIOLET, AMBER, PINK, LIME = '#35dcff', '#a24bff', '#ff8a1e', '#ff2aa0', '#9dff2e'
K = 40                                                                                 # 1 unit is 40 of the screen's px, as in the Bad Pass's pieces
def night(power=1.0, low='#0a1230'):                                                   # the room that shines in steel: blue-white above, violet below
    studio('#eaf4ff', low, power, '#3a1d7a', '#2c62b8', '#dff6ff'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.9
def suns(k=1.0): sun((-3, -5, 6), '#e6f2ff', 2.4 * k); sun((4, -5, 1), '#8f7bff', 0.8 * k); sun((0, -1, -5), '#35dcff', 0.5 * k)
def metal(name, col, metal_, rough, wear=1.0, **k):                                     # brushed clean: its edges rubbed bright, its faces even
    m = mat(name, col, metal_, rough, wear=wear, **k); r = m.node_tree.nodes['Principled BSDF'].inputs['Roughness'].links[0].from_node; r.inputs[3].default_value = rough - 0.015; r.inputs[4].default_value = rough + 0.015; return m
STEEL = lambda: (metal('steel', '#41589f', 0.75, 0.27), metal('steel2', '#26356b', 0.75, 0.29), mat('dark', '#070b1c', 0.5, 0.45))
def rrect(cx, cz, a, b, r, n=10): return [(cx + sx * (a - r) + r * math.cos(t), cz + sz * (b - r) + r * math.sin(t)) for sx, sz, t0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for t in (math.radians(t0 + 90 * i / n) for i in range(n + 1))]
def ring(outer, inner, y, m, bevel=0.03, seg=3):                                       # a frame: one outline with another cut out of it
    o = prism(outer, y, m, bevel, seg); c = prism(inner, (y[0] - 1, y[1] + 1), m, 0); md = o.modifiers.new('b', 'BOOLEAN'); md.object = c; md.operation = 'DIFFERENCE'; md.solver = 'EXACT'
    bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='b'); bpy.data.objects.remove(c)
    if bevel: w = o.modifiers.new('e', 'BEVEL'); w.width = bevel * 0.6; w.segments = 2; w.limit_method = 'ANGLE'; w.angle_limit = math.radians(50)
    o.modifiers.new('n', 'WEIGHTED_NORMAL').keep_sharp = True; return o
def bolt(x, z, r, m, y=0.0): return lathe([(0.001, y - r * 0.55), (r * 0.62, y - r * 0.55), (r, y - r * 0.1), (r, y + 0.1)], m, 28, (x, 0, z), 'Y')
def hexes(x, z, r, y, m, bevel=0.035, keep=lambda x, z: True, jitter=0.0, tilt=0.0, gap=1.05):
    w = r * math.sqrt(3) * gap; h = r * 1.5 * gap; q = random.Random(3)
    for j in range(math.floor(z[0] / h) - 1, math.ceil(z[1] / h) + 2):
        for i in range(math.floor(x[0] / w) - 1, math.ceil(x[1] / w) + 2):
            cx, cz = (i + (j % 2) / 2) * w, j * h; d = q.uniform(-jitter, jitter)
            if x[0] - w < cx < x[1] + w and z[0] - h < cz < z[1] + h and keep(cx, cz):
                o = prism(hexa(r), (d, y[1] - y[0] + d), m, bevel, 2); o.location = (cx, y[0], cz)
                if tilt: o.rotation_euler = (math.radians(q.uniform(-tilt, tilt)), 0, math.radians(q.uniform(-tilt, tilt)))
def stripes(x, z, y, n, lean=0.55):                                                    # a hazard strip
    Y, B = mat('hazY', '#ffab0f', 0.1, 0.34, coat=0.6, wear=0.4, grain=0.01), mat('hazB', '#0c0d14', 0.3, 0.4, coat=0.4); box(x, (y, y + 0.1), z, B, 0.012)
    w = (x[1] - x[0]) / n; h = z[1] - z[0]
    for i in range(-1, n + 1):
        a = x[0] + i * w; p = [(a, z[0]), (a + w / 2, z[0]), (a + w / 2 + h * lean, z[1]), (a + h * lean, z[1])]; p = [(min(max(px, x[0]), x[1]), pz) for px, pz in p]
        if p[1][0] - p[0][0] > 0.01 or p[2][0] - p[3][0] > 0.01: prism(p, (y - 0.004, y + 0.05), Y, 0)
def lampbar(x, z, y, col, power, w=0.035):                                             # a strip light and the light it gives
    box((x[0], x[1]), (y, y + 0.06), (z - w, z + w), glow('lamp' + col, col, power), w * 0.7)

# ---------- the cases, the owner's models ----------
CASE = {}
def case(kind, at, size=1.0, turn=0, open_=0, lean=(0, 0)):
    if kind not in CASE:
        with bpy.data.libraries.load(os.path.join(ART, '../cases', kind + '.blend')) as (a, b): b.objects = [n for n in a.objects if n not in ('cam', 'Key', 'Fill', 'RimL', 'RimR', 'Top')]
        CASE[kind] = list(b.objects)
        for m in {m for o in b.objects if o.type == 'MESH' for m in o.data.materials if m and m.name.split('.')[0] in ('Core', 'Wall')}: q = m.node_tree.nodes['Principled BSDF'].inputs; q['Emission Color'].default_value = (*lin('#ffb13a'), 1); q['Emission Strength'].default_value = 1.5 if m.name.startswith('Core') else 0.25
    new = {o: o.copy() for o in CASE[kind]}
    for o, n in new.items(): sc.collection.objects.link(n); n.parent = new.get(o.parent) if o.parent else None; n.matrix_parent_inverse = o.matrix_parent_inverse
    r = next(n for o, n in new.items() if o.name.startswith('CaseRoot')); p = next(n for o, n in new.items() if o.name.startswith('LidHinge'))
    p.rotation_euler = (math.radians(open_) if kind == 'briefcase' else -math.radians(open_), 0, 0); r.scale = [s * size for s in r.scale]; z = r.location.z * size; r.location = (at[0], at[1], at[2] + z); r.rotation_euler = (math.radians(lean[0]), math.radians(lean[1]), math.radians(turn)); return r
def glb(name, at, size, turn=0, lean=(0, 0)):                                          # one of the constructs, the arena's own model
    was = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, 'arena', name + '.glb')); new = [o for o in bpy.data.objects if o not in was]; bpy.context.view_layer.update()
    ms = [o for o in new if o.type == 'MESH']; P = [o.matrix_world @ Vector(c) for o in ms for c in o.bound_box]; lo, hi = Vector([min(p[i] for p in P) for i in range(3)]), Vector([max(p[i] for p in P) for i in range(3)]); s = size / max(hi - lo); mid = Vector(((lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]))
    e = bpy.data.objects.new(name, None); sc.collection.objects.link(e)
    for o in new:
        if o.parent is None: o.parent = e; o.matrix_parent_inverse = Matrix.Scale(s, 4) @ Matrix.Translation(-mid)
    e.location = at; e.rotation_euler = (math.radians(lean[0]), math.radians(lean[1]), math.radians(turn)); return e
def atom(at, r, sym, turn=0):                                                          # an atom, from the game's own picture of it, always facing you
    d = os.path.join(SRC, sym[0]); f = next((os.path.join(d, n) for n in sorted(os.listdir(d)) if n.startswith(sym[1]) and n.endswith('.webp')), None); return f

# ---------- the wall behind both pages: it repeats down the page ----------
def wall():
    night(0.9); suns(0.75); W2, H2 = 402 / K, 600 / K; S1, S2, D = STEEL(); panel = mat('panel', '#16224a', 0.55, 0.40, grain=0.025, wear=0.55); seam = glow('seam', '#2a1c86', 1.3)
    box((-W2, W2), (0.55, 0.7), (-H2, H2), seam, 0); r = 1.0; h = H2 / 10; r = h / 1.5 / 1.05                # ten rows of hexes to a picture: the end meets the start
    hexes((-W2 / 2, W2 / 2), (-H2 / 2 - 1.5, H2 / 2 + 1.5), r, (0.12, 0.7), panel, 0.05, jitter=0)
    for s in (-1, 1):                                                                  # a pillar down each side, with its light
        x = s * (W2 / 2 - 0.02)
        for k in (-1, 0, 1):
            z = k * H2
            box((x - 0.30, x + 0.30), (-0.25, 0.6), (z - H2 / 2 + 0.03, z + H2 / 2 - 0.03), S1, 0.06); box((x - 0.42, x + 0.42), (-0.05, 0.6), (z - H2 / 2 + 0.01, z + H2 / 2 - 0.01), S2, 0.04)
            for q, c in ((-0.25, CYAN), (0.25, VIOLET)):
                box((x - s * 0.36 - 0.03, x - s * 0.36 + 0.03), (-0.09, 0.1), (z + q * H2 - 2.3, z + q * H2 + 2.3), glow('st' + c, c, 7), 0.02); area((x - s * 0.5, -0.3, z + q * H2), (x - s * 3, 0.4, z + q * H2), (0.2, 4.6), c, 46)
            for q in (-0.5, 0.0, 0.5):
                box((x - 0.36, x + 0.36), (-0.36, 0.3), (z + q * H2 - 0.34, z + q * H2 + 0.34), S2, 0.05); box((x - s * 0.19 - 0.07, x - s * 0.19 + 0.07), (-0.40, 0), (z + q * H2 - 0.17, z + q * H2 + 0.17), glow('am', AMBER, 9), 0.04); area((x - s * 0.5, -0.5, z + q * H2), (x - s * 2, 0.5, z + q * H2), 0.4, AMBER, 12)
    flat(402, 600, (0, 0), 3); shoot('wall')

# ---------- the beam each part of the page hangs from, with a plate for its name ----------
def beam():
    night(1.0); suns(1.0); S1, S2, D = STEEL(); W2 = 402 / K; H2 = 64 / K
    box((-W2, W2), (0.0, 0.6), (-0.36, 0.42), S1, 0.06); box((-W2, W2), (-0.05, 0.5), (0.30, 0.44), S2, 0.04); box((-W2, W2), (-0.05, 0.5), (-0.40, -0.27), S2, 0.04)
    for s in (-1, 1): stripes((min(s * 2.9, s * 5.2), max(s * 2.9, s * 5.2)), (-0.17, 0.21), -0.02, 8, 0.8 * s); [bolt(s * x, 0.02, 0.085, S2, -0.06) for x in (2.72,)]
    for tag, c in (('c', CYAN), ('v', VIOLET), ('a', AMBER)):
        p = rrect(0, 0.0, 2.62, 0.66, 0.30); made = [prism(p, (-0.34, 0.3), S2, 0.09, 4), ring(rrect(0, 0, 2.52, 0.56, 0.24), rrect(0, 0, 2.45, 0.49, 0.2), (-0.375, -0.2), glow('n' + c, c, 6), 0), prism(rrect(0, 0, 2.43, 0.47, 0.19), (-0.352, -0.2), D, 0.01)]
        l = area((0, -1.6, 0.9), (0, -0.2, 0), (4.6, 0.3), c, 30); flat(402, 64, (0, 0), 3); shoot('beam-' + tag, True)
        for o in made + [l]: bpy.data.objects.remove(o)

# ---------- the niches things are sold from ----------
def niche(w, h, name, c, floor=True, foot=0.0):                                        # w by h px; foot: px at the bottom left for a button
    a, b = w / 2 / K, h / 2 / K; S1, S2, D = STEEL(); made = []; keep = set(bpy.data.objects); R = 0.30; t = 0.15; fz = -b + foot / K
    back = metal('back' + c, '#151f48', 0.4, 0.38, 0.5)
    ring(rrect(0, 0, a - 0.05, b - 0.05, R), rrect(0, (foot / K) / 2, a - 0.05 - t, b - 0.05 - t - foot / K / 2, R - 0.06), (-0.16, 0.5), S1, 0.06, 4)
    ring(rrect(0, (foot / K) / 2, a - 0.02 - t, b - 0.02 - t - foot / K / 2, R - 0.04), rrect(0, (foot / K) / 2, a - 0.07 - t, b - 0.07 - t - foot / K / 2, R - 0.08), (-0.185, 0.2), glow('rim' + c, c, 3.4), 0)
    cz = foot / K / 2; hw, hh = a - t, b - t - foot / K / 2; box((-hw - 0.1, hw + 0.1), (1.12, 1.2), (cz - hh - 0.1, cz + hh + 0.1), glow('bs' + c, c, 0.16), 0)
    hexes((-hw, hw), (cz - hh, cz + hh), 0.36, (1.0, 1.15), back, 0.04, jitter=0.02, tilt=1.6)
    for s in (-1, 1): box((min(s * hw - 0.02, s * hw + 0.1), max(s * hw - 0.02, s * hw + 0.1)), (0, 1.2), (cz - hh, cz + hh), S2, 0.0)
    box((-hw - 0.1, hw + 0.1), (0, 1.2), (cz + hh - 0.02, cz + hh + 0.1), S2, 0)
    if floor: box((-hw - 0.05, hw + 0.05), (-0.02, 1.2), (cz - hh - 0.1, cz - hh + 0.13), S1, 0.04); box((-hw * 0.72, hw * 0.72), (-0.06, 0.0), (cz - hh + 0.03, cz - hh + 0.07), glow('fl' + c, c, 5), 0.01)
    box((-hw * 0.62, hw * 0.62), (0.16, 0.34), (cz + hh - 0.09, cz + hh - 0.02), glow('top' + c, '#ffffff' if c != LIME else '#f2ffd0', 6), 0.02)
    area((0, 0.3, cz + hh - 0.12), (0, 0.75, cz - hh), (hw * 1.3, 0.3), '#ffffff', 34 * hw * hh); area((0, 0.4, cz + hh - 0.14), (0, 1.0, cz), (hw * 1.5, 0.3), c, 110 * hw * hh); area((0, 0.2, cz - hh + 0.2), (0, 1.1, cz + hh * 0.3), (hw * 1.3, 0.2), c, 40 * hw * hh)
    for x in (-a + 0.14, a - 0.14):
        for z in (-b + 0.15, b - 0.15): bolt(x, z, 0.045, S2, -0.17)
    flat(w, h, (0, 0), 3); shoot(name, True)
    for o in set(bpy.data.objects) - keep: bpy.data.objects.remove(o)
def niches():
    night(1.0); suns(0.8)
    for tag, c in (('c', CYAN), ('v', VIOLET), ('a', '#ffb020'), ('g', LIME)): niche(120, 176, 't3-' + tag, c, foot=44); niche(183, 206, 't2-' + tag, c, foot=52)
    niche(183, 150, 'tw-v', VIOLET, floor=False)
def wides():                                                                           # across the whole page (the second bundle), and at the top of a product's sheet
    night(1.0); suns(0.8); niche(374, 190, 't1-g', LIME, foot=56)
    for tag, c in (('c', CYAN), ('v', VIOLET), ('a', '#ffb020'), ('g', LIME)): niche(330, 178, 'ts-' + tag, c)

def dome(pts, y, h, m, n=14):                                                          # a soft key: an outline swelling toward you by h
    cx, cz = sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts); ix = max(abs(p[0] - cx) for p in pts); iz = max(abs(p[1] - cz) for p in pts); d = min(ix, iz); bm = bmesh.new(); rows = []
    for k in range(n + 1):
        t = k / n; q = 1 - (1 - t) * 1.0; inset = d * 0.92 * (1 - math.sqrt(max(0, 1 - q * q))); up = h * math.sin(q * math.pi / 2) ** 0.8
        sx, sz = (ix - inset) / ix, (iz - inset) / iz; rows.append([bm.verts.new((cx + (px - cx) * sx, y - up, cz + (pz - cz) * sz)) for px, pz in pts])
    bk = [bm.verts.new((px, y + 0.3, pz)) for px, pz in pts]; rows = [bk] + rows
    for a, b in zip(rows, rows[1:]):
        for i in range(len(pts)): j = (i + 1) % len(pts); bm.faces.new((a[i], a[j], b[j], b[i]))
    bm.faces.new(rows[-1]); return obj(bm, 'dome', m, 1.2)
# ---------- the buttons: a glossy key in a steel surround ----------
def keys():
    night(1.0, '#1a1040'); suns(1.0); area((-2, -8, 6), (0, 0, 0.3), (9, 1.0), '#ffffff', 360); ink = mat('ink', '#05070f', 0.2, 0.5)
    def two(name, top, low, h, power):
        m = mat(name, low, 0.0, 0.16, coat=1.0); N, L = m.node_tree.nodes, m.node_tree.links; g = N.new('ShaderNodeNewGeometry'); x = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], x.inputs[0]); q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; q.inputs[1].default_value = -h; q.inputs[2].default_value = h; L.new(x.outputs[2], q.inputs[0])
        c = N.new('ShaderNodeMix'); c.data_type = 'RGBA'; c.inputs[6].default_value = (*lin(low), 1); c.inputs[7].default_value = (*lin(top), 1); L.new(q.outputs[0], c.inputs[0]); b = N['Principled BSDF']; L.new(c.outputs[2], b.inputs['Base Color']); L.new(c.outputs[2], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = power; return m
    for name, top, low, lip in (('blue', '#4fc4ff', '#0f6df0', '#073a9c'), ('violet', '#c58bff', '#7a2cf0', '#3f0f9e'), ('green', '#a8ff3c', '#21c40c', '#0c7a0e'), ('orange', '#ffc04a', '#ff6a10', '#a83203'), ('grey', '#8592b8', '#4a5680', '#262d4c')):
        a, b, r = 60 / K, 22 / K, 0.30; made = [prism(rrect(0, 0, a - 0.02, b - 0.02, r), (0.1, 0.5), ink, 0.03), prism(rrect(0, -0.01, a - 0.08, b - 0.08, r - 0.05), (-0.06, 0.4), mat('lip' + name, lip, 0.0, 0.25, coat=0.8), 0.06, 4), dome(rrect(0, 0.05, a - 0.10, b - 0.14, r - 0.04, 16), -0.02, 0.34, two('f' + name, top, low, b - 0.14, 0.30))]
        flat(120, 44, (0, 0), 4); shoot('key-' + name, True)
        for o in made: bpy.data.objects.remove(o)

# ---------- a strip of hazard tape, for what isn't here yet ----------
def tape():
    night(1.0); suns(1.1); Y, B = mat('tY', '#ffb60a', 0.0, 0.36, coat=0.5, grain=0.01), mat('tB', '#0d0e15', 0.0, 0.4, coat=0.5); a = 2.35; h = 0.30; n = 60
    def strip(x0, x1, m, zz, dy, off=lambda x, z: 0.0):
        bm = bmesh.new(); r = []
        for i in range(n + 1):
            x = x0 + (x1 - x0) * i / n; y = -0.05 + 0.035 * math.sin(x * 4.1) + 0.02 * math.sin(x * 9.7 + 1) + dy; r.append([bm.verts.new((x + off(x, z), y, z + 0.012 * math.sin(x * 3))) for z in zz])
        for p, q in zip(r, r[1:]): bm.faces.new((p[0], q[0], q[1], p[1]))
        return obj(bm, 'tape', m, 3)
    strip(-a, a, Y, (-h, h), 0); 
    for z0, z1 in ((h - 0.10, h - 0.005), (-h + 0.005, -h + 0.10)):
        for i in range(24): x = -a + 0.02 + i * 2 * a / 24; strip(x, x + a / 24 * 1.0, B, (z0, z1), -0.004, lambda x, z: 0.08 * (z - z0) / (z1 - z0))
    flat(196, 32, (0, 0), 3); shoot('tape', True)

# ---------- scenes ----------
def floor(col='#0d1230', rough=0.12, y=(-30, 30)): return box((-40, 40), y, (-0.5, 0), mat('floor', col, 0.3, rough, coat=0.6, grain=0.01), 0)
def stage(at, r, h, c=CYAN, st=14):                                                    # a round platform with a ring of light and hazard blocks, as on Home
    S1, S2, D = STEEL(); x, y, z = at
    lathe([(0.001, h), (r * 0.80, h), (r * 0.84, h - 0.03), (r * 0.86, h - 0.10), (r * 0.94, h - 0.12), (r, h - 0.20), (r, h * 0.35), (r * 1.06, h * 0.25), (r * 1.06, 0), (0.001, 0)], S2, 160, (x, y, z)); lathe([(r * 0.845, h - 0.035), (r * 0.865, h - 0.095), (r * 0.90, h - 0.095), (r * 0.90, h - 0.05)], glow('rg' + c, c, 12), 160, (x, y, z), hollow=True)
    Y = mat('hy', '#ffab0f', 0.1, 0.3, coat=0.6)
    for i in range(st):
        a = 2 * math.pi * i / st
        o = box((-r * 0.10, r * 0.10), (-0.03, 0.03), (h * 0.38, h - 0.26), Y if i % 2 else S1, 0.02); o.location = (x + (r + 0.005) * math.cos(a), y + (r + 0.005) * math.sin(a), z); o.rotation_euler = (0, 0, a + math.pi / 2)
def bay(c=VIOLET, y=8.0, z=4.4, r=3.4, wall_='#1b2a66', seam_='#4a2cff', light=None, hot=3.0):      # the wall behind: hexes, and a round hatch full of light
    W_, sm = mat('bw', wall_, 0.6, 0.30, grain=0.01, wear=0.8), glow('bs', seam_, 2.2); S1, S2, D = STEEL(); box((-16, 16), (y + 1.4, y + 1.6), (-8, 16), sm, 0)
    hexes((-9, 9), (-2, 12), 0.98, (y, y + 1.2), W_, 0.07, keep=lambda x_, z_: math.hypot(x_, z_ - z) > r + 1.0, jitter=0.35, gap=1.045)
    lathe([(r, y + 1.3), (r, y - 0.7), (r + 0.15, y - 1.0), (r + 0.55, y - 1.1), (r + 0.7, y - 0.95), (r + 0.7, y - 0.65), (r + 1.1, y - 0.65), (r + 1.25, y - 0.5), (r + 1.25, y + 1.3)], S1, 200, (0, 0, z), 'Y', hollow=True); lathe([(r + 0.28, y - 1.12), (r + 0.42, y - 1.12), (r + 0.42, y - 0.9), (r + 0.28, y - 0.9)], glow('hr' + c, c, 14), 200, (0, 0, z), 'Y', hollow=True)
    for k in range(16): a = 2 * math.pi * k / 16; o = box((-0.22, 0.22), (y - 1.0, y - 0.4), (-0.3, 0.3), S2, 0.05); o.location = ((r + 0.92) * math.cos(a), 0, z + (r + 0.92) * math.sin(a)); o.rotation_euler = (0, -a + math.pi / 2, 0)
    m = glow('in' + c, c, 1.0); nt = m.node_tree; tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeVectorMath'); sp.operation = 'MULTIPLY'; sp.inputs[1].default_value = (1, 0, 1); ln = nt.nodes.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; dv = nt.nodes.new('ShaderNodeMath'); dv.operation = 'DIVIDE'; dv.inputs[1].default_value = r; rp = nt.nodes.new('ShaderNodeValToRGB'); e = nt.nodes['Emission']
    nt.links.new(tc.outputs['Object'], sp.inputs[0]); nt.links.new(sp.outputs[0], ln.inputs[0]); nt.links.new(ln.outputs['Value'], dv.inputs[0]); nt.links.new(dv.outputs[0], rp.inputs[0]); nt.links.new(rp.outputs[0], e.inputs[0]); e.inputs[1].default_value = hot
    q = rp.color_ramp.elements; A_, B_, C_ = light or ('#ffffff', c, '#12063a'); q[0].color = (*lin(A_), 1); q[1].color = (*lin(C_), 1); u = q.new(0.42); u.color = (*lin(B_), 1); lathe([(0.001, y + 1.2), (r + 0.1, y + 1.2), (r + 0.1, y + 1.25)], m, 120, (0, 0, z), 'Y')
def inside(at, col='#ffc24a', power=260, size=0.9): area(at, (at[0], at[1] - 0.4, at[2] + 5), size, col, power, 150)
def hero():                                                                            # the offer at the top of the Shop: two Large Cases, open, and what comes out of them
    night(1.0, '#0c1238'); floor(); bay(VIOLET, light=('#fff3ff', '#b44bff', '#1b0a5c'), hot=2.4); stage((0, 1.2, 0), 4.6, 0.75)
    case('toolbox', (-1.78, -2.6, 0.75), 4.6, 12, 70); case('toolbox', (1.86, -1.9, 0.75), 4.6, -14, 70)
    for x, y in ((-1.75, -1.9), (1.8, -1.2)): inside((x, y, 1.6), '#ffcf6a', 46)
    robot('cheer', '#f2f6f7', 'plastic', (-2.9, 2.2, 1.5), 16, 0.104); robot('crossed', '#9b5cff', 'metal', (2.95, 2.4, 1.3), -18, 0.104)
    glb('star', (-0.62, -2.6, 4.15), 1.2, 20, (40, 12)); glb('bomb', (0.95, -1.8, 4.2), 1.15, 25, (10, 12)); glb('battery', (-0.35, -0.6, 5.5), 1.5, 24, (14, -18)); glb('bear', (0.12, -3.2, 2.75), 1.0, 14, (0, 6)); glb('crawler', (1.1, -0.2, 6.3), 1.5, -24, (30, -12))
    for at, s, t in [((-2.75, -3.2, 3.9), 0.56, (30, 40, 10)), ((3.5, -2.8, 3.5), 0.54, (-20, 10, 40)), ((-4.35, 1.4, 7.5), 0.74, (40, 20, 30)), ((4.5, 1.6, 7.6), 0.74, (-30, 20, 20)), ((-2.0, 3.6, 8.4), 0.6, (40, 10, 30)), ((2.4, 3.6, 8.5), 0.6, (10, 50, 0)), ((-4.5, -2.6, 2.9), 0.6, (10, -30, 20)), ((4.45, -2.6, 2.6), 0.6, (10, 40, 0))]: credit(Vector(at), s, t)
    area((-6, -8, 9), (-1, 0, 2.5), 5, '#f2f6ff', 900); area((6, -9, 4), (1, 0, 2), 5, '#b9a0ff', 380); area((-8, 4, 5), (-2, 1, 3), (2, 6), CYAN, 1100); area((8, 4, 6), (2, 1, 3), (2, 6), PINK, 1100); area((0, 5.5, 9.5), (0, 0, 2), 5, VIOLET, 900)
    camera((0, -16.5, 4.6), (0, 0, 4.05), 1206, 1080, fov=31, focus=16.6, fstop=1.6); shoot('hero')
def poster(name, w=183, h=150): camera_ = sc.camera; sc.render.resolution_x = round(w * 3 * SCALE); sc.render.resolution_y = round(h * 3 * SCALE); shoot(name)
def keylights(k=1.0, l=CYAN, r=PINK): area((-5, -8, 8), (0, 0, 2.4), 4, '#f2f6ff', 700 * k); area((6, -8, 3), (0, 0, 2), 5, '#c9b8ff', 240 * k); area((-6, 4, 5), (0, 0, 3), (2, 6), l, 900 * k); area((6, 4, 5), (0, 0, 3), (2, 6), r, 900 * k)
def p_skins():
    night(1.0, '#0c1238'); bay(PINK, y=6, z=3.6, r=3.0, light=('#fff0f8', '#ff3fae', '#2a0648')); keylights()
    robot('flex', '#ffbf3a', 'metal', (0, -0.4, -0.6), 4, 0.1); robot('crossed', '#36d23c', 'plastic', (-2.45, 1.6, -0.3), 22, 0.1); robot('point', '#2f86ff', 'metal', (2.5, 1.6, -0.3), -24, 0.1)
    camera((0, -15, 3.9), (0, 0, 3.25), 549, 450, fov=25.5, focus=15, fstop=1.8); poster('p-skins')
def p_dances():
    night(0.8, '#0c0a2c'); S1, S2, D = STEEL(); cols = [PINK, VIOLET, CYAN, '#3a5bff', LIME, AMBER]; q = random.Random(5)
    for i in range(-7, 8):
        for j in range(-4, 9): box((i * 1.1 - 0.52, i * 1.1 + 0.52), (j * 1.1 - 0.52, j * 1.1 + 0.52), (-0.2, 0), (lambda c, lit: mat('t%d%d' % (i, j), c, 0.0, 0.16, coat=1.0, emit=c, power=2.2 if lit else 0.25))(q.choice(cols), q.random() < 0.5), 0.05)
    box((-20, 20), (-12, 14), (-0.5, -0.15), D, 0); bay(VIOLET, y=9, z=4.2, r=2.6, light=('#f6e8ff', '#9a3bff', '#12063a'), hot=1.6)
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=18, radius=0.95); o = obj(bm, 'mirrorball', mat('mb', '#dfe9ff', 1.0, 0.05), 0.01); o.location = (1.95, 2.0, 5.05); lathe([(0.04, 5.9), (0.04, 9)], S1, 12, (1.95, 2.0, 0))
    for p in o.data.polygons: p.use_smooth = False
    robot('danceB', '#f2f6f7', 'plastic', (-0.2, 0, 0), 14, 0.1); robot('danceA', '#ff2a96', 'plastic', (-3.1, 3.4, 0), 24, 0.1); robot('danceC', '#2f86ff', 'plastic', (3.0, 3.8, 0), -10, 0.1)
    for x, c in ((-4, PINK), (0, CYAN), (4, LIME)): area((x, 1.0, 9.5), (x * 0.3, 0, 1), 0.8, c, 520, 50)
    keylights(0.5); camera((0, -15, 3.8), (0, 0, 2.9), 549, 450, fov=25.5, focus=15, fstop=1.8); poster('p-dances')
def p_songs():
    night(1.0, '#0c1238'); floor('#140a30'); bay(CYAN, y=8, z=3.2, r=3.0, light=('#f0fdff', '#1ab7ff', '#071a5c'), hot=1.8); S1, S2, D = STEEL(); black, rub, G = mat('vinyl', '#0a0a10', 0.2, 0.16, coat=1.0), mat('rub', '#14141c', 0.0, 0.5), mat('cone', '#d9dfee', 1.0, 0.2)
    def speaker(x, y, s, t, c):
        e = bpy.data.objects.new('sp', None); sc.collection.objects.link(e); ps = [box((-1.15, 1.15), (0, 1.6), (0, 4.4), S2, 0.12, 4), ring(rrect(0, 2.2, 1.05, 2.1, 0.2), rrect(0, 2.2, 0.95, 2.0, 0.16), (-0.05, 0.1), glow('sl' + c, c, 6), 0)]
        for z, r in ((1.45, 0.86), (3.35, 0.58)): ps += [lathe([(r, -0.08), (r, 0.1), (r * 0.86, 0.08), (r * 0.84, -0.04), (r * 0.94, -0.10)], G, 80, (0, 0, z), 'Y', hollow=True), lathe([(0.001, 0.02), (r * 0.26, 0.05), (r * 0.30, 0.22), (r * 0.70, -0.02), (r * 0.80, -0.03), (r * 0.86, 0.06), (r * 0.86, 0.3)], rub, 80, (0, 0, z), 'Y'), ball((0, 0.10, z), r * 0.28, G, None, 32)]
        for p_ in ps: p_.parent = e
        e.location = (x, y, 0); e.scale = (s,) * 3; e.rotation_euler = (0, 0, math.radians(t))
    speaker(-2.9, 2.6, 1.15, 16, PINK); speaker(2.9, 2.6, 1.15, -16, VIOLET)
    e = bpy.data.objects.new('rec', None); sc.collection.objects.link(e); prof = [(0.001, 0.0), (0.72, 0.0)]; r = 0.80
    while r < 2.02: prof += [(r, 0.0), (r + 0.012, 0.012), (r + 0.024, 0.0)]; r += 0.055 if int(r * 10) % 5 else 0.11
    prof += [(2.06, 0.0), (2.1, 0.03), (2.1, 0.07), (0.001, 0.07)]
    for o in (lathe(prof, black, 220, axis='Y'), lathe([(0.001, -0.012), (0.70, -0.012), (0.70, 0.01)], mat('label', '#ff2aa0', 0.0, 0.25, coat=0.6, emit='#ff2aa0', power=0.5), 80, axis='Y'), lathe([(0.40, -0.02), (0.46, -0.02), (0.46, 0), (0.40, 0)], mat('label2', '#fff24a', 0.0, 0.25, coat=0.6, emit='#fff24a', power=0.4), 80, axis='Y', hollow=True), lathe([(0.001, -0.03), (0.09, -0.03), (0.09, 0.02)], black, 40, axis='Y')): o.parent = e
    e.location = (0, -0.6, 2.2); e.rotation_euler = (math.radians(-10), 0, math.radians(-16)); keylights(0.9); area((-3, -7, 4), (0, -0.6, 2.2), (0.4, 4), '#ffffff', 120); area((4, -5, 6), (0, -0.6, 2.2), (0.3, 4), CYAN, 260)
    camera((0, -14, 3.2), (0, 0, 2.5), 549, 450, fov=25, focus=13.6, fstop=2.2); poster('p-songs')
def pic(path, w, at, turn, lean=0, rim=CYAN, crop=None):                               # a picture in a lit frame
    S1, S2, D = STEEL(); im = bpy.data.images.load(path); W_, H_ = im.size; u0, v0, u1, v1 = crop or (0, 0, 1, 1); h = w * H_ * (v1 - v0) / (W_ * (u1 - u0)); e = bpy.data.objects.new('pic', None); sc.collection.objects.link(e)
    m = bpy.data.materials.new('pic'); m.use_nodes = True; t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; b = m.node_tree.nodes['Principled BSDF']; m.node_tree.links.new(t.outputs[0], b.inputs['Base Color']); m.node_tree.links.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 0.9; b.inputs['Roughness'].default_value = 0.2
    bm = bmesh.new(); uv = bm.loops.layers.uv.new('uv'); f = bm.faces.new([bm.verts.new((x * w / 2, 0, z * h / 2)) for x, z in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
    for l, c in zip(f.loops, ((u0, v0), (u1, v0), (u1, v1), (u0, v1))): l[uv].uv = c
    for o in (obj(bm, 'p', m), ring(rrect(0, 0, w / 2 + 0.16, h / 2 + 0.16, 0.2), rrect(0, 0, w / 2 - 0.02, h / 2 - 0.02, 0.1), (-0.1, 0.12), S1, 0.04), ring(rrect(0, 0, w / 2 + 0.03, h / 2 + 0.03, 0.12), rrect(0, 0, w / 2 - 0.02, h / 2 - 0.02, 0.1), (-0.115, 0), glow('pr' + rim, rim, 5), 0), box((-w / 2, w / 2), (0.03, 0.1), (-h / 2, h / 2), D, 0)): o.parent = e
    e.location = at; e.rotation_euler = (math.radians(lean), 0, math.radians(turn))
def p_backgrounds():
    night(0.9, '#0c1238'); floor('#0f0c34'); bay(VIOLET, y=8, z=3.4, r=3.2, light=('#f4e8ff', '#8a3bff', '#10063a'), hot=1.4); P_ = [os.path.join(SRC, f) for f in ('shop/arenapic.webp', 'shop/clubpic.webp', 'home_lab/painting.webp')]
    pic(P_[1], 2.5, (-2.55, 1.4, 2.6), 24, -4, PINK, (0.0, 0.1, 1, 0.9)); pic(P_[2], 2.5, (2.55, 1.4, 2.6), -24, -4, AMBER, (0.0, 0.1, 1, 0.9)); pic(P_[0], 2.6, (0, -0.4, 2.75), 0, -4, CYAN, (0.0, 0.08, 1, 0.92)); keylights(0.35)
    camera((0, -14, 3.0), (0, 0, 2.7), 549, 450, fov=31.5); poster('p-backgrounds')
def p_arenas():                                                                        # an arena, small enough to carry: its floor, its walls, a robot at each end
    night(0.9, '#0c1238'); S1, S2, D = STEEL(); bay(CYAN, y=12, z=3.2, r=4.2, light=('#eafcff', '#1597ff', '#06124a'), hot=1.5); L, W_ = 4.3, 2.75; e0 = set(bpy.data.objects)
    box((-W_ - 0.25, W_ + 0.25), (-L - 0.25, L + 0.25), (-0.7, -0.05), S2, 0.12, 4); box((-W_, W_), (-L, L), (-0.1, 0), glow('fs', '#2b6dff', 5), 0); tile = mat('tile', '#5266b8', 0.2, 0.2, coat=0.8, wear=0.6)
    r = 0.42; w, h = r * math.sqrt(3) * 1.06, r * 1.5 * 1.06
    for j in range(-7, 8):
        for i in range(-5, 6):
            x, y = (i + (j % 2) / 2) * w, j * h
            if abs(x) < W_ - 0.1 and abs(y) < L - 0.1: o = prism(hexa(r), (0, 0.12), tile, 0.03, 2); o.rotation_euler = (math.radians(-90), 0, 0); o.location = (x, y, 0.06)
    for s in (-1, 1):
        box((s * (W_ + 0.08) - 0.14, s * (W_ + 0.08) + 0.14), (-L - 0.2, L + 0.2), (-0.1, 0.62), S1, 0.06); box((s * (W_ + 0.08) - 0.05, s * (W_ + 0.08) + 0.05), (-L, L), (0.60, 0.66), glow('wl%d' % s, CYAN if s < 0 else PINK, 12), 0.02)
        box((-W_ - 0.2, W_ + 0.2), (s * (L + 0.08) - 0.14, s * (L + 0.08) + 0.14), (-0.1, 0.4), S1, 0.05); lathe([(0.001, 0.3), (0.75, 0.3), (0.85, 0.2), (0.85, 0)], S1, 60, (0, s * (L - 1.1), 0.06)); lathe([(0.62, 0.31), (0.70, 0.31), (0.70, 0.28), (0.62, 0.28)], glow('dl%d' % s, CYAN if s < 0 else PINK, 14), 60, (0, s * (L - 1.1), 0.06), hollow=True)
    robot('fists', '#f2f6f7', 'plastic', (0, -(L - 1.1), 0.36), 180, 0.036); robot('fists', '#ff3b33', 'plastic', (0, L - 1.1, 0.36), 0, 0.036); glb('ridge', (-0.9, 1.2, 0.1), 1.5, 0); glb('cannon', (1.4, -1.5, 0.1), 1.1, 200); glb('battery', (1.5, 1.7, 0.1), 0.8, 10); glb('star', (-0.3, -0.6, 0.6), 0.6, 20, (60, 0))
    e = bpy.data.objects.new('arena', None); sc.collection.objects.link(e)
    for o in set(bpy.data.objects) - e0 - {e}:
        if o.parent is None: o.parent = e
    e.rotation_euler = (0, 0, math.radians(-34)); e.location = (0, 0, 1.9); area((0, -1, -2.5), (0, 0, 2), 4, VIOLET, 500); area((0, -3, 12), (0, 0, 2), 6, '#eaf2ff', 1300); keylights(1.2)
    camera((0, -15, 11.2), (-0.1, 0, 2.15), 549, 450, fov=23.5); poster('p-arenas')
def p_assets():                                                                        # things to stand in an arena
    night(1.0, '#0c1238'); floor('#120c34'); bay(LIME, y=8, z=3.0, r=3.0, light=('#fbffe8', '#7bea1a', '#0b2a10'), hot=1.5); S1, S2, D = STEEL(); Y, O, W_ = mat('by', '#ffb60a', 0.15, 0.3, coat=0.7, wear=0.6), mat('co', '#ff5a12', 0.0, 0.3, coat=0.6), mat('wh', '#f2f4fa', 0.0, 0.3, coat=0.5)
    def barrel(x, y, s, t, m, gl): z = [(0.001, 0), (0.80, 0), (0.86, 0.05), (0.86, 0.12), (0.80, 0.18), (0.80, 0.78), (0.86, 0.84), (0.86, 0.92), (0.80, 0.98), (0.80, 1.58), (0.86, 1.64), (0.86, 1.72), (0.80, 1.78), (0.80, 2.3), (0.86, 2.36), (0.86, 2.44), (0.74, 2.44), (0.74, 2.36), (0.001, 2.36)]; o = lathe(z, m, 120, (x, y, 0)); o.scale = (s,) * 3; o2 = lathe([(0.001, 2.33), (0.73, 2.33), (0.73, 2.40), (0.001, 2.40)], gl, 80, (x, y, 0)); o2.scale = (s,) * 3; h = prism(hexa(0.44, 0, 1.28), (-0.88, -0.7), D, 0.02); h.location = (x, y, 0); h.scale = (s,) * 3; h.rotation_euler = (0, 0, math.radians(t)); h2 = prism(hexa(0.30, 0, 1.28), (-0.90, -0.7), gl, 0.01); h2.location = (x, y, 0); h2.scale = (s,) * 3; h2.rotation_euler = (0, 0, math.radians(t))
    ooze = mat('ooze', '#8dff1a', 0.0, 0.08, coat=1.0, emit='#7dff12', power=1.6); barrel(-1.75, 0.4, 1.32, 12, Y, ooze); barrel(-3.3, 2.4, 1.32, 20, S1, ooze)
    for x, s in ((-1.05, 0.22), (-1.55, 0.16), (-2.2, 0.2)): ball((x, -0.66 + abs(x + 1.7) * 0.4, 3.05), s * 0.9, ooze, (0, 0, -3.2), 24)
    lathe([(0.001, 0.03), (1.3, 0.03), (1.42, 0.0)], ooze, 80, (-1.5, -0.9, 0)).scale = (1.1, 0.6, 1)
    lathe([(0.95, 0), (0.95, 0.10), (0.62, 0.12), (0.50, 0.55), (0.40, 0.9)], O, 80, (0.55, -1.2, 0)); lathe([(0.40, 0.9), (0.29, 1.3)], W_, 80, (0.55, -1.2, 0)); lathe([(0.29, 1.3), (0.14, 1.85), (0.05, 1.9), (0.001, 1.9)], O, 80, (0.55, -1.2, 0))
    for z in (0.55, 1.35): stripes((-1.55, 1.55), (z, z + 0.5), -0.06, 9, 0.6)
    b = [o for o in bpy.data.objects if o.name.startswith(('box', 'prism')) and any(m and m.name.startswith('haz') for m in o.data.materials)] + [box((x - 0.12, x + 0.12), (0.0, 0.25), (0, 2.1), S1, 0.04) for x in (-1.2, 1.2)] + [ball((x, 0.1, 2.3), 0.2, glow('wl', AMBER, 10), None, 24) for x in (-1.2, 1.2)]; e = bpy.data.objects.new('bar', None); sc.collection.objects.link(e)
    for o in b: o.parent = e
    e.location = (2.45, 1.0, 0); e.rotation_euler = (0, 0, math.radians(-20)); e.scale = (1.3,) * 3; keylights(0.9, LIME, AMBER)
    camera((0, -14, 3.4), (0, 0, 1.9), 549, 450, fov=26, focus=14, fstop=2); poster('p-assets')
# ---------- what money looks like by the pile: the owner's Cosmic Credits, dropped in a heap, and the owner's U-Bucks, strapped in stacks ----------
def heap(r, h, size, seed=3):                                                          # credits lying down the sides of a heap r wide and h high, a few more on the floor round it
    random.seed(seed); out = []
    def lay(at, n, spin): out.append(Matrix.Translation(at) @ Vector(n).normalized().to_track_quat('Z', 'Y').to_matrix().to_4x4() @ Matrix.Rotation(spin, 4, 'Z') @ Matrix.Rotation(math.radians(-90), 4, 'X'))
    L = max(2, round(h / (size * 0.17)))
    for k in range(L):
        z = h * k / L + size * 0.09; q = r * (1 - k / L); m = max(1, round(2 * math.pi * q / (size * 0.72)))
        for i in range(m):
            a = 2 * math.pi * (i + (k % 2) * 0.5 + rnd(-0.18, 0.18)) / m; d = q * rnd(0.92, 1.05); lay((math.cos(a) * d, math.sin(a) * d * 0.85, z), (math.cos(a) * h * 0.62 + rnd(-0.16, 0.16) * r, math.sin(a) * h * 0.62 + rnd(-0.16, 0.16) * r, r), rnd(0, 6.28))
    lay((0, 0, h + size * 0.10), (0.16, -0.42, 1), 0.5)
    for i in range(round(r * 4)): a = rnd(math.pi * 1.04, math.pi * 1.96) if i % 3 else rnd(-0.3, 0.3) + (math.pi if i % 2 else 0); d = r * rnd(1.35, 1.6); lay((math.cos(a) * d * 1.05, math.sin(a) * d * 0.9, size * 0.085), (rnd(-0.03, 0.03), rnd(-0.03, 0.03), 1), rnd(0, 6.28))
    return out
def coins(ms, size):
    global CR
    if not CR: CR = credits()
    src, mid, big, thin = CR; up = {0: Matrix.Rotation(math.radians(90), 4, 'Z'), 1: Matrix.Identity(4), 2: Matrix.Rotation(math.radians(90), 4, 'X')}[thin]
    for m in ms:
        for s in src: o = s.copy(); sc.collection.objects.link(o); o.matrix_world = m @ Matrix.Scale(size / big, 4) @ up @ Matrix.Translation(-mid) @ s.matrix_world
def stack(at, w, h, turn=0, lean=(0, 0)):                                              # a strapped stack of U-Bucks lying down
    buck((0, 0, -50), 1, (0, 0, 0)); ar = BK['ar']; d = w * ar; em = bpy.data.objects.new('stack', None); sc.collection.objects.link(em); made = []
    paper = bpy.data.materials.get('paper') or mat('paper', '#d9d2ff', 0.0, 0.6)
    if not paper.get('cut'):
        paper['cut'] = 1; N, L = paper.node_tree.nodes, paper.node_tree.links; tc = N.new('ShaderNodeTexCoord'); wv = N.new('ShaderNodeTexWave'); wv.bands_direction = 'Z'; wv.inputs['Scale'].default_value = 14; wv.inputs['Distortion'].default_value = 1.2; wv.inputs['Detail'].default_value = 3; L.new(tc.outputs['Object'], wv.inputs['Vector'])
        rm = N.new('ShaderNodeValToRGB'); rm.color_ramp.elements[0].color = (*lin('#7f74c4'), 1); rm.color_ramp.elements[1].color = (*lin('#f3efff'), 1); L.new(wv.outputs['Color'], rm.inputs[0]); L.new(rm.outputs[0], N['Principled BSDF'].inputs['Base Color'])
    made.append(box((-w * 0.485, w * 0.485), (-d * 0.47, d * 0.47), (0, h), paper, 0.012, 2)); strap = bpy.data.materials.get('strap') or mat('strap', '#7a2cf0', 0.0, 0.3, coat=0.9)
    made.append(box((-w * 0.10, w * 0.10), (-d * 0.49, d * 0.49), (-0.012, h + 0.016), strap, 0.012, 2)); n0 = set(bpy.data.objects); buck((0, 0, h + 0.006), w, (-90, 0, 0), 0.0); made += [o for o in bpy.data.objects if o not in n0]
    for o in made: o.parent = em
    em.location = at; em.rotation_euler = (math.radians(lean[0]), math.radians(lean[1]), math.radians(turn)); return em
def moneylight(): night(1.5, '#0a1030'); area((-3, -8, 9), (0, 0, 0.6), 3, '#ffffff', 1500); area((5, -9, 3), (0, 0, 0.8), 4, '#dcd2ff', 420); area((-5, 4, 4), (0, 0, 0.8), (2, 5), CYAN, 700); area((5, 4, 4), (0, 0, 0.8), (2, 5), PINK, 420)
def clearall(): [bpy.data.objects.remove(o) for o in list(sc.objects)]
def piles():
    cam = lambda z, s, h=300: camera((0, -20, 8.6), (0, 0, z), 330, h, ortho=s)
    for name, r, h, size, s, z in (('cr-m', 0.72, 0.52, 1.1, 3.9, 0.35), ('cr-l', 1.35, 1.35, 1.0, 5.3, 0.65)): moneylight(); coins(heap(r, h, size), size); cam(z, s); shoot(name, True); clearall()
    moneylight(); stack((0, 0, 0), 2.5, 0.34, -14); buck((-0.35, -0.1, 0.86), 2.3, (-66, 14, 8), 0.10); buck((0.45, 0.35, 1.22), 2.2, (-54, -16, -12), 0.14); cam(0.80, 3.7); shoot('bk-s', True); clearall()
    moneylight(); stack((-0.92, 0.25, 0), 2.2, 0.36, 12); stack((1.0, 0.45, 0), 2.2, 0.36, -10); stack((0.0, -0.75, 0), 2.2, 0.36, -3); stack((-0.1, 0.12, 0.38), 2.2, 0.36, 7); stack((0.1, 0.25, 0.76), 2.2, 0.36, -13); buck((0.95, -0.2, 1.75), 1.7, (-50, 20, -18), 0.16); cam(0.78, 4.9); shoot('bk-m', True); clearall()
    moneylight(); case('toolbox', (0, 0.9, 0), 6.2, 0, 76)
    for x, y, z, t in ((-0.95, 1.1, 1.55, 5), (0.95, 1.1, 1.55, -6), (0, 1.05, 1.62, 2), (-0.5, 1.2, 1.94, -8), (0.55, 1.2, 1.94, 9), (0, 1.25, 2.32, -3)): stack((x, y, z), 1.75, 0.36, t)
    stack((-1.7, -1.5, 0), 1.9, 0.36, 24); stack((1.75, -1.45, 0), 1.9, 0.36, -22); stack((1.7, -1.4, 0.38), 1.9, 0.36, -8)
    buck((-1.75, 0.2, 2.9), 1.7, (-64, 24, 16), 0.18); buck((1.75, 0.1, 3.2), 1.6, (-58, -22, -20), 0.18); cam(1.55, 6.4); shoot('bk-l', True)
def spark(a, b, m, n=9, w=0.05, amp=0.35, seed=1):                                      # a bolt of electricity between two points
    q = random.Random(seed); cu = bpy.data.curves.new('z', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = w; cu.bevel_resolution = 3; sp = cu.splines.new('POLY'); sp.points.add(n); a, b = Vector(a), Vector(b)
    for i, p in enumerate(sp.points): t = i / n; v = a.lerp(b, t) + Vector((q.uniform(-1, 1), q.uniform(-0.4, 0.4), q.uniform(-1, 1))) * amp * math.sin(math.pi * t); p.co = (*v, 1); p.radius = 1 - 0.5 * abs(t - 0.5)
    o = bpy.data.objects.new('z', cu); sc.collection.objects.link(o); cu.materials.append(m); return o
def arc(a, b, m, w=0.03, amp=0.9, seed=1, deep=6, forks=5):                              # lightning: halved and knocked aside again and again, with thin forks that die out
    q = random.Random(seed); out = []
    def run(p, r, amp, deep):
        pts = [Vector(p), Vector(r)]
        for _ in range(deep):
            n = [pts[0]]
            for u, v in zip(pts, pts[1:]): c = (u + v) / 2; n += [c + Vector((q.uniform(-1, 1), q.uniform(-.3, .3), q.uniform(-.35, .35))) * amp, v]
            pts = n; amp *= 0.52
        return pts
    def lay(pts, w, tail):
        cu = bpy.data.curves.new('z', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = w; cu.bevel_resolution = 2; sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
        for i, v in enumerate(pts): t = i / (len(pts) - 1); sp.points[i].co = (*v, 1); sp.points[i].radius = (1 - 0.93 * t) if tail else 1 - 0.35 * math.sin(math.pi * t) * q.uniform(0.3, 1)
        o = bpy.data.objects.new('z', cu); sc.collection.objects.link(o); cu.materials.append(m); out.append(o)
    main = run(a, b, amp, deep); lay(main, w, False); d = (Vector(b) - Vector(a)).normalized()
    for i in range(forks): s = main[int(len(main) * q.uniform(0.08, 0.8))]; L = q.uniform(0.7, 1.9); side = 1 if i % 2 else -1; lay(run(s, s + d * L * 0.75 + Vector((side * L * q.uniform(0.45, 0.8), -0.1, 0)), amp * 0.28, 4), w * 0.5, True)
    return out
def p_duel():
    night(0.9, '#0c1238'); floor('#0d0f34'); bay(VIOLET, y=9, z=4.0, r=3.4, light=('#ffffff', '#a84bff', '#12063a'), hot=2.0); stage((0, 1.0, 0), 4.4, 0.6)
    robot('fists', '#f2f6f7', 'plastic', (-1.95, 0, 0.6), 62, 0.105); robot('fists', '#ff3b33', 'plastic', (1.95, 0, 0.6), -62, 0.105); z = glow('zap', '#efe2ff', 30)
    Z = arc((0.1, -0.4, 7.4), (-0.05, -0.4, 0.62), z, 0.036, 0.62, 11, 6, 7) + arc((-0.25, -0.2, 7.3), (0.2, -0.2, 0.62), z, 0.014, 0.8, 23, 6, 3)
    area((0, -0.6, 3.6), (-3, 0, 3), (0.6, 5), '#c08bff', 300); area((0, -0.6, 3.6), (3, 0, 3), (0.6, 5), '#c08bff', 300); area((-7, -7, 6), (-1.5, 0, 3), 4, CYAN, 1100); area((7, -7, 6), (1.5, 0, 3), 4, AMBER, 1000); area((0, -12, 5), (0, 0, 3), 4, '#ffffff', 420); area((-6, 5, 5), (-1, 0, 3), (2, 6), CYAN, 900); area((6, 5, 5), (1, 0, 3), (2, 6), PINK, 900)
    camera((0, -15, 3.9), (0, 0, 3.55), 549, 450, fov=26, focus=15, fstop=1.8); poster('p-duel', 183, 176)
    for o in sc.objects: o.hide_render = o not in Z and o.type != 'CAMERA'                  # the bolt again, alone: tools/shop/pack.py makes its glow from it
    shoot('p-duel-z', True)
def p_practice():
    night(0.9, '#0c1238'); floor('#0d1434'); bay(CYAN, y=9, z=4.0, r=3.4, light=('#f0fdff', '#18a8ff', '#06124a'), hot=1.8); S1, S2, D = STEEL()
    glb('dummy', (1.5, 0.4, 0.45), 5.2, 172); robot('ready', '#f2f6f7', 'plastic', (-2.1, -0.6, 0), 34, 0.1); stage((1.5, 0.4, 0), 2.0, 0.45, LIME, 10); glb('star', (0.1, -2.2, 3.5), 0.95, 20, (30, 30)); keylights(1.0, CYAN, LIME)
    camera((0, -15, 3.8), (0, 0, 2.95), 549, 450, fov=24.5, focus=15, fstop=2); poster('p-practice', 183, 176)

# ---------- the Social tab ----------
def radar():                                                                           # the scope that looks for players near you: a console, its glass, the rings lit in it
    night(1.0); suns(1.0); S1, S2, D = STEEL(); w, h = 366 / K / 2, 260 / K / 2; R = 2.86; cz = 0.0
    ring(rrect(0, 0, w - 0.04, h - 0.04, 0.42), rrect(0, cz, R + 0.16, R + 0.16, R + 0.16, 40), (-0.16, 0.5), S1, 0.07, 4)
    lathe([(R + 0.2, 0.2), (R + 0.2, -0.3), (R + 0.1, -0.42), (R - 0.06, -0.42), (R - 0.12, -0.34), (R - 0.12, 0.3)], S2, 200, (0, 0, cz), 'Y', hollow=True); lathe([(R - 0.02, -0.435), (R + 0.04, -0.435), (R + 0.04, -0.3), (R - 0.02, -0.3)], glow('rr', CYAN, 7), 200, (0, 0, cz), 'Y', hollow=True)
    m = mat('scope', '#031a24', 0.1, 0.14, coat=1.0, emit='#0a8fb0', power=0.16); lathe([(0.001, 0.12), (R - 0.1, 0.0), (R - 0.1, 0.2)], m, 200, (0, 0, cz), 'Y'); g = glow('grid', '#39f3ff', 1.5); g2 = glow('grid2', '#39f3ff', 0.5)
    for r in (0.66, 1.28, 1.90, 2.5): lathe([(r - 0.014, -0.02), (r + 0.014, -0.02), (r + 0.014, 0.1), (r - 0.014, 0.1)], g if r in (1.28, 2.5) else g2, 200, (0, 0, cz), 'Y', hollow=True)
    for k in range(12): a = math.pi / 6 * k; o = box((0.5, R - 0.14), (-0.012, 0.1), (-0.008, 0.008), g2, 0); o.rotation_euler = (0, a, 0); o.location = (0, 0, cz)
    for k in range(72): a = math.pi / 36 * k; o = box((R - (0.34 if k % 6 == 0 else 0.22), R - 0.14), (-0.016, 0.1), (-0.011, 0.011), g, 0); o.rotation_euler = (0, a, 0); o.location = (0, 0, cz)
    lathe([(0.001, -0.14), (0.13, -0.12), (0.2, 0.0), (0.2, 0.1)], S2, 60, (0, 0, cz), 'Y')
    for s in (-1, 1):
        for z in (-1, 1): bolt(s * (w - 0.34), z * (h - 0.34), 0.12, S2, -0.16)
        x = s * (w - 0.62)
        for k in range(5): z = cz + (k - 2) * 0.42; box((x - 0.26, x + 0.26), (-0.20, 0.1), (z - 0.14, z + 0.14), D, 0.03); box((x - 0.2, x + 0.2), (-0.225, -0.1), (z - 0.085, z + 0.085), glow('led%d%d' % (s, k), [CYAN, CYAN, VIOLET, PINK, AMBER][k] if s < 0 else [AMBER, PINK, VIOLET, CYAN, CYAN][k], 4 if (k + s) % 2 else 1.2), 0.02)
    area((0, -1.2, cz + 2.2), (0, 0, cz), (4, 0.3), CYAN, 26); flat(366, 260, (0, 0), 3); shoot('radar', True)
def slabs():                                                                           # the plate each friend is on, and your own card
    night(1.0); suns(1.0); S1, S2, D = STEEL()
    for tag, c, pw in (('on', LIME, 6), ('off', '#33406e', 0.5), ('ask', AMBER, 7)):
        was = set(bpy.data.objects); a, b = 366 / K / 2, 66 / K / 2; ring(rrect(0, 0, a - 0.04, b - 0.04, 0.34), rrect(0, 0, a - 0.15, b - 0.15, 0.25), (-0.18, 0.3), S1, 0.05, 4); prism(rrect(0, 0, a - 0.1, b - 0.1, 0.28), (-0.06, 0.3), metal('pl', '#1d2a5e', 0.6, 0.30, 0.6), 0.02); ring(rrect(0, 0, a - 0.14, b - 0.14, 0.26), rrect(0, 0, a - 0.17, b - 0.17, 0.24), (-0.19, 0), glow('so' + tag, c, pw), 0)
        area((0, -0.9, b - 0.3), (0, 0, -b), (7, 0.2), c, 16 if pw > 1 else 4); flat(366, 66, (0, 0), 3); shoot('row-' + tag, True)
        for o in set(bpy.data.objects) - was: bpy.data.objects.remove(o)
def card():                                                                            # your lab pass: a laminated card on a clip, with a stripe that turns colour in the light
    night(1.1, '#1a1440'); suns(1.1); S1, S2, D = STEEL(); a, b = 366 / K / 2, 168 / K / 2
    base = mat('cb', '#241a5e', 0.2, 0.22, coat=1.0); N, L = base.node_tree.nodes, base.node_tree.links; g = N.new('ShaderNodeNewGeometry'); x = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], x.inputs[0]); q = N.new('ShaderNodeMapRange'); q.inputs[1].default_value = -a; q.inputs[2].default_value = a; L.new(x.outputs[0], q.inputs[0]); rp = N.new('ShaderNodeValToRGB'); L.new(q.outputs[0], rp.inputs[0]); e = rp.color_ramp.elements; e[0].color = (*lin('#5a1fd0'), 1); e[1].color = (*lin('#0b6fd6'), 1); u = e.new(0.55); u.color = (*lin('#2a1c86'), 1); L.new(rp.outputs[0], N['Principled BSDF'].inputs['Base Color'])
    z0 = -0.16; ring(rrect(0, z0, a - 0.05, b - 0.2, 0.42), rrect(0, z0, a - 0.17, b - 0.32, 0.32), (-0.16, 0.2), S1, 0.06, 5); prism(rrect(0, z0, a - 0.1, b - 0.25, 0.36), (-0.05, 0.2), base, 0.03, 3)
    hexes((-a + 0.3, a - 0.3), (z0 - b + 0.5, z0 + b - 0.5), 0.30, (-0.062, 0.1), base, 0.012, keep=lambda x_, z_: abs(x_) < a - 0.5 and abs(z_ - z0) < b - 0.62 and x_ > 0.6, gap=1.05)
    holo = mat('holo', '#ffffff', 1.0, 0.12); N, L = holo.node_tree.nodes, holo.node_tree.links; g = N.new('ShaderNodeNewGeometry'); w = N.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 0.35; w.inputs['Distortion'].default_value = 6; L.new(g.outputs['Position'], w.inputs['Vector']); rp = N.new('ShaderNodeValToRGB'); L.new(w.outputs[0], rp.inputs[0]); e = rp.color_ramp.elements; e[0].color = (*lin('#ff6ad5'), 1); e[1].color = (*lin('#6afcff'), 1); u = e.new(0.35); u.color = (*lin('#c9a2ff'), 1); u = e.new(0.7); u.color = (*lin('#fff3a0'), 1); L.new(rp.outputs[0], N['Principled BSDF'].inputs['Base Color']); L.new(rp.outputs[0], N['Principled BSDF'].inputs['Emission Color']); N['Principled BSDF'].inputs['Emission Strength'].default_value = 0.35
    box((-a + 0.16, a - 0.16), (-0.07, 0.1), (z0 - b + 0.46, z0 - b + 0.60), holo, 0)
    ring(rrect(-a + 1.72, z0 + 0.06, 1.28, 1.28, 0.34), rrect(-a + 1.72, z0 + 0.06, 1.18, 1.18, 0.26), (-0.13, 0.1), S2, 0.03, 3); ring(rrect(-a + 1.72, z0 + 0.06, 1.2, 1.2, 0.28), rrect(-a + 1.72, z0 + 0.06, 1.16, 1.16, 0.25), (-0.142, 0), glow('ph', CYAN, 6), 0); prism(rrect(-a + 1.72, z0 + 0.06, 1.18, 1.18, 0.26), (-0.066, 0.1), mat('phb', '#0a1a4a', 0.2, 0.3, emit='#1a6cff', power=0.35), 0)
    ring(rrect(0, b - 0.32, 0.52, 0.22, 0.10), rrect(0, b - 0.28, 0.34, 0.07, 0.06), (-0.24, 0.1), S1, 0.04, 3); box((-0.30, 0.30), (-0.2, 0.05), (b - 0.30, b + 0.4), mat('strap', '#ff6a12', 0.0, 0.45, coat=0.2), 0.02)
    flat(366, 168, (0, 0), 3); shoot('card', True)
SKINS = [('classic', '#f2f6f7', ''), ('red', '#ef3b33', ''), ('blue', '#2f86ff', ''), ('green', '#2fcf5f', ''), ('yellow', '#ffc21f', ''), ('black', '#2a2f38', ''), ('toxic', '#7dff2e', ''), ('frost', '#6cbcff', 'metal'), ('gold', '#ffbf3a', 'metal'), ('quantum', '#9b5cff', 'metal'), ('rubber', '#ff5f22', 'rubber'), ('splat', '#ff2a96', ''), ('chrome', '#dfe9f2', 'metal')]
def heads():                                                                           # every colour's robot, head and shoulders, for players' pictures
    night(1.0, '#26305e'); area((-5, -8, 8), (0, 0, 4), 4, '#f6f9ff', 900); area((3, -14, 4), (0, 0, 4), 6, '#f2ecff', 900); area((-5, 4, 6), (0, 0, 4), (2, 5), CYAN, 800); area((5, 4, 6), (0, 0, 4), (2, 5), PINK, 700)
    camera((0, -18, 4.6), (0, 0, 4.0), 400, 400, fov=10.6)
    for k, col, fin in SKINS: o = robot('stand', col, fin, (0, 0, 0.12), 20, 0.1); shoot('bot-' + k, True); bpy.data.objects.remove(o)

# ---------- the room a case is opened in: js/ui/reveal.js stands the 3D case on the middle of this platform, seen by this same camera ----------
# room: as it waits; room-small, -large, -advanced: lit by what comes out of that case. They lie over each other, the lit one as bright as the moment
ROOM = dict(at=(0, -12.0, 3.7), to=(0, 0, 1.75), fov=41.0, over=1.2)                    # fov: up and down; over: how much more than the screen the picture shows on every side, for the camera to move in (tools/arena3d/kit.mjs has the same numbers)
def room():
    night(0.75, '#080c26'); S1, S2, D = STEEL(); fl = floor('#0c1130', 0.10); fl.location.z = -0.62; bay(VIOLET, y=7.5, z=3.1, r=2.7, light=('#c98bff', '#5a1fc4', '#0c0630'), hot=0.9); stage((0, 0, -0.62), 2.05, 0.62, CYAN, 18)
    for s in (-1, 1):
        for y in (1.5, 5.2): box((s * 3.7 - 0.35, s * 3.7 + 0.35), (y - 0.35, y + 0.35), (-0.7, 9), S2, 0.08); box((s * 3.32 - 0.03, s * 3.32 + 0.03), (y - 0.40, y - 0.30), (0.2, 6.6), glow('rl%d' % s, CYAN if s < 0 else PINK, 9), 0.02); area((s * 3.2, y - 0.5, 3), (0, y - 1.5, 0), (0.2, 6), CYAN if s < 0 else PINK, 130)
        box((s * 3.7 - 0.2, s * 3.7 + 0.2), (1.08, 1.2), (0.35, 0.75), glow('ra', AMBER, 8), 0.04)
    k = [area((0, -5, 8.5), (0, 0, 0), 2.5, '#dfe8ff', 190, 90)]
    c = camera(ROOM['at'], ROOM['to'], 964, 2096, fov=40); c.data.sensor_fit = 'VERTICAL'; c.data.angle = 2 * math.atan(ROOM['over'] * math.tan(math.radians(ROOM['fov'] / 2))); shoot('room')
    for m in bpy.data.materials:
        if m.name.startswith('in' + VIOLET): m.node_tree.nodes['Emission'].inputs[1].default_value = 1.35
    for tier, col in (('small', '#8fe6ff'), ('large', '#ffc860'), ('advanced', '#d79bff')):
        ls = [area((0, 0.1, 1.15), (0, 0.6, 6), 1.5, col, 1500, 170), area((0, -0.9, 0.9), (0, -4, -0.4), (2.2, 0.6), col, 260), area((0, 1.2, 1.6), (0, 8, 2.6), (2.4, 1.4), col, 1300)]
        for x in (-1, 1): ls.append(area((x * 1.5, 0, 0.8), (x * 4, 0, 1.6), 0.9, col, 420)); ls.append(area((x * 0.9, -0.3, 2.2), (x * 0.3, 0, 0), 1.0, col, 90))
        for o in ls: o.visible_glossy = False
        shoot('room-' + tier); [bpy.data.objects.remove(o) for o in ls]
for w_ in WHAT.split(','): globals()[w_]()
