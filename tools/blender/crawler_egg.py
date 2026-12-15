# The Acid Crawler's egg (arena/egg.glb): what the crawler hatches out of as it is summoned (index.html: HATCH).
#
#   Blender -b --factory-startup --python tools/blender/crawler_egg.py -- <out dir> [--tex 768]
#
# Runs in the background (no window); arena_models.py runs it as its model 'egg'. Made here from nothing but numbers, to go with the crawler:
# the dark emerald glass of its abdomen at the foot, going to the lime of its head at the tip, mottled and speckled, pebbled like a lizard's egg.
#   egg   the shell, its middle at the origin, its tip up (+Y in glTF), 2 long; already broken along its cracks into SHARDS pieces (each vertex says
#         which: _shard), which the arena gives their thickness and their insides (tools/arena3d/arena3d.mjs: eggCut). Colour and normal maps, and
#         in place of an emissive colour a map of masks: R hairline cracks, G how near the nearest crack between two pieces is (1 on it, 0 from CRACKW away),
#         B how much of the light inside comes through the shell there
#   goo   what it stands in: a mound of slime with fingers spreading over the floor, its middle at the origin, the floor at y = 0, about 1 in radius
import bpy, bmesh, sys, os, math
import numpy as np

argv = sys.argv[sys.argv.index("--") + 1:]
OUT = argv[0]
TEX = int(argv[argv.index('--tex') + 1]) if '--tex' in argv else 768
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
FAT, TAPER, CRACKW = 0.77, 0.15, 0.16
RNG = np.random.default_rng(11)


# ---------------------------------------------------------------- noise, over points in space (so nothing pinches at the egg's ends or shows a seam)
def h3(i, s=0):
    i = i.astype(np.int64)
    n = (i[..., 0] * 73856093) ^ (i[..., 1] * 19349663) ^ (i[..., 2] * 83492791) ^ (s * 2654435761)
    n = (n ^ (n >> 13)) * 1274126177 & 0xffffffff
    return ((n ^ (n >> 16)) & 0xffffff) / float(0xffffff)


def noise(p, s=0):
    i = np.floor(p); f = p - i; u = f * f * f * (f * (f * 6 - 15) + 10); r = 0
    for x in (0, 1):
        for y in (0, 1):
            for z in (0, 1):
                w = (u[..., 0] if x else 1 - u[..., 0]) * (u[..., 1] if y else 1 - u[..., 1]) * (u[..., 2] if z else 1 - u[..., 2])
                r = r + w * h3(i + np.array([x, y, z]), s)
    return r


def fbm(p, s=0, n=4):
    return sum(noise(p * 2.03 ** k + 17.3 * k, s + k) * 0.5 ** k for k in range(n)) / sum(0.5 ** k for k in range(n))


def worley(p, s=0):                     # how far the nearest and the next of some scattered points are, and the nearest one's own number
    i = np.floor(p); f1 = np.full(p.shape[:-1], 9.0); f2 = f1.copy(); own = np.zeros(p.shape[:-1])
    for x in (-1, 0, 1):
        for y in (-1, 0, 1):
            for z in (-1, 0, 1):
                g = i + np.array([x, y, z]); q = g + np.stack([h3(g, s), h3(g, s + 1), h3(g, s + 2)], -1); d = np.linalg.norm(q - p, axis=-1)
                near = d < f1
                f2 = np.where(near, f1, np.minimum(f2, d)); own = np.where(near, h3(g, s + 3), own); f1 = np.where(near, d, f1)
    return f1, f2, own


def smooth(a, b, x):
    k = np.clip((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k)


def shape(d):                           # a way out from the middle (unit, z up the egg) to the point of the shell there
    r = FAT * (1 - TAPER * d[..., 2] - 0.05 * d[..., 2] ** 2 + 0.05)
    return np.stack([d[..., 0] * r, d[..., 1] * r, d[..., 2]], -1)


# ---------------------------------------------------------------- the shell, broken into pieces: a cup of big ones at its foot, smaller toward its tip
def ring(n, z, turn):
    a = np.arange(n) * 2 * math.pi / n + turn + RNG.uniform(-0.22, 0.22, n); zz = z + RNG.uniform(-0.1, 0.1, n); r = np.sqrt(1 - zz ** 2)
    return np.stack([np.cos(a) * r, np.sin(a) * r, zz], -1)
SEEDS = np.concatenate([ring(3, -0.72, 0.3), ring(5, -0.12, 0.9), ring(5, 0.42, 0.2), ring(3, 0.86, 1.0)])
SHARDS = len(SEEDS)


def piece(d):                           # which piece a way out is in: the nearest seed, as seen through a ripple (so the cracks run jagged)
    w = np.stack([fbm(d * 3.1 + 5.0, 40 + k, 3) for k in range(3)], -1) - 0.5
    w2 = np.stack([noise(d * 13.0, 50 + k) for k in range(3)], -1) - 0.5
    q = d + 0.34 * w + 0.045 * w2
    return np.argmin(((q[..., None, :] - SEEDS) ** 2).sum(-1), -1)


bm = bmesh.new()
bmesh.ops.create_icosphere(bm, subdivisions=5, radius=1.0)     # (Blender's 5 is 4 cuts: 5120 triangles)
bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
V = np.array([v.co[:] for v in bm.verts]); V /= np.linalg.norm(V, axis=1, keepdims=True)
F = np.array([[v.index for v in f.verts] for f in bm.faces])
C = V[F].mean(1); C /= np.linalg.norm(C, axis=1, keepdims=True)
own = piece(C)
nb = {}                                 # a triangle on its own among another piece's goes to that piece: no crumbs
for k, t in enumerate(F):
    for a, b in ((0, 1), (1, 2), (2, 0)): nb.setdefault(tuple(sorted((t[a], t[b]))), []).append(k)
for _ in range(6):
    for k, t in enumerate(F):
        o = [own[j] for a, b in ((0, 1), (1, 2), (2, 0)) for j in nb[tuple(sorted((t[a], t[b])))] if j != k]
        if o.count(own[k]) <= 1 - (o.count(o[0]) == 1 and len(set(o)) == 3): own[k] = max(set(o), key=o.count)
cut = np.array([e for e, f in nb.items() if len(f) == 2 and own[f[0]] != own[f[1]]])
P = shape(V)
N = np.zeros_like(P); fn = np.cross(P[F[:, 1]] - P[F[:, 0]], P[F[:, 2]] - P[F[:, 0]])
for k in range(3): np.add.at(N, F[:, k], fn)
N /= np.linalg.norm(N, axis=1, keepdims=True)
print('EGG', SHARDS, 'pieces, triangles each', np.bincount(own, minlength=SHARDS).tolist(), 'crack edges', len(cut))

# each piece with its own copy of the vertices on its edge, and the map's place of each corner (u round it, v up it; a triangle over the seam goes past 1)
key, VV, NN, SH = {}, [], [], []
T = np.empty_like(F)
for k, t in enumerate(F):
    for j in range(3):
        q = (own[k], t[j])
        if q not in key: key[q] = len(VV); VV.append(P[t[j]]); NN.append(N[t[j]]); SH.append(own[k])
        T[k, j] = key[q]
me = bpy.data.meshes.new('egg'); me.from_pydata([tuple(v) for v in VV], [], T.tolist()); me.update()
u = (np.arctan2(V[:, 1], V[:, 0]) / (2 * math.pi)) % 1.0; v = np.arccos(np.clip(V[:, 2], -1, 1)) / math.pi
UV = np.empty((len(F) * 3, 2))
for k, t in enumerate(F):
    uu = u[t].copy(); pole = np.abs(V[t, 2]) > 0.9999
    if uu[~pole].max() - uu[~pole].min() > 0.5: uu[uu < 0.5] += 1
    if pole.any(): uu[pole] = uu[~pole].mean()
    UV[k * 3:k * 3 + 3, 0] = uu; UV[k * 3:k * 3 + 3, 1] = 1 - v[t]
uvl = me.uv_layers.new(name='UVMap'); uvl.data.foreach_set('uv', UV.astype(np.float32).ravel())
for p in me.polygons: p.use_smooth = True
me.normals_split_custom_set_from_vertices([tuple(n) for n in NN])
at = me.attributes.new('_shard', 'FLOAT', 'POINT'); at.data.foreach_set('value', np.array(SH, np.float32))

# ---------------------------------------------------------------- its paint, worked out at each point of the map
W, H = TEX, TEX // 2
th = (np.arange(H) + 0.5) / H * math.pi; ph = (np.arange(W) + 0.5) / W * 2 * math.pi
PH, TH = np.meshgrid(ph, th)            # (row 0: the tip)
D = np.stack([np.sin(TH) * np.cos(PH), np.sin(TH) * np.sin(PH), np.cos(TH)], -1)
S = shape(D)


def relief(d):                          # how high the shell stands at a way out: pebbles, gentle swells, and shallow pits where its speckles are
    s = shape(d)
    f1, f2, _ = worley(s * 9.5 + 0.35 * (fbm(s * 6, 3, 2)[..., None] - 0.5), 7)
    peb = smooth(0.02, 0.42, f2 - f1)
    f, _, o = worley(s * 5.2, 21); pit = (1 - smooth(0.10, 0.34, f)) * (o > 0.45)
    return 0.016 * peb + 0.05 * fbm(s * 2.4, 5, 3) + 0.004 * noise(s * 46, 9) - 0.012 * pit, peb, pit

h0, peb, pit = relief(D)
e = 0.006                               # the slope of it each way over the shell, as a normal map has it (x: round it, y: up it)
def turn(dth, dph): return np.stack([np.sin(TH + dth) * np.cos(PH + dph), np.sin(TH + dth) * np.sin(PH + dph), np.cos(TH + dth)], -1)
st = np.maximum(np.sin(TH), 0.05)
gx = (relief(turn(0, e / st))[0] - relief(turn(0, -e / st))[0]) / (2 * e * FAT); gy = (relief(turn(-e, 0))[0] - relief(turn(e, 0))[0]) / (2 * e * 0.9)
nm = np.stack([-gx, -gy, np.full_like(gx, 1.0)], -1); nm /= np.linalg.norm(nm, axis=-1, keepdims=True)

lin = lambda c: (np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)]) / 255)
up = 0.5 + 0.5 * D[..., 2] + 0.16 * (fbm(S * 2.2, 61) - 0.5) * 2
stops = [(0.0, '#063a36'), (0.3, '#0a5a44'), (0.55, '#1f8a3f'), (0.78, '#6dbb2c'), (1.0, '#c3e64a')]
col = np.stack([np.interp(up, [s for s, _ in stops], [lin(c)[k] for _, c in stops]) for k in range(3)], -1)
mot = fbm(S * 4.2, 71, 4); col *= (0.72 + 0.56 * mot)[..., None]                                     # mottled
col = col * (0.82 + 0.22 * peb)[..., None]                                                           # darker between its pebbles
f1, _, o1 = worley(S * 5.2, 21); big = (1 - smooth(0.13, 0.26 + 0.06 * o1, f1 + 0.1 * (noise(S * 24, 4) - 0.5))) * (o1 > 0.45)
f2, _, o2 = worley(S * 12.0, 31); fine = (1 - smooth(0.12, 0.24, f2)) * (o2 > 0.5)
spk = np.clip(big * 0.85 + fine * 0.6, 0, 0.9)[..., None]
col = np.clip(col * (1 - spk) + lin('#04302c') * spk, 0, 1)                                          # speckled dark

seg = P[cut]; pts = np.concatenate([seg[:, 0] * (1 - k) + seg[:, 1] * k for k in np.linspace(0, 1, 5)[:-1]])
near = np.empty(W * H); q = S.reshape(-1, 3)
for i in range(0, len(q), 4096): near[i:i + 4096] = np.sqrt(((q[i:i + 4096, None] - pts[None]) ** 2).sum(-1).min(1))
near = near.reshape(H, W); crack = np.clip(1 - near / CRACKW, 0, 1)
a, b, _ = worley(S * 4.3 + 0.9 * (np.stack([fbm(S * 5, 80 + k, 2) for k in range(3)], -1) - 0.5), 91)
hair = (1 - smooth(0.0, 0.035, b - a)) * smooth(0.25, 0.7, crack + 0.5 * (noise(S * 5, 95) - 0.5))   # finer cracks running off the big ones
thin = np.clip(0.35 + 0.8 * mot - 0.55 * spk[..., 0] + 0.15 * peb - 0.25, 0, 1)
mask = np.stack([hair, crack, thin], -1)


def image(name, rgb, data=False):       # (row 0 of a Blender picture is its bottom: v = 0, the foot)
    im = bpy.data.images.new(name, W, H, alpha=False)
    if data: im.colorspace_settings.name = 'Non-Color'
    im.pixels.foreach_set(np.concatenate([rgb[::-1], np.ones((H, W, 1))], -1).astype(np.float32).ravel()); im.pack()
    return im


mat = bpy.data.materials.new('egg'); mat.use_nodes = True; nt = mat.node_tree; bs = nt.nodes['Principled BSDF']
bs.inputs['Roughness'].default_value = 0.34; bs.inputs['Metallic'].default_value = 0.0
for nme, rgb, data, sock in (('colour', col, False, 'Base Color'), ('masks', mask, True, 'Emission Color'), ('relief', nm * 0.5 + 0.5, True, None)):
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = image(nme, rgb, data)
    if sock: nt.links.new(t.outputs['Color'], bs.inputs[sock])
    else:
        n = nt.nodes.new('ShaderNodeNormalMap'); nt.links.new(t.outputs['Color'], n.inputs['Color']); nt.links.new(n.outputs['Normal'], bs.inputs['Normal'])
bs.inputs['Emission Strength'].default_value = 1.0
me.materials.append(mat)
egg = bpy.data.objects.new('egg', me); bpy.context.scene.collection.objects.link(egg)

# ---------------------------------------------------------------- the slime it stands in: a mound, pulled out into fingers that thin away over the floor
NA, NR = 72, 11
fing = [(0.2, 1.0, 0.20), (1.15, 0.8, 0.17), (2.0, 0.95, 0.22), (2.85, 0.72, 0.16), (3.7, 1.0, 0.2), (4.6, 0.78, 0.17), (5.5, 0.9, 0.21)]
A = np.arange(NA) * 2 * math.pi / NA
reach = np.full(NA, 0.6) + 0.04 * np.sin(A * 3 + 1)
for a0, l, w in fing: reach = np.maximum(reach, 0.6 + (l - 0.55) * np.exp(-(((A - a0 + math.pi) % (2 * math.pi) - math.pi) / w) ** 2))
gv, gf = [(0, 0, 0.17)], []
for i in range(1, NR + 1):
    k = i / NR
    for j in range(NA):
        r = reach[j] * k; a = A[j] + 0.12 * math.sin(3 * r + j)*0
        z = 0.17 * (1 - smooth(0.25, 1.0, np.float64(k))) ** 1.2 * (1 + 0.25 * math.sin(5 * A[j] + 4 * k)) + 0.035 * math.sqrt(max(0, 1 - k ** 4))
        gv.append((r * math.cos(a), r * math.sin(a), z if i < NR else -0.02))
for j in range(NA): gf.append((0, 1 + j, 1 + (j + 1) % NA))
for i in range(1, NR):
    for j in range(NA):
        p, q = 1 + (i - 1) * NA + j, 1 + (i - 1) * NA + (j + 1) % NA; gf.append((p, p + NA, q + NA, q))
gm = bpy.data.meshes.new('goo'); gm.from_pydata(gv, [], gf); gm.update()
for p in gm.polygons: p.use_smooth = True
g2 = bpy.data.materials.new('goo'); g2.use_nodes = True; gb = g2.node_tree.nodes['Principled BSDF']
gb.inputs['Base Color'].default_value = (0.035, 0.3, 0.05, 1); gb.inputs['Roughness'].default_value = 0.12
gm.materials.append(g2)
goo = bpy.data.objects.new('goo', gm); bpy.context.scene.collection.objects.link(goo)

for o in (egg, goo): o.select_set(True)
bpy.context.view_layer.objects.active = egg
path = os.path.join(OUT, 'egg.glb')
bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=False, export_yup=True, export_normals=True, export_tangents=False,
                          export_vertex_color='NONE', export_attributes=True, export_animations=False, export_image_format='WEBP', export_image_quality=80, export_materials='EXPORT')
if '--maps' in argv:                    # the maps as pictures, to look at
    for im in bpy.data.images: im.filepath_raw = os.path.join(OUT, 'egg-' + im.name + '.png'); im.file_format = 'PNG'; im.save()
print('WROTE', path, os.path.getsize(path), 'bytes;', len(VV), 'vertices,', len(T), 'triangles; goo', len(gv), 'vertices')
