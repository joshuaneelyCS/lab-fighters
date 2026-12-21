# The mystery crate on Home (js/ui/crate.js), 1: built here, lit and rendered as it stands on the lab's floor, seen by the home painting's own camera (HOMEBOT's numbers in
# index.html), the present's mirror image on the other side of the room (tools/gift/present.py: the same line on the floor, the same turn, the other way).
#   Blender -b --factory-startup -P tools/crate/crate.py -- <out folder> [samples] [pixels to one of the painting's] [states, e.g. abc]
# Headless, on the graphics chip. A black armoured crate. Its lock is a keyhole of thick glass, empty: Chemical X is the key. The room's light, the light that leaks out from
# under its lid and the light of the liquid in its keyhole are rendered apart, each white, so the game can give them any colour and turn them up and down.
#   a: sealed. b: unlocked, its clasps down and its lid a little up. c: open, the lid thrown back.
# For each: <s>_base.npy (RGBA, premultiplied, linear), <s>_seam.npy, <s>_key.npy, <s>_mask.npy (the hole in the keyhole's glass), floor_<s>_on, _seam, _key; and floor_off. tools/crate/pack.py makes
# the game's pictures of them, and meta.json says where the keyhole, the plate and the corners are, in the painting's px.
import bpy, sys, os, math, json, numpy as np, bmesh
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--') + 1:]; OUT = a[0]; SPP = int(a[1]) if len(a) > 1 else 192; PX = float(a[2]) if len(a) > 2 else 3; STATES = a[3] if len(a) > 3 else 'abc'; os.makedirs(OUT, exist_ok=True)
F, CX, CY = 2024., 470., 583.6; FLOOR = -62.9
SPOT = (155., 1240.); TURN = 27.                                       # (the present's: 785 = 470 + 315, and -27)
BOX = (-40, 960, 350, 1330)                                            # the picture's box, in the painting's px
D = F * -FLOOR / (SPOT[1] - CY); AT = Vector(((SPOT[0] - CX) / F * D, D, FLOOR))
W, DP, FOOT, SEAM, GAP, TOP = 13.4, 10.6, 1.0, 9.0, .42, 13.4          # how wide and deep it is; its body's foot, the seam under its lid, how wide that is, and its top

bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
root = bpy.data.objects.new('crate', None); sc.collection.objects.link(root)
lidP = bpy.data.objects.new('lid', None); sc.collection.objects.link(lidP); lidP.parent = root; lidP.location = (0, DP / 2, SEAM + GAP)    # (the lid turns about its back edge)

# ---------- what it is made of ----------
def mat(name, col, metal, rough, coat=0., bump=0., edge=None, scale=1.4):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes, nt.links; b = N['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Metallic'].default_value = metal; b.inputs['Roughness'].default_value = rough; b.inputs['Coat Weight'].default_value = coat; b.inputs['Coat Roughness'].default_value = .12
    tc = N.new('ShaderNodeTexCoord'); nz = N.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = scale; nz.inputs['Detail'].default_value = 6; L.new(tc.outputs['Object'], nz.inputs['Vector'])
    r = N.new('ShaderNodeMapRange'); r.inputs[1].default_value = .3; r.inputs[2].default_value = .7; r.inputs[3].default_value = rough * .75; r.inputs[4].default_value = min(1, rough * 1.35); L.new(nz.outputs[0], r.inputs[0]); L.new(r.outputs[0], b.inputs['Roughness'])
    if edge:                                                           # worn bright along its edges
        bv = N.new('ShaderNodeBevel'); bv.samples = 6; bv.inputs[0].default_value = .13; g = N.new('ShaderNodeNewGeometry'); d = N.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; L.new(bv.outputs[0], d.inputs[0]); L.new(g.outputs['True Normal'], d.inputs[1])
        k = N.new('ShaderNodeMapRange'); k.inputs[1].default_value = .995; k.inputs[2].default_value = .90; L.new(d.outputs['Value'], k.inputs[0])
        w = N.new('ShaderNodeMath'); w.operation = 'MULTIPLY'; w.use_clamp = True; s = N.new('ShaderNodeMapRange'); s.inputs[1].default_value = .36; s.inputs[2].default_value = .56; s.inputs[3].default_value = .25; L.new(nz.outputs[0], s.inputs[0]); L.new(k.outputs[0], w.inputs[0]); L.new(s.outputs[0], w.inputs[1])
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.inputs[6].default_value = (*col, 1); x.inputs[7].default_value = (*edge, 1); L.new(w.outputs[0], x.inputs[0]); L.new(x.outputs[2], b.inputs['Base Color'])
    if bump:
        n2 = N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 26; n2.inputs['Detail'].default_value = 3; L.new(tc.outputs['Object'], n2.inputs['Vector']); bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .03; L.new(n2.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    return m
BLACK = mat('panel', (.018, .017, .030), .55, .30, coat=.7, bump=.25, edge=(.20, .19, .28))
ARMOR = mat('armour', (.085, .085, .125), .9, .30, coat=.25, bump=.12, edge=(.62, .62, .74))
STEEL = mat('steel', (.40, .40, .48), 1., .24, bump=.06, edge=(.85, .85, .95))
BRASS = mat('brass', (.75, .40, .13), 1., .22, bump=.05, edge=(1., .72, .36))
DARK = mat('inside', (.006, .006, .010), .1, .55)
SCREEN = mat('screen', (.003, .003, .006), .0, .42)
CHAIN = mat('chain', (.52, .52, .62), 1., .22, bump=.04)
def emit(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], o.inputs[0]); e.inputs[1].default_value = 0; return m, e.inputs[1]
LEAK, leak = emit('leak'); LIQ, liq = emit('liquid')
GLASS = bpy.data.materials.new('glass'); GLASS.use_nodes = True; gb = GLASS.node_tree.nodes['Principled BSDF']; gb.inputs['Transmission Weight'].default_value = 1; gb.inputs['Roughness'].default_value = .02; gb.inputs['IOR'].default_value = 1.45; gb.inputs['Base Color'].default_value = (.93, .97, 1, 1)

# ---------- its parts ----------
objs = []
def obj(me, m, parent=root, bevel=0., seg=3, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new(me.name, me); sc.collection.objects.link(o); o.parent = parent; o.location = loc; o.rotation_euler = rot; me.materials.append(m or LEAK)
    if bevel: b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = .6; b.harden_normals = False
    for p in me.polygons: p.use_smooth = True
    n = o.modifiers.new('n', 'WEIGHTED_NORMAL'); n.keep_sharp = True; objs.append(o); return o
def box(x0, x1, y0, y1, z0, z1, m, parent=root, bevel=.12, seg=3, top=0.):          # top: how much its top is drawn in
    me = bpy.data.meshes.new('box'); v = [(x, y, z0) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))] + [(x, y, z1) for x, y in ((x0 + top, y0 + top), (x1 - top, y0 + top), (x1 - top, y1 - top), (x0 + top, y1 - top))]
    me.from_pydata(v, [], [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]); return obj(me, m, parent, bevel, seg)
def prism(pts, y0, y1, m, parent=root, bevel=.1, seg=3, loc=(0, 0, 0)):                 # an outline (x, z) drawn from y0 back to y1
    me = bpy.data.meshes.new('prism'); n = len(pts); v = [(x, y0, z) for x, z in pts] + [(x, y1, z) for x, z in pts]; me.from_pydata(v, [], [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)])
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); return obj(me, m, parent, bevel, seg, loc)
def ring(r, n=8, a0=None): a0 = math.pi / n if a0 is None else a0; return [(r * math.cos(a0 + 2 * math.pi * i / n), r * math.sin(a0 + 2 * math.pi * i / n)) for i in range(n)]
def bolt(x, y, z, r=.27, parent=root, m=None, side=False):
    o = prism(ring(r, 6), -.16, .2, m or STEEL, parent, .05, 2, (x, y, z)); o.rotation_euler = (0, 0, -math.pi / 2 if side else 0); return o
def cut(o, c): b = o.modifiers.new('c', 'BOOLEAN'); b.object = c; b.operation = 'DIFFERENCE'; b.solver = 'EXACT'; o.modifiers.move(len(o.modifiers) - 1, 0); c.hide_render = True; c.hide_viewport = False; objs.remove(c)
X, Y = W / 2, DP / 2
KZ, KR = 5.45, 1.42                                                    # the keyhole: how high the middle of its round part is, and how big that is
def keyhole(g=0.):                                                     # its outline, g bigger all round
    r = KR + g; a0 = math.radians(-58); p = [(r * math.cos(a0 + (math.pi * 2 - 2 * (math.pi / 2 + a0)) * i / 40), KZ + r * math.sin(a0 + (math.pi * 2 - 2 * (math.pi / 2 + a0)) * i / 40)) for i in range(41)]
    b = KZ - 3.05 - g; w = 1.22 + g; return p + [(-w, b + .25), (-w + .25, b), (w - .25, b), (w, b + .25)]
# the body: a black shell between four armoured corners, standing on a skid
body = box(-X + .35, X - .35, -Y + .35, Y - .35, FOOT, SEAM, BLACK, bevel=.1)
neck = box(-X + .8, X - .8, -Y + .8, Y - .8, SEAM - .2, SEAM + GAP + .3, DARK, bevel=0)                         # (its neck, under the lid)
box(-X - .05, X + .05, -Y - .05, Y + .05, .35, FOOT + .75, ARMOR, bevel=.22)
for sx in (-1, 1):
    for sy in (-1, 1): box(*sorted((sx * (X - 2.1), sx * (X + .3))), *sorted((sy * (Y - 2.1), sy * (Y + .3))), 0, 2.3, ARMOR, bevel=.3)
    for sy in (-1, 1): box(*sorted((sx * (X - 1.35), sx * X)), *sorted((sy * (Y - 1.35), sy * Y)), 1.6, SEAM - .02, ARMOR, bevel=.26)
box(-X, X, -Y, Y, SEAM - .95, SEAM - .02, ARMOR, bevel=.16)                                               # the rim the lid shuts on
slits = []                                                             # cracks in its shell that the light inside gets out of: beside the lock, and down its left side
for sx in (-1, 1):
    prism([(sx * 4.62 - .34, 2.3), (sx * 4.62 + .34, 2.3), (sx * 4.62 + .34, 7.3), (sx * 4.62 - .34, 7.3)], -Y + .12, -Y + .5, ARMOR, bevel=.09); slits.append(box(sx * 4.62 - .10, sx * 4.62 + .10, -Y + .06, -Y + .2, 2.75, 6.85, None, bevel=0))
for y in (-2.0, .0, 2.0): box(-X + .10, -X + .5, y - .62, y + .62, 2.2, 7.4, ARMOR, bevel=.1); slits.append(box(-X + .04, -X + .2, y - .16, y + .16, 2.75, 6.85, None, bevel=0))
for sx in (-1, 1):
    for z in (2.95, 7.35): bolt(sx * (X - .68), -Y - .02, z)
    bolt(sx * (X - .9), -Y - .32, 1.2, .3)
for y in (-Y + .68, Y - .68):
    for z in (2.95, 7.35): bolt(-X - .02, y, z, side=True)
# the lock: a thick plate with a keyhole of glass in it
H = lambda r, c=.3: [(-r + c * r, r), (r - c * r, r), (r, r - c * r), (r, -r + c * r), (r - c * r, -r), (-r + c * r, -r), (-r, -r + c * r), (-r, r - c * r)]
plate = prism([(x, z + 4.72) for x, z in H(3.42, .34)], -Y - .72, -Y + .6, ARMOR, bevel=.24, seg=4); face = prism([(x, z + 4.72) for x, z in H(2.92, .34)], -Y - 1.0, -Y + .5, STEEL, bevel=.13)
bez = prism(keyhole(.36), -Y - 1.28, -Y + .4, BRASS, bevel=.14, seg=4)
for o, g in ((plate, .02), (face, .02), (bez, 0.), (body, .02)):
    c = prism(keyhole(g), -Y - 3, -Y + 1.5, DARK, bevel=0); cut(o, c)
DEEP = 1.0                                                             # how deep the liquid stands in it
back = prism(keyhole(.3), -Y + 1.2, -Y + 1.4, DARK, bevel=0)
tube = prism(keyhole(.10), -Y - .9, -Y + 1.25, DARK, bevel=0); cut(tube, prism(keyhole(-.02), -Y - 3, -Y + 1.18, DARK, bevel=0))
liquid = prism(keyhole(-.03), -Y - .80, -Y - .74, LIQ, bevel=0); pane = prism(keyhole(-.01), -Y - 1.12, -Y - .92, GLASS, bevel=.05)
for x, z in H(2.92, .34)[::1]:
    pass
for sx, sz in ((-1, 1), (1, 1), (-1, -1), (1, -1)): bolt(sx * 2.28, -Y - 1.0, 4.72 + sz * 2.28, .30, m=BRASS)
# the lid: thick, armoured at its corners, drawn in towards its top
LZ = -(SEAM + GAP); lb = lambda *q, **k: (lambda o: (setattr(o, 'location', (0, -DP / 2, LZ)), o)[1])(box(*q, parent=lidP, **k))
def lp(*q, **k): o = prism(*q, parent=lidP, **k); o.location = (0, -DP / 2, LZ); return o
z0 = SEAM + GAP
lb(-X + .2, X - .2, -Y + .2, Y - .2, z0 + .05, TOP - .75, BLACK, bevel=.1); lb(-X + .2, X - .2, -Y + .2, Y - .2, TOP - .8, TOP + .05, BLACK, bevel=.14, top=1.05)
lb(-X - .12, X + .12, -Y - .12, Y + .12, z0, z0 + .85, ARMOR, bevel=.18)
for sx in (-1, 1):
    for sy in (-1, 1):
        lb(*sorted((sx * (X - 1.45), sx * (X + .12))), *sorted((sy * (Y - 1.45), sy * (Y + .12))), z0 + .1, TOP - .72, ARMOR, bevel=.24)
        q = lb(*sorted((sx * (X - 2.2), sx * (X + .12))), *sorted((sy * (Y - 2.2), sy * (Y + .12))), TOP - .8, TOP + .22, ARMOR, bevel=.16, top=.0)
        for v in q.data.vertices:                                      # (its outer corner drawn in, as the lid's top is)
            if v.co.z > TOP: v.co.x -= sx * 1.0 if abs(v.co.x) > X - .5 else 0; v.co.y -= sy * 1.0 if abs(v.co.y) > Y - .5 else 0
for x in (-2.3, 2.3): lb(x - .5, x + .5, -Y + 1.4, Y - 1.4, TOP - .1, TOP + .24, ARMOR, bevel=.1)
PL = (-4.75, 4.75, z0 + .98, TOP - .92)                                # the plate its number is on (left, right, foot, top)
lp([(PL[0] - .3, PL[2] - .16), (PL[1] + .3, PL[2] - .16), (PL[1] + .3, PL[3] + .16), (PL[0] - .3, PL[3] + .16)], -Y - .16, -Y + .5, STEEL, bevel=.08); lp([(PL[0], PL[2]), (PL[1], PL[2]), (PL[1], PL[3]), (PL[0], PL[3])], -Y - .22, -Y + .4, SCREEN, bevel=.03)
for sx in (-1, 1): b = bolt(sx * (X - .66), -Y - .14, 11.0, parent=lidP); b.location = (sx * (X - .66), -Y - .14 - DP / 2, 11.0 + LZ)
# the clasps: from the body over the seam onto the lid
clasps = []
for sx in (-1, 1):
    h = bpy.data.objects.new('clasp', None); sc.collection.objects.link(h); h.parent = root; h.location = (sx * 4.35, -Y - .28, SEAM - 1.35); clasps.append(h)
    o = prism([(-.62, -.35), (.62, -.35), (.62, 1.75), (.40, 2.35), (-.40, 2.35), (-.62, 1.75)], -.34, .16, STEEL, h, .12); o = prism([(-.34, .0), (.34, .0), (.34, 1.6), (-.34, 1.6)], -.46, 0, BRASS, h, .08)
    p = bpy.data.meshes.new('pin'); bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=20, radius1=.24, radius2=.24, depth=1.7, matrix=Matrix.Rotation(math.pi / 2, 4, 'Y')); bm.to_mesh(p); bm.free(); obj(p, BRASS, h, .04, loc=(0, -.02, -.1))
# the chains: from the lock's corners over the shell's, and round its side
chains = []; bm = bmesh.new()                                          # (all of them one mesh: a hundred little ones crash Cycles on Metal)
def link(at, way, turn):
    n, k, R, q, st = 24, 12, .42, .175, .26; vs = []; M = Matrix.Translation(at) @ way.to_track_quat('X', 'Z').to_matrix().to_4x4() @ Matrix.Rotation(turn, 4, 'X')
    for i in range(n):
        t = 2 * math.pi * i / n; c = Vector((R * math.cos(t) + (st if math.cos(t) > 0 else -st), R * math.sin(t) * .92, 0)); o = Vector((math.cos(t), math.sin(t), 0))
        vs.append([bm.verts.new(M @ (c + (o * math.cos(2 * math.pi * j / k) + Vector((0, 0, 1)) * math.sin(2 * math.pi * j / k)) * q)) for j in range(k)])
    for i in range(n):
        for j in range(k): bm.faces.new((vs[i][j], vs[(i + 1) % n][j], vs[(i + 1) % n][(j + 1) % k], vs[i][(j + 1) % k]))
def chain(pts):                                                        # links along a line of corners
    pts = [Vector(p) for p in pts]; at = 0.; PITCH = 1.02; i = 0; n = 0; seg = [(b - a).length for a, b in zip(pts, pts[1:])]; tot = sum(seg)
    while at < tot:
        d = at; j = 0
        while j < len(seg) - 1 and d > seg[j]: d -= seg[j]; j += 1
        w = (pts[j + 1] - pts[j]).normalized(); link(pts[j] + w * d, w, math.radians(30 if n % 2 else -60)); n += 1; at += PITCH
f_ = -Y - .34
for sx in (-1, 1):
    chain([(sx * 2.7, f_ - .25, 7.3), (sx * (X + .12), f_ + .04, 8.35), (sx * (X + .16), -Y + .5, 8.25), (sx * (X + .16), Y, 7.7)]); chain([(sx * 2.7, f_ - .25, 2.2), (sx * (X + .12), f_ - .1, 3.0), (sx * (X + .16), -Y + .5, 3.05), (sx * (X + .16), Y, 3.3)])
me = bpy.data.meshes.new('chains'); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); chains.append(obj(me, CHAIN))
# the light inside it: a sheet under the lid that shows only where the lid leaves a gap, and what is in it once it is open
glow = box(-X + .72, X - .72, -Y + .72, Y - .72, SEAM + .06, SEAM + GAP - .06, LEAK, bevel=0)
well = box(-X + 1.1, X - 1.1, -Y + 1.1, Y - 1.1, SEAM - .5, SEAM + .06, LEAK, bevel=0)

root.rotation_euler = (0, 0, math.radians(TURN)); root.location = AT
def pose(s):
    lidP.rotation_euler = (math.radians({'a': 0, 'b': 5.5, 'c': 62}[s]), 0, 0) if False else (-math.radians({'a': 0, 'b': 5.5, 'c': 62}[s]), 0, 0)
    for o in chains: o.hide_render = s != 'a'
    neck.hide_render = s != 'a'; shut = s == 'a'
    for h in clasps: h.rotation_euler = (0 if s == 'a' else math.radians(158), 0, 0)
    bpy.context.view_layer.update()

# ---------- the lab's light: the present's, seen in a mirror ----------
w = bpy.data.worlds.new('lab'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']; bg.inputs[0].default_value = (.030, .075, .16, 1); bg.inputs[1].default_value = .8
C = AT + Vector((0, 0, 7)); lamps = []
def light(pos, size, col, power):
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.color = col; l.energy = power; n = bpy.data.objects.new('l', l); sc.collection.objects.link(n)
    n.location = C + Vector(pos); n.rotation_euler = (C - n.location).to_track_quat('-Z', 'Y').to_euler(); n.visible_camera = False; lamps.append(n); return n
light((26, -38, 44), (26, 26), (1., .96, .95), 21000)                 # the light your robot stands in, from in front and above
light((44, 14, 12), (6, 40), (.10, .72, 1.), 12000)                  # the wall lights, left and right and behind
light((-46, 22, 16), (6, 40), (.12, .70, 1.), 5200)
light((-14, 48, 26), (30, 8), (.16, .62, 1.), 3000)
light((-34, -22, 5), (5, 20), (1., .36, .08), 3000)                   # an orange lamp, low on the left
light((8, -40, -3), (44, 5), (.72, .16, 1.), 4200)                    # the bottom bar's purple
light((30, -30, 2), (3, 30), (.80, .86, 1.), 2200)                    # a long soft streak down its steel

bpy.ops.mesh.primitive_plane_add(size=400, location=(AT.x, AT.y, FLOOR)); fl = bpy.context.object; fm = bpy.data.materials.new('floor'); fm.use_nodes = True; fb = fm.node_tree.nodes['Principled BSDF']
fb.inputs['Base Color'].default_value = (.045, .06, .10, 1); fb.inputs['Roughness'].default_value = .17; fb.inputs['Specular IOR Level'].default_value = .9; fl.data.materials.append(fm)

cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
BW, BH = BOX[2] - BOX[0], BOX[3] - BOX[1]; RW, RH = round(BW * PX), round(BH * PX); cd = cam.data; cd.sensor_fit = 'HORIZONTAL'; cd.angle = 2 * math.atan(BW / 2 / F); cam.rotation_euler = (math.pi / 2, 0, 0); cd.clip_end = 900
cd.shift_x = ((BOX[0] + BOX[2]) / 2 - CX) / BW; cd.shift_y = -((BOX[1] + BOX[3]) / 2 - CY) / BW
r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y, r.resolution_percentage = RW, RH, 100; r.film_transparent = True
pf = bpy.context.preferences.addons['cycles'].preferences; pf.compute_device_type = 'METAL'; pf.get_devices()
for d in pf.devices: d.use = True
cy = sc.cycles; cy.device = 'GPU'; cy.samples = SPP; cy.use_denoising = True; cy.sample_clamp_indirect = 8; r.use_persistent_data = False
r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '32'; r.image_settings.color_mode = 'RGBA'
def shot(name, spp=None):
    cy.samples = spp or SPP; r.filepath = os.path.join(OUT, name + '.exr'); bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(r.filepath); im.colorspace_settings.name = 'Non-Color'; p = np.empty(RW * RH * 4, np.float32); im.pixels.foreach_get(p); np.save(os.path.join(OUT, name + '.npy'), p.reshape(RH, RW, 4)[::-1].astype(np.float32)); bpy.data.images.remove(im); os.remove(r.filepath)
def room(on):
    bg.inputs[1].default_value = .8 if on else 0
    for l in lamps: l.hide_render = not on
def lit(k): leak.default_value = 14. if k == 'seam' else 0.; liq.default_value = 5. if k == 'key' else 0.; liquid.hide_render = k != 'key' and k != 'mask'; glow.hide_render = not neck.hide_render is False; well.hide_render = False
def seen(crate, floor):
    for o in objs: o.visible_camera = crate
    fl.visible_camera = floor
def paint(p):                                                          # a point (the crate's own units) on the painting
    q = root.matrix_world @ Vector(p); return [round(CX + q.x / q.y * F, 2), round(CY - q.z / q.y * F, 2)]
def onlid(p): q = lidP.matrix_world @ (Vector(p) + Vector((0, -DP / 2, LZ))); return [round(CX + q.x / q.y * F, 2), round(CY - q.z / q.y * F, 2)]
meta = {'box': BOX, 'spot': SPOT, 'states': {}}; yk = -Y - .80
kb = KZ - 3.05; meta['key'] = [paint((-1.6, yk, KZ + 1.6)), paint((1.6, yk, KZ + 1.6)), paint((1.6, yk, kb)), paint((-1.6, yk, kb))]    # its square: 3.2 wide, from 1.6 over the round part's middle down to its foot
for s in STATES:
    pose(s); m = meta['states'][s] = {'plate': [onlid((PL[0], -Y - .22, PL[3])), onlid((PL[1], -Y - .22, PL[3])), onlid((PL[1], -Y - .22, PL[2])), onlid((PL[0], -Y - .22, PL[2]))],
        'glints': [onlid((X + .1, -Y - .1, TOP - .75)), onlid((-X - .1, -Y - .1, TOP - .75)), onlid((X - 1, Y - 1, TOP + .2)), paint((X, -Y, 7.35)), paint((-X, -Y, 2.3)), paint((2.28, -Y - 1.15, 7.0)), paint((-X, Y, 7.35))]}
    room(True); lit(''); seen(True, False); shot(s + '_base')
    room(False)
    for k in ('seam', 'key'): lit(k); seen(True, False); shot(s + '_' + k)
    seen(False, True)
    for k in ('seam', 'key'): lit(k); shot('floor_%s_%s' % (s, k), SPP // 2)
    room(True); lit(''); shot('floor_%s_on' % s, SPP // 2)
    # the hole in the lock where the liquid shows
    room(False); lit('mask'); seen(True, False); keep = {o: list(o.data.materials) for o in objs}; blk = bpy.data.materials.get('blk') or emit('blk')[0]; pane.hide_render = True; liq.default_value = 1.
    for o in objs:
        if o is not liquid: o.data.materials[0] = blk
    cy.use_denoising = False; shot(s + '_mask', 48); cy.use_denoising = True; pane.hide_render = False
    for o in objs: o.data.materials[0] = keep[o][0]
    print('STATE', s, flush=True)
for o in objs: o.hide_render = True
room(True); seen(False, True); lit(''); liquid.hide_render = glow.hide_render = well.hide_render = True; shot('floor_off', SPP // 2)
json.dump(meta, open(os.path.join(OUT, 'meta.json'), 'w'), indent=1); print('DONE', json.dumps(meta))
