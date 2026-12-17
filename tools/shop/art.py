# What the Shop's and the Social tab's art is made with, in Blender and never drawn by hand: the cases, the constructs, the lightning, the
# Market's scenes (p_*), players' heads and the room a case is opened in. tools/shop/floor.py (the Shop) and tools/shop/social.py (the
# Social tab) stand it all on the owner's concrete floor; heads and rooms are made from here.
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

def dome(pts, y, h, m, n=14):                                                          # a soft key: an outline swelling toward you by h
    cx, cz = sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts); ix = max(abs(p[0] - cx) for p in pts); iz = max(abs(p[1] - cz) for p in pts); d = min(ix, iz); bm = bmesh.new(); rows = []
    for k in range(n + 1):
        t = k / n; q = 1 - (1 - t) * 1.0; inset = d * 0.92 * (1 - math.sqrt(max(0, 1 - q * q))); up = h * math.sin(q * math.pi / 2) ** 0.8
        sx, sz = (ix - inset) / ix, (iz - inset) / iz; rows.append([bm.verts.new((cx + (px - cx) * sx, y - up, cz + (pz - cz) * sz)) for px, pz in pts])
    bk = [bm.verts.new((px, y + 0.3, pz)) for px, pz in pts]; rows = [bk] + rows
    for a, b in zip(rows, rows[1:]):
        for i in range(len(pts)): j = (i + 1) % len(pts); bm.faces.new((a[i], a[j], b[j], b[i]))
    bm.faces.new(rows[-1]); return obj(bm, 'dome', m, 1.2)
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
# ---------- what money looks like by the pile: the owner's credits, stacked like the metal they are: rose gold (cr), and the Platinum Credits (bk) ----------
def bars(x, y, n, w=1.9, turn=0, z=0.0, seed=1, kind='credit'):                                       # n of them lying on each other, none quite straight
    q = random.Random(seed); t = w * 0.083
    for i in range(n): credit(None, w, m=Matrix.Translation((x + q.uniform(-0.035, 0.035) * w, y + q.uniform(-0.03, 0.03) * w, z + t * (i + 0.5))) @ Matrix.Rotation(math.radians(turn + q.uniform(-5, 5)), 4, 'Z') @ Matrix.Rotation(math.radians(-90), 4, 'X'), kind=kind)
    return z + t * n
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
# ---------- every colour of robot ----------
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
