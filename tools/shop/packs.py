# The six Platinum Credits packs (LF_CONFIG.packs, js/ui/shop.js): the owner's white platinum bar (source_assets/credit/credit_plate.blend, object
# "platinum"), loose and in what it is carried in. Brushed titanium, smoked glass, a little violet; a cool studio light; all six seen from the
# same three-quarter angle and framed alike, standing on the Shop's floor with their own shade and reflection.
#   CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1 Blender -b --factory-startup -P tools/shop/packs.py -- <source_assets/shop/robots> <out dir> <what> [samples] [scale]
#   what: stack, rack, tray, case, pallet, vault (several with commas), or all
# Headless. tools/shop/floor_pack.py puts the renders together (names pc-stack ... pc-vault) into media/shop, 360 by 420.
# The floor, the lights' room and the camera's parts come from tools/shop/floor.py; the bar, boxes and lathes from tools/bad_pass/screen.py.
import os, sys
HERE_ = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE_, 'floor.py')).read().rsplit('\nfor w_ in WHAT', 1)[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(HERE_)))
EYE_ = 6.2                                                                             # the camera, from higher up than the Shop's other things, so you see into what is open (27 degrees down)
TURN = -24                                                                             # and everything is turned this much: its right side shows
T_ = 0.083; D_ = 297 / 584.3                                                          # a bar one unit across is this thick and this deep

# ---------- what they are made of ----------
def brushed(name, col, rough=0.30, along='x', wear=0.55, metal_=1.0):                  # titanium, brushed one way: the light draws out across the brushing
    m = mat(name, col, metal_, rough, wear=wear); N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = {'x': (1.2, 70, 70), 'z': (70, 70, 1.2), 'y': (70, 1.2, 70)}[along]; L.new(tc.outputs['Object'], mp.inputs['Vector'])
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 2.4; n.inputs['Detail'].default_value = 5; L.new(mp.outputs[0], n.inputs['Vector'])
    r = N.new('ShaderNodeMapRange'); r.inputs[1].default_value = 0.3; r.inputs[2].default_value = 0.7; r.inputs[3].default_value = rough - 0.07; r.inputs[4].default_value = rough + 0.10; L.new(n.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Roughness'])
    bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.10; bp.inputs['Distance'].default_value = 0.012; L.new(n.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal']); return m
def smoked(name='smoke', tint='#8d86a3', shine_=0.9, low=0.05):                         # smoked glass: you see through it, darker, and the room shines on it (no refraction: it stays clear at a thumb's size)
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N, L = nt.nodes, nt.links
    t = N.new('ShaderNodeBsdfTransparent'); lp = N.new('ShaderNodeLightPath'); tm = N.new('ShaderNodeMix'); tm.data_type = 'RGBA'; tm.inputs[6].default_value = (1, 1, 1, 1); tm.inputs[7].default_value = (*lin(tint), 1); L.new(lp.outputs['Is Camera Ray'], tm.inputs[0]); L.new(tm.outputs[2], t.inputs[0]); g = N.new('ShaderNodeBsdfGlossy'); g.inputs['Roughness'].default_value = 0.04; g.inputs[0].default_value = (0.95, 0.96, 1, 1)
    f = N.new('ShaderNodeLayerWeight'); f.inputs[0].default_value = 0.32; r = N.new('ShaderNodeMapRange'); r.inputs[3].default_value = low; r.inputs[4].default_value = shine_; L.new(f.outputs['Fresnel'], r.inputs[0])
    x = N.new('ShaderNodeMixShader'); L.new(r.outputs[0], x.inputs[0]); L.new(t.outputs[0], x.inputs[1]); L.new(g.outputs[0], x.inputs[2]); o = N.new('ShaderNodeOutputMaterial'); L.new(x.outputs[0], o.inputs[0]); return m
def KIT():                                                                             # titanium, the darker titanium, what is black, the foam, the violet anodised trim, the violet light
    return (brushed('ti', '#c3c7d1', 0.27), brushed('ti2', '#8b8d9c', 0.31), mat('dark', '#14111c', 0.5, 0.42, wear=0.35), mat('foam', '#4a4264', 0.0, 0.94, grain=0.5), brushed('trim', '#7a3ff0', 0.24, wear=0.4), glow('vio', '#7b35ff', 2.2))

# ---------- the light, the camera, the picture ----------
def room_(k=1.0):                                                                      # what the metal sees: the bright cool room the bar itself was made in (tools/blender/credit_plate.py, room), with its patches of pink and violet; everything else only sees the dark
    w = world(DUSK, 0.6); N, L = w.node_tree.nodes, w.node_tree.links; tc = N.new('ShaderNodeTexCoord'); sx = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sx.inputs[0]); mr = N.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -1; L.new(sx.outputs[2], mr.inputs[0])
    r = N.new('ShaderNodeValToRGB'); L.new(mr.outputs[0], r.inputs[0]); e = r.color_ramp.elements; e[0].position, e[0].color = 0, (0.035, 0.035, 0.06, 1); e[1].position, e[1].color = 1, (0.94, 0.96, 1, 1); q = e.new(0.44); q.color = (0.08, 0.085, 0.14, 1); q = e.new(0.55); q.color = (0.60, 0.64, 0.72, 1); sky = r.outputs[0]
    for at, wide, col, p in (((-0.25, -0.70, 0.68), 24, (1.0, 0.42, 0.74, 1), 0.55), ((0.45, 0.80, 0.42), 20, (1.0, 0.46, 0.78, 1), 0.50), ((-0.50, 0.75, 0.40), 18, (0.62, 0.48, 1.0, 1), 0.55), ((0.80, -0.30, 0.30), 22, (0.60, 0.46, 1.0, 1), 0.5)):
        d = N.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; L.new(tc.outputs['Generated'], d.inputs[0]); d.inputs[1].default_value = Vector(at).normalized(); g = N.new('ShaderNodeMapRange'); g.interpolation_type = 'SMOOTHSTEP'; g.inputs[1].default_value = math.cos(math.radians(wide)); g.inputs[2].default_value = math.cos(math.radians(wide * 0.45)); g.inputs[4].default_value = p; L.new(d.outputs['Value'], g.inputs[0])
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; L.new(g.outputs[0], x.inputs[0]); L.new(sky, x.inputs[6]); x.inputs[7].default_value = col; sky = x.outputs[2]
    b2 = N.new('ShaderNodeBackground'); L.new(sky, b2.inputs[0]); b2.inputs[1].default_value = k; lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Glossy Ray'], mx.inputs[0]); L.new(N['Background'].outputs[0], mx.inputs[1]); L.new(b2.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N['World Output'].inputs[0])
def lights(wide, k=1.0):                                                                      # sized to the picture, so every pack is lit alike: a long soft strip over the front left, a tall one at the right, cool ones behind, and one violet edge
    room_(1.08 * k); s = wide / 1.45
    def a(at, size, col, power): area([c * s for c in at], (0, 0, 0.18 * wide), (size[0] * s, size[1] * s), col, power * s * s * k)
    a((-1.7, -2.1, 2.5), (2.6, 0.5), '#f2f6ff', 30); a((2.4, -1.7, 1.3), (0.8, 2.2), '#d4e4ff', 16); a((0.4, -2.2, 3.0), (2.6, 1.4), '#eef2ff', 27); a((-1.9, 1.8, 2.0), (0.6, 2.0), '#cfdfff', 22); a((2.1, 1.5, 1.5), (0.5, 1.8), '#9a6bff', 17)
def made(f, turn=TURN):                                                                # what f makes, turned as one
    was = set(sc.objects); f(); e = bpy.data.objects.new('turn', None); sc.collection.objects.link(e); bpy.context.view_layer.update()
    for o in [o for o in sc.objects if o not in was and o is not e and o.parent is None]: o.parent = e
    e.rotation_euler = (0, 0, math.radians(turn)); bpy.context.view_layer.update(); return e
def framed(name, g, w=0.85, h=0.655, low=0.85):                                        # all six alike: as wide as w of the picture or as tall as h of it, whichever comes first, its lowest point at low
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); X, Z = [], []
    for o in sc.objects:
        if o.type != 'MESH' or o is g[0]: continue
        ev = o.evaluated_get(dg); me = ev.to_mesh(); n = len(me.vertices); v = np.empty(n * 3, np.float32); me.vertices.foreach_get('co', v); M = np.array(ev.matrix_world); p = v.reshape(-1, 3) @ M[:3, :3].T + M[:3, 3]; ev.to_mesh_clear()
        s = FAR / (FAR + p[:, 1]); X += [(p[:, 0] * s).min(), (p[:, 0] * s).max()]; q = EYE_ + (p[:, 2] - EYE_) * s; Z += [q.min(), q.max()]
    x0, x1, z0, z1 = min(X), max(X), min(Z), max(Z); wide = max((x1 - x0) / w, (z1 - z0) / h * 120 / 140); u = wide * 140 / 120
    lights(wide, dict(tray=.76).get(name, 1)); cam = view(120, 140, low + z0 / u, 0, wide, EYE_); cam.data.shift_x = (x0 + x1) / 2 / wide; print('FRAMED', name, 'wide %.2f' % wide, 'x %.2f' % ((x1 - x0) / wide), 'z %.2f' % ((z1 - z0) / u)); take('pc-' + name, 'pc-' + name, g)
def lying(x, y, z, w, turn=0, kind='platinum'): return credit(None, w, m=Matrix.Translation((x, y, z + w * T_ / 2)) @ Matrix.Rotation(math.radians(turn), 4, 'Z') @ Matrix.Rotation(math.radians(-90), 4, 'X'), kind=kind)
def pile(x, y, z, n, w, seed=1, loose=2.5, turn=0):                                    # n of them on each other. Returns how high it is
    q = random.Random(seed)
    for i in range(n): lying(x + q.uniform(-.012, .012) * w, y + q.uniform(-.012, .012) * w, z + w * T_ * i, w, turn + q.uniform(-loose, loose))
    return z + w * T_ * n
def leaned(x, y, z, w, back=35, turn=0, roll=0):                                       # standing on its long edge, leaning back
    b = math.radians(back); h = w * D_ / 2; return platinum((x, y + h * math.sin(b), z + h * math.cos(b) + w * T_ / 2 * math.sin(b)), w, (-back, roll, turn))
def cyl(r, z0, z1, m, at=(0, 0, 0), bev=0.03, n=128): return lathe([(0.001, z0), (r - bev, z0), (r - bev * .3, z0 + bev * .3), (r, z0 + bev), (r, z1 - bev), (r - bev * .3, z1 - bev * .3), (r - bev, z1), (0.001, z1)], m, n, at)
def tubes(r, r2, z0, z1, m, at=(0, 0, 0), n=128): return lathe([(r, z0), (r, z1), (r2, z1), (r2, z0)], m, n, at, hollow=True)
def screw(x, z, y, m, r=0.045): return bolt(x, z, r, m, y)

# ---------- 1. Stack: three loose bars ----------
def stack():
    def f():
        lying(0.34, 0.52, 0, 2.1, 20); lying(0.22, 0.60, 2.1 * T_, 2.1, -7)
        leaned(-0.22, -0.98, 0, 2.15, 50, 8, 3)
    made(f, -12)

# ---------- 2. Sample Rack: an open rack, five bars standing in it one behind the other, every one of them in sight ----------
# (it was a glass capsule first; the owner: "you can't really see the credits in the tube". So nothing stands in front of the bars.)
def rack():
    TI, T2, DK, FOAM, TRIM, VIO = KIT(); W, GAP, UP, N_ = 1.24, .30, .085, 5; F, B = -.62, -.62 + .30 * 4 + .62     # half its width; from one bar to the next, back and up; its front and its back
    def f():
        box((-W, W), (F - .12, B), (.05, .17), T2, .03); [box((s * .95 - .14, s * .95 + .14), (y - .10, y + .10), (0, .06), DK, .02) for s in (-1, 1) for y in (F + .04, B - .16)]
        box((-W + .02, W - .02), (F - .15, F - .07), (.06, .25), TI, .025); box((-W + .10, W - .10), (F - .162, F - .145), (.185, .21), VIO, .004)
        for k in range(N_): y, z = F + .06 + GAP * k, .17 + UP * k; box((-W + .10, W - .10), (y - .07, y + .13), (.15, z + .035), FOAM if k else DK, .012); leaned(0, y, z, 2.06, 27)      # each in its slot, a step higher than the one before
        glass = smoked(tint='#a79ec4', shine_=0.7, low=0.06)
        for s in (-1, 1):                                                              # its ends: a titanium frame round smoked glass, sloping up with the bars
            q = [(F - .10, .12), (B + .02, .12), (B + .02, 1.36), (B - .16, 1.46), (F + .06, .62), (F - .10, .46)]; x = s * (W + .02)
            def side(pts, a, b, m, bev): o = prism([(py, pz) for py, pz in pts], (a, b), m, bev); o.matrix_world = Matrix.Rotation(math.pi / 2, 4, 'Z') @ Matrix.Scale(1, 4); return o      # (drawn from the side: its x is the rack's depth)
            c = (sum(a for a, _ in q) / 6, sum(b for _, b in q) / 6); inn = [(c[0] + (a - c[0]) * .84, c[1] + (b - c[1]) * .80) for a, b in q]
            fr = ring(q, inn, (-x - .05, -x + .05), TI, .02); fr.matrix_world = Matrix.Rotation(math.pi / 2, 4, 'Z'); side(inn, -x - .015, -x + .015, glass, 0)
        lathe([(.001, -W), (.06, -W), (.06, W), (.001, W)], TRIM, 32, (0, B - .07, 1.36), 'X')                                                # the bar it is carried by, behind them
    made(f, -20)

# ---------- 3. Specimen Tray: shallow, slid out on its rails, two rows of bars in slots cut for them ----------
def tray():
    TI, T2, DK, FOAM, TRIM, VIO = KIT(); W, B, F, H = 1.60, .95, -1.05, .34             # half its width, its back, its front, how high its walls are
    def f():
        box((-W, W), (F, B), (.07, .15), T2, .02)
        for s in (-1, 1): box((s * W - .045, s * W + .045), (F, B), (.07, H + .07), TI, .02); box((s * (W + .10) - .04, s * (W + .10) + .04), (F + .5, B + .42), (.0, .17), T2, .015)    # its walls; the rails it slid out on
        box((-W, W), (B - .05, B + .05), (.07, H + .13), TI, .02)
        box((-W - .05, W + .05), (F - .10, F + .02), (.0, H + .10), TI, .03); box((-.62, .62), (F - .135, F - .09), (.13, .30), DK, .03); box((-.56, .56), (F - .24, F - .19), (.20, .27), TRIM, .025)
        for s in (-1, 1): box((s * .52 - .03, s * .52 + .03), (F - .22, F - .09), (.20, .27), TRIM, .012); screw(s * 1.44, .22, F - .10, DK, .05)
        box((-W + .06, W - .06), (F - .112, F - .095), (H + .035, H + .055), VIO, .004)
        box((-W + .05, W - .05), (F + .03, -.04), (.15, .27), FOAM, .02); box((-W + .05, W - .05), (-.04, B - .05), (.15, .40), FOAM, .02)      # two steps of foam, the back row higher
        for j, (y, z) in enumerate(((F + .22, .20), (.20, .33))):
            for i in (-1, 0, 1):
                x = i * 1.0; box((x - .48, x + .48), (y - .06, y + .46), (z - .02, z + .072), DK, .01)
                for k in range(3): leaned(x, y + .17 * k, z + .015 * k, .94, 48)                                     # three to a slot
    made(f, -18)

# ---------- 4. Containment Case: an armoured transit case, open, its foam full of bars ----------
def case_():
    TI, T2, DK, FOAM, TRIM, VIO = KIT(); W, D, H = 1.62, 1.02, .80
    def shell(z0, z1, up=1, lip=.10):                                                  # one half of it: a box without a top, ribs on its sides, armour on its corners
        for s in (-1, 1): box((s * W - .07, s * W + .07), (-D, D), (z0, z1), T2, .03); box((-W, W), (s * D - .07, s * D + .07), (z0, z1), T2, .03)
        box((-W, W), (-D, D), (z0, z0 + .08) if up > 0 else (z1 - .08, z1), T2, .02)
        for sx in (-1, 1):
            for sy in (-1, 1):
                box((sx * W - .17, sx * W + .17), (sy * D - .17, sy * D + .17), (z0 - .02, z0 + .20), TI, .045); box((sx * W - .13, sx * W + .13), (sy * D - .13, sy * D + .13), (z0 + .16, z1 - .03), TI, .035)
        for x in (-.80, 0, .80): box((x - .10, x + .10), (-D - .115, -D - .04), (z0 + .05, z1 - .04), TI, .025)
        box((-W - .02, W + .02), (-D - .10, -D - .05), (z1 - .065, z1 - .025), TRIM, .01)
    def f():
        shell(0, H)
        for x in (-.40, .40): box((x - .16, x + .16), (-D - .17, -D - .06), (H - .34, H - .06), TI, .03); box((x - .10, x + .10), (-D - .19, -D - .16), (H - .28, H - .20), VIO, .01)       # its latches
        box((-W + .07, W - .07), (-D + .07, D - .07), (.08, H - .10), FOAM, .02)
        box((-W + .16, W - .16), (-D + .16, D - .16), (H - .105, H - .085), DK, .01)
        for i, (x, y, n) in enumerate(((-.74, -.42, 5), (.74, -.42, 4), (-.74, .38, 6), (.74, .38, 6))): pile(x, y, H - .22, n, 1.36, 3 + i, 1.2)
        was = set(sc.objects); shell(0, .52)
        box((-W + .07, W - .07), (-D + .07, D - .07), (.08, .34), FOAM, .02)
        for i in range(-3, 4): box((i * .43 - .15, i * .43 + .15), (-D + .18, D - .18), (.33, .44), FOAM, .05)                    # the lid's foam, in ribs
        box((-W + .12, W - .12), (-D + .085, -D + .125), (.45, .49), VIO, .01)
        lid = bpy.data.objects.new('lid', None); sc.collection.objects.link(lid)
        for o in [o for o in sc.objects if o not in was and o is not lid]: o.parent = lid
        # shut, it lies upside down on the base; its hinge is the back edge. Open: 108 degrees round that edge
        lid.matrix_world = Matrix.Translation((0, D + .08, H)) @ Matrix.Rotation(math.radians(-108), 4, 'X') @ Matrix.Translation((0, -D - .08, 0)) @ Matrix.Rotation(math.pi, 4, 'X') @ Matrix.Translation((0, 0, -.52)); lid.matrix_world = lid.matrix_world
        lathe([(.001, -1.2), (.075, -1.2), (.075, 1.2), (.001, 1.2)], TI, 32, (0, D + .09, H), 'X')
    made(f)

# ---------- 5. Cargo Pallet: a low pallet, and nothing on it but bars (the owner: no trays, no straps) ----------
def pallet():
    TI, T2, DK, FOAM, TRIM, VIO = KIT(); W, D = 1.80, 1.24; w = 1.15
    def f():
        for y in (-D + .13, 0, D - .13): box((-W, W), (y - .12, y + .12), (0, .09), T2, .02)
        for x in (-W + .20, 0, W - .20): box((x - .20, x + .20), (-D, D), (.09, .28), DK, .03)
        for i in range(7): y = -D + .14 + i * (2 * D - .28) / 6; box((-W, W), (y - .145, y + .145), (.28, .37), TI, .02)
        q = random.Random(5)
        for i in range(3):                                                             # three by four piles, the front ones a little lower, so you see over them; a few bars more on top, not yet put straight
            for j in range(4): pile((i - 1) * 1.18, (j - 1.5) * .605, .372, (9, 11, 12, 12)[j] - (1 if (i, j) in ((2, 0), (0, 2)) else 0), w, 10 * i + j, 1.1)
        t = .372 + w * T_ * 12; lying(.25, .35, t, w, 24); lying(.16, .42, t + w * T_, w, -14)
    made(f, -22)

# ---------- 6. Lab Vault: a round door swung open, and bars pouring out of it (the owner: "a ton of them spilling out should be enough") ----------
def spill(R, CZ, D, n, w, walls, frames=300, seed=4):                                   # they really fall: a long pipe, going up behind the door, is full of bars; they run down it, out of the door and onto the floor, and settle there
    bpy.ops.rigidbody.world_add() if not sc.rigidbody_world else None; rw = sc.rigidbody_world; rw.substeps_per_frame = 14; rw.solver_iterations = 24; rw.point_cache.frame_end = frames; sc.frame_start, sc.frame_end = 1, frames; sc.use_gravity = True; sc.gravity = (0, 0, -9.8)
    col = bpy.data.collections.new('fall'); sc.collection.children.link(col); rw.collection = col; made_ = []; q = random.Random(seed); blank = mat('blank', '#888888')
    def body(o, kind, shape, fr, keep=False):
        col.objects.link(o); b = o.rigid_body; b.type = kind; b.collision_shape = shape; b.friction = fr; b.restitution = 0.05; b.use_margin = True; b.collision_margin = 0.004
        if kind == 'ACTIVE': b.mass = 1.0; b.linear_damping = E_('DAMP', .5); b.angular_damping = 0.4
        if not keep: made_.append(o)
    E_ = lambda k, d: float(os.environ.get('SP_' + k, d)); STEEP = E_('STEEP', .75); up = lambda y: max(0, y + D - .10) * STEEP
    body(box((-12, 12), (-12, 12), (-1, 0), blank, 0), 'PASSIVE', 'MESH', E_('FLOOR', 1))
    pipe = lathe([(R - .01, -D - .02), (R - .01, -D + .10), (R - .01, 12), (R + .2, 12), (R + .2, -D + .10), (R + .2, -D - .02)], blank, 64, (0, 0, CZ), 'Y', hollow=True)
    for v in pipe.data.vertices: v.co.z += up(v.co.y)
    body(pipe, 'PASSIVE', 'MESH', E_('PIPE', .18))
    for o in walls: body(o, 'PASSIVE', 'MESH', 0.4, True)
    K_ = E_('KERB', 1.35); kerb = lathe([(K_, 0), (K_, 1.6), (K_ + .3, 1.6), (K_ + .3, 0)], blank, 48, (0, -D, 0), 'Z', hollow=True); body(kerb, 'PASSIVE', 'MESH', 0.2); kerb.rigid_body.kinematic = True      # held together while they pile up; then it sinks into the floor, and the heap's edge slips as it likes
    for f, z in ((1, 0), (E_('HOLD', 190), 0), (E_('HOLD', 190) + 45, -1.7)): kerb.location = (0, -D, z); kerb.keyframe_insert('location', frame=f)
    bars_ = []; a, b, c = w, w * T_, w * D_; y = -D + .25
    while len(bars_) < n:                                                              # layer after layer up the pipe, each bar its own way round
        for k in range(5):
            o = box((-a / 2, a / 2), (-b / 2, b / 2), (-c / 2, c / 2), blank, 0); r = R * .48 * math.sqrt(q.random()); t = q.uniform(0, 2 * math.pi)
            o.location = (r * math.cos(t), y + k * .07, CZ + r * math.sin(t) + up(y + k * .07)); o.rotation_euler = (math.radians(q.uniform(-25, 25)), math.radians(q.uniform(0, 360)), math.radians(q.uniform(-18, 18))); body(o, 'ACTIVE', 'BOX', E_('BAR', .6)); bars_.append(o)
        y += .36
    for f in range(1, frames + 1): sc.frame_set(f)
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); out = [o.evaluated_get(dg).matrix_world.copy() for o in bars_]
    for o in walls: col.objects.unlink(o)
    bpy.ops.rigidbody.world_remove()
    for o in made_: bpy.data.objects.remove(o)
    return out
def vault():
    TI, T2, DK, FOAM, TRIM, VIO = KIT(); W, D, H, R, CZ = 1.42, 1.0, 2.75, .98, 1.40; circ = lambda r, n=72: [(r * math.cos(2 * math.pi * i / n), CZ + r * math.sin(2 * math.pi * i / n)) for i in range(n)]
    def f():
        ring(rrect(0, H / 2 + .06, W, H / 2 - .06, .16), circ(R), (-D, -D + .9), T2, .05); prism(rrect(0, H / 2 + .06, W, H / 2 - .06, .16), (-D + .91, D), T2, .05); box((-W + .1, W - .1), (-D + .1, D - .1), (0, .1), DK, .02)
        for s in (-1, 1):
            for z in (.22, H - .2): box((s * W - .10, s * W + .10), (-D - .03, -D + .22), (z - .16, z + .16), TI, .03)
        ring(circ(R + .13), circ(R - .01), (-D - .07, -D + .03), TI, .025); ring(circ(R + .015), circ(R - .03), (-D - .085, -D - .05), VIO, 0)
        prism(circ(R - .02), (-D + .86, -D + .9), mat('deep', '#2a1846', 0.2, 0.6, emit='#6a2be0', power=.30), 0); area((0, -D + .12, CZ + R - .12), (0, -D + .4, CZ - .4), (1.2, .25), '#d9c4ff', 34)
        # the door: a thick plug on a hinge at the left, swung right round toward you
        was = set(sc.objects)
        P_ = lambda r, a, b, m, bev=.03: prism([(R + .12 + r * math.cos(2 * math.pi * i / 72), CZ + r * math.sin(2 * math.pi * i / 72)) for i in range(72)], (a, b), m, bev); P_(R + .10, -.16, .02, TI, .04); P_(R - .05, .02, .24, T2, .03); P_(R - .24, .235, .265, TRIM, .01); P_(R - .29, .26, .29, T2, .01)
        for i in range(10): a = 2 * math.pi * (i + .5) / 10; lathe([(.001, 0), (.065, 0), (.065, .20), (.055, .22), (.001, .22)], TI, 24, (R + .12 + (R - .135) * math.cos(a), .16, CZ + (R - .135) * math.sin(a)), 'Y')      # its bolts
        for i in range(3): box((-.46, .46), (-.27, -.22), (-.035, .035), TI, .02).matrix_world = Matrix.Translation((R + .12, 0, CZ)) @ Matrix.Rotation(math.radians(60 * i), 4, 'Y')
        lathe([(.001, -.31), (.13, -.31), (.15, -.28), (.15, -.15), (.001, -.15)], TRIM, 48, (R + .12, 0, CZ), 'Y')
        door = bpy.data.objects.new('door', None); sc.collection.objects.link(door)
        for o in [o for o in sc.objects if o not in was and o is not door]: o.parent = door
        door.matrix_world = Matrix.Translation((-R - .16, -D - .10, 0)) @ Matrix.Rotation(math.radians(-128), 4, 'Z')
        for z in (CZ - .38, CZ + .38): lathe([(.001, z - .13), (.085, z - .13), (.085, z + .13), (.001, z + .13)], TI, 32, (-R - .18, -D - .10, 0))
        w = float(os.environ.get('BAR', .78)); stop = prism([(R + .12 + (R + .1) * math.cos(2 * math.pi * i / 48), CZ + (R + .1) * math.sin(2 * math.pi * i / 48)) for i in range(48)], (-.32, .30), DK, 0); stop.data.transform(door.matrix_world); lip = ring(rrect(0, H / 2 + .06, W, H / 2 - .06, .16), circ(R), (-D, -D + .1), T2, 0)      # what they fall against: the door, and the vault's front
        out = spill(R, CZ, D, int(os.environ.get('N', 150)), w, [stop, lip]); n = 0; [bpy.data.objects.remove(o) for o in (stop, lip)]
        for m in out:
            x, y, z = m.translation
            if y > -D + .84 or z < -.05 or abs(x) > 2.6 or y < -D - 2.6: continue       # (still in the pipe, or rolled too far)
            credit(None, w, m=m, kind='platinum'); n += 1
        edge = min((m.translation.y for m in out if abs(m.translation.x - .55) < .45 and m.translation.y > -D - 2.6 and m.translation.z < .5), default=-D - 1.6); leaned(.62, edge - .42, 0, w * 1.15, 46, 14, 3)      # one come to rest at the front, its sign to you
        print('SPILLED', n, 'of', len(out))
    made(f, -20)

ALL = dict(stack=stack, rack=rack, tray=tray, case=case_, pallet=pallet, vault=vault)
# (glossy_bounces: in a heap, what a bar sees of its neighbours goes dark, so each stays a bar and not all one white)
for w_ in (ALL if WHAT == 'all' else WHAT.split(',')): wipe(); cy.glossy_bounces = int(os.environ.get('GB', {'vault': 1, 'pallet': 2, 'case': 2}.get(w_, 4))); g_ = ground(); ALL[w_](); framed(w_, g_, dict(stack=.76, rack=.72).get(w_, .85), .71 if w_ == 'vault' else .655)      # the first two are small things: they grow from pack to pack, as what is in them does
