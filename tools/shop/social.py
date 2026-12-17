# The Social tab's things on the owner's concrete floor (js/ui/social.js, css/social.css): every colour of robot standing up, the two
# ways into a friendly match, and the wall behind you at the top. They are lit and taken just as the Shop's (tools/shop/floor.py).
#   CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1 Blender -b --factory-startup -P tools/shop/social.py -- <source_assets/shop/robots> <out dir> <what> [samples] [scale]
#   what: robots, duel, practice, top (several, with commas; ONLY=red,blue keeps robots to those)
# The robots themselves are then drawn again by the game, tools/shop/bots.mjs (here they are only for what the floor shows of them).
# tools/shop/floor_pack.py puts them together, to media/social; its 'halo' (the ring sprayed on the wall) comes before 'top'.
import os
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'floor.py')).read().rsplit('\nfor w_ in WHAT', 1)[0])

def robots():                                                                          # 120 by 180, its feet 86% of the way down
    only = os.environ.get('ONLY'); only = only and only.split(',')
    for k, col, fin in SKINS:
        if only and k not in only: continue
        wipe(); dusk(1.0, 1.2, key=1.35); g = ground(); robot('stand', col, fin, (0, 0, 0), 18, 0.1); view(120, 180, 0.86, wide=4.2, eye=2.2); take('stand-' + k, 'st', g)
def duel():                                                                            # two robots, and what is between them
    wipe(); dusk(0.85, 1.0, 1.5); z = glow('zap', '#efe2ff', 30)
    robot('fists', '#f2f6f7', 'plastic', (-1.85, 0, 0), 62, 0.092); robot('fists', '#ff3b33', 'plastic', (1.85, 0, 0), -62, 0.092)
    Z = arc((0.1, -0.2, 6.3), (-0.05, -0.2, 0.02), z, 0.034, 0.55, 11, 6, 6) + arc((-0.2, 0, 6.2), (0.16, 0, 0.02), z, 0.013, 0.7, 23, 6, 3)
    area((0, -0.5, 3), (-3, 0, 2.6), (0.5, 4.4), '#c08bff', 240); area((0, -0.5, 3), (3, 0, 2.6), (0.5, 4.4), '#c08bff', 240); g = ground(); view(180, 168, 0.82, wide=7.2, eye=2.2); take('duel', 'du', g)
    for o in sc.objects: o.hide_render = o not in Z and o.type != 'CAMERA'                  # the bolt again, alone: its glow is made from it
    shoot('duel-z', True)
def practice():
    wipe(); dusk(1.0, 1.1, 1.5, key=1.25); glb('dummy', (1.75, 0.5, 0), 4.9, 168); robot('ready', '#f2f6f7', 'plastic', (-1.95, -0.2, 0), 40, 0.092); glb('star', (0.2, -1.4, 3.0), 1.2, 16, (68, 26)); g = ground(); view(180, 168, 0.82, wide=7.2, eye=2.2); take('practice', 'du', g)
def top():                                                                             # the Shop's wall: a ring sprayed where you stand, and a tube over your name
    wipe(); studio('#f3ecff', DUSK, 0.40, '#2a1740', '#5d3a8c', '#c9a6f0'); sc.world.node_tree.nodes['Background'].inputs[1].default_value = 0.30; Y = 4.6
    concrete_wall(Y, 'halo.png', 5.5, -3.0, 3.12, 0.22); tube((2.25, Y - 0.25, 5.15), 3, 1.15)
    area((2.25, Y - 0.35, 5.0), (2.0, Y, 2.4), (2.4, 0.16), '#c64bff', 150, 170); area((2.25, Y - 0.6, 5.0), (-2.2, 0, 1.0), (2.4, 0.2), '#d55cff', 420); area((-2.2, 2.0, 4.5), (-2.2, 0.6, 0), 1.2, '#e83cff', 170, 80)
    wet_floor(Y); view(390, 330, 0.90, wide=8.4, eye=1.7); shoot('top')

for w_ in WHAT.split(','): globals()[w_]()
