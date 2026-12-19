# The Foxfire Fungus's mushroom for the 3D arena, after the owner's picture of it (source_assets/cards/fungus_card.webp, 2026-12-18): three ruffled
# pink caps with salmon gills, a pale twisted stalk, glowing green orbs round its foot.
#
#   Blender -b --factory-startup --python tools/blender/foxfire_fungus.py -- <out dir> [--preview shot.png [--sprite sprite.webp]]
#
# Runs in the background (no window). Made entirely here, no file needed: writes <out dir>/fungus.glb and fungus.json (then tools/arena3d/embed.mjs packs it).
# As the other arena models (tools/blender/arena_models.py): +Y up, its foot on y = 0 at the origin, its front toward +Z (the player); 1 tall along its
# stalk, the game scales it as it grows. The arena is seen from almost straight above, so it leans back from a foot that stands flat on the floor: what you
# see is the picture's own view of it, gills and all. Painted per vertex with its own shade baked in; _em: how much each vertex glows (the orbs, the foot).
# Its mycelium is not here: that is tools/arena3d/mycelium.mjs, grown live.
import bpy, sys, os, json, math
import numpy as np
from mathutils import Vector, noise
from mathutils.bvhtree import BVHTree

argv = sys.argv[sys.argv.index("--") + 1:]
OUT = argv[0]
PREVIEW = argv[argv.index("--preview") + 1] if "--preview" in argv else None
LEAN = math.radians(58)                                  # how far back it leans, above its foot
os.makedirs(OUT, exist_ok=True)

V, F, COL, EM = [], [], [], []                           # points, faces, colours (sRGB), glow
srgb = lambda h: np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)])
CREAM, PALE, PINK, HOT = srgb('#f7dfcf'), srgb('#fbc6c2'), srgb('#f77f9b'), srgb('#ef4f7f')
GILL, GILLHI, GILLLO = srgb('#ff9a8c'), srgb('#ffd0bf'), srgb('#e0524f')
STALK, STALKLO, GREEN, ORB = srgb('#f6e3cb'), srgb('#c79a78'), srgb('#58ff9a'), srgb('#54f47c')
mix = lambda a, b, t: a + (b - a) * min(1, max(0, t))
step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a))))
def fbm(p, o=3):
    s, a = 0.0, 0.5
    for i in range(o):
        s += a * noise.noise(Vector(p) * 2 ** i + Vector((7.1 * i, 3.3 * i, 1.7 * i))); a *= 0.5
    return s
def add(p, c, e=0.0):
    V.append(tuple(p)); COL.append(tuple(c)); EM.append(e); return len(V) - 1
def grid(rows, close=True, flip=False):                  # rows of points joined up
    for a, b in zip(rows, rows[1:]):
        n = len(a)
        for i in range(n if close else n - 1):
            j = (i + 1) % n; q = (a[i], a[j], b[j], b[i]); F.append(q[::-1] if flip else q)
unit = lambda v: v / max(1e-9, np.linalg.norm(v))

def cap(O, side, up, R, front, back, droop, seed, neck, neckR, gills, wave):
    """One cap: O its crown, side and up its own axes, R how far it reaches to each side (front, back: of that, to the front and the back), droop how far its
    rim hangs, neck the point its gills run down to."""
    side = unit(np.array(side, float)); up = unit(np.array(up, float)); up = unit(up - side * np.dot(up, side)); fr = np.cross(side, up)   # (fr: toward you)
    if fr[1] > 0: fr = -fr
    O, neck = np.array(O, float), np.array(neck, float); N = gills * 2
    def rim(a):                                          # how far out it reaches that way, its edge ruffled
        c, s = math.cos(a), math.sin(a); r = 1 / math.sqrt((s / 1) ** 2 + (c / (front if c > 0 else back)) ** 2)
        return R * r * (1 + wave * (0.55 * math.sin(3 * a + seed) + 0.35 * math.sin(5 * a + seed * 2.1) + 0.3 * math.sin(8 * a + seed * 0.7)))
    def top(a, v):
        c, s = math.cos(a), math.sin(a); r = rim(a) * v
        z = -droop * R * (0.28 * v ** 2 + 0.72 * v ** 4.5) + 0.10 * R * math.sin(math.pi * min(1, v * 1.15)) ** 2
        z += R * wave * 0.95 * v ** 2.5 * (0.6 * math.sin(4 * a + seed * 1.3) + 0.45 * math.sin(7 * a + seed * 2.7))   # ruffles, deeper toward its rim
        z += R * 0.075 * fbm((c * v * 2.4 + seed, s * v * 2.4, seed * 3), 4)
        z += R * 0.018 * v * math.sin(22 * a + 5 * fbm((c * v * 3, s * v * 3, seed), 2))       # veins running out
        return O + (fr * c + side * s) * r + up * z
    rows = []
    nv = 13
    for k in range(nv):
        v = k / (nv - 1); v = v ** 0.85; row = []
        for i in range(N):
            a = 2 * math.pi * i / N; p = top(a, v); c, s = math.cos(a), math.sin(a)
            n1 = fbm((c * (1.2 + v) * 1.6 + seed * 2, s * (1.2 + v) * 1.6, v * 1.1 + seed), 3); vein = 0.5 + 0.5 * math.sin(22 * a + 5 * fbm((c * v * 3, s * v * 3, seed), 2))
            n2 = fbm((c * v * 3.1 - seed, s * v * 3.1, seed * 1.7), 3); t = step(0.28, 0.92, 0.82 * v + 1.5 * n1 + 0.5 * n2); col = mix(CREAM, PINK, t); col = mix(col, HOT, step(0.78, 1.15, 0.9 * v + 0.9 * n1 - 0.3 * n2) * 0.8); col = mix(col, PALE, 0.28 * vein * (0.4 + 0.6 * v))
            row.append(add(p, col))
        rows.append(row)
    grid(rows)
    rim_row = rows[-1]; under = [rim_row]; M = 10
    for k in range(1, M + 1):                            # its underside: from the rim in and down to the stalk, gilled
        w = k / M; row = []
        for i in range(N):
            a = 2 * math.pi * i / N; c, s = math.cos(a), math.sin(a); P0 = np.array(V[rim_row[i]]); mid = top(a, 0.62)
            P1 = O + (fr * c + side * s) * rim(a) * 0.5 + up * (np.dot(mid - O, up) - 0.16 * R); d = fr * c + side * s; d = unit(d - unit(O - neck) * np.dot(d, unit(O - neck)))
            P2 = neck + d * neckR
            p = P0 * (1 - w) ** 2 + P1 * 2 * w * (1 - w) + P2 * w * w
            gill = 1 if i % 2 else -1; amp = 0.030 * R * math.sin(math.pi * min(1, w * 1.1 + 0.06)) ** 0.6
            p = p - unit(O - neck) * amp * (0.5 + 0.5 * gill) + d * 0
            hi = mix(GILL, GILLHI, 0.25 + 0.75 * w); col = mix(GILLLO, hi, 1.0 if gill > 0 else 0.22 + 0.2 * w); col = mix(col, STALK, step(0.72, 1.0, w))
            if k == 1: col = mix(col, HOT, 0.35)
            row.append(add(p, col))
        under.append(row)
    ax = unit(O - neck); last = []                       # its gills run on into the stalk: tucked in under its skin, so no edge shows
    for i in range(N):
        a = 2 * math.pi * i / N; d = fr * math.cos(a) + side * math.sin(a); d = unit(d - ax * np.dot(d, ax)); last.append(add(neck - ax * 0.035 + d * neckR * 0.72, STALK))
    under.append(last); grid(under)

def tube(pts, radii, colf, n=20, ridge=0.0, twist=0.0, k=7, emf=None, cap_end=False):
    pts = [np.array(p, float) for p in pts]; rows = []; ref = np.array((0, -1, 0.0))
    for i, p in enumerate(pts):
        t = unit(pts[min(len(pts) - 1, i + 1)] - pts[max(0, i - 1)]); a = unit(ref - t * np.dot(ref, t)); b = np.cross(t, a); row = []
        for j in range(n):
            q = 2 * math.pi * j / n; r = radii[i] * (1 + ridge * math.sin(k * q + twist * i) + ridge * 0.6 * math.sin(3 * q - twist * 0.6 * i)); g = 0.5 + 0.5 * math.sin(k * q + twist * i)
            pos = p + (a * math.cos(q) + b * math.sin(q)) * r; row.append(add(pos, colf(i / (len(pts) - 1), g, pos), emf(i / (len(pts) - 1), pos) if emf else 0))
        rows.append(row)
    grid(rows)
    if cap_end: F.append(tuple(rows[-1]))
def bez(a, b, c, d, n): return [np.array(a) * (1 - t) ** 3 + np.array(b) * 3 * t * (1 - t) ** 2 + np.array(c) * 3 * t * t * (1 - t) + np.array(d) * t ** 3 for t in [i / (n - 1) for i in range(n)]]
ORBS = []
def ball(c, r, n=18, m=12):
    c = np.array(c, float); rows = []
    for i in range(m + 1):
        th = math.pi * i / m
        rows.append([add(np.array(lean(c)) + r * np.array((math.sin(th) * math.cos(2 * math.pi * j / n), math.sin(th) * math.sin(2 * math.pi * j / n), math.cos(th))), ORB, 1.0) for j in range(n)])
    grid(rows, flip=True); ORBS.extend(i for q in rows for i in q)

# ---- leaning back from a flat foot
def lean(p):
    x, y, z = p; w = step(0.02, 0.34, z); H0 = 0.06
    a = LEAN * w; dz = z - H0
    if z <= H0: return (x, y, z)
    return (x, y * math.cos(a) + dz * math.sin(a), H0 + dz * math.cos(a) - y * math.sin(a))
# ---- the picture's three caps, each on its own neck (x right, z up, y away from you; 1 tall)
def stalkcol(t, g, p):
    z = p[2]; col = mix(STALKLO, STALK, 0.35 + 0.65 * g); col = mix(GREEN * 0.9, col, step(0.0, 0.16, z + 0.03 * g)); return mix(col, GILLHI, step(0.6, 1, t) * 0.5)
glowfoot = lambda t, p: 0.75 * (1 - step(0.0, 0.13, p[2]))
necks = [((-0.03, 0.03, 0.50), 0.085), ((0.12, -0.02, 0.38), 0.085), ((-0.14, -0.02, 0.36), 0.07)]
trunk = bez((0.0, 0.0, -0.01), (0.01, 0.0, 0.12), (-0.02, 0.0, 0.24), (0.0, 0.0, 0.40), 15)   # one thick twisted trunk...
tube(trunk, [0.112 + 0.10 * (1 - i / 14) ** 4 + 0.022 * step(0.45, 0.8, i / 14) - 0.10 * step(0.82, 1, i / 14) for i in range(15)], stalkcol, 34, 0.085, 0.26, 8, glowfoot, True)
for (x, y, z), r in necks:                               # ...that parts into three
    pts = bez((x * 0.25, 0.0, 0.17), (x * 0.45, y * 0.5, 0.17 + (z - 0.17) * 0.4), (x * 0.8, y, z * 0.86), (x, y, z), 9)
    pts += [pts[-1] + (pts[-1] - pts[-2]) * 0.5]
    tube(pts, [r * 0.98] * 9 + [r * 1.0], stalkcol, 22, 0.07, 0.3, 7)
cap((0.02, 0.06, 0.86), (0.95, 0.0, 0.30), (-0.22, 0.42, 0.88), 0.395, 0.74, 0.5, 0.46, 1.7, (-0.03, 0.03, 0.50), 0.092, 46, 0.085)
cap((0.31, -0.03, 0.62), (0.95, 0.0, -0.27), (0.22, 0.44, 0.86), 0.33, 0.78, 0.5, 0.5, 4.1, (0.12, -0.02, 0.38), 0.092, 40, 0.085)
cap((-0.30, -0.02, 0.50), (0.93, 0.0, 0.26), (-0.24, 0.44, 0.86), 0.26, 0.8, 0.55, 0.55, 2.6, (-0.14, -0.02, 0.36), 0.076, 34, 0.09)
for c, r in [((-0.13, -0.15, 0.085), 0.058), ((0.12, -0.17, 0.125), 0.074), ((0.205, -0.02, 0.17), 0.05), ((-0.2, -0.015, 0.15), 0.055)]: ball(c, r)
for i in range(9):                                       # the first roots, running out of its foot over the floor
    a = 2 * math.pi * (i + 0.25 * math.sin(i * 5.1)) / 9; L = 0.42 + 0.1 * math.sin(i * 2.3); ca, sa = math.cos(a), math.sin(a); w = 0.07 * math.sin(i * 3.7)
    pts = bez((ca * 0.08, sa * 0.08, 0.05), (ca * 0.2, sa * 0.2, 0.035), (ca * 0.3 - sa * w, sa * 0.3 + ca * w, 0.008), (ca * L + sa * w, sa * L - ca * w, 0.0), 9)
    tube(pts, [0.042 * (1 - 0.9 * (t / 8) ** 0.7) + 0.003 for t in range(9)], lambda t, g, p: mix(mix(STALK, GREEN, 0.45), GREEN, 0.3 + t), 8, 0, 0, 3, lambda t, p: 0.55 + 0.45 * t)

still = set(ORBS); V = [p if i in still else lean(p) for i, p in enumerate(V)]   # (the orbs were set where their middle leans to: round)
lo = min(p[2] for p in V); V = [(p[0], p[1], max(p[2], 0.0)) for p in V]

me = bpy.data.meshes.new('fungus')
bpy.ops.wm.read_factory_settings(use_empty=True)
me = bpy.data.meshes.new('fungus'); me.from_pydata(V, [], F); me.validate(); me.update()
ob = bpy.data.objects.new('fungus', me); bpy.context.scene.collection.objects.link(ob)
bpy.context.view_layer.objects.active = ob; ob.select_set(True)
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
for p in me.polygons: p.use_smooth = True
# (merging moved the points: colours by the nearest of the old ones)
from mathutils.kdtree import KDTree
kd = KDTree(len(V))
for i, p in enumerate(V): kd.insert(p, i)
kd.balance(); near = [kd.find(v.co)[1] for v in me.vertices]
# its own shade: how much of the sky each point sees
bm_v = [v.co.copy() for v in me.vertices]; tree = BVHTree.FromPolygons(bm_v, [tuple(p.vertices) for p in me.polygons])
rays = []; g = math.pi * (3 - math.sqrt(5))
for i in range(56): z = 1 - (i + 0.5) / 56; r = math.sqrt(1 - z * z); rays.append(Vector((math.cos(g * i) * r, math.sin(g * i) * r, z)))
ao = []
for v in me.vertices:
    n = v.normal; q = Vector((0, 0, 1)).rotation_difference(n); hit = 0.0
    for d in rays:
        w = q @ d; o = v.co + n * 0.004
        h = tree.ray_cast(o, w, 0.55)
        if h[0] is not None: hit += 1 - h[3] / 0.55 * 0.8
        elif w.z < 0 and o.z / max(1e-4, -w.z) < 0.5: hit += 0.35   # (the floor takes some light too)
    ao.append(1 - hit / len(rays))
lin = lambda c: c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); me.attributes.new('_em', 'FLOAT', 'POINT'); ca, em = me.color_attributes['Color'], me.attributes['_em']   # (the second one moves the first)
for i, v in enumerate(me.vertices):
    c, e = COL[near[i]], EM[near[i]]; k = 0.42 + 0.58 * min(1, ao[i] * 1.25) ** 0.9; k = k + (1 - k) * e
    ca.data[i].color = (lin(c[0]) * k, lin(c[1]) * k ** 1.15, lin(c[2]) * k ** 1.15, 1); em.data[i].value = e
me.color_attributes.active_color = ca
mat = bpy.data.materials.new('fungus'); mat.use_nodes = True; nt = mat.node_tree; b = nt.nodes['Principled BSDF']; a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name = 'Color'
nt.links.new(a.outputs['Color'], b.inputs['Base Color']); b.inputs['Roughness'].default_value = 0.5; me.materials.append(mat)
path = os.path.join(OUT, 'fungus.glb')
bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_normals=True, export_vertex_color='ACTIVE', export_attributes=True, export_animations=False, export_materials='EXPORT')
xs = np.array([v.co for v in me.vertices]); lo, hi = xs.min(0), xs.max(0)
json.dump({"size": [round(float(q), 3) for q in hi - lo], "lo": [round(float(q), 3) for q in lo], "hi": [round(float(q), 3) for q in hi], "crown": [0.02, round(float(hi[1]), 3), round(float(hi[2]), 3)]}, open(os.path.join(OUT, 'fungus.json'), 'w'))
print('WROTE', path, os.path.getsize(path), 'bytes', len(me.vertices), 'points', sum(len(p.vertices) - 2 for p in me.polygons), 'triangles', lo, hi)

if PREVIEW:
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 24; sc.render.resolution_x = 1400; sc.render.resolution_y = 700
    sc.view_settings.view_transform = 'Standard'
    e = nt.nodes.new('ShaderNodeAttribute'); e.attribute_name = '_em'; m = nt.nodes.new('ShaderNodeMath'); m.operation = 'MULTIPLY'; m.inputs[1].default_value = 0.9
    nt.links.new(e.outputs['Fac'], m.inputs[0]); nt.links.new(m.outputs[0], b.inputs['Emission Strength']); nt.links.new(a.outputs['Color'], b.inputs['Emission Color'])
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.75, 0.8, 0.9, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.8
    s = bpy.data.lights.new('s', 'SUN'); s.energy = 2.4; so = bpy.data.objects.new('s', s); so.rotation_euler = (0.5, -0.5, 0); sc.collection.objects.link(so)
    fl = bpy.data.meshes.new('f'); fl.from_pydata([(-9, -9, 0), (9, -9, 0), (9, 9, 0), (-9, 9, 0)], [], [(0, 1, 2, 3)]); fo = bpy.data.objects.new('f', fl); sc.collection.objects.link(fo)
    fm = bpy.data.materials.new('f'); fm.use_nodes = True; fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.2, 0.18, 0.2, 1); fl.materials.append(fm)
    ob2 = bpy.data.objects.new('two', me); ob2.location = (40, 0, 0); sc.collection.objects.link(ob2); fo2 = fo.copy(); fo2.location = (40, 0, 0); sc.collection.objects.link(fo2)
    cam = bpy.data.cameras.new('c'); cam.lens = 60; co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co

    for k, el in enumerate((75, 30)):                    # as the arena sees it, and lower down
        a = math.radians(el); t = Vector((0.02, 0.28, 0.3)); co.location = t + Vector((0, -math.cos(a), math.sin(a))) * 3.2
        co.rotation_euler = (t - co.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.resolution_x = sc.render.resolution_y = 800
        sc.render.filepath = PREVIEW.replace('.png', f'_{k}.png'); bpy.ops.render.render(write_still=True)

# --sprite <out.webp> (with --preview): the mushroom on nothing, as the arena sees it, for the 2D arena and the Lab (FUNGUSSPR in index.html)
if "--sprite" in argv:
    sc.render.film_transparent = True; fo.hide_render = True; fo2.hide_render = True; sc.render.resolution_x = sc.render.resolution_y = 256; sc.cycles.samples = 64
    cam.type = 'ORTHO'; cam.ortho_scale = 1.5; a = math.radians(75); t = Vector((0.04, 0.30, 0.2)); co.location = t + Vector((0, -math.cos(a), math.sin(a))) * 4; co.rotation_euler = (t - co.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.image_settings.file_format = 'WEBP'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.quality = 88; sc.render.filepath = argv[argv.index("--sprite") + 1]; bpy.ops.render.render(write_still=True)
