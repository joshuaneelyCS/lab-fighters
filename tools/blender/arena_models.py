# The 3D arena's models: each card's own Meshy model, made small enough to draw live (js/arena-models.js, by tools/arena3d/embed.mjs).
#
#   Blender -b --factory-startup --python tools/blender/arena_models.py -- <source_assets dir> <out dir> [bomb star ridge crawler egg cannon battery mirror hand bear frog crayon springtail duplicator elytra octopus strider disco bulb piranha kangaroo]
#
# Runs in the background (no window). Writes <out dir>/<name>.glb for each model asked for (all of them when none is named).
# Every model follows the same rules, so the arena can stand any of them on its floor the same way (glTF axes, as three.js reads them):
#   +Y is up and the floor is y = 0; the model's front, the way it goes or faces, is -Z (up the board, toward the other side when
#   it is yours); +X is to its right. Each is in its own unit, which the game scales to board units (see SIZE in tools/arena3d/arena3d.mjs):
#     bomb     the ball's middle at the origin, its radius 1; the fuse cap up, its smile toward +Z
#     star     flat in the floor's plane, centred on the origin, blade tips 1 from the middle
#     ridge    the Sunlit Stone Rampart, its foot on the floor centred on the origin, 1 long along X; its height and depth as the model has them
#     crawler  the Acid Crawler, the owner's Meshy model (acid_crawler/emerald_venom_spider.blend) straightened and rigged by
#              tools/blender/acid_crawler.py: in its rig's own units (game: 0.276 board
#              units each), its feet on the floor under the origin, each part on a bone the game poses (crawlerPose), json: its rig
#     egg      the egg the crawler hatches out of, made by tools/blender/crawler_egg.py: the shell, 2 long, its middle at the origin, its
#              tip up, broken into pieces along its cracks (_shard), its emissive map masks; and the slime it stands in
#   and these in board units, each as big as its card's picture drew it (the picture's pixels per model unit times the game's
#   board units per picture pixel), with a <name>.json of the points the game needs:
#     cannon   the Laser Cannon, the floor point under its plinth at the origin, its barrel toward -Z (json: muzzle)
#     battery  the Lithium Battery, the floor point under its can at the origin, its bolt toward +Z (to you) (json: top)
#     mirror   the Mirror, 1 wide (the game scales it to its width): the floor point under its face at the origin, the glass
#              toward +Z (json: the glass's corners, top left first, clockwise)
#     hand     the Rubber Hand lying palm up, its palm's middle at the origin, fingers toward -Z; morph targets fist, spread,
#              wig_s and wig_c (the idle wriggle: sin and cos of its phase) (json: wrist, where the game's stretchy arm joins it)
#     bear     the Water Bear, the floor point under it at the origin, facing -Z; its colour per vertex (body, muzzle, eyes) and
#              _em, how much each vertex glows (the jelly; not its eyes)
#   and in robot units (js/avatar.js's robot is 50 tall; the game scales both alike):
#     dummy    the Sandbox's test dummy, the owner's Meshy "Josh the Lab Bot" (source_assets/dummy): the floor point under its feet
#              at the origin, 50 tall, facing -Z; in its own paint (js/arena-dummy.js, by tools/arena3d/embed.mjs, not in every match)
# Colour: the bomb keeps its paint, baked onto the smaller mesh (512 px); the cannon, battery and mirror keep theirs, shrunk, their
# lights glowing (an emissive map); the ridge is repainted to look like the owner's picture of it (pebbled pale pink sandstone, the full
# model's grooves baked in: stone_paint); the others are painted per vertex as their sprites were, with ambient occlusion baked in.
# The crawler keeps Meshy's paint (acid_crawler.py): its normals baked from the full model, its emissive map masks of where the acid glows as it fills.
import bpy, bmesh, sys, os, json, math, struct
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
WANT = argv[2:] or ['bomb', 'star', 'ridge', 'crawler', 'egg', 'cannon', 'battery', 'mirror', 'hand', 'bear', 'frog', 'crayon', 'springtail', 'duplicator', 'elytra', 'octopus', 'strider', 'disco', 'bulb', 'piranha', 'kangaroo', 'brick', 'dummy']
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


def export(path, *obs, skins=False, morph=False):
    only(*obs)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=not (skins or morph), export_yup=True,
                              export_morph=morph, export_morph_normal=morph,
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


# ---------------------------------------------------------------- the Silica Wall: the Sunlit Stone Rampart, 1 long
def ridge():
    """The Meshy "Sunlit Stone Rampart" (sandstone blocks, flagstones on top, rubble round its foot): its long way along X, its foot
    on the floor centred on the origin, 1 long; its height and depth as the model has them (the game scales it evenly, so its
    flagstones stay square). Its face with the slanting slabs looks toward -Y in the file: glTF +Z, toward you. Repainted to look
    like the owner's picture of it (source_assets/silica_wall/reference.webp): pale pink sandstone covered in small domed pebbles,
    bright on top and orange-tan in the gaps between them, orange veins, the grooves between its blocks deep (see stone_paint)."""
    bpy.ops.wm.open_mainfile(filepath=os.path.join(SRC, 'silica_wall', 'rampart.blend'), load_ui=False)
    hi = [o for o in bpy.data.objects if o.type == 'MESH'][0]
    for o in list(bpy.data.objects):
        if o is not hi: bpy.data.objects.remove(o)
    me = hi.data
    me.transform(hi.matrix_world); hi.matrix_world = Matrix.Identity(4)
    co = coords(hi); lo_, hi_ = co.min(0), co.max(0)
    mid = Vector(((lo_[0] + hi_[0]) / 2, (lo_[1] + hi_[1]) / 2, lo_[2]))
    me.transform(Matrix.Scale(1 / (hi_[0] - lo_[0]), 4) @ Matrix.Translation(-mid)); me.update()
    sc = bpy.context.scene
    ob = hi.copy(); ob.data = me.copy(); ob.name = 'ridge'; sc.collection.objects.link(ob)
    decimate(ob, 8000)
    smooth(ob)
    N = RIDGE_TEX
    ao, peb = stone_maps(hi, ob, N)
    mat = ob.material_slots[0].material
    nt = mat.node_tree
    bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    for l in list(nt.links):
        if l.to_node == bs and l.to_socket.name == 'Normal': nt.links.remove(l)
    col = nt.nodes['Image Texture']; mr = nt.nodes['Image Texture.001']
    col.image.scale(N, N); c = lin_px(col.image)
    mr.image.scale(N // 4, N // 4); m = lin_px(mr.image)
    c[..., :3] = stone_paint(c[..., :3], ao, peb)
    col.image = image('colour', c)
    mr.image = image('metal_rough', m, data=True)
    bpy.data.objects.remove(hi)
    co = coords(ob)
    print("ridge tris", sum(len(p.vertices) - 2 for p in ob.data.polygons), "RIDGE size (x, y, z):", (co.max(0) - co.min(0)).round(3).tolist())
    export(os.path.join(OUT, 'ridge.glb'), ob)


RIDGE_TEX = 1024                      # the rampart's colour map, pixels square (each pebble about 25 across)
PEBBLES = 40                          # pebbles along its length (about as big, next to its flagstones, as in the owner's picture)


def gpu(sc):
    """Cycles on the Mac's GPU (Metal) when there is one."""
    sc.render.engine = 'CYCLES'
    try:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type = 'METAL'; prefs.get_devices()
        for d in prefs.devices: d.use = True
        sc.cycles.device = 'GPU'
    except Exception as e:
        print("no GPU:", e); sc.cycles.device = 'CPU'


def stone_maps(hi, lo, n):
    """Two maps on lo's own UVs, n pixels square: the full-detail model's ambient occlusion (the grooves between its blocks and
    flagstones, which the light copy is too coarse to shade), and a field of pebbles in 3D (so they run on across the map's seams):
    R the distance to the middle of the nearest pebble, G to its edge (both in pebble widths), B that pebble's own random shade."""
    sc = bpy.context.scene
    gpu(sc)
    sc.world = sc.world or bpy.data.worlds.new("W")
    sc.world.light_settings.distance = 0.035
    bk = sc.render.bake
    bk.margin = 8; bk.margin_type = 'EXTEND'; bk.target = 'IMAGE_TEXTURES'
    keep = list(lo.data.materials)
    def target(name):
        im = bpy.data.images.new(name, n, n, alpha=False, float_buffer=True); im.colorspace_settings.name = 'Non-Color'
        m = bpy.data.materials.new(name); m.use_nodes = True
        t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = im; m.node_tree.nodes.active = t
        lo.data.materials.clear(); lo.data.materials.append(m)
        return im, m
    ao, m = target('ao')                  # the occlusion: from the full-detail model onto the light one
    bk.use_selected_to_active = True; bk.cage_extrusion = 0.012; bk.max_ray_distance = 0.04
    sc.cycles.samples = 48
    bpy.ops.object.select_all(action='DESELECT'); hi.select_set(True); lo.select_set(True); bpy.context.view_layer.objects.active = lo
    bpy.ops.object.bake(type='AO')
    peb, m = target('pebbles')            # the pebbles: a Voronoi field in the model's own space, baked as light
    t = m.node_tree; nd = t.nodes
    tc = nd.new('ShaderNodeTexCoord')
    v1 = nd.new('ShaderNodeTexVoronoi'); v1.voronoi_dimensions = '3D'; v1.feature = 'F1'
    v2 = nd.new('ShaderNodeTexVoronoi'); v2.voronoi_dimensions = '3D'; v2.feature = 'DISTANCE_TO_EDGE'
    for v in (v1, v2):
        v.inputs['Scale'].default_value = PEBBLES; v.inputs['Randomness'].default_value = 1.0
        t.links.new(tc.outputs['Object'], v.inputs['Vector'])
    sep = nd.new('ShaderNodeSeparateColor'); t.links.new(v1.outputs['Color'], sep.inputs['Color'])
    cc = nd.new('ShaderNodeCombineColor')
    t.links.new(v1.outputs['Distance'], cc.inputs['Red']); t.links.new(v2.outputs['Distance'], cc.inputs['Green']); t.links.new(sep.outputs['Red'], cc.inputs['Blue'])
    em = nd.new('ShaderNodeEmission'); t.links.new(cc.outputs['Color'], em.inputs['Color'])
    out = nd.get('Material Output') or nd.new('ShaderNodeOutputMaterial')
    t.links.new(em.outputs['Emission'], out.inputs['Surface'])
    bk.use_selected_to_active = False
    sc.cycles.samples = 4
    only(lo)
    bpy.ops.object.bake(type='EMIT')
    lo.data.materials.clear()
    for k in keep: lo.data.materials.append(k)
    return lin_px(ao)[..., 0], lin_px(peb)[..., :3]


def blur(a, r):
    """A soft blur (three box blurs, r pixels each way), edges held."""
    for ax in (0, 1):
        for _ in range(3):
            p = np.concatenate([np.repeat(a.take([0], ax), r + 1, ax), a, np.repeat(a.take([-1], ax), r, ax)], ax)
            c = np.cumsum(p, ax)
            a = (c.take(range(2 * r + 1, c.shape[ax]), ax) - c.take(range(0, c.shape[ax] - 2 * r - 1), ax)) / (2 * r + 1)
    return a


_M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])
_WP = np.array([0.95047, 1.0, 1.08883])


def to_lab(srgb):
    xyz = srgb_to_lin(np.clip(srgb, 0, 1)) @ _M.T / _WP
    f = np.where(xyz > 216 / 24389, np.cbrt(xyz), (24389 / 27 * xyz + 16) / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)


def from_lab(lab):
    fy = (lab[..., 0] + 16) / 116; fx = fy + lab[..., 1] / 500; fz = fy - lab[..., 2] / 200
    f = np.stack([fx, fy, fz], -1)
    xyz = np.where(f ** 3 > 216 / 24389, f ** 3, (116 * f - 16) / (24389 / 27)) * _WP
    lin = np.clip(xyz @ np.linalg.inv(_M).T, 0, 1)
    return np.where(lin <= 0.0031308, 12.92 * lin, 1.055 * lin ** (1 / 2.4) - 0.055)


def smoothstep(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def stone_paint(srgb, ao, peb):
    """The rampart's paint (display values) made the owner's picture's sandstone: its own veins and cracks kept and sharpened, the
    full model's grooves shaded in, a pebble on every bit of it (a bright middle, a dark orange-tan rim), and its colour moved from
    tan to the picture's pale pink. Tuned by measuring the wall in the arena against the top of the wall in the picture (Lab):
    lightness about 84 in the middle, chroma about 17 to 20, hue about 46 (the paint as Meshy made it came out hue 60, chroma 34
    and flat there, looking like orange clay)."""
    lab = to_lab(srgb)
    L, A, B = lab[..., 0], lab[..., 1], lab[..., 2]
    base = blur(L, 6)
    L = base + (L - base) * 1.6 + 6                                  # its own veins and cracks sharper, and all of it paler
    f1, edge, rnd = peb[..., 0], peb[..., 1], peb[..., 2]
    rim = 1 - smoothstep(0.0, 0.14, edge)                            # the gap round each pebble
    dome = 1 - smoothstep(0.0, 0.75, f1)                             # each pebble's rounded top, brightest in its middle
    L = L + 11 * dome - 24 * rim + 8 * (rnd - 0.5)
    L = L * (1 - 0.7 * (1 - np.clip(ao, 0, 1)) ** 1.2)               # the grooves between its blocks and flagstones
    ch = np.hypot(A, B); hue = np.arctan2(B, A)
    vein = smoothstep(22, 32, blur(ch, 1))                           # its orange veins: the paint's most coloured streaks
    L = L - 6 * vein
    hue = hue + math.radians(-14) * (1 - vein)                       # the stone toward pink (the arena's warm light adds some yellow back); the veins stay orange
    ch = ch * 0.6 * (1 + 0.9 * rim - 0.25 * dome) + 12 * vein        # calmer (the arena raises every colour by POP), the rims orange-tan, the tops paler
    return from_lab(np.stack([np.clip(L, 0, 100), ch * np.cos(hue), ch * np.sin(hue)], -1))


# ---------------------------------------------------------------- the Acid Crawler: its rigged mesh, light, on bones
def crawler():   # made by tools/blender/acid_crawler.py from the Meshy model, in a Blender run of its own (it opens the model and bakes its own maps)
    import subprocess
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run([bpy.app.binary_path, '-b', '--factory-startup', '--python', os.path.join(here, 'acid_crawler.py'), '--', OUT,
                    '--src', os.path.join(SRC, 'acid_crawler/emerald_venom_spider.blend')], check=True)


def egg():       # made by tools/blender/crawler_egg.py, in a Blender run of its own
    import subprocess
    here = os.path.dirname(os.path.abspath(__file__))
    subprocess.run([bpy.app.binary_path, '-b', '--factory-startup', '--python', os.path.join(here, 'crawler_egg.py'), '--', OUT], check=True)


# ---------------------------------------------------------------- the Meshy models in their own paint: cannon, battery, mirror
def lin_px(img):
    px = np.empty(img.size[0] * img.size[1] * 4, np.float32); img.pixels.foreach_get(px)
    return px.reshape(img.size[1], img.size[0], 4)


def image(name, px, data=False):
    h, w = px.shape[:2]
    im = bpy.data.images.new(name, w, h, alpha=False)
    if data: im.colorspace_settings.name = 'Non-Color'
    im.pixels.foreach_set(np.ascontiguousarray(px, np.float32).ravel())
    im.pack()
    return im


def meshy(path, place, tris, tex, emit=None, glow=1.0, glass=None):
    """A Meshy .blend made light: place(co) gives the matrix that puts it on the floor in board units (and the points the game
    needs), it is cut to tris triangles, its colour map shrunk to tex pixels and its roughness/metal map to half that; its normal
    map is left off (too fine to see at the size it is drawn). emit(rgb) 0..1: where it glows, in its own colour. glass(rough,
    metal) 0..1: where it is made a little metallic, to catch the arena's light (the mirror's glass)."""
    bpy.ops.wm.open_mainfile(filepath=path, load_ui=False)
    ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
    for o in list(bpy.data.objects):
        if o is not ob: bpy.data.objects.remove(o)
    me = ob.data
    me.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4)
    M, info = place(coords(ob))
    me.transform(M); me.update()
    decimate(ob, tris)
    smooth(ob)
    nt = ob.material_slots[0].material.node_tree
    bs = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    for l in list(nt.links):
        if l.to_node == bs and l.to_socket.name == 'Normal': nt.links.remove(l)
    col = nt.nodes['Image Texture']; mr = nt.nodes['Image Texture.001']
    col.image.scale(tex, tex); c = lin_px(col.image)
    mr.image.scale(tex // 2, tex // 2); m = lin_px(mr.image)
    col.image = image('colour', c)
    if glass is not None:
        g = glass(m[..., 1], m[..., 2])
        m[..., 2] = np.maximum(m[..., 2], g)
        m[..., 1] = m[..., 1] * (1 - 0.4 * g)
    mr.image = image('metal_rough', m, data=True)
    if emit is not None:
        k = emit(srgb_to_lin(c[..., :3]))[..., None]
        e = np.concatenate([c[..., :3] * k, np.ones_like(k)], -1)
        et = nt.nodes.new('ShaderNodeTexImage'); et.image = image('glow', e)
        nt.links.new(et.outputs['Color'], bs.inputs['Emission Color'])
        bs.inputs['Emission Strength'].default_value = glow
    print(ob.name, "tris", sum(len(p.vertices) - 2 for p in me.polygons), "info", info)
    return ob, info


def ramp(v, a, b):
    return np.clip((v - a) / (b - a), 0, 1)


def cannon():
    UNIT = 64 * 0.42                                     # tools/blender/laser_cannon.py's 64 px a unit, the game's 0.42 board units a px
    def place(co):
        lo_, hi_ = co.min(0), co.max(0)
        base = co[co[:, 2] < lo_[2] + 0.1 * (hi_[2] - lo_[2])]   # the plinth it stands on
        foot = Vector(((base[:, 0].min() + base[:, 0].max()) / 2, (base[:, 1].min() + base[:, 1].max()) / 2, lo_[2]))
        tip = co[co[:, 0] < lo_[0] + 0.03]               # the muzzle: the barrel's far end (least x), the middle of its last slice
        muz = Vector((lo_[0], (tip[:, 1].min() + tip[:, 1].max()) / 2, (tip[:, 2].min() + tip[:, 2].max()) / 2))
        M = Matrix.Scale(UNIT, 4) @ Matrix.Rotation(-math.pi / 2, 4, 'Z') @ Matrix.Translation(-foot)   # its barrel from -X to +Y (glTF -Z)
        return M, {"muzzle": [round(v, 3) for v in (M @ muz)]}
    def emit(rgb):                                       # its red lights, as laser_cannon.py lights them
        return ramp(rgb[..., 0] - np.maximum(rgb[..., 1], rgb[..., 2]), 0.18, 0.45)
    ob, info = meshy(os.path.join(SRC, 'laser', 'Meshy_AI_Crimson_Photon_Cannon_20261212_texture.blend'), place, 4000, 512, emit, 2.0)
    info["muzzle"] = [info["muzzle"][0], info["muzzle"][2], -info["muzzle"][1]]   # in glTF's axes
    json.dump(info, open(os.path.join(OUT, 'cannon.json'), 'w'))
    export(os.path.join(OUT, 'cannon.glb'), ob)


def battery():
    UNIT = 144 * 0.1319                                  # tools/blender/thunder_battery.py at 144 px a unit, the game's 0.1319 a px
    def place(co):
        lo_, hi_ = co.min(0), co.max(0)
        base = co[co[:, 2] < lo_[2] + 0.05 * (hi_[2] - lo_[2])]   # the foot of the can
        foot = Vector(((base[:, 0].min() + base[:, 0].max()) / 2, (base[:, 1].min() + base[:, 1].max()) / 2, lo_[2]))
        M = Matrix.Scale(UNIT, 4) @ Matrix.Rotation(math.radians(18), 4, 'Z') @ Matrix.Translation(-foot)   # its bolt toward -Y (glTF +Z, you)
        return M, {"top": round((hi_[2] - lo_[2]) * UNIT, 3)}
    def emit(rgb):                                       # its yellow bolt, as thunder_battery.py lights it
        return ramp(np.minimum(rgb[..., 0], rgb[..., 1]) - rgb[..., 2], 0.25, 0.5)
    ob, info = meshy(os.path.join(SRC, 'lithium', 'Meshy_AI_Thunder_Battery_20261212_texture.blend'), place, 3000, 512, emit, 1.2)
    json.dump(info, open(os.path.join(OUT, 'battery.json'), 'w'))
    export(os.path.join(OUT, 'battery.glb'), ob)


def mirror():
    def place(co):
        lo_, hi_ = co.min(0), co.max(0)
        me = bpy.data.objects[0].data
        nP = len(me.polygons)
        cen = np.empty(nP * 3, np.float32); me.polygons.foreach_get("center", cen); cen = cen.reshape(-1, 3)
        nor = np.empty(nP * 3, np.float32); me.polygons.foreach_get("normal", nor); nor = nor.reshape(-1, 3)
        mid = (lo_ + hi_) / 2                            # as tools/blender/industrial_mirror.py finds them: the glass facing -Y,
        face = (nor[:, 1] < -0.9) & (np.abs(cen[:, 0] - mid[0]) < 0.35 * (hi_[0] - lo_[0])) & (np.abs(cen[:, 2] - mid[2]) < 0.3 * (hi_[2] - lo_[2]))
        fy = float(np.median(cen[face, 1]))
        gl = cen[(nor[:, 1] < -0.9) & (np.abs(cen[:, 1] - fy) < 0.005)]
        gx0, gx1 = np.percentile(gl[:, 0], [1, 99]); gz0, gz1 = np.percentile(gl[:, 2], [1, 99])
        band = co[np.abs(co[:, 2] - mid[2]) < 0.3 * (hi_[2] - lo_[2])]   # the frame at the glass's height: its width is the mirror's
        W = float(band[:, 0].max() - band[:, 0].min())
        foot = Vector(((band[:, 0].min() + band[:, 0].max()) / 2, fy, lo_[2]))
        M = Matrix.Scale(1 / W, 4) @ Matrix.Translation(-foot)
        g = [M @ Vector((x, fy, z)) for x, z in ((gx0, gz1), (gx1, gz1), (gx1, gz0), (gx0, gz0))]
        return M, {"glass": [[round(v.x, 4), round(v.z, 4), round(-v.y, 4)] for v in g], "top": round((hi_[2] - lo_[2]) / W, 4)}
    def glass(rough, metal):                             # the glass: where the paint says very smooth and not metal
        return 0.45 * ramp(-rough, -0.16, -0.11) * (metal < 0.5)
    ob, info = meshy(os.path.join(SRC, 'mirror', 'model', 'industrial_mirror.blend'), place, 4000, 512, glass=glass)
    json.dump(info, open(os.path.join(OUT, 'mirror.json'), 'w'))
    export(os.path.join(OUT, 'mirror.glb'), ob)


# ---------------------------------------------------------------- the Rubber Hand: orange rubber, its fingers bending as rubber_hand.py bends them
def hand():
    sc = reset()
    ZCUT = 23.6                                          # the rod below this is the game's own stretchy arm
    PALM, WRIST = np.array((0.3, -2.6, 35.2)), np.array((0.28, 0.12, 23.6))
    UNIT = 1.55                                          # the game's HS: board units a model unit
    FIST, THUMB = 4.0, 2.6
    bpy.ops.wm.stl_import(filepath=os.path.join(SRC, 'rubber_hand', 'rubber_hand_meshy.stl'))
    ob = bpy.context.selected_objects[0]; ob.name = 'hand'
    bake_transform(ob)
    me = ob.data
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < ZCUT], context='VERTS')
    bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=0)
    bm.to_mesh(me); bm.free()
    full = coords(ob).astype(np.float64)
    x, y, z = full.T
    def axis(sel, lo, hi, key):                          # a digit's axis: from the middle of a slice across its base to its tip cap
        P = full[sel]; k = P @ np.array(key)
        base = P[(k > lo) & (k < hi)].mean(0); cap = P[k > k.max() - 1.2].mean(0)
        u = (cap - base) / np.linalg.norm(cap - base)
        return base, u, cap + u * 1.1
    digits = []
    for name, x0, x1, zs, kz in [("index", -7.6, -2.45, 43.0, 40.6), ("middle", -2.1, 3.0, 43.6, 40.9),
                                  ("ring", 3.4, 8.05, 43.4, 40.7), ("pinky", 8.3, 12.6, 41.6, 39.3)]:
        key = (0.45, 0, 0.9) if name == "pinky" else (0, 0, 1)
        sel = (x > x0) & (x < x1) & (z > zs - 0.5)
        lo = (full[sel] @ np.array(key)).min()
        c, u, tip = axis(sel, lo, lo + 1.4, key)
        B = c + u * (kz - c[2]) / u[2]
        digits.append(dict(name=name, B=B, u=u, L=float((tip - B) @ u), rad=2.9))
    sel = (x < -7.7) & (z > 31.5) & (z < 41.5)
    c, u, tip = axis(sel, 7.7, 8.6, (-1, 0, 0))
    B = c + u * (-6.2 - c[0]) / u[0]
    digits.append(dict(name="thumb", B=B, u=u, L=float((tip - B) @ u), rad=3.1))
    Lmid = digits[1]["L"]
    def perp(v, u):
        v = np.array(v, float); v = v - (v @ u) * u; return v / np.linalg.norm(v)
    for d in digits:
        d["n"] = perp((0.55, -1, 0) if d["name"] == "thumb" else (0, -1, 0), d["u"])
        d["lat"] = perp((1, 0, 0), d["u"])
    decimate(ob, 4000)
    smooth(ob)
    co0 = coords(ob).astype(np.float64); n = len(co0)
    best = np.full(n, -1); bestd = np.full(n, 1e9); sv = np.zeros(n)
    for j, d in enumerate(digits):
        r = co0 - d["B"]; s_ = r @ d["u"]; pp = np.linalg.norm(r - np.outer(s_, d["u"]), axis=1)
        ok = (s_ > -0.3) & (pp < d["rad"] + 1.2) & (pp < bestd)
        best[ok] = j; bestd[ok] = pp[ok]; sv[ok] = s_[ok]
    wt = np.zeros(n)
    for j, d in enumerate(digits):
        m = best == j
        wt[m] = np.clip((d["rad"] + 1.2 - bestd[m]) / 1.7, 0, 1) * np.clip((sv[m] + 0.3) / 0.8, 0, 1)
    def bend(P, d, ang, nv):
        if abs(ang) < 1e-6: return P
        k = ang / d["L"]; R = 1 / k
        r = P - d["B"]; s_ = np.maximum(r @ d["u"], 0); w = r @ nv
        side = r - np.outer(r @ d["u"], d["u"]) - np.outer(w, nv)
        phi = s_ * k; C = d["B"] + R * nv
        out = C + (R - w)[:, None] * (-np.cos(phi)[:, None] * nv + np.sin(phi)[:, None] * d["u"]) + side
        out[(r @ d["u"]) < 0] = P[(r @ d["u"]) < 0]
        return out
    def posed(curls, waves=None):
        co = co0.copy()
        for j, d in enumerate(digits):
            m = best == j
            if not m.any(): continue
            b = co0[m]
            if waves and waves[j]: b = bend(b, d, waves[j], d["lat"])
            b = bend(b, d, curls[j] * (THUMB if d["name"] == "thumb" else FIST * d["L"] / Lmid), d["n"])
            co[m] = co0[m] + (b - co0[m]) * wt[m][:, None]
        return co
    # lying palm up: fingers (+Z) to +Y (glTF -Z), the palm (-Y) up; the palm's middle at the origin; in board units
    M = np.array(Matrix.Rotation(-math.pi / 2, 4, 'X'))[:3, :3] * UNIT
    put = lambda co: (co - PALM) @ M.T
    set_coords(ob, put(co0))
    ao = bake_ao(ob, 6.0)
    paint(ob, np.outer(0.35 + 0.65 * ao, (0.97, 0.58, 0.12)))
    vertex_material(ob, 0.34, name='rubber')
    only(ob)
    ob.shape_key_add(name='Basis')
    shapes = {'fist': posed([1.0] * 5), 'spread': posed([-0.16] * 5),
              'wig_s': posed([0.0] * 5, [0.26 * math.cos(0.9 * j) for j in range(4)] + [0.14 * math.cos(1.4)]),
              'wig_c': posed([0.0] * 5, [-0.26 * math.sin(0.9 * j) for j in range(4)] + [0.14 * math.sin(1.4)])}
    for k, co in shapes.items():
        sk = ob.shape_key_add(name=k)
        sk.data.foreach_set("co", np.ascontiguousarray(put(co), np.float32).ravel())
    w = put(WRIST[None])[0]
    json.dump({"wrist": [round(float(w[0]), 3), round(float(w[2]), 3), round(float(-w[1]), 3)]}, open(os.path.join(OUT, 'hand.json'), 'w'))
    print("HAND verts", n, "wrist", w.round(2))
    export(os.path.join(OUT, 'hand.glb'), ob, morph=True)


# ---------------------------------------------------------------- the Water Bear: light blue water jelly, its face painted in
def bear():
    sc = reset()
    bpy.ops.wm.stl_import(filepath=os.path.join(SRC, 'water_bearer', 'water_bearer_meshy.stl'))
    ob = bpy.context.selected_objects[0]; ob.name = 'bear'
    bake_transform(ob)
    co = coords(ob)
    lo_, hi_ = co.min(0), co.max(0)
    foot = np.array(((lo_[0] + hi_[0]) / 2, (lo_[1] + hi_[1]) / 2, lo_[2]))
    R = float(np.sqrt(((co[:, :2] - foot[:2]) ** 2).sum(1)).max()); HT = float(hi_[2] - lo_[2])
    el = math.radians(46)                                # tools/blender/water_bearer.py's frame: 128 px across SPAN units, 0.34 board units a px
    SPAN = 2 * max(R * 1.06, (R * math.sin(el) + HT * math.cos(el)) * 0.62)
    UNIT = 128 * 0.34 / SPAN
    decimate(ob, 6000)
    smooth(ob)
    loc = coords(ob)
    EYES = [(-10.0, 27.5, 2.5, 3.2), (5.3, 26.5, 2.5, 3.1)]   # its face, as water_bearer.py paints it
    MUZZLE, NOSE, FRONT = (-2.8, 22.3, 6.0, 4.8), (-3.0, 24.1, 2.5, 1.7), -24.0
    def ell(e, grow=1.0, soft=0.14):
        k = np.sqrt(((loc[:, 0] - e[0]) / (e[2] * grow)) ** 2 + ((loc[:, 2] - e[1]) / (e[3] * grow)) ** 2)
        return np.clip((1 + soft - k) / (2 * soft), 0, 1) * (loc[:, 1] < FRONT)
    eye = np.maximum.reduce([ell(e, 1.2) for e in EYES])
    glint = np.maximum.reduce([ell((e[0] - 1.0, e[1] + 1.5, 0.85, 0.95), soft=0.3) for e in EYES])
    nose = ell(NOSE); muz = ell(MUZZLE) * (1 - nose); dark = np.maximum(eye, nose)
    body, pale, ink = np.array((0.22, 0.63, 1.0)), np.array((0.94, 0.99, 1.0)), np.array((0.05, 0.1, 0.23))
    rgb = body + (pale - body) * muz[:, None]
    rgb = rgb + (ink - rgb) * dark[:, None]
    rgb = rgb + (1 - rgb) * glint[:, None]
    M = np.array(Matrix.Rotation(math.pi, 4, 'Z'))[:3, :3] * UNIT   # facing -Y in the file: turned to face +Y (glTF -Z)
    set_coords(ob, (loc - foot) @ M.T)
    paint(ob, rgb)
    em = (1 - dark) * (1 - 0.4 * muz) * (1 - glint)      # how much it glows: the jelly, not its eyes or nose
    a = ob.data.attributes.new("_em", 'FLOAT', 'POINT'); a.data.foreach_set("value", em.astype(np.float32))
    vertex_material(ob, 0.16, name='jelly')
    json.dump({"height": round(HT * UNIT, 3), "unit": round(UNIT, 4)}, open(os.path.join(OUT, 'bear.json'), 'w'))
    print("BEAR verts", len(loc), "unit", round(UNIT, 4), "height", round(HT * UNIT, 2))
    export(os.path.join(OUT, 'bear.glb'), ob)


# ---------------------------------------------------------------- the Croaker: the owner's Meshy "Amethyst Hopper", its jaw dropping for its tongue
def frog():
    """The Croaker (the 'frog' card): the owner's Meshy frog in its own paint, made light. Two morph targets the game poses: gape,
    its lower jaw dropping about a hinge at the corners of its mouth (its tongue comes out between its lips), and gulp, its throat
    swelling as it swallows. _lip: how much of each vertex is the band between its lips that stretches open as it gapes (the arena
    darkens it into the inside of its mouth). json: mouth (where its tongue leaves its lips, glTF axes), its height, the lip's height."""
    UNIT = 18.0                                          # board units a model unit: about 21 tall and 34 across its splayed feet
    LIP = 0.15                                           # the lip line's height in the file (its feet at -0.575); its face toward -Y there
    def place(co):
        lo_, hi_ = co.min(0), co.max(0)
        foot = Vector(((lo_[0] + hi_[0]) / 2, (lo_[1] + hi_[1]) / 2, lo_[2]))
        M = Matrix.Scale(UNIT, 4) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Translation(-foot)   # its face from -Y to +Y (glTF -Z)
        fy = float(co[(np.abs(co[:, 0]) < 0.03) & (np.abs(co[:, 2] - LIP) < 0.02)][:, 1].min())
        return M, {"mouth": list(M @ Vector((0, fy, LIP))), "height": round(float(hi_[2] - lo_[2]) * UNIT, 3), "lip": round(float(LIP - lo_[2]) * UNIT, 3)}
    ob, info = meshy(os.path.join(SRC, 'croaker', 'Meshy_AI_Amethyst_Hopper_20261218_texture.blend'), place, 7000, 512)
    me = ob.data
    co = coords(ob).astype(np.float64); n = len(co)
    nrm = np.empty(n * 3, np.float32); me.vertices.foreach_get("normal", nrm); nrm = nrm.reshape(-1, 3)
    x, y, z = co[:, 0], co[:, 1], co[:, 2]
    lz, my = info["lip"], info["mouth"][1]               # the lip line's height, the mouth's front (+Y, board units)
    hy, hz = my - 5.4, lz                                # the jaw's hinge: back at the corners of its mouth
    wl = 1 - ramp(z, lz - 0.7, lz + 0.1)                 # below the lip line (its upper lip stays put)...
    wx = 1 - ramp(np.abs(x), 6.5, 8.6)                   # ...across the head, not its arms...
    wy = ramp(y, hy, hy + 3.0)                           # ...in front of the hinge...
    wj = wl * wx * wy * ramp(z, 7.0, 9.2)                # ...and above the throat, where it joins the belly
    th = math.radians(30)                                # how far the jaw drops, open wide
    dy, dz = y - hy, z - hz
    gape = co.copy()
    gape[:, 1] = hy + dy * math.cos(th) + dz * math.sin(th)
    gape[:, 2] = hz - dy * math.sin(th) + dz * math.cos(th)
    gape = co + (gape - co) * wj[:, None]
    lip = np.clip(4 * wl * (1 - wl), 0, 1) * wx * wy * (z > 9.5)   # the band that stretches between the lips
    wg = np.exp(-((z - 7.6) / 2.4) ** 2) * ramp(y, 1.0, 5.0) * (1 - ramp(np.abs(x), 4.0, 7.5))   # its throat, under its chin
    gulp = co + nrm * (2.0 * wg)[:, None]
    a = me.attributes.new("_lip", 'FLOAT', 'POINT'); a.data.foreach_set("value", lip.astype(np.float32))
    only(ob)
    ob.shape_key_add(name='Basis')
    for k, c in {'gape': gape, 'gulp': gulp}.items():
        sk = ob.shape_key_add(name=k)
        sk.data.foreach_set("co", np.ascontiguousarray(c, np.float32).ravel())
    m = info["mouth"]
    json.dump({"mouth": [round(m[0], 3), round(m[2], 3), round(-m[1], 3)], "height": info["height"], "lip": lz, "unit": UNIT}, open(os.path.join(OUT, 'frog.json'), 'w'))
    print("FROG verts", n, "jaw", int((wj > 0.5).sum()), "lip band", int((lip > 0.5).sum()), "throat", int((wg > 0.5).sum()), "info", info)
    export(os.path.join(OUT, 'frog.glb'), ob, morph=True)


def springtail():
    """The Springtail (the 'springtail' card): the owner's Meshy springtail (2026-12-21) in its own paint, made light. One unit is the radius of the ball
    it curls into; it stands level, facing glTF +X, the middle of its round body at the origin. _part: 0 its body, 1 its forked tail, 2 and 3 its feelers
    (left, right), which tools/arena3d/springtail.mjs takes apart so each can move, and it curls the body itself. json: where each of them joins it."""
    K, MID, NOSE = 1 / 0.28, Vector((0.003, 0.03, 0.036)), math.radians(14)
    M = Matrix.Scale(K, 4) @ Matrix.Rotation(math.pi / 2, 4, 'Z') @ Matrix.Rotation(NOSE, 4, 'X') @ Matrix.Translation(-MID)   # (its face is toward -Y in the file, looking up a little)
    ob, info = meshy(os.path.join(SRC, 'springtail', 'springtail.blend'), lambda co: (M, {}), 9000, 512)
    bm = bmesh.new(); bm.from_mesh(ob.data); seen = set()      # the tips of its tail's claws come loose where the model is thinnest: such crumbs are left out
    for v in list(bm.verts):
        if v in seen: continue
        isle, todo = {v}, [v]
        while todo:
            for e in todo.pop().link_edges:
                for w in e.verts:
                    if w not in isle: isle.add(w); todo.append(w)
        seen |= isle
        if len(isle) < 40 and sum(w.co.z for w in isle) / len(isle) < -1.5: bmesh.ops.delete(bm, geom=list(isle), context='VERTS')
    bm.to_mesh(ob.data); bm.free()
    me = ob.data; inv = np.array(M.inverted()); co = coords(ob).astype(np.float64); co = co @ inv[:3, :3].T + inv[:3, 3]   # back where they are in the file
    part = np.zeros(len(co))
    TB, TD = np.array([0.003, 0.25, -0.285]), np.array([0, 0.27, -0.45]); TD = TD / np.linalg.norm(TD)
    a = (co - TB) @ TD; part[(a > 0.0) & (np.linalg.norm(co - TB - a[:, None] * TD, axis=1) < 0.16)] = 1
    FEEL = {2: [(-0.18, -0.45, 0.27), (-0.34, -0.40, 0.40), (-0.51, -0.34, 0.43), (-0.68, -0.28, 0.36), (-0.95, -0.22, 0.24)], 3: [(0.13, -0.47, 0.29), (0.27, -0.50, 0.53), (0.55, -0.51, 0.69), (0.95, -0.44, 0.77)]}
    for k, P in FEEL.items():
        P = np.array(P); d = np.full(len(co), 9.0)
        for p, q in zip(P[:-1], P[1:]):
            u = np.clip((co - p) @ (q - p) / ((q - p) @ (q - p)), 0, 1); d = np.minimum(d, np.linalg.norm(co - p - u[:, None] * (q - p), axis=1))
        out = P[1] - P[0]; part[(d < 0.12) & ((co - P[0]) @ out / np.linalg.norm(out) > 0.0)] = k
    at = me.attributes.new("_part", 'FLOAT', 'POINT'); at.data.foreach_set("value", part.astype(np.float32))
    def gl(p): q = M @ Vector(p); return [round(q.x, 3), round(q.z, 3), round(-q.y, 3)]
    print("parts", [int((part == k).sum()) for k in range(4)])
    json.dump({"tail": gl(TB), "feel": [gl(FEEL[2][0]), gl(FEEL[3][0])]}, open(os.path.join(OUT, 'springtail.json'), 'w'))
    export(os.path.join(OUT, 'springtail.glb'), ob)


def crayon():
    """The Flaming Crayon (the 'crayon' card): the owner's Meshy crayon (2026-12-21) in its own paint, made light. One unit is its radius;
    the middle of its tip's end is at the origin, and it stands up from there (glTF +Y), 11 long."""
    def place(co):
        lo_, hi_ = co.min(0), co.max(0); k = 2 / (hi_[1] - lo_[1])
        M = Matrix.Scale(k, 4) @ Matrix.Rotation(-math.pi / 2, 4, 'Y') @ Matrix.Translation(-Vector((lo_[0], (lo_[1] + hi_[1]) / 2, (lo_[2] + hi_[2]) / 2)))   # its tip from -X to the floor, its body up
        return M, {"long": round(float(hi_[0] - lo_[0]) * k, 3)}
    ob, info = meshy(os.path.join(SRC, 'crayon', 'crayon.blend'), place, 5000, 512)
    json.dump(info, open(os.path.join(OUT, 'crayon.json'), 'w'))
    export(os.path.join(OUT, 'crayon.glb'), ob)


def duplicator():
    """The Duplicator (the 'duplicator' card): the owner's Meshy device (2026-12-21) in its own paint, set right as they asked: the
    hologram stood along its back edge, one of its four top knobs was missing and another cut off by it. Its front right quarter is whole,
    so all four are that one, mirrored both ways: four matching corners, a front on both sides, and the slot of light it stood behind now runs
    along the middle. The hologram's own picture is kept (duplicator_pane.webp) and stands in that slot, drawn by tools/arena3d/duplicator.mjs.
    One unit is the hologram's width; the floor point under the middle is the origin."""
    path = os.path.join(SRC, 'duplicator', 'duplicator.blend')
    bpy.ops.wm.open_mainfile(filepath=path, load_ui=False)
    ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
    co = coords(ob); lo_, hi_ = co.min(0), co.max(0)
    pane = co[co[:, 2] > 0]; px0, px1 = pane[:, 0].min(), pane[:, 0].max(); py0 = pane[:, 1].min(); W = float(px1 - px0)
    body = co[(co[:, 1] < py0 - 0.02)]; top = float(np.percentile(body[np.abs(body[:, 0]) < 0.3][:, 2], 99.5)); cx = float((lo_[0] + hi_[0]) / 2)
    knob = float(body[:, 2].max())
    # its hologram, straight on, as Meshy painted it
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 8; sc.cycles.device = 'CPU'; sc.view_settings.view_transform = 'Standard'
    m0 = ob.material_slots[0].material; nt = m0.node_tree; out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); col = nt.nodes['Image Texture']; keep = out.inputs[0].links[0].from_socket
    em = nt.nodes.new('ShaderNodeEmission'); nt.links.new(col.outputs[0], em.inputs[0]); nt.links.new(em.outputs[0], out.inputs[0])
    cam = bpy.data.cameras.new('c'); cam.type = 'ORTHO'; H = float(hi_[2]) - knob; cam.ortho_scale = max(W, H) * 0.99
    c = bpy.data.objects.new('c', cam); sc.collection.objects.link(c); sc.camera = c; c.location = ((px0 + px1) / 2, -5, knob + H / 2); c.rotation_euler = (math.pi / 2, 0, 0)
    sc.render.resolution_x = 512; sc.render.resolution_y = int(round(512 * H / W)); sc.render.image_settings.file_format = 'WEBP'; sc.render.image_settings.quality = 88
    sc.render.filepath = os.path.join(OUT, 'duplicator_pane.webp'); bpy.ops.render.render(write_still=True)
    nt.links.new(keep, out.inputs[0]); nt.nodes.remove(em)
    # its front right quarter, four times
    def place(co):
        me = ob2().data; bm = bmesh.new(); bm.from_mesh(me)
        for at, no in (((cx, 0, 0), (-1, 0, 0)), ((0, 0, 0), (0, 1, 0))):
            bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=at, plane_no=no, clear_outer=True)
        bm.to_mesh(me); bm.free(); me.update()
        return Matrix.Scale(1 / W, 4) @ Matrix.Translation(-Vector((cx, 0, float(lo_[2])))), {"slot": round((top - float(lo_[2])) / W, 4), "tall": round((float(hi_[2]) - float(lo_[2])) / W, 4), "base": [round(float(hi_[0] - lo_[0]) / W, 4), round(-2 * float(lo_[1]) / W, 4)]}
    ob2 = lambda: [o for o in bpy.data.objects if o.type == 'MESH'][0]
    ob, info = meshy(path, place, 3400, 768, lambda rgb: ramp(np.minimum(rgb[..., 1], rgb[..., 2]) - rgb[..., 0], 0.12, 0.5), 2.0)
    bm = bmesh.new(); bm.from_mesh(ob.data)
    for v in bm.verts:                                   # its cut edges exactly on the middle lines
        if v.co.x < 2e-3: v.co.x = 0
        if v.co.y > -2e-3: v.co.y = 0
    for ax in (0, 1):
        g = bmesh.ops.duplicate(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:])['geom']
        for v in g:
            if isinstance(v, bmesh.types.BMVert): v.co[ax] = -v.co[ax]
        bmesh.ops.reverse_faces(bm, faces=[f for f in g if isinstance(f, bmesh.types.BMFace)])
        bmesh.ops.remove_doubles(bm, verts=[v for v in bm.verts if abs(v.co[ax]) < 1e-6], dist=2e-4)
    bm.to_mesh(ob.data); bm.free(); smooth(ob); ob.data.update()
    json.dump(info, open(os.path.join(OUT, 'duplicator.json'), 'w'))
    export(os.path.join(OUT, 'duplicator.glb'), ob)


def elytra():
    """The Elytra Shield (the 'elytra' card): the owner's Meshy scarab (Gilded Cyber Scarab, 2026-12-22) in its own paint, made light. One unit is half
    its width across the wings; the floor under the middle of its body is the origin, its single front leg toward glTF +Z (you). _part: 0 its body and legs,
    1 and 2 its left and right wing (-X, +X), cut off at the hinge, which tools/arena3d/elytra.mjs moves. json: the hinges, and the hollow in its crown its core glows in."""
    def place(co):
        lo_, hi_ = co.min(0), co.max(0); crown = co[(co[:, 2] > 0.02) & (np.abs(co[:, 0]) < 0.24)]
        cx, cy = float((crown[:, 0].min() + crown[:, 0].max()) / 2), float((crown[:, 1].min() + crown[:, 1].max()) / 2); k = 2 / float(hi_[0] - lo_[0])
        mid = co[(np.hypot(co[:, 0] - cx, co[:, 1] - cy) < 0.05) & (co[:, 2] > -0.25)]
        return Matrix.Scale(k, 4) @ Matrix.Translation(-Vector((cx, cy, float(lo_[2])))), {"k": k, "o": [cx, cy, float(lo_[2])], "crown": float(crown[:, 2].max()), "pit": float(mid[:, 2].min())}
    ob, info = meshy(os.path.join(SRC, 'elytra', 'elytra.blend'), place, 9000, 768)
    me = ob.data; k, o = info["k"], np.array(info["o"]); co = coords(ob).astype(np.float64) / k + o   # back as they are in the file
    HX, HY, HZ = 0.42, -0.01, 0.015                      # the knuckle it turns on
    X, Z = np.abs(co[:, 0]), co[:, 2]
    wing = (Z > np.maximum(-0.027, -0.027 + (X - 0.42) * 0.3)) & (X > 0.34 - (Z + 0.027) * 0.4); part = np.where(wing, np.where(co[:, 0] < 0, 1, 2), 0)
    at = me.attributes.new("_part", 'FLOAT', 'POINT'); at.data.foreach_set("value", part.astype(np.float32))
    gl = lambda p: [round((p[0] - o[0]) * k, 4), round((p[2] - o[2]) * k, 4), round(-(p[1] - o[1]) * k, 4)]
    print("parts", [int((part == q).sum()) for q in range(3)])
    json.dump({"hinge": [gl((-HX, HY, HZ)), gl((HX, HY, HZ))], "crown": gl((o[0], o[1], info["crown"])), "pit": gl((o[0], o[1], info["pit"])), "tall": gl((0, 0, float(co[:, 2].max())))[1]}, open(os.path.join(OUT, 'elytra.json'), 'w'))
    export(os.path.join(OUT, 'elytra.glb'), ob)


def octopus():
    """The Mimic Octopus (the 'octo' card): the owner's Meshy octopus, Squiggles (2026-12-22), in its own paint, made light. One unit is the file's own
    (it is 1.83 across, arms and all); it stands on the floor at the origin, facing glTF +X. It comes as one solid skin, so here each arm is found: _part is 0 for
    its body and 1 to 9 for its arms (1 the one in front, with fingers: the one it grabs with), _along how far along its arm a point is (0 where it leaves
    the body, 1 its tip). json: the middle line of each arm, its mouth and its head, which tools/arena3d/octo.mjs hangs its bones on."""
    def place(co):
        return Matrix.Rotation(math.pi / 2, 4, 'Z') @ Matrix.Translation(Vector((0, 0, -float(co[:, 2].min())))), {}   # (its face is toward -Y in the file)
    ob, info = meshy(os.path.join(SRC, 'octopus', 'octopus.blend'), place, 13000, 768)
    me = ob.data; co = coords(ob).astype(np.float64); n = len(co)                      # now x is the way it faces, z up
    HEAD = np.array([-0.31, 0.0, 0.69]); MOUTH = np.array([0.24, 0.0, 0.54])
    HUB = np.array([-0.10, 0.0])
    r = np.hypot(co[:, 0] - HUB[0], co[:, 1] - HUB[1])
    head = (np.linalg.norm(co - HEAD, axis=1) < 0.52) | ((co[:, 2] > 0.36) & (np.hypot(co[:, 0] - HEAD[0], co[:, 1]) < 0.62)) | ((co[:, 2] > 0.3) & (np.hypot(co[:, 0] - HEAD[0], co[:, 1]) < 0.45))
    snout = (np.hypot(co[:, 1], co[:, 2] - MOUTH[2]) < 0.24) & (co[:, 0] < 0.42)
    arm = (r > 0.43) & ~head & ~snout
    near = [[] for _ in range(n)]
    for e in me.edges:
        a, b = e.vertices; near[a].append(b); near[b].append(a)
    seen, isles = np.zeros(n, bool), []
    for i in np.where(arm)[0]:
        if seen[i]: continue
        isle, todo = [i], [i]; seen[i] = True
        while todo:
            for j in near[todo.pop()]:
                if arm[j] and not seen[j]: seen[j] = True; isle.append(j); todo.append(j)
        isles.append(np.array(isle))
    print("isles", sorted([(len(i), [round(float(v), 2) for v in co[i].mean(0)]) for i in isles], reverse=True)[:16])
    isles = [i for i in isles if len(i) > 60]
    isles.sort(key=lambda i: abs(math.atan2(co[i][:, 1].mean(), co[i][:, 0].mean())))    # the one in front first
    import heapq
    part, along, lines = np.zeros(n), np.zeros(n), []
    for k, isle in enumerate(isles, 1):
        inside = np.zeros(n, bool); inside[isle] = True
        d = np.full(n, np.inf); q = []
        for i in isle:
            if any(not inside[j] for j in near[i]): d[i] = 0; q.append((0.0, i))
        heapq.heapify(q)
        while q:
            v, i = heapq.heappop(q)
            if v > d[i]: continue
            for j in near[i]:
                w = v + float(np.linalg.norm(co[i] - co[j]))
                if inside[j] and w < d[j]: d[j] = w; heapq.heappush(q, (w, j))
        s = d[isle] / d[isle].max(); N = 6; line = []
        for b in range(N):                                      # the middle of it, slice by slice
            m = np.abs(s - b / (N - 1)) < 0.11
            line.append(co[isle][m].mean(0))
        line = np.array(line); P = co[isle]; best, u = np.full(len(isle), np.inf), np.zeros(len(isle))
        for b in range(N - 1):                                  # and how far along that line each point is
            a, c = line[b], line[b + 1]; t = (P - a) @ (c - a) / ((c - a) @ (c - a)); lo_ = -9 if b == 0 else 0; hi_ = 9 if b == N - 2 else 1
            tt = np.clip(t, lo_, hi_); e = np.linalg.norm(P - a - np.clip(t, 0, 1)[:, None] * (c - a), axis=1); m = e < best; best[m] = e[m]; u[m] = (b + tt[m]) / (N - 1)
        part[isle] = k; along[isle] = np.clip(np.minimum(u, s * 1.6 + 0.02), 0, 1); lines.append(line)
    for name, v in (("_part", part), ("_along", along)):
        at = me.attributes.new(name, 'FLOAT', 'POINT'); at.data.foreach_set("value", v.astype(np.float32))
    gl = lambda p: [round(float(p[0]), 3), round(float(p[2]), 3), round(float(-p[1]), 3)]
    rim = co[(np.hypot(co[:, 1], co[:, 2] - 0.54) < 0.3) & (co[:, 0] > 0.2) & (co[:, 2] > 0.33)]
    print("arms", [len(i) for i in isles], "mouth", rim.min(0), rim.max(0), "high", co.max(0), "low", co.min(0))
    json.dump({"arms": [[gl(p) for p in l] for l in lines], "mouth": gl([rim[:, 0].max(), (rim[:, 1].min() + rim[:, 1].max()) / 2, (rim[:, 2].min() + rim[:, 2].max()) / 2]), "high": round(float(co[:, 2].max()), 3)}, open(os.path.join(OUT, 'octo.json'), 'w'))
    export(os.path.join(OUT, 'octo.glb'), ob)


def relay(ob, cap, n):
    """The Spore Strider's own paint laid out again on n pixels square. Meshy packs it as hundreds of scraps in an orange filler, and at the size it is drawn those run into each other: orange cracks all over
    its cap, which is most of what a match sees of it. Here the top of its cap is one whole piece, its gills another, and what is left is cut up afresh, each piece with its own colour carried on past its edge."""
    me = ob.data; sc = bpy.context.scene; co = coords(ob).astype(np.float64); old = me.uv_layers.active.name
    pv = np.empty((len(me.polygons), 3), np.int32); me.polygons.foreach_get('vertices', pv.ravel()); nor = np.empty((len(pv), 3)); me.polygons.foreach_get('normal', nor.ravel())
    up = np.array([0, 0.528, 0.849]); side = np.array([1.0, 0, 0]); back = np.cross(up, side)   # its cap as the model wears it: pushed back
    of = cap[pv].all(1); k = (nor * up).sum(1); mid = co[pv].mean(1); tree = BVHTree.FromPolygons(co.tolist(), pv.tolist()); U = Vector(up); seen = np.zeros(len(pv), bool)
    for i in np.where(of)[0]: seen[i] = tree.ray_cast(Vector(mid[i]) + U * (1e-4 if k[i] > 0 else -1e-4), U if k[i] > 0 else -U)[0] is None                    # nothing of it over the cap's top, nothing under its gills
    c0 = mid[of & (k > 0)].mean(0); in_ = np.hypot(((mid - c0) * side).sum(1), ((mid - c0) * back).sum(1)) < 0.2
    top, gill = of & seen & (k > 0.0), of & (k <= 0.0) & ~(in_ & (~seen | (k > -0.35))); of = top | gill                                                              # (its neck, and the lip of the jar under it, go with what is left)
    turn = lambda a: (a + math.pi) % (2 * math.pi) - math.pi
    new = me.uv_layers.new(name='laid'); me.uv_layers.active = new; new.active_render = True; only(ob)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_mode(type='FACE'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
    me.polygons.foreach_set('select', ~of); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.008, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    new = me.uv_layers['laid']; uv = np.empty((len(me.loops), 2), np.float32); new.data.foreach_get('uv', uv.ravel()); uv = uv.reshape(-1, 3, 2).astype(np.float64); P = co[pv]
    rest = uv[~of]; lo, hi = rest.reshape(-1, 2).min(0), rest.reshape(-1, 2).max(0); uv[~of] = (rest - lo) / (hi - lo) * [0.66, 0.47] + [0.33, 0.01]                  # what is left: bottom right
    for m, box in ((top, (0.01, 0.52, 0.97, 0.47)), (gill, (0.01, 0.01, 0.30, 0.30))):                                                                              # the cap: the whole upper half; its gills: bottom left
        q = np.stack([(P[m] * side).sum(-1), (P[m] * back).sum(-1)], -1);   # (let out toward its rim, where it turns down and would be squeezed)
        mid_ = (q.reshape(-1, 2).min(0) + q.reshape(-1, 2).max(0)) / 2; q = q - mid_; an = np.arctan2(q[..., 1], q[..., 0]); r = np.hypot(q[..., 0], q[..., 1]); bins = np.linspace(-math.pi, math.pi, 49); R = np.array([r[np.abs(turn(an - b)) < 0.10].max() for b in bins]); q *= (1 + 0.20 * np.clip(r / np.interp(an, bins, R), 0, 1) ** 7)[..., None]
        lo, hi = q.reshape(-1, 2).min(0), q.reshape(-1, 2).max(0); uv[m] = (q - lo) / (hi - lo) * [box[2], box[3]] + [box[0], box[1]]
    new.data.foreach_set('uv', uv.astype(np.float32).ravel())
    mat = ob.material_slots[0].material; nt = mat.node_tree; out = next(q for q in nt.nodes if q.type == 'OUTPUT_MATERIAL'); bs = next(q for q in nt.nodes if q.type == 'BSDF_PRINCIPLED')
    um = nt.nodes.new('ShaderNodeUVMap'); um.uv_map = old; em = nt.nodes.new('ShaderNodeEmission'); nt.links.new(em.outputs['Emission'], out.inputs['Surface'])
    gpu(sc); sc.cycles.samples = 16; bk = sc.render.bake; bk.target = 'IMAGE_TEXTURES'; bk.use_selected_to_active = False; bk.margin = 10; bk.margin_type = 'EXTEND'; bk.use_clear = False; made = {}
    for node, size, data in (('Image Texture', n, False), ('Image Texture.001', n // 2, True)):
        tx = nt.nodes[node]; nt.links.new(um.outputs['UV'], tx.inputs['Vector']); nt.links.new(tx.outputs['Color'], em.inputs['Color'])
        im = bpy.data.images.new('laid_' + ('mr' if data else 'colour'), size, size, alpha=True); im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; im.pixels.foreach_set(np.zeros(size * size * 4, np.float32))
        to = nt.nodes.new('ShaderNodeTexImage'); to.image = im; nt.nodes.active = to; only(ob); bpy.ops.object.bake(type='EMIT')
        a = np.empty(size * size * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(size, size, 4); w = (a[..., 3:] > 0.5).astype(np.float32); print('painted', float(w.mean())); lv = [(a[..., :3] * w, w)]            # the gaps between: whatever lies nearest
        while lv[-1][1].shape[0] % 2 == 0: c_, w_ = lv[-1]; h_ = len(c_) // 2; lv.append((c_.reshape(h_, 2, h_, 2, 3).sum((1, 3)), w_.reshape(h_, 2, h_, 2, 1).sum((1, 3))))
        c_, w_ = lv[-1]; fill = c_ / np.maximum(w_, 1e-6)
        for c_, w_ in lv[-2::-1]: fill = np.where(w_ > 0, c_ / np.maximum(w_, 1e-6), fill.repeat(2, 0).repeat(2, 1))
        a[..., :3] = fill; a[..., 3] = 1; made[node] = image('mr' if data else 'colour', a, data); nt.nodes.remove(to)
    for node, im in made.items():
        tx = nt.nodes[node]; tx.image = im
        for l in list(tx.inputs['Vector'].links): nt.links.remove(l)
    nt.nodes.remove(em); nt.nodes.remove(um); nt.links.new(bs.outputs['BSDF'], out.inputs['Surface']); me.uv_layers.remove(me.uv_layers[old])
    print('laid out again: top', int(top.sum()), 'gills', int(gill.sum()), 'rest', int((~of).sum()))


def strider():
    """The Spore Strider (the 'strider' card): the owner's Meshy model, the Glowcap Sproutbot (2026-12-29), in its own paint, made light. One unit is how tall it stands;
    the floor under the middle of its jar is at the origin, and it faces glTF +Z (the back of its jar has no paint: the game never shows it). It comes as one solid
    skin, so here its parts are found: _part is 0 for its jar, 1 its cap, 2 and 3 its legs (the planted one, the lifted one), 4 and 5 its arms, and _along how far along
    that part a point is (0 where it leaves the jar, 1 where it moves freely). json: where each joint is, which tools/arena3d/strider.mjs hangs its bones on."""
    U = 1.5905; JX = 0.11                                                             # how tall the file's model is, and where its jar's middle is
    def place(co):
        return Matrix.Scale(1 / U, 4) @ Matrix.Translation(Vector((-JX, 0, -float(co[:, 2].min())))), {}
    ob, info = meshy(os.path.join(SRC, 'strider', 'strider.blend'), place, 15000, 2048)
    me = ob.data; co = coords(ob).astype(np.float64); n = len(co); x, y, z = co.T
    lip = lambda x, y: 0.553 - 0.62 * y                                               # its jar's lip: a slanting plane, higher in front
    up = z - lip(x, y)
    jar = (np.hypot(x, y) < 0.262) & (z > 0.195) & (up < 0.02)
    near = [[] for _ in range(n)]
    for e in me.edges:
        a, b = e.vertices; near[a].append(b); near[b].append(a)
    seen, isles = np.zeros(n, bool), []
    for i in np.where(~jar)[0]:
        if seen[i]: continue
        isle, todo = [i], [i]; seen[i] = True
        while todo:
            for j in near[todo.pop()]:
                if not jar[j] and not seen[j]: seen[j] = True; isle.append(j); todo.append(j)
        isles.append(np.array(isle))
    cl = lambda v: np.clip(v, 0, 1)
    part, along = np.zeros(n), np.zeros(n)
    for i in isles:                                                                   # (some of its root tips are loose pieces: they go with the foot they lie by)
        m = co[i].mean(0)
        part[i] = 1 if m[2] > 0.5 else (5 if m[2] > 0.36 else 4) if m[2] > 0.25 else 2 if m[0] < 0.03 else 3
    for k, a in ((1, cl((up - 0.01) / 0.10)), (2, np.maximum(cl((-0.10 - x) / 0.19), cl((0.13 - z) / 0.07))), (3, np.maximum(cl((x - 0.09) / 0.13), cl((0.12 - z) / 0.06))), (4, cl((-0.25 - x) / 0.2)), (5, cl((-0.25 - x) / 0.12))):
        along[part == k] = (a * a * (3 - 2 * a))[part == k]
    print("parts", [int((part == k).sum()) for k in range(6)])
    for name, v in (("_part", part), ("_along", along)):
        at = me.attributes.new(name, 'FLOAT', 'POINT'); at.data.foreach_set("value", v.astype(np.float32))
    gl = lambda p: [round(float(p[0]), 3), round(float(p[2]), 3), round(float(-p[1]), 3)]
    mid = lambda m: co[m].mean(0)
    foot = [mid((part == 2) & (np.abs(x + 0.30) < 0.05) & (z > 0.05)), mid((part == 3) & (np.abs(x - 0.24) < 0.03))]
    arm = [mid((part == k) & (x > -0.30)) for k in (4, 5)]
    json.dump({"hip": [0, 0.21, 0], "neck": [0, 0.56, 0.0], "feet": [gl(p) for p in foot], "arms": [gl(p) for p in arm]}, open(os.path.join(OUT, 'strider.json'), 'w'))
    print("feet", [gl(p) for p in foot], "arms", [gl(p) for p in arm])
    relay(ob, np.round(part) == 1, 768)
    export(os.path.join(OUT, 'strider.glb'), ob)


def relaid(ob, n, sharp=35):
    """A model's own paint laid out again on n pixels square, in as few pieces as it takes, each with its own colour carried on past its edge (relay, above, says why), and its plates' edges kept crisp."""
    me = ob.data; sc = bpy.context.scene; old = me.uv_layers.active.name; me.set_sharp_from_angle(angle=math.radians(sharp))
    new = me.uv_layers.new(name='laid'); me.uv_layers.active = new; new.active_render = True; only(ob)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(70), island_margin=0.006, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    mat = ob.material_slots[0].material; nt = mat.node_tree; out = next(q for q in nt.nodes if q.type == 'OUTPUT_MATERIAL'); bs = next(q for q in nt.nodes if q.type == 'BSDF_PRINCIPLED')
    um = nt.nodes.new('ShaderNodeUVMap'); um.uv_map = old; em = nt.nodes.new('ShaderNodeEmission'); nt.links.new(em.outputs['Emission'], out.inputs['Surface'])
    gpu(sc); sc.cycles.samples = 16; bk = sc.render.bake; bk.target = 'IMAGE_TEXTURES'; bk.use_selected_to_active = False; bk.margin = 8; bk.margin_type = 'EXTEND'; bk.use_clear = False; made = {}
    for node, size, data in (('Image Texture', n, False), ('Image Texture.001', n // 2, True)):
        tx = nt.nodes[node]; nt.links.new(um.outputs['UV'], tx.inputs['Vector']); nt.links.new(tx.outputs['Color'], em.inputs['Color'])
        im = bpy.data.images.new('laid_' + ('mr' if data else 'colour'), size, size, alpha=True); im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'; im.pixels.foreach_set(np.zeros(size * size * 4, np.float32))
        to = nt.nodes.new('ShaderNodeTexImage'); to.image = im; nt.nodes.active = to; only(ob); bpy.ops.object.bake(type='EMIT')
        a = np.empty(size * size * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(size, size, 4); w = (a[..., 3:] > 0.5).astype(np.float32); print('painted', float(w.mean())); lv = [(a[..., :3] * w, w)]
        while lv[-1][1].shape[0] % 2 == 0: c_, w_ = lv[-1]; h_ = len(c_) // 2; lv.append((c_.reshape(h_, 2, h_, 2, 3).sum((1, 3)), w_.reshape(h_, 2, h_, 2, 1).sum((1, 3))))
        c_, w_ = lv[-1]; fill = c_ / np.maximum(w_, 1e-6)
        for c_, w_ in lv[-2::-1]: fill = np.where(w_ > 0, c_ / np.maximum(w_, 1e-6), fill.repeat(2, 0).repeat(2, 1))
        a[..., :3] = fill; a[..., 3] = 1; made[node] = image('mr' if data else 'colour', a, data); nt.nodes.remove(to)
    for node, im in made.items():
        tx = nt.nodes[node]; tx.image = im
        for l in list(tx.inputs['Vector'].links): nt.links.remove(l)
    nt.nodes.remove(em); nt.nodes.remove(um); nt.links.new(bs.outputs['BSDF'], out.inputs['Surface']); me.uv_layers.remove(me.uv_layers[old])


def piranha():
    """One of the Cyber Piranhas (the 'piranha' card): the owner's Meshy model, the "Cybernetic War Beast" (2027-01-01), in its own paint, made light: a pack is so many of them. One unit is its length,
    its middle is at the origin and its nose points to glTF -Z. It comes as one solid skin, so here its moving parts are found: _part is 0 for its body, 1 its lower jaw, 2 and 3 the fins at its sides
    (+x, -x), and _along how far that part moves with its own bone (0 where it joins the body, 1 where it moves freely). Its tail needs no marks: it bends along its length. json: where the joints are,
    which tools/arena3d/piranha.mjs hangs its bones on."""
    U = 1.9062
    def place(co):
        return Matrix.Scale(1 / U, 4) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Translation(Vector((0.0005, 0.0017, 0.0007))), {}   # (its nose is toward -Y in the file)
    ob, info = meshy(os.path.join(SRC, 'piranha', 'piranha.blend'), place, 6500, 2048)
    me = ob.data; co = coords(ob).astype(np.float64); n = len(co); x, y, z = co.T; cl = lambda v: np.clip(v, 0, 1); sm = lambda v: cl(v) * cl(v) * (3 - 2 * cl(v))
    HINGE = np.array([0.0, 0.215, -0.095])                                            # the bolt in its cheek
    part, along = np.zeros(n), np.zeros(n)
    # its jaw: all that lies in front of the hinge and under a line that runs between its two rows of teeth
    low = np.interp(y, [0.20, 0.28, 0.325, 0.36, 0.42], [-0.143, -0.143, -0.131, -0.138, -0.143]) - z; jaw = (low > 0) & (y > 0.185); part[jaw] = 1; along[jaw] = np.where(y > 0.30, 1, sm(np.minimum(low / 0.02, (y - 0.185) / 0.06)))[jaw]
    side = np.abs(x) - 0.118; fin = (side > 0) & (z < -0.135) & (y < 0.20) & (y > -0.12); part[fin] = np.where(x > 0, 2, 3)[fin]; along[fin] = sm(side / 0.02)[fin]
    print("parts", [int((part == k).sum()) for k in range(4)], "of", n)
    for name, v in (("_part", part), ("_along", along)):
        at = me.attributes.new(name, 'FLOAT', 'POINT'); at.data.foreach_set("value", v.astype(np.float32))
    relaid(ob, 768)
    gl = lambda p: [round(float(p[0]), 3), round(float(p[2]), 3), round(float(-p[1]), 3)]
    json.dump({"hinge": gl(HINGE), "fins": [gl([0.118, 0.13, -0.11]), gl([-0.118, 0.13, -0.11])], "tail": [gl([0, v, 0.0]) for v in (0.02, -0.13, -0.27)]}, open(os.path.join(OUT, 'piranha.json'), 'w'))
    export(os.path.join(OUT, 'piranha.glb'), ob)


def kangaroo():
    """The Molten Kangaroo (the 'bunny' card: it was a bunny till 2027-01-01, and its id still is): the owner's Meshy model (its file was named "Fiery Lava Rabbit"), in its own paint, made light. The floor
    between its feet is at the origin, it faces glTF -Z, and it is about 2.9 tall and 3.8 long, tail and all. It comes as one solid skin, standing; here it gets bones (ROO, below: where each joint is, and
    where its bone ends), and Blender works out which of them move each point: _part is three of them in one number (a + 32 b + 1024 c, as they are listed), _wa and _wb how much the first two do (the third
    has the rest). json: the joints, which tools/arena3d/kangaroo.mjs hangs its bones on."""
    U = 0.5
    def place(co):
        return Matrix.Scale(1 / U, 4) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Translation(Vector((0, 0.19, -float(co[:, 2].min())))), {}   # (its nose is toward -Y in the file)
    ob, info = meshy(os.path.join(SRC, 'kangaroo', 'kangaroo.blend'), place, 9000, 2048); me = ob.data
    # name, the one it hangs on, its joint, where its bone ends: (side, forward, up)
    two = lambda n, on, a, b: [(n + 'L', on[:-1] + 'L' if on.endswith('*') else on, (-a[0], a[1], a[2]), (-b[0], b[1], b[2])), (n + 'R', on[:-1] + 'R' if on.endswith('*') else on, a, b)]
    ROO = [('hips', None, (0, -0.42, 1.14), (0, 0.22, 1.27)), ('chest', 'hips', (0, 0.22, 1.27), (0, 0.66, 1.46)), ('head', 'chest', (0, 0.70, 1.58), (0, 1.42, 1.58)),
           *two('ear', 'head', (0.24, 0.86, 2.02), (0.76, 0.56, 2.80)), *two('arm', 'chest', (0.33, 0.47, 1.33), (0.37, 0.38, 1.07)), *two('fore', 'arm*', (0.37, 0.38, 1.07), (0.28, 0.72, 0.92)),
           *two('thigh', 'hips', (0.34, -0.34, 1.10), (0.44, 0.14, 0.72)), *two('shin', 'thigh*', (0.44, 0.14, 0.72), (0.47, -0.48, 0.38)), *two('foot', 'shin*', (0.47, -0.48, 0.38), (0.56, 0.56, 0.10)),
           ('tail1', 'hips', (0, -0.84, 0.96), (0, -1.36, 0.68)), ('tail2', 'tail1', (0, -1.36, 0.68), (0.05, -1.88, 0.84)), ('tail3', 'tail2', (0.05, -1.88, 0.84), (0.06, -2.16, 1.32)),
           ('tail4', 'tail3', (0.06, -2.16, 1.32), (-0.08, -1.98, 1.74)), ('tail5', 'tail4', (-0.08, -1.98, 1.74), (-0.30, -1.58, 1.82))]
    arm = bpy.data.objects.new('roo', bpy.data.armatures.new('roo')); bpy.context.collection.objects.link(arm); only(arm); bpy.ops.object.mode_set(mode='EDIT')
    for n, on, a, b in ROO:
        e = arm.data.edit_bones.new(n); e.head = a; e.tail = b
        if on: e.parent = arm.data.edit_bones[on]
    bpy.ops.object.mode_set(mode='OBJECT'); only(ob, arm); bpy.context.view_layer.objects.active = arm; bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    at = {g.index: [r[0] for r in ROO].index(g.name) for g in ob.vertex_groups}; W = np.zeros((len(me.vertices), len(ROO)))
    for v in me.vertices:
        for g in v.groups: W[v.index, at[g.group]] = g.weight
    print('no bone', int((W.sum(1) < 1e-4).sum()), 'of', len(W)); W[W.sum(1) < 1e-4, 0] = 1
    o = np.argsort(-W, 1)[:, :3]; w = np.take_along_axis(W, o, 1); w /= w.sum(1, keepdims=True); print('each moves', dict(zip([r[0] for r in ROO], (W.argmax(1)[:, None] == np.arange(len(ROO))).sum(0).tolist())))
    ob.modifiers.clear(); ob.parent = None; ob.vertex_groups.clear(); bpy.data.objects.remove(arm)
    for name, v in (("_part", o[:, 0] + 32 * o[:, 1] + 1024 * o[:, 2]), ("_wa", w[:, 0]), ("_wb", w[:, 1])):
        q = me.attributes.new(name, 'FLOAT', 'POINT'); q.data.foreach_set("value", v.astype(np.float32))
    relaid(ob, 1024, 60); nt = ob.material_slots[0].material.node_tree; nt.nodes.remove(nt.nodes['Image Texture.001'])   # (rough all over, and no metal: one map is enough)
    bs = next(q for q in nt.nodes if q.type == 'BSDF_PRINCIPLED'); bs.inputs['Roughness'].default_value = 0.62; bs.inputs['Metallic'].default_value = 0
    json.dump({"bones": [[n, [r[0] for r in ROO].index(on) if on else -1, [round(a[0], 3), round(a[2], 3), round(-a[1], 3)]] for n, on, a, b in ROO]}, open(os.path.join(OUT, 'kangaroo.json'), 'w'))
    export(os.path.join(OUT, 'kangaroo.glb'), ob)


def brick():
    """The Brick Wall's bricks (the 'brick' card): the owner's Meshy model (2027-01-01, "this is the best"), its shape as it came but for what they asked: "a little too thick, like from front to back", and
    "some of the colors got to be fixed". In board units: along glTF +X, the floor is y = 0, its front toward +Z. It comes as one solid skin; here it is
      - made THIN as deep: only the plain stretch between its corners gives way, so its steel, its rounded edges, the ends of its bars and its joints keep their shape;
      - cut along its own grooves into its four bricks, every cut closed (its tabs go to the left in front and to the right at the back, so each brick holds on to both its neighbours). A wall of four is the
        whole model, each brick about the middle of its own fourth of it: first, a, b, last. solo: a wall of one brick (the first's outer half, twice);
      - painted right: whatever on a brick has another's colour (the sides of its bars, the wall's two ends) gets that brick's own, as light or dark as it was, and the steel is plain steel;
      - made light: BRICKTRIS triangles each, the full model's paint and shading laid on them.
    rubble: brick a in pieces, each point with the middle of its piece (_mid) and whether it was inside (_in). json: its size and where its joints are. The game's side: tools/arena3d/bricks.mjs."""
    import random
    from mathutils.noise import noise_vector
    THIN = float(os.environ.get('BRICK_THIN', 0.70)); TRIS = 1500; N = 1024
    U = 120 / 1.9038; FLOOR = -0.2385; JOIN = (-0.449, 0.0, 0.448); TAB = 0.0665; BAND = (-0.0825, 0.030); KEEP = 0.196; HALF = 0.2977   # (in its own units: where its joints are, how far a tab goes, from how low to how high; from where out to its corners nothing is squeezed)
    bpy.ops.wm.open_mainfile(filepath=os.path.join(SRC, 'brick_wall', 'brick_wall.blend'), load_ui=False); sc = bpy.context.scene
    hi = [o for o in bpy.data.objects if o.type == 'MESH'][0]
    for o in list(bpy.data.objects):
        if o is not hi: bpy.data.objects.remove(o)
    me = hi.data; me.transform(hi.matrix_world); hi.matrix_world = Matrix.Identity(4)
    if me.has_custom_normals: only(hi); bpy.ops.mesh.customdata_custom_splitnormals_clear()
    co = coords(hi).astype(np.float64); y = co[:, 1]; less = HALF * (1 - THIN); k = (KEEP - less) / KEEP; assert k > 0.1, k
    co[:, 1] = np.where(np.abs(y) < KEEP, y * k, y - np.sign(y) * less); set_coords(hi, co)
    src = hi.material_slots[0].material; old = me.uv_layers.active.name; me.uv_layers.active.name = 'own'

    def mat(name, rgb):
        m = bpy.data.materials.new(name); m.use_nodes = True; m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*rgb, 1); return m
    CUT = mat('cut', (1, 1, 1))

    def prism(x0, x1, t0, t1, y0, y1):           # from one joint to the next: t0, t1: how far the band at half height is pushed along at either
        bm = bmesh.new(); a, b = BAND; o = 2.0
        pts = [(x0, -o), (x1, -o), (x1, a), (x1 + t1, a), (x1 + t1, b), (x1, b), (x1, o), (x0, o), (x0, b), (x0 + t0, b), (x0 + t0, a), (x0, a)]
        if not t1: pts = [q for i, q in enumerate(pts) if i not in (2, 3, 4, 5)]
        if not t0: pts = [q for q in pts if q not in ((x0, b), (x0 + t0, a), (x0, a))] if t1 else pts[:4]
        A = [bm.verts.new((u, y0, v)) for u, v in pts]; B = [bm.verts.new((u, y1, v)) for u, v in pts]; n = len(pts)
        bm.faces.new(A); bm.faces.new(B[::-1])
        for i in range(n): bm.faces.new((A[(i + 1) % n], A[i], B[i], B[(i + 1) % n]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); m = bpy.data.meshes.new('prism'); bm.to_mesh(m); bm.free(); m.materials.append(CUT)
        ob = bpy.data.objects.new('prism', m); bpy.context.collection.objects.link(ob); return ob

    def boolean(ob, other, op):
        only(ob); m = ob.modifiers.new('b', 'BOOLEAN'); m.object = other; m.operation = op; m.solver = 'EXACT'; m.material_mode = 'TRANSFER'
        bpy.ops.object.modifier_apply(modifier=m.name); bpy.data.objects.remove(other); return ob

    NAMES = ['first', 'a', 'b', 'last']; J = (None, *JOIN, None); HI, LO = [], []
    for i, name in enumerate(NAMES):
        l, r = J[i], J[i + 1]; x0, x1 = (-2 if l is None else l), (2 if r is None else r)
        cut = boolean(prism(x0, x1, 0 if l is None else -TAB, 0 if r is None else -TAB, -1, 0), prism(x0, x1, 0 if l is None else TAB, 0 if r is None else TAB, 0, 1), 'UNION')
        ob = hi.copy(); ob.data = hi.data.copy(); ob.name = ob.data.name = name; bpy.context.collection.objects.link(ob); boolean(ob, cut, 'INTERSECT')
        bm = bmesh.new(); bm.from_mesh(ob.data); print(name, 'cut: open edges', sum(e.is_boundary for e in bm.edges), 'faces', len(bm.faces), 'inside', sum(ob.data.materials[f.material_index].name == 'cut' for f in bm.faces)); bm.free()
        ob.data.transform(Matrix.Scale(U, 4) @ Matrix.Translation(Vector((-((i - 1.5) * 30) / U - 0.0, 0, -FLOOR)))); smooth(ob); HI.append(ob)
    bpy.data.objects.remove(hi)

    # the light ones: their own faces, no bottom (never seen), crisp where the full one is
    for ob in HI:
        lo = ob.copy(); lo.data = ob.data.copy(); lo.name = lo.data.name = ob.name + '_lo'; bpy.context.collection.objects.link(lo)
        bm = bmesh.new(); bm.from_mesh(lo.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.triangulate(bm, faces=bm.faces); bm.to_mesh(lo.data); bm.free(); decimate(lo, TRIS)
        LO.append(lo)
    low = LO[1].copy(); low.data = LO[1].data.copy(); bpy.context.collection.objects.link(low); decimate(low, 440); low.data.validate()     # (what its pieces are cut from)
    for lo in LO:
        bm = bmesh.new(); bm.from_mesh(lo.data); bm.normal_update(); bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.normal.z < -0.9 and f.calc_center_median().z < 0.9], context='FACES'); bm.to_mesh(lo.data); bm.free()
        lo.data.validate(); lo.data.update(); smooth(lo); lo.data.set_sharp_from_angle(angle=math.radians(40))
        while lo.data.uv_layers: lo.data.uv_layers.remove(lo.data.uv_layers[0])
        lo.data.uv_layers.new(name='laid')
    only(*LO); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(50), island_margin=0.004, scale_to_bounds=False)
    bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=0.004, rotate=True); bpy.ops.object.mode_set(mode='OBJECT')

    # the full model's paint, its roughness, and where each bit of it is, laid on the light ones
    nt = src.node_tree; out = next(q for q in nt.nodes if q.type == 'OUTPUT_MATERIAL'); em = nt.nodes.new('ShaderNodeEmission'); nt.links.new(em.outputs[0], out.inputs['Surface'])
    um = nt.nodes.new('ShaderNodeUVMap'); um.uv_map = 'own'; tc = nt.nodes['Image Texture']; tm = nt.nodes['Image Texture.001']
    for t in (tc, tm): nt.links.new(um.outputs['UV'], t.inputs['Vector'])
    ct = CUT.node_tree; co_ = next(q for q in ct.nodes if q.type == 'OUTPUT_MATERIAL'); ce = ct.nodes.new('ShaderNodeEmission'); ct.links.new(ce.outputs[0], co_.inputs['Surface'])
    gs, gc = nt.nodes.new('ShaderNodeNewGeometry'), ct.nodes.new('ShaderNodeNewGeometry'); os_, oc = nt.nodes.new('ShaderNodeAmbientOcclusion'), ct.nodes.new('ShaderNodeAmbientOcclusion')
    for q in (os_, oc): q.only_local = True; q.samples = 24; q.inputs['Distance'].default_value = 7.0
    gpu(sc); sc.cycles.samples = 16; bk = sc.render.bake; bk.target = 'IMAGE_TEXTURES'; bk.use_selected_to_active = True; bk.cage_extrusion = 0.35; bk.max_ray_distance = 0.9; bk.margin = 0; bk.use_clear = False
    tgt = bpy.data.materials.new('brick'); tgt.use_nodes = True; tn = tgt.node_tree.nodes.new('ShaderNodeTexImage'); tgt.node_tree.nodes.active = tn
    for lo in LO: lo.data.materials.clear(); lo.data.materials.append(tgt)

    def lay(a, b, what):                         # bake what a (the full one) has onto b (the light one): [pixels, which of them are b's]
        im = bpy.data.images.new('t', N, N, alpha=True, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(np.zeros(N * N * 4, np.float32)); tn.image = im
        for l in list(em.inputs['Color'].links): nt.links.remove(l)
        for l in list(ce.inputs['Color'].links): ct.links.remove(l)
        ce.inputs['Color'].default_value = {'colour': (1, 1, 1, 1), 'mr': (0, 0.6, 0, 1), 'cut': (1, 1, 1, 1)}.get(what, (0, 0, 0, 1))
        if what == 'colour': nt.links.new(tc.outputs['Color'], em.inputs['Color'])
        elif what == 'mr': nt.links.new(tm.outputs['Color'], em.inputs['Color'])
        elif what == 'ao': nt.links.new(os_.outputs['Color'], em.inputs['Color']); ct.links.new(oc.outputs['Color'], ce.inputs['Color'])
        elif what == 'cut': em.inputs['Color'].default_value = (0, 0, 0, 1)
        else: nt.links.new(gs.outputs['Position'], em.inputs['Color']); ct.links.new(gc.outputs['Position'], ce.inputs['Color'])
        bpy.ops.object.select_all(action='DESELECT'); a.select_set(True); b.select_set(True); bpy.context.view_layer.objects.active = b; bpy.ops.object.bake(type='EMIT')
        px = np.empty(N * N * 4, np.float32); im.pixels.foreach_get(px); bpy.data.images.remove(im); px = px.reshape(N, N, 4); return px[..., :3].astype(np.float64), px[..., 3] > 0.5
    tosrgb = lambda c: np.where(c <= 0.0031308, c * 12.92, 1.055 * np.clip(c, 1e-9, None) ** (1 / 2.4) - 0.055)
    def hsv(c):
        mx, mn = c.max(-1), c.min(-1); d = np.maximum(mx - mn, 1e-9); r, g, b = c[..., 0], c[..., 1], c[..., 2]
        h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60; return h, d / np.maximum(mx, 1e-9) * (mx > 1e-6), mx
    def spin(c, d):                              # the same colours, their hue turned d degrees
        h, sa, v = hsv(c); k = lambda n: (lambda f: v - v * sa * np.clip(np.minimum(f, 4 - f), 0, 1))((n + (h + d) / 60) % 6); return np.stack([k(5), k(3), k(1)], -1)
    HUE = (358, 42, 187, 281)                        # each brick's hue in the owner's picture (its card): the model's purple was pinker, its teal greener
    sm = lambda v, a, b: (lambda q: q * q * (3 - 2 * q))(np.clip((v - a) / (b - a), 0, 1))
    got = [[lay(a, b, w) for w in ('colour', 'mr', 'cut', 'at', 'ao')] for a, b in zip(HI, LO)]
    # each colour as its owner has it where it is right (its front): its hue, how strong and how light; and what its worn edges are
    TRUE = []
    for (c, on), _, (cut, _), (at, _), _ in got:
        h, sa, v = hsv(tosrgb(c)); m = on & (cut[..., 0] < 0.5) & (at[..., 1] < -8) & (sa > 0.45); b = np.median(tosrgb(c)[m], 0); hb, sb, vb = [float(q) for q in hsv(b[None])]; e = m & (v > vb * 1.05) & (sa < sb * 0.72)
        off = (h - hb + 180) % 360 - 180; TRUE.append((hb, sb, vb, b, np.median(tosrgb(c)[e], 0) if e.sum() > 40 else 1 - (1 - b) * 0.45)); print('colour', hb, sb, vb, 'edge', TRUE[-1][4], 'its hues', np.percentile(off[m], [1, 50, 99]))
    HB = np.array(sorted([(t[0] % 360, t[2], t[1]) for t in TRUE])); ring = np.r_[HB[-1:] - [360, 0, 0], HB, HB[:1] + [360, 0, 0]]   # (how light and how strong a colour is, by its hue: a blend of two is judged between them)
    tint = []; paint_, rough = np.zeros((N, N, 3)), np.zeros((N, N, 3)); mine = np.zeros((N, N), bool)
    for i, ((c, on), (mr, _), (cut, _), (at, _), (ao, _)) in enumerate(got):
        q = tosrgb(c); h, sa, v = hsv(q); hb, sb, vb, base, edge = TRUE[i]; x = at[..., 0] + (i - 1.5) * 30
        corner = (np.abs(x) > 60 - 6.6) & (np.abs(at[..., 1]) > HALF * U * THIN - 6.2) & ((at[..., 2] < 6.9) | (at[..., 2] > 18.2)); steel = corner * (1 - sm(sa, 0.16, 0.34))
        off = np.abs((h - hb + 180) % 360 - 180); wrong = sm(off, 5.5, 10) * sm(sa, 0.05, 0.14)
        v0, s0 = np.interp(h, ring[:, 0], ring[:, 1]), np.interp(h, ring[:, 0], ring[:, 2]); dark = np.clip(v / v0, 0.72, 1.12); pale = np.clip((s0 * 0.94 - sa) / (s0 * 0.6), 0, 1) * sm(v / v0, 0.55, 0.95)
        right = base * dark[..., None]; right = right + (edge - right) * pale[..., None]; new = q + (right - q) * wrong[..., None]
        grey = q.mean(-1, keepdims=True) * np.array([0.985, 0.995, 1.02])
        ins = cut[..., 0] > 0.5; n_ = np.sin(at[..., 1] * 0.7 + np.sin(at[..., 2] * 0.5)) * np.sin(at[..., 2] * 0.6 + 2); new[ins] = (base * (0.66 + 0.04 * n_[..., None]))[ins]     # (where its neighbour was: its own colour, in the shade)
        new = spin(new, HUE[i] - hb); new = (new + (grey - new) * steel[..., None]) * (0.40 + 0.60 * np.clip(ao[..., :1], 0, 1) ** 1.3); tint.append([(lambda c: '#%02x%02x%02x' % tuple(int(round(float(q) * 255)) for q in np.clip(c, 0, 1)))(spin(np.array([w]), HUE[i] - hb)[0]) for w in (base, edge)])
        print(NAMES[i], tint[-1], 'texels', int(on.sum()), 'painted over', round(float((wrong > 0.5)[on & ~ins].mean()), 3), 'steel', round(float((steel > 0.5)[on].mean()), 3), 'inside', round(float(ins[on].mean()), 3))
        mr = mr.copy(); mr[..., 2] = np.maximum(mr[..., 2] * steel, 0.72 * steel); mr[..., 1] = np.where(ins, 0.6, mr[..., 1]); paint_[on] = np.clip(new, 0, 1)[on]; rough[on] = mr[on]; mine |= on

    def spread(a, w):                            # each bit's colour carried on past its edge, all over what is left empty
        w = w[..., None].astype(np.float64); lv = [(a * w, w)]
        while len(lv[-1][0]) > 1: c_, w_ = lv[-1]; h_ = len(c_) // 2; lv.append((c_.reshape(h_, 2, h_, 2, 3).sum((1, 3)), w_.reshape(h_, 2, h_, 2, 1).sum((1, 3))))
        f = lv[-1][0] / np.maximum(lv[-1][1], 1e-6)
        for c_, w_ in lv[-2::-1]: f = np.where(w_ > 0, c_ / np.maximum(w_, 1e-6), f.repeat(2, 0).repeat(2, 1))
        return f
    full = lambda a: np.concatenate([a, np.ones((*a.shape[:2], 1))], -1)
    col = image('colour', full(spread(paint_, mine))); half = spread(rough, mine).reshape(N // 2, 2, N // 2, 2, 3).mean((1, 3)); mrt = image('metal_rough', full(half), data=True)
    nt2 = tgt.node_tree; bs = nt2.nodes['Principled BSDF']; nt2.nodes.remove(tn); a_ = nt2.nodes.new('ShaderNodeTexImage'); a_.image = col; nt2.links.new(a_.outputs['Color'], bs.inputs['Base Color'])
    b_ = nt2.nodes.new('ShaderNodeTexImage'); b_.image = mrt; sp = nt2.nodes.new('ShaderNodeSeparateColor'); nt2.links.new(b_.outputs['Color'], sp.inputs['Color']); nt2.links.new(sp.outputs['Green'], bs.inputs['Roughness']); nt2.links.new(sp.outputs['Blue'], bs.inputs['Metallic'])
    for a, b in zip(HI, LO):                     # and its shading: its big faces flat, its edges round
        only(b); m = b.modifiers.new('nor', 'WEIGHTED_NORMAL'); m.mode = 'FACE_AREA'; m.weight = 100; m.keep_sharp = True; bpy.ops.object.modifier_apply(modifier=m.name); b.name = b.data.name = a.name + '_'

    # a wall of one: the first's outer half, and the same turned round
    mid = (-0.674 * U) + 45.0; parts = []
    for turned in (False, True):
        o = LO[0].copy(); o.data = LO[0].data.copy(); bpy.context.collection.objects.link(o); bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(mid, 0, 0), plane_no=(1, 0, 0), clear_outer=True); bm.to_mesh(o.data); bm.free()
        o.data.transform((Matrix.Rotation(math.pi, 4, 'Z') if turned else Matrix.Identity(4)) @ Matrix.Translation(Vector((-mid, 0, 0)))); parts.append(o)
    only(*parts); bpy.ops.object.join(); solo = parts[0]; solo.name = solo.data.name = 'solo'

    # brick a in pieces: the cells round a scatter of points
    random.seed(5); cl = coords(low); lo_, hi_ = cl.min(0), cl.max(0); pts = []
    for i in range(15): pts.append(max(([Vector([random.uniform(a, b) for a, b in zip(lo_, hi_)]) for _ in range(12)]), key=lambda p: min([(p - q).length for q in pts] or [0])))
    P, M_, I_, F_ = [], [], [], []
    for i, p in enumerate(pts):
        bm = bmesh.new(); bm.from_mesh(low.data)
        for f in bm.faces: f.material_index = 0
        for j, q in enumerate(pts):
            if i == j: continue
            no = (q - p).normalized() + noise_vector((p + q) * 0.13) * 0.16; no.normalize(); r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(p + q) / 2, plane_no=no, clear_outer=True, dist=1e-4)
            e = [g for g in r['geom_cut'] if isinstance(g, bmesh.types.BMEdge)]
            if e:
                for f in bmesh.ops.holes_fill(bm, edges=e)['faces']: f.material_index = 1
            if not bm.faces: break
        if not bm.faces: bm.free(); continue
        bmesh.ops.triangulate(bm, faces=bm.faces); bm.normal_update(); mid_ = sum((v.co for v in bm.verts), Vector()) / len(bm.verts)
        for f in bm.faces:                       # (flat: it is broken stone)
            F_.append((len(P), len(P) + 1, len(P) + 2)); P += [tuple(v.co) for v in f.verts]; M_ += [(mid_.x, mid_.z, -mid_.y)] * 3; I_ += [float(f.material_index)] * 3
        bm.free()
    m = bpy.data.meshes.new('rubble'); m.from_pydata(P, [], F_); m.update(); rb = bpy.data.objects.new('rubble', m); bpy.context.collection.objects.link(rb)
    m.attributes.new('_mid', 'FLOAT_VECTOR', 'POINT').data.foreach_set('vector', np.array(M_, np.float32).ravel()); m.attributes.new('_in', 'FLOAT', 'POINT').data.foreach_set('value', np.array(I_, np.float32))
    for a in HI: bpy.data.objects.remove(a)
    print('tris', {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in (*LO, solo, rb)}, 'deep', round(HALF * 2 * U * THIN, 2), 'high', round((0.2346 - FLOOR) * U, 2))
    deep = HALF * 2 * U * THIN
    json.dump({"deep": round(deep, 2), "body": round(0.5495 * U - 2 * less * U, 2), "high": round((0.2346 - FLOOR) * U, 2), "top": round((0.157 - FLOOR) * U, 2), "joints": [0, *[round(j * U + 60, 2) for j in JOIN], 120], "solo": round(2 * (0.9519 - 0.674) * U, 2), "tint": [t[0] for t in tint], "bare": [t[1] for t in tint]}, open(os.path.join(OUT, 'brick.json'), 'w'))
    export(os.path.join(OUT, 'brick.glb'), *LO, solo, rb)


def disco():
    """The Disco Ball Refractor (the 'disco' card): the owner's Meshy ball (2026-12-21, an .stl: no paint), made light, with the full model's own
    normals laid on it so every bevel still catches the light. One unit is its radius; the floor under its foot is at the origin. Two meshes:
    ball (it turns) and foot (it doesn't). Which of it is bar and which tile: tools/disco/tiles.py. Its glass: tools/arena3d/disco.mjs."""
    R, CUT = 24.405, 2.0
    reset()
    bpy.ops.wm.stl_import(filepath=os.path.join(SRC, 'disco', 'disco.stl')); hi = bpy.context.view_layer.objects.active
    bm = bmesh.new(); bm.from_mesh(hi.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bm.to_mesh(hi.data); bm.free(); smooth(hi)
    obs = []
    for name, tris, up in (('ball', 11000, True), ('foot', 700, False)):
        ob = hi.copy(); ob.data = hi.data.copy(); ob.name = ob.data.name = name; bpy.context.collection.objects.link(ob)
        bm = bmesh.new(); bm.from_mesh(ob.data); z = CUT if up else CUT + 0.6
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, z), plane_no=(0, 0, 1), clear_inner=up, clear_outer=not up); bm.to_mesh(ob.data); bm.free()
        decimate(ob, tris); smooth(ob); only(ob)
        m = ob.modifiers.new('nor', 'DATA_TRANSFER'); m.object = hi; m.use_loop_data = True; m.data_types_loops = {'CUSTOM_NORMAL'}; m.loop_mapping = 'POLYINTERP_NEAREST'
        bpy.ops.object.modifier_apply(modifier=m.name)
        co = coords(ob); set_coords(ob, co / R); obs.append(ob)
    export(os.path.join(OUT, 'disco.glb'), *obs)


def bulb():
    """The Thorn Bulb (the 'bulb' card): the owner's Meshy "Thornvine Catalyst" (2026-12-29), a glowing ball of sap wound in thorned vines, in its own paint. Meshy had wound only the front
    of it, so here the ball, the vines and the leaves are cut apart (by their colours: they come as one skin) and the owner's own vines are laid round the bare half a second time, turned (TURN) so that the two
    halves close up with the smallest bare patches and the least doubling where they meet. One unit is the ball's radius, its middle at the origin, the place its leaves grow from straight up (glTF +Y), the
    leaves lying back toward -X. Three meshes, which tools/arena3d/bulb.mjs moves apart as it swells:
      vines   both halves, _root: where the thorn a point belongs to grows from (glTF axes: only a point's own place is turned round on the way out), and _thorn how far out on it that is (0 on a vine, 1 at its tip): a young bulb's thorns are short
      ball    round and smooth, its own map: the owner's paint off its bare back, put round the front too, darker where the vines lie on it
      leaf    the two leaves on their stem, its foot at the origin (json: where that is on the ball)"""
    TURN = Matrix(((0.2920, -0.1839, -0.9386), (-0.1733, -0.9753, 0.1372), (-0.9406, 0.1226, -0.3167)))   # found by trying 700: vines over 75% of the ball, 7% of it twice (straight round the back: 65%, 17%)
    bpy.ops.wm.open_mainfile(filepath=os.path.join(SRC, 'bulb', 'bulb.blend'), load_ui=False)
    ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
    for o in list(bpy.data.objects):
        if o is not ob: bpy.data.objects.remove(o)
    ob.data.transform(ob.matrix_world); ob.matrix_world = Matrix.Identity(4)
    decimate(ob, 240000)
    me = ob.data; co = coords(ob).astype(np.float64); n = len(co)
    def loops():
        vi = np.empty(len(me.loops), np.int32); me.loops.foreach_get("vertex_index", vi)
        uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get("uv", uv); return vi, uv.reshape(-1, 2)
    nt = ob.material_slots[0].material.node_tree
    paint_ = nt.nodes['Image Texture'].image; px = lin_px(paint_)[..., :3]; h, w = px.shape[:2]
    vi, uv = loops(); col = np.zeros((n, 3)); col[vi] = px[np.clip((uv[:, 1] * h).astype(int), 0, h - 1), np.clip((uv[:, 0] * w).astype(int), 0, w - 1)]
    ed = np.empty(len(me.edges) * 2, np.int32); me.edges.foreach_get("vertices", ed); ed = ed.reshape(-1, 2)
    tan = (col[:, 0] > 0.5) & (col[:, 2] > 0.35)                                       # the thorns: bone
    def ball_of(p):                                                                    # the ball through these points
        s = np.linalg.lstsq(np.c_[2 * p, np.ones(len(p))], (p ** 2).sum(1), rcond=None)[0]; return s[:3], math.sqrt(s[3] + (s[:3] ** 2).sum())
    b = co[(co[:, 1] > 0.3)]; c0, r0 = ball_of(b)
    for _ in range(9):
        e = np.abs(np.linalg.norm(b - c0, axis=1) - r0); b = b[e <= np.percentile(e, 85)]; c0, r0 = ball_of(b)
    ball = (col[:, 1] > 0.48) & (np.linalg.norm(co - c0, axis=1) < 1.12 * r0) & (col[:, 0] < 0.75) & ~((col[:, 0] > 0.55) & (col[:, 2] > 0.35))   # bright green, near its middle
    b = co[ball]
    for _ in range(6):
        c0, r0 = ball_of(b); e = np.abs(np.linalg.norm(b - c0, axis=1) - r0); b = b[e < np.percentile(e, 95)]
    c0, r0 = ball_of(b); co = (co - c0) / r0; rad = np.linalg.norm(co, axis=1)
    def spread(m, k):                                                                  # a mask, evened out over its neighbours
        q = m.astype(float); cnt = np.bincount(ed.ravel(), minlength=n)
        for _ in range(k): q = 0.5 * q + 0.5 * (np.bincount(ed[:, 0], q[ed[:, 1]], n) + np.bincount(ed[:, 1], q[ed[:, 0]], n)) / np.maximum(cnt, 1)
        return q
    ball = (spread(ball, 8) > 0.5) & (rad < 1.1)
    # the ball's own map, 768 x 384 round it: every way out of its middle takes the paint of the ball that is nearest that way; the front, under the vines, has the back's, seen in a mirror
    from mathutils.kdtree import KDTree
    TW, TH = 768, 384
    keep = ball & (rad < 1.03) & (co[:, 1] > 0.12) & (col[:, 1] > 0.55) & (spread(ball, 14) > 0.985); ids = np.where(keep)[0]; T = KDTree(len(ids))
    for k, i in enumerate(ids): T.insert(co[i] / rad[i], k)
    T.balance()
    v_, u_ = np.meshgrid((np.arange(TH) + 0.5) / TH, (np.arange(TW) + 0.5) / TW, indexing='ij'); el = (v_ - 0.5) * math.pi; az = (u_ - 0.5) * 2 * math.pi
    way = np.stack([np.cos(el) * np.sin(az), -np.cos(el) * np.cos(az), np.sin(el)], -1)
    sap = np.zeros((TH, TW, 3))
    for y in range(TH):
        for x in range(TW):
            q = way[y, x]; near_ = T.find_n((q[0], abs(q[1]) + 1e-6, q[2]), 3); ww = np.array([1 / (d + 0.002) for _, _, d in near_]); sap[y, x] = (col[ids[[k for _, k, _ in near_]]] * ww[:, None]).sum(0) / ww.sum()
    # cut apart
    me.attributes.new("_tan", 'FLOAT', 'POINT').data.foreach_set("value", tan.astype(np.float32))
    bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table()
    for v, p in zip(bm.verts, co): v.co = p
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if all(ball[v.index] for v in f.verts)], context='FACES')
    bmesh.ops.delete(bm, geom=[v for v in bm.verts if not v.link_faces], context='VERTS')
    seen, isles = set(), []
    for v in bm.verts:
        if v in seen: continue
        isle, todo = {v}, [v]
        while todo:
            for e in todo.pop().link_edges:
                for q in e.verts:
                    if q not in isle: isle.add(q); todo.append(q)
        seen |= isle; isles.append(isle)
    isles.sort(key=len, reverse=True)
    for i in isles[2:]: bmesh.ops.delete(bm, geom=list(i), context='VERTS')            # (crumbs)
    leafy = {v.index for v in isles[1]}
    foot = np.array([v.co[:] for v in isles[1]]); foot = foot[np.linalg.norm(foot, axis=1) < 1.06].mean(0); foot /= np.linalg.norm(foot)
    for v in bm.verts:                                                                 # where a vine was cut from the ball it goes down into it, so no gap shows
        if v.is_boundary and v.index not in leafy: v.co *= 0.95 / max(v.co.length, 0.95)
    def part_of(want, name):
        q = bm.copy(); bmesh.ops.delete(q, geom=[v for v in q.verts if (v.index in leafy) != want], context='VERTS')
        o = ob.copy(); o.data = ob.data.copy(); o.name = o.data.name = name; bpy.context.scene.collection.objects.link(o); q.to_mesh(o.data); q.free(); o.data.update(); return o
    leaf, vines = part_of(True, 'leaf'), part_of(False, 'vines')
    # each thorn: where it grows from (the middle of its foot) and how far out on it a point is
    vc = coords(vines).astype(np.float64); vn = len(vc); vt = np.empty(vn, np.float32); vines.data.attributes['_tan'].data.foreach_get("value", vt); vt = vt > 0.5
    near = [[] for _ in range(vn)]
    for e in vines.data.edges:
        a, b_ = e.vertices; near[a].append(b_); near[b_].append(a)
    seen = np.zeros(vn, bool); root, out = np.zeros((vn, 3)), np.zeros(vn); thorns = 0
    for i in np.where(vt)[0]:
        if seen[i]: continue
        isle, todo = [i], [i]; seen[i] = True
        while todo:
            for j in near[todo.pop()]:
                if vt[j] and not seen[j]: seen[j] = True; isle.append(j); todo.append(j)
        if len(isle) < 40: continue
        p = vc[isle]; rr = np.linalg.norm(p, axis=1); lo_ = rr <= np.percentile(rr, 25); r_ = p[lo_].mean(0); tip = p[rr.argmax()]; ax = (tip - r_); ln = np.linalg.norm(ax); thorns += 1
        root[isle] = r_; out[isle] = np.clip((p - r_) @ ax / ln ** 2, 0, 1)
    print("thorns", thorns, "leaf", len(leafy), "ball", c0.round(3), round(r0, 3), "foot", foot.round(3))
    # the two halves, light; the thorns' marks come over from the full ones
    decimate(vines, 5600)
    lc = coords(vines).astype(np.float64); T = KDTree(vn)
    for i, p in enumerate(vc): T.insert(p, i)
    T.balance(); idx = np.array([T.find(p)[1] for p in lc])
    A = Vector(foot); UP = A.rotation_difference(Vector((0, 0, 1))).to_matrix()        # its leaves' foot up,
    lf = (np.array(UP) @ (coords(leaf).astype(np.float64)).T).T; far = lf[lf[:, 2].argsort()]; back = lf[np.hypot(lf[:, 0], lf[:, 1]) > 0.8 * np.hypot(lf[:, 0], lf[:, 1]).max()].mean(0)
    UP = Matrix.Rotation(math.pi - math.atan2(back[1], back[0]), 3, 'Z') @ UP          # and the leaves back
    halves = []
    for k, M in enumerate((Matrix.Identity(3), TURN)):
        o = vines if k == 0 else vines.copy()
        if k: o.data = vines.data.copy(); bpy.context.scene.collection.objects.link(o)
        R = np.array(UP @ M) * (1 if k == 0 else 0.985); halves.append((o, (R @ lc.T).T, (R @ root[idx].T).T))
    for o, p, r_ in halves:
        set_coords(o, p)
        for a in ('_tan',):
            if a in o.data.attributes: o.data.attributes.remove(o.data.attributes[a])
        o.data.attributes.new("_root", 'FLOAT_VECTOR', 'POINT').data.foreach_set("vector", np.c_[r_[:, 0], r_[:, 2], -r_[:, 1]].astype(np.float32).ravel()); o.data.attributes.new("_thorn", 'FLOAT', 'POINT').data.foreach_set("value", out[idx].astype(np.float32))
    only(halves[0][0], halves[1][0]); bpy.ops.object.join(); vines = bpy.context.view_layer.objects.active; vines.name = 'vines'
    if '_tan' in leaf.data.attributes: leaf.data.attributes.remove(leaf.data.attributes['_tan'])
    decimate(leaf, 700); set_coords(leaf, (np.array(UP) @ (coords(leaf).astype(np.float64) - foot * 0.97).T).T)
    bm.free(); bpy.data.objects.remove(ob); smooth(vines); smooth(leaf)
    # the ball, and how dark the vines make it where they lie on it: worked out by light, on its own map
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=1); orb = bpy.context.object; orb.name = orb.data.name = 'ball'; smooth(orb)
    m2 = orb.data; oc = coords(orb); li = np.empty(len(m2.loops), np.int32); m2.loops.foreach_get("vertex_index", li); q = oc[li]
    uu = 0.5 + np.arctan2(q[:, 0], -q[:, 1]) / (2 * math.pi); vv = 0.5 + np.arcsin(np.clip(q[:, 2], -1, 1)) / math.pi
    for p in m2.polygons:
        s0, k = p.loop_start, p.loop_total; f = uu[s0:s0 + k]; pole = np.abs(q[s0:s0 + k, 2]) > 0.9999
        if pole.any(): f[pole] = f[~pole].mean() if f[~pole].max() - f[~pole].min() < 0.5 else 1.0
        if f.max() - f.min() > 0.5: mid_ = f[(f > 0.01) & (f < 0.99)]; uu[s0:s0 + k] = np.where((f <= 0.01) | (f >= 0.99), 1.0 if mid_.mean() > 0.5 else 0.0, f)   # (its seam is a line of points: 0 on the one side, 1 on the other)
    m2.uv_layers[0].data.foreach_set("uv", np.c_[uu, vv].astype(np.float32).ravel())
    sc = bpy.context.scene; gpu(sc); sc.world = sc.world or bpy.data.worlds.new("W"); sc.world.light_settings.distance = 0.5
    bk = sc.render.bake; bk.target = 'IMAGE_TEXTURES'; bk.use_selected_to_active = False; bk.margin = 4; sc.cycles.samples = 64
    im = bpy.data.images.new('ao', TW, TH, alpha=False, float_buffer=True); im.colorspace_settings.name = 'Non-Color'
    mt = bpy.data.materials.new('ball'); mt.use_nodes = True; t = mt.node_tree; tx = t.nodes.new('ShaderNodeTexImage'); tx.image = im; t.nodes.active = tx; orb.data.materials.append(mt); only(orb); bpy.ops.object.bake(type='AO')
    dark = lin_px(im)[..., 0]
    # (the leaves' foot is up: the map was painted as the file stands, so it is turned with it)
    inv = np.array(UP.inverted()); wq = way.reshape(-1, 3) @ inv.T; eu = 0.5 + np.arctan2(wq[:, 0], -wq[:, 1]) / (2 * math.pi); ev = 0.5 + np.arcsin(np.clip(wq[:, 2], -1, 1)) / math.pi
    turned = sap[np.clip((ev * TH).astype(int), 0, TH - 1), np.clip((eu * TW).astype(int), 0, TW - 1)].reshape(TH, TW, 3)
    full = np.concatenate([turned * (0.34 + 0.66 * np.clip(dark, 0, 1)[..., None] ** 0.8), np.ones((TH, TW, 1))], -1)
    bs = t.nodes['Principled BSDF']; tx.image = image('sap', full); t.links.new(tx.outputs['Color'], bs.inputs['Base Color']); bs.inputs['Roughness'].default_value = 0.14
    # the vines' and the leaves' paint, and the shade between them
    vm = vines.material_slots[0].material; nt = vm.node_tree; bs = next(q for q in nt.nodes if q.type == 'BSDF_PRINCIPLED')
    for l in list(nt.links):
        if l.to_node == bs and l.to_socket.name in ('Normal', 'Metallic', 'Roughness'): nt.links.remove(l)
    # (its paint lies in patches on black: each one's edge is carried out over the black, or black hairs show along every seam once it is small)
    q = lin_px(paint_)[..., :3]; full_ = (q.sum(-1) > 0.06).astype(np.float64); full_ = np.minimum.reduce([full_] + [np.roll(full_, d, a) for a in (0, 1) for d in (-2, -1, 1, 2)]); lv = [(q * full_[..., None], full_)]   # (nor its own edge, which is part black already)
    while lv[-1][1].shape[0] > 4: c_, f_ = lv[-1]; lv.append(tuple(v.reshape(v.shape[0] // 2, 2, v.shape[1] // 2, 2, *v.shape[2:]).mean((1, 3)) for v in (c_, f_)))
    fill = lv[-1][0] / np.maximum(lv[-1][1], 1e-6)[..., None]
    for c_, f_ in lv[-2::-1]: up_ = fill.repeat(2, 0).repeat(2, 1); g_ = np.clip(f_ * 1.0, 0, 1)[..., None]; fill = np.where(g_ > 0, c_ + up_ * (1 - g_), up_)
    fill = fill.reshape(1024, h // 1024, 1024, w // 1024, 3).mean((1, 3)); nt.nodes['Image Texture'].image = image('bark', np.concatenate([fill, np.ones((1024, 1024, 1))], -1)); bs.inputs['Roughness'].default_value = 0.42; bs.inputs['Metallic'].default_value = 0
    sc.cycles.samples = 32
    for o in (vines, leaf):
        leaf.location = Vector(UP @ Vector(foot)) * 0.97; ao = np.clip(bake_ao(o, 0.45), 0, 1); s = 0.30 + 0.70 * ao ** 0.9; ca = o.data.color_attributes.new("Col", 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set("color", np.c_[s, s, s, np.ones(len(s))].astype(np.float32).ravel()); o.data.color_attributes.active_color = ca
    leaf.location = (0, 0, 0)
    print("tris", {o.name: sum(len(p.vertices) - 2 for p in o.data.polygons) for o in (vines, orb, leaf)}, "leaf reaches", coords(leaf).min(0).round(2), coords(leaf).max(0).round(2), "vines out to", round(float(np.linalg.norm(coords(vines), axis=1).max()), 3))
    json.dump({"foot": 0.97}, open(os.path.join(OUT, 'bulb.json'), 'w'))
    export(os.path.join(OUT, 'bulb.glb'), vines, orb, leaf)


def dummy():
    """The Sandbox's test dummy: a crash-test robot (yellow, hazard stripes, "Josh" taped on its face). It never moves on its own:
    the game only tips it about its feet when it is hit (index.html: dummyTilt), so it needs no bones, just its feet at the origin."""
    TALL = 50.0                                          # robot units, as js/avatar.js's robot
    def place(co):
        lo_, hi_ = co.min(0), co.max(0)
        base = co[co[:, 2] < lo_[2] + 0.04 * (hi_[2] - lo_[2])]   # the soles of its feet
        foot = Vector(((base[:, 0].min() + base[:, 0].max()) / 2, (base[:, 1].min() + base[:, 1].max()) / 2, lo_[2]))
        k = TALL / (hi_[2] - lo_[2])
        M = Matrix.Scale(k, 4) @ Matrix.Rotation(math.pi, 4, 'Z') @ Matrix.Translation(-foot)   # its face from -Y to +Y (glTF -Z)
        return M, {"tall": TALL, "chest": round(0.55 * TALL, 2)}
    ob, info = meshy(os.path.join(SRC, 'dummy', 'Meshy_AI_Josh_the_Lab_Bot_20261214_texture.blend'), place, 18000, 1024)
    json.dump(info, open(os.path.join(OUT, 'dummy.json'), 'w'))
    export(os.path.join(OUT, 'dummy.glb'), ob)


for n in WANT:
    globals()[n]()
