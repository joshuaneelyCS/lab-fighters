# The Brick Wall's bricks (the 'brick' card, 2027-01-01), after the owner's picture (source_assets/cards/brick_card.webp): chunky, worn blocks locked together by jigsaw joints, two raised bars
# across the top of each, riveted steel corners on the wall's two ends.
#
#   Blender -b --factory-startup --python tools/blender/bricks.py -- tools/arena3d/brick-mesh.mjs
#
# Runs in the background (no window). Writes their meshes as a plain module, which tools/arena3d/bricks.mjs paints and poses. In board units: +x along the wall, +y up (the floor is 0), +z toward you;
# a brick is 30 long, its middle at x = 0. Its joint: a tab on its left that goes into the socket in the right end of the brick before it, all the way through at half height (as the picture's front shows),
# and up through the middle of the top, so that it is seen from above too, where a match looks from.
#   body     [no tab and no socket, a socket only (the wall's first), a tab and a socket, a tab only (its last)]
#   steel    the four corners of one end (the right one: the left one is this turned round)
#   rubble   a brick in pieces: each point knows its piece's middle; the faces inside are marked
import bpy, bmesh, sys, math, random, base64
import numpy as np
from mathutils import Vector
from mathutils.noise import noise_vector

OUT = sys.argv[sys.argv.index('--') + 1]
L, D, H, UP = 30.0, 20.0, 16.5, 4.0              # a brick: long, deep, high, and how far its bars stand up
GAP, TAB, BAND, MID = 0.16, 3.9, (0.31, 0.69), 3.7   # the crack between two; how far a tab goes in; its band on the front (shares of the height); how wide it is on the top, to each side of the middle
BARX, BARW, BARD, TAPER = 7.45, 3.35, 7.7, 0.95      # a bar: how far from the middle, half its width, half its length, how much its top draws in
BEV = 0.7
say = []


def box(x0, x1, y0, y1, z0, z1, top=0.0):        # x along, y deep, z up (Blender's own); top: how much its top is drawn in all round
    bm = bmesh.new()
    v = [bm.verts.new(p) for p in [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0 + top, y0 + top, z1), (x1 - top, y0 + top, z1), (x1 - top, y1 - top, z1), (x0 + top, y1 - top, z1)]]
    for f in [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]: bm.faces.new([v[i] for i in f])
    me = bpy.data.meshes.new('box'); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new('box', me); bpy.context.collection.objects.link(ob); return ob


def join(ob, other, op):
    m = ob.modifiers.new('b', 'BOOLEAN'); m.object = other; m.operation = op; m.solver = 'EXACT'
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); ob.modifiers.clear(); ob.data = me
    bpy.data.objects.remove(other); return ob


def tabs(x0, x1, grow):                          # the joint's shape between x0 and x1, a little bigger for a socket
    a = box(x0, x1, -D / 2 - 1, D / 2 + 1, H * BAND[0] - grow, H * BAND[1] + grow); b = box(x0, x1, -MID - grow, MID + grow, H * 0.5, H + 1)
    return join(a, b, 'UNION')


def solid(tab, socket, bars=True):
    ob = box(-L / 2 + GAP, L / 2 - GAP, -D / 2, D / 2, 0, H)
    if socket: join(ob, tabs(L / 2 - GAP - TAB, L / 2 + 2, GAP), 'DIFFERENCE')
    if tab:
        t = tabs(-L / 2 + GAP * 2 - TAB, -L / 2 + 2, -GAP); join(t, box(-L, 0, -D / 2, D / 2, 0, H), 'INTERSECT'); join(ob, t, 'UNION')
    if bars:
        for x in (-BARX, BARX): join(ob, box(x - BARW, x + BARW, -BARD, BARD, H - 0.5, H + UP, TAPER), 'UNION')
    return ob


def clean(bm):
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-3)
    bmesh.ops.dissolve_limit(bm, angle_limit=math.radians(2), verts=bm.verts, edges=bm.edges)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()


def bevelled(ob, w, seg=1):                      # its outer edges cut off; those faces are marked (material 1)
    bm = bmesh.new(); bm.from_mesh(ob.data); clean(bm)
    for f in bm.faces: f.material_index = 0
    E = [e for e in bm.edges if len(e.link_faces) == 2 and e.is_convex and e.calc_face_angle(0) > 0.5 and not (e.verts[0].co.z < 0.01 and e.verts[1].co.z < 0.01)]   # (not along the floor)
    say.append(f'  {len(E)} edges cut')
    r = bmesh.ops.bevel(bm, geom=E, offset=w, offset_type='OFFSET', segments=seg, profile=0.5, affect='EDGES', clamp_overlap=False, material=1, loop_slide=True)
    bm.normal_update(); return bm


def corners(bm, mark=lambda f: 1.0 if f.material_index == 1 else 0.0, smooth=True):   # [position, normal, mark] of every triangle's corners: a cut edge shades round from the one face to the other
    out = []
    for lt in bm.calc_loop_triangles():
        f = lt[0].face
        for l in lt:
            n = f.normal
            if smooth and f.material_index == 1:
                near = [g for g in l.vert.link_faces if g.material_index != 1]
                n = max(near, key=lambda g: g.normal.dot(f.normal)).normal if near else sum((g.normal for g in l.vert.link_faces), Vector()).normalized()
            out.append((l.vert.co.copy(), n.copy(), mark(f)))
    return out


def pack(C, more=None):                          # joined up where all is the same, as base64: pos x 100 (int16), nor x 127 (int8) with the mark as its fourth, indices (uint16); more: a second position for each corner
    seen, V, I = {}, [], []
    for i, (p, n, m) in enumerate(C):
        q = (round(p.x * 100), round(p.z * 100), round(-p.y * 100), round(n.x * 127), round(n.z * 127), round(-n.y * 127), round(m * 127)) + (tuple(more[i]) if more else ())
        if q not in seen: seen[q] = len(V); V.append(q)
        I.append(seen[q])
    A = np.array(V); b = lambda a, t: base64.b64encode(a.astype(t).tobytes()).decode()
    return {'pos': b(A[:, :3], '<i2'), 'nor': b(A[:, 3:7], 'i1'), 'ix': b(np.array(I), '<u2'), **({'at': b(A[:, 7:], '<i2')} if more else {})}, len(V), len(I) // 3


def steel():                                     # the corners of its right end: a cap over each, a rivet on every side that shows
    S, over, C = 6.0, 0.55, []
    for sy in (-1, 1):
        for top in (0, 1):
            x1 = L / 2 - GAP + over; y1 = D / 2 + over; z = (H - S + 0.4, H + over) if top else (0.0, S - 0.8)
            ob = box(x1 - S, x1, *sorted((sy * y1, sy * (y1 - S))), *z)
            bm = bevelled(ob, 1.05); C += corners(bm); bm.free(); bpy.data.objects.remove(ob)
            m = Vector((x1 - S / 2, sy * (y1 - S / 2), (z[0] + z[1]) / 2))
            for d in [Vector((1, 0, 0)), Vector((0, sy, 0))] + ([Vector((0, 0, 1))] if top else []):
                half = Vector((S / 2, S / 2, (z[1] - z[0]) / 2)); at = m + Vector([d[i] * half[i] for i in range(3)])
                bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=6, radius=1.0)
                for v in bm.verts: c = v.co * 1.05; v.co = at + c - d * c.dot(d) * 0.45
                bm.normal_update()
                for lt in bm.calc_loop_triangles():
                    g = sum(((l.vert.co - at) for l in lt), Vector())
                    if g.dot(d) > 0: C += [(l.vert.co.copy(), ((l.vert.co - at) + d * (l.vert.co - at).dot(d)).normalized(), 1.0) for l in lt]
                bm.free()
    return C


def rubble(n=15, seed=5):                        # a brick in pieces: the cells round a scatter of points
    random.seed(seed); src = solid(False, False); pts = []
    for i in range(n):                           # (spread out: the best of a few tries each)
        pts.append(max(([Vector((random.uniform(-L, L) / 2, random.uniform(-D, D) / 2, random.uniform(0, H + 2))) for _ in range(12)]), key=lambda p: min([(p - q).length for q in pts] or [0])))
    C, M = [], []
    for i, p in enumerate(pts):
        bm = bmesh.new(); bm.from_mesh(src.data); clean(bm)
        for f in bm.faces: f.material_index = 0
        for j, q in enumerate(pts):
            if i == j: continue
            no = (q - p).normalized() + noise_vector((p + q) * 0.13) * 0.16; no.normalize()
            r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(p + q) / 2, plane_no=no, clear_outer=True, dist=1e-4)
            cut = [e for e in r['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
            if cut:
                for f in bmesh.ops.holes_fill(bm, edges=cut)['faces']: f.material_index = 2
            if not bm.faces: break
        if not bm.faces: bm.free(); continue
        bmesh.ops.triangulate(bm, faces=bm.faces); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
        v = [x.co for x in bm.verts]; mid = sum(v, Vector()) / len(v); c = corners(bm, lambda f: 1.0 if f.material_index == 2 else 0.0, False); C += c
        M += [(round(mid.x * 100), round(mid.z * 100), round(-mid.y * 100))] * len(c); bm.free()
    return C, M


bpy.ops.wm.read_factory_settings(use_empty=True)
bodies = []
for tab, socket in [(False, False), (False, True), (True, True), (True, False)]:
    ob = solid(tab, socket); bm = bevelled(ob, BEV); p, v, t = pack(corners(bm)); bodies.append(p); say.append(f'body {int(tab)}{int(socket)}: {v} points, {t} triangles'); bm.free()
S, v, t = pack(steel()); say.append(f'steel: {v}, {t}')
R, v, t = pack(*rubble()); say.append(f'rubble: {v}, {t}')
js = lambda o: '{' + ', '.join(f"{k}: '{s}'" for k, s in o.items()) + '}'
with open(OUT, 'w') as f:
    f.write("// The Brick Wall's bricks, made by tools/blender/bricks.py: don't edit. pos: points x 100; nor: normals x 127, and a mark (a cut edge, a rivet, the inside of a piece); ix: triangles; at: the middle of the piece each is in\n")
    f.write(f"export const BRICKMESH = {{size: [{L}, {H}, {D}, {UP}], tab: {TAB}, bar: [{BARX}, {BARW}, {BARD}], body: [\n  " + ',\n  '.join(js(b) for b in bodies) + f"],\n  steel: {js(S)},\n  rubble: {js(R)}}};\n")
print('\n'.join(['BRICKS ' + s for s in say]))
