# The Hazard Puffs bag and its puffs, for the 3D arena: puffs.glb (the bag), pufftop.glb (the strip torn off its top) and puff.glb (one puff).
#
#   Blender -b --factory-startup --python tools/blender/hazard_puffs.py -- <source_assets dir> <out dir> [--look]
#
# Runs in the background (no window). The bag is the owner's own Meshy model (source_assets/hazard_puffs/Meshy_AI_Hazard_Puffs_
# Volcanic_Crunch_20261219_texture.blend), made light, in its own paint. It comes sealed; the game tears it open as it is set down. So its top
# seal is cut off along a ragged line just under it, as a piece of its own, and the rest has a morph target, open: its mouth rounding out, its
# front lip lifting, its back lip coming down to the floor. With open at 0 and the strip where pufftop says, it is the sealed bag as it came.
# Its inside is the foil's silver back (LOOK.puffs in tools/arena3d/arena3d.mjs draws back faces so).
# The puff is made here: the model has none.
#
# Axes and units (as tools/blender/arena_models.py's): glTF's +Y up, the floor at y = 0, in board units. The bag lies on its back, its
# front up, its top toward -Z (up the board), the floor point under its middle at the origin; <out>/puffs.json: mouth (the middle of its
# opening, open), top (where the strip sits, sealed), foot (its bottom seal), its length, width and height. The puff's middle is at its
# origin, its length along X, bowed up a little, 1 from its middle to each end.
import bpy, sys, os, json, math
import numpy as np
from mathutils import Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
os.makedirs(OUT, exist_ok=True)
MODEL = os.path.join(SRC, 'hazard_puffs', 'Meshy_AI_Hazard_Puffs_Volcanic_Crunch_20261219_texture.blend')
LEN = 41.0                            # how long it is on the board, sealed
TRIS = 7000                           # the bag's triangles
TEXW, TEXH = 768, 528                 # its picture: its front on the left half, its back on the right
TEAR = 0.838                          # the tear's height in the file (its top seal runs from 0.85 to 0.951)


def only(*obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]


def export(path, *obs, morph=False):
    only(*obs)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=not morph, export_yup=True, export_normals=True, export_tangents=False,
                              export_morph=morph, export_morph_normal=morph,
                              export_vertex_color='ACTIVE', export_attributes=False, export_skins=False, export_animations=False, export_image_format='WEBP', export_image_quality=84, export_materials='EXPORT')
    print("WROTE", path, os.path.getsize(path), "bytes", sum(len(p.vertices) - 2 for o in obs for p in o.data.polygons), "tris")


def coords(me):
    co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', co); return co.reshape(-1, 3).astype(np.float64)


def cut(ob, keep):
    """Only the triangles keep (one flag a vertex) has all three corners of."""
    import bmesh
    bm = bmesh.new(); bm.from_mesh(ob.data); bm.verts.ensure_lookup_table()
    bmesh.ops.delete(bm, geom=[v for v, k in zip(bm.verts, keep) if not k], context='VERTS')
    bm.to_mesh(ob.data); bm.free(); ob.data.update()


def decimate(ob, tris):
    only(ob); n = sum(len(p.vertices) - 2 for p in ob.data.polygons)
    if n > tris:
        m = ob.modifiers.new('dec', 'DECIMATE'); m.ratio = tris / n; m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier=m.name)
    for p in ob.data.polygons: p.use_smooth = True


def photo(ob, W, L):
    """Its paint as seen straight from above and straight from below, side by side (W across and L long on the board each): the small model's
    picture, so nothing printed on it breaks up where the triangles got bigger. Flat colour, no light."""
    sc = bpy.context.scene; nt = ob.material_slots[0].material.node_tree; out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); was = out.inputs['Surface'].links[0].from_socket
    em = nt.nodes.new('ShaderNodeEmission'); nt.links.new(nt.nodes['Image Texture'].outputs['Color'], em.inputs['Color']); nt.links.new(em.outputs[0], out.inputs['Surface'])
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 32; sc.cycles.use_denoising = False; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
    sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = TEXW // 2, TEXH, 100; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
    cam = bpy.data.objects.new('photo', bpy.data.cameras.new('photo')); cam.data.type = 'ORTHO'; cam.data.ortho_scale = L; cam.data.sensor_fit = 'VERTICAL'; sc.collection.objects.link(cam); sc.camera = cam
    half = []
    for up in (1, -1):
        cam.location = (0, 0, 100 * up); cam.rotation_euler = (0, 0 if up > 0 else math.pi, 0); sc.render.filepath = os.path.join(OUT, '_photo.png'); bpy.ops.render.render(write_still=True)
        im = bpy.data.images.load(sc.render.filepath); px = np.empty(im.size[0] * im.size[1] * 4, np.float32); im.pixels.foreach_get(px); px = px.reshape(im.size[1], im.size[0], 4); bpy.data.images.remove(im)
        if up < 0: px = px[:, ::-1]                                        # (from below, left and right are swapped: across is across on both)
        c, a = px[..., :3] * px[..., 3:], px[..., 3].copy(); c = np.where(a[..., None] > 0.02, px[..., :3], 0); a = (a > 0.6).astype(np.float32); c = c * a[..., None]
        for _ in range(24):                                                # its colours carried on past its edges, so none of the empty round it shows
            n = sum(np.roll(a, d, ax) for ax in (0, 1) for d in (1, -1)); q = sum(np.roll(c, d, ax) for ax in (0, 1) for d in (1, -1)); new = (a == 0) & (n > 0); c[new] = q[new] / n[new][:, None]; a[new] = 1
        half.append(c)
    os.remove(sc.render.filepath); bpy.data.objects.remove(cam); nt.links.new(was, out.inputs['Surface']); sc.render.film_transparent = False
    px = np.concatenate(half, 1); px = np.concatenate([px, np.ones(px.shape[:2] + (1,), np.float32)], -1)
    im = bpy.data.images.new('bag', TEXW, TEXH, alpha=False); im.pixels.foreach_set(np.ascontiguousarray(px, np.float32).ravel()); im.update(); im.pack(); return im


def bag():
    bpy.ops.wm.open_mainfile(filepath=MODEL, load_ui=False, use_scripts=False)
    ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
    for o in list(bpy.data.objects):
        if o is not ob: bpy.data.objects.remove(o)
    me = ob.data; me.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4)
    co = coords(me); lo, hi = co.min(0), co.max(0); unit = LEN / (hi[2] - lo[2])
    # laid on its back: its front (-Y in the file) up, its top (+Z) up the board
    mid = [(lo[0] + hi[0]) / 2, hi[1], (lo[2] + hi[2]) / 2]
    me.transform(Matrix.Scale(unit, 4) @ Matrix.Rotation(-math.pi / 2, 4, 'X') @ Matrix.Translation([-v for v in mid])); me.update()
    co = coords(me); seal = float(co[co[:, 1] > co[:, 1].max() - 1.0][:, 2].mean())          # how high its seals are off the floor
    # the tear: a ragged line across it, just under the seal
    rng = np.random.default_rng(8); W = float(co[:, 0].max() - co[:, 0].min()); base = (TEAR - mid[2]) * unit
    xs = np.linspace(-W / 2 - 1, W / 2 + 1, 46); ys = base + np.where(np.arange(46) % 2, 0.28, -0.42) * rng.uniform(0.3, 1.5, 46) + 0.45 * np.sin(xs * 0.23 + 1)
    above = co[:, 1] > np.interp(co[:, 0], xs, ys)
    strip = ob.copy(); strip.data = me.copy(); strip.name = 'pufftop'; bpy.context.scene.collection.objects.link(strip)
    PL = LEN * 1.02; PW = PL * (TEXW / 2) / TEXH; pic = photo(ob, PW, PL)
    cut(ob, ~above); cut(strip, co[:, 1] > np.interp(co[:, 0], xs, ys) - 0.5)                          # (the strip reaches a little over the bag's edge: no gap between them, sealed)
    decimate(ob, TRIS); decimate(strip, 700)
    # its picture: each triangle looks up or down, and takes it from the photo of that side
    src = ob.material_slots[0].material.node_tree.nodes['Image Texture'].image; N = src.size[0]
    pn = np.empty(len(me.polygons) * 3, np.float32); me.polygons.foreach_get('normal', pn); pn = pn.reshape(-1, 3); lp = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lp)
    tot = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get('loop_total', tot); down = np.repeat(pn[:, 2] < 0, tot); q = coords(me)[lp]
    uv = np.c_[(q[:, 0] / PW + 0.5) / 2 + 0.5 * down, q[:, 1] / PL + 0.5]; me.uv_layers[0].data.foreach_set('uv', uv.astype(np.float32).ravel())
    mb = bpy.data.materials.new('bag'); mb.use_nodes = True; b = mb.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = 0.36; b.inputs['Metallic'].default_value = 0.1
    ti = mb.node_tree.nodes.new('ShaderNodeTexImage'); ti.image = pic; mb.node_tree.links.new(ti.outputs['Color'], b.inputs['Base Color']); me.materials.clear(); me.materials.append(mb)
    # the strip: its own colours per vertex, so it needs no picture
    sm = strip.data; px = np.empty(N * N * 4, np.float32); src.pixels.foreach_get(px); px = px.reshape(N, N, 4)
    uv = np.empty(len(sm.loops) * 2, np.float32); sm.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2); vi = np.empty(len(sm.loops), np.int32); sm.loops.foreach_get('vertex_index', vi)
    c = px[np.clip((uv[:, 1] * N).astype(int), 0, N - 1), np.clip((uv[:, 0] * N).astype(int), 0, N - 1), :3]
    col = np.zeros((len(sm.vertices), 3)); n = np.zeros(len(sm.vertices)); np.add.at(col, vi, c); np.add.at(n, vi, 1); col /= np.maximum(n, 1)[:, None]
    red = np.median(col, axis=0); col = np.where((np.abs(col - red).sum(1) > 0.5)[:, None], red, col)          # (a vertex on a seam of its picture: the seal's own red)
    while sm.uv_layers: sm.uv_layers.remove(sm.uv_layers[0])
    col = np.where(col <= 0.04045, col / 12.92, ((col + 0.055) / 1.055) ** 2.4)
    ca = sm.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set('color', np.c_[col, np.ones(len(col))].astype(np.float32).ravel()); sm.color_attributes.active_color = ca
    mt = bpy.data.materials.new('pufftop'); mt.use_nodes = True; b = mt.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = 0.4
    vc = mt.node_tree.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'; mt.node_tree.links.new(vc.outputs['Color'], b.inputs['Base Color']); sm.materials.clear(); sm.materials.append(mt)
    sc = coords(sm); at = (sc.min(0) + sc.max(0)) / 2; sm.transform(Matrix.Diagonal((1.004, 1, 1.12, 1)) @ Matrix.Translation([-v for v in at]))   # (a hair thicker than the bag under it)
    # open: toward its mouth, its front lip lifts and its back lip comes down to the floor, rounding its mouth out; its sides come in as they do
    q = coords(me); my = float(np.interp(0, xs, ys)); k = np.clip((q[:, 1] - (my - 17)) / 17, 0, 1); k = k * k * (3 - 2 * k)
    half = np.abs(q[q[:, 1] > my - 3][:, 0]).max(); r = np.sqrt(np.clip(1 - (q[:, 0] / half) ** 2, 0, 1)); up = np.clip((q[:, 2] - seal) / 0.25, -1, 1)
    z = q[:, 2] + k * r * np.where(up > 0, 5.6 * up, 0.86 * seal * up); o = np.c_[q[:, 0] * (1 - 0.13 * k), q[:, 1] - 0.5 * k * r * (up > 0), np.maximum(z, 0.12)]
    only(ob); ob.shape_key_add(name='Basis'); sk = ob.shape_key_add(name='open'); sk.data.foreach_set('co', np.ascontiguousarray(o, np.float32).ravel())
    ob.data.materials[0].use_backface_culling = False
    lip = q[:, 1] > my - 1.2; mouth = [0.0, float(o[lip][:, 2].min() + o[lip][:, 2].max()) / 2, -my]
    info = {'mouth': mouth, 'lip': float(o[lip][:, 2].max()), 'top': [float(at[0]), float(at[2]), float(-at[1])], 'foot': [0.0, seal, float(-q[:, 1].min())], 'length': LEN, 'width': W, 'height': float(q[:, 2].max())}
    info = {k2: [round(x, 2) for x in v] if isinstance(v, list) else round(v, 2) for k2, v in info.items()}
    json.dump(info, open(os.path.join(OUT, 'puffs.json'), 'w')); print('BAG', info)
    export(os.path.join(OUT, 'puffs.glb'), ob, morph=True); export(os.path.join(OUT, 'pufftop.glb'), strip)
    return ob, strip, info


def puff():
    """One puff: a bowed, stubby curl of puffed corn, all bumps, its hot orange deeper red down between them."""
    NR, NS = 40, 28
    rng = np.random.default_rng(3)
    seeds = []                         # the bumps: points spread over it
    for k in range(4000):
        t, a = rng.uniform(-1, 1), rng.uniform(0, 2 * math.pi); q = np.array([t * 0.98, 0.36 * math.cos(a), 0.36 * math.sin(a)])
        if all(np.linalg.norm(q - s) > 0.16 for s in seeds): seeds.append(q)
    S = np.array(seeds); rad = rng.uniform(0.85, 1.15, len(S))
    V, C, F = [], [], []
    def point(t, a):                   # t along it (-1 to 1), a round it
        e = max(0.0, 1 - abs(t) ** 5) ** 0.5; r0 = 0.28 * e * (1 + 0.06 * math.sin(3 * t + 1))
        q = np.array([t, r0 * math.cos(a), r0 * math.sin(a)]); on = np.array([t * 0.98, 0.36 * math.cos(a), 0.36 * math.sin(a)])
        d = np.sort(np.linalg.norm(S - on, axis=1) / rad)[:2]; b = max(0.0, 1 - (d[0] / 0.125) ** 2); gap = min(1.0, (d[1] - d[0]) / 0.05)
        h = 0.135 * b ** 0.5
        out = np.array([0.35 * np.sign(t) * abs(t) ** 6, math.cos(a), math.sin(a)]); out /= np.linalg.norm(out)
        q = q + out * h * (0.35 + 0.65 * e)
        bow = 0.44 * (1 - t * t); th = -0.68 * t * 0.5                     # bowed up in the middle
        return [q[0] * 0.95 + math.sin(th) * -q[2] * 0.6, q[1], q[2] * math.cos(th) + bow - 0.2], b ** 0.8 * (0.35 + 0.65 * gap)
    for i in range(NR + 1):
        t = math.sin((i / NR - 0.5) * math.pi * 0.985)
        for j in range(NS):
            p, b = point(t, 2 * math.pi * (j + 0.5 * (i % 2)) / NS); V.append(p); C.append(b)
    for i in range(NR):
        for j in range(NS):
            a, b, c, d = i * NS + j, i * NS + (j + 1) % NS, (i + 1) * NS + (j + 1) % NS, (i + 1) * NS + j
            if i % 2: F += [(a, b, c), (a, c, d)]
            else: F += [(a, b, d), (b, c, d)]
    for end, ring in ((0, 0), (1, NR * NS)):
        k = len(V); m = np.mean([V[ring + j] for j in range(NS)], axis=0); V.append([m[0] + (-0.03 if end == 0 else 0.03), m[1], m[2]]); C.append(0.8)
        F += [((k, ring + (j + 1) % NS, ring + j) if end == 0 else (k, ring + j, ring + (j + 1) % NS)) for j in range(NS)]
    me = bpy.data.meshes.new('puff'); me.from_pydata(V, [], F); me.update(); me.validate()
    ob = bpy.data.objects.new('puff', me); bpy.context.scene.collection.objects.link(ob)
    only(ob); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT')
    for p in me.polygons: p.use_smooth = True
    k = np.clip(np.array(C), 0, 1)[:, None]; lin = lambda c: np.where(np.array(c) <= 0.04045, np.array(c) / 12.92, ((np.array(c) + 0.055) / 1.055) ** 2.4)
    col = lin([0.50, 0.04, 0.02]) * (1 - k) + lin([1.0, 0.36, 0.04]) * k
    ca = me.color_attributes.new('Col', 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set('color', np.c_[col, np.ones(len(col))].astype(np.float32).ravel())
    me.color_attributes.active_color = ca
    mt = bpy.data.materials.new('puff'); mt.use_nodes = True; nt = mt.node_tree; b = nt.nodes['Principled BSDF']; b.inputs['Roughness'].default_value = 0.6
    vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'; nt.links.new(vc.outputs['Color'], b.inputs['Base Color']); me.materials.append(mt)
    export(os.path.join(OUT, 'puff.glb'), ob)


B, S, INFO = bag()
puff()
if '--look' in argv:                   # pictures of it sealed and open, from where the battle camera is (rendered in the background), to judge it by
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.cycles.device = 'CPU'
    p = bpy.data.objects['puff']; p.scale = (8, 8, 8); p.location = (26, 4, 6)
    w = bpy.data.worlds.new('w'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.75, 0.8, 0.9, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.8; sc.world = w
    l = bpy.data.lights.new('l', 'SUN'); l.energy = 3; l.angle = 0.05; lo = bpy.data.objects.new('l', l); lo.rotation_euler = (0.5, -0.6, 0); sc.collection.objects.link(lo)
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 70; cam = bpy.data.objects.new('c', c); sc.collection.objects.link(cam); sc.camera = cam
    sc.view_settings.view_transform = 'Standard'; sc.render.resolution_x, sc.render.resolution_y = 900, 800
    T = INFO['top']; S.location = (T[0], -T[2], T[1])
    for name, tilt, turn, k in (('sealed', 15, 0, 0), ('open', 15, 0, 1), ('side', 62, 0, 1), ('theirs', 35, 180, 1)):
        B.data.shape_keys.key_blocks['open'].value = k; S.hide_render = bool(k); B.rotation_euler = (0, 0, math.radians(turn))
        a = math.radians(tilt); cam.location = (8, -math.sin(a) * 200, math.cos(a) * 200); cam.rotation_euler = (a, 0, 0)
        sc.render.filepath = os.path.join(OUT, 'look_' + name + '.png'); bpy.ops.render.render(write_still=True)
if '--sprite' in argv:                 # its picture for where there is no 3D (the card's panel, the arena with WebGL off): open, its puffs in its mouth, on nothing. puffs_sprite.png, cropped to it
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 96; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = True
    w = bpy.data.worlds.new('w'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.8, 0.82, 0.95, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.9; sc.world = w
    l = bpy.data.lights.new('l', 'SUN'); l.energy = 3.2; l.angle = 0.05; lo = bpy.data.objects.new('l', l); lo.rotation_euler = (0.45, -0.5, 0); sc.collection.objects.link(lo)
    B.data.shape_keys.key_blocks['open'].value = 1; S.hide_render = True
    p = bpy.data.objects['puff']; p.scale = (6.4, 6.4, 6.4)
    for i, (x, y, z, r) in enumerate(((0, 23.5, 6.2, 1.4), (-8, 20, 5, 0.8), (8, 20.4, 5.2, 2.1))):
        q = p if i == 0 else p.copy()
        if i: sc.collection.objects.link(q)
        q.location = (x, y, z); q.rotation_euler = (i * 1.7, 0.2, r)
    c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 56; cam = bpy.data.objects.new('c', c); sc.collection.objects.link(cam); sc.camera = cam
    a = math.radians(14); cam.location = (0, 4 - math.sin(a) * 200, math.cos(a) * 200); cam.rotation_euler = (a, 0, 0)
    sc.view_settings.view_transform = 'Standard'; sc.render.film_transparent = True; sc.render.resolution_x = sc.render.resolution_y = 560
    sc.render.filepath = os.path.join(OUT, 'puffs_sprite.png'); bpy.ops.render.render(write_still=True)
