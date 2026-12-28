# The three Catalysts (LF_CONFIG.catalysts: XP you pour into a card), as glassware full of light: a vial, the owner's own flask (its outline is js/flask-model.js) and a round
# flask in a metal cradle. Each is rendered over nothing; tools/shop/catalysts.mjs then stands it on the Shop's floor with its light and its reflection (media/shop/x-<size>.webp).
#   CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1 Blender -b --factory-startup -P tools/shop/catalysts.py -- <out dir> [small,large,advanced] [samples]
# Headless.
import bpy, bmesh, math, json, os, sys, random
A = sys.argv[sys.argv.index('--') + 1:]; OUT = A[0]; WHAT = (A[1] if len(A) > 1 else 'small,large,advanced').split(','); SPP = int(A[2]) if len(A) > 2 else 160
HERE = os.path.dirname(os.path.abspath(__file__)); sc = bpy.context.scene
s_ = open(os.path.join(HERE, '../../js/flask-model.js')).read(); FLASK = json.loads(s_[s_.index('"prof":') + 7:s_.index(',"at"')])
lin = lambda h: [((c / 255 + .055) / 1.055) ** 2.4 if c > 10 else c / 255 / 12.92 for c in (int(h[i:i + 2], 16) for i in (1, 3, 5))]

def setup():
    bpy.ops.wm.read_factory_settings(use_empty=True); global sc; sc = bpy.context.scene; r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y = 1080, 1260; r.film_transparent = True; r.image_settings.color_mode = 'RGBA'
    c = sc.cycles; c.samples = SPP; c.use_denoising = True; c.max_bounces = 16; c.transmission_bounces = 14; c.transparent_max_bounces = 16; c.film_transparent_glass = True; c.film_transparent_roughness = 0.2; c.sample_clamp_indirect = 6; sc.view_settings.view_transform = 'Standard'
    try:
        p = bpy.context.preferences.addons['cycles'].preferences if 'cycles' in bpy.context.preferences.addons else bpy.context.preferences.addons.new(); p.compute_device_type = 'METAL'; p.get_devices(); [setattr(d, 'use', True) for d in p.devices]; c.device = 'GPU'
    except Exception as e: print('on the CPU:', e)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; N, L = w.node_tree.nodes, w.node_tree.links; b = N['Background']; b.inputs[0].default_value = (*lin('#2a1a52'), 1); b.inputs[1].default_value = .5
    cam = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', cam); sc.collection.objects.link(o); cam.sensor_fit = 'VERTICAL'; cam.angle_y = math.radians(20); t = math.radians(9); d = 13.2; o.location = (0, -d * math.cos(t), 1.72 + d * math.sin(t)); o.rotation_euler = (math.pi / 2 - t, 0, 0); sc.camera = o
def mat(name, col, metal=0, rough=.3, trans=0, ior=1.45, emit=None, power=0, coat=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    for k, v in {'Base Color': (*lin(col), 1), 'Metallic': metal, 'Roughness': rough, 'Transmission Weight': trans, 'IOR': ior, 'Coat Weight': coat}.items(): b.inputs[k].default_value = v
    if emit: b.inputs['Emission Color'].default_value = (*lin(emit), 1); b.inputs['Emission Strength'].default_value = power
    return m
def liquid(deep, mid, hot, z0, z1, power=1.0):       # lit from within: deep at the bottom, brighter toward the top, and curls of it still mixing
    m = mat('liq', mid, 0, .12, 0, 1.33, mid, power, 1.0); N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; tc = N.new('ShaderNodeTexCoord'); sx = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Object'], sx.inputs[0])
    mr = N.new('ShaderNodeMapRange'); mr.inputs[1].default_value = z0; mr.inputs[2].default_value = z1; L.new(sx.outputs[2], mr.inputs[0]); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 2.1; n.inputs['Detail'].default_value = 5; n.inputs['Distortion'].default_value = 2.6; L.new(tc.outputs['Object'], n.inputs['Vector'])
    a = N.new('ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; a.inputs[1].default_value = .9; a.inputs[2].default_value = -.45; L.new(n.outputs[0], a.inputs[0]); s = N.new('ShaderNodeMath'); s.operation = 'ADD'; L.new(mr.outputs[0], s.inputs[0]); L.new(a.outputs[0], s.inputs[1])
    r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements; e[0].position = .05; e[0].color = (*lin(deep), 1); e[1].position = .98; e[1].color = (*lin(hot), 1); q = e.new(.5); q.color = (*lin(mid), 1); L.new(s.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Base Color']); L.new(r.outputs[0], b.inputs['Emission Color']); return m
def lathe(prof, m, hollow=False, at=(0, 0, 0), n=160, smooth=40):
    bm = bmesh.new(); rows = [[bm.verts.new((r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), h)) for i in range(n)] for r, h in prof]
    for a, b in zip(rows, rows[1:] + rows[:1] if hollow else rows[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    if not hollow: [bm.faces.new(r) for r in (rows[0], rows[-1])]
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('l'); bm.to_mesh(me); bm.free(); me.materials.append(m); me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(smooth)); o = bpy.data.objects.new('l', me); sc.collection.objects.link(o); o.location = at; return o
def ball(at, r, m):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=16, radius=r); me = bpy.data.meshes.new('b'); bm.to_mesh(me); bm.free(); me.materials.append(m); me.shade_smooth(); o = bpy.data.objects.new('b', me); sc.collection.objects.link(o); o.location = at; return o
def torus(R, r, m, at, rot=(0, 0, 0)):
    n, k = 128, 20; bm = bmesh.new(); rows = [[bm.verts.new(((R + r * math.cos(2 * math.pi * j / k)) * math.cos(2 * math.pi * i / n), (R + r * math.cos(2 * math.pi * j / k)) * math.sin(2 * math.pi * i / n), r * math.sin(2 * math.pi * j / k))) for j in range(k)] for i in range(n)]
    for i in range(n):
        for j in range(k): bm.faces.new((rows[i][j], rows[(i + 1) % n][j], rows[(i + 1) % n][(j + 1) % k], rows[i][(j + 1) % k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('t'); bm.to_mesh(me); bm.free(); me.materials.append(m); me.shade_smooth(); o = bpy.data.objects.new('t', me); sc.collection.objects.link(o); o.location = at; o.rotation_euler = rot; return o
def area(at, to, size, col, power):
    from mathutils import Vector
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.color = lin(col); l.energy = power; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = at; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y')
def room(rim):
    area((-4.2, -5.5, 4.2), (0, 0, 1.4), (1.1, 4.6), '#ffffff', 420); area((4.4, -4.2, 2.6), (0, 0, 1.4), (.6, 4.2), '#e9dcff', 200); area((3.2, 3.6, 3.2), (0, 0, 1.4), (1.0, 4), rim, 520); area((-3.4, 3.4, 2.8), (0, 0, 1.4), (.9, 4), '#b07bff', 320); area((0, 0, 7), (0, 0, 1), (3, 3), '#ffffff', 160)
GLASS = lambda: mat('glass', '#ffffff', 0, .015, 1.0, 1.42)
def shell(outer, t):                                 # glass: the outside, and the inside a wall's thickness in
    return outer + [(max(.004, r - t), h + (t if i == 0 else 0)) for i, (r, h) in reversed(list(enumerate(outer)))]
def bubbles(n, R, z0, z1, m, seed, k=1.0):                 # rising up the inside of the glass, toward you
    q = random.Random(seed)
    for _ in range(n): a = q.uniform(math.pi * 1.08, math.pi * 1.92); z = q.uniform(z0, z1); r = R(z) - .015; s = q.uniform(.016, .046) * k; ball((r * math.cos(a), r * math.sin(a), z), s, m)
def at_(prof, z):                                    # how wide an outline is at z
    for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
        if min(z0, z1) <= z <= max(z0, z1) and z1 != z0: return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
    return prof[-1][0]
STEEL, DARK = lambda: mat('steel', '#c9d2ea', 1, .2), lambda: mat('dark', '#2a2440', .8, .32)

def small():                                         # a vial with a crimped cap
    room('#4fdcff'); R, H = .60, 2.1; rd = [(.004, .02)] + [(R - .2 + .2 * math.sin(a), .22 - .2 * math.cos(a)) for a in [math.pi / 2 * i / 10 for i in range(1, 11)]]; out = rd + [(R, H - .34)] + [(.36 + (R - .36) * (1 + math.cos(math.pi * i / 12)) / 2, H - .34 + .3 * i / 12) for i in range(1, 13)] + [(.36, H + .12)]
    lathe(shell(out, .055), GLASS(), True); top = 1.38; inn = [(max(.004, r - .062), h + (.06 if i < 11 else 0)) for i, (r, h) in enumerate(out) if h < top]; inn += [(inn[-1][0], top)]; lathe(inn, liquid('#0a4bd8', '#13b7ff', '#b8fbff', .1, top + .25, 1.15)); bubbles(16, lambda z: R - .06, .3, top - .08, mat('bub', '#eaffff', 0, .1, 0, 1.45, '#7fe9ff', .75), 4)
    lathe([(.004, H + .02), (.42, H + .02), (.44, H + .05), (.44, H + .40), (.41, H + .44), (.004, H + .44)], STEEL()); lathe([(.004, H + .445), (.25, H + .445), (.24, H + .47), (.004, H + .47)], mat('cap', '#12a8ff', 0, .3, coat=1)); torus(.44, .028, DARK(), (0, 0, H + .12)); return
def large():                                         # the owner's flask, stoppered
    room('#ffb04a'); k = 1.22; out = [(r * k * .98, (h + .995) * k + .01) for r, h in FLASK]; out = [(.004, .01)] + out
    lathe(shell(out, .05), GLASS(), True); top = 1.22; inn = [(max(.004, r - .058), max(h, .062)) for r, h in out if h < top]; inn += [(at_(out, top) - .058, top)]; lathe(inn, liquid('#d63a00', '#ff9a12', '#fff3a6', .05, top + .2, 1.15)); bubbles(20, lambda z: at_(out, z) - .06, .25, top - .08, mat('bub', '#fffbe0', 0, .1, 0, 1.45, '#ffd84a', .75), 9)
    z = 1.99 * k; lathe([(.004, z - .22), (.25, z - .22), (.30, z + .02), (.37, z + .03), (.39, z + .06), (.39, z + .24), (.36, z + .28), (.004, z + .28)], mat('stop', '#3a2350', 0, .38, coat=.8)); torus(.285 * k, .035, STEEL(), (0, 0, z - .42))
def advanced():                                      # a round flask, held in a cradle of steel, with a ring of its own light about it
    room('#ff5ae0'); R, cz = 1.0, 1.36; a0 = math.asin(.30 / R); out = [(max(.004, R * math.sin(a)), cz - R * math.cos(a)) for a in [(math.pi - a0) * i / 60 for i in range(61)]]; nz = out[-1][1]; out += [(.30, nz + .1), (.30, nz + .52), (.36, nz + .58), (.36, nz + .64)]
    lathe(shell(out, .055), GLASS(), True); top = cz + .34; inn = [(max(.004, (R - .062) * math.sin(a)), cz - (R - .062) * math.cos(a)) for a in [math.pi * i / 80 for i in range(81)]]; inn = [p for p in inn if p[1] < top]; inn += [(math.sqrt((R - .062) ** 2 - (top - cz) ** 2), top)]
    lathe(inn, liquid('#5a10c8', '#b63cff', '#ffc4ff', cz - R, top + .25, 1.2)); bubbles(24, lambda z: math.sqrt(max(.01, R * R - (z - cz) ** 2)) - .06, cz - .6, top - .1, mat('bub', '#fff0ff', 0, .1, 0, 1.45, '#ff9dff', .75), 12)
    st, dk = STEEL(), DARK(); lathe([(.70, .0), (.98, .0), (1.02, .04), (1.02, .16), (.94, .22), (.74, .22), (.70, .18)], dk, True); lathe([(.60, .36), (.70, .33), (.80, .50), (.72, .54)], st, True)
    for i in range(3):
        a = math.radians(-90 + 120 * i + 30); p = [(.93, .18), (.98, .55), (1.03, .95), (.98, 1.18)]
        cu = bpy.data.curves.new('c', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = .06; cu.bevel_resolution = 8; cu.use_fill_caps = True; s = cu.splines.new('BEZIER'); s.bezier_points.add(3)
        for b, (r, z) in zip(s.bezier_points, p): b.co = ((r + .07) * math.cos(a), (r + .07) * math.sin(a), z); b.handle_left_type = b.handle_right_type = 'AUTO'
        cu.materials.append(st); sc.collection.objects.link(bpy.data.objects.new('c', cu)); ball(((1.05) * math.cos(a), (1.05) * math.sin(a), 1.2), .1, dk)
    z = nz + .56; lathe([(.004, z - .1), (.24, z - .1), (.28, z + .1), (.42, z + .1), (.45, z + .14), (.45, z + .32), (.41, z + .37), (.004, z + .37)], st); lathe([(.004, z + .375), (.27, z + .375), (.25, z + .43), (.004, z + .43)], mat('gem', '#d25bff', 0, .2, emit='#c65aff', power=1.4, coat=1)); torus(.31, .035, dk, (0, 0, nz + .2))
    torus(1.02, .012, mat('ring', '#ffffff', emit='#ffb8ff', power=6), (0, 0, .19))
for w in WHAT:
    setup(); {'small': small, 'large': large, 'advanced': advanced}[w](); sc.render.filepath = os.path.join(OUT, 'x-' + w + '.png'); bpy.ops.render.render(write_still=True); print('rendered', w)
