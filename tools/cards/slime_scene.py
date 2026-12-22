# The Sentient Slime's card picture, rendered headless in Blender (Cycles, the graphics chip), 2026-12-21:
#   /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/cards/slime_scene.py -- <out.png> [size 1600] [samples 256]
# A slime with the game's own face bursts through a wall of the game's own (source_assets/arena/ridge.glb) toward you, with bits of what it has eaten inside it (the game's star, mirror, battery...),
# in an underground lab with spray paint on its walls: shapes and drips, no lettering. The whole creature stays inside the middle of the picture, where the card's hexagon is cut (make.py).
import bpy, bmesh, math, os, sys, random
import numpy as np
from mathutils import Vector, Matrix, noise, Euler
A = sys.argv[sys.argv.index('--') + 1:]; OUT = A[0]; SIZE = int(A[1]) if len(A) > 1 else 1600; SPP = int(A[2]) if len(A) > 2 else 256
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); SA = os.path.join(ROOT, 'source_assets'); R = random.Random(7)
bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; C = S.collection
S.render.engine = 'CYCLES'; P = bpy.context.preferences.addons['cycles'].preferences; P.compute_device_type = 'METAL'; P.get_devices()
for d in P.devices: d.use = d.type == 'METAL'
S.cycles.device = 'GPU'; S.cycles.samples = SPP; S.cycles.use_denoising = True; S.cycles.max_bounces = 16; S.cycles.transmission_bounces = 14; S.cycles.transparent_max_bounces = 16; S.cycles.volume_bounces = 1; S.cycles.sample_clamp_indirect = 6; S.cycles.caustics_refractive = False; S.cycles.caustics_reflective = False
S.render.resolution_x = S.render.resolution_y = SIZE; S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Punchy'; S.view_settings.exposure = 0.25

def lin(h): h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]; return tuple(((x + 0.055) / 1.055) ** 2.4 if x > 0.04045 else x / 12.92 for x in c) + (1,)
def mat(name, col='#888888', rough=0.5, metal=0.0, emit=None, es=0.0, **k):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = lin(col); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    if emit: b.inputs['Emission Color'].default_value = lin(emit); b.inputs['Emission Strength'].default_value = es
    for q, v in k.items(): b.inputs[q].default_value = v
    return m
def ob(name, me, m=None, loc=(0, 0, 0), smooth=False):
    o = bpy.data.objects.new(name, me); C.objects.link(o); o.location = loc
    if m: me.materials.append(m)
    if smooth: me.shade_smooth()
    return o
def bm_me(fn): b = bmesh.new(); fn(b); me = bpy.data.meshes.new('m'); b.to_mesh(me); b.free(); return me
def img_mat(name, im, rough=0.6, scale=1, bump=0.0, dark=1.0, wet=False):
    m = mat(name, rough=rough); t = m.node_tree; b = t.nodes['Principled BSDF']; tx = t.nodes.new('ShaderNodeTexImage'); tx.image = im; uv = t.nodes.new('ShaderNodeTexCoord'); mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale,) * 3
    t.links.new(uv.outputs['UV'], mp.inputs[0]); t.links.new(mp.outputs[0], tx.inputs[0]); hs = t.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Value'].default_value = dark; t.links.new(tx.outputs[0], hs.inputs['Color']); t.links.new(hs.outputs[0], b.inputs['Base Color'])
    if bump: bp = t.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = 0.05; t.links.new(tx.outputs[0], bp.inputs['Height']); t.links.new(bp.outputs[0], b.inputs['Normal'])
    if wet: ns = t.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 1.3; rp = t.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position = 0.42; rp.color_ramp.elements[0].color = (0.22,) * 3 + (1,); rp.color_ramp.elements[1].position = 0.6; rp.color_ramp.elements[1].color = (0.62,) * 3 + (1,); ob_ = t.nodes.new('ShaderNodeNewGeometry'); t.links.new(ob_.outputs['Position'], ns.inputs['Vector']); t.links.new(ns.outputs[0], rp.inputs[0]); t.links.new(rp.outputs[0], b.inputs['Roughness'])
    return m
def glb(path, h):                      # a model of the game's, its biggest side h long, standing at the origin
    was = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT if path.startswith('arena-assets') else SA, path)); new = [o for o in bpy.data.objects if o not in was]
    for o in new:
        if o.type == 'ARMATURE': o.data.pose_position = 'REST'
    ms = [o for o in new if o.type == 'MESH' and not o.name.startswith('Icosphere')]; dg = bpy.context.evaluated_depsgraph_get(); b = bmesh.new(); mats = []
    for o in ms:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), depsgraph=dg); me.transform(o.matrix_world); k0 = len(mats); mats += list(me.materials) or [None]
        for p in me.polygons: p.material_index += k0
        b.from_mesh(me)
    for o in new: bpy.data.objects.remove(o)
    me = bpy.data.meshes.new(os.path.basename(path)); b.to_mesh(me); b.free(); [me.materials.append(m) for m in mats]
    v = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', v); v = v.reshape(-1, 3); lo, hi = v.min(0), v.max(0); k = h / (hi - lo).max(); v = (v - [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2]) * k; me.vertices.foreach_set('co', v.ravel()); me['size'] = list((hi - lo) * k); me.update(); return me
def put(me, loc, rot=(0, 0, 0), s=1.0): o = bpy.data.objects.new(me.name, me); C.objects.link(o); o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]; o.scale = (s,) * 3; return o

# ---------- the room ----------
def spray(W=2048, H=1024):             # the back wall: concrete, and spray paint on it. Arcs, rings, drips, splatter: nothing that reads as a letter
    con = bpy.data.images.load(os.path.join(SA, 'results/concrete.webp')); w, h = con.size; a = np.array(con.pixels[:], dtype=np.float32).reshape(h, w, 4)[..., :3]; yy, xx = np.mgrid[0:H, 0:W]; g = a[(yy * 2) % h, (xx * 2) % w].mean(2, keepdims=True); g = 0.16 + 0.42 * (g - g.min()) / (np.ptp(g) + 1e-6); out = np.repeat(g, 3, 2) * [0.86, 0.88, 1.08]; rs = np.random.RandomState(5)
    def lay(d, col, k): nonlocal out; d = np.clip(d, 0, 1)[..., None] * k; out = out * (1 - d) + np.array(col) * (0.55 + g) * d
    fuzz = rs.rand(H, W)
    def ring(cx, cy, r, w_, a0, a1, col, k=0.85):
        dx, dy = xx - cx, yy - cy; ang = (np.degrees(np.arctan2(dy, dx)) - a0) % 360; e = np.abs(np.hypot(dx, dy * 1.05) - r); m = np.clip(1.25 - e / w_, 0, 1) * (ang < (a1 - a0)); m = np.where(m > fuzz * 0.5, m, 0); lay(m, col, k)
    def drip(x, y, l, w_, col): t = np.clip((y - yy) / l, 0, 1); m = (np.abs(xx - x) < w_ * (1 - 0.4 * t)) & (yy < y) & (yy > y - l); lay(m.astype(np.float32), col, 0.8)
    V, M, T, O = (0.42, 0.10, 0.95), (0.95, 0.08, 0.45), (0.05, 0.75, 0.80), (1.0, 0.42, 0.05)
    ring(420, 600, 250, 40, 20, 250, V); ring(470, 560, 160, 26, 160, 380, M); ring(1660, 620, 270, 44, -80, 170, T); ring(1590, 560, 150, 28, 60, 300, V); ring(1180, 860, 330, 26, 200, 330, O, 0.7); ring(840, 780, 90, 20, 0, 300, T, 0.7)
    for x, y, l, c in [(300, 420, 230, V), (350, 390, 150, V), (560, 420, 190, M), (1500, 400, 240, T), (1720, 360, 260, T), (1790, 400, 170, T), (1640, 420, 120, V)]: drip(x, y, l, 5, c)
    for _ in range(420): cx, cy, r, c = rs.randint(0, W), rs.randint(150, H), rs.uniform(1, 7), [V, M, T, O][rs.randint(4)]; x0, x1, y0, y1 = max(0, int(cx - 9)), cx + 9, max(0, int(cy - 9)), cy + 9; q = np.hypot(xx[y0:y1, x0:x1] - cx, yy[y0:y1, x0:x1] - cy) < r; out[y0:y1, x0:x1][q] = np.array(c) * 0.8
    im = bpy.data.images.new('wall', W, H); im.colorspace_settings.name = 'sRGB'; im.pixels[:] = np.concatenate([np.clip(out, 0, 1), np.ones((H, W, 1))], 2).astype(np.float32).ravel(); im.pack(); return im
def plane(w, h, m, loc, rot): 
    me = bpy.data.meshes.new('pl'); me.from_pydata([(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [], [(0, 1, 2, 3)]); uv = me.uv_layers.new(); [setattr(uv.data[i], 'uv', q) for i, q in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]; o = ob('pl', me, m, loc); o.rotation_euler = [math.radians(a) for a in rot]; return o
floor = bpy.data.images.load(os.path.join(SA, 'shop/floor/floor-violet.webp')); plane(26, 26, img_mat('floor', floor, 0.35, 5, 0.6, 1.5, wet=True), (0, 0, 0), (0, 0, 0))
plane(18, 9, img_mat('wallg', spray(), 0.7, 1, 0.25, 0.95), (0, 6.2, 4.3), (90, 0, 0))
steel = mat('steel', '#4a5262', 0.34, 0.9); dark = mat('dark', '#171a24', 0.5, 0.6)
def box(x, y, z, sx, sy, sz, m, rot=(0, 0, 0), bev=0.03):
    o = ob('box', bm_me(lambda b: bmesh.ops.create_cube(b, size=1)), m, (x, y, z)); o.scale = (sx, sy, sz); o.rotation_euler = [math.radians(a) for a in rot]; q = o.modifiers.new('b', 'BEVEL'); q.width = bev; q.segments = 2; return o
def pipe(p, q, r, m):
    p, q = Vector(p), Vector(q); o = ob('pipe', bm_me(lambda b: bmesh.ops.create_cone(b, segments=24, radius1=r, radius2=r, depth=1, cap_ends=True)), m, (p + q) / 2, True); o.scale = (1, 1, (q - p).length); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (q - p).to_track_quat('Z', 'Y'); return o
for x in (-5.4, -3.0, 3.2, 5.6): box(x, 5.9, 3.6, 0.32, 0.5, 7.4, steel)
for z, r in ((5.0, 0.15), (5.45, 0.10), (6.1, 0.2)): pipe((-9, 5.5, z), (9, 5.5, z), r, steel if r > 0.12 else dark)
cy, mg, am = [mat(n, '#000000', emit=c, es=e) for n, c, e in (('cy', '#18d8ff', 16), ('mg', '#c02bff', 15), ('am', '#ff8a1c', 14))]
for x, m in ((-4.2, cy), (4.4, mg)): pipe((x, 5.6, 1.1), (x, 5.6, 4.6), 0.055, m)
pipe((-2.2, 5.7, 5.75), (2.2, 5.7, 5.75), 0.05, cy)
drum, rack, cons, gas = [glb(f'arena-assets/props/{n}.glb', h) for n, h in (('chem-drum', 1.5), ('bottle-rack', 2.2), ('lab-console', 2.4), ('gas-cylinders', 2.4))]
def stand(me, x, y, rz, s=1): return put(me, (x, y, me['size'][2] * s / 2), (0, 0, rz), s)
stand(drum, -3.7, 3.3, 20); stand(drum, -4.6, 4.2, 80, 1.1); stand(cons, 4.0, 4.0, -28, 1.1); stand(rack, -2.4, 4.9, 6, 1.1); stand(gas, 2.7, 5.0, 10, 1.1); o = put(drum, (3.35, 1.9, 0.52), (90, 0, 55), 0.95)

# ---------- the slime ----------
CZ = 1.24; mid = Vector((0, 0, CZ)); fwd = Vector((-0.06, -1, 0.10)).normalized()   # it comes at you, a little to your left
side = fwd.cross(Vector((0, 0, 1))).normalized(); up = side.cross(fwd)
def surf(d):                           # how far its skin is from its middle that way: a ball in lumps, drawn out behind and down to the floor
    n = d.normalized(); f, u, s = n.dot(fwd), n.dot(up), n.dot(side); calm = max(0.0, f) ** 1.5     # its face stays smooth
    r = 1.0 + (1 - 0.8 * calm) * (0.12 * noise.noise(n * 1.7 + Vector((3, 1, 7))) + 0.06 * noise.noise(n * 3.7)) + (1 - 0.7 * calm) * 0.018 * math.sin(13 * u + 5 * noise.noise(n * 2)) + 0.012 * noise.noise(n * 9)
    b = max(0.0, -f); ang = math.atan2(u, s); r += b ** 2 * (0.42 + 0.30 * max(0, noise.noise(Vector((math.cos(ang) * 1.9, math.sin(ang) * 1.9, 4.2)))))
    return r
def blob(b):
    bmesh.ops.create_icosphere(b, subdivisions=7, radius=1)
    for v in b.verts:
        v.co = v.co.normalized() * surf(v.co) + mid
        if v.co.z < 0.24: k = 0.24 - v.co.z; q = 1 + 0.95 * k; v.co.x *= q; v.co.y *= q; v.co.z = 0.24 - 0.232 * (1 - math.exp(-k / 0.232))
body_me = bm_me(blob)
# strands and splashes, joined to it: balls of slime along curves, melted together with it
def balls(b, pts, r0, r1):
    n = 30
    for i in range(n):
        k = i / (n - 1); a, c, e = pts; p = a.lerp(c, k).lerp(c.lerp(e, k), k); r = r0 + (r1 - r0) * k; r *= 0.62 + 0.38 * abs(math.cos(math.pi * k)) ** 0.7 + (0.5 if i == n - 1 else 0); m = Matrix.Translation(p) @ Matrix.Scale(r, 4); bmesh.ops.create_icosphere(b, subdivisions=3, radius=1, matrix=m)
arms = []
for az, el, l, drop, r0 in [(112, 40, 0.80, 0.02, 0.27), (84, 58, 0.52, 0.0, 0.18), (-112, 44, 0.84, 0.0, 0.26), (-84, 62, 0.50, 0.0, 0.17), (126, 8, 0.80, -0.16, 0.25), (-128, 10, 0.80, -0.14, 0.25), (112, -26, 0.62, -0.32, 0.22), (-108, -28, 0.62, -0.32, 0.22), (160, 74, 0.60, 0.05, 0.22)]:
    a, e = math.radians(az), math.radians(el); d = (fwd * math.cos(a) * math.cos(e) + side * math.sin(a) * math.cos(e) + up * math.sin(e)).normalized(); s0 = surf(d); p = mid + d * s0 * 0.90; q = mid + d * (s0 + l * 0.50) - fwd * 0.12; t = mid + d * (s0 + l * 0.74) - fwd * 0.62 + Vector((0, 0, drop)); arms.append((p, q, t, r0))
def join(b):
    b.from_mesh(body_me)
    for p, q, t, r0 in arms: balls(b, (p, q, t), r0, r0 * 0.26)
sl = ob('slime', bm_me(join)); rm = sl.modifiers.new('r', 'REMESH'); rm.mode = 'VOXEL'; rm.voxel_size = 0.017; sm = sl.modifiers.new('s', 'SMOOTH'); sm.factor = 0.5; sm.iterations = 14
dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(sl.evaluated_get(dg)); bpy.data.objects.remove(sl); me.shade_smooth()
gel = bpy.data.materials.new('gel'); gel.use_nodes = True; t = gel.node_tree; N, L = t.nodes, t.links; b = N['Principled BSDF']; b.inputs['Base Color'].default_value = (0.42, 1.0, 0.22, 1); b.inputs['Roughness'].default_value = 0.045; b.inputs['IOR'].default_value = 1.36; b.inputs['Transmission Weight'].default_value = 1.0; b.inputs['Coat Weight'].default_value = 0.6; b.inputs['Coat Roughness'].default_value = 0.02
tc = N.new('ShaderNodeTexCoord'); ns = N.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = 5.5; ns.inputs['Detail'].default_value = 3; bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = 0.16; bp.inputs['Distance'].default_value = 0.05; L.new(tc.outputs['Object'], ns.inputs['Vector']); L.new(ns.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
va = N.new('ShaderNodeVolumeAbsorption'); va.inputs['Color'].default_value = (0.16, 0.88, 0.13, 1); va.inputs['Density'].default_value = 2.1; vs = N.new('ShaderNodeVolumeScatter'); vs.inputs['Color'].default_value = (0.35, 1.0, 0.12, 1); vs.inputs['Density'].default_value = 0.10; ad = N.new('ShaderNodeAddShader'); L.new(va.outputs[0], ad.inputs[0]); L.new(vs.outputs[0], ad.inputs[1]); L.new(ad.outputs[0], N['Material Output'].inputs['Volume'])
lp_ = N.new('ShaderNodeLightPath'); tr_ = N.new('ShaderNodeBsdfTransparent'); tr_.inputs[0].default_value = (0.62, 1.0, 0.40, 1); mx = N.new('ShaderNodeMixShader'); L.new(lp_.outputs['Is Shadow Ray'], mx.inputs[0]); L.new(b.outputs[0], mx.inputs[1]); L.new(tr_.outputs[0], mx.inputs[2]); L.new(mx.outputs[0], N['Material Output'].inputs['Surface'])   # (light gets into it, tinted: what is inside is lit)
body = ob('slime', me, gel)
drops = bpy.data.meshes.new('drop'); 
def dropm(b): bmesh.ops.create_icosphere(b, subdivisions=4, radius=1)
dm = bm_me(dropm); dm.materials.append(gel); dm.shade_smooth()
for i in range(250):                   # drops of it in the air, thrown off its arms and its back, small ones mostly, stretched the way they fly
    p, q, e, r0 = arms[i % len(arms)]; d = ((e - mid).normalized() + Vector((R.gauss(0, 0.26), R.gauss(0, 0.26), R.gauss(0, 0.26)))).normalized(); p = mid + d * ((e - mid).length + R.uniform(0.02, 1.0) ** 1.4)
    if p.z < 0.1: continue
    z = 0.013 + 0.075 * R.random() ** 3.2; o = bpy.data.objects.new('drop', dm); C.objects.link(o); o.location = p; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y'); o.scale = (z, z, z * R.uniform(1.0, 1.7))
for i in range(16): o = bpy.data.objects.new('pud', dm); C.objects.link(o); a = R.uniform(0, 6.28); r = R.uniform(1.25, 2.6); o.location = (math.cos(a) * r, math.sin(a) * r - 0.2, 0.005); z = R.uniform(0.05, 0.22); o.scale = (z * R.uniform(1, 1.6), z, 0.03)
# inside: its core, bubbles, what it has eaten
air = mat('air', '#ffffff', 0.0); air.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value = 1; air.node_tree.nodes['Principled BSDF'].inputs['IOR'].default_value = 1 / 1.36
bub = bm_me(lambda b: bmesh.ops.create_icosphere(b, subdivisions=3, radius=1)); bub.materials.append(air); bub.shade_smooth()
def within(r0, r1): d = Vector((R.gauss(0, 1), R.gauss(0, 1), R.gauss(0, 1))).normalized(); return mid + d * R.uniform(r0, r1)
for i in range(150): o = bpy.data.objects.new('bub', bub); C.objects.link(o); o.location = within(0.35, 0.9); o.scale = (R.choice([0.012, 0.016, 0.02, 0.028, 0.045]),) * 3
COREM = bpy.data.materials.new('core'); COREM.use_nodes = True; t = COREM.node_tree; t.nodes.remove(t.nodes['Principled BSDF']); mo = t.nodes['Material Output']   # a ball of light with no edge: brightest at its middle
tr = t.nodes.new('ShaderNodeBsdfTransparent'); em = t.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = lin('#c8ff14'); tc = t.nodes.new('ShaderNodeTexCoord'); ln = t.nodes.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; mr = t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = 0.0; mr.inputs[2].default_value = 0.52; mr.inputs[3].default_value = 1; mr.inputs[4].default_value = 0; pw = t.nodes.new('ShaderNodeMath'); pw.operation = 'POWER'; pw.inputs[1].default_value = 2.6; ml = t.nodes.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'; ml.inputs[1].default_value = 30
t.links.new(tc.outputs['Object'], ln.inputs[0]); t.links.new(ln.outputs['Value'], mr.inputs[0]); t.links.new(mr.outputs[0], pw.inputs[0]); t.links.new(pw.outputs[0], ml.inputs[0]); t.links.new(ml.outputs[0], em.inputs[1]); t.links.new(tr.outputs[0], mo.inputs['Surface']); t.links.new(em.outputs[0], mo.inputs['Volume'])
core = ob('core', bm_me(lambda b: bmesh.ops.create_icosphere(b, subdivisions=4, radius=0.53)), COREM, mid - fwd * 0.18 - up * 0.34 + side * 0.10, True)
star, mirror, battery, cannon, ridge = glb('arena/star.glb', 1), glb('arena/mirror.glb', 1), glb('arena/battery.glb', 1), glb('arena/cannon.glb', 1), glb('arena/ridge.glb', 1)
put(star, mid + side * 0.52 + up * 0.42 + fwd * 0.34, (70, 20, 25), 0.44); put(battery, mid - side * 0.56 + up * 0.36 + fwd * 0.30, (30, 50, 10), 0.40); put(cannon, mid - side * 0.30 - up * 0.02 - fwd * 0.55, (-30, 40, 60), 0.5)
rockm = ridge.materials[0]
def shard(s, seed, flat=1.0):          # a bit of broken stone, in the wall's own paint
    def f(b):
        bmesh.ops.create_icosphere(b, subdivisions=1, radius=1); rr = random.Random(seed)
        for v in b.verts: v.co *= rr.uniform(0.62, 1.18); v.co.z *= flat
        bmesh.ops.convex_hull(b, input=b.verts[:])
    me = bm_me(f); uv = me.uv_layers.new(); rr = random.Random(seed + 99); u0, v0 = rr.uniform(0.2, 0.7), rr.uniform(0.2, 0.7)
    for lp in me.loops: c = me.vertices[lp.vertex_index].co; uv.data[lp.index].uv = (u0 + c.x * 0.05, v0 + c.y * 0.05)
    me.materials.append(rockm); me.transform(Matrix.Scale(s, 4)); return me
for i, (s_, u_, f_, z) in enumerate([(0.62, -0.30, 0.35, 0.13), (-0.66, -0.22, 0.32, 0.14), (0.15, 0.70, 0.30, 0.12), (-0.22, 0.66, 0.42, 0.08), (0.74, 0.12, 0.10, 0.11), (-0.40, -0.66, 0.30, 0.10), (0.36, -0.68, 0.34, 0.11)]): put(shard(z, i), mid + side * s_ + up * u_ + fwd * f_, (R.uniform(0, 360), R.uniform(0, 360), 0))
glassm = mat('mir', '#dfe9f4', 0.04, 1.0)
for i, (s_, u_, f_, z) in enumerate([(0.44, -0.48, 0.52, 0.15), (-0.50, 0.02, 0.60, 0.11), (-0.06, 0.52, 0.66, 0.10)]):
    me = shard(z, 40 + i, 0.10); me.materials.clear(); me.materials.append(glassm); put(me, mid + side * s_ + up * u_ + fwd * f_, (R.uniform(0, 90), R.uniform(0, 90), R.uniform(0, 360)))

# ---------- its face: the game's (tools/arena3d/slime.mjs), set into its skin ----------
from mathutils.bvhtree import BVHTree
tree = BVHTree.FromPolygons([v.co.copy() for v in body.data.vertices], [p.vertices[:] for p in body.data.polygons])
look = (fwd + up * 0.10).normalized(); FX = side * -1 if side.x < 0 else side; FY = FX.cross(-look).normalized(); FY = FY if FY.z > 0 else -FY
K = 1.34; top_ = lambda x: -0.23 + 0.95 * x * x; bot_ = lambda x: -0.47 + 2.05 * x * x * (1 + 0.4 * x)
def onskin(x, y, lift):                # a point of the face, laid on the skin; lift: that far out of it
    o = mid + (FX * x + FY * y) * K * 0.80; h, n, _, _ = tree.ray_cast(o + look * 3, -look); return (h if h else o + look) + look * lift
def bez(p, n=14):
    out = []; a = p[0]
    for c, e in p[1:]:
        for i in range(n): k = i / n; out.append(((1 - k) ** 2 * a[0] + 2 * k * (1 - k) * c[0] + k * k * e[0], (1 - k) ** 2 * a[1] + 2 * k * (1 - k) * c[1] + k * k * e[1]))
        a = e
    return out
EYE = bez([(-0.175, -0.075), ((0.02, 0.035), (0.185, 0.115)), ((0.175, -0.075), (0.03, -0.108)), ((-0.10, -0.125), (-0.175, -0.075))])
def patch(name, pts, m, lift, dome=0.0, rings=9):   # a flat outline filled and laid on the skin (dome: its middle that much further out, or in)
    cx = sum(p[0] for p in pts) / len(pts); cy_ = sum(p[1] for p in pts) / len(pts); V, F, n = [], [], len(pts)
    for r in range(rings + 1):
        k = r / rings
        for p in pts: V.append(onskin(cx + (p[0] - cx) * k, cy_ + (p[1] - cy_) * k, lift + dome * (1 - k * k)))
    for r in range(rings):
        for i in range(n): j = (i + 1) % n; F.append((r * n + i, r * n + j, (r + 1) * n + j, (r + 1) * n + i))
    me = bpy.data.meshes.new(name); me.from_pydata(V, [], F); return ob(name, me, m, smooth=True)
black = mat('maw', '#010a04', 0.6)
iris = mat('iris', '#ff8000', 0.25, emit='#ff8c00', es=0.8); hot = mat('hot', '#ffd200', 0.2, emit='#ffd400', es=1.3); ivory = mat('tooth', '#eaffc8', 0.18, emit='#b8ff7a', es=0.35); white = mat('glint', '#ffffff', 0.1, emit='#ffffff', es=9); thr = mat('throat', '#2f7a06', 0.3, emit='#5cff10', es=0.8)
for s in (-1, 1):
    tr = lambda pts, k, kx=0, ky=0, s=s: [(0.27 * s + (p[0] * k + kx) * math.cos(0.12) * s - (p[1] * k + ky) * math.sin(0.12) * (1 if s > 0 else -1) * 1, 0.13 + (p[0] * k + kx) * math.sin(0.12) + (p[1] * k + ky) * math.cos(0.12)) for p in pts]
    patch('sock', tr(EYE, 1.30), black, 0.018, 0.0); patch('iris', tr(EYE, 1.0), iris, 0.026, 0.030); patch('hot', tr(EYE, 0.62), hot, 0.030, 0.030)
    c = [(0.026 * math.cos(a) * (1 - 0.2 * abs(math.sin(a))), 0.092 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 28, endpoint=False)]; patch('slit', tr(c, 1.0, 0.01, -0.01), black, 0.064, 0.004)
    c = [(0.021 * math.cos(a), 0.021 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 16, endpoint=False)]; patch('glint', [(x + 0.03, y + 0.02) for x, y in tr(c, 1.0, 0.035, 0.022)], white, 0.072, 0.004)
xs = np.linspace(-0.425, 0.425, 40); MAW = [(x, top_(x)) for x in xs] + [(x, min(top_(x) - 0.004, bot_(x))) for x in xs[::-1]]
patch('maw', MAW, black, 0.034, 0.0); patch('throat', [(0.03 + (x - 0.03) * 0.6, -0.36 + (y + 0.36) * 0.42) for x, y in MAW], thr, 0.040, 0.02)
for x, u, h, w in [(-0.33, 1, 0.075, 0.040), (-0.235, 1, 0.105, 0.046), (-0.13, 1, 0.090, 0.048), (-0.025, 1, 0.080, 0.048), (0.08, 1, 0.095, 0.050), (0.19, 1, 0.125, 0.052), (0.30, 1, 0.085, 0.042), (-0.17, 0, 0.075, 0.040), (-0.04, 0, 0.060, 0.042), (0.12, 0, 0.085, 0.044)]:
    b0 = onskin(x, top_(x) + 0.012 if u else bot_(x) - 0.01, 0.02); y1 = (top_(x) - h) if u else (bot_(x) + h); tip = onskin(x + 0.006, y1, 0.07); e0 = onskin(x - w, top_(x - w) + 0.012 if u else bot_(x - w) - 0.01, 0.02); e1 = onskin(x + w, top_(x + w) + 0.012 if u else bot_(x + w) - 0.01, 0.02); V, F = [], []; n = 14; m_ = 8
    for i in range(m_ + 1):
        k = i / m_; c = b0.lerp(tip, k); rx = (e1 - e0) * 0.5 * (1 - k ** 1.7); rz = look * 0.045 * (1 - k ** 1.7)
        for j in range(n): a = 2 * math.pi * j / n; V.append(c + rx * math.cos(a) + rz * math.sin(a))
    for i in range(m_):
        for j in range(n): F.append((i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j))
    q = bpy.data.meshes.new('tooth'); q.from_pydata(V, [], F); ob('tooth', q, ivory, smooth=True)

# ---------- the barricade it comes through ----------
for x, y, z, l, rot in [(-2.42, 0.75, 0.46, 2.0, (0, 5, 20)), (2.48, 0.85, 0.44, 2.0, (0, -6, -18)), (-2.62, 0.85, 1.22, 1.75, (4, -9, 14)), (2.70, 0.95, 1.20, 1.8, (-5, 12, -12)), (-2.72, 0.95, 1.95, 1.35, (-8, 14, 24)), (2.75, 1.05, 1.98, 1.4, (10, -17, -26))]: put(ridge, (x, y, z), rot, l)
haz = mat('haz', rough=0.42); t = haz.node_tree; w = t.nodes.new('ShaderNodeTexWave'); w.bands_direction = 'DIAGONAL'; w.inputs['Scale'].default_value = 1.15; rp = t.nodes.new('ShaderNodeValToRGB'); rp.color_ramp.interpolation = 'CONSTANT'; rp.color_ramp.elements[0].color = lin('#14141a'); rp.color_ramp.elements[1].position = 0.5; rp.color_ramp.elements[1].color = lin('#ffb400'); tc = t.nodes.new('ShaderNodeTexCoord'); mp = t.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (2.2, 0.4, 0.55); t.links.new(tc.outputs['Object'], mp.inputs[0]); t.links.new(mp.outputs[0], w.inputs['Vector']); t.links.new(w.outputs['Fac'], rp.inputs[0]); t.links.new(rp.outputs[0], t.nodes['Principled BSDF'].inputs['Base Color'])
for x, y, z, l, rot in [(-1.95, 0.55, 1.75, 1.5, (12, -38, 18)), (2.05, 0.6, 1.95, 1.4, (-14, 40, -24)), (-1.75, -0.75, 0.32, 1.1, (8, 14, 58)), (1.95, -0.55, 0.28, 1.0, (0, -10, -48))]: box(x, y, z, l, 0.10, 0.27, haz, rot, 0.012)
for x, y, z, l, rot in [(-1.6, 0.8, 2.5, 1.1, (20, -62, 0)), (1.75, 0.7, 2.6, 1.0, (0, 58, 20))]: box(x, y, z, l, 0.07, 0.07, steel, rot, 0.01)
for i in range(120):                   # stone flung out from the breach
    a = R.uniform(0, 2 * math.pi); r = R.uniform(1.35, 3.0); p = mid + Vector((math.cos(a) * r, R.uniform(-1.3, 0.8), math.sin(a) * r * 0.92))
    if p.z < 0.08: p.z = 0.07
    if (p - mid).length < 1.35 or p.y < -0.5 and math.hypot(p.x, p.z - CZ) < 1.45: continue
    z = R.choice([0.03, 0.045, 0.06, 0.08, 0.12, 0.17]) * (0.8 if p.y < -0.6 else 1.1); put(shard(z, 200 + i, R.uniform(0.5, 1)), p, (R.uniform(0, 360), R.uniform(0, 360), 0))
for i, (x, y, z, s) in enumerate([(-1.62, -1.35, 2.35, 0.20), (1.72, -1.5, 0.75, 0.22), (1.55, -1.1, 2.55, 0.15)]): put(shard(s, 400 + i, 0.8), (x, y, z), (R.uniform(0, 360), R.uniform(0, 360), 0))
put(star, (1.95, -0.3, 1.75), (60, 15, 40), 0.5); put(bpy.data.meshes['mirror.glb'], (-2.15, -0.1, 1.15), (50, 30, 20), 0.75)

# ---------- light, air, camera ----------
def area(loc, at, w, col, e, h=None):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.size = w; l.color = lin(col)[:3]
    if h: l.shape = 'RECTANGLE'; l.size_y = h
    o = bpy.data.objects.new('a', l); C.objects.link(o); o.location = loc; o.rotation_euler = (Vector(at) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
area((-3.2, -4.2, 5.4), mid, 1.6, '#fff1dc', 620, 0.7); area((3.9, 1.9, 3.6), mid, 1.0, '#c44bff', 760, 2.6); area((-3.9, 2.2, 2.8), mid, 1.0, '#28d6ff', 640, 2.6); area((0.4, 3.4, 4.4), mid, 1.8, '#d8ff8a', 1000); area((2.6, -4.6, 1.4), mid, 2.6, '#9fb4ff', 90)
area((0, 3.0, 6.8), (0, 6.0, 3.0), 5.0, '#b9b0ff', 1250)
pl = bpy.data.lights.new('in', 'POINT'); pl.energy = 60; pl.color = lin('#baff28')[:3]; pl.shadow_soft_size = 0.25; o = bpy.data.objects.new('in', pl); C.objects.link(o); o.location = mid - fwd * 0.18 - up * 0.34 + side * 0.10; o.visible_camera = o.visible_transmission = o.visible_glossy = False   # (only its light: the core is what is seen)
gl = bpy.data.lights.new('fl', 'POINT'); gl.energy = 60; gl.color = lin('#6dff20')[:3]; gl.shadow_soft_size = 0.6; o = bpy.data.objects.new('fl', gl); C.objects.link(o); o.location = (0, -1.45, 0.35); o.visible_camera = o.visible_transmission = o.visible_glossy = False
W = bpy.data.worlds.new('w'); S.world = W; W.use_nodes = True; W.node_tree.nodes['Background'].inputs[0].default_value = lin('#2a2350'); W.node_tree.nodes['Background'].inputs[1].default_value = 0.30
cam = bpy.data.cameras.new('c'); cam.lens = 30; co = bpy.data.objects.new('c', cam); C.objects.link(co); S.camera = co; co.location = (0.50, -4.02, 0.86); aim = Vector((0, 0.1, 1.27)); co.rotation_euler = ((aim - co.location).to_track_quat('-Z', 'Y').to_matrix() @ Matrix.Rotation(math.radians(-7), 3, 'Z')).to_euler()
cam.dof.use_dof = True; cam.dof.focus_distance = (mid - co.location).length - 0.85; cam.dof.aperture_fstop = 2.0
# a glow round what is bright
S.use_nodes = True; t = S.node_tree; g = t.nodes.new('CompositorNodeGlare'); g.glare_type = 'FOG_GLOW'; g.quality = 'HIGH'; g.threshold = 1.4; g.size = 8; g.mix = -0.72; t.links.new(t.nodes['Render Layers'].outputs[0], g.inputs[0]); t.links.new(g.outputs[0], t.nodes['Composite'].inputs[0])
S.render.image_settings.file_format = 'PNG'; S.render.filepath = os.path.abspath(OUT); bpy.ops.render.render(write_still=True); print('rendered', OUT)
