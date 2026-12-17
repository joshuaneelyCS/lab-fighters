# The Bad Pass screen's art (js/ui/badpass.js), made in Blender and never drawn by hand: its key art (the pass's three robots in front
# of an open gold vault), the glass flask each tier stands in, and the walls of its two lanes.
#   Blender -b --factory-startup -P tools/bad_pass/screen.py -- <art dir> <out dir> <what> [samples] [scale]
#   art dir: source_assets/bad_pass/screen, the robots from tools/bad_pass/robots.mjs; what: hero, lanes, bar, flask, slime, lock or skins
# Headless, on the GPU where Cycles has one. tools/bad_pass/screen_pack.py turns the renders into media/badpass/*.webp.
import bpy, bmesh, json, math, os, random, sys
import numpy as np
from mathutils import Vector, Matrix, Euler
A = sys.argv[sys.argv.index('--') + 1:]; ART, OUT, WHAT = A[0], A[1], A[2]; SPP = int(A[3]) if len(A) > 3 else 64; SCALE = float(A[4]) if len(A) > 4 else 1.0
SRC = os.path.normpath(os.path.join(ART, '../..')); random.seed(7); rnd = random.uniform
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SPP; cy.use_denoising = True; cy.max_bounces = 10; cy.sample_clamp_indirect = 6; cy.caustics_reflective = False
try:
    P = bpy.context.preferences.addons['cycles'].preferences; P.compute_device_type = 'METAL'; P.get_devices()
    for d in P.devices: d.use = True
    cy.device = 'GPU'
except Exception as e: print('on the CPU:', e); cy.device = 'CPU'
sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '16'
lin = lambda h: tuple((c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))

# ---------- what things are made of ----------
def mat(name, col, metal=0.0, rough=0.3, coat=0.0, emit=None, power=0.0, grain=0.0, wear=0.0, trans=0.0, ior=1.45, alpha=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']
    col = lin(col) if isinstance(col, str) else col
    for k, v in {'Base Color': (*col, 1), 'Metallic': metal, 'Roughness': rough, 'Coat Weight': coat, 'Coat Roughness': 0.06, 'Transmission Weight': trans, 'IOR': ior, 'Alpha': alpha}.items(): b.inputs[k].default_value = v
    if emit: b.inputs['Emission Color'].default_value = (*(lin(emit) if isinstance(emit, str) else emit), 1); b.inputs['Emission Strength'].default_value = power
    if grain or wear:
        tc = N.new('ShaderNodeTexCoord'); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 6; n.inputs['Detail'].default_value = 9; n.inputs['Roughness'].default_value = 0.65; L.new(tc.outputs['Object'], n.inputs['Vector'])
        r = N.new('ShaderNodeMapRange'); r.inputs[1].default_value = 0.3; r.inputs[2].default_value = 0.7; r.inputs[3].default_value = max(0.03, rough - 0.10 - grain); r.inputs[4].default_value = rough + 0.10 + grain; L.new(n.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Roughness'])
        if grain: bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = grain; bp.inputs['Distance'].default_value = 0.02; L.new(n.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    if wear:                                                       # its edges rubbed bright
        bv = N.new('ShaderNodeBevel'); bv.samples = 6; bv.inputs['Radius'].default_value = 0.03; g = N.new('ShaderNodeNewGeometry'); d = N.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; L.new(bv.outputs[0], d.inputs[0]); L.new(g.outputs['Normal'], d.inputs[1])
        q = N.new('ShaderNodeMapRange'); q.inputs[1].default_value = 0.995; q.inputs[2].default_value = 0.90; q.inputs[4].default_value = wear; L.new(d.outputs['Value'], q.inputs[0])
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[6].default_value = (*col, 1); x.inputs[7].default_value = (*[min(1, c * 1.5 + 0.22) for c in col], 1); L.new(q.outputs[0], x.inputs[0]); L.new(x.outputs[2], b.inputs['Base Color'])
    return m
def glow(name, col, power):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0])
    e.inputs[0].default_value = (*(lin(col) if isinstance(col, str) else col), 1); e.inputs[1].default_value = power; return m
GOLD, GOLDDK, INK = (1.0, 0.60, 0.13), (0.78, 0.36, 0.05), (0.012, 0.008, 0.02)

# ---------- shapes ----------
def obj(bm, name, m, smooth=0.6):
    me = bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=smooth); o.select_set(False); return o
def lathe(prof, m, n=160, at=(0, 0, 0), axis='Z', hollow=False, name='lathe'):     # [(radius, along)...] turned about an axis
    bm = bmesh.new(); rows = []; T = {'Z': lambda x, y, h: (x, y, h), 'Y': lambda x, y, h: (x, h, y), 'X': lambda x, y, h: (h, x, y)}[axis]
    for r, h in prof: rows.append([bm.verts.new(T(r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n), h)) for i in range(n)])
    for a, b in zip(rows, rows[1:] + rows[:1] if hollow else rows[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    if not hollow:
        for r in (rows[0], rows[-1]): bm.faces.new(r)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); o = obj(bm, name, m); o.location = at; return o
def box(x, y, z, m, bevel=0.03, seg=3, name='box'):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((x[0] if v.co.x < 0 else x[1], y[0] if v.co.y < 0 else y[1], z[0] if v.co.z < 0 else z[1]))
    if bevel: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=bevel, segments=seg, affect='EDGES', profile=0.6)
    return obj(bm, name, m)
def prism(pts, y, m, bevel=0.03, seg=3, name='prism'):                             # a flat shape [(x, z)...] from y[0] (toward you) back to y[1]
    bm = bmesh.new(); f = [bm.verts.new((x, y[0], z)) for x, z in pts]; b = [bm.verts.new((x, y[1], z)) for x, z in pts]; bm.faces.new(f); bm.faces.new(b[::-1])
    for i in range(len(pts)): j = (i + 1) % len(pts); bm.faces.new((f[i], b[i], b[j], f[j]))
    if bevel: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if all(v in f for v in e.verts)], offset=bevel, segments=seg, affect='EDGES', profile=0.6)
    return obj(bm, name, m)
hexa = lambda r, cx=0, cz=0, turn=0: [(cx + r * math.cos(math.radians(60 * i + 30 + turn)), cz + r * math.sin(math.radians(60 * i + 30 + turn))) for i in range(6)]
def ball(at, r, m, stretch=None, seg=48):                                           # a ball, or a drop flung along stretch
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r); L = 1.0
    if stretch is not None:
        L = Vector(stretch).length
        for v in bm.verts:
            if v.co.z < 0: k = -v.co.z / r; v.co.z *= 1 + L; v.co.x *= (1 - k * 0.55); v.co.y *= (1 - k * 0.55)
    o = obj(bm, 'ball', m); o.location = at
    if stretch is not None and L > 0: o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector(stretch).to_track_quat('Z', 'Y')
    return o
def area(at, to, size, col, power, spread=180):
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'DISK' if not isinstance(size, tuple) else 'RECTANGLE'; l.size = size if not isinstance(size, tuple) else size[0]
    if isinstance(size, tuple): l.size_y = size[1]
    l.color = lin(col) if isinstance(col, str) else col; l.energy = power; l.spread = math.radians(spread)
    o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = at; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y'); o.visible_camera = False; return o
def world(col, power=1.0):
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*(lin(col) if isinstance(col, str) else col), 1); b.inputs[1].default_value = power; return w
def camera(at, to, w, h, fov=None, ortho=None, focus=None, fstop=2.0):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); o.location = at; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y'); sc.camera = o
    if ortho: c.type = 'ORTHO'; c.ortho_scale = ortho
    else: c.sensor_fit = 'HORIZONTAL'; c.angle = math.radians(fov)
    c.clip_end = 500
    if focus: c.dof.use_dof = True; c.dof.focus_distance = focus; c.dof.aperture_fstop = fstop
    sc.render.resolution_x = round(w * SCALE); sc.render.resolution_y = round(h * SCALE); return o
def shoot(name, clear=False):
    sc.render.film_transparent = clear; sc.render.filepath = os.path.join(OUT, name + '.png'); bpy.ops.render.render(write_still=True); print('rendered', name)

# ---------- the robots ----------
SKIN = {}
def skin(k):
    if k not in SKIN: SKIN[k] = bpy.data.images.load([os.path.join(ART, f) for f in os.listdir(ART) if f.startswith('skin-' + k)][0]); SKIN[k].colorspace_settings.name = 'sRGB' if k == 'col' else 'Non-Color'
    return SKIN[k]
def suit(name, col, fin):                                                             # the robot's own materials (js/avatar.js: FS), for Cycles
    m = bpy.data.materials.new(name); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']
    def tex(k): t = N.new('ShaderNodeTexImage'); t.image = skin(k); return t
    def mr(v, a, z, lo=0.0, hi=1.0, t='SMOOTHSTEP'): r = N.new('ShaderNodeMapRange'); r.interpolation_type = t; r.inputs[1].default_value = a; r.inputs[2].default_value = z; r.inputs[3].default_value = lo; r.inputs[4].default_value = hi; L.new(v, r.inputs[0]); return r.outputs[0]
    def mix(f, a, c): x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; L.new(f, x.inputs[0]); [L.new(v, x.inputs[i]) if hasattr(v, 'links') else setattr(x.inputs[i], 'default_value', (*v, 1)) for i, v in ((6, a), (7, c))]; return x.outputs[2]
    def op(o, a, c): n = N.new('ShaderNodeMath'); n.operation = o; [L.new(v, n.inputs[i]) if hasattr(v, 'links') else setattr(n.inputs[i], 'default_value', v) for i, v in ((0, a), (1, c))]; return n.outputs[0]
    cT, nT, oT = tex('col'), tex('nrm'), tex('orm'); s1 = N.new('ShaderNodeSeparateColor'); L.new(nT.outputs[0], s1.inputs[0]); s2 = N.new('ShaderNodeSeparateColor'); L.new(oT.outputs[0], s2.inputs[0])
    isSuit = mr(s1.outputs[2], 0.66, 0.90); isMetal = mr(s1.outputs[2], 0.12, 0.38, 1.0, 0.0); isGlass = mr(s2.outputs[2], 0.35, 0.65)
    mul = N.new('ShaderNodeMix'); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1; L.new(cT.outputs[0], mul.inputs[6]); mul.inputs[7].default_value = (*[min(1, c * 1.25) for c in lin(col)], 1)
    c = mix(isSuit, cT.outputs[0], mul.outputs[2]); c = mix(isGlass, c, (0.002, 0.010, 0.05)); L.new(c, b.inputs['Base Color'])
    rough = s2.outputs[1]; me = isMetal
    if fin == 'metal': me = op('MAXIMUM', isMetal, op('MULTIPLY', isSuit, 1.0)); rough = op('ADD', op('MULTIPLY', rough, 0.30), 0.035)
    elif fin == 'rubber': rough = op('MULTIPLY', rough, 0.8)
    rough = op('ADD', op('MULTIPLY', rough, op('SUBTRACT', 1.0, isGlass)), op('MULTIPLY', isGlass, 0.035)); L.new(rough, b.inputs['Roughness'])
    L.new(op('MULTIPLY', me, op('SUBTRACT', 1.0, isGlass)), b.inputs['Metallic']); b.inputs['Coat Weight'].default_value = 0.0 if fin == 'metal' else 1.0; b.inputs['Coat Roughness'].default_value = 0.07
    g = N.new('ShaderNodeNewGeometry'); sx = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Normal'], sx.inputs[0])                                  # the goggles: blue, brighter low down
    em = mix(mr(sx.outputs[2], 0.55, -0.45), (0.0, 0.012, 0.07), (0.02, 0.42, 1.0)); L.new(em, b.inputs['Emission Color']); L.new(op('MULTIPLY', isGlass, 1.15), b.inputs['Emission Strength'])
    x, y = op('SUBTRACT', op('MULTIPLY', s1.outputs[0], 2), 1), op('SUBTRACT', 1, op('MULTIPLY', s1.outputs[1], 2)); z = op('SQRT', op('MAXIMUM', op('SUBTRACT', 1.0, op('ADD', op('MULTIPLY', x, x), op('MULTIPLY', y, y))), 0.05), 0)
    cb = N.new('ShaderNodeCombineColor'); [L.new(op('ADD', op('MULTIPLY', v, 0.5), 0.5), cb.inputs[i]) for i, v in enumerate((x, y, z))]; nm = N.new('ShaderNodeNormalMap'); L.new(cb.outputs[0], nm.inputs['Color']); L.new(nm.outputs[0], b.inputs['Normal'])
    return m
def robot(who, col, fin, at, turn=0, size=0.1, lean=(0, 0)):
    n, t = (lambda j: (j['verts'], j['tris']))(json.load(open(os.path.join(ART, 'robots.json')))); raw = open(os.path.join(ART, who + '.bin'), 'rb').read()
    V = np.frombuffer(raw, np.float32, n * 8).reshape(n, 8); F = np.frombuffer(raw, np.uint16, t * 3, n * 32).reshape(t, 3).astype(np.int32)
    me = bpy.data.meshes.new(who); me.from_pydata(V[:, :3].tolist(), [], F.tolist()); me.update(); uv = me.uv_layers.new(name='uv'); li = np.zeros(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', li)
    U = V[li, 6:8].copy(); U[:, 1] = 1 - U[:, 1]; uv.data.foreach_set('uv', U.ravel()); me.polygons.foreach_set('use_smooth', np.ones(t, bool)); nn = V[:, 3:6] / np.linalg.norm(V[:, 3:6], axis=1, keepdims=True); me.normals_split_custom_set_from_vertices(nn.tolist())
    me.materials.append(suit(who, col, fin)); o = bpy.data.objects.new(who, me); sc.collection.objects.link(o); o.scale = (size,) * 3; o.location = at; o.rotation_euler = (math.radians(lean[0]), math.radians(lean[1]), math.radians(turn)); return o

# ---------- money in the air ----------
def credits():                                                                        # the owner's credit, a rose gold bar one unit across, its face to you (tools/blender/credit_plate.py)
    with bpy.data.libraries.load(os.path.join(SRC, 'credit/credit_plate.blend')) as (a, b): b.objects = ['credit']
    return b.objects[0]
def LIT(): return bpy.data.collections.get('lit') or bpy.data.collections.new('lit')
def shine(at, to, size, col, power): area(at, to, size, col, power).light_linking.receiver_collection = LIT()      # a light that falls on the credits alone: polished metal in a dark room needs something bright to reflect
CR = None
def credit(at, size, turn=(0, 0, 0), m=None):                                         # one of them, size across; or placed by a matrix
    global CR
    if not CR: CR = credits()
    o = bpy.data.objects.new('credit', CR.data); sc.collection.objects.link(o); LIT().objects.link(o); o.matrix_world = (m or Matrix.Translation(at) @ Euler([math.radians(t) for t in turn]).to_matrix().to_4x4()) @ Matrix.Scale(size, 4); return o
ST = None
def star(at, w, turn=(0, 0, 0), m=None):                                              # a Star, the owner's picture swollen into a solid one (tools/star_embed.py), w across, its face to you; or placed by a matrix
    global ST
    if not ST:
        d = np.load(os.path.join(SRC, 'stars/star.npz')); mt = bpy.data.materials.new('star'); mt.use_nodes = True; N, L = mt.node_tree.nodes, mt.node_tree.links; b = N['Principled BSDF']; t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(SRC, 'stars/star-cut.png')); t.extension = 'EXTEND'
        dk = N.new('ShaderNodeMix'); dk.data_type = 'RGBA'; dk.blend_type = 'MULTIPLY'; dk.inputs[0].default_value = 1; L.new(t.outputs[0], dk.inputs[6]); dk.inputs[7].default_value = (0.20, 0.13, 0.15, 1); L.new(dk.outputs[2], b.inputs['Base Color'])      # mostly its own light, from inside: a lit red goes pink
        L.new(t.outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 0.62; b.inputs['Specular IOR Level'].default_value = 0.1; b.inputs['Roughness'].default_value = 0.3; b.inputs['Coat Weight'].default_value = 0.55; b.inputs['Coat Roughness'].default_value = 0.05
        ST = bpy.data.meshes.new('star'); ST.from_pydata(d['v'].tolist(), [], [[i for k, i in enumerate(f) if i not in f[:k]] for f in d['f'].tolist()]); li = np.zeros(len(ST.loops), np.int32); ST.loops.foreach_get('vertex_index', li); ST.uv_layers.new(name='uv').data.foreach_set('uv', d['uv'][li].ravel())
        bm = bmesh.new(); bm.from_mesh(ST); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ST); bm.free(); ST.materials.append(mt); [setattr(p, 'use_smooth', True) for p in ST.polygons]
    o = bpy.data.objects.new('star', ST); sc.collection.objects.link(o); o.matrix_world = (m or Matrix.Translation(at) @ Euler([math.radians(t) for t in turn]).to_matrix().to_4x4()) @ Matrix.Scale(w, 4); return o

# ---------- the key art ----------
def studio(top, low, power, dark='#54308f', mid='#8c46c8', line='#ffd9ee'):                                                          # what shines on chrome and gold: a bright room behind the camera, seen only in them
    w = world(low, 0.5); N, L = w.node_tree.nodes, w.node_tree.links; tc = N.new('ShaderNodeTexCoord'); sx = N.new('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'], sx.inputs[0]); r = N.new('ShaderNodeValToRGB'); L.new(sx.outputs[2], r.inputs[0])
    e = r.color_ramp.elements; e[0].position = 0.0; e[0].color = (*lin(dark), 1); e[1].position = 0.75; e[1].color = (*lin(top), 1); m = e.new(0.32); m.color = (*lin(mid), 1); h = e.new(0.36); h.color = (*lin(line), 1)
    bg = N['Background']; b2 = N.new('ShaderNodeBackground'); L.new(r.outputs[0], b2.inputs[0]); b2.inputs[1].default_value = power; lp = N.new('ShaderNodeLightPath'); mx = N.new('ShaderNodeMixShader'); L.new(lp.outputs['Is Glossy Ray'], mx.inputs[0]); L.new(bg.outputs[0], mx.inputs[1]); L.new(b2.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N['World Output'].inputs[0])
def hero():
    studio('#ffffff', '#1a0838', 0.95)
    wall, seam = mat('wall', '#3a1472', 0.55, 0.34, grain=0.03, wear=0.5), glow('seam', '#ff2a96', 4.0)
    c = (-1.1, 0, 4.75); box((-16, 16), (9.4, 9.6), (-8, 14), seam, 0); R = 0.98
    for i in range(-9, 10):
        for j in range(-6, 9):
            x, z = (i + (j % 2) / 2) * R * math.sqrt(3) * 1.045, 3 + j * R * 1.5 * 1.045
            if math.hypot(x - c[0], z - c[2]) > 4.2: prism(hexa(R, x, z), (8.2 + rnd(-0.35, 0.45), 9.3), wall, 0.07)
    # the vault: a gold ring, its bolts, and the light pouring out of it
    G, GD = mat('gold', GOLD, 1.0, 0.20, wear=0.5, grain=0.005), mat('gold2', GOLDDK, 1.0, 0.28, grain=0.01)
    lathe([(3.05, 9.3), (3.05, 7.3), (3.2, 7.0), (3.6, 6.9), (3.75, 7.05), (3.75, 7.35), (4.15, 7.35), (4.3, 7.5), (4.3, 9.3), (3.9, 9.3)], G, 200, (c[0], 0, c[2]), 'Y', hollow=True, name='ring')
    for k in range(24):
        a = 2 * math.pi * k / 24; lathe([(0.001, 7.16), (0.10, 7.16), (0.13, 7.2), (0.13, 7.5)], GD, 24, (c[0] + 3.95 * math.cos(a), 0, c[2] + 3.95 * math.sin(a)), 'Y')
        if k % 3 == 0: o = box((-0.22, 0.22), (6.7, 7.6), (-0.40, 0.40), GD, 0.06); o.location = (c[0] + 3.42 * math.cos(a), 0, c[2] + 3.42 * math.sin(a)); o.rotation_euler = (0, -a + math.pi / 2, 0)
    lm = glow('light', '#ffc23d', 1.0); nt = lm.node_tree; tc = nt.nodes.new('ShaderNodeTexCoord'); ln = nt.nodes.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; sp = nt.nodes.new('ShaderNodeVectorMath'); sp.operation = 'MULTIPLY'; sp.inputs[1].default_value = (1, 0, 1); rp = nt.nodes.new('ShaderNodeValToRGB'); e = nt.nodes['Emission']
    nt.links.new(tc.outputs['Object'], sp.inputs[0]); nt.links.new(sp.outputs[0], ln.inputs[0]); dv = nt.nodes.new('ShaderNodeMath'); dv.operation = 'DIVIDE'; dv.inputs[1].default_value = 3.2; nt.links.new(ln.outputs['Value'], dv.inputs[0]); nt.links.new(dv.outputs[0], rp.inputs[0]); nt.links.new(rp.outputs[0], e.inputs[0]); e.inputs[1].default_value = 2.6
    q = rp.color_ramp.elements; q[0].color = (1.0, 0.86, 0.45, 1); q[1].color = (0.80, 0.10, 0.06, 1); u = q.new(0.5); u.color = (1.0, 0.42, 0.06, 1)
    lathe([(0.001, 9.2), (3.15, 9.2), (3.15, 9.25)], lm, 120, (c[0], 0, c[2]), 'Y')
    # the robots: Chrome in front, Splat and Rubber behind
    robot('chrome', '#eef4fa', 'metal', (-1.18, 0.0, 0.35), 10)
    robot('splat', '#ff2a96', 'splat', (0.52, 2.1, 1.35), -22)
    robot('rubber', '#ff5f22', 'rubber', (-2.62, 2.4, 1.15), 20, lean=(0, -10))
    # what flies out of it
    for at, s, t in [((-3.15, -2.4, 1.75), 0.62, (20, 30, 25)), ((0.62, -2.4, 1.75), 0.66, (-25, -20, -35)), ((-4.3, 4.6, 7.1), 0.8, (30, 40, 10)), ((1.5, 4.6, 7.0), 0.85, (-20, 10, 40)), ((4.6, 5.0, 6.3), 0.8, (40, 20, 30)), ((2.7, 5.6, 5.6), 0.62, (10, 60, 0)), ((5.3, 3.0, 2.2), 0.8, (-30, 20, 20)), ((-0.9, 5.2, 8.0), 0.66, (70, 10, 30)), ((3.1, 4.2, 1.8), 0.7, (25, -35, 10))]: credit(Vector(at), s * 1.45, t)
    shine((-5, -10, 12), (0, 2, 5), (9, 3), '#fff4ee', 2200); shine((6, -10, 3), (0, 2, 5), (5, 5), '#ffe0d6', 900)
    for at, w, t in [((2.3, 4.0, 4.7), 1.15, (-12, -24, -30)), ((3.7, 4.4, 7.7), 1.25, (14, 30, 20)), ((-2.9, 5.0, 7.9), 1.2, (0, -12, 24)), ((5.5, 4.6, 4.4), 1.1, (10, 24, -25))]: star(at, w, t)
    pink, lime = mat('pink', '#ff1f8f', 0.0, 0.10, coat=1.0, emit='#ff1f8f', power=0.15), mat('lime', '#a6f01a', 0.0, 0.10, coat=1.0, emit='#a6f01a', power=0.2)
    for k in range(70):
        a = rnd(0, 2 * math.pi); q = rnd(2.6, 6.4); r = rnd(0.035, 0.12) * (1.3 if q < 4 else 0.9); ball((c[0] + q * math.cos(a) * 1.15, rnd(1.5, 5.5), c[2] + q * math.sin(a) * 0.85), r, pink if k % 3 else lime, (math.cos(a) * rnd(0.6, 2.4), 0, math.sin(a) * rnd(0.6, 2.4)), 28)
    area((-7, -8, 8), (-1.5, 0, 3), 5, '#fff0dc', 900); area((3, -9, 3), (-1, 0, 3), 5, '#ff9ad6', 520); area((-9, 4, 4), (-2, 1, 3), (2, 6), '#35e8ff', 900); area((5.5, 4.5, 6), (-0.6, 1, 3), (2, 6), '#ffb13a', 1300); area((-1.5, 6.2, 9.5), (-1.5, 0, 2.5), 4, '#ffd27a', 900); area((5, -6, 9), (5, 8, 3), 5, '#b04bff', 700)
    camera((0.62, -15.5, 4.35), (0.62, 0, 4.62), 1560, 1200, fov=30.5, focus=15.6, fstop=1.1); shoot('hero')

# ---------- the screen's pieces: 1 unit is 40 of the screen's px, seen straight on ----------
W, ROW = 393 / 40, 132 / 40; SPINE = (0.36 - 0.5) * W                                 # the width they are made for, a tier's height, the middle of the tube
def flat(w, h, at=(0, 0), px=4):                                                      # a picture w by h px, px pixels for each
    return camera((at[0], -30, at[1]), (at[0], 0, at[1]), round(w * px), round(h * px), ortho=max(w, h) / 40)
def sun(at, col, power, soft=20):
    l = bpy.data.lights.new('s', 'SUN'); l.color = lin(col); l.energy = power; l.angle = math.radians(soft); o = bpy.data.objects.new('s', l); sc.collection.objects.link(o); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (-Vector(at)).to_track_quat('-Z', 'Y')
def lights():
    studio('#ffffff', '#2a1050', 1.0, '#c9822e', '#d99a48', '#fff4da'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 1.2
    sun((-3, -5, 6), '#fff2e0', 2.6); sun((4, -5, 1), '#ff9ad6', 0.7); sun((0, -1, -5), '#a06bff', 0.6)
def lanes():
    lights()
    wall, back, frame = mat('wall', '#3c1a78', 0.35, 0.42, grain=0.02, wear=0.7), mat('back', '#24104c', 0.3, 0.5, grain=0.02), mat('frame', '#54289c', 0.55, 0.30, wear=0.9)
    amber, G, GD = mat('amber', '#f79a12', 0.35, 0.34, coat=0.5, wear=0.6), mat('gold', GOLD, 1.0, 0.18, wear=0.5), mat('gold2', GOLDDK, 1.0, 0.26)
    pink, pinkdk = mat('pink', '#f0148a', 0.1, 0.24, coat=0.8), mat('pinkdk', '#8e0a5c', 0.1, 0.4); black = mat('black', '#0d0718', 0.6, 0.35, wear=0.4); strip = glow('strip', '#d48bff', 9.0)
    for k in range(-2, 3):
        z0 = k * ROW; z = (z0 - ROW / 2, z0 + ROW / 2)
        # the free lane: a niche in the lab's wall for each reward, a light over it
        L0, L1 = -W / 2 - 0.4, SPINE - 0.52; m = (L0 + 0.4 + L1) / 2; hw, hh, rr = 1.22, 1.36, 0.36
        def rnd_rect(cx, cz, a, b, r, n=8): return [(cx + sx * (a - r) + r * math.cos(t), cz + sz * (b - r) + r * math.sin(t)) for sx, sz, t0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for t in (math.radians(t0 + 90 * i / n) for i in range(n + 1))]
        bm = bmesh.new(); outer = [(L0, z[0] + 0.02), (L1, z[0] + 0.02), (L1, z[1] - 0.02), (L0, z[1] - 0.02)]; inner = rnd_rect(m, z0, hw, hh, rr)                        # the wall, with the hole in it
        es = []
        for pts in (outer, inner):
            v = [bm.verts.new((x, 0, zz)) for x, zz in pts]; es += [bm.edges.new((v[i], v[(i + 1) % len(v)])) for i in range(len(v))]
        bmesh.ops.triangle_fill(bm, use_beauty=True, use_dissolve=True, edges=es); g = bmesh.ops.extrude_face_region(bm, geom=bm.faces[:]); bmesh.ops.translate(bm, verts=[e for e in g['geom'] if isinstance(e, bmesh.types.BMVert)], vec=(0, 0.5, 0)); obj(bm, 'wall', wall, 0.5)
        box((m - hw - 0.1, m + hw + 0.1), (0.55, 0.65), (z0 - hh - 0.1, z0 + hh + 0.1), back, 0)
        for i in range(-3, 4):
            for j in range(-3, 4):
                x, zz = m + (i + (j % 2) / 2) * 0.62, z0 + j * 0.537
                if abs(x - m) < hw + 0.2 and abs(zz - z0) < hh + 0.2: prism(hexa(0.315, x, zz), (0.47, 0.56), back, 0.035, 2)
        o = prism(rnd_rect(m, z0, hw + 0.10, hh + 0.10, rr + 0.1), (-0.07, 0.02), frame, 0.03, 2)                                                                             # its frame: cut open by the next
        c = prism(rnd_rect(m, z0, hw, hh, rr), (-0.3, 0.3), frame, 0); md = o.modifiers.new('b', 'BOOLEAN'); md.object = c; md.operation = 'DIFFERENCE'; md.solver = 'EXACT'; bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='b'); bpy.data.objects.remove(c)
        box((m - 0.62, m + 0.62), (0.10, 0.22), (z0 + hh - 0.15, z0 + hh - 0.07), strip, 0.03); area((m, 0.14, z0 + hh - 0.2), (m, 0.4, z0 - 0.5), (1.3, 0.1), '#b56bff', 26)
        # the Bad lane: hot pink between two gold rails, on amber
        a0, a1 = 0.10, 4.18; box((SPINE + 0.5, W / 2 + 0.4), (0.05, 0.4), (z[0] + 0.015, z[1] - 0.015), amber, 0.03)
        for i in range(-1, 8):
            for j in range(-2, 4):
                x, zz = a0 + 0.07 + (i + (j % 2) / 2) * 0.585, z[0] + (j + 0.5) * ROW / 6 * 1.0 + ROW / 12 * 4
                if a0 - 0.32 < x < a1 + 0.32 and z[0] - 0.01 < zz < z[1]:
                    o = prism(hexa(0.337), (-0.02, 0.1), pink, 0.03, 2); o.location = (x, 0, zz); q = random.Random(i * 31 + j * 7); o.rotation_euler = (math.radians(q.uniform(-3.2, 3.2)), 0, math.radians(q.uniform(-3.2, 3.2)))
        box((a0 - 0.2, a1 + 0.2), (0.035, 0.3), (z[0], z[1]), pinkdk, 0)
        for x in (a0 - 0.17, a1 + 0.17):
            lathe([(0.2, z[0]), (0.2, z[1])], G, 64, (x, -0.06, 0), 'Z'); box((x - 0.30, x + 0.30), (-0.09, 0.2), (z[0], z[1]), GD, 0.02); box((x - 0.34, x + 0.34), (-0.05, 0.2), (z[0], z[1]), black, 0)
            lathe([(0.235, z0 - 0.12), (0.26, z0 - 0.09), (0.26, z0 + 0.09), (0.235, z0 + 0.12)], G, 64, (x, -0.06, 0), 'Z'); lathe([(0.23, z[1] - 0.04), (0.23, z[1] + 0.04)], GD, 64, (x, -0.06, 0), 'Z')
        for x in (SPINE + 0.74, W / 2 - 0.16):
            for zz in (z0 - 1.35, z0 + 1.35): lathe([(0.001, -0.02), (0.05, -0.02), (0.075, 0.01), (0.075, 0.1)], GD, 24, (x, 0, zz), 'Y')
        # the channel the tube runs down
        box((SPINE - 0.56, SPINE + 0.54), (0.35, 0.5), (z[0], z[1]), black, 0)
        for x, q in ((SPINE - 0.5, frame), (SPINE + 0.48, G)): box((x - 0.06, x + 0.06), (-0.10, 0.4), (z[0], z[1]), q, 0)
    flat(393, 132, (0, 0), 3); shoot('row')
def bar():                                                                            # the plate under the key art: your tier and what's in your flask stand on it
    lights(); gun, G, GD, black = mat('gun', '#2d1a4e', 0.7, 0.32, wear=0.9, grain=0.02), mat('gold', GOLD, 1.0, 0.18, wear=0.5), mat('gold2', GOLDDK, 1.0, 0.26), mat('black', '#120a20', 0.5, 0.4)
    H = 76 / 40; box((-W, W), (0.1, 0.5), (-H / 2 - 0.1, H / 2), gun, 0.02)
    for i in range(-9, 10):
        for j in range(-2, 3): prism(hexa(0.36, (i + (j % 2) / 2) * 0.66, j * 0.572), (0.045, 0.12), gun, 0.025, 2)
    for z, rr in ((H / 2 - 0.12, 0.11), (-H / 2 + 0.11, 0.11)): lathe([(rr, -W), (rr, W)], G, 64, (0, 0, z), 'X'); box((-W, W), (0.0, 0.2), (z - 0.16, z + 0.16), GD, 0)
    flat(393, 76, (0, 0), 3); shoot('bar')
def flask():                                                                          # a tier's flask, full and empty, and the tube between them. Each is taken twice, its liquid black then white: from the two, tools/bad_pass/screen_pack.py works out the glass alone, and the game pours your chapter's colour in behind it
    lights(); area((-4, -6, 6), (0, 0, 0), 2.5, '#ffffff', 160); G, GD, S, SD = mat('gold', GOLD, 1.0, 0.16, wear=0.4), mat('gold2', GOLDDK, 1.0, 0.25), mat('steel', '#8d86a8', 1.0, 0.24, wear=0.4), mat('steel2', '#4a4266', 1.0, 0.3)
    glass = mat('glass', (1, 1, 1), 0, 0.02, trans=1.0, ior=1.18); R = 0.66; NR = 0.20
    def collar(z, up, a, b): q = lambda p: [(r, z + up * h) for r, h in p]; return [lathe(q([(NR - 0.02, 0), (NR + 0.09, 0), (NR + 0.13, 0.03), (NR + 0.13, 0.10), (NR + 0.07, 0.13), (NR - 0.02, 0.13)]), a, 96, hollow=True), lathe(q([(NR - 0.02, 0.13), (NR + 0.05, 0.13), (NR + 0.05, 0.24), (NR - 0.02, 0.24)]), b, 96, hollow=True), lathe(q([(NR - 0.02, 0.24), (NR + 0.10, 0.24), (NR + 0.12, 0.27), (NR + 0.12, 0.31), (NR + 0.10, 0.34), (NR - 0.02, 0.34)]), a, 96, hollow=True)]
    def prof(R, NR, top): a = math.asin(NR / R); return [(R * math.sin(t), R * math.cos(t)) for t in [a + (math.pi - 2 * a) * i / 60 for i in range(61)]], R * math.cos(a)
    for name, m1, m2, full in (('flask', G, GD, True), ('empty', S, SD, False)):
        made = []; p, e = prof(R, NR, 0); inn, e2 = prof(R - 0.05, NR - 0.05, 0); made.append(lathe([(NR, 1.4)] + p + [(NR, -1.4), (NR - 0.05, -1.4)] + inn[::-1] + [(NR - 0.05, 1.4)], glass, 160, hollow=True))
        liq = glow('liq', '#000000', 1.0); l2, _ = prof(R - 0.07, NR - 0.07, 0); made.append(lathe([(0.001, 1.4), (NR - 0.07, 1.4)] + l2 + [(NR - 0.07, -1.4), (0.001, -1.4)], liq, 160)); made += collar(e - 0.02, 1, m1, m2) + collar(-e + 0.02, -1, m1, m2)
        em = liq.node_tree.nodes['Emission']
        for tag, v in (('0', 0.0), ('1', 1.0)): em.inputs[0].default_value = (v, v, v, 1); flat(68, 84, (0, 0), 4); shoot(f'{name}-{tag}', True)
        if full:
            for tag, v in (('0', 0.0), ('1', 1.0)): em.inputs[0].default_value = (v, v, v, 1); flat(24, 8, (0, 1.2), 6); shoot(f'tube-{tag}', True)
        for o in made: bpy.data.objects.remove(o)
def slime():                                                                          # the buttons: green slime, running down off its edge
    lights(); area((-2, -8, 7), (0, 0, 0.3), (9, 1.0), '#ffffff', 420); area((0, -5, -6), (0, 0, 0), 4, '#e6ff7a', 120)
    def goo(name, top, low, h, power): m = mat(name, low, 0.0, 0.13, coat=1.0); N, L = m.node_tree.nodes, m.node_tree.links; g = N.new('ShaderNodeNewGeometry'); x = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], x.inputs[0]); q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; q.inputs[1].default_value = -h; q.inputs[2].default_value = h; L.new(x.outputs[2], q.inputs[0]); c = N.new('ShaderNodeMix'); c.data_type = 'RGBA'; c.inputs[6].default_value = (*lin(low), 1); c.inputs[7].default_value = (*lin(top), 1); L.new(q.outputs[0], c.inputs[0]); b = N['Principled BSDF']; L.new(c.outputs[2], b.inputs['Base Color']); L.new(c.outputs[2], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = power; return m
    ink = mat('ink', '#0a1406', 0, 0.6)
    def plate(w, h, r, y, m, bevel, seg): q = [(sx * (w / 2 - r) + r * math.cos(t), sz * (h / 2 - r) + r * math.sin(t)) for sx, sz, t0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for t in (math.radians(t0 + 90 * i / 12) for i in range(13))]; return prism(q, y, m, bevel, seg)
    def melt(os_, m, grow=0.0):                                                           # run together, as slime does; grow: that much bigger all round
        bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in os_]; bpy.context.view_layer.objects.active = os_[0]; bpy.ops.object.join(); o = bpy.context.object
        a = o.modifiers.new('r', 'REMESH'); a.mode = 'VOXEL'; a.voxel_size = 0.022; a.use_smooth_shade = True; b = o.modifiers.new('s', 'SMOOTH'); b.iterations = 14; b.factor = 0.5
        if grow: d = o.modifiers.new('d', 'DISPLACE'); d.strength = grow; d.mid_level = 0
        o.data.materials.clear(); o.data.materials.append(m); return o
    for name, w, h, r, dr, H in (('upgrade', 4.30, 1.36, 0.40, [(-1.66, 0.34, 0.115), (-1.28, 0.10, 0.09), (0.92, 0.12, 0.09), (1.32, 0.42, 0.13), (1.70, 0.08, 0.08)], (190, 88, -0.20)), ('claim', 2.16, 0.84, 0.28, [(-0.66, 0.14, 0.08), (0.58, 0.20, 0.09)], (100, 50, -0.10))):
        body = lambda: [plate(w, h, r, (0.0, 0.5), ink, 0.12, 4)] + [o for x, d, q in dr for o in (lathe([(0.001, 0.2), (q * 1.25, 0.15), (q, -d * 0.4), (q, -d)] + [(q * 1.12 * math.cos(t), -d - q * 1.12 * math.sin(t) - 0.02) for t in (math.pi / 2 * i / 8 for i in range(1, 8))] + [(0.001, -d - q * 1.12 - 0.02)], ink, 32, (x, 0.14, -h / 2 + 0.05), 'Z'),)]
        made = [melt(body(), goo('lip', '#2bb314', '#0d8a10', h * 0.8, 0.10)), melt(body(), ink, 0.075)]; made[1].location.y = 0.45
        top = plate(w - 0.10, h - 0.22, r - 0.03, (-0.30, 0.2), ink, 0.22, 12); top.location.z = 0.09; top.data.materials.clear(); top.data.materials.append(goo('face', '#a8ff3c', '#21c40c', (h - 0.2) / 2, 0.42)); made.append(top)
        flat(H[0], H[1], (0, H[2]), 3); shoot(name, True)
        for o in made: bpy.data.objects.remove(o)
def lock():                                                                           # a gold padlock
    lights(); area((-3, -7, 6), (0, 0, 0), 3, '#ffffff', 160); G, GD, K, S = mat('gold', GOLD, 1.0, 0.17, wear=0.5), mat('gold2', GOLDDK, 1.0, 0.25), mat('hole', '#1a0a02', 0, 0.6), mat('steel', '#cfd6e6', 1.0, 0.14)
    b = [(-0.42, 0.10), (0.42, 0.10), (0.42, -0.50), (0.26, -0.62), (-0.26, -0.62), (-0.42, -0.50)]; prism(b, (-0.22, 0.22), G, 0.09, 5); prism([(x * 0.80, (z + 0.26) * 0.80 - 0.26) for x, z in b], (-0.26, 0.1), GD, 0.03)
    pts = [(-0.26, 0.0)] + [(-0.26 * math.cos(math.pi * i / 24), 0.26 + 0.27 * math.sin(math.pi * i / 24)) for i in range(25)] + [(0.26, 0.0)]; cu = bpy.data.curves.new('s', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = 0.085; cu.bevel_resolution = 8; sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1)
    for p, (x, z) in zip(sp.points, pts): p.co = (x, 0, z, 1)
    o = bpy.data.objects.new('shackle', cu); sc.collection.objects.link(o); cu.materials.append(S)
    lathe([(0.001, -0.285), (0.10, -0.285), (0.10, 0.1)], K, 48, (0, 0, -0.20), 'Y'); prism([(-0.045, -0.2), (0.045, -0.2), (0.07, -0.43), (-0.07, -0.43)], (-0.285, 0.1), K, 0.0)
    flat(48, 56, (0, -0.02), 4); shoot('lock', True)
def skins():                                                                          # each of the pass's colours, for its tier
    studio('#ffffff', '#3a1766', 1.05, '#20263c', '#59648c', '#ffffff'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 1.6
    area((-6, -9, 8), (0, 0, 3), 5, '#fff3e4', 900); area((6, -8, 3), (0, 0, 2.5), 5, '#ffc0e4', 420); area((-6, 5, 5), (0, 0, 3), (2, 6), '#5fe8ff', 800); area((6, 5, 6), (0, 0, 3), (2, 6), '#ffc04a', 1100)
    for name, who, col, fin in (('rubber', 'rubberUp', '#ff5f22', 'rubber'), ('splat', 'splat', '#ff2a96', 'splat'), ('chrome', 'chromeFlex', '#eef4fa', 'metal')):
        o = robot(who, col, fin, (0, 0, 0), 16); camera((0, -20, 3.0), (0, 0, 2.62), 720, 720, fov=17.2); shoot('bot-' + name, True); bpy.data.objects.remove(o)
{'hero': hero, 'lanes': lanes, 'bar': bar, 'flask': flask, 'slime': slime, 'lock': lock, 'skins': skins}[WHAT]()
