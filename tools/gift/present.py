# The present on Home (js/ui/gift.js), 1: the owner's Meshy "Neon Surprise" lit and rendered as it stands on the lab's floor, seen by
# the home painting's own camera (HOMEBOT's numbers in index.html). The file is an STL, which holds no colours, so it is painted here:
# its ribbon, hems and bow are told from the paper by where they are. A .blend or .glb with its own paint is used as it is.
#   Blender -b --factory-startup -P tools/gift/present.py -- <model.stl|.blend|.glb> <out folder> [samples] [colours]
# Headless, about a minute. It writes present.npy (RGBA, light not colour: premultiplied, linear) and floor_on / floor_off.npy, which
# tools/gift/pack.py makes into the game's pictures.
import bpy, sys, os, math, numpy as np, bmesh
from mathutils import Vector
a = sys.argv[sys.argv.index('--') + 1:]; SRC, OUT = a[0], a[1]; SPP = int(a[2]) if len(a) > 2 else 256; PAL = a[3] if len(a) > 3 else 'pink'
# ---------- the painting's camera, in its pixels and the robot's units; the present's spot on the floor ----------
F, CX, CY = 2024., 470., 583.6; FLOOR = -62.9                          # (the floor is 9.9 below the top of the platform it stands on)
SPOT = (785., 1240.); SIZE = .30; TURN = -27.                          # where the middle of its foot is, its scale, and how it is turned
BOX = (640, 990, 940, 1350); PX = 4                                    # the picture's box, and its pixels to one of the painting's
D = F * -FLOOR / (SPOT[1] - CY); AT = Vector(((SPOT[0] - CX) / F * D, D, FLOOR))
PALS = {'pink': ((1., .016, .22), (.66, .006, .22), (.006, .46, .78), (.02, .78, 1.)), 'violet': ((.20, .025, .72), (.07, .008, .34), (.90, .03, .36), (1., .09, .42)),
        'cyan': ((.010, .42, .62), (.004, .13, .30), (.86, .014, .34), (1., .06, .42)), 'lime': ((.16, .02, .60), (.05, .006, .28), (.30, .74, .02), (.52, 1., .05))}
PAPER, DEEP, RIB, NEON = PALS[PAL]

ext = SRC.lower().rsplit('.', 1)[-1]
if ext == 'blend':
    bpy.ops.wm.open_mainfile(filepath=SRC); sc = bpy.context.scene
    for o in [o for o in sc.objects if o.type != 'MESH']: bpy.data.objects.remove(o)
else:
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
    (bpy.ops.wm.stl_import if ext == 'stl' else bpy.ops.import_scene.gltf)(filepath=SRC)
o = max((o for o in sc.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = o.data
o.parent = None; me.transform(o.matrix_world); o.matrix_world.identity()
P = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); lo, hi = P.min(0), P.max(0); k = 50. / (hi[2] - lo[2])
P = (P - np.array([(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, lo[2]])) * k; me.vertices.foreach_set('co', P.ravel()); me.update()   # 50 tall, standing on 0
if ext == 'stl':
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(me); bm.free()
me.shade_smooth()
o.scale = (SIZE,) * 3; o.rotation_euler = (0, 0, math.radians(TURN)); o.location = AT

# ---------- paint ----------
if ext == 'stl':
    mat = bpy.data.materials.new('present'); mat.use_nodes = True; nt = mat.node_tree; N, Lk = nt.nodes, nt.links; bs = N['Principled BSDF']
    def new(t, **kw):
        n = N.new(t)
        for x, v in kw.items(): setattr(n, x, v)
        return n
    def put(n, i, v): Lk.new(v, n.inputs[i]) if isinstance(v, bpy.types.NodeSocket) else setattr(n.inputs[i], 'default_value', v)
    def M(op, x, y=0., c=False): n = new('ShaderNodeMath', operation=op, use_clamp=c); put(n, 0, x); put(n, 1, y); return n.outputs[0]
    def ss(x, e0, e1, y0=0., y1=1.):
        n = new('ShaderNodeMapRange', interpolation_type='SMOOTHSTEP'); put(n, 0, x)
        for i, v in enumerate((e0, e1, y0, y1)): put(n, i + 1, v)
        return n.outputs[0]
    def mix(f, x, y): n = new('ShaderNodeMix', data_type='RGBA'); put(n, 0, f); put(n, 6, x if isinstance(x, bpy.types.NodeSocket) else (*x, 1)); put(n, 7, y if isinstance(y, bpy.types.NodeSocket) else (*y, 1)); return n.outputs[2]
    def mixf(f, x, y): n = new('ShaderNodeMix', data_type='FLOAT'); put(n, 0, f); put(n, 2, x); put(n, 3, y); return n.outputs[0]
    xyz = new('ShaderNodeSeparateXYZ'); put(xyz, 0, new('ShaderNodeTexCoord').outputs['Object']); x, y, z = xyz.outputs; ax, ay = M('ABSOLUTE', x), M('ABSOLUTE', y)
    e = .05                                                            # the ribbon's straight edges: 5.22 from the middle front and back, 5.72 at the sides
    front, side = ss(ax, 5.22 + e, 5.22 - e), ss(ay, 5.72 + e, 5.72 - e)
    wall = M('GREATER_THAN', ay, 17.4), M('GREATER_THAN', ax, 19.6); top = M('GREATER_THAN', z, 33.2)   # (each strip only on its own two walls; both across the top)
    bow = ss(z, 34.6, 34.8)
    strip = M('MAXIMUM', M('MULTIPLY', front, M('MAXIMUM', wall[0], top)), M('MULTIPLY', side, M('MAXIMUM', wall[1], top))); rib = M('MAXIMUM', strip, bow)
    hem = lambda q, w: M('MULTIPLY', ss(q, w - .92, w - .72), ss(q, w + .02, w - .06))          # the hem outside its stitching: a line of neon
    hems = M('MULTIPLY', M('SUBTRACT', 1., bow), M('MAXIMUM', M('MULTIPLY', hem(ax, 5.2), M('MAXIMUM', wall[0], top)), M('MULTIPLY', hem(ay, 5.7), M('MAXIMUM', wall[1], top))))
    curv = new('ShaderNodeNewGeometry').outputs['Pointiness']; rim = M('MULTIPLY', bow, ss(curv, .515, .56))      # the bow's own edges
    glow = M('MAXIMUM', hems, rim)
    paper = mix(ss(z, 0., 36.), DEEP, PAPER); lid = ss(M('ADD', M('MULTIPLY', M('SUBTRACT', 1., curv), 1.), 0.), .5, .42); paper = mix(M('MULTIPLY', lid, .5), paper, tuple(min(1, c * 1.5 + .04) for c in PAPER))
    put(bs, 'Base Color', mix(rib, paper, RIB)); put(bs, 'Metallic', mixf(rib, .30, .25)); put(bs, 'Roughness', mixf(rib, .27, .30))
    put(bs, 'Coat Weight', mixf(rib, .8, .35)); put(bs, 'Coat Roughness', .08)
    put(bs, 'Emission Color', mix(rib, PAPER, NEON)); put(bs, 'Emission Strength', M('ADD', M('ADD', mixf(rib, .20, .16), M('MULTIPLY', bow, .03)), M('MULTIPLY', glow, 1.8)))
    put(bs, 'Subsurface Weight', 0.)
    me.materials.clear(); me.materials.append(mat)

# ---------- the lab's light ----------
w = bpy.data.worlds.new('lab'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.030, .075, .16, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .8
C = AT + Vector((0, 0, 7))
def light(pos, size, col, power):
    l = bpy.data.lights.new('l', 'AREA'); l.shape = 'RECTANGLE'; l.size, l.size_y = size; l.color = col; l.energy = power; n = bpy.data.objects.new('l', l); sc.collection.objects.link(n)
    n.location = C + Vector(pos); n.rotation_euler = (C - n.location).to_track_quat('-Z', 'Y').to_euler(); n.visible_camera = False; return n
light((-26, -38, 44), (26, 26), (1., .96, .95), 19000)                # the light your robot stands in, from in front and above
light((-44, 14, 12), (6, 40), (.10, .72, 1.), 9000)                  # the wall lights, left and right and behind
light((46, 22, 16), (6, 40), (.12, .70, 1.), 11000)
light((14, 48, 26), (30, 8), (.16, .62, 1.), 6000)
light((34, -22, 5), (5, 20), (1., .36, .08), 2600)                    # an orange lamp, low on the right
light((-8, -40, -3), (44, 5), (.72, .16, 1.), 3600)                   # the bottom bar's purple

# ---------- the floor: dark, polished, a little worn ----------
bpy.ops.mesh.primitive_plane_add(size=400, location=(AT.x, AT.y, FLOOR)); fl = bpy.context.object; fm = bpy.data.materials.new('floor'); fm.use_nodes = True; fb = fm.node_tree.nodes['Principled BSDF']
fb.inputs['Base Color'].default_value = (.045, .06, .10, 1); fb.inputs['Roughness'].default_value = .17; fb.inputs['Specular IOR Level'].default_value = .9; fl.data.materials.append(fm)

cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
W, H = BOX[2] - BOX[0], BOX[3] - BOX[1]; cd = cam.data; cd.sensor_fit = 'HORIZONTAL'; cd.angle = 2 * math.atan(W / 2 / F); cam.rotation_euler = (math.pi / 2, 0, 0); cd.clip_end = 900
cd.shift_x = ((BOX[0] + BOX[2]) / 2 - CX) / W; cd.shift_y = -((BOX[1] + BOX[3]) / 2 - CY) / W
r = sc.render; r.engine = 'CYCLES'; r.resolution_x, r.resolution_y, r.resolution_percentage = W * PX, H * PX, 100; r.film_transparent = True
pf = bpy.context.preferences.addons['cycles'].preferences; pf.compute_device_type = 'METAL'; pf.get_devices()
for d in pf.devices: d.use = True
cy = sc.cycles; cy.device = 'GPU'; cy.samples = SPP; cy.use_denoising = True; cy.sample_clamp_indirect = 8
r.image_settings.file_format = 'OPEN_EXR'; r.image_settings.color_depth = '32'; r.image_settings.color_mode = 'RGBA'
def shot(name):
    r.filepath = os.path.join(OUT, name + '.exr'); bpy.ops.render.render(write_still=True)
    im = bpy.data.images.load(r.filepath); im.colorspace_settings.name = 'Non-Color'; p = np.empty(W * PX * H * PX * 4, np.float32); im.pixels.foreach_get(p); np.save(os.path.join(OUT, name + '.npy'), p.reshape(H * PX, W * PX, 4)[::-1]); os.remove(r.filepath)
fl.visible_camera = False; shot('present')
fl.visible_camera = True; o.visible_camera = False; shot('floor_on')
o.hide_render = True; shot('floor_off')
print('SPOT depth', round(D, 1), 'units to a painting pixel', round(D / F, 4))
