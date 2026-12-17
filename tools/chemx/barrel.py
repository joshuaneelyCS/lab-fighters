# The barrel of Chemical X: the owner's Meshy "X Barrel", made ready for the game.
#   Blender -b source_assets/chemx/x_barrel.blend -P tools/chemx/barrel.py -- <out dir> [pics|model|all] [samples]      (headless, on the CPU)
# pics    its pictures, from the full model: icon.png (the little icon, i-chemx in index.html) and pic.png (the results, media/present/chem-x.webp)
# model   the one the game draws live as it pours (js/ui/pour.js): cut in two where the lid meets its black ring, hollow, with a mouth;
#         a few thousand triangles that carry the full model's surface in two textures: nrm.png (which way it faces, in the barrel's own
#         space) and mat.png (red: how light it is, green: how open to the light, blue: how rough), and barrel.json (its points)
# tools/chemx/pack.py puts all of it where the game looks for it. The barrel stands along z, its X toward -y, 1.9 tall.
import bpy, bmesh, math, sys, os, json
import numpy as np
from mathutils import Vector
arg = sys.argv[sys.argv.index('--') + 1:]; OUT = arg[0]; WHAT = arg[1] if len(arg) > 1 else 'all'; SPP = int(arg[2]) if len(arg) > 2 else 256
os.makedirs(OUT, exist_ok=True)
CUT, SIZE, TRIS = 0.502, 1024, {'body': 6200, 'lid': 3400}       # where the lid ends; the textures; how many triangles each part keeps
MOUTH, FLOOR = 0.455, -0.80                                        # the inside: its radius, and where its bottom is

sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.use_denoising = True
for o in list(bpy.data.objects):
    if o.type != 'MESH': bpy.data.objects.remove(o)
HIGH = [o for o in bpy.data.objects if o.type == 'MESH'][0]
MAT = HIGH.data.materials[0]
def only(*obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[-1]

# ---------- its pictures ----------
def pics():
    sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'; cy.samples = SPP
    w = bpy.data.worlds.new('studio'); sc.world = w; w.use_nodes = True; nt = w.node_tree; bg = nt.nodes['Background']; bg.inputs[1].default_value = 0.30; bg.inputs[0].default_value = (0.60, 0.70, 0.95, 1)
    def lamp(at, size, power, col, to=(0, 0, 0)):
        l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.energy = power; l.color = col
        o = bpy.data.objects.new('l', l); o.location = at; o.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o)
    lamp((-2.9, -4.4, 1.7), (2.8, 3.2), 250, (1.0, 0.985, 0.96))            # the key, in front on the left, low enough to leave its top in shape
    lamp((-1.2, 0.6, 3.6), (0.9, 2.2), 26, (0.92, 0.95, 1.0))               # a strip over it: a sheen across the lid
    lamp((3.6, -1.2, 0.6), (1.0, 3.4), 120, (0.62, 0.78, 1.0))              # a cool strip down its right
    lamp((0.8, 3.4, 2.2), (3.0, 1.2), 130, (0.80, 0.70, 1.0))               # its edge, from behind
    lamp((0, -2.6, -2.8), (2.6, 1.0), 18, (0.72, 0.50, 1.0))                # a little violet from below
    cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; cam.lens = 85
    def shot(name, w_, h_, az, el, roll, dist, look=(0, 0, 0)):
        a, e = math.radians(az), math.radians(el); d = Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e)))
        co.location = Vector(look) + d * dist; q = (-d).to_track_quat('-Z', 'Y'); co.rotation_euler = q.to_euler(); co.rotation_euler.rotate_axis('Z', math.radians(roll))
        sc.render.resolution_x, sc.render.resolution_y = w_, h_; cam.sensor_fit = 'VERTICAL'; sc.render.filepath = os.path.join(OUT, name); bpy.ops.render.render(write_still=True)
    shot('icon.png', 640, 880, 0, 9, 0, 7.6)
    shot('pic.png', 900, 1120, -16, 13, -9, 8.2)

# ---------- the light one ----------
def part(name, keep_above):
    o = HIGH.copy(); o.data = HIGH.data.copy(); o.name = name; sc.collection.objects.link(o)
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, CUT), plane_no=(0, 0, 1), clear_inner=keep_above, clear_outer=not keep_above)
    bm.to_mesh(o.data); bm.free(); return o
def light(src, name):
    o = src.copy(); o.data = src.data.copy(); o.name = name; sc.collection.objects.link(o); only(o)
    d = o.modifiers.new('d', 'DECIMATE'); d.ratio = TRIS[name] / len(o.data.polygons); d.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
    o.data.materials.clear()
    while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
    o.data.uv_layers.new(name='uv'); bpy.ops.object.shade_smooth(); return o
def lathe(prof, n=56):                                              # [(radius, z)...] turned round z → (points, normals, triangles), facing the left of the way it runs
    P, N, T = [], [], []
    for (r0, z0), (r1, z1) in zip(prof, prof[1:]):
        l = math.hypot(r1 - r0, z1 - z0); nr, nz = (z1 - z0) / l, -(r1 - r0) / l; b = len(P)
        for i in range(n + 1):
            a = 2 * math.pi * i / n; s, c = math.sin(a), math.cos(a)
            for r, z in ((r0, z0), (r1, z1)): P.append((r * s, r * c, z)); N.append((nr * s, nr * c, nz))
        for i in range(n): q = b + i * 2; T += [(q, q + 2, q + 1), (q + 1, q + 2, q + 3)]
    return P, N, T
def bake(hi, lo):
    cy.samples = 64; sc.render.bake.use_selected_to_active = True; sc.render.bake.cage_extrusion = 0.02; sc.render.bake.max_ray_distance = 0.05; sc.render.bake.margin = 8; sc.render.bake.use_clear = False
    out = {}
    m = bpy.data.materials.new('bake'); m.use_nodes = True; nt = m.node_tree; tex = nt.nodes.new('ShaderNodeTexImage'); nt.nodes.active = tex
    for o in lo: o.data.materials.clear(); o.data.materials.append(m)
    bs = [n for n in MAT.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'][0]
    met = bs.inputs['Metallic']; [MAT.node_tree.links.remove(l) for l in list(met.links)]; met.default_value = 0      # (as a metal it would have no colour to bake)
    for kind in ('NORMAL', 'DIFFUSE', 'AO', 'ROUGHNESS'):
        im = bpy.data.images.new(kind, SIZE, SIZE, float_buffer=True); im.colorspace_settings.name = 'Non-Color'; tex.image = im
        sc.render.bake.normal_space = 'OBJECT'; sc.render.bake.use_pass_direct = sc.render.bake.use_pass_indirect = False; sc.render.bake.use_pass_color = True
        for h, l in zip(hi, lo):
            for o in bpy.data.objects: o.hide_render = o not in (h, l) and not (kind == 'AO' and o in hi)
            only(h, l); bpy.ops.object.bake(type=kind)
        a = np.empty(SIZE * SIZE * 4, dtype=np.float32); im.pixels.foreach_get(a); out[kind] = a.reshape(SIZE, SIZE, 4); print('BAKED', kind, out[kind][..., :3].mean())
    return out
def save(name, rgb):
    im = bpy.data.images.new(name, SIZE, SIZE); im.colorspace_settings.name = 'Non-Color'; a = np.ones((SIZE, SIZE, 4), dtype=np.float32); a[..., :3] = np.clip(rgb, 0, 1); im.pixels.foreach_set(a.ravel())
    im.filepath_raw = os.path.join(OUT, name + '.png'); im.file_format = 'PNG'; im.save()
def model():
    hi = [part('h_body', False), part('h_lid', True)]; lo = [light(hi[0], 'body'), light(hi[1], 'lid')]
    only(*lo); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(58), island_margin=0.006, area_weight=0.4); bpy.ops.object.mode_set(mode='OBJECT')
    b = bake(hi, lo); grey = b['DIFFUSE'][..., :3] @ np.array([0.2126, 0.7152, 0.0722])
    save('nrm', b['NORMAL'][..., :3]); save('mat', np.stack([np.clip(grey, 0, 1) ** (1 / 2.2), b['AO'][..., 0], b['ROUGHNESS'][..., 0]], -1))
    # the parts that aren't in the owner's model, since it was never open: the mouth and the inside, and the lid's underside with its seal
    more = {'body': [(0.553, CUT - 0.03), (0.553, CUT + 0.018), (0.540, CUT + 0.030), (MOUTH + 0.018, CUT + 0.030), (MOUTH, CUT + 0.016), (MOUTH, FLOOR + 0.06), (MOUTH - 0.06, FLOOR), (0.0001, FLOOR)],
            'lid': [(0.0001, CUT + 0.085), (0.40, CUT + 0.085), (0.415, CUT + 0.004), (0.442, CUT + 0.004), (0.450, CUT + 0.06), (0.535, CUT + 0.06), (0.545, CUT - 0.002), (0.60, CUT + 0.05)]}
    res = {'mouth': MOUTH, 'lip': CUT + 0.030, 'floor': FLOOR, 'cut': CUT, 'parts': {}}
    for o in lo:
        me = o.data; me.calc_loop_triangles(); uv = me.uv_layers[0].data; seen, P, N, UV, M, T = {}, [], [], [], [], []
        for t in me.loop_triangles:
            tri = []
            for li, vi in zip(t.loops, t.vertices):
                u = uv[li].uv; k = (vi, round(u.x, 5), round(u.y, 5))
                if k not in seen: seen[k] = len(P); P.append(tuple(me.vertices[vi].co)); N.append(tuple(me.vertices[vi].normal)); UV.append((u.x, u.y)); M.append(0)
                tri.append(seen[k])
            T.append(tri)
        p, n, t = lathe(more[o.name]); b0 = len(P); P += p; N += n; UV += [(0, 0)] * len(p); M += [1 if o.name == 'body' else 2] * len(p); T += [tuple(i + b0 for i in q) for q in t]
        res['parts'][o.name] = {'p': [[round(c, 5) for c in v] for v in P], 'n': [[round(c, 4) for c in v] for v in N], 'uv': [[round(c, 5) for c in v] for v in UV], 'm': M, 't': [list(q) for q in T]}
        print('PART', o.name, len(P), 'points', len(T), 'triangles')
    json.dump(res, open(os.path.join(OUT, 'barrel.json'), 'w'))
if WHAT in ('pics', 'all'): pics()
if WHAT in ('model', 'all'): model()
