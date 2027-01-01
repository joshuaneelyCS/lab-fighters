# The rendered parts of the Bad Pass's offer in the Shop (and of its own screen's key art): the vault with nobody in front of it, and what the
# pass pays, piled up: credits on the left, Platinum Credits on the right with a card of every rarity fanned out behind them.
#   CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1 Blender -b --factory-startup -P tools/bad_pass/offer_scene.py -- <source_assets/bad_pass/offer> <out dir> <vault,wide,piles,cards> [samples] [scale]
#   source_assets/bad_pass/offer: made by tools/bad_pass/offer.mjs, which goes first; tools/bad_pass/offer.py goes last. Headless.
import os, re, random as rd
HERE = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(HERE, 'screen.py')).read().rsplit("\n{'hero': hero", 1)[0].replace("os.path.dirname(os.path.abspath(__file__))", repr(HERE))
src = re.sub(r"\n    robot\([^\n]*", "", src).replace("shoot('hero')", "SHOT()")          # (its key art, without the three robots)
exec(src)
def SHOT():
    if WIDE: camera((2.9, -15.5, 4.2), (2.9, 0, 4.2), 1560, 956, fov=41.5, focus=15.6, fstop=1.1); shoot('wide')             # (the pass's own screen: the vault on the left, its wall going on to the right)
    else: camera((-1.1, -15.5, 4.2), (-1.1, 0, 4.2), 1200, 1020, fov=30.5, focus=15.6, fstop=1.1); shoot('vault')
WIDE = False
def vault(): hero()
def wide(): globals().update(WIDE=True); hero(); globals().update(WIDE=False)
def quad(path, w, at, turn):
    m = bpy.data.materials.new('img'); m.use_nodes = True; N, L, b = m.node_tree.nodes, m.node_tree.links, m.node_tree.nodes['Principled BSDF']; t = N.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(path); r = t.image.size[1] / t.image.size[0]
    L.new(t.outputs[0], b.inputs['Base Color']); L.new(t.outputs[0], b.inputs['Emission Color']); L.new(t.outputs[1], b.inputs['Alpha']); b.inputs['Emission Strength'].default_value = 0.75; b.inputs['Roughness'].default_value = 0.35
    me = bpy.data.meshes.new('q'); me.from_pydata([(-w / 2, 0, -w * r / 2), (w / 2, 0, -w * r / 2), (w / 2, 0, w * r / 2), (-w / 2, 0, w * r / 2)], [], [(0, 1, 2, 3)]); u = me.uv_layers.new(); [setattr(u.data[i], 'uv', c) for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)])]; me.materials.append(m)
    o = bpy.data.objects.new('q', me); sc.collection.objects.link(o); o.location = at; o.rotation_euler = [math.radians(t_) for t_ in turn]
def heap(kind, cx, seed, size, rows):                                                  # bars tipped out in a heap, most of them showing their face
    q = rd.Random(seed)
    for k, (n, y, z, wide) in enumerate(rows):
        for i in range(n):
            x = cx + (i - (n - 1) / 2) * wide / max(1, n - 1) + q.uniform(-.10, .10); credit((x, y + q.uniform(-.1, .1), z + q.uniform(-.07, .07)), size * q.uniform(.94, 1.06), (-52 + q.uniform(-14, 16), q.uniform(-13, 13), q.uniform(-24, 24)), kind=kind)
def piles():
    studio('#ffffff', '#2a1050', 1.05, '#2c1a58', '#6a3aa8', '#ffe9f6')
    heap('credit', -3.15, 3, 1.18, [(4, 1.0, 1.5, 2.5), (5, .45, 1.08, 3.3), (5, -.1, .66, 3.7), (5, -.7, .26, 4.1)]); heap('platinum', 3.2, 8, 1.18, [(3, .8, 1.34, 1.9), (4, .3, .98, 2.9), (5, -.15, .60, 3.6), (5, -.7, .24, 4.0)])
    shine((-5, -10, 9), (-3, 0, 1), (8, 3), '#fff4ee', 700); shine((6, -10, 3), (0, 0, 1), (5, 5), '#ffd8f0', 260); area((0, -9, 7), (0, 0, 1), 6, '#fff0f8', 330); area((-7, 3, 4), (-3, 0, 1), (2, 5), '#ff5ac8', 700); area((7, 3, 4), (3, 0, 1), (2, 5), '#35e8ff', 700)
    camera((0, -20, 4.6), (0, 0, 2.45), 1200, 700, fov=28.4); shoot('piles', True)
def cards():
    studio('#ffffff', '#2a1050', 1.05, '#2c1a58', '#6a3aa8', '#ffe9f6'); area((0, -9, 7), (0, 0, 1), 6, '#fff0f8', 500)
    for i, (r, x, z, t) in enumerate((('Standard', -1.62, -.42, -24), ('Variant', -.62, .06, -9), ('Prime', .52, .10, 7), ('Hyper', 1.56, -.34, 22))): quad(os.path.join(ART, 'card-%s.png' % r), 1.75, (x, -i * .08, z), (0, t, 0))
    camera((0, -20, 0), (0, 0, 0), 1200, 800, fov=16.5); shoot('cards', True)
for w_ in WHAT.split(','): [bpy.data.objects.remove(o) for o in list(sc.objects)]; CR.clear(); {'vault': vault, 'wide': wide, 'piles': piles, 'cards': cards}[w_]()
