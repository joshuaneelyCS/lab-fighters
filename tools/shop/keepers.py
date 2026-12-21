# The Shop's three keepers and their shops (js/ui/shop.js, css/shop.css: .bout, .djs, .brk), made in Blender and never drawn by hand: a sign
# standing on a shelf with its keeper behind it, and the shelves under it, one below the other. All seen from a little above, so that every
# board has a top, a front and a depth (the owner, 2026-12-21: "the bars shouldn't be 1D... like a shelf").
#   CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1 Blender -b --factory-startup -P tools/shop/keepers.py -- <source_assets/shop/keepers> <out dir> <what> [samples] [scale]
#   what: <shop>-head (the sign and its shelf), <shop>-row (a shelf, which goes on under itself), <shop>-keep (every frame of its keeper), with
#   <shop> one of beau, dizzy, brick; several with commas. FRAMES=0,8 renders only those frames.
#   source_assets/shop/keepers: from tools/shop/keepers.mjs. tools/shop/keepers_pack.py turns the renders into media/shop.
# Headless. What it is made with (mat, box, prism, lathe, suit, area...) comes from tools/shop/art.py.
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'art.py')).read().rsplit('\nfor w_ in WHAT', 1)[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(HERE)))
FONTS = os.path.join(SRC, 'fonts'); KJ = json.load(open(os.path.join(ART, 'keepers.json')))
W = 390 / 40; TILT = math.radians(13); CT, ST = math.cos(TILT), math.sin(TILT)       # 1 unit is 40 of the Shop's px on a phone 390 wide, as in the Bad Pass's pieces
FRONT, BACK, HLIP, RLIP = -2.2, 1.2, 0.80, 1.95                                        # a shelf: its front edge, the wall behind it, how thick the sign's board and the others are
ROWH = 206 / 40; PZ = ROWH / CT                                                        # from one shelf to the next, as seen and as built
vv = lambda y, z: z * CT + y * ST                                                      # how high on the picture a place is
def cam(x0, x1, v0, v1, px):                                                           # looking down at it by TILT, with no perspective, so a row fits under itself
    w, h = x1 - x0, v1 - v0; c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); c.type = 'ORTHO'; c.ortho_scale = max(w, h); c.clip_end = 200
    o.rotation_euler = (math.pi / 2 - TILT, 0, 0); m = (v0 + v1) / 2; o.location = ((x0 + x1) / 2, m * ST - 60 * CT, m * CT + 60 * ST); sc.camera = o; sc.render.resolution_x = round(w * 40 * px * SCALE); sc.render.resolution_y = round(h * 40 * px * SCALE); return o

# ---------- what the shops are made of ----------
def nodes(m): return m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes['Principled BSDF']
def ramp(N, L, fac, stops):
    r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) > 1: e.remove(e[0])
    e[0].position = stops[0][0]; e[0].color = (*lin(stops[0][1]), 1)
    for p, c in stops[1:]: q = e.new(p); q.color = (*lin(c), 1)
    L.new(fac, r.inputs[0]); return r.outputs[0]
def marble(name, base, mid, vein, scale=0.55, rough=0.09):
    m = mat(name, base, 0.0, rough, coat=1.0); N, L, b = nodes(m); tc = N.new('ShaderNodeTexCoord'); w = N.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value = scale * 1.6; w.inputs['Detail'].default_value = 6; L.new(tc.outputs['Object'], w.inputs['Vector'])
    ad = N.new('ShaderNodeVectorMath'); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = (1.7, 1.7, 1.7); L.new(w.outputs['Color'], ad.inputs[0]); L.new(tc.outputs['Object'], ad.inputs[2])
    n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 10; n.inputs['Roughness'].default_value = 0.55; L.new(ad.outputs[0], n.inputs['Vector'])
    s = N.new('ShaderNodeMath'); s.operation = 'SUBTRACT'; s.inputs[1].default_value = 0.5; L.new(n.outputs[0], s.inputs[0]); a = N.new('ShaderNodeMath'); a.operation = 'ABSOLUTE'; L.new(s.outputs[0], a.inputs[0])
    L.new(ramp(N, L, a.outputs[0], [(0.0, vein), (0.004, vein), (0.016, mid), (0.09, base)]), b.inputs['Base Color']); return m
def wood(name, dark, mid, light, rough=0.42, seed=0.0, grain=0.35):
    m = mat(name, mid, 0.0, rough, coat=0.35); N, L, b = nodes(m); tc = N.new('ShaderNodeTexCoord'); oi = N.new('ShaderNodeObjectInfo'); mp = N.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (0.32, 3.2, 3.2); L.new(tc.outputs['Object'], mp.inputs['Vector'])
    cx = N.new('ShaderNodeCombineXYZ'); mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY_ADD'; mu.inputs[1].default_value = 37; mu.inputs[2].default_value = seed; L.new(oi.outputs['Random'], mu.inputs[0]); [L.new(mu.outputs[0], cx.inputs[i]) for i in range(3)]; L.new(cx.outputs[0], mp.inputs['Location'])
    w = N.new('ShaderNodeTexNoise'); w.inputs['Scale'].default_value = 1.3; w.inputs['Detail'].default_value = 9; w.inputs['Roughness'].default_value = 0.62; w.inputs['Distortion'].default_value = 1.3; L.new(mp.outputs[0], w.inputs['Vector'])
    L.new(ramp(N, L, w.outputs[0], [(0.28, dark), (0.42, mid), (0.50, light), (0.56, mid), (0.72, dark)]), b.inputs['Base Color'])
    f = N.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value = 7; f.inputs['Detail'].default_value = 5; L.new(mp.outputs[0], f.inputs['Vector']); bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = grain; bp.inputs['Distance'].default_value = 0.03; L.new(f.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal']); return m
def fleck(m, a, z, scale=3.0):                                                         # a colour that isn't quite the same all over: brick, felt
    N, L, b = nodes(m); oi = N.new('ShaderNodeObjectInfo'); tc = N.new('ShaderNodeTexCoord'); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 8; L.new(tc.outputs['Object'], n.inputs['Vector'])
    ad = N.new('ShaderNodeMath'); ad.operation = 'MULTIPLY_ADD'; ad.inputs[1].default_value = 0.55; L.new(oi.outputs['Random'], ad.inputs[0]); mu = N.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = 0.6; L.new(n.outputs[0], mu.inputs[0]); L.new(mu.outputs[0], ad.inputs[2])
    L.new(ramp(N, L, ad.outputs[0], [(0.15, a), (0.85, z)]), b.inputs['Base Color']); return m
def rod(a, z, r, m, n=24):                                                             # a round bar from a to z
    a, z = Vector(a), Vector(z); d = z - a; o = lathe([(0.001, 0), (r, 0), (r, d.length), (0.001, d.length)], m, n); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); o.location = a; return o
def pipe(pts, r, m, closed=False, res=8):                                              # a tube along points
    cu = bpy.data.curves.new('p', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = res; cu.use_fill_caps = True; s = cu.splines.new('POLY'); s.points.add(len(pts) - 1)
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    s.use_cyclic_u = closed; o = bpy.data.objects.new('p', cu); sc.collection.objects.link(o); cu.materials.append(m); return o
def torus(R, r, m, n=64, k=20):
    bm = bmesh.new(); V = [[bm.verts.new(((R + r * math.cos(2 * math.pi * j / k)) * math.cos(2 * math.pi * i / n), (R + r * math.cos(2 * math.pi * j / k)) * math.sin(2 * math.pi * i / n), r * math.sin(2 * math.pi * j / k))) for j in range(k)] for i in range(n)]
    for i in range(n):
        for j in range(k): bm.faces.new((V[i][j], V[(i + 1) % n][j], V[(i + 1) % n][(j + 1) % k], V[i][(j + 1) % k]))
    return obj(bm, 'torus', m, 1.5)
FT = {}
def word(text, font, wide, at, m, deep=0.16, bevel=0.03, high=None, lean=0.0, space=1.0, line=None, seg=4):      # letters standing up, wide across (or no more than high tall), their feet at `at`. line: only their outline, a tube this thick
    if font not in FT: FT[font] = bpy.data.fonts.load(os.path.join(FONTS, font))
    cu = bpy.data.curves.new(text, 'FONT'); cu.body = text; cu.font = FT[font]; cu.align_x = 'CENTER'; cu.shear = lean; cu.space_character = space; cu.resolution_u = 8; cu.size = 1
    if line: cu.fill_mode = 'NONE'
    o = bpy.data.objects.new(text, cu); sc.collection.objects.link(o); bpy.context.view_layer.update(); bb = [Vector(c) for c in o.bound_box]; w0 = max(c.x for c in bb) - min(c.x for c in bb); h0 = max(c.y for c in bb) - min(c.y for c in bb); s = wide / w0
    if high and h0 * s > high: s = high / h0
    cu.size = s; cu.extrude = 0 if line else deep / 2; cu.bevel_depth = line or bevel; cu.bevel_resolution = seg; bpy.context.view_layer.update(); bb = [Vector(c) for c in o.bound_box]; lo = min(c.y for c in bb); mid = (max(c.x for c in bb) + min(c.x for c in bb)) / 2
    o.rotation_euler = (math.pi / 2, 0, 0); o.location = (at[0] - mid, at[1], at[2] - lo); cu.materials.append(m); o['w'], o['h'] = w0 * s, h0 * s; return o
def fill(*a): o = area(*a); o.visible_glossy = False; return o
def lamp(at, to, col, power, cone=60, size=0.25, soft=0.6):
    l = bpy.data.lights.new('sp', 'SPOT'); l.color = lin(col); l.energy = power; l.spot_size = math.radians(cone); l.spot_blend = soft; l.shadow_soft_size = size; o = bpy.data.objects.new('sp', l); sc.collection.objects.link(o); o.location = at; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y'); return o
CELLS = (-W / 3, 0.0, W / 3)
FAR_ = W / 2 + 1.2                                                                      # everything runs on past both edges of the picture

# ---------- the keepers ----------
class Keeper:
    """the game's robot in one of its loops, with what it wears. Everything worn is in the robot's own units, and goes along with a joint of it"""
    def __init__(k, who, col, fin, at, turn=0, size=0.112):
        n, t = KJ['verts'], KJ['tris']; k.n, k.t, k.who, k.J = n, t, who, KJ['who'][who]; raw = open(os.path.join(ART, who + '.bin'), 'rb').read(); k.raw = raw
        uv = np.frombuffer(raw, np.float32, n * 2).reshape(n, 2); F = np.frombuffer(raw, np.uint16, t * 3, n * 8).reshape(t, 3).astype(np.int32); k.off = n * 8 + t * 6
        me = bpy.data.meshes.new(who); me.from_pydata(k.at(0)[:, :3].tolist(), [], F.tolist()); me.update(); u = me.uv_layers.new(name='uv'); li = np.zeros(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', li); U = uv[li].copy(); U[:, 1] = 1 - U[:, 1]; u.data.foreach_set('uv', U.ravel())
        me.polygons.foreach_set('use_smooth', np.ones(t, bool)); me.materials.append(suit(who, col, fin)); k.me = me; k.o = bpy.data.objects.new(who, me); sc.collection.objects.link(k.o)
        k.base = Matrix.Translation(at) @ Euler((0, 0, math.radians(turn))).to_matrix().to_4x4() @ Matrix.Scale(size, 4); k.o.matrix_world = k.base; k.worn = []; k.pose(0)
    def at(k, f): return np.frombuffer(k.raw, np.float32, k.n * 6, k.off + f * k.n * 24).reshape(k.n, 6)
    def wear(k, joint, o, local=Matrix.Identity(4)): o.rotation_mode = 'QUATERNION'; k.worn.append((joint, o, local)); return o
    def pose(k, f):
        V = k.at(f); k.me.vertices.foreach_set('co', V[:, :3].astype(np.float32).ravel()); k.me.update(); nn = V[:, 3:6] / np.linalg.norm(V[:, 3:6], axis=1, keepdims=True); k.me.normals_split_custom_set_from_vertices(nn.tolist())
        A_ = k.J['at'][f]
        for joint, o, local in k.worn: a = A_[joint]; o.matrix_world = k.base @ Matrix([[a[r + 4 * c] for c in range(4)] for r in range(4)]) @ local
HC, HR = Vector(KJ['head']['c']), KJ['head']['r']                                       # its head: a ball
def fur(name, col, tip, spots, length, thick, seed=1):                                  # a coat of tufts: (place, way it grows), each a thin cone
    m = mat(name, col, 0.0, 0.75); N, L, b = nodes(m); a = N.new('ShaderNodeAttribute'); a.attribute_name = 'tip'; L.new(ramp(N, L, a.outputs['Fac'], [(0.0, col), (1.0, tip)]), b.inputs['Base Color']); b.inputs['Sheen Weight'].default_value = 0.6; b.inputs['Subsurface Weight'].default_value = 0.15
    q = random.Random(seed); P_, F_, T_ = [], [], []
    for p, d in spots:
        p, d = Vector(p), Vector(d).normalized(); d = (d + Vector((q.gauss(0, 0.33), q.gauss(0, 0.33), q.gauss(0, 0.33) - 0.18))).normalized(); s = d.orthogonal().normalized(); t = d.cross(s); l = length * q.uniform(0.65, 1.15); bend = Vector((q.gauss(0, 0.2), q.gauss(0, 0.2), -0.28)) * l; i = len(P_)
        for w, u in ((1.0, 0.0), (0.72, 0.45), (0.36, 0.8)):
            for g in range(4): an = math.pi / 2 * g; P_.append(tuple(p + d * l * u + bend * u * u + (s * math.cos(an) + t * math.sin(an)) * thick * w)); T_.append(u)
        P_.append(tuple(p + d * l + bend)); T_.append(1.0)
        for r in range(2):
            for g in range(4): h = (g + 1) % 4; F_.append((i + r * 4 + g, i + r * 4 + h, i + r * 4 + 4 + h, i + r * 4 + 4 + g))
        for g in range(4): F_.append((i + 8 + g, i + 8 + (g + 1) % 4, i + 12))
    me = bpy.data.meshes.new(name); me.from_pydata(P_, [], F_); at = me.attributes.new('tip', 'FLOAT', 'POINT'); at.data.foreach_set('value', np.array(T_, np.float32)); me.polygons.foreach_set('use_smooth', np.ones(len(F_), bool)); me.materials.append(m); me.update(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); return o
def logo(at, r, m, y0=-0.2, y1=0.2): return prism(hexa(r, at[0], at[1]), (y0, y1), m, 0.05 * r, 2)
def beau_():                                                                           # Beau: a wide black hat with a gold band, a collar of pink fur, a heavy chain
    k = Keeper('beau', '#f6f8fb', 'plastic', (-3.0, 0.25, -1.86), 14); felt = fleck(mat('felt', '#0b0a10', 0.0, 0.55), '#07060a', '#15131b', 1.4); G = mat('hatgold', GOLD, 1.0, 0.16)
    tip = Matrix.Translation(HC) @ Euler((math.radians(-13), math.radians(-13), 0)).to_matrix().to_4x4()
    brim = lathe([(0.01, 6.6), (10.3, 6.6), (13.0, 5.9), (16.2, 5.6), (18.9, 6.5), (19.3, 6.95), (18.9, 7.3), (16.2, 6.5), (13.0, 6.8), (10.4, 7.6), (9.95, 9.0), (9.6, 13.2), (8.9, 15.4), (7.2, 16.2), (3.8, 15.5), (0.01, 15.0)], felt, 128)
    for v in brim.data.vertices: v.co.y *= 1.04; v.co.z += (0.030 * abs(v.co.x) ** 1.45 * (1 if math.hypot(v.co.x, v.co.y) > 10.8 else 0)) if v.co.z < 7.4 else -0.9 * math.exp(-(v.co.x / 2.6) ** 2) * (v.co.z > 14.6) * 1.6
    k.wear('head', brim, tip); k.wear('head', lathe([(10.25, 7.75), (10.45, 7.9), (10.15, 10.5), (9.85, 10.6)], G, 128), tip); f = logo((0, 9.3), 2.0, G, -0.5, 0.4); k.wear('head', f, tip @ Matrix.Translation((4.2, -10.0, 0.0)) @ Euler((0, 0, math.radians(24))).to_matrix().to_4x4())
    q = random.Random(4); sp = []
    for _ in range(5200):
        a = q.uniform(0, 2 * math.pi); b = q.uniform(-math.pi, math.pi); R, r = 8.6, 3.0; c, s = math.cos(a), math.sin(a); d = Vector((c * math.cos(b) * 1.08, s * math.cos(b), math.sin(b))); up = 1.5 * s - 0.9 * abs(c) + (-2.0 if s < -0.2 else 0) * abs(s)
        sp.append(((1.0 + (R * 1.12 + r * math.cos(b)) * c, 0.9 + (R * 0.80 + r * math.cos(b)) * s, 26.0 + up + r * math.sin(b)), d))
    k.wear('chest', fur('fur', '#ff2f9e', '#ffb4e0', sp, 2.7, 0.27))
    n = 34
    for i in range(n):
        u = (i + 0.5) / n * 2 - 1; x, z = 8.6 * u, 26.6 - 7.4 * (1 - u * u) ** 1.2; y = -9.0 - 3.6 * (1 - u * u); l = torus(1.0, 0.40, G, 24, 10); d = Vector((7.4, -2.2 * -2 * u * 0.4, 13.2 * u)).normalized()
        k.wear('chest', l, Matrix.Translation((x + 1.0, y, z)) @ d.to_track_quat('X', 'Z').to_matrix().to_4x4() @ Matrix.Rotation(math.pi / 2 * (i % 2), 4, 'X') @ Matrix.Diagonal((1.3, 0.85, 1, 1)))
    return [k]
def dizzy_():                                                                          # Dizzy: big headphones, their rings alight
    k = Keeper('dizzy', '#a04bff', 'plastic', (2.95, 0.25, -1.9), -10); shell, pad, ring_, trim = mat('shell', '#15151d', 0.4, 0.22, coat=0.8), mat('pad', '#2b2b36', 0.0, 0.7), glow('ring', '#22e6ff', 9.0), glow('trim', '#ff2ab4', 7.0); R = HR + 1.0; T0 = Matrix.Translation(HC)
    k.wear('head', pipe([(R * math.cos(math.pi * i / 40), 0, R * math.sin(math.pi * i / 40)) for i in range(41)], 1.35, shell), T0); k.wear('head', pipe([((R + 1.45) * math.cos(math.pi * (0.14 + 0.72 * i / 40)), 0, (R + 1.45) * math.sin(math.pi * (0.14 + 0.72 * i / 40))) for i in range(41)], 0.24, trim), T0)
    for s in (-1, 1):
        k.wear('head', lathe([(0.01, 0), (4.9, 0), (5.5, 0.5), (5.5, 3.0), (4.8, 3.7), (2.6, 3.9), (0.01, 3.7)], shell, 64), T0 @ Matrix.Translation((s * (R - 0.4), 0, -1.0)) @ Matrix.Rotation(s * math.pi / 2, 4, 'Y')); k.wear('head', torus(4.4, 1.3, pad), T0 @ Matrix.Translation((s * (R - 0.7), 0, -1.0)) @ Matrix.Rotation(math.pi / 2, 4, 'Y'))
        k.wear('head', torus(3.9, 0.42, ring_), T0 @ Matrix.Translation((s * (R + 3.4), 0, -1.0)) @ Matrix.Rotation(math.pi / 2, 4, 'Y')); k.wear('head', logo((0, 0), 1.7, ring_, -0.2, 0.2), T0 @ Matrix.Translation((s * (R + 3.5), 0, -1.0)) @ Matrix.Rotation(-s * math.pi / 2, 4, 'Z'))
    return [k]
def hardhat(k, col, patch=True):
    Y = mat('hat' + col, col, 0.0, 0.16, coat=1.0); tip = Matrix.Translation(HC + Vector((0, 0.8, 1.3))) @ Euler((math.radians(-13), 0, 0)).to_matrix().to_4x4(); R = HR + 0.6
    prof = [(R + 0.02, 1.6), (R * 0.985, 3.2)] + [(R * math.cos(t), 3.0 + R * 0.92 * math.sin(t)) for t in (math.pi / 2 * i / 14 for i in range(1, 15))]; k.wear('head', lathe([(max(0.01, a), b) for a, b in prof], Y, 96), tip)
    br = lathe([(R - 0.6, 1.7), (R + 2.0, 1.2), (R + 2.5, 1.5), (R + 2.0, 2.1), (R - 0.4, 2.7)], Y, 96, hollow=True)
    for v in br.data.vertices:
        if v.co.y < 0: k_ = max(0, -v.co.y / math.hypot(v.co.x, v.co.y)) ** 2; r = math.hypot(v.co.x, v.co.y); s = 1 + max(0, r - R) * 0.16 * k_; v.co.x *= s; v.co.y *= s; v.co.z -= 0.35 * k_ * max(0, r - R)
    k.wear('head', br, tip)
    for x in (-3.4, 0, 3.4): k.wear('head', pipe([(x * math.cos(t) ** 0.3 if False else x, -(R + 0.25) * math.cos(t) * math.sqrt(max(0, 1 - (x / R) ** 2 * 0.9)), 3.0 + (R * 0.92 + 0.25) * math.sin(t) * math.sqrt(max(0, 1 - (x / R) ** 2 * 0.9))) for t in (math.pi * (0.10 + 0.82 * i / 30) for i in range(31))], 0.62 if x else 0.85, Y), tip)
    if patch:
        n = Matrix.Translation((0, -(R + 0.7) * math.cos(0.42), 3.0 + R * 0.92 * math.sin(0.42) - 0.1)) @ Euler((math.radians(-24), 0, 0)).to_matrix().to_4x4() @ Matrix.Translation((0, -0.6, 0))
        k.wear('head', prism(rrect(0, 0, 3.2, 2.8, 0.6), (-0.25, 1.4), mat('patch', '#23252f', 0.2, 0.35), 0.12), tip @ n); k.wear('head', ring(hexa(2.1), hexa(1.45), (-0.55, 0.2), mat('patch2', '#ffffff', 0.0, 0.3), 0.05, 2), tip @ n)
def brick_():                                                                          # Brick: a yellow hard hat, a moustache, a hammer; and his two sons
    k = Keeper('brick', '#ff7a18', 'plastic', (-2.95, 0.25, -1.95), 12); hardhat(k, '#ffc90a'); q = random.Random(9); sp = []
    for _ in range(1500):                                                              # the moustache: two halves, combed out and down, under his goggles
        s = q.choice((-1, 1)); u = q.random() ** 0.8; a = q.uniform(-1, 1); x = s * (0.3 + 6.4 * u); z = -5.3 - 1.2 * u * u + a * (1.35 - 0.7 * u); y = -math.sqrt(max(1, HR ** 2 - x * x - z * z)) - 0.05; sp.append(((x, y, z), (s * (0.5 + 1.0 * u), -0.55, -0.75 + 0.5 * u)))
    k.wear('head', fur('tash', '#2a1208', '#6b3a1c', sp, 2.7, 0.30, 5), Matrix.Translation(HC))
    A_ = KJ['arm']['L']; g, f, p = Vector(KJ['grip']['L']), Vector(A_['f']).normalized(), Vector(A_['p']).normalized(); X = (p - f * p.dot(f)).normalized(); Y_ = f.cross(X); M = Matrix((X, Y_, f)).transposed().to_4x4(); M.translation = g + p * 1.0   # along the fist, thumb end up: +z the hammer's head, +x out of the palm
    H_, S_ = wood('haft', '#8a4a1a', '#c9813a', '#eab06a', 0.35), mat('steel', '#dfe6f0', 1.0, 0.14, wear=0.4); k.wear('handL', lathe([(0.01, -5.4), (1.15, -5.3), (1.25, -4.4), (0.85, -1.5), (0.78, 9.0), (0.01, 9.0)], H_, 32), M)
    k.wear('handL', box((-1.5, 1.5), (-1.5, 1.5), (8.4, 11.6), S_, 0.4), M); k.wear('handL', lathe([(0.01, 1.2), (1.35, 1.2), (1.35, 2.6), (2.05, 3.0), (2.15, 4.9), (1.8, 5.2), (0.01, 5.2)], S_, 48), M @ Matrix.Translation((0, 0, 10)) @ Matrix.Rotation(math.pi / 2, 4, 'Y'))
    k.wear('handL', lathe([(0.01, 1.2), (1.35, 1.2), (1.35, 2.6), (2.05, 3.0), (2.15, 4.9), (1.8, 5.2), (0.01, 5.2)], S_, 48), M @ Matrix.Translation((0, 0, 10)) @ Matrix.Rotation(-math.pi / 2, 4, 'Y'))
    out = [k]
    for who, at, t, s in (('son1', (-1.12, -1.05, -0.86), 6, 0.047), ('son2', (-4.42, -0.75, -0.90), 24, 0.050)): b = Keeper(who, '#ff7a18', 'plastic', at, t, s); hardhat(b, '#ffc90a', False); out.append(b)
    return out

# ---------- the shops ----------   sign: only for the head; z: the tops of the shelves; lips: how thick each one's front is
def bulbs(pts, col, r=0.075, power=8): m = glow('bulb' + col, col, power); [ball(p, r, m, seg=16) for p in pts]
def beau_shop(shelves, top=None):
    B, G, GD = marble('marb', '#0d0c14', '#3b3650', '#e8b45a', 0.42), mat('gold', GOLD, 1.0, 0.15, wear=0.4), mat('gold2', GOLDDK, 1.0, 0.24); V, I = mat('velvet', '#0f7a5c', 0.0, 0.62), mat('niche', '#fbe3d6', 0.0, 0.55); nodes(V)[2].inputs['Sheen Weight'].default_value = 0.9; T_ = marble('top', '#f4ece8', '#d8c6c2', '#c08a4a', 0.5)
    hi = max(z for z, _ in shelves) + (3.0 if top else PZ); lo = min(z for z, _ in shelves) - 3; hi = top or hi
    for i in range(-15, 16): lathe([(0.19, lo), (0.19, hi)], V, 24, (i * 0.36, BACK + 0.04, 0), 'Z')                              # the wall: channels of green velvet
    box((-FAR_, FAR_), (BACK, BACK + 0.4), (lo, hi), V, 0)
    for z, lip in shelves:
        box((-FAR_, FAR_), (FRONT + 0.04, BACK), (z - 0.16, z), T_, 0.03); box((-FAR_, FAR_), (FRONT + 0.06, FRONT + 0.6), (z - lip, z - 0.1), B, 0.02)
        for dz, r in ((-0.10, 0.10), (-lip + 0.10, 0.10)): lathe([(r, -FAR_), (r, FAR_)], G, 40, (0, FRONT + 0.05, z + dz), 'X')
        if lip > 1: 
            for x in (-W / 6, W / 6): box((x - 0.05, x + 0.05), (FRONT - 0.02, FRONT + 0.2), (z - lip + 0.15, z - 0.15), G, 0.02); prism(hexa(0.17, x, z - lip / 2), (FRONT - 0.08, FRONT + 0.1), G, 0.03, 2)
        box((-FAR_, FAR_), (BACK - 0.26, BACK + 0.1), (z, z + 0.10), G, 0.03)
    return G, GD, B
def beau_niches(z, G):                                                                 # an arch of light behind each thing on the shelf
    I2 = mat('nichewall', '#e79a86', 0.0, 0.5, emit='#e8866a', power=0.12)
    for x in CELLS:
        def arch(a, h, n=24): return [(x - a, z + 0.10), (x + a, z + 0.10)] + [(x + a * math.cos(t), z + h - a * 0.82 + a * 0.82 * math.sin(t)) for t in (math.pi * i / n for i in range(n + 1))]
        prism(arch(1.30, 2.52), (BACK - 0.20, BACK), G, 0.05, 3); prism(arch(1.18, 2.40), (BACK - 0.23, BACK - 0.1), I2, 0.01, 1); lamp((x, -1.5, z + 2.9), (x, 0.4, z), '#ffe6cc', 120, 75); area((x, BACK - 0.9, z + 1.25), (x, BACK, z + 1.25), 0.8, '#ffe2c8', 5)
def beau_light(k=1.0):
    studio('#fff4e8', '#1c1226', 1.0, '#5a3a2a', '#c98a5a', '#fff0d8'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.55; area((-5, -10, 8), (0, 0, 1), 5, '#fff1e2', 900 * k); area((6, -11, 4), (0, 0, 0), 5, '#ffd9ef', 380 * k); fill((0, -9, -3), (0, 0, -1), (9, 2), '#ffe3c4', 160 * k)
def beau_head(dress=True):
    beau_light(); G, GD, B = beau_shop([(0, HLIP), (-HLIP - PZ + RLIP, RLIP)], 2.62); x = 1.55
    for z, r in ((2.62, 0.13), (2.44, 0.07)): lathe([(r, -FAR_), (r, FAR_)], G, 40, (0, BACK - 0.12, z), 'X')                       # the gold cornice
    word('BOUTIQUE', 'KaTeX_Main-Bold.ttf', 5.75, (x, -0.75, 0.14), G, 0.22, 0.03, high=0.80, space=1.06); w = word("Beau's", 'KaTeX_Main-BoldItalic.ttf', 4.2, (x - 0.1, -0.45, 1.20), G, 0.26, 0.035, high=1.36)
    box((x - 3.05, x + 3.05), (-1.05, -0.45), (0.0, 0.09), B, 0.02); box((x - 3.08, x + 3.08), (-1.08, -0.42), (-0.02, 0.04), G, 0.01)
    box((x - 3.0, x + 3.0), (-0.50, -0.30), (0.0, 1.10), mat('panel', '#0a0912', 0.0, 0.12, coat=1.0), 0.03); lathe([(0.05, x - 3.05), (0.05, x + 3.05)], G, 24, (0, -0.44, 1.13), 'X')
    for dx in (-3.05, 3.05): rod((x + dx, -0.44, 0), (x + dx, -0.44, 1.13), 0.05, G); ball((x + dx, -0.44, 1.13), 0.09, G, seg=24)
    area((0, BACK - 0.5, 3.6), (0, BACK + 0.1, 0), (10, 0.5), '#ffe9cf', 170); area((x, -9, 1.2), (x, 0, 1.0), (8, 1.4), '#fff2dc', 230); area((x, -8, 6.5), (x, 0, 0.8), (8, 2), '#ffe9c8', 420); lamp((x - 2, -4.5, 4.2), (x, 0, 0.8), '#fff0da', 500, 70); lamp((x + 2.4, -4.0, 4.0), (x + 0.6, 0, 0.9), '#ffd7ec', 260, 70); lamp((-3.05, -4.5, 4.0), (-3.05, 0, 1.0), '#fff4ea', 340, 60)
def dizzy_shop(shelves, top=None):
    K_, M, H = mat('case', '#1a1c2b', 0.75, 0.30, wear=0.6, grain=0.01), mat('plate', '#2a2d46', 0.8, 0.26, wear=0.5, grain=0.01), mat('hexd', '#20233a', 0.6, 0.34, wear=0.5); T_ = mat('dtop', '#12142a', 0.4, 0.06, coat=1.0); C_, P_ = glow('cy', '#19dcff', 8.0), glow('pk', '#ff2ab4', 8.0)
    lo = min(z for z, _ in shelves) - 3; hi = top or max(z for z, _ in shelves) + PZ; box((-FAR_, FAR_), (BACK + 0.12, BACK + 0.4), (lo, hi), glow('seam', '#5a22d8', 1.4), 0); hexes((-FAR_, FAR_), (lo, hi - (0.95 if top else 0)), 0.40, (BACK - 0.02, BACK + 0.2), H, 0.05, jitter=0.05, gap=1.03)
    for z, lip in shelves:
        box((-FAR_, FAR_), (FRONT + 0.04, BACK), (z - 0.16, z), T_, 0.03); box((-FAR_, FAR_), (FRONT + 0.08, FRONT + 0.6), (z - lip, z - 0.1), K_, 0.02)
        box((-FAR_, FAR_), (FRONT, FRONT + 0.3), (z - 0.24, z - 0.02), M, 0.04); box((-FAR_, FAR_), (FRONT, FRONT + 0.3), (z - lip, z - lip + 0.20), M, 0.04)
        lathe([(0.045, -FAR_), (0.045, FAR_)], C_, 20, (0, FRONT - 0.02, z - 0.13), 'X'); lathe([(0.045, -FAR_), (0.045, FAR_)], P_, 20, (0, FRONT - 0.02, z - lip + 0.10), 'X')
        if lip > 1:
            for x in (-W / 6, W / 6):
                box((x - 0.16, x + 0.16), (FRONT - 0.02, FRONT + 0.3), (z - lip, z), M, 0.05)
                for i in range(6): box((x - 0.07, x + 0.07), (FRONT - 0.05, FRONT + 0.1), (z - lip + 0.42 + i * 0.19, z - lip + 0.54 + i * 0.19), glow('eq%d' % i, ['#26ff8a', '#26ff8a', '#26ff8a', '#d8ff2a', '#ffb01f', '#ff2a5c'][i], 5.0), 0.015)
        else:
            for x in np.arange(-FAR_, FAR_, 0.62): lathe([(0.001, -0.02), (0.05, -0.02), (0.07, 0.01), (0.07, 0.1)], M, 20, (x, FRONT + 0.06, z - lip / 2), 'Y')
        box((-FAR_, FAR_), (BACK - 0.16, BACK + 0.1), (z, z + 0.12), M, 0.03)
    return C_, P_, M, K_
def dizzy_frames(z):                                                                   # a frame of light behind each thing on the shelf
    for i, x in enumerate(CELLS):
        c = '#19dcff' if i != 1 else '#ff2ab4'; o = rrect(x, z + 1.30, 1.36, 1.18, 0.30); n = rrect(x, z + 1.30, 1.22, 1.04, 0.20); ring(o, n, (BACK - 0.22, BACK), mat('fr', '#2a2d46', 0.8, 0.25), 0.03); pipe([(px, BACK - 0.24, pz) for px, pz in rrect(x, z + 1.30, 1.29, 1.11, 0.25)], 0.045, glow('ff%d' % i, c, 7.0), True)
        prism(n, (BACK - 0.19, BACK - 0.1), mat('fb%d' % i, '#1d1440', 0.0, 0.4, emit=c, power=0.06), 0); area((x, BACK - 0.5, z + 1.3), (x, BACK + 1, z + 1.3), 1.6, c, 14); lamp((x, -1.5, z + 2.9), (x, 0.4, z), '#cfe6ff', 130, 75)
def dizzy_light(k=1.0):
    studio('#dfe9ff', '#120c2c', 1.0, '#2a1470', '#4a3ac8', '#cfeaff'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.5; area((-5, -10, 8), (0, 0, 1), 5, '#dbe6ff', 620 * k); area((-7, -6, 2), (0, 0, 0), 4, '#ff3ab8', 420 * k); area((7, -7, 3), (0, 0, 0), 4, '#25d8ff', 480 * k)
def dizzy_head():
    dizzy_light(); C_, P_, M, K_ = dizzy_shop([(0, HLIP), (-HLIP - PZ + RLIP, RLIP)], 2.5); x = -1.98
    # the sign: a black board, its words in tubes of light
    b = prism(rrect(x, 1.30, 2.70, 1.24, 0.26), (-0.62, -0.30), K_, 0.05); ring(rrect(x, 1.30, 2.78, 1.32, 0.32), rrect(x, 1.30, 2.62, 1.16, 0.22), (-0.70, -0.26), M, 0.04)
    for t, wd, z, hi_, c, c2 in (("DIZZY'S", 4.75, 1.30, 1.06, '#ff2ab4', '#6b0a4a'), ('DJ SHOP', 4.6, 0.32, 0.84, '#19dcff', '#06405c')):
        word(t, 'Exo-Black.otf', wd, (x, -0.68, z), mat('face' + c, c2, 0.2, 0.25, coat=0.6, emit=c, power=0.55), 0.16, 0.02, high=hi_, lean=0.16); word(t, 'Exo-Black.otf', wd, (x, -0.80, z), glow('tube' + c, c, 9.0), high=hi_, lean=0.16, line=0.030)
    area((x, -1.3, 1.7), (x, 2, 1.7), (4.5, 0.7), '#ff2ab4', 40); area((x, -1.3, 0.7), (x, 2, 0.6), (4.5, 0.7), '#19dcff', 40)
    # his decks, on the counter in front of him
    X0 = 3.05; box((X0 - 1.62, X0 + 1.62), (-2.0, -0.95), (0.0, 0.26), K_, 0.05); box((X0 - 1.64, X0 + 1.64), (-2.03, -1.95), (0.05, 0.12), P_, 0.01)
    for s in (-1, 1): 
        lathe([(0.01, 0.35), (0.10, 0.35), (0.12, 0.31), (0.38, 0.32), (0.40, 0.28), (0.40, 0.2)], mat('vin', '#0b0b10', 0.2, 0.18, coat=0.8), 64, (X0 + s * 1.05, -1.48, 0)); lathe([(0.01, 0.325), (0.15, 0.325), (0.15, 0.31)], glow('lab%d' % s, '#ff8a1e' if s < 0 else '#26ff8a', 3.0), 40, (X0 + s * 1.05, -1.48, 0.01)); t = torus(0.44, 0.022, C_); t.location = (X0 + s * 1.05, -1.48, 0.275)
    for i in range(4):
        for j in range(2): box((X0 - 0.42 + i * 0.26, X0 - 0.24 + i * 0.26), (-1.86 + j * 0.26, -1.68 + j * 0.26), (0.26, 0.31), glow('pad%d%d' % (i, j), ['#ff2ab4', '#19dcff', '#ffb01f', '#26ff8a'][(i + j) % 4], 3.5), 0.02)
    lamp((x - 2, -4.5, 4.2), (x, 0, 0.8), '#e6ecff', 260, 70); lamp((2.0, -5.5, 4.0), (2.95, 0, 1.4), '#ffffff', 620, 55)
    for z, r in ((2.5, 0.10), (2.28, 0.05)): lathe([(r, -FAR_), (r, FAR_)], M if r > 0.06 else P_, 40, (0, BACK - 0.12, z), 'X')
def brick_shop(shelves, top=None):
    Br, Mo = fleck(mat('brick', '#b4452a', 0.0, 0.75, grain=0.25), '#8e2f1d', '#d8643c', 2.6), mat('mortar', '#c9b8a6', 0.0, 0.9, grain=0.2); Wd, Wd2 = wood('plank', '#8a4f22', '#c4823f', '#e6b069'), wood('plank2', '#6f3c18', '#a9682e', '#cf934f', seed=9.0); St = mat('brk', '#3a4152', 0.9, 0.32, wear=0.7, grain=0.02); Bo = mat('bolt', '#cdd5e2', 1.0, 0.22)
    lo = min(z for z, _ in shelves) - 3; hi = top or max(z for z, _ in shelves) + PZ; box((-FAR_, FAR_), (BACK + 0.06, BACK + 0.4), (lo, hi), Mo, 0); bw, bh = W / 9, PZ / 14; q = random.Random(6)
    for j in range(-math.ceil((shelves[-1][0] - lo) / bh), math.ceil((hi - shelves[-1][0]) / bh) + 1):
        for i in range(-7, 8):
            x = (i + (j % 2) / 2) * bw; z = shelves[-1][0] + j * bh
            if z + bh > hi: continue
            d = random.Random((i * 31 + (j % 14) * 7)).uniform(-0.035, 0.035); o = box((-bw / 2 + 0.035, bw / 2 - 0.035), (-0.10, 0.16), (0.03, bh - 0.03), Br, 0.035, 2, name='brick'); o.location = (x, BACK + d, z)
    for z, lip in shelves:
        for a in range(3): box((-FAR_, FAR_), (FRONT + 0.06 + a * 1.12, FRONT + 1.14 + a * 1.12), (z - 0.2, z), (Wd, Wd2, Wd)[a], 0.04)
        n = 1 if lip < 1 else 2
        for a in range(n): box((-FAR_, FAR_), (FRONT, FRONT + 0.3), (z - lip + (lip / n) * a + 0.02, z - lip + (lip / n) * (a + 1) - 0.02), (Wd2, Wd)[a] if n > 1 else Wd2, 0.05)
        if lip > 1:
            for x in (-W / 2, -W / 6, W / 6, W / 2):
                box((x - 0.17, x + 0.17), (FRONT - 0.07, FRONT + 0.1), (z - lip + 0.02, z - 0.0), St, 0.03)
                for dz in (0.25, lip - 0.25): bolt(x, z - dz, 0.09, Bo, FRONT - 0.07)
        else: stripes_(z - lip + 0.10, z - 0.12)
    return Wd, Wd2, St, Bo, Br
def stripes_(z0, z1):
    Y, B = mat('hazY', '#ffb80f', 0.1, 0.34, coat=0.6, wear=0.4, grain=0.01), mat('hazB', '#14151d', 0.3, 0.4, coat=0.4); box((-FAR_, FAR_), (FRONT - 0.07, FRONT + 0.1), (z0, z1), B, 0.02); h = z1 - z0; x = -FAR_
    while x < FAR_: prism([(x, z0 + 0.01), (x + 0.34, z0 + 0.01), (x + 0.34 + h * 0.7, z1 - 0.01), (x + h * 0.7, z1 - 0.01)], (FRONT - 0.085, FRONT), Y, 0.008, 1); x += 0.72
def brick_lamps(z, St):                                                                # a work lamp over each thing on the shelf, on the wall behind it
    for x in CELLS:
        lamp((x, -1.5, z + 2.9), (x, 0.4, z), '#fff0d6', 150, 75); lathe([(0.05, z + 2.52), (0.16, z + 2.44), (0.46, z + 2.16), (0.44, z + 2.14), (0.14, z + 2.40), (0.05, z + 2.44)], mat('shade', '#ffb80f', 0.1, 0.3, coat=0.7), 64, (x, BACK - 0.62, 0), hollow=True); ball((x, BACK - 0.62, z + 2.24), 0.15, glow('wb', '#fff0c8', 9.0), seg=24); area((x, BACK - 0.62, z + 2.1), (x, BACK - 0.3, z), 0.5, '#ffd796', 30, 150)
def brick_light(k=1.0):
    studio('#fff6ea', '#1d1420', 1.0, '#4a3020', '#b87a4a', '#fff2dc'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.6; area((-5, -10, 8), (0, 0, 1), 5, '#fff2e0', 900 * k); area((6, -11, 4), (0, 0, 0), 5, '#ffd9b8', 420 * k); fill((0, -9, -3), (0, 0, -1), (9, 2), '#ffe3c4', 160 * k)
def brick_head():
    brick_light(); Wd, Wd2, St, Bo, Br = brick_shop([(0, HLIP), (-HLIP - PZ + RLIP, RLIP)], 2.5); x = 1.95; Y = mat('sgY', '#ffc20e', 0.15, 0.28, coat=0.8, wear=0.5, grain=0.01); K_ = mat('sgK', '#15161f', 0.4, 0.34, wear=0.3); Wh = mat('sgW', '#fff6e6', 0.0, 0.4)
    # the sign: steel letters bolted to planks, "& SONS" on a board of its own that never was put up straight
    for a in range(3): o = box((x - 2.72, x + 2.72), (-0.55, -0.25), (0.84 + a * 0.55, 1.36 + a * 0.55), (Wd, Wd2, Wd)[a], 0.05)
    for s in (-1, 1): box((x + s * 2.36 - 0.12, x + s * 2.36 + 0.12), (-0.62, -0.2), (0.0, 2.60), St, 0.03); [bolt(x + s * 2.36, z, 0.07, Bo, -0.63) for z in (1.08, 1.63, 2.18)]
    word("BRICK 'EM", 'Exo-Black.otf', 4.45, (x, -0.86, 1.23), Y, 0.20, 0.03, high=1.0); word("BRICK 'EM", 'Exo-Black.otf', 4.45, (x, -0.72, 1.115), K_, 0.05, 0.085, high=1.0)
    g = [box((-2.1, 2.1), (-0.16, 0.12), (-0.40, 0.40), Wd2, 0.06), word('& SONS', 'Exo-Black.otf', 3.4, (0, -0.24, -0.26), Wh, 0.12, 0.02, high=0.56, space=1.05)] + [bolt(sx * 1.92, 0.16, 0.06, Bo, -0.18) for sx in (-1, 1)]
    e = bpy.data.objects.new('sons', None); sc.collection.objects.link(e)
    for o in g: o.parent = e
    e.location = (x + 0.1, -1.0, 0.48); e.rotation_euler = (0, math.radians(3.2), 0)
    box((-1.42, -1.30), (-1.4, -1.28), (0, 0.0), Bo, 0); lathe([(0.12, 0.30), (0.12, 0.34), (0.03, 0.34), (0.03, 0.0)], Bo, 24, (-1.75, -1.35, 0))                         # the nail he is at
    area((0, BACK - 0.6, 3.6), (0, BACK + 0.1, 0), (10, 0.5), '#ffe0b8', 150); area((x, -9, 0.4), (x, 0, 1.2), (7, 2.5), '#fff2dc', 260)
    for z in (2.5,): box((-FAR_, FAR_), (BACK - 0.35, BACK + 0.45), (z - 0.05, z + 0.17), Wd, 0.04)
    lamp((x - 2, -4.5, 4.2), (x, 0, 0.8), '#fff0da', 480, 70); lamp((x + 2.4, -4.0, 4.0), (x + 0.6, 0, 0.9), '#ffe0c0', 260, 70); lamp((-3.05, -4.5, 4.0), (-3.05, 0, 1.0), '#fff4ea', 340, 60)
def lab():                                                                             # a plain one, of the lab's steel, for the sections with no keeper: their names stand on it (css: .ledge)
    wipe(); studio('#efe6ff', '#140b26', 1.0, '#2a1650', '#5a35a8', '#eadcff'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.5; area((-5, -10, 8), (0, 0, 1), 5, '#efe6ff', 1300); area((6, -9, 3), (0, 0, 0), 4, '#d56bff', 420)
    S_, P_, H = mat('ls', '#7d74b4', 0.7, 0.24, wear=0.7, grain=0.01), mat('lp', '#4a3f80', 0.6, 0.26, wear=0.5, grain=0.01), mat('lh', '#463a80', 0.5, 0.34, wear=0.6); V_ = glow('lv', '#c45cff', 3.2); lip = 0.52; z1 = 1.18
    box((-FAR_, FAR_), (BACK + 0.12, BACK + 0.4), (-2, z1 - 0.1), glow('lseam', '#7a2ad8', 1.2), 0); hexes((-FAR_, FAR_), (-1, z1 - 0.42), 0.33, (BACK - 0.02, BACK + 0.2), H, 0.05, jitter=0.03, gap=1.03)
    box((-FAR_, FAR_), (FRONT + 0.7, BACK), (-0.16, 0), P_, 0.03); box((-FAR_, FAR_), (FRONT + 0.7, FRONT + 1.1), (-lip, 0.02), S_, 0.07, 4); lathe([(0.05, -FAR_), (0.05, FAR_)], V_, 24, (0, FRONT + 0.69, -lip / 2), 'X'); box((-FAR_, FAR_), (BACK - 0.16, BACK + 0.1), (0, 0.10), S_, 0.03)
    lathe([(0.09, -FAR_), (0.09, FAR_)], S_, 32, (0, BACK - 0.05, z1), 'X'); area((0, BACK - 0.6, 2.2), (0, BACK, 0), (10, 0.4), '#d9a8ff', 60)
    for x in np.arange(-4.6, 4.7, 1.533): bolt(x, -lip / 2 + 0.0, 0.0001, S_, FRONT + 0.7)
    a = vv(FRONT + 0.7, -lip); cam(-W / 2, W / 2, a, a + 98 / 40, 3); shoot('lab-head', True)
SHOPS = {'beau': (beau_head, beau_shop, beau_light, lambda z, r: beau_niches(z, r[0]), beau_), 'dizzy': (dizzy_head, dizzy_shop, dizzy_light, lambda z, r: dizzy_frames(z), dizzy_), 'brick': (brick_head, brick_shop, brick_light, lambda z, r: brick_lamps(z, r[2]), brick_)}
V0 = vv(FRONT, -HLIP)                                                                   # the foot of the sign's shelf: the first row starts right under it
HEAD_V = V0 + 196 / 40                                                                  # the top of its picture
SPOT = {'beau': (-W / 2, -W / 2 + 4.5), 'dizzy': (W / 2 - 4.5, W / 2), 'brick': (-W / 2, -W / 2 + 4.5)}; SV = (-0.30, 4.90)     # what a keeper's own picture takes in
def wipe(): [bpy.data.objects.remove(o) for o in list(sc.objects)]
def do(what):
    who, part = what.rsplit('-', 1); head, shop, light, cells, keepers = SHOPS[who]; wipe()
    if part == 'row':
        light(); zs = [k * PZ for k in (1, 0, -1)]; r = shop([(z, RLIP) for z in zs]); [cells(z, r) for z in zs]; b = vv(FRONT, -RLIP); cam(-W / 2, W / 2, b, b + ROWH, 3); shoot(what); return
    head(); set_ = [o for o in sc.objects if o.type != 'LIGHT']; ks = keepers()
    mine = [k.o for k in ks] + [o for k in ks for _, o, _ in k.worn]
    if part == 'head':
        for o in mine: o.hide_render = True                                              # he is his own picture (and would keep the light off the sign): tools/shop/keepers_pack.py lays down his shade
        cam(-W / 2, W / 2, V0, HEAD_V, 3); shoot(what, True)
    else:
        for o in set_: o.is_holdout = True
        cam(*SPOT[who], *SV, 2); only = os.environ.get('FRAMES'); sc.render.use_persistent_data = False
        for f in ([int(x) for x in only.split(',')] if only else range(ks[0].J['n'])): [k.pose(f % k.J['n']) for k in ks]; shoot('%s-%02d' % (what, f), True)
for w_ in WHAT.split(','): lab() if w_ == 'lab-head' else do(w_)
