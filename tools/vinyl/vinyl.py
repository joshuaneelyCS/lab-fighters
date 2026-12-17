# The songs' records (Customize, Music: js/ui/station.js, css/station.css), made from the owner's vinyl: their Meshy model, painted with
# their picture of it, leaning back and turned a little so you see it's a thing.
#   CYCLES_METAL_DISABLE_BINARY_ARCHIVES=1 Blender -b --factory-startup -P tools/vinyl/vinyl.py -- <source_assets/vinyl> <out dir> [samples] [size]
# Headless. It renders the record three times, its label blank, black and white: what the label does to the light is the same for any
# picture on it, so tools/vinyl/pack.py turns the three into one record with a window where its label is, the light still on it. A song's
# cover goes behind that window (where.json says where its corners are): a new cover needs no rendering.
import bpy, bmesh, sys, os, math, json
from mathutils import Vector
A = sys.argv[sys.argv.index('--') + 1:]; SRC, OUT = A[0], A[1]; SAMPLES = int(A[2]) if len(A) > 2 else 200; SIZE = int(A[3]) if len(A) > 3 else 1152
os.makedirs(OUT, exist_ok=True)
TURN, LEAN, FOV = 26, 13, 26                         # degrees: turned to the side, leaning back, the lens
R, LABEL, HOLE, FRONT = 25.0, 0.6535, 0.038, -2.05   # the model's: its radius, its label's and its hole's (of that), how far out its face is
PIC = dict(x=621.5, y=623.5, r=592.5, size=1254)     # the owner's picture: its middle and its radius

bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
bpy.ops.wm.stl_import(filepath=os.path.join(SRC, 'midnight-vinyl.stl')); o = bpy.context.object
for v in o.data.vertices: v.co.z -= 25
o.data.update(); bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))

# ---------- what it's made of ----------
m = bpy.data.materials.new('vinyl'); m.use_nodes = True; T = m.node_tree; N, L = T.nodes, T.links; N.clear()
def node(kind, at=None, **k):
    n = N.new(kind)
    for a, v in k.items(): setattr(n, a, v)
    return n
def math_(op, a, b=None):
    n = node('ShaderNodeMath', operation=op)
    for i, v in enumerate((a, b)):
        if v is None: continue
        if isinstance(v, (int, float)): n.inputs[i].default_value = v
        else: L.new(v, n.inputs[i])
    return n.outputs[0]
co = node('ShaderNodeTexCoord'); xyz = node('ShaderNodeSeparateXYZ'); L.new(co.outputs['Object'], xyz.inputs[0]); x, y, z = xyz.outputs
rad = math_('DIVIDE', math_('SQRT', math_('ADD', math_('MULTIPLY', x, x), math_('MULTIPLY', z, z))), R)
nrm = node('ShaderNodeSeparateXYZ'); L.new(co.outputs['Normal'], nrm.inputs[0]); face = math_('LESS_THAN', nrm.outputs[1], -0.35)
k = PIC['r'] / PIC['size'] / R
uv = node('ShaderNodeCombineXYZ'); L.new(math_('ADD', math_('MULTIPLY', x, k), PIC['x'] / PIC['size']), uv.inputs[0]); L.new(math_('ADD', math_('MULTIPLY', z, k), 1 - PIC['y'] / PIC['size']), uv.inputs[1])
im = node('ShaderNodeTexImage', interpolation='Cubic', extension='EXTEND'); im.image = bpy.data.images.load(os.path.join(SRC, 'picture.webp')); L.new(uv.outputs[0], im.inputs[0])
grooved = math_('MULTIPLY', face, math_('MULTIPLY', math_('GREATER_THAN', rad, LABEL), math_('LESS_THAN', rad, 0.975)))

# the grooves: the owner's picture (its light is painted in), and over that real light caught along them, as the model is turned
fine = node('ShaderNodeTexWave', wave_type='RINGS', rings_direction='Y', wave_profile='SIN'); fine.inputs['Scale'].default_value = 1.7; L.new(co.outputs['Object'], fine.inputs['Vector'])
bump = node('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.10; bump.inputs['Distance'].default_value = 0.2; L.new(math_('MULTIPLY', fine.outputs['Fac'], grooved), bump.inputs['Height'])
tan = node('ShaderNodeTangent', direction_type='RADIAL', axis='Y')
v = node('ShaderNodeBsdfPrincipled'); v.inputs['Base Color'].default_value = (0.006, 0.0065, 0.008, 1); v.inputs['Roughness'].default_value = 0.26; v.inputs['Specular IOR Level'].default_value = 0.30; v.inputs['Anisotropic'].default_value = 0.92; v.inputs['Coat Weight'].default_value = 0.10; v.inputs['Coat Roughness'].default_value = 0.12
L.new(bump.outputs[0], v.inputs['Normal']); L.new(tan.outputs[0], v.inputs['Tangent'])
own = node('ShaderNodeVectorMath', operation='SCALE'); L.new(im.outputs[0], own.inputs[0]); L.new(math_('MULTIPLY', grooved, 1.08), own.inputs['Scale'])
L.new(own.outputs[0], v.inputs['Emission Color']); v.inputs['Emission Strength'].default_value = 1
rim = node('ShaderNodeBsdfPrincipled'); rim.inputs['Base Color'].default_value = (0.008, 0.0085, 0.011, 1); rim.inputs['Roughness'].default_value = 0.22; rim.inputs['Coat Weight'].default_value = 0.6; rim.inputs['Coat Roughness'].default_value = 0.08
g1 = node('ShaderNodeMixShader'); L.new(grooved, g1.inputs[0]); L.new(rim.outputs[0], g1.inputs[1]); L.new(v.outputs[0], g1.inputs[2])
# the label: paper, a little satin. Its colour is the one thing that changes from picture to picture
paper = node('ShaderNodeBsdfPrincipled'); paper.inputs['Roughness'].default_value = 0.38; paper.inputs['Specular IOR Level'].default_value = 0.16
lab = math_('MULTIPLY', face, math_('LESS_THAN', rad, LABEL)); g2 = node('ShaderNodeMixShader'); L.new(lab, g2.inputs[0]); L.new(g1.outputs[0], g2.inputs[1]); L.new(paper.outputs[0], g2.inputs[2])
hole = node('ShaderNodeBsdfDiffuse'); hole.inputs[0].default_value = (0.0005, 0.0005, 0.0007, 1); g3 = node('ShaderNodeMixShader'); L.new(math_('MULTIPLY', face, math_('LESS_THAN', rad, HOLE)), g3.inputs[0]); L.new(g2.outputs[0], g3.inputs[1]); L.new(hole.outputs[0], g3.inputs[2])
out = node('ShaderNodeOutputMaterial'); L.new(g3.outputs[0], out.inputs[0]); o.data.materials.clear(); o.data.materials.append(m)

# ---------- how it stands, and the light ----------
# (seen from below its own middle and a little to the side: so it leans back, and you see its near edge)
d = Vector((math.sin(math.radians(TURN)) * math.cos(math.radians(LEAN)), -math.cos(math.radians(TURN)) * math.cos(math.radians(LEAN)), -math.sin(math.radians(LEAN))))
cam = bpy.data.cameras.new('c'); co_ = bpy.data.objects.new('c', cam); sc.collection.objects.link(co_); sc.camera = co_; cam.angle = math.radians(FOV); dist = 27.6 / math.tan(cam.angle / 2); cam.clip_end = 2000
co_.location = d * dist; co_.rotation_mode = 'QUATERNION'; co_.rotation_quaternion = (-d).to_track_quat('-Z', 'Y'); bpy.context.view_layer.update(); V = co_.matrix_world.to_3x3()
def lamp(at, size, col, power):                     # at: from where you stand (right, up, towards you)
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.color = col; l.energy = power * 1000; q = bpy.data.objects.new('l', l); sc.collection.objects.link(q)
    q.location = V @ Vector(at); q.rotation_mode = 'QUATERNION'; q.rotation_quaternion = (-q.location).to_track_quat('-Z', 'Y')
lamp((-34, 70, 60), (46, 22), (1, .97, .92), 42)    # the key, from above on the left: the streak over its grooves
lamp((60, 40, 46), (14, 60), (.86, .94, 1), 16)     # a fill, right
lamp((-20, -64, 8), (90, 10), (.45, .78, 1), 60)    # the console's blue on its near edge
lamp((70, 10, -30), (12, 80), (.6, .85, 1), 70); lamp((-70, 20, -24), (12, 80), (.75, .86, 1), 30)   # thin light round its sides, off the dark
w = bpy.data.worlds.new('w'); w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.36, .46, .62, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.16; sc.world = w

# ---------- the pictures ----------
sc.render.engine = 'CYCLES'; cy = sc.cycles; cy.samples = SAMPLES; cy.use_denoising = True; cy.max_bounces = 6
try:
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices(); [setattr(q, 'use', q.type == 'METAL') for q in p.devices]; cy.device = 'GPU'
except Exception as e: print('no GPU', e)
sc.render.resolution_x = sc.render.resolution_y = SIZE; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.color_depth = '8'
for name, c in (('blank', .0466), ('black', 0), ('white', .80)):   # (white paper gives back 80% of the light)
    paper.inputs['Base Color'].default_value = (c, c, c, 1); sc.render.filepath = os.path.join(OUT, name + '.png'); bpy.ops.render.render(write_still=True)
from bpy_extras.object_utils import world_to_camera_view as see
pt = lambda a, b: (lambda q: [q.x, 1 - q.y])(see(sc, co_, Vector((a, FRONT, b)))); s = R * LABEL
ring = [pt(R * math.cos(t), R * math.sin(t)) for t in [i * math.pi / 90 for i in range(180)]]
json.dump({'corners': [pt(-s, s), pt(s, s), pt(s, -s), pt(-s, -s)], 'mid': pt(0, 0), 'round': [min(p[0] for p in ring), min(p[1] for p in ring), max(p[0] for p in ring), max(p[1] for p in ring)]}, open(os.path.join(OUT, 'where.json'), 'w'))
