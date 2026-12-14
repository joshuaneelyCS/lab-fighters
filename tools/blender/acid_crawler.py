# The Acid Crawler, built here from scratch (no Meshy mesh): a six-legged acid bug made for the 3D arena (js/arena-models.js).
#
#   Blender -b --factory-startup --python tools/blender/acid_crawler.py -- <out dir> [--fast]
#
# Runs in the background (no window). Writes <out dir>/crawler.glb and <out dir>/crawler.json (its rig, for the game's pose code,
# tools/arena3d/arena3d.mjs crawlerPose). --fast skips the slow ambient-occlusion bake (for trying shapes).
#
# Everything is in the rig's own space: x to its right, y forward (where it walks), z up, its feet on z = 0, in model units (the
# game draws 0.276 board units per unit). The glTF is written y up, front -Z, as the arena's other models.
#
# What it is made of, each part on a bone of its own so nothing ever comes apart:
#   head      a pointed, ridged head plate, two amber compound eyes, two hooked mandibles (bones JL, JR: they close to chew)
#   body      four armoured plates shingled over a dark core (bone body), the waist behind them, and on each side three ball sockets
#   legs      six, three a side: each a coxa (Cn) turning in its socket, a femur (Fn) and a tibia with its claw (Tn), joined by balls
#             centred on the joints they turn about, so a leg bends without ever opening a gap
#   abdomen   a sac of glowing acid (bone sac) under five dark armour bands (bones P0-P4). As it fills the sac swells, the bands ride
#             out on it but grow less, so the glowing gaps between them widen
# Its surface is painted here (Cycles, baked to its own UVs): lime chitin with darker mottling and a pebbled grain, dark joints,
# claws darkening to their tips, bronze eyes with facets, deep glossy green armour, acid membrane with veins; a normal map of the
# grain, the veins and the facets; ambient occlusion in the colour. The emissive map is not a colour but masks the game lights:
# R the acid sac (and its veins), G the acid showing round the armour's edges.
import bpy, bmesh, sys, os, json, math
import numpy as np
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
OUT = argv[0] if argv else os.path.join(os.path.expanduser("~"), "lab-fighters/source_assets/arena")
FAST = "--fast" in argv
TEX = 768                          # the colour map; the normal map is two thirds of that, the other two a third
os.makedirs(OUT, exist_ok=True)

# ---------------------------------------------------------------- its shape, in rig units
HEAD = dict(c=(0, 47, 17), r=(14, 15, 11))
NECK = (0, 38, 18)                 # the head turns and nods about this
BODY = (0, 16, 16)                 # the body rolls and pitches about this
PLATES = [dict(c=(0, 37, 16.5), r=(15, 8.5, 12)), dict(c=(0, 26, 16.5), r=(18.5, 9.5, 13.2)),
          dict(c=(0, 14, 16.5), r=(20, 10, 13.8)), dict(c=(0, 2, 16.5), r=(18.5, 9, 12.8))]
CORE = dict(c=(0, 16, 11), r=(14, 28, 8))
WAIST = dict(c=(0, -9, 16.5), r=(8.5, 7, 8))
SAC = dict(c=(0, -46, 23), r=(29.5, 37, 19))
PED = (0, -10, 8)                  # the sac swells about this: its front stays at the waist, its belly off the floor
BANDS = [-12, -26, -40, -54, -68, -95]   # the armour bands' edges along y, front to back (the last runs past the tip)
GAP = 1.5                          # between two bands, empty
ARMOUR = dict(lift=1.3, thick=2.4, zmin=13.5)      # the bands: how far over the sac, how thick, how far down its sides
COXA, TILT, FEMUR, TIBIA = 6.5, 0.22, 24.0, 32.0
LEGS = [dict(s=(13, 31, 15), f=(41, 57, 0)), dict(s=(16.5, 17, 14.5), f=(53, 21, 0)), dict(s=(15.5, 4, 14.5), f=(47, -17, 0))]
JAWS = [dict(p=(5.5, 58, 11), pts=[(5.5, 58, 11), (7.2, 63, 9.6), (6.2, 68, 8.2), (3.0, 71.5, 6.6)], r=[2.7, 2.5, 1.7, 0.25])]
EYE = dict(c=(8.4, 54, 19.5), r=4.3)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    try:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type = 'METAL'; prefs.get_devices()
        for d in prefs.devices: d.use = True
        sc.cycles.device = 'GPU'
    except Exception as e:
        print("no GPU:", e); sc.cycles.device = 'CPU'
    sc.cycles.samples = 16
    return sc


def only(*obs):
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs: o.select_set(True)
    bpy.context.view_layer.objects.active = obs[0]


# ---------------------------------------------------------------- the legs' joints: the same solve as the game's (arena3d.mjs legSolve)
def leg_solve(S, F):
    """A leg from its socket S to its foot F: its heading, and the coxa's, femur's and tibia's starts and slopes (radians up)."""
    S, F = Vector(S), Vector(F)
    psi = math.atan2(F.y - S.y, F.x - S.x)
    u = Vector((math.cos(psi), math.sin(psi), 0))
    H = S + COXA * (math.cos(TILT) * u + Vector((0, 0, math.sin(TILT))))
    h = (F - H).to_2d().length; v = F.z - H.z
    D = min(max(math.hypot(h, v), abs(FEMUR - TIBIA) + 0.01), FEMUR + TIBIA - 0.01)
    b = math.atan2(v, h)
    a = math.acos((FEMUR ** 2 + D ** 2 - TIBIA ** 2) / (2 * FEMUR * D))
    t1 = b + a
    K = H + FEMUR * (math.cos(t1) * u + Vector((0, 0, math.sin(t1))))
    t2 = math.atan2(F.z - K.z, (F - K).to_2d().length)
    return psi, [(S, TILT), (H, t1), (K, t2)]


def frame(o, psi, th):              # a segment's frame: its x along it, z up its side, at o
    return Matrix.Translation(Vector(o)) @ Matrix.Rotation(psi, 4, 'Z') @ Matrix.Rotation(-th, 4, 'Y')


# ---------------------------------------------------------------- building blocks
PARTS = []                          # (object, bone, material)
TRIS = {}


def part(bm, name, bone, mat):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob)
    for p in me.polygons: p.use_smooth = True
    n = len(me.vertices)
    me.attributes.new("tip", 'FLOAT', 'POINT').data.foreach_set("value", np.zeros(n, np.float32))   # how near a claw's tip (tube_part)
    PARTS.append((ob, bone, mat))
    TRIS[name] = TRIS.get(name, 0) + sum(len(p.vertices) - 2 for p in me.polygons)
    return ob


def ellipsoid(c, r, u=40, v=24, deform=None):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=u, v_segments=v, radius=1.0)
    for vt in bm.verts:
        p = vt.co.copy(); q = Vector((p.x * r[0], p.y * r[1], p.z * r[2]))
        if deform: q = deform(p, q)
        vt.co = q + Vector(c)
    return bm


def cut(bm, co, no):                # everything on the side the normal points to is cut away
    bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=Vector(co), plane_no=Vector(no), clear_outer=True)


def close(bm):                      # its open edge filled
    edges = [e for e in bm.edges if e.is_boundary]
    if edges: bmesh.ops.holes_fill(bm, edges=edges, sides=0)
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])


def tube(pts, rad, sides=10, cap0=True, cap1=True, tipk=None):
    """A tube through pts (3D), its radius rad at each; tipk: 0-1 at each point, how near the claw's tip (for its paint)."""
    P = [Vector(p) for p in pts]; n = len(P)
    T = [(P[min(i + 1, n - 1)] - P[max(i - 1, 0)]).normalized() for i in range(n)]
    up = Vector((0, 0, 1)) if abs(T[0].z) < 0.9 else Vector((1, 0, 0))
    N = [(up - T[0] * up.dot(T[0])).normalized()]
    for i in range(1, n):            # parallel transport: the rings don't twist
        a = T[i - 1].cross(T[i])
        if a.length > 1e-6: N.append((Matrix.Rotation(math.asin(min(1, a.length)), 3, a.normalized()) @ N[-1]).normalized())
        else: N.append(N[-1].copy())
    bm = bmesh.new(); rings = []
    for i in range(n):
        B = T[i].cross(N[i]); ring = []
        for j in range(sides):
            a = 2 * math.pi * j / sides
            ring.append(bm.verts.new(P[i] + rad[i] * (math.cos(a) * N[i] + math.sin(a) * B)))
        rings.append(ring)
    for i in range(n - 1):
        for j in range(sides):
            k = (j + 1) % sides
            bm.faces.new((rings[i][j], rings[i][k], rings[i + 1][k], rings[i + 1][j]))
    if cap0:
        c = bm.verts.new(P[0] - T[0] * rad[0] * 0.5)
        for j in range(sides): bm.faces.new((rings[0][(j + 1) % sides], rings[0][j], c))
    if cap1:
        c = bm.verts.new(P[-1] + T[-1] * rad[-1] * 0.5)
        for j in range(sides): bm.faces.new((rings[-1][j], rings[-1][(j + 1) % sides], c))
    tipv = None
    if tipk is not None:
        tipv = []
        for i in range(n): tipv += [tipk[i]] * sides
        if cap0: tipv.append(tipk[0])
        if cap1: tipv.append(tipk[-1])
    bm.normal_update()
    return bm, tipv


def ball(c, r, u=10, v=6):
    return ellipsoid(c, (r, r, r), u, v)


def tube_part(name, bone, mat, pts, rad, M=None, sides=10, tipk=None, cap0=True, cap1=True):
    bm, tipv = tube(pts, rad, sides, cap0, cap1, tipk)
    if M is not None: bmesh.ops.transform(bm, matrix=M, verts=bm.verts)
    ob = part(bm, name, bone, mat)
    if tipv is not None: ob.data.attributes["tip"].data.foreach_set("value", np.asarray(tipv, np.float32))
    return ob


# ---------------------------------------------------------------- the model
def head():
    def deform(p, q):
        f = max(p.y, 0.0)
        q.x *= 1 - 0.62 * f ** 1.35                                   # pointed at the front
        q.z += 3.6 * max(p.z, 0) * max(0.0, 1 - abs(p.x)) ** 1.5              # a ridge down its middle
        q.z -= 4.5 * f ** 2.2                                         # its nose sloping down
        if p.z < 0: q.z *= 0.55                                       # flat underneath
        q.y += 1.5 * max(p.z, 0) * f                                  # its brow over its jaws
        return q
    part(ellipsoid(HEAD['c'], HEAD['r'], 28, 16, deform), 'head', 'head', 'chitin')
    for sx in (-1, 1):
        c = (sx * EYE['c'][0], EYE['c'][1], EYE['c'][2])
        part(ellipsoid(c, (EYE['r'], EYE['r'] * 1.15, EYE['r'] * 0.95), 12, 8), 'eye', 'head', 'eye')
    for sx, b in ((-1, 'JL'), (1, 'JR')):
        J = JAWS[0]
        tube_part('jaw', b, 'claw', [(sx * x, y, z) for x, y, z in J['pts']], J['r'], sides=8, tipk=[0, 0.35, 0.75, 1.0])


def body():
    for i, P in enumerate(PLATES):
        def deform(p, q, i=i):
            q.z += 1.8 * max(p.z, 0) * max(0.0, 1 - abs(p.x)) ** 2             # the keel down its middle
            q.z += 1.2 * max(-p.y, 0.0) ** 3 * max(p.z, 0)               # its back edge lifted a little over the next one: shingled
            return q
        bm = ellipsoid(P['c'], P['r'], 26, 14, deform)
        cut(bm, (0, 0, 8.5), (0, 0, -1)); close(bm)
        part(bm, 'plate%d' % i, 'body', 'chitin')
    part(ellipsoid(CORE['c'], CORE['r'], 16, 8), 'core', 'body', 'core')
    part(ellipsoid(WAIST['c'], WAIST['r'], 12, 8), 'waist', 'body', 'core')
    for L in LEGS:
        for sx in (-1, 1):
            s = (sx * L['s'][0], L['s'][1], L['s'][2])
            part(ball(s, 4.9), 'socket', 'body', 'joint')


def legs():
    rig = []
    for k, L in enumerate(LEGS):
        for sx, side in ((-1, 'L'), (1, 'R')):
            n = len(rig)
            S = (sx * L['s'][0], L['s'][1], L['s'][2]); F = (sx * L['f'][0], L['f'][1], L['f'][2])
            psi, segs = leg_solve(S, F)
            (s0, a0), (h0, a1), (k0, a2) = segs
            # the coxa: a short thick stub out of its socket, a ball where the femur turns
            tube_part('coxa', 'C%d' % n, 'chitin', [(0, 0, 0), (COXA * 0.5, 0, 0.3), (COXA, 0, 0)], [4.3, 4.4, 4.0], frame(s0, psi, a0))
            part(ball((0, 0, 0), 4.1), 'hip', 'C%d' % n, 'joint').data.transform(frame(h0, psi, a1))
            # the femur: arched, thickest a third of the way along, a ring and a ball at the knee
            pts = [(x * FEMUR, 0, 1.4 * math.sin(math.pi * x)) for x in (0.05, 0.2, 0.38, 0.6, 0.8, 0.93)]
            tube_part('femur', 'F%d' % n, 'chitin', pts, [3.9, 4.6, 4.8, 4.4, 3.8, 3.4], frame(h0, psi, a1))
            tube_part('fring', 'F%d' % n, 'joint', [(FEMUR * 0.9, 0, 0), (FEMUR * 0.97, 0, 0)], [3.7, 3.7], frame(h0, psi, a1))
            part(ball((0, 0, 0), 3.4), 'knee', 'F%d' % n, 'joint').data.transform(frame(k0, psi, a2))
            # the tibia, a ring at its ankle, then the claw: hooked a little at its tip, darkening to it
            ank = 0.66
            pts = [(x * TIBIA, 0, -0.6 * math.sin(math.pi * x / ank)) for x in (0.04, 0.2, 0.4, 0.58, ank)]
            tube_part('tibia', 'T%d' % n, 'chitin', pts, [3.2, 3.5, 3.3, 3.0, 2.7], frame(k0, psi, a2))
            tube_part('tring', 'T%d' % n, 'joint', [(TIBIA * (ank - 0.02), 0, 0), (TIBIA * (ank + 0.035), 0, 0)], [2.75, 2.75], frame(k0, psi, a2))
            cl = [(TIBIA * ank, 0, 0), (TIBIA * 0.78, 0, 0.35), (TIBIA * 0.9, 0, 0.25), (TIBIA * 0.97, 0, -0.35), (TIBIA, 0, -0.9)]
            tube_part('claw', 'T%d' % n, 'claw', cl, [2.6, 2.3, 1.6, 0.8, 0.12], frame(k0, psi, a2), sides=8, tipk=[0.0, 0.25, 0.6, 0.9, 1.0])
            rig.append({'side': side, 'socket': list(S), 'foot': list(F), 'bones': ['C%d' % n, 'F%d' % n, 'T%d' % n], 'pair': k})
    return rig


def egg(p, q):                       # the abdomen's shape: an egg, its narrow end behind
    k = 1 - 0.17 * max(-p.y, 0.0) ** 1.6
    q.x *= k; q.z *= 0.5 + 0.5 * k
    return q


def abdomen():
    part(ellipsoid(SAC['c'], SAC['r'], 32, 18, egg), 'sac', 'sac', 'sac')
    plates = []
    A, R = Vector(SAC['c']), SAC['r']
    for i in range(len(BANDS) - 1):
        y0, y1 = BANDS[i + 1] + (GAP / 2 if i < len(BANDS) - 2 else 0), BANDS[i] - GAP / 2
        lift = ARMOUR['lift'] + ARMOUR['thick']
        rr = (R[0] + lift, R[1] + lift, R[2] + lift)
        def deform(p, q):
            q = egg(p, q)
            q.z += 0.9 * max(p.z, 0) * max(0.0, 1 - abs(p.x)) ** 2             # a soft keel
            return q
        bm = ellipsoid(SAC['c'], rr, 32, 22, deform)
        cut(bm, (0, y1, 0), (0, 1, 0)); cut(bm, (0, y0, 0), (0, -1, 0)); cut(bm, (0, 0, ARMOUR['zmin']), (0, 0, -1))
        ob = part(bm, 'band%d' % i, 'P%d' % i, 'plate')   # (where the acid glows round its edges: band_rim, in its paint)
        m = ob.modifiers.new('thick', 'SOLIDIFY'); m.thickness = ARMOUR['thick']; m.offset = -1; m.use_even_offset = True; m.use_rim = True
        only(ob)
        for md in list(ob.modifiers): bpy.ops.object.modifier_apply(modifier=md.name)
        bm = bmesh.new(); bm.from_mesh(ob.data)            # its edges crisp: the shell's faces and its rim's shaded apart (no zigzag down the seam)
        for e in bm.edges:
            if len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(40): e.smooth = False
        bm.to_mesh(ob.data); bm.free()
        # the band's middle on top, where the game keeps it riding on the sac
        yc = (max(y0, A.y - R[1]) + y1) / 2; t = (yc - A.y) / R[1]
        top = A.z + egg(Vector((0, t, math.sqrt(max(0.0, 1 - t * t)))), Vector((0, t * R[1], math.sqrt(max(0.0, 1 - t * t)) * R[2]))).z
        plates.append({'bone': 'P%d' % i, 'c': [0.0, yc, top]})
    return plates


# ---------------------------------------------------------------- paint: one procedural surface per kind of part, baked to one set of maps
def nodes(mat):
    mat.use_nodes = True; nt = mat.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    out = nt.nodes.new('ShaderNodeOutputMaterial'); bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs[0], out.inputs[0])
    return nt, bsdf


def N(nt, kind, **kw):
    n = nt.nodes.new(kind)
    for k, v in kw.items():
        if k.startswith('i_'): n.inputs[k[2:]].default_value = v
        else: setattr(n, k, v)
    return n


def L(nt, a, b): nt.links.new(a, b)


def rgb(nt, c):
    n = nt.nodes.new('ShaderNodeRGB'); n.outputs[0].default_value = (*[srgb_lin(x) for x in c], 1); return n


def srgb_lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def mixc(nt, a, b, f):
    m = N(nt, 'ShaderNodeMix', data_type='RGBA', blend_type='MIX')
    L(nt, f, m.inputs[0]); L(nt, a, m.inputs[6]); L(nt, b, m.inputs[7])
    return m.outputs[2]


def math_(nt, op, a, b=None, **kw):
    m = N(nt, 'ShaderNodeMath', operation=op, **kw)
    if isinstance(a, (int, float)): m.inputs[0].default_value = a
    else: L(nt, a, m.inputs[0])
    if b is not None:
        if isinstance(b, (int, float)): m.inputs[1].default_value = b
        else: L(nt, b, m.inputs[1])
    return m.outputs[0]


def ramp(nt, f, stops):
    r = N(nt, 'ShaderNodeValToRGB'); L(nt, f, r.inputs[0])
    els = r.color_ramp.elements
    while len(els) > 1: els.remove(els[-1])
    els[0].position = stops[0][0]; els[0].color = (*[srgb_lin(x) for x in stops[0][1]], 1)
    for p, c in stops[1:]: e = els.new(p); e.color = (*[srgb_lin(x) for x in c], 1)
    return r.outputs[0]


def bumps(nt, bsdf, layers):
    """layers: (height output, strength, distance), chained into the surface's normal."""
    prev = None
    for h, s, d in layers:
        b = N(nt, 'ShaderNodeBump', i_Strength=s, i_Distance=d)
        L(nt, h, b.inputs['Height'])
        if prev is not None: L(nt, prev, b.inputs['Normal'])
        prev = b.outputs[0]
    L(nt, prev, bsdf.inputs['Normal'])


def surface(name):
    mat = bpy.data.materials.new(name); nt, bsdf = nodes(mat)
    pos = N(nt, 'ShaderNodeNewGeometry').outputs['Position']
    nrm = N(nt, 'ShaderNodeNewGeometry').outputs['Normal']
    up = N(nt, 'ShaderNodeSeparateXYZ'); L(nt, nrm, up.inputs[0]); up = up.outputs['Z']
    attr = lambda a: N(nt, 'ShaderNodeAttribute', attribute_name=a, attribute_type='GEOMETRY').outputs['Fac']
    noise = lambda sc, det=4.0, rough=0.55: N(nt, 'ShaderNodeTexNoise', i_Scale=sc, i_Detail=det, i_Roughness=rough).outputs['Fac']
    def nz(sc, det=4.0, rough=0.55):
        n = N(nt, 'ShaderNodeTexNoise', i_Scale=sc, i_Detail=det, i_Roughness=rough); L(nt, pos, n.inputs['Vector']); return n.outputs['Fac']
    def vor(sc, feat='F1', out='Distance', metric='EUCLIDEAN'):
        v = N(nt, 'ShaderNodeTexVoronoi', feature=feat, distance=metric, i_Scale=sc); L(nt, pos, v.inputs['Vector']); return v.outputs[out]
    em = None
    if name in ('chitin', 'claw'):
        # lime on top, deepening to leaf green round its sides and under it, mottled, with small darker freckles
        f = math_(nt, 'MULTIPLY', math_(nt, 'MAXIMUM', up, 0.0), math_(nt, 'MAXIMUM', up, 0.0))
        f = math_(nt, 'ADD', math_(nt, 'MULTIPLY', f, 0.78), math_(nt, 'MULTIPLY', nz(0.09, 3, 0.5), 0.34), use_clamp=True)
        base = ramp(nt, f, [(0.08, (0.05, 0.18, 0.05)), (0.38, (0.14, 0.36, 0.07)), (0.72, (0.31, 0.56, 0.10)), (1.0, (0.50, 0.73, 0.18))])
        fr = smooth_mask(nt, vor(0.55, 'F1'), 0.05, 0.16)                   # freckles: dark where a cell's middle is
        base = mixc(nt, base, rgb(nt, (0.10, 0.27, 0.05)).outputs[0], math_(nt, 'MULTIPLY', math_(nt, 'SUBTRACT', 1.0, fr), 0.5))
        if name == 'claw':                                                  # the claw and the jaws darken to a near-black tip
            base = mixc(nt, base, rgb(nt, (0.10, 0.12, 0.05)).outputs[0], math_(nt, 'POWER', attr('tip'), 1.4))
            L(nt, math_(nt, 'SUBTRACT', 0.38, math_(nt, 'MULTIPLY', attr('tip'), 0.18)), bsdf.inputs['Roughness'])
        else:
            L(nt, math_(nt, 'ADD', 0.30, math_(nt, 'MULTIPLY', nz(0.6), 0.16)), bsdf.inputs['Roughness'])
        L(nt, base, bsdf.inputs['Base Color'])
        bumps(nt, bsdf, [(vor(0.42, 'SMOOTH_F1'), 0.35, 0.5), (nz(2.6, 2, 0.5), 0.18, 0.2)])   # a pebbled grain, and pores in it
    elif name == 'joint':
        base = ramp(nt, nz(0.4), [(0.3, (0.08, 0.17, 0.10)), (0.7, (0.15, 0.27, 0.15))])
        L(nt, base, bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = 0.5
        w = N(nt, 'ShaderNodeTexWave', wave_type='RINGS', i_Scale=0.9, i_Distortion=0.6); L(nt, pos, w.inputs['Vector'])
        bumps(nt, bsdf, [(w.outputs['Fac'], 0.25, 0.3), (nz(1.8), 0.2, 0.2)])
    elif name == 'core':
        base = ramp(nt, nz(0.25), [(0.3, (0.07, 0.15, 0.09)), (0.7, (0.12, 0.22, 0.12))])
        L(nt, base, bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = 0.55
        bumps(nt, bsdf, [(nz(1.4), 0.3, 0.3)])
    elif name == 'eye':
        cells = vor(1.7, 'F1', 'Distance')
        base = ramp(nt, cells, [(0.0, (0.86, 0.58, 0.20)), (0.55, (0.58, 0.34, 0.10)), (1.0, (0.22, 0.12, 0.04))])
        L(nt, base, bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = 0.14; bsdf.inputs['Metallic'].default_value = 0.35
        bumps(nt, bsdf, [(math_(nt, 'MULTIPLY', cells, -1.0), 0.5, 0.25)])
    elif name == 'plate':
        # deep glossy bottle green, a little lighter on top, a faint sheen of wear; the acid glows through its edges
        f = math_(nt, 'ADD', math_(nt, 'MULTIPLY', up, 0.5), 0.5)
        f = math_(nt, 'ADD', math_(nt, 'MULTIPLY', f, 0.8), math_(nt, 'MULTIPLY', nz(0.12, 3), 0.3), use_clamp=True)
        base = ramp(nt, f, [(0.0, (0.03, 0.14, 0.10)), (0.55, (0.06, 0.27, 0.18)), (1.0, (0.12, 0.40, 0.26))])
        rim = band_rim(nt, pos)
        base = mixc(nt, base, rgb(nt, (0.22, 0.55, 0.12)).outputs[0], math_(nt, 'MULTIPLY', math_(nt, 'POWER', rim, 2.0), 0.15))
        L(nt, base, bsdf.inputs['Base Color'])
        L(nt, math_(nt, 'ADD', 0.16, math_(nt, 'MULTIPLY', nz(0.9), 0.1)), bsdf.inputs['Roughness'])
        bumps(nt, bsdf, [(nz(0.5, 5, 0.6), 0.15, 0.4), (vor(0.9, 'SMOOTH_F1'), 0.12, 0.2)])
        em = ('rim', rim)
    elif name == 'sac':
        # the acid membrane: bright and wet, a net of veins over it
        v = vor(0.16, 'DISTANCE_TO_EDGE'); vv = math_(nt, 'SUBTRACT', 1.0, smooth_mask(nt, v, 0.0, 0.09))
        v2 = vor(0.42, 'DISTANCE_TO_EDGE'); vv2 = math_(nt, 'SUBTRACT', 1.0, smooth_mask(nt, v2, 0.0, 0.06))
        vein = math_(nt, 'MAXIMUM', vv, math_(nt, 'MULTIPLY', vv2, 0.6))
        base = ramp(nt, nz(0.15), [(0.2, (0.36, 0.78, 0.10)), (0.8, (0.55, 0.92, 0.16))])
        base = mixc(nt, base, rgb(nt, (0.86, 1.0, 0.45)).outputs[0], vein)
        L(nt, base, bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = 0.2
        bumps(nt, bsdf, [(vein, 0.45, 0.6), (nz(1.2), 0.12, 0.2)])
        em = ('sac', vein)
    return mat, nt, bsdf, em


def band_rim(nt, pos):
    """0-1, how near an armour band's edge a point is (its front and back edges, its lower edge): where the acid shows round it."""
    xyz = N(nt, 'ShaderNodeSeparateXYZ'); L(nt, pos, xyz.inputs[0])
    d = math_(nt, 'SUBTRACT', xyz.outputs['Z'], ARMOUR['zmin'])
    for b in BANDS[:-1]:
        d = math_(nt, 'MINIMUM', d, math_(nt, 'SUBTRACT', math_(nt, 'ABSOLUTE', math_(nt, 'SUBTRACT', xyz.outputs['Y'], b)), GAP / 2))
    return math_(nt, 'SUBTRACT', 1.0, smooth_mask(nt, d, 0.0, 1.9))


def smooth_mask(nt, x, a, b):
    m = N(nt, 'ShaderNodeMapRange', interpolation_type='SMOOTHSTEP', clamp=True)
    L(nt, x, m.inputs['Value']); m.inputs['From Min'].default_value = a; m.inputs['From Max'].default_value = b
    return m.outputs['Result']


def emission_mask(nt, bsdf, em):
    """What the emissive map holds (not light: masks for the game): R the acid sac and its veins, G the acid round the armour's edges."""
    if em is None: return None
    if em[0] == 'rim':
        c = N(nt, 'ShaderNodeCombineColor'); L(nt, math_(nt, 'POWER', em[1], 1.5), c.inputs['Green'])
        return c.outputs[0]
    if em[0] == 'sac':
        c = N(nt, 'ShaderNodeCombineColor'); L(nt, math_(nt, 'ADD', 0.55, math_(nt, 'MULTIPLY', em[1], 0.45)), c.inputs['Red'])
        return c.outputs[0]
    return None


# ---------------------------------------------------------------- build, bake, rig, export
def main():
    sc = reset()
    head(); body(); leg_rig = legs(); plates = abdomen()
    mats = {}
    for name in ('chitin', 'claw', 'joint', 'core', 'eye', 'plate', 'sac'):
        mats[name] = surface(name)
    # one mesh: each part's vertices on its bone, its material its own
    order = list(mats)
    for ob, bone, mat in PARTS:
        ob.vertex_groups.new(name=bone).add(list(range(len(ob.data.vertices))), 1.0, 'REPLACE')
        ob.data.materials.append(mats[mat][0])
    only(*[p[0] for p in PARTS]); bpy.ops.object.join()
    ob = bpy.context.view_layer.objects.active; ob.name = 'crawler'; me = ob.data
    print("parts", TRIS)
    print("CRAWLER after modifiers: tris", sum(len(p.vertices) - 2 for p in me.polygons), "verts", len(me.vertices))
    # its UVs: each part unwrapped on its own, packed into one map
    only(ob); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.006, area_weight=0.0, scale_to_bounds=True)
    bpy.ops.object.mode_set(mode='OBJECT')
    # bake
    imgs = {}
    def target(key, size, data):
        im = bpy.data.images.new('crawler_' + key, size, size, alpha=False, float_buffer=False)
        im.colorspace_settings.name = 'Non-Color' if data else 'sRGB'
        imgs[key] = im
        for mat, nt, bsdf, em in mats.values():
            t = nt.nodes.get('bake') or nt.nodes.new('ShaderNodeTexImage'); t.name = 'bake'; t.image = im
            nt.nodes.active = t
        return im
    sc.render.bake.margin = 6
    def bake(kind, key, size, data, **kw):
        target(key, size, data)
        only(ob)
        bpy.ops.object.bake(type=kind, **kw)
        imgs[key].pack()
        print("baked", key, round(float(np.asarray(imgs[key].pixels[:]).reshape(-1, 4)[:, :3].mean()), 3))
    sc.cycles.samples = 1
    bake('DIFFUSE', 'col', TEX, False, pass_filter={'COLOR'})
    bake('ROUGHNESS', 'rough', TEX // 3, True)
    bake('NORMAL', 'nrm', TEX * 2 // 3, True, normal_space='TANGENT')
    for mat, nt, bsdf, em in mats.values():          # the masks, through the emission
        m = emission_mask(nt, bsdf, em)
        if m is not None: L(nt, m, bsdf.inputs['Emission Color']); bsdf.inputs['Emission Strength'].default_value = 1.0
        else: bsdf.inputs['Emission Color'].default_value = (0, 0, 0, 1)
    bake('EMIT', 'glow', TEX // 3, False)
    if not FAST:
        sc.cycles.samples = 48; sc.world = sc.world or bpy.data.worlds.new('W'); sc.world.light_settings.distance = 9.0
        bake('AO', 'ao', TEX, True)
    px = lambda im: np.array(im.pixels[:], np.float32).reshape(im.size[1], im.size[0], 4)
    col = px(imgs['col'])
    if 'ao' in imgs:                                  # the occlusion into the colour (as sRGB values; deep only in the creases)
        ao = px(imgs['ao'])[..., :1]
        col[..., :3] *= (0.3 + 0.7 * ao) ** 1.1
    imgs['col'].pixels[:] = col.ravel(); imgs['col'].pack()
    mr = px(imgs['rough']); r = mr[..., 0].copy()
    mr[..., 0] = 1.0; mr[..., 1] = r; mr[..., 2] = 0.0   # glTF: G roughness, B metal (none)
    imgs['rough'].pixels[:] = mr.ravel(); imgs['rough'].pack()
    # the material the game reads: its maps on one surface
    me.materials.clear()
    m = bpy.data.materials.new('acid_chitin'); nt, bsdf = nodes(m)
    def tex(key, data=False):
        t = nt.nodes.new('ShaderNodeTexImage'); t.image = imgs[key]   # (its colour space was set as it was made: setting it again would wipe it)
        return t
    L(nt, tex('col').outputs[0], bsdf.inputs['Base Color'])
    sp = N(nt, 'ShaderNodeSeparateColor'); L(nt, tex('rough', True).outputs[0], sp.inputs[0])
    L(nt, sp.outputs['Green'], bsdf.inputs['Roughness']); L(nt, sp.outputs['Blue'], bsdf.inputs['Metallic'])
    nm = N(nt, 'ShaderNodeNormalMap'); L(nt, tex('nrm', True).outputs[0], nm.inputs['Color']); L(nt, nm.outputs[0], bsdf.inputs['Normal'])
    L(nt, tex('glow').outputs[0], bsdf.inputs['Emission Color']); bsdf.inputs['Emission Strength'].default_value = 1.0
    m.use_backface_culling = True                    # (its parts are closed: their insides never show)
    me.materials.append(m)
    for p in me.polygons: p.material_index = 0
    if 'tip' in me.attributes: me.attributes.remove(me.attributes['tip'])
    # the rig: every bone straight under the armature, at the point it turns about (the game sets each in the model's own space)
    arm = bpy.data.armatures.new('crawler_rig'); ao_ = bpy.data.objects.new('crawler_rig', arm); sc.collection.objects.link(ao_)
    only(ao_); bpy.ops.object.mode_set(mode='EDIT')
    heads = {'root': (0, 0, 0), 'body': BODY, 'head': NECK, 'sac': PED,
             'JL': (-JAWS[0]['p'][0], JAWS[0]['p'][1], JAWS[0]['p'][2]), 'JR': JAWS[0]['p']}
    for i, P in enumerate(plates): heads[P['bone']] = tuple(P['c'])
    for L_ in leg_rig:
        psi, segs = leg_solve(L_['socket'], L_['foot'])
        for b, (o, th) in zip(L_['bones'], segs): heads[b] = tuple(o)
    for n, h in heads.items():
        b = arm.edit_bones.new(n); b.head = Vector(h); b.tail = Vector(h) + Vector((0, 0, 4)); b.use_deform = True
    bpy.ops.object.mode_set(mode='OBJECT')
    ob.parent = ao_
    md = ob.modifiers.new('rig', 'ARMATURE'); md.object = ao_; md.use_vertex_groups = True
    meta = {'unit': 0.276, 'body': list(BODY), 'neck': list(NECK), 'ped': list(PED), 'jaw': list(JAWS[0]['p']),
            'coxa': COXA, 'tilt': TILT, 'femur': FEMUR, 'tibia': TIBIA, 'legs': leg_rig, 'plates': plates,
            'sac': {'c': list(SAC['c']), 'r': list(SAC['r'])}}
    json.dump(meta, open(os.path.join(OUT, 'crawler.json'), 'w'), indent=1)
    path = os.path.join(OUT, 'crawler.glb')
    only(ob, ao_)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=False, export_yup=True,
                              export_normals=True, export_tangents=False, export_texcoords=True, export_vertex_color='NONE', export_attributes=False,
                              export_skins=True, export_animations=False, export_def_bones=False, export_image_format='WEBP',
                              export_image_quality=86, export_materials='EXPORT', export_rest_position_armature=True)
    print("WROTE", path, os.path.getsize(path), "bytes")
    for k, im in imgs.items():                       # the maps, to look at
        im.filepath_raw = os.path.join(OUT, 'crawler-%s.png' % k); im.file_format = 'PNG'; im.save()
    if '--render' in argv: preview(sc, ob)


def preview(sc, ob):
    """Two pictures of it as built (resting pose), to look at: from above as the battle camera sees it, and close from its front quarter."""
    sc.cycles.samples = 64; sc.render.resolution_x = sc.render.resolution_y = 900; sc.render.film_transparent = False
    sc.world = sc.world or bpy.data.worlds.new('W'); w = sc.world; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (0.75, 0.75, 0.78, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.6
    bpy.ops.mesh.primitive_plane_add(size=600); fl = bpy.context.active_object
    fm = bpy.data.materials.new('floor'); fm.use_nodes = True; fm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.62, 0.6, 0.64, 1); fl.data.materials.append(fm)
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); sc.collection.objects.link(sun)
    sun.data.energy = 4.0; sun.rotation_euler = (math.radians(40), math.radians(-25), math.radians(-30))
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
    for name, loc, look, lens in (('top', (0, -60, 420), (0, -10, 0), 85), ('quarter', (95, 150, 95), (0, -5, 14), 60)):
        cam.location = loc; cam.data.lens = lens
        d = Vector(look) - Vector(loc); cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = os.path.join(OUT, 'crawler-view-%s.png' % name); bpy.ops.render.render(write_still=True)


main()
