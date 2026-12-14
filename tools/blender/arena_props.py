# The modular arena's lab props, modelled here so they can be made again: each is written as a GLB that then goes through the
# arena's import pipeline like any Meshy or Blender model would (tools/arena-kit/import.mjs measures it, scales it to its size,
# checks it against the phone's budgets and writes its metadata; tools/arena-kit/pack.mjs packs it for the game).
#
#   Blender -b --factory-startup --python tools/blender/arena_props.py -- <out dir> [bottle-rack lab-console chem-drum gas-cylinders beacon-pole]
#
# Runs in the background (no window). Follows ARENA_ASSET_GUIDE.md: modelled in metres at about real size (the importer scales
# each to its size in board units anyway), Blender's Z up, its front toward Blender's -Y (the Front view; it becomes glTF's +Z,
# toward the camera in the arena), flat-shaded low-poly shapes with plain PBR colours, a few small pictures (the console's screen,
# the drum's hazard band), lamps and screens glowing (emission). Some are left with their origin away from their foot on purpose:
# the importer puts every model's pivot at the middle of its foot. The beacon's reflector turns in a looping action called Spin.
import bpy, sys, os, math
import numpy as np

argv = sys.argv[sys.argv.index("--") + 1:]
OUT = argv[0]
WANT = argv[1:] or ['bottle-rack', 'lab-console', 'chem-drum', 'gas-cylinders', 'beacon-pole']
os.makedirs(OUT, exist_ok=True)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def mat(name, col, rough=0.5, metal=0.0, emit=None, k=0.0, img=None):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if img is not None:
        t = m.node_tree.nodes.new('ShaderNodeTexImage'); t.image = img
        m.node_tree.links.new(t.outputs['Color'], b.inputs['Base Color'])
        if emit is not None:
            m.node_tree.links.new(t.outputs['Color'], b.inputs['Emission Color'])
    if emit is not None:
        if img is None:
            b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = k
    return m


def srgb(h):                          # '#rrggbb' to the linear colour Blender wants
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c)


def finish(o, m, bevel=0.0):
    o.data.materials.append(m)
    if bevel:
        mod = o.modifiers.new('bevel', 'BEVEL'); mod.width = bevel; mod.segments = 1
    for p in o.data.polygons:
        p.use_smooth = False
    return o


def box(name, size, at, m, bevel=0.004, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=at, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    return finish(o, m, bevel)


def cyl(name, r, h, at, m, n=20, rot=(0, 0, 0), smooth=True):
    bpy.ops.mesh.primitive_cylinder_add(vertices=n, radius=r, depth=h, location=at, rotation=rot)
    o = bpy.context.object; o.name = name
    finish(o, m)
    if smooth:
        for p in o.data.polygons:
            p.use_smooth = len(p.vertices) == 4
    return o


def sphere(name, r, at, m, seg=16, ring=8, half=False):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=ring, radius=r, location=at)
    o = bpy.context.object; o.name = name
    if half:                          # the top half only (a dome)
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='DESELECT'); bpy.ops.object.mode_set(mode='OBJECT')
        for v in o.data.vertices:
            v.select = v.co.z < -1e-4
        bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.delete(type='VERT'); bpy.ops.object.mode_set(mode='OBJECT')
    finish(o, m)
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def torus(name, R, r, at, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=20, minor_segments=6, location=at, rotation=rot)
    o = bpy.context.object; o.name = name
    finish(o, m)
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def image(name, w, h, px):            # a picture from an (h, w, 4) array of 0-1 values, packed into the file
    im = bpy.data.images.new(name, w, h, alpha=False)
    im.pixels = px[::-1].reshape(-1).tolist()   # (Blender's rows go bottom up)
    im.pack()
    return im


def export(name, objs, origin=None):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    path = os.path.join(OUT, name + '.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
                              export_animations=True, export_image_format='AUTO', export_materials='EXPORT')
    print('wrote', path, os.path.getsize(path), 'bytes')


def bottle_rack():                    # three big reagent bottles (blue, green, white) in a steel rack, as in the painted lab
    reset()
    steel = mat('steel', srgb('#59636e'), 0.35, 0.8)
    o = [box('base', (0.62, 0.22, 0.03), (0, 0, 0.015), steel)]
    for x in (-0.3, 0.3):
        o.append(box('upright', (0.025, 0.2, 0.42), (x, 0, 0.21), steel))
    o.append(box('rail', (0.62, 0.02, 0.02), (0, -0.09, 0.3), steel))
    o.append(box('lip', (0.62, 0.02, 0.05), (0, -0.1, 0.06), steel))
    for i, (x, h) in enumerate([(-0.19, '#2f8dff'), (0, '#46d63a'), (0.19, '#dfe6ee')]):
        glass = mat('bottle%d' % i, srgb(h), 0.12, 0.0, emit=srgb(h), k=0.6 if i < 2 else 0.15)
        o.append(cyl('bottle%d' % i, 0.075, 0.3, (x, 0, 0.18), glass))
        o.append(sphere('shoulder%d' % i, 0.075, (x, 0, 0.33), glass, half=True))
        o.append(cyl('cap%d' % i, 0.035, 0.07, (x, 0, 0.42), mat('cap%d' % i, srgb('#e9edf2' if i < 2 else '#3b434d'), 0.4)))
    export('bottle-rack', o)


def lab_console():                    # a monitor console: a sloped desk with three lit buttons and a screen showing a wave
    reset()
    body = mat('body', srgb('#c9d0d8'), 0.55, 0.1)
    dark = mat('dark', srgb('#2b323b'), 0.4, 0.5)
    w, h = 256, 96
    px = np.zeros((h, w, 4)); px[..., :3] = (0.01, 0.05, 0.06); px[..., 3] = 1
    for x in range(w):                 # a glowing cyan wave across it
        y = int(h / 2 + math.sin(x / w * math.pi * 6) * h * 0.26 * (0.6 + 0.4 * math.sin(x / 19)))
        for d in range(-2, 3):
            if 0 <= y + d < h:
                px[y + d, x, :3] = (0.1, 0.95, 0.95) if abs(d) < 2 else (0.03, 0.4, 0.42)
    screen = mat('screen', (1, 1, 1), 0.3, 0.0, emit=(1, 1, 1), k=1.4, img=image('wave', w, h, px))
    o = [box('desk', (0.7, 0.3, 0.2), (0, 0, 0.1), body),
         box('panel', (0.7, 0.2, 0.04), (0, -0.07, 0.235), body, rot=(math.radians(-22), 0, 0)),
         box('monitor', (0.44, 0.06, 0.26), (0, 0.09, 0.44), dark),
         box('stand', (0.06, 0.04, 0.12), (0, 0.1, 0.27), dark)]
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0.058, 0.44), rotation=(math.radians(90), 0, 0))
    s = bpy.context.object; s.name = 'screen'; s.scale = (0.4, 0.22, 1); bpy.ops.object.transform_apply(scale=True)
    s.data.materials.append(screen); o.append(s)
    for x, c in ((-0.16, '#ff8a1f'), (0, '#a35bff'), (0.16, '#52e13a')):
        o.append(cyl('button', 0.03, 0.03, (x, -0.085, 0.255), mat('btn' + c, srgb(c), 0.3, 0.0, emit=srgb(c), k=2.5), n=14, rot=(math.radians(-22), 0, 0)))
    export('lab-console', o)


def chem_drum():                      # a yellow chemical drum with ribs and a hazard band (its origin left at its middle)
    reset()
    paint = mat('paint', srgb('#f2b51b'), 0.45, 0.15)
    w, h = 256, 32
    px = np.zeros((h, w, 4)); px[..., 3] = 1
    for y in range(h):
        for x in range(w):
            px[y, x, :3] = (0.02, 0.02, 0.02) if ((x + y) // 16) % 2 else srgb('#f2b51b')
    band = mat('band', (1, 1, 1), 0.5, 0.1, img=image('hazard', w, h, px))
    o = [cyl('drum', 0.28, 0.88, (0, 0, 0), paint, n=24)]
    o.append(cyl('band', 0.284, 0.16, (0, 0, 0.05), band, n=24))
    for z in (-0.3, 0.3):
        o.append(torus('rib', 0.282, 0.012, (0, 0, z), paint))
    o.append(cyl('lid', 0.25, 0.02, (0, 0, 0.445), mat('lid', srgb('#b9851a'), 0.4, 0.3), n=24))
    o.append(cyl('bung', 0.04, 0.03, (0.13, 0.05, 0.46), mat('bung', srgb('#2b323b'), 0.4, 0.4), n=12))
    export('chem-drum', o)


def gas_cylinders():                  # two tall gas cylinders (green and white tops) chained to a stand
    reset()
    steel = mat('steel', srgb('#59636e'), 0.35, 0.8)
    brass = mat('brass', srgb('#c99a3a'), 0.3, 0.9)
    o = [box('stand', (0.5, 0.26, 0.03), (0, 0, 0.015), steel)]
    for x, top in ((-0.12, '#3ccf5a'), (0.12, '#eef2f6')):
        body = mat('gas' + top, srgb('#7f8c99'), 0.35, 0.6)
        o.append(cyl('cyl', 0.11, 1.0, (x, 0, 0.53), body, n=20))
        o.append(sphere('dome', 0.11, (x, 0, 1.03), mat('top' + top, srgb(top), 0.35, 0.2), half=True))
        o.append(cyl('valve', 0.025, 0.1, (x, 0, 1.17), brass, n=10))
        o.append(torus('wheel', 0.04, 0.008, (x, 0, 1.22), brass))
    o.append(torus('chain', 0.3, 0.01, (0, 0, 0.75), steel, rot=(0, 0, 0)))
    o[-1].scale = (1, 0.5, 1)
    export('gas-cylinders', o)


def beacon_pole():                    # a warning beacon on a pole; its reflector turns (the action Spin, one turn a second)
    reset()
    steel = mat('steel', srgb('#3b434d'), 0.4, 0.7)
    o = [cyl('foot', 0.12, 0.03, (0, 0, 0.015), steel, n=16), cyl('pole', 0.018, 0.9, (0, 0, 0.47), steel, n=10),
         cyl('cap', 0.07, 0.05, (0, 0, 0.94), steel, n=16)]
    dome = mat('dome', srgb('#ff8a1f'), 0.2, 0.0, emit=srgb('#ff8a1f'), k=1.6)
    o.append(sphere('dome', 0.065, (0, 0, 0.965), dome, half=True))
    r = box('Reflector', (0.1, 0.012, 0.05), (0, 0, 0.995), mat('mirror', srgb('#ffe2a8'), 0.1, 1.0, emit=srgb('#ffb347'), k=3.0), bevel=0)
    o.append(r)
    r.rotation_mode = 'XYZ'
    act = bpy.data.actions.new('Spin')
    r.animation_data_create(); r.animation_data.action = act
    for f, a in ((1, 0), (25, math.pi), (49, 2 * math.pi)):
        r.rotation_euler = (0, 0, a); r.keyframe_insert('rotation_euler', index=2, frame=f)
    for fc in act.fcurves:
        for k in fc.keyframe_points:
            k.interpolation = 'LINEAR'
    bpy.context.scene.frame_start, bpy.context.scene.frame_end = 1, 49
    bpy.context.scene.render.fps = 48
    export('beacon-pole', o)


MAKE = {'bottle-rack': bottle_rack, 'lab-console': lab_console, 'chem-drum': chem_drum, 'gas-cylinders': gas_cylinders, 'beacon-pole': beacon_pole}
for n in WANT:
    MAKE[n]()
