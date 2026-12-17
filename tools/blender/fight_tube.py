# The FIGHT tube: the owner's Meshy "Aqua Stasis Chamber" made ready for the game (js/ui/tube.js draws it).
#   Blender -b --factory-startup --python tools/blender/fight_tube.py -- <stasis_chamber.blend> <out folder>
# then  python tools/tube_embed.py <out folder>   (writes js/tube-model.js)
# Meshy's model is one welded shell, its glass painted on and its hoses stiff. This takes it apart:
#   - the glass (a plain cylinder) goes: the game renders real glass there;
#   - the hoses go: the two pairs out of the collars, cut off at the collar, and the two loops at the dome. The game hangs
#     its own in their place, as ropes that swing; hoses.json says where they were attached;
#   - the base goes: it stands in the Home painting already, where the robot stands on it (home_platform.py);
#   - what's left, the cap, is thinned, its never-seen back dropped (the camera is always in front), laid out on a new
#     texture with the front given the most room, and the original's paint baked onto it: colour, normals, and one
#     picture of occlusion (red), roughness (green) and metal (blue). Its lamps are told by their colour (js/ui/tube.js).
import bpy, bmesh, sys, os, json, math
import numpy as np
from mathutils import Vector

src, out = sys.argv[sys.argv.index('--') + 1:][:2]
os.makedirs(out, exist_ok=True)
R_GLASS, Z_BASE, Z_CAP = 0.325, -0.80, 0.235       # the glass's radius, and where it meets the base and the cap
TRIS = {'cap': 18000}
SIZE = 2048

bpy.ops.wm.open_mainfile(filepath=src, load_ui=False, use_scripts=False)
sc = bpy.context.scene
hi = next(o for o in bpy.data.objects if o.type == 'MESH')
for o in list(bpy.data.objects):
    if o is not hi: bpy.data.objects.remove(o)
mat = hi.data.materials[0]
nt = mat.node_tree
bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
col_img = bsdf.inputs['Base Color'].links[0].from_node.image

# ---- the parts, by place ----
me = hi.data
nf = len(me.polygons)
cen = np.empty(nf * 3, 'f'); me.polygons.foreach_get('center', cen); cen = cen.reshape(-1, 3)
nor = np.empty(nf * 3, 'f'); me.polygons.foreach_get('normal', nor); nor = nor.reshape(-1, 3)
x, y, z = cen.T
r = np.hypot(x, y)
glass = (r < R_GLASS + 0.006) & (z > Z_BASE + 0.003) & (z < Z_CAP + 0.012)
# the hoses. Past a collar's rim (a plane square to the collar's axis, found from its glowing band) all is hose; the loops are
# what stands out from the dome, followed into it as far as their dark rubber goes
W, H = col_img.size
px = np.empty(W * H * 4, 'f'); col_img.pixels.foreach_get(px); px = px.reshape(H, W, 4)
ls = np.empty(nf, 'i'); me.polygons.foreach_get('loop_start', ls)
uv = np.empty(len(me.loops) * 2, 'f'); me.uv_layers.active.data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
u = (uv[ls] + uv[ls + 1] + uv[ls + 2]) / 3
c = px[np.clip((u[:, 1] * H).astype(int), 0, H - 1), np.clip((u[:, 0] * W).astype(int), 0, W - 1), :3]
hose = np.zeros(nf, bool); att = {}
AX = np.array([0.468, 0.238, 0.851]); RIM = 0.060
for s in (-1, 1):
    near = (s * x > 0.30) & (z > 0.52) & (z < 0.72) & (c[:, 0] > 0.55) & (c[:, 2] < c[:, 0] * 0.6)
    b = np.array([s * 0.403, 0.046, 0.592]); a = AX * [s, 1, 1]
    print('collar', s, 'band at', cen[near].mean(0).round(3))
    d = (cen - b) @ a
    hose |= (s * x > 0.30) & (z > 0.55) & (d > RIM)
    att['collar' + ('R' if s > 0 else 'L')] = {'at': (b + a * (RIM - 0.012)).tolist(), 'axis': a.tolist()}
rubber = (c.max(1) < 0.36) & (c[:, 2] - c[:, 0] < 0.075)
seed = (r > 0.186) & (abs(x) < 0.30) & (z > 0.632) & (z < 0.84)
lv = np.empty(len(me.loops), 'i'); me.loops.foreach_get('vertex_index', lv)
tri = lv[ls[:, None] + np.arange(3)]
can = (rubber & (r > 0.125) & (abs(x) < 0.30) & (z > 0.62) & (z < 0.90)) | seed
got = seed.copy(); nv = len(me.vertices)
for _ in range(60):
    v = np.zeros(nv, bool); v[tri[got].ravel()] = True
    new = can & v[tri].any(1)
    if (new == got).all(): break
    got = new | got
for _ in range(2):                                 # (a little more, so no rubber is left standing on the dome)
    v = np.zeros(nv, bool); v[tri[got].ravel()] = True
    got |= v[tri].any(1) & (z > 0.62) & (r > 0.12)
for s in (-1, 1):
    g = got & (s * x > 0)
    top = g & (z > np.percentile(z[g], 98)); low = g & (z < np.percentile(z[g], 4))
    att['loop' + ('R' if s > 0 else 'L')] = {'from': cen[top].mean(0).tolist(), 'to': cen[low].mean(0).tolist(), 'mid': cen[g & (r > np.percentile(r[g], 97))].mean(0).tolist()}
hose |= got
print(json.dumps(att, indent=1)); print('glass', glass.sum(), 'hoses', hose.sum(), 'of', nf)
json.dump(att, open(os.path.join(out, 'hoses.json'), 'w'))

# ---- the cap, thinned from its own full-detail copy ----
drop = glass | hose
def spot(p):                                       # the layout's point for the paint at p: what a closed hole is painted with
    return u[np.argmin(((cen - np.array(p)) ** 2).sum(1))].tolist()
STEEL, RUBBER = spot((0, -0.172, 0.74)), spot((0.50, 0.10, 0.80))
def part(name, keep):
    o = hi.copy(); o.data = hi.data.copy(); o.name = name; sc.collection.objects.link(o)
    bm = bmesh.new(); bm.from_mesh(o.data); bm.faces.ensure_lookup_table()
    bmesh.ops.delete(bm, geom=[f for f in bm.faces if not keep[f.index]], context='FACES')
    # loose crumbs left at the cuts
    seen = set(); kill = []
    for f in bm.faces:
        if f in seen: continue
        st = [f]; seen.add(f); isl = []
        while st:
            g = st.pop(); isl.append(g)
            for e in g.edges:
                for h in e.link_faces:
                    if h not in seen: seen.add(h); st.append(h)
        if len(isl) < 4000: kill += isl
    bmesh.ops.delete(bm, geom=kill, context='FACES')
    # close the small holes the hoses left (never the tube's own two ends)
    ed = [e for e in bm.edges if e.is_boundary]; seen = set(); loops = []
    for e in ed:
        if e in seen: continue
        st = [e]; seen.add(e); lp = []
        while st:
            g = st.pop(); lp.append(g)
            for v in g.verts:
                for h in v.link_edges:
                    if h.is_boundary and h not in seen: seen.add(h); st.append(h)
        loops.append(lp)
    n = 0
    for lp in loops:
        c0 = sum((e.verts[0].co for e in lp), Vector()) / len(lp); size = max((e.verts[0].co - c0).length for e in lp)
        if size < 0.10:
            new = bmesh.ops.holes_fill(bm, edges=lp, sides=0)['faces']; n += 1
            for f in new:
                for l in f.loops: l[bm.loops.layers.uv.active].uv = RUBBER if abs(c0.x) > 0.3 else STEEL
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 3])
    bm.to_mesh(o.data); bm.free(); print(name, 'full', len(o.data.polygons), 'faces, holes closed', n)
    return o
full = {'cap': part('cap', ~drop & (z > 0))}
low = {}
for name, f in full.items():
    o = f.copy(); o.data = f.data.copy(); o.name = name + '_low'; sc.collection.objects.link(o)
    # what the camera never sees: the back of it
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.delete(bm, geom=[g for g in bm.faces if g.normal.y > 0.45 and g.calc_center_median().y > 0.05], context='FACES')
    bm.to_mesh(o.data); bm.free()
    m = o.modifiers.new('d', 'DECIMATE'); m.ratio = min(1, TRIS[name] / len(o.data.polygons)); m.use_collapse_triangulate = True
    bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.modifier_apply(modifier='d'); o.select_set(False)
    low[name] = o; print(name, 'low', len(o.data.polygons))

# ---- one mesh, one new layout: the front gets the most of it ----
bpy.ops.object.select_all(action='DESELECT')
for o in low.values(): o.select_set(True)
lo = low['cap']; bpy.context.view_layer.objects.active = lo; lo.data.materials.clear(); lo.name = 'tube'
while lo.data.uv_layers: lo.data.uv_layers.remove(lo.data.uv_layers[0])
lo.data.uv_layers.new(name='uv')
for p in lo.data.polygons: p.use_smooth = True
lo.data.set_sharp_from_angle(angle=math.radians(38))
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(74), island_margin=0.0, area_weight=0.3, scale_to_bounds=False)
bpy.ops.object.mode_set(mode='OBJECT')
bm = bmesh.new(); bm.from_mesh(lo.data); ul = bm.loops.layers.uv.active; bm.faces.ensure_lookup_table()
seen = set()
for f in bm.faces:                                 # each island sized by how much of it faces the camera
    if f.index in seen: continue
    st = [f]; seen.add(f.index); isl = []
    while st:
        g = st.pop(); isl.append(g)
        for l in g.loops:
            o2 = l.link_loop_radial_next
            if o2 is l or o2.face.index in seen: continue
            if (l[ul].uv - o2.link_loop_next[ul].uv).length < 1e-5 and (l.link_loop_next[ul].uv - o2[ul].uv).length < 1e-5: seen.add(o2.face.index); st.append(o2.face)
    A = sum(g.calc_area() for g in isl) or 1e-9; face = sum(max(0, -g.normal.y) * g.calc_area() for g in isl) / A
    k = 0.42 + 0.58 * min(1, face * 1.6)
    for g in isl:
        for l in g.loops: l[ul].uv = l[ul].uv * k
bm.to_mesh(lo.data); bm.free()
bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
bpy.ops.uv.pack_islands(rotate=True, margin_method='FRACTION', margin=0.0022, shape_method='CONCAVE')
bpy.ops.object.mode_set(mode='OBJECT')

# ---- bake ----
sc.render.engine = 'CYCLES'; sc.cycles.samples = 1
try:
    cp = bpy.context.preferences.addons['cycles'].preferences; cp.compute_device_type = 'METAL'; cp.get_devices()
    for d in cp.devices: d.use = True
    sc.cycles.device = 'GPU'
except Exception as e: print('cpu bake', e)
bk = bpy.data.materials.new('bake'); bk.use_nodes = True; lo.data.materials.append(bk)
def target(name, data):
    im = bpy.data.images.new(name, SIZE, SIZE, alpha=False, float_buffer=False); im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
    n = bk.node_tree.nodes.new('ShaderNodeTexImage'); n.image = im; bk.node_tree.nodes.active = n; return im
for o in bpy.data.objects: o.select_set(False)
hi.hide_render = True
for o in full.values(): o.select_set(True); o.hide_render = False
lo.select_set(True); bpy.context.view_layer.objects.active = lo
B = dict(use_selected_to_active=True, cage_extrusion=0.006, max_ray_distance=0.02, margin=12)
def emit(sock):                                    # bake a socket's own value, as light given off
    outn = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); em = nt.nodes.get('EM') or nt.nodes.new('ShaderNodeEmission'); em.name = 'EM'
    nt.links.new(sock, em.inputs['Color']); nt.links.new(em.outputs[0], outn.inputs['Surface'])
def save(im, name): im.filepath_raw = os.path.join(out, name); im.file_format = 'PNG'; im.save(); print('baked', name)
im = target('col', False); emit(bsdf.inputs['Base Color'].links[0].from_socket); bpy.ops.object.bake(type='EMIT', **B); save(im, 'col.png')
im = target('mr', True); emit(bsdf.inputs['Metallic'].links[0].from_node.inputs[0].links[0].from_socket); bpy.ops.object.bake(type='EMIT', **B); save(im, 'mr.png')
nt.links.new(bsdf.outputs[0], next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL').inputs['Surface'])
im = target('nrm', True); bpy.ops.object.bake(type='NORMAL', normal_space='TANGENT', **B); save(im, 'nrm.png')
for o in full.values(): o.select_set(False); o.hide_render = True   # occlusion: of the finished shape, the glass gone
sc.cycles.samples = 48; sc.world = bpy.data.worlds.new('w'); sc.world.light_settings.distance = 0.16
im = target('ao', True); bpy.ops.object.bake(type='AO', margin=12); save(im, 'ao.png')

# ---- the mesh: positions, normals, layout ----
m = lo.data; m.calc_loop_triangles()
nl = len(m.loops); cn = np.empty(nl * 3, 'f'); m.corner_normals.foreach_get('vector', cn); cn = cn.reshape(-1, 3)
vi = np.empty(nl, 'i'); m.loops.foreach_get('vertex_index', vi)
co = np.empty(len(m.vertices) * 3, 'f'); m.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
uu = np.empty(nl * 2, 'f'); m.uv_layers[0].data.foreach_get('uv', uu); uu = uu.reshape(-1, 2)
row = np.concatenate([co[vi], cn.round(2), uu.round(5)], 1)
uq, inv = np.unique(row.round(5), axis=0, return_inverse=True)
tr = np.array([t.loops[:] for t in m.loop_triangles]); tr = inv.ravel()[tr]
np.savez(os.path.join(out, 'mesh.npz'), v=uq.astype('f'), t=tr.astype('i'))
print('mesh', len(uq), 'verts', len(tr), 'tris')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, 'built.blend'), compress=True)
