# The Credit, the game's currency: the owner's Meshy "Copper Tech Plate", a heavy engraved bar, in the rose gold they asked for;
# and the Platinum Credit, the premium currency: the same bar in white platinum under a crystal gloss.
#
#   Blender -b --factory-startup -P tools/blender/credit_plate.py -- build  source_assets/credit/plate.json source_assets/credit/credit_plate.blend
#   Blender -b --factory-startup -P tools/blender/credit_plate.py -- render source_assets/credit/credit_plate.blend source_assets/credit/out [platinum] [preview]
#
# Runs in the background (no window). build: the STL has no colour, and its faces are not quite flat, which polished metal shows
# at once. So the bar is made again from its engraving's outlines (tools/blender/credit_trace.py): flat faces, rounded edges, the
# cuts where the owner's model has them, on both faces, so a spin repeats every half turn. It comes out one unit across, its
# face toward -y, for tools/bad_pass/screen.py credit() and tools/shop/art.py too.
# fill draws the credits that stand in the Shop tab's case (tools/shop/nav_case.py).
# render writes what tools/credit_embed.py puts into the game:
#   credit.webp       the credit at rest, leaning, its thick edge showing, on a transparent background
#   credit_spin.webp  N frames in one row, the credit turning about its own (leaning) upright axis, half a turn
#   (platinum: platinum.webp, platinum_spin.webp, platinum.json)
#   meta.json         the picture sizes, and the outline of the resting credit (for the glint that sweeps over it)
import bpy, bmesh, sys, math, json, os
import numpy as np
from mathutils import Vector, Matrix
A = sys.argv[sys.argv.index('--') + 1:]; MODE, SRC, OUT = A[:3]; PREVIEW = 'preview' in A
E = lambda k, d: float(os.environ.get('CR_' + k, d))

# ---------- the metal ----------
# the metal, what is cut into it, the sign's floor, its worn edges
METALS = {'credit': ((0.93, 0.44, 0.33), (0.07, 0.016, 0.014), (0.085, 0.018, 0.016), (1.0, 0.80, 0.68)),              # rose gold
          'platinum': ((0.86, 0.89, 0.94), (0.06, 0.075, 0.11), (0.075, 0.095, 0.145), (1.0, 1.0, 1.0))}               # white platinum, under a clear crystal gloss
def metal(kind):
    GOLD, DARK, SIGN, EDGE = METALS[kind]; crystal = kind == 'platinum'; m = bpy.data.materials.new(kind); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']
    def node(t, **k):
        n = N.new(t)
        for a, v in k.items(): setattr(n, a, v)
        return n
    def mix(f, a, c):
        x = node('ShaderNodeMix', data_type='RGBA'); L.new(f, x.inputs[0])
        for i, v in ((6, a), (7, c)): L.new(v, x.inputs[i]) if hasattr(v, 'links') else setattr(x.inputs[i], 'default_value', (*v, 1))
        return x.outputs[2]
    def rng(v, a, c, to=(0, 1)):
        r = node('ShaderNodeMapRange'); L.new(v, r.inputs[0])
        for i, q in zip((1, 2, 3, 4), (a, c, *to)): r.inputs[i].default_value = q
        return r.outputs[0]
    tc = node('ShaderNodeTexCoord'); cut = node('ShaderNodeAttribute', attribute_name='cut'); sign = node('ShaderNodeAttribute', attribute_name='sign')
    # worn: the edges rubbed bright, the corners round each engraving dark with age
    bv = node('ShaderNodeBevel', samples=8); bv.inputs['Radius'].default_value = 0.007; g = node('ShaderNodeNewGeometry'); d = node('ShaderNodeVectorMath', operation='DOT_PRODUCT'); L.new(bv.outputs[0], d.inputs[0]); L.new(g.outputs['Normal'], d.inputs[1]); edge = rng(d.outputs['Value'], 0.998, 0.86)
    ao = node('ShaderNodeAmbientOcclusion', samples=12, only_local=True); ao.inputs['Distance'].default_value = 0.010; dirt = rng(ao.outputs['AO'], 0.45, 0.9, (0.5, 0))
    st = node('ShaderNodeMapping'); st.inputs['Scale'].default_value = (3, 60, 60); L.new(tc.outputs['Object'], st.inputs['Vector']); nz = node('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3; nz.inputs['Detail'].default_value = 6; L.new(st.outputs[0], nz.inputs['Vector'])   # brushed along its length
    c = mix(cut.outputs['Fac'], GOLD, DARK); c = mix(sign.outputs['Fac'], c, SIGN); c = mix(dirt, c, DARK); c = mix(edge, c, EDGE); L.new(c, b.inputs['Base Color'])
    b.inputs['Metallic'].default_value = 1; ro = node('ShaderNodeMath', operation='ADD'); L.new(rng(nz.outputs[0], 0.3, 0.7, (E('ROUGH', 0.15) - 0.05, E('ROUGH', 0.15) + 0.07)), ro.inputs[0]); L.new(rng(cut.outputs['Fac'], 0, 1, (0, 0.22)), ro.inputs[1]); L.new(ro.outputs[0], b.inputs['Roughness'])
    b.inputs['Coat Weight'].default_value = 0.35; b.inputs['Coat Roughness'].default_value = 0.03
    # its faces catch the light as a hand-polished bar does, very slightly swollen: a band of light lies across them, not one flat tone
    sc_ = node('ShaderNodeVectorMath', operation='MULTIPLY'); sc_.inputs[1].default_value = (E('SWELL', 0.85), 0, E('SWELL', 0.85) * 1.1); L.new(tc.outputs['Object'], sc_.inputs[0]); tr = node('ShaderNodeVectorTransform', vector_type='VECTOR', convert_from='OBJECT', convert_to='WORLD'); L.new(sc_.outputs[0], tr.inputs[0])
    ad = node('ShaderNodeVectorMath', operation='ADD'); L.new(bv.outputs[0], ad.inputs[0]); L.new(tr.outputs[0], ad.inputs[1]); no = node('ShaderNodeVectorMath', operation='NORMALIZE'); L.new(ad.outputs[0], no.inputs[0]); L.new(no.outputs[0], b.inputs['Normal']); L.new(no.outputs[0], b.inputs['Coat Normal'])
    if crystal:                                                # the gloss is cut like a crystal: flat facets, each leaning its own way, so the light breaks up in it; the platinum shows through, and a little of it shines by itself
        deep = node('ShaderNodeMath', operation='ADD'); L.new(cut.outputs['Fac'], deep.inputs[0]); L.new(sign.outputs['Fac'], deep.inputs[1])      # (not in what is cut in: the sign must read)
        def facets(size, lean, on):
            vo = node('ShaderNodeTexVoronoi', feature='F1'); vo.inputs['Scale'].default_value = size; L.new(tc.outputs['Object'], vo.inputs['Vector']); h = node('ShaderNodeVectorMath', operation='SUBTRACT'); h.inputs[1].default_value = (0.5, 0.5, 0.5); L.new(vo.outputs['Color'], h.inputs[0]); k = node('ShaderNodeVectorMath', operation='SCALE'); L.new(h.outputs[0], k.inputs[0]); L.new(rng(deep.outputs[0], 0, 1, (lean, 0)), k.inputs['Scale'])
            q = node('ShaderNodeVectorMath', operation='ADD'); L.new(no.outputs[0], q.inputs[0]); L.new(k.outputs[0], q.inputs[1]); z = node('ShaderNodeVectorMath', operation='NORMALIZE'); L.new(q.outputs[0], z.inputs[0]); L.new(z.outputs[0], b.inputs[on])
        facets(E('FACET', 7.5), E('LEANS', 0.95), 'Coat Normal'); facets(E('FACET', 7.5), E('LEANM', 0.28), 'Normal')
        b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = 0.01; b.inputs['Coat IOR'].default_value = E('COAT', 1.9); L.new(c, b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = E('SELF', 0.07)
    return m

def build():                                                   # in the model's own units; then one unit across, standing up
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; W, H, R, HALF, DEEP, BEV = 584.3, 297.0, 17.5, 24.18, E('DEEP', 5.0), 1.1
    cuts = json.load(open(SRC)); corner = lambda r, w, h, n=14: [(sx * (w / 2 - r) + r * math.cos(t), sy * (h / 2 - r) + r * math.sin(t)) for sx, sy, q in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)) for t in (math.radians(q + 90 * i / n) for i in range(n + 1))]
    def sheet(loops, z0, z1, bev):                             # flat outlines (those inside others are holes) given a thickness, their edges rounded
        cu = bpy.data.curves.new('c', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = (z1 - z0) / 2 - bev; cu.bevel_depth = bev; cu.bevel_resolution = 3; cu.offset = -bev
        for p in loops:
            sp = cu.splines.new('POLY'); sp.points.add(len(p) - 1); sp.use_cyclic_u = True
            for q, (x, y) in zip(sp.points, p): q.co = (x, y, 0, 1)
        o = bpy.data.objects.new('c', cu); sc.collection.objects.link(o); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o); me.transform(Matrix.Translation((0, 0, (z0 + z1) / 2))); return me
    flat = lambda p: [tuple(q) for q in p]; sign = next(c for c in cuts if c['w'] > 130 and c['w'] < 140)
    parts = [(sheet([corner(R, W, H)] + [flat(c['p']) for c in cuts], -BEV, HALF, BEV), 0, 0), (sheet([corner(R, W - 8, H - 8)], 0, HALF - DEEP, 0.0), 1, 0), (sheet([flat(sign['p'])], 0, HALF - DEEP + 0.4, 0.0), 0, 1)]      # the bar, cut right through; what is seen at the bottom of its cuts; and the sign's own floor
    bm = bmesh.new(); lc, ls = bm.faces.layers.float.new('cut'), bm.faces.layers.float.new('sign')
    for me, c, g in parts:
        n = len(bm.faces); m = len(bm.verts); bm.from_mesh(me); bm.faces.ensure_lookup_table(); bm.verts.ensure_lookup_table()
        for q in bm.faces[n:]: q[lc], q[ls] = c, g
        for v in bm.verts[m:]: v.co = Vector((v.co.x / W, -v.co.z / W, v.co.y / W))
    d = bmesh.ops.duplicate(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:]); bmesh.ops.rotate(bm, verts=[e for e in d['geom'] if isinstance(e, bmesh.types.BMVert)], cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi, 3, 'Z'))
    me = bpy.data.meshes.new('credit'); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new('credit', me); sc.collection.objects.link(ob); bpy.context.view_layer.objects.active = ob; ob.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38)); me.materials.clear(); me.materials.append(metal('credit')); ex = bpy.data.objects.new('platinum', me.copy()); sc.collection.objects.link(ex); ex.data.materials.clear(); ex.data.materials.append(metal('platinum'))
    print('BUILT', len(me.vertices), 'corners', [round(v, 3) for v in ob.dimensions]); bpy.ops.wm.save_as_mainfile(filepath=OUT, compress=True)

# ---------- its pictures ----------
def room(sc, cool=False):                                                  # a polished-metal studio, and the camera in front of it
    sc.render.engine = 'CYCLES'; pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'METAL'; pr.get_devices()
    for d in pr.devices: d.use = True
    sc.cycles.device = 'GPU'; sc.cycles.samples = 32 if PREVIEW else 256; sc.cycles.use_denoising = True; sc.render.film_transparent = True; sc.render.filter_size = 1.2; sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'Medium High Contrast'
    w = bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True; wn, wl = w.node_tree.nodes, w.node_tree.links; tc = wn.new('ShaderNodeTexCoord'); sx = wn.new('ShaderNodeSeparateXYZ'); wl.new(tc.outputs['Generated'], sx.inputs[0]); r = wn.new('ShaderNodeValToRGB'); mr = wn.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -1; wl.new(sx.outputs[2], mr.inputs[0]); wl.new(mr.outputs[0], r.inputs[0])
    e = r.color_ramp.elements; e[0].position, e[0].color = 0, (0.05, 0.03, 0.06, 1); e[1].position, e[1].color = 1, (1, 0.97, 0.93, 1); q = e.new(0.44); q.color = (0.16, 0.11, 0.13, 1); q = e.new(0.53); q.color = (0.80, 0.74, 0.70, 1); 
    if cool:
        for q, k in zip(e, ((0.04, 0.05, 0.08, 1), (1, 1, 1, 1), (0.10, 0.12, 0.18, 1), (0.60, 0.64, 0.72, 1))): q.color = k
    sky = r.outputs[0]
    if cool:                                                       # patches of pink (and one of violet) in the room: some of the platinum's facets catch them, others as it turns (the owner liked it: "like it's made of something else")
        for at, wide, col in (((-0.25, -0.86, 0.45), E('W1', 26), (1.0, 0.36, 0.70, 1)), ((0.86, -0.48, 0.18), E('W2', 26), (1.0, 0.40, 0.74, 1)), ((0.28, -0.95, -0.02), E('W3', 21), (0.62, 0.46, 1.0, 1))):
            d = wn.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; wl.new(tc.outputs['Generated'], d.inputs[0]); d.inputs[1].default_value = Vector(at).normalized(); g = wn.new('ShaderNodeMapRange'); g.interpolation_type = 'SMOOTHSTEP'; g.inputs[1].default_value = math.cos(math.radians(wide)); g.inputs[2].default_value = math.cos(math.radians(wide * 0.45)); g.inputs[4].default_value = E('PINK', 0.7)
            wl.new(d.outputs['Value'], g.inputs[0]); x = wn.new('ShaderNodeMix'); x.data_type = 'RGBA'; wl.new(g.outputs[0], x.inputs[0]); wl.new(sky, x.inputs[6]); x.inputs[7].default_value = col; sky = x.outputs[2]
    wl.new(sky, wn['Background'].inputs[0]); wn['Background'].inputs[1].default_value = E('SKY', 1.05 if cool else 0.75)
    def light(size, sy, power, at, col=(1, 1, 1)):
        l = bpy.data.lights.new('l', 'AREA'); l.energy, l.color, l.shape, l.size, l.size_y = power, col, 'RECTANGLE', size, sy; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = at; o.rotation_euler = (-Vector(at)).to_track_quat('-Z', 'Y').to_euler()
    if cool: light(2.6, 0.35, E('KEY', 20), (-1.6, -2.2, 2.2), (0.96, 0.98, 1)); light(0.8, 2.4, 18, (2.4, -1.6, 0.7), (0.80, 0.90, 1)); light(2.2, 0.5, 30, (1.6, 1.8, 1.8), (0.72, 0.86, 1)); light(1.4, 1.4, 18, (-2.2, 1.2, -0.4), (1, 0.55, 0.84)); light(3, 3, 8, (0.3, -3, -0.8), (0.95, 0.92, 1))      # platinum: white and ice blue
    else: light(2.6, 0.35, 44, (-1.6, -2.2, 2.2), (1, 0.97, 0.92)); light(0.8, 2.4, 34, (2.4, -1.6, 0.7), (1, 0.90, 0.80)); light(2.2, 0.5, 46, (1.6, 1.8, 1.8), (0.75, 0.88, 1)); light(1.4, 1.4, 20, (-2.2, 1.2, -0.4), (1, 0.62, 0.85)); light(3, 3, 16, (0.3, -3, -0.8), (1, 0.86, 0.76))
    cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam; cam.location = (0, -20, 0); cam.rotation_euler = (math.radians(90), 0, 0)
    return cam

def render():
    bpy.ops.wm.open_mainfile(filepath=SRC); KIND = 'platinum' if 'platinum' in A else 'credit'; ob = bpy.data.objects[KIND]; os.makedirs(OUT, exist_ok=True); sc = bpy.context.scene; [setattr(o, 'hide_render', o != ob) for o in bpy.data.objects]
    if 'remat' in A: ob.data.materials.clear(); ob.data.materials.append(metal(KIND))
    N, TURN, TIP, LEAN = int(E('N', 16)), E('TURN', 14), E('TIP', -20), E('LEAN', -8)          # frames in half a turn; at rest: turned, tipped back, leaning
    cam = room(sc, KIND == 'platinum'); cd = cam.data
    me = ob.data; co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    pose = lambda t: Matrix.Rotation(math.radians(LEAN), 4, 'Y') @ Matrix.Rotation(math.radians(TIP), 4, 'X') @ Matrix.Rotation(math.radians(t), 4, 'Z')
    def seen(ts): return np.concatenate([(co[::5] @ np.array(pose(t).to_3x3(), np.float32).T)[:, [0, 2]] for t in ts])
    def shoot(ts, name, wide):                                    # wide: how many pixels the widest of them is
        p = seen(ts); hx, hy = np.abs(p).max(0) * 1.02; k = wide / (2 * hx); W_, H_ = math.ceil(hx * k) * 2 + 4, math.ceil(hy * k) * 2 + 4; cd.ortho_scale = max(W_, H_) / k; sc.render.resolution_x, sc.render.resolution_y = W_, H_; sheet = np.zeros((H_, len(ts) * W_, 4), np.float32)
        for i, t in enumerate(ts):
            ob.matrix_world = pose(t); f = os.path.join(OUT, '_f.png'); sc.render.filepath = f; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(f); sheet[:, i * W_:(i + 1) * W_] = np.array(im.pixels[:], np.float32).reshape(H_, W_, 4); bpy.data.images.remove(im); os.remove(f)
        im = bpy.data.images.new(name, len(ts) * W_, H_, alpha=True); im.pixels = sheet.ravel(); im.filepath_raw = os.path.join(OUT, name); im.file_format = 'WEBP'; im.save(quality=90); return W_, H_, k
    W_, H_, k = shoot([TURN], KIND + '.webp', 264); p = seen([TURN]) * [k, -k] + [W_ / 2, H_ / 2]; pts = sorted(set(map(tuple, np.round(p, 1).tolist())))
    def half(ps):
        h = []
        for a in ps:
            while len(h) > 1 and (h[-1][0] - h[-2][0]) * (a[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (a[0] - h[-2][0]) <= 0: h.pop()
            h.append(a)
        return h
    hull = half(pts)[:-1] + half(pts[::-1])[:-1]; out = [hull[0]]
    for a in hull[1:]:
        if math.dist(a, out[-1]) >= 5: out.append(a)
    meta = {'w': W_, 'h': H_, 'outline': out, 'n': N}
    if 'still' not in A: meta['fw'], meta['fh'], _ = shoot([180 * i / N for i in range(N)], KIND + '_spin.webp', 190)
    json.dump(meta, open(os.path.join(OUT, 'meta.json' if KIND == 'credit' else KIND + '.json'), 'w')); print('META', {a: b for a, b in meta.items() if a != 'outline'}, 'outline', len(out))
# the credits, and the Platinum Credits behind them, in the Shop tab's painted case (1254 x 1254), placed on it by its own pixels: (x, y, how near, how wide, (turn,
# tip, lean)), or a pile lying flat: (x, y of its lowest, how near, how wide, how many, turn, how far from above it is seen)
CASE = {'credit': [(338, 868, 0, 330, 5, 14, 36), (858, 905, 0, 330, 5, -14, 36), (556, 800, 1.2, 470, (-14, -24, -20))],
        'platinum': [(418, 548, 0, 420, (12, -12, -15)), (826, 556, 0.1, 420, (-12, -12, 13)), (622, 486, 0.6, 500, (10, -16, -5))]}
def fill():                                                    # ... fill source_assets/credit/credit_plate.blend source_assets/credit/out [platinum] [preview]
    KIND = 'platinum' if 'platinum' in A else 'credit'; bpy.ops.wm.open_mainfile(filepath=SRC); ob = bpy.data.objects[KIND]; sc = bpy.context.scene; cam = room(sc, KIND == 'platinum'); S, U = 1254, 460.0; sc.render.resolution_x = sc.render.resolution_y = S; cam.data.ortho_scale = S / U; R = lambda a, x: Matrix.Rotation(math.radians(a), 4, x)
    def put(x, y, near, w, rot, up=(0, 0, 0)): o = bpy.data.objects.new('c', ob.data); sc.collection.objects.link(o); o.matrix_world = Matrix.Translation(((x - S / 2) / U + up[0], -near + up[1], (S / 2 - y) / U + up[2])) @ rot @ Matrix.Scale(w / U, 4)
    for o in bpy.data.objects: o.hide_render = o.type == 'MESH'
    for p in CASE[KIND]:
        if len(p) == 5: put(*p[:4], R(p[4][2], 'Y') @ R(p[4][1], 'X') @ R(p[4][0], 'Z')); continue
        x, y, near, w, n, yaw, e = p; t = 0.083 * w / U
        for i in range(n): k = math.sin(i * 7.3 + yaw); put(x + k * 7, y, near, w, R(e, 'X') @ R(yaw + 5 * math.sin(i * 4.1 + yaw), 'Z') @ R(-90, 'X'), (0, -math.sin(math.radians(e)) * t * i, math.cos(math.radians(e)) * t * i))
    sc.render.filepath = os.path.join(OUT, 'case-' + KIND + '.png'); bpy.ops.render.render(write_still=True); print('FILLED', KIND)
{'build': build, 'render': render, 'fill': fill}[MODE]()
