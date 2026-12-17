# The Shop's things, standing on the owner's concrete floor (js/ui/shop.js, css/shop.css): the constructs, the cases, the credits by the
# pile, the key art of the offer at the top, and the keys you buy with. Everything is lit for that floor: white from the front, magenta
# from behind, as in the owner's picture of it (source_assets/shop/floor).
#   CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1 Blender -b --factory-startup -P tools/shop/floor.py -- <source_assets/shop/robots> <out dir> <what> [samples] [scale]
#   what: one of the names at the bottom of this file (or several, with commas)
# Headless (Cycles; Blender 4.3 crashes on this Mac without that variable). Each thing is taken in parts: itself (-o), what the floor shows of it (-g, and -g0 the floor without it) and the shade it
# casts (-d, -d0). tools/shop/floor_pack.py puts them back together over nothing, so a thing can stand anywhere on the floor.
# What it is made with (case, glb, credit, area, rrect, dome...) comes from tools/shop/art.py.
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
exec(open(os.path.join(HERE, 'art.py')).read().rsplit('\nfor w_ in WHAT', 1)[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(HERE)))
MAG, LILAC, DUSK = '#e03cff', '#b98cff', '#1a0f2c'
U_ = 120 / 3.6                                                                         # css px to a unit where a thing stands
EYE, FAR = 1.9, 12.0                                                                   # how high the camera is, and how far off: the floor's horizon is EYE above where a thing stands

def dusk(k=1.0, rim=1.0, wide=1.0, key=1.0):                                                    # the room: dark violet, a soft white light at the front left, magenta behind
    studio('#f3ecff', DUSK, 0.62 * k, '#2a1740', '#5d3a8c', '#e9d6ff'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.55
    area((-3.6 * wide, -7, 6.2), (0, 0, 1), 3.2, '#fff6f0', 430 * k * key); area((3.5 * wide, -9, 2.2), (0, 0, 1), 4, '#d9c4ff', 120 * k)
    area((3.4 * wide, 3.4, 3.6), (0.2, 0, 1), (1.2, 4), MAG, 900 * rim); area((-3.6 * wide, 3.2, 3.0), (-0.2, 0, 1), (1.0, 4), '#9b5cff', 420 * rim); area((0, 4.4, 4.8), (0, 0, 1.2), (4, 1), '#d58bff', 260 * rim)
def ground():                                                                          # two floors in one place: what shines (concrete, sealed), and what only takes shade
    g = mat('gloss', '#000000', 0.0, 0.17, grain=0.10); g.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 1.0
    for n in g.node_tree.nodes:
        if n.type == 'TEX_NOISE': n.inputs['Scale'].default_value = 2.2
        if n.type == 'BUMP': n.inputs['Strength'].default_value = 0.05
    d = mat('shade', '#cccccc', 0.0, 1.0); d.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0.0
    o = box((-40, 40), (-11, 60), (-0.5, 0), g, 0, name='ground'); return o, g, d
def view(w, h, base=0.76, at=0.0, wide=3.6, eye=EYE):                                   # level, so what stands up stays upright. base: how far down the picture a thing stands; wide: how much of the floor it takes in across
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); sc.collection.objects.link(o); o.location = (at, -FAR, eye); o.rotation_euler = (math.pi / 2, 0, 0); sc.camera = o
    c.sensor_fit = 'HORIZONTAL'; c.angle = 2 * math.atan(wide / 2 / FAR); u = h / w * wide; c.shift_y = (u * (base - 0.5) - eye) / wide
    c.clip_end = 500; sc.render.resolution_x = round(w * 3 * SCALE); sc.render.resolution_y = round(h * 3 * SCALE); return o
BARE = set()
def take(name, key, gr, spp=None):
    o, gl, sh = gr; things = [x for x in sc.objects if x.type in ('MESH', 'CURVE') and x is not o]; m = o.data.materials
    def vis(objs, v):
        for x in objs: x.visible_camera = v
    vis([o], False); vis(things, True); m[0] = gl; shoot(name + '-o', True)
    vis([o], True); vis(things, False); s = cy.samples; cy.samples = s * 3; shoot(name + '-g'); m[0] = sh; cy.samples = max(16, s // 2); shoot(name + '-d')
    if key not in BARE:
        BARE.add(key)
        for x in things: x.hide_render = True
        shoot(key + '-d0'); m[0] = gl; cy.samples = s * 3; shoot(key + '-g0')
        for x in things: x.hide_render = False
    cy.samples = s; m[0] = gl; vis(things, True)
def wipe(keep=()): [bpy.data.objects.remove(o) for o in list(sc.objects) if o not in keep]

# ---------- the constructs ----------
POSE = {                                                                               # the arena's own models: (model, size, turn, lean, height off the floor, stretched up)
    'spear': ('star', 2.5, 16, (70, 8), 0.10, 1), 'wall': ('ridge', 3.05, -30, (0, 0), 0, 1.35), 'ball': ('bomb', 2.35, 14, (0, 0), 0, 1), 'laser': ('cannon', 3.0, 214, (0, 0), 0, 1),
    'mirror': ('mirror', 2.35, 24, (0, 0), 0, 1), 'bear': ('bear', 2.35, 206, (0, 0), 0, 1), 'battery': ('battery', 2.35, 2, (0, 9), 0, 1), 'crawler': ('crawler', 3.1, 214, (0, 0), 0, 1), 'hand': ('hand', 2.5, 8, (78, 6), 0.0, 1)}
def stand(e):                                                                          # down onto the floor, whatever way it leans
    bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); lo = 1e9
    for o in e.children_recursive:
        if o.type == 'MESH': ev = o.evaluated_get(dg); me = ev.to_mesh(); n = len(me.vertices); v = np.empty(n * 3, np.float32); me.vertices.foreach_get('co', v); M = np.array(ev.matrix_world); lo = min(lo, float((v.reshape(-1, 3) @ M[2, :3]).min() + M[2, 3])); ev.to_mesh_clear()
    e.location.z -= lo
def constructs(which=None):
    for k, (m, s, t, lean, up, zk) in POSE.items():
        if which and k not in which: continue
        wipe(); dusk(); g = ground(); e = glb(m, (0, 0, 0), s, t, lean); e.scale.z = zk
        if m == 'mirror':
            for o in e.children_recursive:
                for q in (o.data.materials if o.type == 'MESH' else []): print('MAT', o.name, q.name, [round(q.node_tree.nodes['Principled BSDF'].inputs[i].default_value, 2) for i in ('Metallic', 'Roughness')])
        stand(e); e.location.z += up; view(120, 140); take('k-' + k, 'k', g)
def one(): constructs(os.environ['ONLY'].split(','))

# ---------- the cases ----------
def cases():
    for k, m, s, t in (('small', 'briefcase', 4.5, 20), ('large', 'toolbox', 4.9, 20), ('advanced', 'crate', 4.4, 20)):
        wipe(); dusk(1.05, 1.1); g = ground(); case(m, (0, 0.1, 0), s, t); view(180, 168, 0.78, wide=4.6, eye=1.75); take('c-' + k, 'c', g)
    wipe(); dusk(1.1, 1.2, 2.0); g = ground(); case('briefcase', (0, -0.5, 0), 4.5, 8); case('briefcase', (-2.75, 0.7, 0), 4.1, 24); case('briefcase', (2.75, 0.7, 0), 4.1, -18); area((0, -8, 5), (0, 0, 1), 5, '#fff6f0', 260); view(370, 168, 0.80, wide=9.4, eye=1.75); take('c-trio', 'c3', g)
def duo(): wipe(); dusk(1.1, 1.2, 1.6); g = ground(); case('toolbox', (-1.85, 0.5, 0), 4.5, 24); case('toolbox', (1.75, -0.2, 0), 4.9, 14); area((0, -8, 5), (0, 0, 1), 5, '#fff6f0', 220); view(370, 168, 0.80, wide=9.4, eye=1.75); take('c-duo', 'c2', g)

# ---------- credits and Platinum Credits by the pile ----------
def copper(k=1.0): shine((-1.6, -10, 8.6), (0, 0, 0.8), (12, 6), '#ffe2d4', 3600 * k); shine((-3.5, -8, 6), (0, 0, 0.8), (5, 2), '#fff0e6', 520 * k); shine((4, -8, 2.5), (0, 0, 0.8), (3, 3), '#ffd2c0', 200 * k); shine((3.5, 3, 4), (0, 0, 0.8), (1.5, 4), '#ff6ad8', 420 * k)
def crystal(k=1.0): shine((-1.6, -10, 8.6), (0, 0, 0.8), (9, 4), '#f3eeff', 1100 * k); shine((-3, -8, 6), (0, 0, 0.8), (5, 1.6), '#ffffff', 460 * k); shine((0, -11, -1), (0, 0, 0.8), (7, 2), '#e9e4ff', 120 * k); shine((4, -5, 3), (0, 0, 0.8), (1.6, 3), '#ff74c4', 240 * k); shine((3.6, 3, 4), (0, 0, 0.8), (1.5, 4), '#e05cff', 460 * k)
def piles():
    def on(name, f, light, w=3.6, h=140, b=0.80): wipe(); dusk(0.9, 0.9, key=0.12); light(); g = ground(); f(); view(120, h, b, wide=w, eye=1.9 * w / 3.6); take(name, 'm%d' % round(w * 10), g)
    for pre, K_, light in (('cr', 'credit', copper), ('bk', 'platinum', crystal)):
        def one_(): bars(0.30, 0.62, 3, 2.0, -14, seed=2, kind=K_); credit((-0.20, -0.55, 0.54), 2.05, (-18, 3, -7), kind=K_)
        def few(): bars(-0.86, 0.75, 5, 2.0, 8, seed=2, kind=K_); bars(0.95, 0.95, 8, 2.0, -10, seed=4, kind=K_); credit((0.05, -0.75, 0.60), 2.3, (-18, 2, -5), kind=K_)
        def many(): bars(-1.15, 0.95, 8, 2.0, 6, seed=2, kind=K_); bars(1.15, 1.0, 6, 2.0, -8, seed=5, kind=K_); h = bars(-0.02, 1.75, 13, 2.0, 2, seed=8, kind=K_); bars(-1.62, -0.45, 3, 2.0, 15, seed=3, kind=K_); bars(1.62, -0.45, 4, 2.0, -14, seed=6, kind=K_); credit((0.02, -1.15, 0.63), 2.4, (-18, -2, 4), kind=K_); credit((0.05, 1.4, h + 0.42), 1.95, (-12, 7, -7), kind=K_)
        on(pre + '-s', one_, light, 3.2); on(pre + '-m', few, light, 4.8); on(pre + '-l', many, light, 6.2)

# ---------- the keys ----------
def keycaps():                                                                         # a glassy key with a lit edge, no heavy frame: violet (credits), pink (Platinum Credits), lime (free, money), dusk (not now, taken)
    wipe(); night(0.9, '#1a1040'); suns(0.9); area((-2, -8, 6), (0, 0, 0.3), (9, 0.8), '#ffffff', 380)
    def two(name, top, low, h, power):
        m = mat(name, low, 0.0, 0.14, coat=1.0); N, L = m.node_tree.nodes, m.node_tree.links; g = N.new('ShaderNodeNewGeometry'); x = N.new('ShaderNodeSeparateXYZ'); L.new(g.outputs['Position'], x.inputs[0]); q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; q.inputs[1].default_value = -h; q.inputs[2].default_value = h; L.new(x.outputs[2], q.inputs[0])
        c = N.new('ShaderNodeMix'); c.data_type = 'RGBA'; c.inputs[6].default_value = (*lin(low), 1); c.inputs[7].default_value = (*lin(top), 1); L.new(q.outputs[0], c.inputs[0]); b = N['Principled BSDF']; L.new(c.outputs[2], b.inputs['Base Color']); L.new(c.outputs[2], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = power; return m
    for name, top, low, lip, e in (('v', '#d79bff', '#8b2ff5', '#43109c', .34), ('p', '#ff9af0', '#d61fc4', '#7a0a78', .34), ('g', '#c8ff4a', '#35cf12', '#0f7410', .30), ('d', '#57476f', '#352947', '#1a1226', .12)):
        a, b, r = 60 / K, 22 / K, 0.34
        made = [prism(rrect(0, -0.015, a - 0.03, b - 0.045, r), (0.0, 0.5), mat('lip' + name, lip, 0.0, 0.22, coat=1.0, emit=lip, power=.25), 0.06, 4), dome(rrect(0, 0.045, a - 0.035, b - 0.115, r - 0.01, 16), -0.02, 0.30, two('f' + name, top, low, b - 0.14, e))]
        flat(120, 44, (0, 0), 4); shoot('cap-' + name, True)
        for o in made: bpy.data.objects.remove(o)

# ---------- the offer at the top: two Large Cases, one on the other, in front of a concrete wall with a flask sprayed on it ----------
def cases_only(l):                                                                     # a light that falls on the cases alone, so it leaves no spot of itself on the wall or the floor
    c = bpy.data.collections.get('cases') or bpy.data.collections.new('cases'); l.light_linking.receiver_collection = c; return c
def bare_top(r):                                                                       # its handle folded away, for another to stand on it. Returns how high its lid is
    lid = next(o for o in r.children_recursive if o.name.startswith('CaseLid')); lid.data = lid.data.copy(); bpy.context.view_layer.update(); M = lid.matrix_world; R_ = r.matrix_world.inverted() @ M
    bm = bmesh.new(); bm.from_mesh(lid.data); P = {v: R_ @ v.co for v in bm.verts}; far = max(abs(p.x) for p in P.values()) * 0.66; top = max(p.z for p in P.values() if abs(p.x) > far); z = max((M @ v.co).z for v, p in P.items() if abs(p.x) > far)
    bmesh.ops.delete(bm, geom=[v for v, p in P.items() if p.z > top + (top - min(q.z for q in P.values())) * 0.04], context='VERTS'); bm.to_mesh(lid.data); bm.free(); return z
def concrete_wall(Y, mask, sz, gx, gz, lit=0.10):                                               # concrete slabs at that depth, with something sprayed on them: its mask (tools/shop/floor_pack.py), how big and where
    m = mat('wall', '#3b3348', 0.0, 0.62, grain=0.25); N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']; b.inputs['Coat Weight'].default_value = 0.15
    tc = N.new('ShaderNodeTexCoord'); n = N.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 0.8; n.inputs['Detail'].default_value = 12; n.inputs['Roughness'].default_value = 0.68; L.new(tc.outputs['Object'], n.inputs['Vector'])
    r = N.new('ShaderNodeValToRGB'); L.new(n.outputs[0], r.inputs[0]); e = r.color_ramp.elements; e[0].position = 0.34; e[0].color = (*lin('#1d1726'), 1); e[1].position = 0.68; e[1].color = (*lin('#5b5069'), 1)
    im = bpy.data.images.load(os.path.join(OUT, mask)); t = N.new('ShaderNodeTexImage'); t.image = im; t.extension = 'CLIP'; mp = N.new('ShaderNodeMapping'); L.new(tc.outputs['Object'], mp.inputs[0]); sp = N.new('ShaderNodeSeparateXYZ'); L.new(mp.outputs[0], sp.inputs[0]); cb = N.new('ShaderNodeCombineXYZ'); L.new(sp.outputs[0], cb.inputs[0]); L.new(sp.outputs[2], cb.inputs[1]); L.new(cb.outputs[0], t.inputs[0])
    mp.inputs['Scale'].default_value = (1 / sz, 1, 1 / sz); mp.inputs['Location'].default_value = (0.5 - gx / sz, 0, 0.5 - gz / sz)
    ml = N.new('ShaderNodeMath'); ml.operation = 'MULTIPLY'; L.new(t.outputs['Alpha'], ml.inputs[0]); w = N.new('ShaderNodeMapRange'); w.inputs[1].default_value = 0.30; w.inputs[2].default_value = 0.52; w.inputs[3].default_value = 0.35; L.new(n.outputs[0], w.inputs[0]); L.new(w.outputs[0], ml.inputs[1])     # worn where the concrete is
    x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; L.new(ml.outputs[0], x.inputs[0]); L.new(r.outputs[0], x.inputs[6]); x.inputs[7].default_value = (*lin('#8a2be8'), 1); L.new(x.outputs[2], b.inputs['Base Color'])
    b.inputs['Emission Color'].default_value = (*lin('#7a22d8'), 1); q = N.new('ShaderNodeMath'); q.operation = 'MULTIPLY'; q.inputs[1].default_value = lit; L.new(ml.outputs[0], q.inputs[0]); L.new(q.outputs[0], b.inputs['Emission Strength'])
    for i in range(-3, 4):                                                             # its slabs, and the holes they were poured with
        for j in range(0, 3): box((i * 3.1 - 1.53, i * 3.1 + 1.53), (Y, Y + 0.4), (j * 2.55 + 0.02, j * 2.55 + 2.53), m, 0.03, 2); [lathe([(0.001, Y + 0.02), (0.05, Y + 0.02), (0.07, Y - 0.012)], mat('hole', '#0c0912', 0, 0.9), 20, (i * 3.1 + a, 0, j * 2.55 + c), 'Y') for a in (-1.1, 1.1) for c in (0.5, 2.05)]
    box((-20, 20), (Y + 0.2, Y + 0.5), (-1, 12), mat('gap', '#08060d', 0, 0.9), 0)
def tube(at, lean=0, size=1.0):                                                        # a neon tube on its bracket
    dark = mat('fix', '#17131f', 0.6, 0.4, wear=0.5)
    e = bpy.data.objects.new('tube', None); sc.collection.objects.link(e); ps = [lathe([(0.001, -1.05), (0.055, -1.05), (0.055, 1.05), (0.001, 1.05)], glow('neon', '#f3a8ff', 9), 32, (0, 0, 0), 'X')] + [box((s * 1.16 - 0.12, s * 1.16 + 0.12), (-0.10, 0.16), (-0.10, 0.10), dark, 0.03) for s in (-1, 1)] + [box((-1.2, 1.2), (0.10, 0.18), (-0.06, 0.06), dark, 0.02)]
    for o in ps: o.parent = e
    e.location = at; e.rotation_euler = (0, math.radians(lean), 0); e.scale.x = size
def wet_floor(Y):
    fl = mat('fl', '#17121f', 0.0, 0.20, grain=0.12); fl.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0.8
    return box((-30, 30), (-11, Y + 0.3), (-0.5, 0), fl, 0, name='ground')
def hero():
    wipe(); studio('#f3ecff', DUSK, 0.40, '#2a1740', '#5d3a8c', '#c9a6f0'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.30; Y = 4.6
    concrete_wall(Y, 'graffiti.png', 4.6, -1.25, 2.95); tube((-0.75, Y - 0.25, 5.15), -6)
    area((-0.75, Y - 0.35, 5.0), (-0.9, Y, 2.6), (2.2, 0.16), '#c64bff', 170, 170); area((-0.75, Y - 0.6, 5.0), (1.3, 0, 1.5), (2.2, 0.2), '#d55cff', 380)
    lo = case('toolbox', (2.02, -0.1, 0), 5.6, -15); z = bare_top(lo); hi = case('toolbox', (2.10, 0.0, z), 4.9, -7); C_ = None
    for l in (area((-2.4, -8.5, 6.4), (2.0, 0, 1.6), 2.6, '#fff4ee', 640), area((3.0, -10, 2.0), (2.0, 0, 1.6), 3.0, '#d9c4ff', 150), area((5.9, 2.2, 3.6), (2.1, 0, 1.6), (1.2, 4.6), '#e83cff', 1300), area((-1.9, 2.6, 2.2), (2.0, 0, 1.2), (1.0, 3.0), '#8c4dff', 420)): C_ = cases_only(l)
    for r in (lo, hi):
        for o in r.children_recursive:
            if o.type == 'MESH': C_.objects.link(o)
    area((3.2, 1.6, 4.5), (2.4, 0.4, 0), 1.2, '#e83cff', 190, 80)                          # the pool of it on the floor behind them
    g = wet_floor(Y); view(390, 330, 0.80, wide=8.4, eye=1.7); shoot('hero')
    for o in sc.objects:
        if o.type == 'MESH' and (o is g or o.matrix_world.translation.y > 2 or o.name.startswith(('box', 'lathe'))): o.visible_camera = False
    shoot('hero-o', True)

# ---------- the Market's pictures: art.py's scenes, in the Shop's light ----------
def market():
    global CYAN, AMBER, LIME, STEEL, night, bay; CYAN, AMBER, LIME = '#8d63ff', '#ff5ad2', '#c05cff'; n0, b0 = night, bay
    STEEL = lambda: (metal('steel', '#4c4166', 0.75, 0.30), metal('steel2', '#2c2440', 0.75, 0.32), mat('dark', '#0b0812', 0.5, 0.45))
    def night(power=1.0, low='#150d24'): studio('#f0e6ff', '#150d24', 0.7 * power, '#2c1547', '#5f3a94', '#ecd9ff'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.7
    def bay(c=VIOLET, y=8.0, z=4.4, r=3.4, **k): b0(VIOLET, y, z, r, wall_='#241a38', seam_='#5a1fa8', light=('#e9c2ff', '#8a2be0', '#12061f'), hot=min(1.0, k.get('hot', 3.0) * 0.5))
    for k, f in dict(night=night, bay=bay).items(): globals()[k] = f
    for f in ('p_skins', 'p_dances', 'p_songs', 'p_backgrounds', 'p_arenas', 'p_assets'): wipe(); globals()[f]()

for w_ in WHAT.split(','): globals()[w_]()
