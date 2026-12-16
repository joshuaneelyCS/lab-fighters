# Renders the Lab Kit loot case (the Meshy "Lab Kit" briefcase) into the sprites the game's crate reveal uses.
#
#   Blender -b --factory-startup --python tools/blender/lab_kit_case.py -- <lab_kit.stl> <out dir> [preview|model]
#
# Runs in the background (no window). It cuts the case in two along the seam groove (the front shell becomes the lid,
# hinged where the two halves meet at the bottom of the seam, so it falls open toward you and the halves stay joined
# there: open, the lid lies on its back on the floor and the body stands on the hinge at its back rim), gives the cut faces a glowing recessed interior, paints
# the parts by where they are (white shell, slate bumpers/latches/handle, an orange hexagon with the game's logo in it
# (tools/case_emblem.py's picture, on the hexagon's plate flattened: the flask the model came with is gone), a seam
# groove), then renders, for each lid angle in ANGLES:
#   case_<i>.webp  the lit case on a transparent background
#   glow_<i>.webp  only what glows (emblem, seam, interior), on black: the game adds it on top, as bright as the moment needs
# and meta.json: frame size, where the case stands, its width, and the mouth the loot flies out of (in frame pixels).
import bpy, bmesh, sys, math, json, os
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
STL, OUT = argv[0], argv[1]
MODE = argv[2] if len(argv) > 2 else ""
PREVIEW = MODE == "preview"
os.makedirs(OUT, exist_ok=True)

SEAM_Y = 0.0          # the groove between the halves (source units: the case is 55.5 wide, 50 tall with its handle)
Z_TOP = 39.6          # just above the body's top: the handle and the latch tops stay on the body
ANGLES = [0, 10, 24, 40, 58, 76, 90] if not PREVIEW else [0, 40, 90]
RES = (832, 832)
SCALE = 0.01          # to metres, so the lights behave

# ---------- zones: where each part of the case is (source units, Z up, the emblem faces -Y) ----------
HEX_C, HEX_R = (-0.25, 21.0), 11.2


def hex_sdf(px, py, r):            # iq's hexagon, flat top and bottom (pointed at the sides), like the emblem
    kx, ky, kz = -0.866025404, 0.5, 0.577350269
    px, py = abs(px), abs(py)
    d = min(kx * px + ky * py, 0.0)
    px -= 2 * d * kx
    py -= 2 * d * ky
    px -= max(-kz * r, min(px, kz * r))
    py -= r
    l = math.hypot(px, py)
    return l if py > 0 else -l


def zone(c, n):
    x, y, z = c
    ax = abs(x)
    a = 27.8 - ax
    if z > 39.5 and ax < 12.6: return "Trim"                       # handle
    if z > 34.0 and 12.6 < ax < 20.9: return "Trim"                 # latches
    if a < 5.3 and a + (39.3 - z) < 9.6: return "Trim"              # top corner bumpers
    if a < 5.3 and a + z < 12.0: return "Trim"                      # bottom corner bumpers
    if z < 1.0: return "Trim"                                       # feet
    if y < -9.6:
        hd = hex_sdf(x - HEX_C[0], z - HEX_C[1], HEX_R)
        if hd < -1.9: return "Logo"                                 # the emblem: the game's logo on the flattened plate
        if n.y < -0.25 and hd < 0.35: return "Accent"               # the raised hexagon border
    if abs(y - SEAM_Y) < 0.45 and z < 39.3: return "Seam"
    if abs(y - SEAM_Y) < 1.5 and z < 39.3: return "SeamRib"                 # the ribs beside it: light leaks there too
    return "Shell"


# ---------- materials: (base colour, roughness, metallic, coat, emission colour, emission strength in the case pass) ----------
def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c]


GLOW = srgb('#ffd88a')
MATS = {
    "Shell":  (srgb('#eef1f3'), 0.30, 0.0, 0.55, None, 0),
    "SeamRib": (srgb('#e6eaed'), 0.30, 0.0, 0.55, None, 0),
    "Trim":   (srgb('#27323d'), 0.42, 0.25, 0.25, None, 0),
    "Accent": (srgb('#f2640f'), 0.32, 0.0, 0.6, None, 0),
    "Logo":   None,               # an image: the emblem picture (logo_mat)
    "Seam":   (srgb('#3a2c18'), 0.5, 0.0, 0.0, GLOW, 0.8),
    "Gasket": (srgb('#26313b'), 0.6, 0.0, 0.0, None, 0),
    "Wall":   (srgb('#f3e7cf'), 0.5, 0.0, 0.0, None, 0),
    "Core":   (srgb('#fff3d6'), 0.5, 0.0, 0.0, GLOW, 6.0),
}
ORDER = list(MATS)
GLOWS = {"Seam": 2.4, "SeamRib": 0.7, "Wall": 0.35, "Core": 3.0}   # emission strength in the glow pass


EMB = os.environ.get("CASE_EMBLEM") or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "source_assets", "emblem")
emblem_img = lambda name: bpy.data.images.load(os.path.join(EMB, name), check_existing=True)


def logo_mat():                   # the emblem: dark glass with the logo on it; its lime and purple lit a little
    m = bpy.data.materials.new("Logo")
    m.use_nodes = True
    t = m.node_tree
    b = t.nodes["Principled BSDF"]
    im = t.nodes.new("ShaderNodeTexImage"); im.image = emblem_img("emblem.png")
    gl = t.nodes.new("ShaderNodeTexImage"); gl.image = emblem_img("emblem_glow.png")
    t.links.new(im.outputs[0], b.inputs["Base Color"]); t.links.new(gl.outputs[0], b.inputs["Emission Color"])
    b.inputs["Emission Strength"].default_value = 0.25
    b.inputs["Roughness"].default_value = 0.2
    b.inputs["Coat Weight"].default_value = 0.6
    b.inputs["Coat Roughness"].default_value = 0.06
    return m


def make_mat(name, spec):
    if name == "Logo": return logo_mat()
    base, rough, metal, coat, ecol, estr = spec
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*base, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.08
    if ecol:
        b.inputs["Emission Color"].default_value = (*ecol, 1)
        b.inputs["Emission Strength"].default_value = estr
    return m


def glow_mat(name):              # the glow pass: black unless it glows; black still hides what is behind it
    m = bpy.data.materials.new(name + "_glow")
    m.use_nodes = True
    nt = m.node_tree
    for nd in list(nt.nodes): nt.nodes.remove(nd)
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    em = nt.nodes.new("ShaderNodeEmission")
    if name == "Logo":
        im = nt.nodes.new("ShaderNodeTexImage"); im.image = emblem_img("emblem_glow.png")
        nt.links.new(im.outputs[0], em.inputs["Color"])
        em.inputs["Strength"].default_value = 2.2
    else:
        em.inputs["Color"].default_value = (*GLOW, 1) if name in GLOWS else (0, 0, 0, 1)
        em.inputs["Strength"].default_value = GLOWS.get(name, 0.0)
    nt.links.new(em.outputs[0], out.inputs[0])
    return m


# ---------- the mesh: cut, cap, hollow ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.stl_import(filepath=STL)
src = bpy.context.selected_objects[0]
bm = bmesh.new()
bm.from_mesh(src.data)
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4)
print("SOURCE", len(bm.verts), "verts", len(bm.faces), "faces")

# the emblem: everything inside the orange border (the glass, and the flask standing on it) is pressed flat onto the glass
# and mapped with the emblem picture, its hexagon (corners at 0.96 of its half width) on the plate's
plate = [f for f in bm.faces if zone(f.calc_center_median(), f.normal) == "Logo"]
glass = sorted(f.calc_center_median().y for f in plate if f.normal.y < -0.95 and f.calc_center_median().y > -10.6)
GLASS_Y = glass[len(glass) // 2]
for v in {v for f in plate for v in f.verts}: v.co.y = GLASS_Y
bm.normal_update()
back = [f for f in plate if f.normal.y > 0]          # flattened, a side of the flask can face backwards: turn it round
bmesh.ops.reverse_faces(bm, faces=back)
uvl = bm.loops.layers.uv.new("UVMap")
RC = (HEX_R - 1.9) / (math.sqrt(3) / 2)              # the plate's corner radius
for f in plate:
    for l in f.loops:
        l[uvl].uv = (0.5 + 0.48 * (l.vert.co.x - HEX_C[0]) / RC, 0.5 + 0.48 * (l.vert.co.z - HEX_C[1]) / RC)
print("EMBLEM plate faces", len(plate), "flat at y", round(GLASS_Y, 3), "turned to the front", len(back))

bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, Z_TOP), plane_no=(0, 0, 1))
low = [f for f in bm.faces if f.calc_center_median().z < Z_TOP]
lv = {v for f in low for v in f.verts}
le = {e for f in low for e in f.edges}
bmesh.ops.bisect_plane(bm, geom=list(lv) + list(le) + low, plane_co=(0, SEAM_Y, 0), plane_no=(0, 1, 0))


def is_lid(f):
    c = f.calc_center_median()
    return c.z < Z_TOP and c.y < SEAM_Y


def part(keep_lid, name, inward):
    b = bm.copy()
    bmesh.ops.delete(b, geom=[f for f in b.faces if is_lid(f) != keep_lid], context='FACES')
    old = set(b.faces)
    for f in old:
        f.material_index = ORDER.index(zone(f.calc_center_median(), f.normal))
    # The two cuts meet where the seam plane crosses the handle legs and latches at Z_TOP. Close each cut on its own
    # plane: join the points where both planes meet (in pairs along the line they share), then fill each plane's loops.
    eps = 1e-3
    bnd = [e for e in b.edges if e.is_boundary]
    on_y = lambda v: abs(v.co.y - SEAM_Y) < eps
    on_z = lambda v: abs(v.co.z - Z_TOP) < eps
    corners = sorted({v for e in bnd for v in e.verts if on_y(v) and on_z(v)}, key=lambda v: v.co.x)
    joins = []
    for i in range(0, len(corners) - 1, 2):
        a, c = corners[i], corners[i + 1]
        joins.append(b.edges.get((a, c)) or b.edges.new((a, c)))
    y_edges = list({e for e in bnd if on_y(e.verts[0]) and on_y(e.verts[1])} | set(joins))
    z_edges = list({e for e in bnd if on_z(e.verts[0]) and on_z(e.verts[1])} | set(joins))
    rest = [e for e in bnd if e not in set(y_edges) | set(z_edges)]
    seam_caps = bmesh.ops.edgeloop_fill(b, edges=y_edges)["faces"] if y_edges else []
    if z_edges: bmesh.ops.edgeloop_fill(b, edges=[e for e in z_edges if e.is_valid])
    if rest: bmesh.ops.holes_fill(b, edges=[e for e in rest if e.is_valid], sides=0)
    caps = [f for f in b.faces if f not in old]
    for f in caps: f.material_index = ORDER.index("Gasket")
    print(name, "faces", len(b.faces), "caps", len(caps), "seam caps", len(seam_caps), "corners", len(corners), "edges y/z/rest", len(y_edges), len(z_edges), len(rest))
    if seam_caps:
        cap = max(seam_caps, key=lambda f: f.calc_area())
        if (cap.normal.y > 0) != (inward < 0):
            cap.normal_flip()
        r = bmesh.ops.inset_region(b, faces=[cap], thickness=1.6, depth=0.0, use_even_offset=True)
        for f in r["faces"]: f.material_index = ORDER.index("Gasket")
        ext = bmesh.ops.extrude_face_region(b, geom=[cap])
        verts = [g for g in ext["geom"] if isinstance(g, bmesh.types.BMVert)]
        bmesh.ops.translate(b, verts=verts, vec=(0, inward, 0))
        if cap.is_valid:                       # the original cap would close the hollow again
            bmesh.ops.delete(b, geom=[cap], context='FACES')
        for g in ext["geom"]:
            if isinstance(g, bmesh.types.BMFace) and g.is_valid:
                deep = abs(g.calc_center_median().y - (SEAM_Y + inward)) < 0.05 and len(g.verts) > 4
                g.material_index = ORDER.index("Core" if deep else "Wall")
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])
    bmesh.ops.scale(b, vec=(SCALE, SCALE, SCALE), verts=b.verts[:])
    me = bpy.data.meshes.new(name)
    b.to_mesh(me)
    b.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    for n in ORDER: me.materials.append(bpy.data.materials.get(n) or make_mat(n, MATS[n]))
    return ob


body = part(False, "CaseBody", 5.5)
lid = part(True, "CaseLid", -5.0)
bpy.data.objects.remove(src)
bm.free()
for ob in (body, lid):
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(34))
    ob.select_set(False)

# the hinge: the bottom edge of the cut rims, where the halves meet at the bottom of the seam, so they fold together there
# flush however far it opens (the seam groove notches the bottom: the case's lowest point there is below the rims, and a
# hinge that low would open a wedge between them). The whole case (root) is lifted by however far the opening lid would
# dip below the floor: it always rests on its lowest point, and open, the lid lies on its back with the body standing
# on the hinge at its back rim, as a real case does.
lv_ = [lid.matrix_world @ v.co for v in lid.data.vertices]
hinge = Vector((0, SEAM_Y * SCALE, min(v.z for v in lv_ if abs(v.y - SEAM_Y * SCALE) < 1e-5 and abs(v.x) < 0.12)))
# two hinges on that line, a little in from each end: three slate knuckles on a pin, round about the line the lid turns on,
# so they look right at every angle. They are part of the body (they don't turn), tucked under the seam while it's closed.
KNUCKLE_R, KNUCKLE_L, KNUCKLE_GAP, PIN_R, HINGE_X = 1.75, 3.0, 0.45, 0.8, 15.0
hb = bmesh.new()
hb.from_mesh(body.data)
trim = ORDER.index("Trim")
for side in (-1, 1):
    for k in (-1, 0, 1):
        for r, ln in ((KNUCKLE_R, KNUCKLE_L),) + (((PIN_R, KNUCKLE_L + 2 * KNUCKLE_GAP),) if k else ()):
            m = Matrix.Translation((side * HINGE_X * SCALE + k * (KNUCKLE_L + KNUCKLE_GAP) * SCALE, hinge.y, hinge.z)) @ Matrix.Rotation(math.pi / 2, 4, 'Y')
            g = bmesh.ops.create_cone(hb, cap_ends=True, segments=32, radius1=r * SCALE, radius2=r * SCALE, depth=ln * SCALE, matrix=m)
            for f in {f for v in g["verts"] for f in v.link_faces}:
                f.material_index = trim
                f.smooth = len(f.verts) == 4      # round sides, flat ends
hb.to_mesh(body.data)
hb.free()

root = bpy.data.objects.new("CaseRoot", None)
bpy.context.scene.collection.objects.link(root)
pivot = bpy.data.objects.new("LidHinge", None)
bpy.context.scene.collection.objects.link(pivot)
pivot.parent = root
pivot.location = hinge
body.parent = root
lid.parent = pivot
lid.matrix_parent_inverse = Matrix.Translation(-hinge)
print("HINGE", tuple(round(v, 4) for v in hinge))
if MODE == "model":              # the case itself, closed, for tools/blender/case_glb.py (the 3D case that opens) and tools/shop/art.py
    bpy.ops.file.pack_all()
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.path.join(OUT, "briefcase" + ".blend")), compress=True)
    print("SAVED", OUT); sys.exit(0)



# ---------- camera, lights, render ----------
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'
prefs.get_devices()
for d in prefs.devices: d.use = True
sc.cycles.device = 'GPU'
sc.cycles.samples = 48 if PREVIEW else 160
sc.cycles.use_denoising = True
sc.render.film_transparent = True
sc.render.resolution_x, sc.render.resolution_y = RES
sc.render.resolution_percentage = 100
sc.view_settings.view_transform = 'AgX'
try: sc.view_settings.look = 'AgX - Medium High Contrast'
except Exception: pass

world = bpy.data.worlds.new("W")
sc.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.62, 0.68, 0.72, 1)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.35
sc.view_settings.exposure = -0.15

target = Vector((0, -0.02, 0.21))
cam_d = bpy.data.cameras.new("cam")
cam_d.lens = 62
cam = bpy.data.objects.new("cam", cam_d)
sc.collection.objects.link(cam)
sc.camera = cam
yaw, pitch, dist = math.radians(18), math.radians(21), 2.45
cam.location = target + Vector((math.sin(yaw) * math.cos(pitch), -math.cos(yaw) * math.cos(pitch), math.sin(pitch))) * dist
cam.rotation_euler = (target - cam.location).to_track_quat('-Z', 'Y').to_euler()
bpy.context.view_layer.update()


def project(pts):                 # world points -> frame (u right, v up, 0..1), for this square frame
    import numpy as np
    M = np.array(cam.matrix_world.inverted())
    c = pts @ M[:3, :3].T + M[:3, 3]
    f = cam_d.lens / cam_d.sensor_width
    return np.stack([0.5 + f * c[:, 0] / -c[:, 2] - cam_d.shift_x, 0.5 + f * c[:, 1] / -c[:, 2] - cam_d.shift_y], 1)   # shifting the lens moves the picture the other way


def world_verts(ob, step=7):
    import numpy as np
    a = np.empty(len(ob.data.vertices) * 3, dtype=np.float64)
    ob.data.vertices.foreach_get('co', a)
    a = a.reshape(-1, 3)[::step]
    M = np.array(ob.matrix_world)
    return a @ M[:3, :3].T + M[:3, 3]


def pose(ang):                    # the lid open by ang degrees, the case resting on its lowest point; how far that lifts it
    root.location = (0, 0, 0)
    pivot.rotation_euler = (math.radians(ang), 0, 0)
    bpy.context.view_layer.update()
    low = min(world_verts(ob, 1)[:, 2].min() for ob in (body, lid))
    root.location = (0, 0, max(0.0, -float(low)))
    bpy.context.view_layer.update()
    return root.location.z


# frame the case closed and fully open together, 92% of the frame, centred
import numpy as np
pts = []
for ang in (0, 90):
    pose(ang)
    pts += [world_verts(body), world_verts(lid)]
LIFT = pose(90)                   # open, it stands this much higher: the mouth the loot comes out of is there
pose(0)
print("LIFT open", round(LIFT, 4))
uv = project(np.concatenate(pts))
lo, hi = uv.min(0), uv.max(0)
k = 0.92 / max(hi - lo)
cam_d.lens *= k
cam_d.shift_x = ((lo[0] + hi[0]) / 2 - 0.5) * k
cam_d.shift_y = ((lo[1] + hi[1]) / 2 - 0.5) * k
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


def px(p):                        # a point in the frame, in pixels from the top left
    u, v = project(np.array([p], dtype=np.float64))[0]
    return [round(float(u) * RES[0], 1), round((1 - float(v)) * RES[1], 1)]


meta = {
    "w": RES[0], "h": RES[1], "angles": ANGLES,
    "floor": px((0, 0.0035, 0)),                   # where the case stands (the middle of its base)
    "left": px((-0.2775, -0.11, 0.0)), "right": px((0.2775, 0.115, 0.0)),
    "top": px((0, 0.0, 0.5)),
    "mouth": px((0, 0.05, 0.195 + LIFT)),         # the middle of the open case, as it stands open
    "emblem": px((-0.0025, -0.11, 0.21)),
}

glow_mats = {n: glow_mat(n) for n in ORDER}
for i, ang in enumerate(ANGLES):
    pose(ang)
    for pas in ("case", "glow"):
        for ob in (body, lid):
            for k, n in enumerate(ORDER):
                ob.data.materials[k] = glow_mats[n] if pas == "glow" else bpy.data.materials[n]
        sc.render.film_transparent = pas == "case"
        sc.view_settings.view_transform = 'AgX' if pas == "case" else 'Standard'
        sc.view_settings.look = 'AgX - Punchy' if pas == "case" else 'None'
        sc.view_settings.exposure = -0.15 if pas == "case" else 0.0
        sc.cycles.samples = (48 if PREVIEW else 160) if pas == "case" else 32
        if pas == "glow": world.node_tree.nodes["Background"].inputs[1].default_value = 0.0
        else: world.node_tree.nodes["Background"].inputs[1].default_value = 0.35
        s = sc.render.image_settings
        s.file_format = 'WEBP'
        s.color_mode = 'RGBA' if pas == "case" else 'RGB'
        s.quality = 86 if pas == "case" else 80
        sc.render.filepath = os.path.join(OUT, f"{pas}_{i}.webp")
        bpy.ops.render.render(write_still=True)
        print("RENDERED", sc.render.filepath)

json.dump(meta, open(os.path.join(OUT, "meta.json"), "w"))
print("META", json.dumps(meta))
