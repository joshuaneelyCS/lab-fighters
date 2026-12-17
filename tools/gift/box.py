# The gift box the present on Home opens into (js/ui/daily.js): the present with its lid off, seen from over it. Its own pink paper for
# walls, its ribbon over each of them, the owner's bow at the top, and nine pockets let into a dark violet tray, a small arrow from each to
# the next. (What stands in a pocket, and the panel behind it, are the page's: css/daily.css.)
#   Blender -b --factory-startup -P tools/gift/box.py -- <neon-surprise.stl> <out dir> [samples] [scale]
# Headless, on the GPU where Cycles has one. Two renders from the same place: box, and way (every arrow lit).
# tools/gift/box_pack.py cuts them into media/gift/{box,way}.webp. The sizes are LAY in both, and
# --S, --t, --g, --m in css/daily.css.
import bpy, bmesh, math, os, sys
import numpy as np
from mathutils import Vector
A = sys.argv[sys.argv.index('--') + 1:]; STL, OUT = A[0], A[1]; SPP = int(A[2]) if len(A) > 2 else 64; SCALE = float(A[3]) if len(A) > 3 else 3
S, T, G, M = 372., 84., 26., 34.                                      # LAY, in the screen's px: the box, a pocket, between two, from the box's edge to the first
VIEW = (13., 76., 13., 13.)                                           # what the picture shows past the box: left, above, right, below
U = S / 10                                                            # px to one of Blender's units. x right, z up, y away from you; the rim is at y 0
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SPP; cy.use_denoising = True; cy.max_bounces = 8; cy.sample_clamp_indirect = 6; cy.caustics_reflective = False
P = bpy.context.preferences.addons['cycles'].preferences; P.compute_device_type = 'METAL'; P.get_devices()
for d in P.devices: d.use = True
cy.device = 'GPU'; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '16'
lin = lambda h: tuple((c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4) for c in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)))
def mat(name, col, metal=0., rough=.3, coat=0., emit=None, power=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; col = lin(col) if isinstance(col, str) else col
    for k, v in {'Base Color': (*col, 1), 'Metallic': metal, 'Roughness': rough, 'Coat Weight': coat, 'Coat Roughness': .06}.items(): b.inputs[k].default_value = v
    if emit: b.inputs['Emission Color'].default_value = (*(lin(emit) if isinstance(emit, str) else emit), 1); b.inputs['Emission Strength'].default_value = power
    return m
PINK, DEEP, RIB, NEON = (1., .016, .22), (.66, .006, .22), (.006, .46, .78), (.02, .78, 1.)      # the present's own paint (tools/gift/present.py)
paper = mat('paper', PINK, .30, .27, .8, PINK, .20); ribbon = mat('ribbon', RIB, .25, .30, .35, RIB, .16); hem = mat('hem', NEON, 0, .3, 0, NEON, 1.9)
tray = mat('tray', '#2a1848', .10, .30, .8, '#1d1036', .5); floor = mat('floor', '#0f091b', 0, .6)
dull = mat('dull', '#5b3f8f', .2, .3, .8, '#4a2f80', .5); lit = mat('lit', '#ffe6ff', 0, .25, 0, '#ff8af2', 2.6)

def obj(bm, name, m, smooth=.6):
    me = bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(m)
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=smooth); o.select_set(False); return o
def rrect(cx, cz, w, h, r, n=12):                                      # a rounded rectangle's outline
    return [(cx + sx * (w / 2 - r) + r * math.cos(a0 + math.pi / 2 * i / n), cz + sz * (h / 2 - r) + r * math.sin(a0 + math.pi / 2 * i / n)) for sx, sz, a0 in ((1, 1, 0), (-1, 1, math.pi / 2), (-1, -1, math.pi), (1, -1, 1.5 * math.pi)) for i in range(n + 1)]
def cutout(name, loops, y0, y1, bevel, m):                             # a slab from y0 (toward you) back to y1 with holes in it: the first loop is its outline
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = (y1 - y0) / 2 - bevel; c.bevel_depth = bevel; c.bevel_resolution = 5; c.offset = -bevel
    for l in loops: s = c.splines.new('POLY'); s.points.add(len(l) - 1); s.use_cyclic_u = True; [setattr(p, 'co', (x, z, 0, 1)) for p, (x, z) in zip(s.points, l)]
    o = bpy.data.objects.new(name, c); sc.collection.objects.link(o); o.rotation_euler = (math.pi / 2, 0, 0); o.location = (0, (y0 + y1) / 2, 0); c.materials.append(m); return o
def pipe(name, loop, y, r, m, flat=1.):                                # a line of light, or of metal, along a loop
    c = bpy.data.curves.new(name, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 5; s = c.splines.new('POLY'); s.points.add(len(loop) - 1); s.use_cyclic_u = True
    for p, (x, z) in zip(s.points, loop): p.co = (x, 0, z, 1)
    o = bpy.data.objects.new(name, c); sc.collection.objects.link(o); o.location = (0, y, 0); o.scale = (1, flat, 1); c.materials.append(m); return o

# ---------- the box ----------
at = lambda c, r: ((M + T / 2 + c * (T + G) - S / 2) / U, (S / 2 - M - T / 2 - r * (T + G)) / U)          # a pocket's middle
t, wall = T / U, 22 / U
PLACE = [(0, 0), (1, 0), (2, 0), (2, 1), (1, 1), (0, 1), (0, 2), (1, 2), (2, 2)]                             # day by day: along, down, back, down, along
cutout('walls', [rrect(0, 0, 10, 10, .95), rrect(0, 0, 10 - 2 * wall, 10 - 2 * wall, .5)], 0, 2.4, .15, paper)
pipe('lip', rrect(0, 0, 10 - 2 * wall + .02, 10 - 2 * wall + .02, .5), .13, .045, mat('lip', (1., .12, .42), .3, .2, 1, PINK, .5))
cutout('tray', [rrect(0, 0, 10 - 2 * wall + .1, 10 - 2 * wall + .1, .5)] + [rrect(*at(c, r), t, t, .46) for c, r in PLACE], .62, 1.75, .075, tray)
for c, r in PLACE:
    x, z = at(c, r); bm = bmesh.new(); bm.faces.new([bm.verts.new((a, 0, b)) for a, b in ((-t / 2 - .1, -t / 2 - .1), (t / 2 + .1, -t / 2 - .1), (t / 2 + .1, t / 2 + .1), (-t / 2 - .1, t / 2 + .1))]); obj(bm, 'floor', floor).location = (x, 1.62, z)
# the way: a rounded arrow between each pocket and the next, let into the tray
arrows = []
for (c0, r0), (c1, r1) in zip(PLACE, PLACE[1:]):
    (xa, za), (xb, zb) = at(c0, r0), at(c1, r1); d = Vector((xb - xa, zb - za)).normalized(); n = Vector((-d.y, d.x)); mid = Vector(((xa + xb) / 2, (za + zb) / 2)); k = .215
    pts = [mid + d * a * k + n * b * k for a, b in ((-1.05, 1.55), (-.25, 1.55), (1.15, 0), (-.25, -1.55), (-1.05, -1.55), (.35, 0))]
    arrows.append(cutout('arrow', [[tuple(p) for p in pts][::-1]], .52, .70, .05, dull))
# ---------- the ribbon over the middle of each wall, and the bow ----------
def strap(name, w, x0, x1, upright):
    for a, b, m, y in ((-w, w, ribbon, -.055), (-w + .05, -w + .14, hem, -.075), (w - .14, w - .05, hem, -.075)):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); lo, hi = ((a, y, x0), (b, 2.3, x1)) if upright else ((x0, y, a), (x1, 2.3, b))
        for v in bm.verts: v.co = Vector([l if c < 0 else h for c, l, h in zip(v.co, lo, hi)])
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=.14 if m is ribbon else .12, segments=5, affect='EDGES', profile=.5); obj(bm, name, m)
e = .045
for s in (1, -1): q = sorted((s * (5 - wall - e), s * (5 + e))); strap('rib', .62, *q, True); strap('rib', .62, *q, False)
raw = np.fromfile(STL, np.dtype([('n', '<f4', 3), ('v', '<f4', (3, 3)), ('a', '<u2')]), offset=84); V = raw['v'].reshape(-1, 3).astype(np.float64); lo, hi = V.min(0), V.max(0); k = 50 / (hi[2] - lo[2])
V = (V - [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]]) * k; V = V.reshape(-1, 3, 3); V = V[V[..., 2].min(1) > 35.3]; lo, hi = V.reshape(-1, 3).min(0), V.reshape(-1, 3).max(0); print('the bow:', lo.round(1), hi.round(1), len(V))
me = bpy.data.meshes.new('bow'); n = len(V); me.vertices.add(n * 3); me.vertices.foreach_set('co', V.ravel()); me.loops.add(n * 3); me.loops.foreach_set('vertex_index', np.arange(n * 3)); me.polygons.add(n); me.polygons.foreach_set('loop_start', np.arange(0, n * 3, 3)); me.update(calc_edges=True)
bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bm.to_mesh(me); bm.free(); me.shade_smooth()
bow = bpy.data.objects.new('bow', me); sc.collection.objects.link(bow); k = 4.7 / (hi[0] - lo[0]); bow.scale = (k,) * 3; bow.location = (-(lo[0] + hi[0]) / 2 * k, -.55 - (lo[1] + hi[1]) / 2 * k * 0, 4.62 - lo[2] * k)
bm_ = bpy.data.materials.new('bowm'); bm_.use_nodes = True; N, L = bm_.node_tree.nodes, bm_.node_tree.links; b = N['Principled BSDF']                # its own edges glow, as on the present
g = N.new('ShaderNodeNewGeometry'); r = N.new('ShaderNodeMapRange'); r.interpolation_type = 'SMOOTHSTEP'; r.inputs[1].default_value = .515; r.inputs[2].default_value = .56; r.inputs[3].default_value = .22; r.inputs[4].default_value = 1.7; L.new(g.outputs['Pointiness'], r.inputs[0])
for a_, v in {'Base Color': (*RIB, 1), 'Metallic': .25, 'Roughness': .30, 'Coat Weight': .35, 'Emission Color': (*NEON, 1)}.items(): b.inputs[a_].default_value = v
L.new(r.outputs[0], b.inputs['Emission Strength']); me.materials.append(bm_)

# ---------- light and camera ----------
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.05, .09, .2, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .7
def area(at, to, size, col, power):
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.color = col; l.energy = power; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o)
    o.location = at; o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y'); o.visible_camera = False
area((-4, -10, 11), (0, 0, 0), (9, 4), (1., .97, .95), 1250)
area((9, -8, 4), (0, 0, 0), (3, 10), (.55, .80, 1.), 320)
area((-10, -5, -3), (0, 0, 0), (2, 10), (.12, .70, 1.), 420)
area((-2, -3.2, 8), (0, .4, 4.6), (7, .7), (1., .95, .97), 150)                          # a bright line along the top of the walls
area((2, -7, -11), (0, 0, -3), (12, 2), (.75, .25, 1.), 360)
W, H = S + VIEW[0] + VIEW[2], S + VIEW[1] + VIEW[3]; D = 34.
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam; cam.location = (0, -D, 0); cam.rotation_euler = (math.pi / 2, 0, 0); cd = cam.data
cd.sensor_fit = 'HORIZONTAL'; cd.angle = 2 * math.atan(W / U / 2 / D); cd.shift_x = (VIEW[2] - VIEW[0]) / 2 / W; cd.shift_y = (VIEW[1] - VIEW[3]) / 2 / W
sc.render.resolution_x, sc.render.resolution_y = round(W * SCALE), round(H * SCALE); sc.render.film_transparent = True
for shot in ('box', 'way'):
    for a in arrows: a.data.materials[0] = lit if shot == 'way' else dull
    sc.render.filepath = os.path.join(OUT, shot + '.png'); bpy.ops.render.render(write_still=True); print('rendered', shot)
