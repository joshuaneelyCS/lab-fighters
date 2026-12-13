# Turns the Lumen Bot (the Meshy "Lumen Bot" STL: the white robot in the home screen's painting) into the small,
# rigged, painted mesh the home screen draws live with WebGL, breathing and looking around.
#
#   Blender -b --factory-startup --python tools/blender/lumen_bot.py -- <lumen_bot.stl> <out dir> [preview]
#
# Runs in the background (no window). The STL is one closed mesh with no paint, Z up, 50 units tall, its visor turned
# about 29 degrees off -Y. Here it is turned to face -Y (the game's camera looks along +Y), stood with its feet on z = 0
# centred on the origin, and cut down to about TRI triangles. Then:
#   paint    the visor's glass and its chrome rim are found from the head's shape (the glass lies on the head's sphere,
#            the rim stands up to a unit proud of it), as two soft weights per vertex; everything else is white plastic
#   rig      an armature (pelvis, chest, head, arms, legs) is fitted to the body and Blender's bone-heat weights are
#            folded into five groups the game moves: 0 still (pelvis and legs, the feet stay planted), 1 chest,
#            2 head, 3 left arm, 4 right arm (left = the robot's own left, image right); each vertex keeps its two biggest
#   AO       ambient occlusion baked into the vertices by Cycles, a floor under the feet
#   matcaps  how each material looks lit by the lab (a glossy sphere rendered under lights placed like the painting's),
#            three 256 px spheres side by side: white plastic, visor glass, chrome
# Writes:
#   lumen_bot.bin   zlib: int16 positions xyz (quantized to meta.q), uint16 triangle indices, int8 normals xyz,
#                   uint8 glass and rim weights, uint8 AO, uint8 bones b0 b1, uint8 weight of b0 (b1 gets the rest),
#                   int8 x y on the visor (x 100; the glass is the unit disc)
#   matcaps.webp    the three matcaps, 768 x 256
#   meta.json       counts, quantization, the joints (model units) and the model's height
#   preview_*.png   (with "preview") the paint and the bone groups, for checking by eye
import bpy, bmesh, sys, math, json, os, zlib
import numpy as np
np.seterr(all="ignore")        # numpy on macOS warns about matmuls that come out fine
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
STL, OUT = argv[0], argv[1]
PREVIEW = len(argv) > 2 and argv[2] == "preview"
RIGONLY = len(argv) > 3 and argv[3] == "rigonly"          # (for tuning the skeleton: stop after the weights)
os.makedirs(OUT, exist_ok=True)

TRI = 16000                        # triangles kept
VISOR_AZ = -61.38                  # the visor's azimuth in the STL (degrees, from +X toward +Y); turned to -90
MC = 256                           # matcap size
HIPZ = 10.8                        # the hip joints' height (the avatar's skeleton)
KEY, FILL, TUBE, LAMP, SKY, FLOOR = 1150, 150, 110, 60, 220, 30   # the lab's lights (watts) for the matcaps

# ---------- the mesh: faced to -Y, feet on the floor, decimated ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.stl_import(filepath=STL)
ob = bpy.context.selected_objects[0]; ob.name = "bot"
me = ob.data
me.transform(Matrix.Rotation(math.radians(-90 - VISOR_AZ), 4, 'Z'))
co = np.array([v.co[:] for v in me.vertices])
feet = co[co[:, 2] < 1.0]
me.transform(Matrix.Translation(Vector((-(feet[:, 0].min() + feet[:, 0].max()) / 2, -(feet[:, 1].min() + feet[:, 1].max()) / 2, -co[:, 2].min()))))
def head_sphere(P):
    """the head's sphere, least squares over the crown (refitted without the visor, which stands off it)"""
    Hd = P[P[:, 2] > 31]
    for it in range(3):
        A = np.c_[2 * Hd, np.ones(len(Hd))]; b = (Hd ** 2).sum(1)
        sol = np.linalg.lstsq(A, b, rcond=None)[0]; hc = sol[:3]; R = math.sqrt(sol[3] + hc @ hc)
        Hd = Hd[np.abs(np.linalg.norm(Hd - hc, axis=1) - R) < 0.5]
    return hc, R

def tangent(P, hc, R):
    """each vertex seen from the head's centre: its height off the sphere, and where it lies on the plane touching the
    head's front (X right, Y up); 'front' marks the head's front half"""
    V = P - hc; r = np.linalg.norm(V, axis=1); d = V / r[:, None]
    fz = -d[:, 1]
    front = (fz > 0.25) & (r < R + 3) & (P[:, 2] > 30)
    X = np.where(front, d[:, 0] / np.maximum(fz, 1e-3), 0); Y = np.where(front, d[:, 2] / np.maximum(fz, 1e-3), 0)
    return r - R, X, Y, front

NB = 72
RIM = 1.07                         # the chrome painted this much wider than the band that stands proud
def contours(P, hc, R):
    """the visor's two edges on the tangent plane, as smooth closed curves around its centre: inside the inner one is
    the glass, between them the chrome rim (the band that stands proud of the sphere)"""
    dr, X, Y, front = tangent(P, hc, R)
    rimv = front & (dr > 0.2)
    vc = np.array([X[rimv].mean(), Y[rimv].mean()])
    ang = np.arctan2(Y - vc[1], X - vc[0]); rho = np.hypot(X - vc[0], Y - vc[1])
    bins = ((ang + math.pi) / (2 * math.pi) * NB).astype(int) % NB
    out = []
    for pc in (2, 98):
        e = np.full(NB, np.nan)
        for k in range(NB):
            m = rimv & (bins == k)
            if m.sum() > 3: e[k] = np.percentile(rho[m], pc)
        i = np.arange(NB); ok = ~np.isnan(e)
        e = np.interp(i, i[ok], e[ok], period=NB)
        out.append(np.convolve(np.r_[e[-4:], e, e[:4]], np.ones(9) / 9, 'valid'))
    return vc, out[0], out[1]

def visor(P, hc, R, vc, inner, outer):
    """glass and rim weights (soft at their edges); where each vertex lies on the visor, the glass being the unit disc
    (x right, y up: the game paints the glass's depth from it); and how far out it is relative to the rim's outer edge"""
    dr, X, Y, front = tangent(P, hc, R)
    ang = np.arctan2(Y - vc[1], X - vc[0]); rho = np.hypot(X - vc[0], Y - vc[1])
    fb = (ang + math.pi) / (2 * math.pi) * NB - 0.5
    i0 = np.floor(fb).astype(int) % NB; t = fb - np.floor(fb)
    at = lambda e: e[i0] * (1 - t) + e[(i0 + 1) % NB] * t
    kin, kout = rho / at(inner), rho / at(outer)
    ss = lambda e0, e1, x: np.clip((x - e0) / (e1 - e0), 0, 1) ** 2 * (3 - 2 * np.clip((x - e0) / (e1 - e0), 0, 1))
    kout = kout / RIM                                      # the chrome a touch wider: it covers the groove under the rim
    glass = np.where(front, ss(1.02, 0.97, kin), 0)
    rim = np.where(front, ss(1.03, 0.98, kout), 0) * (1 - glass)
    uv = np.where(front[:, None], np.c_[np.cos(ang), np.sin(ang)] * np.minimum(kin, 1.25)[:, None], 0)
    return glass, rim, np.where(front, kout, 9), uv

P0 = np.array([v.co[:] for v in me.vertices])
hc, R = head_sphere(P0)
vc, inner, outer = contours(P0, hc, R)
keep = visor(P0, hc, R, vc, inner, outer)[2] < 1.25          # the visor and a margin round it keep all their detail
vg = ob.vertex_groups.new(name="visor"); vg.add([int(i) for i in np.nonzero(keep)[0]], 1.0, 'REPLACE')
bpy.context.view_layer.objects.active = ob; ob.select_set(True)
dec = ob.modifiers.new("dec", 'DECIMATE'); dec.ratio = TRI / len(me.polygons); dec.use_collapse_triangulate = True
dec.vertex_group = "visor"; dec.invert_vertex_group = True; dec.vertex_group_factor = 1000
bpy.ops.object.modifier_apply(modifier="dec")
ob.vertex_groups.clear()
bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(me); bm.free()
for p in me.polygons: p.use_smooth = True
me.update()
n = len(me.vertices)
P = np.array([v.co[:] for v in me.vertices])
print("VERTS", n, "TRIS", len(me.polygons), "height", P[:, 2].max())

# ---------- joints, from slices of the body ----------
def slab(z0, z1, xlim=None):
    m = (P[:, 2] > z0) & (P[:, 2] < z1)
    if xlim is not None: m &= np.abs(P[:, 0] - xlim[0]) < xlim[1]
    return P[m]
neck = slab(27.5, 28.5).mean(0)
pel = slab(11.5, 12.5, (neck[0], 6)).mean(0)
cx, cy = pel[0], pel[1]
hands = {s: slab(12, 17.5)[(slab(12, 17.5)[:, 0] - cx) * s > 8.5].mean(0) for s in (1, -1)}
footc = {s: P[(P[:, 2] < 3) & ((P[:, 0] - cx) * s > 0)].mean(0) for s in (1, -1)}
sh = {s: np.array([cx + s * 6.6, neck[1], 23.8]) for s in (1, -1)}
print("neck", neck.round(2), "pelvis", pel.round(2), "head", hc.round(2), round(R, 2), "hands", {s: v.round(1) for s, v in hands.items()})

# ---------- rig: bone heat, twice ----------
# 1. the home screen's five groups, as they always were: bone heat from this rig, folded (pelvis and legs still, chest,
#    head, each whole arm), each vertex keeping its two biggest
# 2. the whole skeleton, for the avatar's celebrations (LFAvatar, js/avatar.js): every bone its own index and each vertex
#    its three heaviest. Here the pelvis reaches up to the waist (it carries the hips and the seat, which wiggle), and the
#    legs have hip, knee, ankle (at the boot's cuff) and toe, found from slices of each leg
def heat(spec):
    """bone heat from an armature of (name, head, tail, parent): the weights, one column per bone"""
    for o in [o for o in bpy.data.objects if o.type == 'ARMATURE']: bpy.data.objects.remove(o)
    ob.modifiers.clear(); ob.vertex_groups.clear(); ob.parent = None
    arm = bpy.data.armatures.new("rig"); rig = bpy.data.objects.new("rig", arm); bpy.context.scene.collection.objects.link(rig)
    bpy.ops.object.select_all(action='DESELECT')
    bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT')
    for name, h, t, par in spec:
        e = arm.edit_bones.new(name); e.head = Vector(h); e.tail = Vector(t)
        if par: e.parent = arm.edit_bones[par]
    bpy.ops.object.mode_set(mode='OBJECT')
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active = rig
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    names = [b[0] for b in spec]; Wt = np.zeros((n, len(names)))
    for vg in ob.vertex_groups:
        if vg.name not in names: continue
        i = names.index(vg.name)
        for v in me.vertices:
            for e in v.groups:
                if e.group == vg.index: Wt[v.index, i] += e.weight
    return Wt, rig

SPEC1 = [("pelvis", (cx, cy, 8.5), (cx, cy, 14), None), ("chest", (cx, cy, 14), neck, "pelvis"),
         ("head", neck, (hc[0], hc[1], hc[2] + R), "chest")]
FOLD = [0, 1, 2]
for s, side in ((1, "L"), (-1, "R")):          # +X is the robot's left (it faces -Y)
    el = (sh[s] + hands[s]) / 2
    hip = np.array([cx + s * 3.2, cy, 10.5]); knee = (hip + footc[s]) / 2 + np.array([0, 0, 1.0])
    SPEC1 += [("upper." + side, sh[s], el, "chest"), ("fore." + side, el, hands[s] + (hands[s] - el) * 0.25, "upper." + side),
              ("thigh." + side, hip, knee, "pelvis"), ("shin." + side, knee, (footc[s][0], footc[s][1], 1.2), "thigh." + side)]
    FOLD += [3 if s > 0 else 4] * 2 + [0, 0]
W1, _ = heat(SPEC1)
W = np.zeros((n, 5))
for i, g in enumerate(FOLD): W[:, g] += W1[:, i]
empty = W.sum(1) < 1e-6
print("unweighted verts", int(empty.sum()))
W[empty, 0] = 1                              # anything bone heat missed stays still
order = np.argsort(-W, axis=1)
b0, b1 = order[:, 0], order[:, 1]
w0 = W[np.arange(n), b0]; w1 = W[np.arange(n), b1]
w0n = w0 / np.maximum(w0 + w1, 1e-9)
print("group sizes", [int((b0 == g).sum()) for g in range(5)])

def legmid(s, z0, z1):
    m = (P[:, 2] > z0) & (P[:, 2] < z1) & ((P[:, 0] - cx) * s > 1.5) & (np.abs(P[:, 0] - cx) < 11.5)
    Q = P[m]; return np.array([(Q[:, 0].min() + Q[:, 0].max()) / 2, (Q[:, 1].min() + Q[:, 1].max()) / 2, (z0 + z1) / 2])
WAIST = 17.0
SPEC2 = [("pelvis", (cx, cy, 12.5), (cx, cy, WAIST), None), ("chest", (cx, cy, WAIST), neck, "pelvis"),
         ("head", neck, (hc[0], hc[1], hc[2] + R), "chest")]
J2, LEGS = {}, []
for s, side in ((1, "L"), (-1, "R")):
    el = (sh[s] + hands[s]) / 2
    SPEC2 += [("upper." + side, sh[s], el, "chest"), ("fore." + side, el, hands[s] + (hands[s] - el) * 0.25, "upper." + side)]
    hipm, knee, ank = legmid(s, 10, 11), legmid(s, 7.5, 8.5), legmid(s, 5.2, 6.2)
    hip = np.array([hipm[0], hipm[1], HIPZ])
    fm = (P[:, 2] < 3) & ((P[:, 0] - cx) * s > 1.5)
    toe = np.array([ank[0], P[fm, 1].min() + 1.6, 1.5])
    LEGS += [("thigh." + side, hip, knee, "pelvis"), ("shin." + side, knee, ank, "thigh." + side), ("foot." + side, ank, toe, "shin." + side)]
    J2.update({"elbow" + side: el, "hip" + side: hip, "knee" + side: knee, "ankle" + side: ank, "toe" + side: toe})
SPEC2 += LEGS
BONES = [b[0] for b in SPEC2]
print("legs", {k: v.round(2) for k, v in J2.items()})
WF, rig = heat(SPEC2)
print("bone heat totals", {b: round(float(WF[:, i].sum()), 1) for i, b in enumerate(BONES)})
# the pelvis sits behind the legs' tops (they reach up inside the hips), so bone heat hardly sees it: give it the body
# by height instead, all the chest's weight below the waist and the thighs' weight above the crotch, blending in between
z = P[:, 2]
ss = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
for name, lo, hi in (("chest", WAIST + 1.5, WAIST - 2.0), ("thigh.L", 10.4, 12.8), ("thigh.R", 10.4, 12.8)):
    i = BONES.index(name); mv = WF[:, i] * ss(lo, hi, z); WF[:, 0] += mv; WF[:, i] -= mv
WF[WF.sum(1) < 1e-6, 0] = 1                  # anything bone heat missed goes with the pelvis
fo = np.argsort(-WF, axis=1)[:, :3]          # every vertex: its three heaviest bones, their weights summing to one
fw = WF[np.arange(n)[:, None], fo]; fw /= fw.sum(1, keepdims=True)
print("bone sizes", {b: int((fo[:, 0] == i).sum()) for i, b in enumerate(BONES)})
if RIGONLY:
    for b in rig.data.bones: print("BONE", b.name, [round(x, 2) for x in b.head_local], [round(x, 2) for x in b.tail_local])
    m = (P[:, 2] > 12) & (P[:, 2] < 17) & (np.abs(P[:, 0] - cx) < 7)
    print("hip verts", int(m.sum()), "their top bones", {BONES[i]: int(((fo[:, 0] == i) & m).sum()) for i in range(len(BONES))})
    print("their weights mean", {b: round(float(WF[m, i].mean()), 3) for i, b in enumerate(BONES) if WF[m, i].mean() > 0.01})
    sys.exit(0)

# ---------- paint: the visor's glass and its chrome rim, from the full mesh's edges ----------
glass, rim, _, vuv = visor(P, hc, R, vc, inner, outer)
print("glass verts", int((glass > 0.5).sum()), "rim verts", int((rim > 0.5).sum()), "visor centre", vc.round(3))

# ---------- AO, baked by Cycles into the vertices ----------
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 128
sc.world = bpy.data.worlds.new("w"); sc.world.light_settings.distance = 7.0
mat = bpy.data.materials.new("plain"); mat.use_nodes = True; me.materials.append(mat)
bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, -0.02)); floor = bpy.context.active_object
ca = me.color_attributes.new("ao", 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = ca
bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
ob.parent = None; ob.modifiers.clear()      # bake the rest pose, without the armature
bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
ao = np.array([ca.data[i].color[0] for i in range(n)])
print("AO min %.2f mean %.2f" % (ao.min(), ao.mean()))
bpy.data.objects.remove(floor)

# ---------- export ----------
tris = np.array([[lv for lv in p.vertices] for p in me.polygons], dtype=np.uint16)
Nn = np.array([v.normal[:] for v in me.vertices])
lo, hi = P.min(0), P.max(0); qc = (lo + hi) / 2; qh = (hi - lo) / 2 * 1.001
q = np.round((P - qc) / qh * 32767).astype('<i2')
nrm = np.round(Nn * 127).astype(np.int8)
u8 = lambda a: np.clip(np.round(np.asarray(a) * 255), 0, 255).astype(np.uint8)
blob = (q.tobytes() + tris.astype('<u2').tobytes() + nrm.tobytes() + np.c_[u8(glass), u8(rim)].tobytes() + u8(ao).tobytes()
        + np.c_[b0, b1].astype(np.uint8).tobytes() + u8(w0n).tobytes() + np.round(vuv * 100).astype(np.int8).tobytes()
        + fo.astype(np.uint8).tobytes() + u8(fw[:, :2]).tobytes())   # the whole skeleton's three bones and the first two weights
open(os.path.join(OUT, "lumen_bot.bin"), "wb").write(zlib.compress(blob, 9))
f3 = lambda v: [round(float(x), 3) for x in v]
meta = {"verts": n, "tris": int(len(tris)), "q": {"c": f3(qc), "h": f3(qh)}, "height": round(float(P[:, 2].max()), 3),
        "joints": {"pelvis": f3(pel), "neck": f3(neck), "head": f3(hc), "headR": round(R, 3),
                   "shoulderL": f3(sh[1]), "shoulderR": f3(sh[-1]), "handL": f3(hands[1]), "handR": f3(hands[-1]),
                   "footL": f3(footc[1]), "footR": f3(footc[-1]), **{k: f3(v) for k, v in J2.items()}},
        "bones": [{"name": b, "head": f3(rig.data.bones[b].head_local), "tail": f3(rig.data.bones[b].tail_local),
                   "parent": BONES.index(rig.data.bones[b].parent.name) if rig.data.bones[b].parent else -1} for b in BONES],
        "groups": ["still", "chest", "head", "armL", "armR"], "matcaps": ["plastic", "glass", "chrome"]}
json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"), indent=1)
print("bin", len(blob), "->", os.path.getsize(os.path.join(OUT, "lumen_bot.bin")))

# ---------- previews: the paint and the bone groups ----------
if PREVIEW:
    sc.render.engine = 'BLENDER_WORKBENCH'
    sc.display.shading.light = 'STUDIO'; sc.display.shading.color_type = 'VERTEX'
    sc.render.resolution_x, sc.render.resolution_y = 520, 640
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
    cam.data.type = 'ORTHO'; cam.data.ortho_scale = 56; cam.location = (0, -100, 25); cam.rotation_euler = (math.radians(90), 0, 0)
    pc = me.color_attributes.new("pv", 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = pc
    pal = np.array([[.55, .55, .55], [.2, .6, 1], [1, .85, .2], [1, .3, .3], [.3, .9, .4]])
    PAL13 = np.array([[.55, .55, .55], [.2, .6, 1], [1, .85, .2], [1, .3, .3], [.6, .1, .1], [.3, .9, .4], [.1, .45, .15],
                      [.9, .4, 1], [.5, .2, .7], [.2, .1, .4], [1, .6, .2], [.7, .4, .1], [.4, .2, 0]])
    for name, cols in (("paint", np.array([.9, .9, .9]) * (1 - glass - rim)[:, None] + np.outer(glass, [.05, .2, .8]) + np.outer(rim, [1, .6, .1])),
                       ("bones", pal[b0] * w0n[:, None] + pal[b1] * (1 - w0n)[:, None]),
                       ("skel", sum(PAL13[fo[:, j]] * fw[:, j:j + 1] for j in range(3))),
                       ("ao", np.repeat(ao[:, None], 3, 1))):
        for i in range(n): pc.data[i].color = (*cols[i], 1)
        for yaw in (0, 35):
            cam.location = (100 * math.sin(math.radians(yaw)), -100 * math.cos(math.radians(yaw)), 25); cam.rotation_euler = (math.radians(90), 0, math.radians(yaw))
            sc.render.filepath = os.path.join(OUT, f"preview_{name}_{yaw}.png"); bpy.ops.render.render(write_still=True)

# ---------- matcaps: a sphere of each material, lit like the lab in the painting ----------
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc.render.engine = 'CYCLES'; sc.cycles.samples = 256; sc.cycles.use_denoising = True
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'; sc.view_settings.exposure = 0
sc.render.resolution_x = sc.render.resolution_y = MC; sc.render.film_transparent = True
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
sc.world.use_nodes = True; wn = sc.world.node_tree.nodes
bg = wn.get("Background"); bg.inputs[1].default_value = 1.0
# the room all round: bright cool ceiling, dim walls, a dark teal floor (it is what the chrome and the glass reflect)
tc = wn.new("ShaderNodeTexCoord"); sp = wn.new("ShaderNodeSeparateXYZ"); ramp = wn.new("ShaderNodeValToRGB")
sc.world.node_tree.links.new(tc.outputs["Generated"], sp.inputs[0]); sc.world.node_tree.links.new(sp.outputs["Z"], ramp.inputs[0])
sc.world.node_tree.links.new(ramp.outputs["Color"], bg.inputs[0])
R_ = ramp.color_ramp; R_.elements[0].position = 0.0; R_.elements[0].color = (0.02, 0.045, 0.05, 1)
R_.elements[1].position = 1.0; R_.elements[1].color = (0.36, 0.42, 0.44, 1)
e = R_.elements.new(0.5); e.color = (0.07, 0.1, 0.11, 1)
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = 'ORTHO'; cam.data.ortho_scale = 2.0; cam.location = (0, -10, 0); cam.rotation_euler = (math.radians(90), 0, 0)
def area(name, loc, size, color, energy, shape='RECTANGLE', sy=None):
    L = bpy.data.lights.new(name, 'AREA'); L.shape = shape; L.size = size; L.size_y = sy or size
    L.color = color; L.energy = energy
    o = bpy.data.objects.new(name, L); sc.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o
area("key", (-5, -6, 6), 5, (1, .97, .93), KEY, 'DISK')         # the big soft light up and to the left, in front
area("fill", (7, -4, 0), 6, (.85, .92, 1), FILL)                 # cool fill from the right
area("tubeL", (-7, 2, 0.5), 1.2, (.25, 1, .9), TUBE, sy=6)      # the glowing tubes either side, behind
area("tubeR", (7, 2, 0.5), 1.2, (.25, 1, .9), TUBE, sy=6)
area("doorL", (-3.2, 7, -0.5), 0.5, (1, .6, .22), LAMP, sy=4)   # the orange lamps beside the door behind
area("doorR", (3.2, 7, -0.5), 0.5, (1, .6, .22), LAMP, sy=4)
area("sky", (0, -1.5, 8), 8, (.8, .95, 1), SKY, sy=1.6)         # the dome's skylights: a long strip
area("floor", (0, -3, -6), 9, (.25, .62, .66), FLOOR)           # the glossy teal floor bouncing light up
bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=128, ring_count=64); sph = bpy.context.active_object
bpy.ops.object.shade_smooth()
def principled(name, base, rough, metal=0.0, coat=0.0, emit=None):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*base, 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal; b.inputs["Coat Weight"].default_value = coat; b.inputs["Coat Roughness"].default_value = 0.04
    if emit:                       # a glow that rises toward the bottom of the glass, as the painting's visor has
        geo = nt.nodes.new("ShaderNodeNewGeometry"); sep = nt.nodes.new("ShaderNodeSeparateXYZ"); mr = nt.nodes.new("ShaderNodeMapRange")
        nt.links.new(geo.outputs["Normal"], sep.inputs[0]); nt.links.new(sep.outputs["Z"], mr.inputs["Value"])
        mr.inputs["From Min"].default_value = 0.6; mr.inputs["From Max"].default_value = -0.7
        mr.inputs["To Min"].default_value = emit[1]; mr.inputs["To Max"].default_value = emit[2]
        b.inputs["Emission Color"].default_value = (*emit[0], 1); nt.links.new(mr.outputs["Result"], b.inputs["Emission Strength"])
    return m
MATS = [principled("plastic", (.86, .87, .89), 0.34, coat=0.5),
        principled("glass", (.004, .015, .06), 0.05, coat=1.0, emit=((.03, .3, 1.0), 0.05, 1.1)),
        principled("chrome", (.92, .94, .96), 0.25, metal=1.0)]
imgs = []
for m, room in zip(MATS, (1.0, 1.0, 3.0)):     # the chrome sees a brighter room, as the painting's rim does
    bg.inputs[1].default_value = room
    sph.data.materials.clear(); sph.data.materials.append(m)
    p = os.path.join(OUT, f"mc_{m.name}.png"); sc.render.filepath = p; bpy.ops.render.render(write_still=True)
    imgs.append(bpy.data.images.load(p))
atlas = bpy.data.images.new("matcaps", MC * 3, MC, alpha=True)
px = np.zeros((MC, MC * 3, 4), np.float32)
for i, im in enumerate(imgs):
    a = np.array(im.pixels[:], np.float32).reshape(MC, MC, 4)
    px[:, i * MC:(i + 1) * MC] = a
px[..., 3] = 1
atlas.pixels = px.ravel()
atlas.filepath_raw = os.path.join(OUT, "matcaps.webp"); atlas.file_format = 'WEBP'
atlas.save(quality=90)             # the stored values as they are: no view transform on the way out
print("DONE")
