# Renders the two bigger specimen cases, the owner's Meshy models, into the sprites the game's case reveal uses:
#   toolbox  the Meshy "Futuristic Lab Kit" (the Large Specimen Case: white, a blue seam line)
#   crate    the Meshy "Neon Lab Crate"      (the Advanced Specimen Case: a white cube with dark corner bumpers, an orange seam)
# The small case is still the briefcase (tools/blender/lab_kit_case.py).
#
#   Blender -b --factory-startup --disable-autoexec <model.blend> --python tools/blender/lab_box.py -- <toolbox|crate> <out dir> [preview|still|model]
#
# Runs in the background (no window). Both models are one textured mesh each (Meshy's .blend export: Z up, the front toward -Y)
# whose latches sit on the top, above where the lid would open. The owner asked for them where the case opens, so first:
#   - the latches are cut off the mesh (everything standing off the roof inside each latch's box), and the bare roof they
#     leave is covered with a patch: the roof's own cross-section, measured beside the latch and run across, in the shell's white;
#   - each latch slides down the front along the case's outline (the cross-section, its front face carried on straight
#     down), hinge knuckle first, until the knuckle is just above the seam and the lever reaches down over it onto the body.
#     Each part follows the outline the way a strap would: the lever (below the knuckle) and the base (above it) keep
#     their own distance from the surface; the base is pressed shorter where the lid has no room for all of it.
# The flask Meshy painted on the front's hexagon becomes the game's own logo (tools/case_emblem.py's picture): the plate
# inside the hexagon is found by its teal paint, flattened (the flask stood a little off it) and given the picture.
# Then the case is cut in two along its seam line (stepped up in the middle of the front, and on the toolbox the back too):
# the lid is everything above it, hinged along the back of the seam so it swings up and over backwards. Both halves are
# given a wall thickness (the cut rim dark, the inside a warm cream) and the body a glowing floor, like the briefcase.
# It renders, for each opening step in ANGLES (degrees of the reveal's 0-90 scale; the lid really turns OPEN/90 times that):
#   case_<i>.webp  the lit case on a transparent background
#   glow_<i>.webp  only what glows (the painted seam and lines, the latch lights, the inside), on black
# and meta.json: frame size, where the case stands, its width, the top, the open mouth, the emblem (in frame pixels).
# "still" renders only the closed case, quickly, to check the latches.
import bpy, bmesh, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree

argv = sys.argv[sys.argv.index("--") + 1:]
KIND, OUT = argv[0], argv[1]
MODE = argv[2] if len(argv) > 2 else ""
PREVIEW = MODE in ("preview", "still")
os.makedirs(OUT, exist_ok=True)

# Per model, in the model's own units (it is about 1.9 wide):
#   seam: [lo, hi, a, b]: the seam's middle height at the sides (lo) and in the middle (hi, for |x| < a), sloping between a and b
#   step_back: the back steps up in the middle too
#   latch: |x| range holding a latch, and the points (y, z) on the outline where it starts (front) and ends (back);
#   probe: the x the outline is measured at, beside the latches
#   knuckle: where the knuckle is now (y, z), and the height (z) on the front to move it to
#   keep: drop what is past this point (y, z) (the toolbox's straps run over the top to a second lever at the back)
#   k_base, k_lever: how much the base and the lever are pressed shorter (1: as they are)
#   front_top: below this height the front is carried on straight (so a lever stays flat over the seam's groove)
#   wall: thickness given to the halves; core: how far below the seam the glowing floor is
#   liner: the height of the lid's lining (a flat cream panel across the inside of the lid, where its walls meet its roof)
#   emblem: about where the emblem's middle is (x, y, z): the plate is looked for round it
#   badge: about where the middle of a badge on the roof is (x, y, z), if there is one
CFG = {
    "toolbox": dict(seam=[0.071, 0.185, 0.25, 0.37], step_back=True, latch=[0.452, 0.668, (-0.39, 0.17), (0.39, 0.14)], probe=0.70, zc=0.0,
                    knuckle=[(-0.13, 0.34), 0.205], keep=(0.19, 0.33), k_base=0.8, k_lever=1.0, front_top=0.15, wall=0.032, core=0.10, liner=0.21,
                    width_m=0.62, emblem=(0.0, -0.40, -0.12)),
    "crate":   dict(seam=[0.365, 0.495, 0.25, 0.37], step_back=False, latch=[0.378, 0.631, (-0.81, 0.44), (-0.22, 0.82)], probe=0.35, zc=0.2,
                    knuckle=[(-0.70, 0.71), 0.445], keep=None, k_base=0.52, k_lever=1.0, front_top=0.52, wall=0.04, core=0.13, liner=0.62,
                    width_m=0.68, emblem=(0.0, -0.85, 0.1), badge=(0.0, 0.02, 0.82)),
}
C = CFG[KIND]
OPEN = 108                      # how far the lid really swings back at the reveal's "90"
ANGLES = [0, 10, 24, 40, 58, 76, 90] if MODE != "preview" else [0, 40, 90]
if MODE == "still": ANGLES = [0]
RES = (832, 832)

ob = [o for o in bpy.data.objects if o.type == 'MESH'][0]
for o in list(bpy.data.objects):
    if o is not ob: bpy.data.objects.remove(o)
me = ob.data
MAT = me.materials[0]
dg = bpy.context.evaluated_depsgraph_get()
bvh = BVHTree.FromObject(ob, dg)


# ---------- the outline: the case's cross-section at x = probe, from low on the front, up and over the top, to low on the back ----------
def outline(px, zc):
    pts = []
    for i in range(4000):
        th = math.radians(205 - i * 230 / 4000)
        d = Vector((0, math.cos(th), math.sin(th)))
        hit = bvh.ray_cast(Vector((px, 0, zc)) + d * 4, -d, 8)
        if hit[0] is not None: pts.append((hit[0].y, hit[0].z))
    P = np.array(pts)
    seg = np.linalg.norm(np.diff(P, axis=0), axis=1)
    P = P[np.concatenate([[True], seg > 1e-7])]
    s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(P, axis=0), axis=1))])
    ss = np.arange(0, s[-1], 0.001)
    Q = np.stack([np.interp(ss, s, P[:, 0]), np.interp(ss, s, P[:, 1])], 1)
    k = 9                                                    # smooth it a little (the rays hit the odd panel line)
    Qs = np.stack([np.convolve(np.pad(Q[:, j], k, mode='edge'), np.ones(2 * k + 1) / (2 * k + 1), 'valid') for j in (0, 1)], 1)
    return ss, Qs


SS, Q = outline(C["probe"], C["zc"])


def normals(Q):
    T = np.gradient(Q, axis=0)
    T /= np.linalg.norm(T, axis=1)[:, None] + 1e-12
    return np.stack([-T[:, 1], T[:, 0]], 1)            # outward: the outline runs front-bottom → top → back, so turn the tangent right


NQ = normals(Q)
# the straightened outline: the same above front_top on the front; below it the front carried on straight down
i_ft = int(np.argmax((Q[:, 1] > C["front_top"]) & (Q[:, 0] < 0)))
S_FT, Y_FACE = SS[i_ft], Q[i_ft, 0]


def straight(s):                 # points (y, z) and normals on the straightened outline at arc lengths s
    s = np.asarray(s, dtype=np.float64)
    y = np.interp(s, SS, Q[:, 0]); z = np.interp(s, SS, Q[:, 1])
    ny = np.interp(s, SS, NQ[:, 0]); nz = np.interp(s, SS, NQ[:, 1])
    lo = s < S_FT
    y[lo] = Y_FACE; z[lo] = C["front_top"] + (s[lo] - S_FT); ny[lo] = -1; nz[lo] = 0
    n = np.stack([ny, nz], 1); n /= np.linalg.norm(n, axis=1)[:, None]
    return np.stack([y, z], 1), n


def project(yz):                  # (y, z) points → arc length s along the outline and height h off it
    s_out = np.empty(len(yz)); h_out = np.empty(len(yz))
    for a in range(0, len(yz), 4000):
        p = yz[a:a + 4000]
        d = ((p[:, None, :] - Q[None, :, :]) ** 2).sum(2)
        i = d.argmin(1)
        s_out[a:a + 4000] = SS[i]
        h_out[a:a + 4000] = ((p - Q[i]) * NQ[i]).sum(1)
    return s_out, h_out


def s_at_z_front(z):             # where on the straightened front the height z is
    cand = np.arange(-1.0, SS[-1], 0.0005)
    P, _ = straight(cand)
    ok = P[:, 0] < 0
    return float(cand[ok][np.argmin(np.abs(P[ok, 1] - z))])


# ---------- the texture: base colour, and a mask of what glows (saturated and bright: the seam, the lines, the latch lights) ----------
def linked_image(socket_name):
    for n in MAT.node_tree.nodes:
        if n.type == 'TEX_IMAGE':
            for l in n.outputs[0].links:
                if l.to_socket.name == socket_name: return n
    return None


bc_node = linked_image("Base Color")
BASE = bc_node.image
W, H = BASE.size
px = np.empty(W * H * 4, np.float32)
BASE.pixels.foreach_get(px)
px = px.reshape(H, W, 4)[:, :, :3]
mx, mn = px.max(2), px.min(2)
sat = (mx - mn) / np.maximum(mx, 1e-6)
mask = np.clip((sat - 0.4) / 0.15, 0, 1) * np.clip((mx - 0.68) / 0.14, 0, 1)
m2 = mask.reshape(H // 2, 2, W // 2, 2).mean((1, 3))
GM = bpy.data.images.new("GlowMask", W // 2, H // 2, alpha=False)
GM.colorspace_settings.name = 'Non-Color'
GM.pixels.foreach_set(np.repeat(m2[:, :, None], 4, 2).astype(np.float32).ravel())
GM.pack()
print("GLOW texels", round(float(mask.mean()) * 100, 2), "%")

# roughness / metal at a texel (for the patch): find what feeds Roughness and Metallic
rm_node = sep_node = None
bsdf = MAT.node_tree.nodes["Principled BSDF"]
for name in ("Roughness", "Metallic"):
    for l in bsdf.inputs[name].links:
        sep_node = l.from_node
for l in sep_node.inputs[0].links: rm_node = l.from_node
RM = rm_node.image
rpx = np.empty(RM.size[0] * RM.size[1] * 4, np.float32)
RM.pixels.foreach_get(rpx)
rpx = rpx.reshape(RM.size[1], RM.size[0], 4)
CH = {}
for name in ("Roughness", "Metallic"):
    for l in bsdf.inputs[name].links: CH[name] = "RGB".index(l.from_socket.name[0]) if l.from_socket.name[0] in "RGB" else 1


# ---------- faces: where each is, along the outline, what colour ----------
me.calc_loop_triangles()
NP = len(me.polygons)
cen = np.empty(NP * 3, np.float32); me.polygons.foreach_get('center', cen); cen = cen.reshape(-1, 3)
x0, x1 = C["latch"][:2]
s0, s1 = (float(v) for v in project(np.array(C["latch"][2:], dtype=np.float64))[0])
print("LATCH along the outline", round(s0, 3), round(s1, 3))
near = (np.abs(cen[:, 0]) > x0 - 0.03) & (np.abs(cen[:, 0]) < x1 + 0.03) & (cen[:, 2] > C["seam"][0] - 0.05)
idx = np.where(near)[0]
fs, fh = project(cen[idx, 1:3].astype(np.float64))
inbox = (np.abs(cen[idx, 0]) > x0) & (np.abs(cen[idx, 0]) < x1) & (fs > s0) & (fs < s1)
cut = idx[inbox & (fh > -0.02)]                      # everything in the latch boxes goes...
uv = np.empty(len(me.loops) * 2, np.float32); me.uv_layers[0].data.foreach_get('uv', uv); uv = uv.reshape(-1, 2)
ls = np.empty(NP, np.int32); me.polygons.foreach_get('loop_start', ls)
fuv = uv[ls[idx]]
fcol = px[np.clip((fuv[:, 1] % 1) * H, 0, H - 1).astype(int), np.clip((fuv[:, 0] % 1) * W, 0, W - 1).astype(int)]
fmx = fcol.max(1)
shellish = ((fmx - fcol.min(1)) / np.maximum(fmx, 1e-6) < 0.15) & (fmx > 0.6) & (fh < 0.012)   # white, and low: the roof's fillet round the latch
latch = idx[inbox & (fh > 0.0025) & ~shellish]       # ...and what stands off the roof is the latch
print("LATCH faces", len(latch), "cut", len(cut))

beside = idx[(~inbox) & (np.abs(fh) < 0.003) & (fs > s0 + 0.15) & (fs < s1 - 0.1)]
buv = uv[ls[beside]]
bcol = px[np.clip((buv[:, 1] % 1) * H, 0, H - 1).astype(int), np.clip((buv[:, 0] % 1) * W, 0, W - 1).astype(int)]
lum = bcol.mean(1)
white = bcol[(lum > np.percentile(lum, 40)) & (lum < np.percentile(lum, 90))]
PATCH_COL = np.median(white, 0)
ruv = buv[(lum > np.percentile(lum, 40)) & (lum < np.percentile(lum, 90))]
rr = rpx[np.clip((ruv[:, 1] % 1) * RM.size[1], 0, RM.size[1] - 1).astype(int), np.clip((ruv[:, 0] % 1) * RM.size[0], 0, RM.size[0] - 1).astype(int)]
PATCH_R = float(np.median(rr[:, CH.get("Roughness", 1)])); PATCH_M = float(np.median(rr[:, CH.get("Metallic", 2)]))
print("PATCH colour", np.round(PATCH_COL, 3), "rough", round(PATCH_R, 3), "metal", round(PATCH_M, 3))

# ---------- the emblem: the game's logo on the hexagon's plate, in place of the flask ----------
EMB = os.environ.get("CASE_EMBLEM") or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "source_assets", "emblem")
LOGO = 3                          # its material slot on the body and lid (after the Meshy paint, the wall and the rim)
fn = np.empty(NP * 3, np.float32); me.polygons.foreach_get('normal', fn); fn = fn.reshape(-1, 3)
lt = np.empty(NP, np.int32); me.polygons.foreach_get('loop_total', lt)
ex, _, ez = C["emblem"]
auv = uv[ls]
acol = px[np.clip((auv[:, 1] % 1) * H, 0, H - 1).astype(int), np.clip((auv[:, 0] % 1) * W, 0, W - 1).astype(int)]
r_, g_, b_ = acol[:, 0], acol[:, 1], acol[:, 2]          # the plate's teal: green about as strong as blue (the light lines beside it are bluer)
around = (np.abs(cen[:, 0] - ex) < 0.5) & (np.abs(cen[:, 2] - ez) < 0.5) & (cen[:, 1] < 0)
teal = around & (fn[:, 1] < -0.5) & (g_ > 2.5 * r_) & (b_ > 2.5 * r_) & (g_ > 0.95 * b_) & (b_ > 0.75 * g_) & (np.maximum(g_, b_) > 0.12)
# only the plate itself: the biggest connected patch of teal seen from the front (1 cm cells), not stray teal elsewhere
T = cen[teal]
gi = np.floor((T[:, 0] - ex + 0.5) / 0.01).astype(int); gk = np.floor((T[:, 2] - ez + 0.5) / 0.01).astype(int)
occ = set(zip(gi.tolist(), gk.tolist()))
comps, done = [], set()
for c0 in occ:
    if c0 in done: continue
    comp, todo = [], [c0]; done.add(c0)
    while todo:
        c = todo.pop(); comp.append(c)
        for di in (-1, 0, 1):
            for dk in (-1, 0, 1):
                nb = (c[0] + di, c[1] + dk)
                if nb in occ and nb not in done: done.add(nb); todo.append(nb)
    comps.append(comp)
plate_cells = set(max(comps, key=len))
T = T[np.array([c in plate_cells for c in zip(gi.tolist(), gk.tolist())])]
xa, xb = np.percentile(T[:, 0], [0.1, 99.9]); za, zb = np.percentile(T[:, 2], [0.1, 99.9])
ECX, ECZ, ERX, ERZ = (xa + xb) / 2, (za + zb) / 2, (xb - xa) / 2, (zb - za) / 2   # its middle; to its side corners, to its flat top
PL = np.linalg.lstsq(np.c_[np.ones(len(T)), T[:, 0], T[:, 2]], T[:, 1], rcond=None)[0]   # the plate's plane: y = a + b x + c z
plane_y = lambda x, z: PL[0] + PL[1] * x + PL[2] * z


def hexd(x, z):                   # how far inside the plate's hexagon (pointed at the sides), in its corner radius: < 0 inside
    qx, qz = np.abs(x - ECX) / ERX, np.abs(z - ECZ) / ERX
    a = ERZ / ERX
    return np.maximum(qz - a, (a * (qx - 1) + 0.5 * qz) / math.hypot(a, 0.5))


# the plate is everything inside the hexagon near its plane: the teal, the flask and its sides (up to 2 cm in front),
# the scratches cut into it (up to 2 cm behind)
logo = np.where((np.abs(cen[:, 0] - ECX) < ERX) & (hexd(cen[:, 0], cen[:, 2]) < -0.012)
                & (cen[:, 1] < plane_y(cen[:, 0], cen[:, 2]) + 0.02) & (cen[:, 1] > plane_y(cen[:, 0], cen[:, 2]) - 0.03))[0]
print("EMBLEM middle", round(ECX, 3), round(ECZ, 3), "corner radius", round(ERX, 3), "to the top", round(ERZ, 3),
      "(regular: 0.866)", round(ERZ / ERX, 3), "plane", np.round(PL, 4), "teal faces", len(T), "of", int(teal.sum()), "patches", len(comps), "plate faces", len(logo))
lface = np.repeat(np.arange(NP), lt)
lvert = np.empty(len(me.loops), np.int32); me.loops.foreach_get('vertex_index', lvert)


def press(faces, axis, flat, to_uv, slot, out):
    """Flattens faces (their coordinate on axis set by flat(the vertices)), maps a picture on them (to_uv(vertices) → uv),
    gives them material slot slot, and turns any that ended up facing away from out (flattened, the sides of what stood
    on the plate, or of scratches cut into it, can face backwards, and the wall thickness would grow out through them)."""
    inl = np.isin(lface, faces)
    vco = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', vco); vco = vco.reshape(-1, 3)
    fv = np.unique(lvert[inl])
    vco[fv, axis] = flat(vco[fv])
    me.vertices.foreach_set('co', vco.ravel())
    uv[inl] = to_uv(vco[lvert[inl]])
    me.uv_layers[0].data.foreach_set('uv', uv.ravel())
    mi = np.empty(NP, np.int32); me.polygons.foreach_get('material_index', mi); mi[faces] = slot; me.polygons.foreach_set('material_index', mi)
    me.update()
    fb = bmesh.new(); fb.from_mesh(me); fb.faces.ensure_lookup_table()
    back = [fb.faces[int(i)] for i in faces if fb.faces[int(i)].normal.dot(out) < 0]
    bmesh.ops.reverse_faces(fb, faces=back)
    fb.to_mesh(me); fb.free(); me.update()
    return len(back)


n_ = press(logo, 1, lambda v: plane_y(v[:, 0], v[:, 2]),     # the picture's hexagon (corners at 0.96 of its half width) on the plate's
           lambda v: np.c_[0.5 + 0.48 * (v[:, 0] - ECX) / ERX, 0.5 + 0.48 * (math.sqrt(3) / 2) * (v[:, 2] - ECZ) / ERZ], LOGO, Vector((0, -1, 0)))
print("EMBLEM plate faces turned to the front", n_)
C["emblem"] = (float(ECX), float(plane_y(ECX, ECZ)), float(ECZ))

# the crate's roof has a badge too: an octagon with a glowing yellow ring and the same flask inside, raised a little.
# Inside the ring, the same: flattened, and the logo across it (badge.png: no rim, the ring is the badge's own)
BADGE = 6                         # its material slot (after the emblem's three)
if C.get("badge"):
    bx, by, bz = C["badge"]
    yel = ((fn[:, 2] > 0.5) & (np.abs(cen[:, 0] - bx) < 0.35) & (np.abs(cen[:, 1] - by) < 0.35) & (np.abs(cen[:, 2] - bz) < 0.1)
           & (r_ > 0.4) & (g_ > 0.25) & (b_ < 0.35 * r_))
    BCX, BCY = float(cen[yel, 0].mean()), float(cen[yel, 1].mean())
    d8 = lambda x, y: np.maximum(np.maximum(np.abs(x - BCX), np.abs(y - BCY)), (np.abs(x - BCX) + np.abs(y - BCY)) / math.sqrt(2))
    BIN = float(np.percentile(d8(cen[yel, 0], cen[yel, 1]), 2))   # the inside of the ring, as an octagon's half width
    inner = (d8(cen[:, 0], cen[:, 1]) < BIN - 0.006) & (np.abs(cen[:, 2] - bz) < 0.08)
    dark = inner & (fn[:, 2] > 0.9) & (acol.max(1) < 0.3)
    BPL = np.linalg.lstsq(np.c_[np.ones(int(dark.sum())), cen[dark, 0], cen[dark, 1]], cen[dark, 2], rcond=None)[0]
    plane_z = lambda x, y: BPL[0] + BPL[1] * x + BPL[2] * y
    badge = np.where(inner & (cen[:, 2] > plane_z(cen[:, 0], cen[:, 1]) - 0.02) & (cen[:, 2] < plane_z(cen[:, 0], cen[:, 1]) + 0.03))[0]
    BW = 2 * BIN * 0.81 / 0.84    # the picture's width on the roof: its logo (0.84 of it) across 0.81 of the octagon
    n_ = press(badge, 2, lambda v: plane_z(v[:, 0], v[:, 1]),
               lambda v: np.c_[0.5 + (v[:, 0] - BCX) / BW, 0.5 + (v[:, 1] - BCY) / BW], BADGE, Vector((0, 0, 1)))
    print("BADGE middle", round(BCX, 3), round(BCY, 3), "inside the ring", round(BIN, 3), "plane", np.round(BPL, 4),
          "faces", len(badge), "turned up", n_)

# ---------- the latches: copied off, slid down the front ----------
bm = bmesh.new()
bm.from_mesh(me)
bm.faces.ensure_lookup_table()
lb = bm.copy()
lb.faces.ensure_lookup_table()
keep = set(int(i) for i in latch)
bmesh.ops.delete(lb, geom=[f for f in lb.faces if f.index not in keep], context='FACES')
# only each latch itself: the biggest connected piece on each side (the box also catches bits of panel lines and bumpers)
lb.faces.ensure_lookup_table()
seen, best = set(), {}
for f0 in lb.faces:
    if f0.index in seen: continue
    comp, stack = [], [f0]
    seen.add(f0.index)
    while stack:
        f = stack.pop(); comp.append(f)
        for e in f.edges:
            for g in e.link_faces:
                if g.index not in seen: seen.add(g.index); stack.append(g)
    side = f0.calc_center_median().x > 0
    if len(comp) > len(best.get(side, [])): best[side] = comp
keepf = set(f for c in best.values() for f in c)
stray = [f for f in lb.faces if f not in keepf]
print("LATCH pieces kept", [len(c) for c in best.values()], "stray faces dropped", len(stray))
bmesh.ops.delete(lb, geom=stray, context='FACES')
lb.verts.ensure_lookup_table()
co = np.array([v.co[:] for v in lb.verts])
vs, vh = project(co[:, 1:3].astype(np.float64))
if C["keep"]:                                    # the toolbox: the base ends at its far knuckle; the back lever is dropped
    s_keep = float(project(np.array([C["keep"]], dtype=np.float64))[0][0])
    far = [f for f in lb.faces if np.mean([vs[v.index] for v in f.verts]) > s_keep]
    bmesh.ops.delete(lb, geom=far, context='FACES')
    lb.verts.ensure_lookup_table()
    co = np.array([v.co[:] for v in lb.verts])
    vs, vh = project(co[:, 1:3].astype(np.float64))
sk = float(project(np.array([C["knuckle"][0]], dtype=np.float64))[0][0])
sk2 = s_at_z_front(C["knuckle"][1])
s_new = sk2 + (vs - sk) * np.where(vs > sk, C["k_base"], C["k_lever"])
P, N = straight(s_new)
hh = vh - 0.0015                                     # seated a little into the surface
for v, (y, z), (ny, nz), h in zip(lb.verts, P, N, hh):
    v.co.y = y + ny * h
    v.co.z = z + nz * h
print("LATCH moved: knuckle s", round(sk, 3), "→", round(sk2, 3), "verts", len(lb.verts), "h range", np.round(np.percentile(vh, [0, 1, 50, 99, 100]), 3))
# a dark mounting plate under each latch, on the outline: the latch is open underneath (it was part of the shell), and
# where it stands off the case (the lever over the body's recess) this is what shows through
# (row by row as wide as the latch's foot there, a little inside it, so none of it shows round the latch)
mb = bmesh.new()
STEP = 0.004
ms = np.arange(float(s_new.min()), float(s_new.max()) + STEP, STEP)
Pm, Nm = straight(ms)
Pm = Pm + Nm * 0.0004
foot = vh < 0.02
for side in (-1, 1):
    on = foot & (np.sign(co[:, 0]) == side)
    ext_ = []
    for a in ms:
        r = on & (s_new >= a - STEP) & (s_new < a + STEP)
        ax = np.abs(co[r, 0])
        ext_.append((ax.min() + 0.004, ax.max() - 0.004) if len(ax) > 3 and ax.max() - ax.min() > 0.012 else None)
    for j in range(len(ms) - 1):
        e0, e1 = ext_[j], ext_[j + 1]
        if not e0 or not e1: continue
        (y0_, z0_), (y1_, z1_) = Pm[j], Pm[j + 1]
        q = [mb.verts.new((side * e0[0], y0_, z0_)), mb.verts.new((side * e1[0], y1_, z1_)), mb.verts.new((side * e1[1], y1_, z1_)), mb.verts.new((side * e0[1], y0_, z0_))]
        mb.faces.new(q if side < 0 else q[::-1])

# ---------- the shell without the latches, and the patch over the bare roof ----------
cutset = set(int(i) for i in cut)
bmesh.ops.delete(bm, geom=[f for f in bm.faces if f.index in cutset], context='FACES')
pb = bmesh.new()
m = 0.012
sv = np.arange(s0 - m, s1 + m, 0.003)
Pp = np.stack([np.interp(sv, SS, Q[:, 0]), np.interp(sv, SS, Q[:, 1])], 1)
Np = np.stack([np.interp(sv, SS, NQ[:, 0]), np.interp(sv, SS, NQ[:, 1])], 1)
Pp = Pp - Np * 0.0006                                 # just under the shell, so its edges tuck under the roof round it
for side in (-1, 1):
    xs = np.linspace(x0 - m, x1 + m, 24) * side
    rows = [[pb.verts.new((float(x), float(p[0]), float(p[1]))) for p in Pp] for x in xs]
    for a in range(len(xs) - 1):
        for b in range(len(sv) - 1):
            q = [rows[a][b], rows[a][b + 1], rows[a + 1][b + 1], rows[a + 1][b]]
            pb.faces.new(q if side > 0 else q[::-1])
bmesh.ops.recalc_face_normals(pb, faces=pb.faces[:])
for f in pb.faces:                                    # outward, like the roof
    c = f.calc_center_median()
    if f.normal.dot(Vector((0, c.y, c.z - C["zc"]))) < 0: f.normal_flip()
    f.smooth = True


# ---------- the cut: lid above the seam line, body below ----------
def seam_z(x, y, depth):
    lo, hi, a, b = C["seam"]
    w = np.clip((b - np.abs(x)) / (b - a), 0, 1)
    front = y < -depth * 0.5
    back = (y > depth * 0.5) & C["step_back"]
    return lo + (hi - lo) * w * (front | back)


DEPTH = float(np.abs(cen[:, 1]).max())
bm.faces.ensure_lookup_table()
fc = np.array([f.calc_center_median()[:] for f in bm.faces])
lidmask = fc[:, 2] > seam_z(fc[:, 0], fc[:, 1], DEPTH)


def part(is_lid, name):
    b = bm.copy()
    b.faces.ensure_lookup_table()
    bmesh.ops.delete(b, geom=[f for f, l in zip(b.faces, lidmask) if l != is_lid], context='FACES')
    m_ = bpy.data.meshes.new(name)
    b.to_mesh(m_)
    b.free()
    o = bpy.data.objects.new(name, m_)
    bpy.context.scene.collection.objects.link(o)
    return o


def make_mat(name, base, rough, metal=0.0, coat=0.0, ecol=None, estr=0.0):
    m_ = bpy.data.materials.new(name)
    m_.use_nodes = True
    b = m_.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*base, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    if ecol:
        b.inputs["Emission Color"].default_value = (*ecol, 1)
        b.inputs["Emission Strength"].default_value = estr
    return m_


def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c]


lin = [float(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4) for v in PATCH_COL]
GLOW = srgb('#ffd88a')
MATS = {
    "Wall":   make_mat("Wall", srgb('#f3e7cf'), 0.5),
    "Gasket": make_mat("Gasket", srgb('#26313b'), 0.6),
    "Core":   make_mat("Core", srgb('#fff3d6'), 0.5, ecol=srgb('#fff3d6'), estr=6.0),
    "Patch":  make_mat("Patch", lin, PATCH_R, PATCH_M),
}
GLOWS = {"Wall": 0.35, "Core": 3.0}


def emblem_img(name):
    return bpy.data.images.load(os.path.join(EMB, name), check_existing=True)


def logo_mat(name="Logo", pic="emblem"):   # the emblem: dark glass with the logo on it; its lime and purple lit a little
    m_ = bpy.data.materials.new(name)
    m_.use_nodes = True
    t_ = m_.node_tree
    b = t_.nodes["Principled BSDF"]
    im = t_.nodes.new("ShaderNodeTexImage"); im.image = emblem_img(pic + ".png")
    gl = t_.nodes.new("ShaderNodeTexImage"); gl.image = emblem_img(pic + "_glow.png")
    t_.links.new(im.outputs[0], b.inputs["Base Color"]); t_.links.new(gl.outputs[0], b.inputs["Emission Color"])
    b.inputs["Emission Strength"].default_value = 0.25
    b.inputs["Roughness"].default_value = 0.2
    b.inputs["Coat Weight"].default_value = 0.6
    b.inputs["Coat Roughness"].default_value = 0.06
    return m_


MATS["Logo"] = logo_mat()
MATS["Badge"] = logo_mat("Badge", "badge")

# the painted glow lights the case pass a little too (the seam and lines are lit tubes)
nt = MAT.node_tree
gm_node = nt.nodes.new("ShaderNodeTexImage"); gm_node.image = GM
gm_node.location = (-900, -600)
uvn = None
for l in bc_node.inputs[0].links: uvn = l.from_socket
if uvn: nt.links.new(uvn, gm_node.inputs[0])
mul = nt.nodes.new("ShaderNodeMix"); mul.data_type = 'RGBA'; mul.blend_type = 'MULTIPLY'; mul.inputs[0].default_value = 1.0
nt.links.new(bc_node.outputs[0], mul.inputs[6]); nt.links.new(gm_node.outputs[0], mul.inputs[7])
nt.links.new(mul.outputs[2], bsdf.inputs["Emission Color"])
bsdf.inputs["Emission Strength"].default_value = 1.1

body = part(False, "CaseBody")
lid = part(True, "CaseLid")
bm.free()
latch_me = bpy.data.meshes.new("Latches"); lb.to_mesh(latch_me); lb.free()
latch_ob = bpy.data.objects.new("Latches", latch_me); bpy.context.scene.collection.objects.link(latch_ob)
latch_me.materials.append(MAT)
mount_me = bpy.data.meshes.new("Mounts"); mb.to_mesh(mount_me); mb.free()
mount_ob = bpy.data.objects.new("Mounts", mount_me); bpy.context.scene.collection.objects.link(mount_ob)
patch_me = bpy.data.meshes.new("Patch"); pb.to_mesh(patch_me); pb.free()
patch_ob = bpy.data.objects.new("Patch", patch_me); bpy.context.scene.collection.objects.link(patch_ob)
patch_me.materials.append(MATS["Patch"])
bpy.data.objects.remove(ob)
for o in (body, lid):
    o.data.materials.append(MAT); o.data.materials.append(MATS["Wall"]); o.data.materials.append(MATS["Gasket"])
    o.data.materials.append(MATS["Logo"]); o.data.materials.append(MATS["Wall"]); o.data.materials.append(MATS["Gasket"])   # its inside and rim too
    o.data.materials.append(MATS["Badge"]); o.data.materials.append(MATS["Wall"]); o.data.materials.append(MATS["Gasket"])
    sm = o.modifiers.new("wall", 'SOLIDIFY')
    sm.thickness = C["wall"]; sm.offset = -1; sm.use_rim = True; sm.use_even_offset = False; sm.thickness_clamp = 1.0
    sm.material_offset = 1; sm.material_offset_rim = 2
for o in (body, lid, latch_ob):
    for p in o.data.polygons: p.use_smooth = p.material_index not in (LOGO, BADGE)   # the flattened plates are flat

# the glowing floor inside the body, and a lining across the inside of the lid: rounded panels clear of the walls,
# their size found by looking out from the middle
def slab(o, z, name, mat, flip=False):
    t = BVHTree.FromObject(o, bpy.context.evaluated_depsgraph_get())
    ext = []
    for d in (Vector((1, 0, 0)), Vector((-1, 0, 0)), Vector((0, 1, 0)), Vector((0, -1, 0))):
        ray = t.ray_cast(Vector((0, 0, z)), d, 5)
        ext.append(ray[3] if ray[0] is not None else 0.5)
    hx, hy = min(ext[0], ext[1]) - 0.025, min(ext[2], ext[3]) - 0.025
    b_ = bmesh.new()
    bmesh.ops.create_grid(b_, x_segments=1, y_segments=1, size=1.0)
    for v in b_.verts: v.co = Vector((v.co.x * hx, v.co.y * hy, z))
    bmesh.ops.bevel(b_, geom=b_.verts[:], offset=min(hx, hy) * 0.35, segments=6, affect='VERTICES')
    if flip:
        for f in b_.faces: f.normal_flip()
    m_ = bpy.data.meshes.new(name); b_.to_mesh(m_); b_.free()
    ob_ = bpy.data.objects.new(name, m_); bpy.context.scene.collection.objects.link(ob_)
    m_.materials.append(mat)
    print(name.upper(), "at z", round(z, 3), "half", round(hx, 3), round(hy, 3))
    return ob_


core = slab(body, C["seam"][0] - C["core"], "Core", MATS["Core"])
liner = slab(lid, C["liner"], "Liner", MATS["Wall"], flip=True)
mount_me.materials.append(MATS["Gasket"])

# ---------- the hinge, along the back of the seam; everything scaled to metres and stood on the floor ----------
bco = np.array([v.co[:] for v in body.data.vertices])
zmin = float(bco[:, 2].min())
yb = float(bco[np.abs(bco[:, 2] - C["seam"][0]) < 0.02, 1].max())
hinge = Vector((0, yb, C["seam"][0]))
S = C["width_m"] / float(np.ptp(bco[:, 0]))
root = bpy.data.objects.new("CaseRoot", None); bpy.context.scene.collection.objects.link(root)
root.scale = (S, S, S)
root.location = (0, 0, -zmin * S)
pivot = bpy.data.objects.new("LidHinge", None); bpy.context.scene.collection.objects.link(pivot)
pivot.parent = root; pivot.location = hinge
for o in (body, core): o.parent = root
for o in (lid, latch_ob, patch_ob, mount_ob, liner):
    o.parent = pivot
    o.matrix_parent_inverse = Matrix.Translation(-hinge)
print("HINGE", tuple(round(v, 4) for v in hinge), "scale", round(S, 4))


def pose(ang):                    # the lid open by ang on the reveal's 0-90 scale
    pivot.rotation_euler = (-math.radians(ang * OPEN / 90), 0, 0)
    bpy.context.view_layer.update()


if MODE == "model":              # the case itself, closed, for tools/blender/case_glb.py (the 3D case that opens) and tools/shop/art.py
    pose(0)
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.path.join(OUT, KIND + ".blend")), compress=True)
    print("SAVED", OUT); sys.exit(0)


# ---------- camera, lights, render (as the briefcase) ----------
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.device = 'GPU'
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_x, sc.render.resolution_y = RES
sc.render.resolution_percentage = 100
world = bpy.data.worlds.new("W"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.62, 0.68, 0.72, 1)

HT = float(np.ptp(bco[:, 2])) * S                         # the body's height: the lid's top is a little above
target = Vector((0, 0, 0.42 * HT * 1.4))
cam_d = bpy.data.cameras.new("cam"); cam_d.lens = 62
cam = bpy.data.objects.new("cam", cam_d); sc.collection.objects.link(cam); sc.camera = cam
yaw, pitch, dist = math.radians(18), math.radians(21), 2.6
cam.location = target + Vector((math.sin(yaw) * math.cos(pitch), -math.cos(yaw) * math.cos(pitch), math.sin(pitch))) * dist
cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
bpy.context.view_layer.update()


def project_px(pts):
    M = np.array(cam.matrix_world.inverted())
    c = pts @ M[:3, :3].T + M[:3, 3]
    f = cam_d.lens / cam_d.sensor_width
    return np.stack([0.5 + f * c[:, 0] / -c[:, 2] - cam_d.shift_x, 0.5 + f * c[:, 1] / -c[:, 2] - cam_d.shift_y], 1)


def world_verts(o, step=11):
    a = np.empty(len(o.data.vertices) * 3, dtype=np.float64)
    o.data.vertices.foreach_get('co', a)
    a = a.reshape(-1, 3)[::step]
    M = np.array(o.matrix_world)
    return a @ M[:3, :3].T + M[:3, 3]


pts = []
for ang in (0, 90, 60):
    pose(ang)
    pts += [world_verts(o) for o in (body, lid, latch_ob)]
pose(0)
uvp = project_px(np.concatenate(pts))
lo_, hi_ = uvp.min(0), uvp.max(0)
k = 0.92 / max(hi_ - lo_)
cam_d.lens *= k
cam_d.shift_x = ((lo_[0] + hi_[0]) / 2 - 0.5) * k
cam_d.shift_y = ((lo_[1] + hi_[1]) / 2 - 0.5) * k
print("FRAMING lens", round(cam_d.lens, 2), "shift", round(cam_d.shift_x, 4), round(cam_d.shift_y, 4))


def area(name, loc, energy, size, color=(1, 1, 1)):
    l = bpy.data.lights.new(name, 'AREA')
    l.energy, l.size, l.color = energy, size, color
    o = bpy.data.objects.new(name, l)
    sc.collection.objects.link(o)
    o.location = loc
    o.rotation_euler = (Vector((0, 0, 0.22)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o


area("Key", (-1.0, -1.3, 1.5), 260, 1.4)
area("Fill", (1.5, -0.9, 0.55), 70, 1.6, (0.85, 0.93, 1.0))
area("RimL", (-0.9, 1.1, 0.9), 160, 0.8, (1.0, 0.86, 0.66))
area("RimR", (1.0, 1.0, 1.1), 140, 0.8, (1.0, 0.86, 0.66))
area("Top", (0.0, -0.2, 1.8), 90, 1.0)


def W2(p):                        # a point in the model's own units → world
    return root.matrix_world @ Vector(p)


def px_of(p):
    u, v = project_px(np.array([W2(p)[:]], dtype=np.float64))[0]
    return [round(float(u) * RES[0], 1), round((1 - float(v)) * RES[1], 1)]


xl, xr = float(bco[:, 0].min()), float(bco[:, 0].max())
yf, ybk = float(bco[:, 1].min()), float(bco[:, 1].max())
pose(0)
top_z = max(float(world_verts(o, 3)[:, 2].max()) for o in (lid, latch_ob))
meta = {
    "w": RES[0], "h": RES[1], "angles": ANGLES, "kind": KIND,
    "floor": px_of((0, (yf + ybk) / 2, zmin)),
    "left": px_of((xl, yf, zmin)), "right": px_of((xr, ybk, zmin)),
    "top": [round(float(v), 1) for v in (lambda q: [q[0] * RES[0], (1 - q[1]) * RES[1]])(project_px(np.array([[0, 0, top_z]]))[0])],
    "mouth": px_of((0, 0, C["seam"][0] + 0.05)),
    "emblem": px_of(C["emblem"]),
}

# the glow pass: black unless it glows. The model's own paint glows where the mask says, in its own colour.
gnt_cache = {}


def glow_mat(name):
    m_ = bpy.data.materials.new(name + "_glow")
    m_.use_nodes = True
    t = m_.node_tree
    for nd in list(t.nodes): t.nodes.remove(nd)
    out = t.nodes.new("ShaderNodeOutputMaterial")
    em = t.nodes.new("ShaderNodeEmission")
    t.links.new(em.outputs[0], out.inputs[0])
    if name == "Meshy":
        tc = t.nodes.new("ShaderNodeTexCoord")
        im = t.nodes.new("ShaderNodeTexImage"); im.image = BASE
        mk = t.nodes.new("ShaderNodeTexImage"); mk.image = GM
        t.links.new(tc.outputs["UV"], im.inputs[0]); t.links.new(tc.outputs["UV"], mk.inputs[0])
        mm = t.nodes.new("ShaderNodeMix"); mm.data_type = 'RGBA'; mm.blend_type = 'MULTIPLY'; mm.inputs[0].default_value = 1.0
        t.links.new(im.outputs[0], mm.inputs[6]); t.links.new(mk.outputs[0], mm.inputs[7])
        t.links.new(mm.outputs[2], em.inputs["Color"])
        em.inputs["Strength"].default_value = 2.6
    elif name in ("Logo", "Badge"):
        tc = t.nodes.new("ShaderNodeTexCoord")
        im = t.nodes.new("ShaderNodeTexImage"); im.image = emblem_img(("emblem" if name == "Logo" else "badge") + "_glow.png")
        t.links.new(tc.outputs["UV"], im.inputs[0]); t.links.new(im.outputs[0], em.inputs["Color"])
        em.inputs["Strength"].default_value = 2.2
    else:
        em.inputs["Color"].default_value = (*GLOW, 1) if name in GLOWS else (0, 0, 0, 1)
        em.inputs["Strength"].default_value = GLOWS.get(name, 0.0)
    return m_


SLOTS = {}                        # every object's material slots, as (case material, glow material)
for o in (body, lid, latch_ob, patch_ob, core, mount_ob, liner):
    SLOTS[o.name] = []
    for mt in o.data.materials:
        nm = "Meshy" if mt == MAT else mt.name
        SLOTS[o.name].append((mt, glow_mat(nm)))

for nm in filter(None, os.environ.get("LB_HIDE", "").split(",")):   # debugging: LB_HIDE=Latches,Mounts hides those
    bpy.data.objects[nm].hide_render = True
if os.environ.get("LB_CROP"):     # debugging: LB_CROP=x0,y0,x1,y1 (0-1, y up) renders only that part of the frame
    b = [float(v) for v in os.environ["LB_CROP"].split(",")]
    sc.render.use_border = True; sc.render.use_crop_to_border = True
    sc.render.border_min_x, sc.render.border_min_y, sc.render.border_max_x, sc.render.border_max_y = b
    sc.render.resolution_percentage = 300
for i, ang in enumerate(ANGLES):
    pose(ang)
    for pas in (("case",) if MODE == "still" else ("case", "glow")):
        for o in (body, lid, latch_ob, patch_ob, core, mount_ob, liner):
            for k_, (cm, gm) in enumerate(SLOTS[o.name]):
                o.data.materials[k_] = gm if pas == "glow" else cm
        sc.render.film_transparent = pas == "case"
        sc.view_settings.view_transform = 'AgX' if pas == "case" else 'Standard'
        sc.view_settings.look = 'AgX - Punchy' if pas == "case" else 'None'
        sc.view_settings.exposure = -0.15 if pas == "case" else 0.0
        sc.cycles.samples = (48 if PREVIEW else 160) if pas == "case" else 32
        world.node_tree.nodes["Background"].inputs[1].default_value = 0.35 if pas == "case" else 0.0
        s_ = sc.render.image_settings
        s_.file_format = 'WEBP'
        s_.color_mode = 'RGBA' if pas == "case" else 'RGB'
        s_.quality = 86 if pas == "case" else 80
        sc.render.filepath = os.path.join(OUT, f"{pas}_{i}.webp")
        bpy.ops.render.render(write_still=True)
        print("RENDERED", sc.render.filepath)

json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
