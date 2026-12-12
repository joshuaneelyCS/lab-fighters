# The 3D arena's models: each card's own Meshy model, made small enough to draw live (js/arena-models.js, by tools/arena3d/embed.mjs).
#
#   Blender -b --factory-startup --python tools/blender/arena_models.py -- <source_assets dir> <out dir> [bomb star ridge crawler]
#
# Runs in the background (no window). Writes <out dir>/<name>.glb for each model asked for (all of them when none is named).
# Every model follows the same rules, so the arena can stand any of them on its floor the same way (glTF axes, as three.js reads them):
#   +Y is up and the floor is y = 0; the model's front, the way it goes or faces, is -Z (up the board, toward the other side when
#   it is yours); +X is to its right. Each is in its own unit, which the game scales to board units (see SIZE in tools/arena3d/arena3d.mjs):
#     bomb     the ball's middle at the origin, its radius 1; the fuse cap up, its smile toward +Z
#     star     flat in the floor's plane, centred on the origin, blade tips 1 from the middle
#     ridge    its foot on the floor centred on the origin, 1 long along X; its height and depth as the model has them
#     crawler  the Acid Crawler in its rig's own units (game: 0.276 board units each), its feet on the floor under the origin, skinned
#              to bones the game poses: body (bobs), head (turns), abd (sways, swells), L0-L5 (legs swing and lift, jaws close)
# Colour: the bomb keeps its paint, baked onto the smaller mesh (512 px); the others are painted per vertex as their sprites were,
# with ambient occlusion baked in. The crawler's glowing seam is a vertex attribute (_em) the arena lights up as it fills.
import bpy, bmesh, sys, os, json, math, struct
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
WANT = argv[2:] or ['bomb', 'star', 'ridge', 'crawler']
os.makedirs(OUT, exist_ok=True)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = 64
    return sc


def only(*obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]


def coords(ob):
    me = ob.data
    co = np.empty(len(me.vertices) * 3, np.float32)
    me.vertices.foreach_get("co", co)
    return co.reshape(-1, 3)


def set_coords(ob, co):
    ob.data.vertices.foreach_set("co", np.ascontiguousarray(co, np.float32).ravel())
    ob.data.update()


def bake_transform(ob):
    only(ob)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)


def decimate(ob, tris):
    only(ob)
    n = sum(len(p.vertices) - 2 for p in ob.data.polygons)
    if n <= tris: return
    m = ob.modifiers.new("dec", 'DECIMATE')
    m.ratio = tris / n
    m.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier=m.name)


def smooth(ob):
    for p in ob.data.polygons: p.use_smooth = True


def srgb_to_lin(c):
    c = np.asarray(c, np.float64)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def bake_ao(ob, dist):
    """Ambient occlusion per vertex (0 dark .. 1 open), from the object itself."""
    sc = bpy.context.scene
    sc.world = sc.world or bpy.data.worlds.new("W")
    sc.world.light_settings.distance = dist
    me = ob.data
    ca = me.color_attributes.new("ao", 'FLOAT_COLOR', 'POINT')
    me.color_attributes.active_color = ca
    if not me.materials:
        me.materials.append(bpy.data.materials.new("tmp"))
    sc.render.bake.target = 'VERTEX_COLORS'
    only(ob)
    bpy.ops.object.bake(type='AO')
    ao = np.empty(len(me.vertices) * 4, np.float32)
    ca.data.foreach_get("color", ao)
    me.color_attributes.remove(ca)
    return ao.reshape(-1, 4)[:, 0]


def paint(ob, rgb_srgb, name="Col"):
    """Writes per-vertex colour (display values, as the sprites used them) as the colour the material uses."""
    me = ob.data
    lin = srgb_to_lin(np.clip(rgb_srgb, 0, 1))
    ca = me.color_attributes.new(name, 'FLOAT_COLOR', 'POINT')
    ca.data.foreach_set("color", np.c_[lin, np.ones(len(lin))].astype(np.float32).ravel())
    me.color_attributes.active_color = ca
    me.color_attributes.render_color_index = me.color_attributes.active_color_index


def vertex_material(ob, rough, metal=0.0, name="Mat"):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    ca = nt.nodes.new("ShaderNodeVertexColor")
    ca.layer_name = "Col"
    nt.links.new(ca.outputs["Color"], bsdf.inputs["Base Color"])
    ob.data.materials.clear()
    ob.data.materials.append(m)


def export(path, *obs, skins=False):
    only(*obs)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=not skins, export_yup=True,
                              export_normals=True, export_tangents=False, export_vertex_color='ACTIVE', export_attributes=True,
                              export_skins=skins, export_animations=False, export_def_bones=False, export_image_format='WEBP',
                              export_image_quality=82, export_materials='EXPORT', export_rest_position_armature=True)
    print("WROTE", path, os.path.getsize(path), "bytes")


def pca_axes(co):
    c = co - co.mean(0)
    w, v = np.linalg.eigh(c.T @ c)
    return v[:, ::-1]          # columns: longest first


# ---------------------------------------------------------------- the Bouncy Bomb: its paint baked onto a light copy
def bomb():
    sc = reset()
    bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, 'bouncy_bomb', 'bouncy_bomb_meshy.glb'))
    hi = [o for o in bpy.data.objects if o.type == 'MESH'][0]
    for o in bpy.data.objects:
        if o.type != 'MESH': bpy.data.objects.remove(o)
    hi.parent = None
    bake_transform(hi)
    co = coords(hi)
    zmax = co[:, 2].max()
    body = co[co[:, 2] < zmax - 0.35]               # the sphere: everything below the cap's collar (as tools/blender/bouncy_bomb.py fits it)
    A = np.c_[2 * body, np.ones(len(body))]
    sol = np.linalg.lstsq(A, (body ** 2).sum(1), rcond=None)[0]
    cen, R = sol[:3], math.sqrt(sol[3] + (sol[:3] ** 2).sum())
    set_coords(hi, (co - cen) / R)                  # its middle at the origin, radius 1; fuse up (+Z), smile toward -Y (glTF +Z)
    lo = hi.copy(); lo.data = hi.data.copy(); sc.collection.objects.link(lo)
    lo.name = 'bomb'
    decimate(lo, 5000)
    smooth(lo)
    only(lo)
    for uv in list(lo.data.uv_layers): lo.data.uv_layers.remove(uv)
    uvl = lo.data.uv_layers.new(name="UV")
    # a sphere's map: round it (u) from the back, where the seam can't be seen, pole to pole (v); a face across the seam runs past 1,
    # which the texture's own wrap carries back round
    me = lo.data
    vco = coords(lo)
    li = np.empty(len(me.loops), np.int32); me.loops.foreach_get("vertex_index", li)
    q = vco[li] / np.linalg.norm(vco[li], axis=1, keepdims=True)
    u = 0.5 + np.arctan2(q[:, 0], -q[:, 1]) / (2 * math.pi)
    v = 0.5 + np.arcsin(np.clip(q[:, 2], -1, 1)) / math.pi
    ls = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("loop_start", ls)
    lt = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("loop_total", lt)
    for s0, n in zip(ls, lt):
        f = u[s0:s0 + n]
        if f.max() - f.min() > 0.5: u[s0:s0 + n] = np.where(f < 0.5, f + 1, f)
    uvl.data.foreach_set("uv", np.c_[u, v].astype(np.float32).ravel())
    img = bpy.data.images.new("bomb_paint", 1024, 512, alpha=False)
    m = bpy.data.materials.new("bomb"); m.use_nodes = True
    nt = m.node_tree; bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = 0.42
    tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = img
    nt.links.new(tx.outputs["Color"], bsdf.inputs["Base Color"])
    nt.nodes.active = tx
    lo.data.materials.clear(); lo.data.materials.append(m)
    sc.render.bake.use_pass_direct = False
    sc.render.bake.use_pass_indirect = False
    sc.render.bake.use_selected_to_active = True
    sc.render.bake.cage_extrusion = 0.03
    sc.render.bake.max_ray_distance = 0.08
    sc.render.bake.margin = 6
    sc.render.bake.target = 'IMAGE_TEXTURES'
    sc.cycles.samples = 4
    bpy.ops.object.select_all(action='DESELECT')
    hi.select_set(True); lo.select_set(True); bpy.context.view_layer.objects.active = lo
    bpy.ops.object.bake(type='DIFFUSE')
    img.pack()
    export(os.path.join(OUT, 'bomb.glb'), lo)


# ---------------------------------------------------------------- the Salt Ninja Star: flat, white salt crystal
def star():
    sc = reset()
    bpy.ops.wm.stl_import(filepath=os.path.join(SRC, 'salt_star', 'salt_star_meshy.stl'))
    ob = bpy.context.selected_objects[0]; ob.name = 'star'
    bake_transform(ob)
    decimate(ob, 3000)
    co = coords(ob)
    V = pca_axes(co)                                # its thinnest axis becomes up
    co = (co - (co.max(0) + co.min(0)) / 2) @ V
    co = co[:, [0, 1, 2]]
    co -= np.r_[(co[:, :2].max(0) + co[:, :2].min(0)) / 2, (co[:, 2].max() + co[:, 2].min()) / 2]
    co /= np.sqrt((co[:, :2] ** 2).sum(1)).max()
    if np.linalg.det(V) < 0: co[:, 0] *= -1        # a reflection would turn it inside out
    set_coords(ob, co)
    smooth(ob)
    ao = bake_ao(ob, 0.25)
    base, deep = np.array([0.86, 0.89, 0.96]), np.array([0.42, 0.47, 0.62])   # salt crystal: white, its creases a cold blue-grey
    paint(ob, deep + (base - deep) * np.clip(ao, 0, 1)[:, None] ** 1.5)
    vertex_material(ob, rough=0.22, name='salt')
    export(os.path.join(OUT, 'star.glb'), ob)


# ---------------------------------------------------------------- the Silica Wall: the Ivory Ridge, 1 long
def ridge():
    sc = reset()
    bpy.ops.wm.stl_import(filepath=os.path.join(SRC, 'silica_wall', 'ridge.stl'))
    ob = bpy.context.selected_objects[0]; ob.name = 'ridge'
    bake_transform(ob)
    decimate(ob, 7000)
    co = coords(ob)
    V = pca_axes(np.c_[co[:, :2], np.zeros(len(co))])[:2, :2]   # its long way across the floor becomes X (up stays up)
    xy = (co[:, :2] - co[:, :2].mean(0)) @ V
    if np.linalg.det(V) < 0: xy[:, 1] *= -1
    co = np.c_[xy, co[:, 2]]
    co -= np.r_[(co[:, :2].max(0) + co[:, :2].min(0)) / 2, co[:, 2].min()]
    co /= co[:, 0].max() - co[:, 0].min()
    set_coords(ob, co)
    smooth(ob)
    ao = bake_ao(ob, 0.08)
    h = co[:, 2] / max(co[:, 2].max(), 1e-6)
    base, dark = np.array([0.88, 0.82, 0.70]), np.array([0.50, 0.41, 0.30])   # ivory quartz, its hollows a shadowed tan (the sprite's, tools/sprites/ridge-render.mjs, as paint the light falls on)
    col = dark + (base - dark) * np.clip(0.2 + 0.8 * ao, 0, 1)[:, None]
    paint(ob, col * (0.9 + 0.1 * h)[:, None])
    vertex_material(ob, rough=0.85, name='quartz')
    print("RIDGE size (x, y, z):", (co.max(0) - co.min(0)).round(3).tolist())
    export(os.path.join(OUT, 'ridge.glb'), ob)


# ---------------------------------------------------------------- the Acid Crawler: its rigged mesh, light, on bones
def crawler():
    sc = reset()
    d = os.path.join(SRC, 'acid_crawler')
    raw = open(os.path.join(d, 'crawler.bin'), 'rb').read()
    nv, nt = struct.unpack('<II', raw[:8])
    P = np.frombuffer(raw, np.float32, nv * 3, 8).reshape(-1, 3).astype(np.float64)
    I = np.frombuffer(raw, np.uint32, nt * 3, 8 + nv * 12).reshape(-1, 3)
    R = json.load(open(os.path.join(d, 'crawler-rig.json')))
    kind, limb, w = np.array(R['kind']), np.array(R['limb']), np.array(R['w'], np.float64)
    L, AB = R['limbs'], R['AB']
    # colour, as tools/sprites/crawler-render.mjs paints it: lime head and legs, green rings, a dark teal abdomen with a glowing seam
    lime, ring, claw = np.array([0.66, 0.79, 0.25]), np.array([0.40, 0.62, 0.21]), np.array([0.20, 0.42, 0.13])
    abd, abdHi = np.array([0.10, 0.29, 0.25]), np.array([0.16, 0.42, 0.33])
    mix = lambda a, b, t: a + (b - a) * np.asarray(t)[..., None]
    x, y, z = P[:, 0], P[:, 1], P[:, 2]
    col = mix(ring, lime, np.clip((z - 18) / 20, 0, 1) * 0.6)
    col[y > 56] = lime
    em = np.zeros(nv)
    a = kind == 1
    ux, uy, uz = (x - AB['x']) / AB['rx'], (y - AB['y']) / AB['ry'], (z - AB['z']) / AB['rz']
    col[a] = mix(abd, abdHi, np.maximum(0, uz[a]) * 0.8)
    seam = np.abs(ux * 0.9 + np.sin(uy * 3.2 + 0.4) * 0.22 + uz * 0.25 - 0.18)
    em[a] = np.minimum(1, np.maximum(0, 1 - seam[a] / 0.07) * (uz[a] > -0.3) + np.maximum(0, -uz[a] - 0.35) * 0.9)
    for k, l in enumerate(L):
        s = limb == k
        col[s] = mix(lime, claw, w[s]) if l['jaw'] else mix(lime, claw, w[s] ** 3 * 0.9)
    # the bones' weights: a leg's or jaw's own share w on it, the rest stays put; the head turns about the neck, smoothly
    HEAD = dict(y0=44, y1=58, py=50, pz=20)
    hw = np.clip((y - HEAD['y0']) / (HEAD['y1'] - HEAD['y0']), 0, 1); hw = hw * hw * (3 - 2 * hw)
    me = bpy.data.meshes.new('crawler')
    me.from_pydata(P.tolist(), [], I.tolist())
    me.update()
    ob = bpy.data.objects.new('crawler', me); sc.collection.objects.link(ob)
    groups = {n: ob.vertex_groups.new(name=n) for n in ['root', 'body', 'head', 'abd'] + ['L%d' % k for k in range(len(L))]}
    def put(name, idx, wt):
        g = groups[name]
        for i, v in zip(idx.tolist(), wt.tolist()):
            if v > 1e-4: g.add([i], v, 'REPLACE')
    lm = limb >= 0
    for k in range(len(L)):
        s = np.where(limb == k)[0]; put('L%d' % k, s, w[s])
    s = np.where(lm)[0]; put('root', s, 1 - w[s])
    s = np.where(~lm & (kind == 0))[0]; put('head', s, hw[s]); put('body', s, 1 - hw[s])
    s = np.where(~lm & (kind == 1))[0]; put('abd', s, np.ones(len(s)))
    # attributes ride through the decimation: colour, glow
    ca = me.color_attributes.new("Col", 'FLOAT_COLOR', 'POINT')
    ca.data.foreach_set("color", np.c_[srgb_to_lin(col), np.ones(nv)].astype(np.float32).ravel())
    me.color_attributes.active_color = ca
    ea = me.attributes.new("_em", 'FLOAT', 'POINT')
    ea.data.foreach_set("value", em.astype(np.float32))
    decimate(ob, 10000)
    smooth(ob)
    me = ob.data
    ao = bake_ao(ob, 9.0)
    c = np.empty(len(me.vertices) * 4, np.float32); me.color_attributes["Col"].data.foreach_get("color", c); c = c.reshape(-1, 4)
    c[:, :3] *= (0.5 + 0.5 * ao)[:, None] ** 2.2     # occlusion, in linear light
    me.color_attributes["Col"].data.foreach_set("color", c.ravel())
    me.color_attributes.active_color = me.color_attributes["Col"]
    vertex_material(ob, rough=0.45, name='chitin')
    ob.data.materials[0].use_backface_culling = False
    # the rig: every bone straight under the armature, so the game sets each one in the model's own space
    arm = bpy.data.armatures.new('crawler_rig'); ao_ = bpy.data.objects.new('crawler_rig', arm); sc.collection.objects.link(ao_)
    only(ao_); bpy.ops.object.mode_set(mode='EDIT')
    ped = (AB['x'], AB['y'] + AB['ry'] * 0.9, AB['z'])
    heads = {'root': (0, 0, 0), 'body': (0, 0, 12), 'head': (0, HEAD['py'], HEAD['pz']), 'abd': ped}
    for k, l in enumerate(L): heads['L%d' % k] = tuple(l['hip'])
    for n, h in heads.items():
        b = arm.edit_bones.new(n); b.head = Vector(h); b.tail = Vector(h) + Vector((0, 0, 4)); b.use_deform = True
    bpy.ops.object.mode_set(mode='OBJECT')
    ob.parent = ao_
    mod = ob.modifiers.new('rig', 'ARMATURE'); mod.object = ao_; mod.use_vertex_groups = True
    meta = {'unit': 0.276, 'ped': list(ped), 'neck': [0, HEAD['py'], HEAD['pz']],
            'limbs': [{'hip': l['hip'], 'side': l['side'], 'jaw': l['jaw'], 'phase': l['phase']} for l in L]}
    json.dump(meta, open(os.path.join(OUT, 'crawler.json'), 'w'))
    print("CRAWLER tris", sum(len(p.vertices) - 2 for p in ob.data.polygons), "verts", len(ob.data.vertices))
    export(os.path.join(OUT, 'crawler.glb'), ob, ao_, skins=True)


for n in WANT:
    globals()[n]()
