# The rank flask's cap (js/ui/ranktube.js), modelled here after the stepped caps of the owner's Meshy "Cyan Calibration Tube". The
# rest of the flask is glass, and the game draws that live. (The owner wanted no hinges: nothing holds it, it floats.)
#   Blender -b --factory-startup -P tools/rank_tube/metal.py -- <out dir> [samples]      (headless, on the CPU, seconds)
# Seen by the home painting's own camera, a little from above. Rendered twice: in the lab's light, and lit only by the liquid and by
# its own ring of light (both white: the game gives them the liquid's colour). tools/rank_tube/pack.py puts the two together.
# Units: 1 = a pixel of the home painting (U of them to a Blender unit); x from the glass's axis, z up from where the glass starts.
import bpy, bmesh, math, sys, os
from mathutils import Vector
arg = sys.argv[sys.argv.index('--') + 1:]; OUT = arg[0]; SPP = int(arg[1]) if len(arg) > 1 else 160
U, F, HORIZON, PX = 20.0, 2024.0, 583.6, 4.0                       # (PX: pixels rendered for each of the painting's)
R = 44.0                                                           # the glass
YABS = 790.0                                                       # where in the painting the glass starts, about
WIN = (-58, -56, 58, 12)                                           # the picture's box: x, y from there (y down)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.device = 'CPU'; cy.samples = SPP; cy.use_denoising = True; cy.max_bounces = 6; cy.sample_clamp_indirect = 4
sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '16'

# ---------- what it is made of ----------
def mat(name, col, metal, rough, wear=0.0, grain=0.05):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N, L = nt.nodes, nt.links; b = N['Principled BSDF']
    b.inputs['Metallic'].default_value = metal
    def node(t, **k):
        n = N.new(t)
        for a, v in k.items(): setattr(n, a, v)
        return n
    def math_(op, a, b_=None, clamp=False):
        n = node('ShaderNodeMath', operation=op, use_clamp=clamp)
        for i, v in enumerate((a, b_)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: L.new(v, n.inputs[i])
        return n.outputs[0]
    geo = node('ShaderNodeNewGeometry'); tc = node('ShaderNodeTexCoord')
    n1 = node('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 1.7; n1.inputs['Detail'].default_value = 8; L.new(tc.outputs['Object'], n1.inputs['Vector'])
    n2 = node('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 14; n2.inputs['Detail'].default_value = 6; L.new(tc.outputs['Object'], n2.inputs['Vector'])
    base = node('ShaderNodeRGB'); base.outputs[0].default_value = (*col, 1); c = base.outputs[0]
    if wear:                                                       # its edges rubbed bright
        bv = node('ShaderNodeBevel', samples=6); bv.inputs['Radius'].default_value = 1.5 / U
        d = node('ShaderNodeVectorMath', operation='DOT_PRODUCT'); L.new(bv.outputs[0], d.inputs[0]); L.new(geo.outputs['Normal'], d.inputs[1])
        w = math_('MULTIPLY', math_('SUBTRACT', 1.0, d.outputs['Value']), 9.0); w = math_('MULTIPLY', math_('SUBTRACT', math_('ADD', w, math_('MULTIPLY', n2.outputs[0], 0.5)), 0.42), 2.2 * wear, True)
        mx = node('ShaderNodeMix', data_type='RGBA'); L.new(w, mx.inputs[0]); L.new(c, mx.inputs[6]); mx.inputs[7].default_value = (0.62, 0.66, 0.72, 1); c = mx.outputs[2]
        mt = node('ShaderNodeMix', data_type='FLOAT'); L.new(w, mt.inputs[0]); mt.inputs[2].default_value = metal; mt.inputs[3].default_value = 1.0; L.new(mt.outputs[0], b.inputs['Metallic'])
    L.new(c, b.inputs['Base Color'])
    L.new(math_('ADD', rough - 0.10, math_('MULTIPLY', n1.outputs[0], 0.20)), b.inputs['Roughness'])
    bp = node('ShaderNodeBump'); bp.inputs['Strength'].default_value = grain; bp.inputs['Distance'].default_value = 0.02; L.new(n2.outputs[0], bp.inputs['Height']); L.new(bp.outputs[0], b.inputs['Normal'])
    return m
GUN = mat('gun', (0.20, 0.225, 0.28), 0.88, 0.36, wear=0.8)
DARK = mat('dark', (0.060, 0.066, 0.085), 0.6, 0.42, wear=0.55)
STEEL = mat('steel', (0.56, 0.60, 0.66), 1.0, 0.27, grain=0.03)
RUB = mat('rubber', (0.012, 0.012, 0.015), 0.0, 0.62)

# ---------- its shapes ----------
def put(bm, name, m, smooth=0.6):
    me = bpy.data.meshes.new(name); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.shade_smooth_by_angle(angle=smooth); o.select_set(False); return o
def ring(prof, m, n=256):                           # turned on a lathe: [(radius, z)...], open at the axis
    bm = bmesh.new(); rows = []
    for r, z in prof: rows.append([bm.verts.new((r * math.sin(2 * math.pi * i / n) / U, -r * math.cos(2 * math.pi * i / n) / U, z / U)) for i in range(n)])
    for a, b in zip(rows, rows[1:]):
        for i in range(n): bm.faces.new((a[i], a[(i + 1) % n], b[(i + 1) % n], b[i]))
    for row in (rows[0], rows[-1]):
        if row: bm.faces.new(row)
    return put(bm, 'ring', m)
def emitter(name, prof):
    o = ring(prof, RUB); m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); e = nt.nodes.new('ShaderNodeEmission'); out = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(e.outputs[0], out.inputs[0])
    o.data.materials.clear(); o.data.materials.append(m); return o, e
def cap():
    ring([(44.6, -3), (46.4, -1.6), (46.4, 1.8), (44.6, 3)], RUB)                                     # the seal
    ring([(46.6, 2), (48.4, 3.2), (49.0, 5), (48.4, 6.8), (46.6, 8)], STEEL)                          # a steel lip
    ring([(47.2, 7), (47.8, 8), (47.8, 10.6), (47.2, 11.4)], DARK)
    ring([(46.2, 11), (46.2, 17)], DARK)                                                              # (the channel the light sits in)
    ring([(47.2, 16.6), (48.4, 17.6), (48.4, 21), (47.4, 22), (47.4, 23.4), (48.4, 24.4), (48.4, 27.6), (47.4, 28.6), (47.4, 30), (48.4, 31), (48.4, 34), (46.4, 36)], GUN)   # the grip, two grooves round it
    ring([(42.4, 35.6), (43.2, 36.4), (43.2, 40), (41.4, 41.8)], DARK)                                # and the steps
    ring([(36.0, 41.4), (37.0, 42.2), (37.0, 45), (35.0, 46.6), (30, 46.6), (29, 45.4), (3, 45.4)], STEEL)
    return emitter('ring', [(47.0, 11.6), (47.5, 12.4), (47.5, 15.6), (47.0, 16.4)])

# ---------- the light ----------
lab, glow = [], []
def area(p, size, col, e, aim=(0, 0, 0), shape=None):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = e; l.color = col; l.size = size / U
    if shape: l.shape = 'RECTANGLE'; l.size_y = shape / U
    o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = Vector(p) / U; o.rotation_euler = (Vector(aim) - Vector(p)).to_track_quat('-Z', 'Y').to_euler(); lab.append(o); o['p'] = p
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']
def light(z):                                                       # the lab's, round a piece z up
    for o in lab: bpy.data.objects.remove(o)
    lab.clear()
    at = lambda x, y, dz: (x, y, z + dz)
    area(at(-190, -330, 260), 170, (0.80, 0.92, 1.0), 1176, at(0, 0, 0), 240)        # a big cool light, high on the left
    area(at(330, -220, 110), 70, (1.0, 0.62, 0.26), 399, at(0, 0, 0), 260)          # the door's orange lamp
    area(at(-330, 120, 60), 60, (0.12, 0.80, 1.0), 882, at(0, 0, 0), 320)           # the wall's cyan, round the edges
    area(at(330, 170, 40), 60, (0.16, 0.72, 1.0), 672, at(0, 0, 0), 300)
    area(at(-30, -260, -330), 240, (0.46, 0.30, 1.0), 546, at(0, 0, 0))             # the floor's violet and blue
    area(at(40, -420, 20), 60, (0.82, 0.92, 1.0), 231, at(0, 0, 0), 420)            # a tall soft window, straight ahead, for the metal to reflect

def camera(x0, y0, x1, y1):
    W, H = x1 - x0, y1 - y0; m = max(W, H); c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); sc.camera = o
    c.sensor_fit = 'AUTO'; c.sensor_width = 36; c.lens = 36 * F / m; c.clip_end = 1000; o.rotation_euler = (math.pi / 2, 0, 0)
    o.location = (0, -F / U, (YABS - HORIZON) / U); c.shift_x = (x0 + x1) / 2 / m; c.shift_y = -(YABS + (y0 + y1) / 2 - HORIZON) / m      # (the cap is at the origin: the camera is lifted instead)
    sc.render.resolution_x, sc.render.resolution_y = round(W * PX), round(H * PX)
_, ringlight = cap(); core, liquid = emitter('core', [(R - 2, -230), (R - 2, 0)]); core.is_holdout = True; camera(*WIN); light(0)
def shoot(name, world, ring_, liq, lamps):
    bg.inputs[0].default_value = (0.035, 0.065, 0.125, 1); bg.inputs[1].default_value = world; ringlight.inputs['Strength'].default_value = ring_; liquid.inputs['Strength'].default_value = liq
    for o in lab: o.hide_render = not lamps
    sc.render.filepath = os.path.join(OUT, name + '.png'); bpy.ops.render.render(write_still=True)
shoot('cap', 1.0, 0.0, 0.0, True); shoot('ring', 0.0, 1.0, 0.0, False); shoot('spill', 0.0, 0.0, 5.0, False)
