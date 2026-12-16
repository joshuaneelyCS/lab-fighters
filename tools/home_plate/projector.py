# Home's name plate, 1: the projector on the left wall that throws it (media/plate/projector.webp, packed by plate.mjs).
#   /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/home_plate/projector.py -- out.png [samples]
# Headless, a few seconds. One unit is one of the plate's (a CSS pixel on a 393-wide phone). The picture's box on the plate is
# BODY in js/ui/plate.js: x -6..34, y -10..74, ten pixels to a unit. The device is turned to show its lens and seen a little from below.
import bpy, bmesh, math, sys
from mathutils import Vector, Matrix
arg = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
OUT = arg[0] if arg else '/tmp/projector.png'; SPP = int(arg[1]) if len(arg) > 1 else 256
X0, X1, Y0, Y1, PX = -6, 34, -10, 74, 10
LENS = (15.6, 31)                                       # where the middle of its lens is on the plate
YAW, PITCH = math.radians(36), math.radians(9)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'
cy = sc.cycles; cy.device = 'CPU'; cy.samples = SPP; cy.use_denoising = True; cy.max_bounces = 8; cy.sample_clamp_indirect = 8
sc.render.film_transparent = True; sc.render.resolution_x = (X1 - X0) * PX; sc.render.resolution_y = (Y1 - Y0) * PX
sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '16'
sc.view_settings.view_transform = 'Filmic'; sc.view_settings.look = 'High Contrast'; sc.view_settings.exposure = 0.55
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = 'ORTHO'; cam.data.ortho_scale = Y1 - Y0; cam.data.sensor_fit = 'VERTICAL'
cam.location = ((X0 + X1) / 2, -300, -(Y0 + Y1) / 2); cam.rotation_euler = (math.pi / 2, 0, 0); cam.data.clip_end = 900
# the device's own axes: x out of the lens, y away from you, z up
M = Matrix.Translation((LENS[0], 0, -LENS[1])) @ Matrix.Rotation(-PITCH, 4, 'X') @ Matrix.Rotation(-YAW, 4, 'Z')

def mat(name, col, rough, metal=1.0, emit=None, power=0, coat=0, bump=0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal; b.inputs['Coat Weight'].default_value = coat
    if emit: b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = power
    if bump:                                            # cast metal: a fine grain, and wear that changes how it shines
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 1.6; n.inputs['Detail'].default_value = 8
        g = nt.nodes.new('ShaderNodeTexNoise'); g.inputs['Scale'].default_value = .16; g.inputs['Detail'].default_value = 5
        co = nt.nodes.new('ShaderNodeTexCoord'); r = nt.nodes.new('ShaderNodeMapRange'); r.inputs['To Min'].default_value = rough - .04; r.inputs['To Max'].default_value = rough + .06; r.inputs['From Min'].default_value = .3; r.inputs['From Max'].default_value = .7
        bm = nt.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value = bump; bm.inputs['Distance'].default_value = .12
        be = nt.nodes.new('ShaderNodeBevel'); be.inputs['Radius'].default_value = .35; be.samples = 8
        for a, c in [(co.outputs['Object'], n.inputs['Vector']), (co.outputs['Object'], g.inputs['Vector']), (g.outputs['Fac'], r.inputs['Value']), (r.outputs['Result'], b.inputs['Roughness']), (n.outputs['Fac'], bm.inputs['Height']), (be.outputs['Normal'], bm.inputs['Normal']), (bm.outputs['Normal'], b.inputs['Normal'])]: nt.links.new(a, c)
    return m
BODY = mat('body', (.050, .054, .070), .36, 1, bump=.25); DARK = mat('dark', (.012, .014, .02), .5, .9, bump=.2); TRIM = mat('trim', (.115, .12, .15), .30, 1, bump=.12)
HOT = mat('hot', (.1, 0, .1), .2, 0, (1.0, .012, .62), 3.4); CORE = mat('core', (1, .6, 1), .2, 0, (1.0, .20, .86), 9); LED = mat('led', (0, .2, .25), .3, 0, (.02, .70, 1.0), 5)
GLASS = bpy.data.materials.new('glass'); GLASS.use_nodes = True
g = GLASS.node_tree.nodes['Principled BSDF']; g.inputs['Base Color'].default_value = (1, .72, 1, 1); g.inputs['Roughness'].default_value = .03; g.inputs['Transmission Weight'].default_value = 1; g.inputs['IOR'].default_value = 1.3

def solid(name, prof, y0, y1, m, bev=.5, seg=3):        # a profile in x, z pushed from y0 to y1
    bm = bmesh.new(); vs = [bm.verts.new((x, y0, z)) for x, z in prof]; f = bm.faces.new(vs)
    r = bmesh.ops.extrude_face_region(bm, geom=[f]); bmesh.ops.translate(bm, verts=[v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, y1 - y0, 0)); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); sc.collection.objects.link(o); o.matrix_world = M; me.materials.append(m)
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = seg; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(25); b.harden_normals = True
    for p in me.polygons: p.use_smooth = True
    return o
def box(name, x, y, z, m, bev=.3): return solid(name, [(x[0], z[0]), (x[1], z[0]), (x[1], z[1]), (x[0], z[1])], y[0], y[1], m, bev)
def cut(o, *cs):
    for c in cs:
        b = o.modifiers.new('cut', 'BOOLEAN'); b.object = c; b.operation = 'DIFFERENCE'; b.solver = 'EXACT'; c.hide_render = True
        while o.modifiers.find('b') >= 0 and o.modifiers.find('b') < len(o.modifiers) - 1: o.modifiers.move(o.modifiers.find('b'), len(o.modifiers) - 1)
def octo(h, w, c): return [(-w + c, -h), (w - c, -h), (w, -h + c), (w, h - c), (w - c, h), (-w + c, h), (-w, h - c), (-w, -h + c)]
def front(name, prof, x0, x1, m, bev=.4):               # a profile on the lens's face (y, z), from x0 to x1
    o = solid(name, prof, -x1, -x0, m, bev); o.matrix_world = M @ Matrix.Rotation(math.pi / 2, 4, 'Z'); return o   # (its y becomes -x)

# the housing: a long body with a stepped, chamfered nose
body = solid('body', [(-70, -25), (-9, -25), (-4, -20), (-4, 20), (-9, 25), (-70, 25)], -12.5, 12.5, BODY, 1.1, 4)
vents = [box(f'v{i}', (-34, -11), (-14, -11.2), (z - .9, z + .9), DARK, .25) for i, z in enumerate((-15, -11.2, -7.4, -3.6))]
cut(body, *vents, box('seam', (-9.4, -8.9), (-14, -11.9), (-40, 40), DARK, 0), box('slotT', (-30, -12), (-8, 8), (24.2, 30), DARK, .3), box('slotB', (-40, -12), (-7, 7), (-30, -24.1), DARK, .3))
for i, z in enumerate((-13.1, -9.3, -5.5)): box(f'fin{i}', (-33, -12), (-12.7, -11.4), (z - .45, z + .45), TRIM, .15)
box('plate', (-33, -12), (-13.1, -12.4), (2.5, 16.5), DARK, .5); box('stripe', (-31, -14), (-13.35, -13), (12.3, 13.3), LED, .2)
for x in (-31.6, -13.4):
    for z in (3.9, 15.1): front(f's{x}{z}', [(0, 0)] * 0 or [(.55 * math.cos(a * math.pi / 3), .55 * math.sin(a * math.pi / 3)) for a in range(6)], 0, .6, TRIM, .1).matrix_world = M @ Matrix.Translation((x, -13.0, z)) @ Matrix.Rotation(0, 4, 'Z')
# its face: a raised ring, a deep well, the lens at the bottom of it
ring = front('ring', octo(21, 9.6, 4), -5, 0, TRIM, .9); well = front('well', octo(16.6, 5.6, 2.6), -9, 3, DARK, 0); cut(ring, well); cut(body, front('well2', octo(16.6, 5.6, 2.6), -9, 3, DARK, 0))
front('floor', octo(17.4, 6.4, 2.4), -7.4, -6.6, DARK, .2)
inner = front('inner', octo(16.3, 5.3, 2.4), -6.6, -2.6, DARK, .4); cut(inner, front('iw', octo(14.7, 4.0, 1.8), -9, 2, DARK, 0))
front('hot', octo(14.6, 3.9, 1.8), -4.2, -3.3, HOT, .2); front('core', octo(12.4, 1.3, .9), -3.3, -2.8, CORE, .3)
front('glass', octo(16.2, 5.2, 2.4), -2.2, -1.5, GLASS, .5)
for y in (-7.4, 7.4):
    for z in (-15.5, 15.5):
        s = front(f'b{y}{z}', [(y + 1.0 * math.cos(a * math.pi / 3 + .3), z + 1.0 * math.sin(a * math.pi / 3 + .3)) for a in range(6)], -.2, .55, BODY, .2)
# the bracket that holds it to the wall
box('arm', (-70, -20), (-5, 5), (24, 29), BODY, .8); box('arm2', (-70, -24), (-4, 4), (-29, -24), BODY, .8)

# the room's light on it: cool from the window lights at the right, a soft one from above, a little warmth low down
def area(p, to, size, col, w):
    l = bpy.data.lights.new('a', 'AREA'); l.size = size; l.color = col; l.energy = w; o = bpy.data.objects.new('a', l); sc.collection.objects.link(o); o.location = p; o.rotation_euler = (Vector(to) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
T = (10, 0, -LENS[1])
area((90, -120, 50), T, 60, (.42, .86, 1), 900000); area((-30, -150, 70), T, 50, (.62, .78, 1), 640000); area((60, -40, -150), T, 50, (.95, .35, 1), 170000); area((-40, -90, -90), T, 40, (1, .62, .35), 90000)
area((70, 60, 40), T, 40, (.25, .9, 1), 420000)
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.03, .07, .10, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .9
sc.render.filepath = OUT; bpy.ops.render.render(write_still=True); print('done', OUT)
