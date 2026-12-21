# What Brick sells, standing on his shelf, and Beau's Title Cards on their canvases: one picture each (js/core/racks.js, js/ui/shop.js).
#   CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1 Blender -b --factory-startup -P tools/shop/goods.py -- <source_assets/shop/goods> <out dir> <what> [samples] [scale]
#   what: ids as in js/core/cosmetics.js with a dash (railing-bar-rail, markings-neon-lines, dj-gold...), card-<id> (its painting from tools/shop/goods.mjs), or all.
# A new item of a kind there is already: a line in the tables below, and tools/shop/keepers_pack.py after. Headless; seen from a little above, like the shelf.
import os
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'keepers.py')).read().replace("KJ = json.load(open(os.path.join(ART, 'keepers.json')))", "KJ = {'head': {'c': (0, 0, 0), 'r': 1}}")
exec(src.rsplit("\nfor w_ in WHAT", 1)[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(HERE)))
CAM = lambda: cam(-1.5, 1.5, -0.15, 2.85, 3)
def lit(k=1.0): studio('#ffffff', '#3a3446', 1.0, '#8a8494', '#d8d2dc', '#ffffff'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.75; area((-4, -9, 7), (0, 0, 1), 4, '#fff4e6', 620 * k); area((5, -9, 3), (0, 0, 1), 4, '#ffe2cc', 300 * k); area((0, 4, 6), (0, 0, 1.2), 3, '#ffffff', 260 * k)
def turn(d, at=(0, 0, 0)):                                                             # everything made so far, turned round where it stands
    e = bpy.data.objects.new('e', None); sc.collection.objects.link(e)
    for o in list(sc.objects):
        if o is not e and o.type in ('MESH', 'CURVE', 'FONT') and not o.parent: o.parent = e
    e.rotation_euler = (0, 0, math.radians(d)); e.location = at; return e
def image(path):
    m = bpy.data.materials.new('img'); m.use_nodes = True; N, L, b = m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes['Principled BSDF']; t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(path); L.new(t.outputs[0], b.inputs['Base Color']); L.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 0.35; b.inputs['Roughness'].default_value = 0.5; return m
def quad(x0, x1, z0, z1, y, m):
    me = bpy.data.meshes.new('q'); me.from_pydata([(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], [], [(0, 1, 2, 3)]); u = me.uv_layers.new(); [setattr(u.data[i], 'uv', c) for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]; me.materials.append(m); o = bpy.data.objects.new('q', me); sc.collection.objects.link(o); return o
def card_(id):                                                                         # a Title Card: its painting, stretched on a canvas in a gold frame
    lit(); G = mat('g', GOLD, 1.0, 0.16, wear=0.4); w, h = 0.90, 2.24; ring([(-w - .12, 0), (w + .12, 0), (w + .12, h + .12), (-w - .12, h + .12)][::1], [(-w, .12), (w, .12), (w, h), (-w, h)], (-.12, .14), G, 0.035); box((-w, w), (0, 0.1), (.1, h + .02), mat('b', '#1a1622', 0, .6), 0); quad(-w, w, .12, h, -0.012, image(os.path.join(ART, 'card-%s.png' % id)))
    e = turn(-14); e.rotation_euler.x = math.radians(-7)
def concrete(base, joint):                                                             # a floor: four of its tiles, stood up on their edge
    lit(); C = fleck(mat('c', base, 0, .8, grain=.3), joint, base, 5.0); J = mat('j', '#5c5a56', 0, .9)
    box((-1.08, 1.08), (.02, .26), (.02, 2.18), J, .02)
    for i in (0, 1):
        for j in (0, 1): box((-1.1 + i * 1.11, -1.1 + i * 1.11 + 1.08), (-.12, .1), (j * 1.11, j * 1.11 + 1.08), C, .05, 4); 
    for i in (0, 1):
        for j in (0, 1): [lathe([(.001, -.135), (.06, -.135), (.06, -.1)], mat('d', '#8d8a84', 0, .8), 24, (-1.1 + i * 1.11 + a, 0, j * 1.11 + b_), 'Y') for a in (.18, .9) for b_ in (.18, .9)]
    e = turn(-20); e.rotation_euler.x = math.radians(-8)
def rail(post):
    lit(); S_, B_ = mat('p', '#4a5464', .85, .28, wear=.8, grain=.01), mat('bo', '#cdd5e2', 1, .2); base = mat('ba', '#ffb80f', .1, .34, coat=.6, wear=.5, grain=.01); K_ = mat('k', '#15161f', .3, .4)
    box((-1.25, 1.25), (-.34, .34), (0, .2), K_, .05)
    for x in np.arange(-1.2, 1.2, .4): prism([(x, .02), (x + .19, .02), (x + .32, .18), (x + .13, .18)], (-.352, -.33), base, .006, 1)
    for x in (-1.05, 1.05): box((x - .1, x + .1), (-.1, .1), (.2, 2.1), S_, .04); box((x - .2, x + .2), (-.2, .2), (.2, .28), S_, .02); [bolt(x + s * .14, .24, .03, B_, -.21) for s in (-1, 1)]; ball((x, 0, 2.14), .13, B_, seg=32)
    for z, r in ((1.95, .1), (.5, .07)): lathe([(r, -1.05), (r, 1.05)], S_, 32, (0, 0, z), 'X')
    for x in np.linspace(-.78, .78, 6): lathe([(.055, .5), (.055, 1.95)], S_, 24, (x, 0, 0), 'Z')
    turn(-16)
def tape(kind, a, b_, light=None):                                                     # a floor's lines: a roll of its tape, its end run out along the shelf
    lit(); R, r, w = 1.0, .52, .62; n = 160; core = mat('core', '#b98a55', 0, .85)
    A_ = glow('A', a, 3.2) if light else mat('A', a, 0, .3, coat=.6); B_ = mat('B', b_, .1, .36, coat=.6); E_ = mat('E', b_, 0, .55)
    lathe([(r + .1, -w / 2), (R - .005, -w / 2), (R - .005, w / 2), (r + .1, w / 2)], E_, n, (0, 0, R), 'Y', hollow=True); lathe([(r, -w / 2 - .01), (r + .1, -w / 2 - .01), (r + .1, w / 2 + .01), (r, w / 2 + .01)], core, n, (0, 0, R), 'Y', hollow=True)
    for q in range(1, 6): t = torus(r + .1 + (R - r - .1) * q / 6, .008, core); t.rotation_euler = (math.pi / 2, 0, 0); t.location = (0, -w / 2 - .001, R)
    def strip(col, u0, u1, lift, skew):                                                # one mark on the tape: from u0 to u1 round the roll (then along the shelf), slanted by skew
        P_, F_ = [], []; m, c_ = 14, 9                                                 # (cut across too, so that a slanted one goes round the roll and doesn't dip under it)
        for i in range(m + 1):
            for s in np.linspace(0, 1, c_):
                u = u0 + (u1 - u0) * i / m + skew * s; y = -w / 2 + w * s; L_ = 1.15
                if u < L_: P_.append((L_ - u, y, lift))
                else: t = (u - L_) / R; P_.append((-(R + lift) * math.sin(t), y, R - (R + lift) * math.cos(t)))
        for i in range(m):
            for j in range(c_ - 1): F_.append((c_ * i + j, c_ * i + j + 1, c_ * i + c_ + j + 1, c_ * i + c_ + j))
        me = bpy.data.meshes.new('s'); me.from_pydata(P_, [], F_); me.materials.append(col); me.polygons.foreach_set('use_smooth', np.ones(len(F_), bool)); o = bpy.data.objects.new('s', me); sc.collection.objects.link(o); so = o.modifiers.new('so', 'SOLIDIFY'); so.thickness = .012; so.offset = 0
    total = 1.15 + 2 * math.pi * R; [strip(B_, total * i / 40, total * (i + 1) / 40, .006, 0) for i in range(40)]
    if kind == 'hazard':
        k = .34; u = 0
        while u < total - .5: strip(A_, u, u + k * .5, .014, .26); u += k
    else:
        for i in range(60): 
            P0 = total * i / 60; strip(A_, P0, P0 + total / 60, .013, 0)
    e = turn(-58, (-.12, .1, 0))
def tubes(cols):                                                                       # the lights: two tubes in their fittings, crossed
    lit(.55); S_ = mat('s', '#8a93a6', .9, .2, wear=.4)
    for i, c in enumerate(cols):
        g = [lathe([(.001, .2), (.125, .2), (.125, 2.3), (.001, 2.3)], glow('t%d' % i, c, 6.0), 40)] + [lathe([(.001, z), (.17, z), (.17, z + .24), (.12, z + .3), (.001, z + .3)] if z < 1 else [(.001, z), (.12, z), (.17, z + .06), (.17, z + .3), (.001, z + .3)], S_, 40) for z in (0, 2.2)]
        e = bpy.data.objects.new('e', None); sc.collection.objects.link(e)
        for o in g: o.parent = e
        s = 1 if i else -1; e.rotation_euler = (0, math.radians(s * 21), 0); e.location = (-s * .5, -.14 * i, .04); a_ = area((s * .6, -.8, 1.3), (0, 1, 1), 1.2, c, 26)
def deck(B, P_, T):                                                                    # the DJ's booth, as js/arena-kit.js paints it
    lit(); body, plate, trim = mat('body', B[0], P_[0], P_[1], coat=.5, wear=.4, grain=.01), mat('pl', B[1], P_[0], P_[1] + .05, coat=.4), mat('tr', T, .9, .18) if T != '#ff7a24' else glow('tr', T, 4.0)
    prism([(-1.3, 0), (1.3, 0), (1.3, 1.02), (1.18, 1.14), (-1.18, 1.14), (-1.3, 1.02)], (-.5, .5), body, .05, 4); box((-1.36, 1.36), (-.56, .56), (1.14, 1.26), plate, .04, 4)
    for z in (.1, .98): box((-1.24, 1.24), (-.53, -.48), (z, z + .05), trim, .01)
    prism(hexa(.36, 0, .56), (-.56, -.4), plate, .03, 3); ring(hexa(.42, 0, .56), hexa(.35, 0, .56), (-.58, -.4), trim, .012, 3)
    for s in (-1, 1): 
        lathe([(.01, 1.36), (.05, 1.36), (.06, 1.33), (.37, 1.335), (.39, 1.30), (.39, 1.25)], mat('v', '#0b0b10', .2, .16, coat=.9), 64, (s * .84, 0, 0)); lathe([(.01, 1.345), (.14, 1.345), (.14, 1.33)], trim, 40, (s * .84, 0, 0)); rod((s * .84 + .42, .3, 1.42), (s * .84 + .2, -.1, 1.38), .02, mat('ar', '#e6ebf2', 1, .15))
        prism(hexa(.13, s * .82, .56), (-.52, -.4), trim, .02, 2)
    for i in range(4): box((-.3 + i * .16, -.2 + i * .16), (-.2, .2), (1.26, 1.30), trim, .01)
    turn(-12)
def speaker(B, P_, T):
    lit(); body, plate, trim = mat('body', B[0], P_[0], P_[1], coat=.5, wear=.4, grain=.01), mat('pl', B[1], P_[0], P_[1] + .05, coat=.4), mat('tr', T, .9, .18) if T != '#ff7a24' else glow('tr', T, 4.0); cone = mat('co', '#17181f', .1, .5)
    prism(rrect(0, 1.24, .82, 1.24, .12), (-.42, .55), body, .05, 4); prism(rrect(0, 1.24, .72, 1.14, .08), (-.46, -.4), plate, .02, 3)
    for z, r in ((.80, .56), (1.88, .34)):
        ring([(r * 1.08 * math.cos(t), z + r * 1.08 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 72, False)], [(r * .92 * math.cos(t), z + r * .92 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 72, False)], (-.52, -.42), trim, .015, 3)
        lathe([(r * .92, -.47), (r * .8, -.5), (r * .66, -.46), (r * .3, -.30), (.001, -.30)], cone, 80, (0, 0, z), 'Y', hollow=True); ball((0, -.34, z), r * .3, plate, (1, .55, 1), 40)
    [bolt(sx * .62, sz, .04, trim, -.47) for sx in (-1, 1) for sz in (.2, 2.28)]; turn(-24)
def dais(m, m2, z=.34):                                                                # a setting: a round piece of that place, on a stand
    lathe([(.001, 0), (1.28, 0), (1.34, .05), (1.34, z - .06), (1.28, z), (.001, z)], m2, 96); lathe([(.001, z), (1.2, z), (1.2, z + .03), (.001, z + .03)], m, 96); return z + .03
def setting(id):
    lit(.95); S_ = mat('s', '#39404f', .85, .26, wear=.6); R_ = random.Random(3)
    if id == 'night-lab':
        z = dais(mat('g', '#16122c', .3, .08, coat=1), S_); [box((-.98 + i * .5, -.52 + i * .5), (-.98 + j * .5, -.52 + j * .5), (z, z + .03), glow('f%d%d' % (i, j), ['#ff2ab4', '#19dcff', '#7a3aff'][(i + j) % 3], 2.6), .02) for i in range(4) for j in range(4) if math.hypot(-.75 + i * .5, -.75 + j * .5) < 1]
        pipe([(1.05 * math.cos(t), .55, z + 2.15 * math.sin(t)) for t in np.linspace(0, math.pi, 40)], .05, S_); rod((0, .55, 2.5), (0, 0, 2.35), .03, S_); rod((0, 0, 1.9), (0, 0, 2.36), .02, S_); B_ = ball((0, 0, 1.55), .5, mat('mir', '#eef2ff', 1, .06), seg=20); [setattr(p, 'use_smooth', False) for p in B_.data.polygons]; [lamp((s * 2.2, -2.4, 3), (0, 0, 1.4), c, 160, 40) for s, c in ((-1, '#ff2ab4'), (1, '#19dcff'))]
    if id == 'rooftop':
        z = dais(fleck(mat('g', '#b9b6ae', 0, .85), '#a29f97', '#cfccc4', 4), S_); 
        for t in np.linspace(math.radians(25), math.radians(155), 7): o = box((-.24, .24), (-.09, .09), (0, .42), fleck(mat('b', '#b4452a', 0, .8), '#93341f', '#cf5b38', 3), .03); o.location = (1.08 * math.cos(t), 1.08 * math.sin(t), z); o.rotation_euler.z = t + math.pi / 2
        T_ = mat('wt', '#a9672f', 0, .6, wear=.5); [rod((.34 + a, .3 + b_, z), (.34 + a * .8, .3 + b_ * .8, z + .8), .035, S_) for a in (-.3, .3) for b_ in (-.25, .25)]; lathe([(.001, .8), (.44, .8), (.42, 1.5), (.001, 1.5)], T_, 14, (.34, .3, z)); lathe([(.001, 1.47), (.5, 1.47), (.5, 1.52), (.02, 1.9), (.001, 1.9)], mat('ro', '#5b6472', .7, .35), 40, (.34, .3, z))
        box((-.8, -.2), (-.35, .15), (z, z + .42), mat('ac', '#dfe5ec', .4, .35), .05); ring([(-.5 + .19 * math.cos(t), z + .21 + .16 * math.sin(t)) for t in np.linspace(0, 6.28, 40, False)], [(-.5 + .14 * math.cos(t), z + .21 + .11 * math.sin(t)) for t in np.linspace(0, 6.28, 40, False)], (-.37, -.3), S_, .01, 2)
    if id == 'cave':
        z = dais(fleck(mat('g', '#4b5568', 0, .9, grain=.6), '#353d4c', '#667288', 4), S_); K_ = fleck(mat('rk', '#3d4656', 0, .9, grain=.6), '#2b323f', '#566175', 3)
        for x, y, r in ((-.75, .45, .45), (.7, .5, .5), (0, .75, .4), (-.95, -.2, .24)): b_ = ball((x, y, z + r * .3), r, K_, (1, 1, .9), 8); [setattr(p, 'use_smooth', False) for p in b_.data.polygons]
        for x, y, h, r, tx, ty, c in ((0, .1, 1.75, .2, 0, 0, '#2be6ff'), (-.34, .0, 1.2, .16, -18, 5, '#8a5bff'), (.36, -.02, 1.35, .17, 17, 4, '#2be6ff'), (.1, -.36, .75, .13, 6, 16, '#ff5ad8'), (-.55, -.3, .55, .11, -28, 12, '#2be6ff'), (.68, -.3, .6, .12, 26, 10, '#8a5bff')):
            m = mat('cr' + c, c, 0, .06, coat=1, emit=c, power=.9); o = lathe([(.001, 0), (r * .8, 0), (r, h * .3), (r * .92, h * .78), (.001, h)], m, 6); [setattr(p, 'use_smooth', False) for p in o.data.polygons]; o.location = (x, y, z - .05); o.rotation_euler = (math.radians(ty), math.radians(tx), 0)
    if id == 'mansion':
        Wd = wood('pq', '#6b3a18', '#a4622c', '#c98a4a', .16); z = dais(Wd, mat('br', '#c9973a', 1, .2)); M_, G = marble('mb', '#f4efe8', '#d9cfc4', '#b9a48a', .7), mat('g', GOLD, 1, .16)
        for x, y in ((-.85, .3), (.85, .3)): box((x - .22, x + .22), (y - .22, y + .22), (z, z + .12), G, .02); lathe([(.17, .12), (.15, .3), (.14, 1.55), (.17, 1.68)], M_, 40, (x, y, z)); box((x - .23, x + .23), (y - .23, y + .23), (z + 1.66, z + 1.78), G, .02)
        box((-1.12, 1.12), (.12, .5), (z + 1.78, z + 1.98), M_, .03); box((-1.16, 1.16), (.08, .54), (z + 1.96, z + 2.03), G, .02); rod((0, .3, z + 1.2), (0, .3, z + 1.8), .015, G); t = torus(.4, .03, G); t.location = (0, .3, z + 1.15)
        for a in range(6): an = a * math.pi / 3; ball((.4 * math.cos(an), .3 + .4 * math.sin(an), z + 1.27), .07, glow('cl', '#ffe0a0', 9), (1, 1, 1.5), 16)
        lathe([(.02, 0), (.62, 0), (.62, .02)], mat('rug', '#a3182e', 0, .9), 64, (0, -.35, z)); ring_ = torus(.55, .02, G); ring_.location = (0, -.35, z + .02)
    if id == 'toxic-lab':
        z = dais(mat('g', '#2f3b35', .5, .35, wear=.6), S_); goo = mat('goo', '#7dff3a', 0, .06, coat=1, emit='#4fe00f', power=1.4); lathe([(.001, .05), (.9, .05), (.98, .02), (1.0, -.01)], goo, 64, (0, -.1, z)); [ball((x, y, z + .05), r, goo, (1, 1, .8), 24) for x, y, r in ((-.5, -.5, .13), (.1, -.65, .1), (.55, -.45, .16), (-.1, -.35, .07))]
        Y, K_ = mat('ba', '#ffc20e', .3, .3, wear=.7), mat('k', '#16171f', .2, .4)
        for x, y, h, ln in ((-.42, .28, 1.05, 0), (.46, .36, 1.05, 0)): lathe([(.001, 0), (.36, 0), (.38, .03), (.36, .06), (.36, .34), (.38, .37), (.36, .4), (.36, .68), (.38, .71), (.36, .74), (.36, h), (.38, h + .03), (.33, h + .05), (.33, h), (.001, h)], Y, 64, (x, y, z)); lathe([(.363, .43), (.363, .65)], K_, 64, (x, y, z))
        lathe([(.001, .06), (.34, .06), (.34, h - .0), (.001, h)], goo, 48, (.46, .36, z + .03)); pipe([(.46 - .1, .36 - .33, z + 1.09), (.36, -.03, z + .8), (.35, -.05, z + .3), (.33, -.1, z)], .07, goo); lamp((0, -2, 2.4), (0, 0, .5), '#a8ff6a', 160, 60)
    if id == 'lava':
        la = mat('lava', '#ff5a12', 0, .4, emit='#ff4a08', power=3.0); z = dais(la, mat('bs', '#2a2226', .2, .6)); K_ = fleck(mat('rk', '#2c2428', 0, .85, grain=.6), '#1c1719', '#443a3d', 3)
        for i in range(16): a = R_.uniform(0, 6.28); d = R_.uniform(.35, 1.05); r = R_.uniform(.12, .26); o = prism([(r * (1 + .25 * math.sin(k * 2.3 + i)) * math.cos(k * 6.28 / 7), r * (1 + .25 * math.sin(k * 2.3 + i)) * math.sin(k * 6.28 / 7)) for k in range(7)], (-.05, .05), K_, .02, 2); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (d * math.cos(a), d * math.sin(a), z)
        v = lathe([(.72, 0), (.5, .5), (.3, 1.05), (.24, 1.35), (.14, 1.25), (.001, 1.2)], K_, 11, (0, .2, z)); [setattr(p, 'use_smooth', False) for p in v.data.polygons]; lathe([(.001, 1.27), (.2, 1.27)], la, 32, (0, .2, z)); pipe([(0, .02, z + 1.33), (-.05, -.1, z + 1.12), (-.02, -.28, z + .7), (-.12, -.45, z + .35), (-.1, -.62, z + .02)], .07, la); pipe([(.18, .1, z + 1.3), (.32, .0, z + .95), (.4, -.12, z + .55), (.52, -.3, z + .05)], .055, la)
        [ball((x, .2, z + h), r, la, seg=16) for x, h, r in ((-.08, 1.55, .07), (.12, 1.75, .05), (.02, 1.95, .035))]; lamp((0, -1.6, 2.6), (0, 0, .8), '#ff9a4a', 120, 60)
LOOK = {'black': (('#191c24', '#33384a'), (.35, .42), '#bdc4cf'), 'chrome': (('#c4ccd6', '#8a94a2'), (.95, .14), '#f4f7fa'), 'gold': (('#c08a34', '#e6bd68'), (.95, .2), '#fff0c0'), 'hazard': (('#f2b61c', '#2c323b'), (.25, .34), '#bdc4cf'), 'walnut': (('#6a3d22', '#8f5a34'), (.05, .4), '#d4ac5c'), 'obsidian': (('#120e11', '#3a2626'), (.6, .16), '#ff7a24')}   # js/arena-kit.js: booths
ALL = {'railing-bar-rail': lambda: rail(0), 'floor-concrete-pad': lambda: concrete('#dad7d0', '#bdbab3'), 'markings-clean': lambda: tape('plain', '#ffffff', '#7a8592'), 'markings-neon-lines': lambda: tape('hazard', '#36e0ff', '#1b2230', True), 'markings-disco-lines': lambda: tape('hazard', '#e23bff', '#1c1630', True), 'markings-toxic-lines': lambda: tape('hazard', '#7dff3a', '#16201a'), 'lights-disco': lambda: tubes(['#1f8bff', '#ff2be0'])}
for k, v in LOOK.items():
    if k != 'black': ALL['dj-' + k] = lambda v=v: deck(*v); ALL['speakers-' + k] = lambda v=v: speaker(*v)
for k in ('night-lab', 'rooftop', 'cave', 'mansion', 'toxic-lab', 'lava'): ALL['setting-' + k] = lambda k=k: setting(k)
for f in sorted(os.listdir(ART)):
    if f.startswith('card-') and f.endswith('.png'): ALL[f[:-4]] = lambda f=f: card_(f[5:-4])
for w_ in (list(ALL) if WHAT == 'all' else WHAT.split(',')): wipe(); ALL[w_](); CAM(); shoot(w_, True)
