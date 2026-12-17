# The specimen cases as light 3D models, for the case that opens on screen (tools/arena3d/kit.mjs): the lid and the body apart, each a few
# thousand triangles, everything the full models have (their paint, seams, latches, emblem, light) baked onto one sheet.
#   Blender -b --factory-startup --disable-autoexec <case>.blend --python tools/blender/case_glb.py -- <out dir> [tris of each part]
# <case>.blend: tools/blender/lab_kit_case.py or lab_box.py with `model`. Writes <case>.glb, its hinge in the node LidHinge.
# Then node tools/arena3d/embed.mjs --cases packs the three into js/case-models.js. In the background (no window).
import bpy, bmesh, math, os, sys
from mathutils import Matrix, Vector
A = sys.argv[sys.argv.index('--') + 1:]; OUT = A[0]; TRIS = int(A[1]) if len(A) > 1 else 7000
KIND = os.path.splitext(os.path.basename(bpy.data.filepath))[0]; SIZE = 2048; os.makedirs(OUT, exist_ok=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 8; sc.cycles.use_denoising = False
try:
    P = bpy.context.preferences.addons['cycles'].preferences; P.compute_device_type = 'METAL'; P.get_devices()
    for d in P.devices: d.use = True
    sc.cycles.device = 'GPU'
except Exception: pass
root = bpy.data.objects['CaseRoot']; pivot = bpy.data.objects['LidHinge']; pivot.rotation_euler = (0, 0, 0); bpy.context.view_layer.update()
def pick(*os_): bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in os_]; bpy.context.view_layer.objects.active = os_[0]
def join(objs, name):                                                                 # the full part, as one mesh in the world's own place
    new = []
    dg = bpy.context.evaluated_depsgraph_get()
    for o in objs:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg), preserve_all_data_layers=True, depsgraph=dg); n = bpy.data.objects.new(name, me); sc.collection.objects.link(n); me.transform(o.matrix_world); new.append(n)
    pick(*new); bpy.ops.object.join(); return bpy.context.object
body = join([o for o in root.children if o.type == 'MESH'], 'hiBody'); lid = join([o for o in pivot.children if o.type == 'MESH'], 'hiLid'); hinge = pivot.matrix_world.translation.copy()
for o in list(bpy.data.objects):
    if o not in (body, lid): bpy.data.objects.remove(o)
# what is baked, each from the materials themselves: their colour, their own light, and how rough and how metal they are
def feeds(mode):
    back = []
    for m in {m for o in (body, lid) for m in o.data.materials if m}:
        nt = m.node_tree; b = next((n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'), None); out = next(n for n in nt.nodes if n.type == 'OUTPUT_MATERIAL'); was = out.inputs[0].links[0].from_socket; e = nt.nodes.new('ShaderNodeEmission')
        def put(src, to):
            if src.links: nt.links.new(src.links[0].from_socket, to)
            else: v = src.default_value; to.default_value = v if hasattr(v, '__len__') else (v, v, v, 1)
        if mode == 'col': put(b.inputs['Base Color'], e.inputs[0])
        elif mode == 'glow': put(b.inputs['Emission Color'], e.inputs[0]); k = b.inputs['Emission Strength'].default_value; e.inputs[1].default_value = min(1.0, k) if m.name.split('.')[0] != 'Core' else 1.0
        else:
            c = nt.nodes.new('ShaderNodeCombineColor'); c.inputs[0].default_value = 1
            for i, n in ((1, 'Roughness'), (2, 'Metallic')):
                s = b.inputs[n]
                if s.links: nt.links.new(s.links[0].from_socket, c.inputs[i])
                else: c.inputs[i].default_value = s.default_value
            nt.links.new(c.outputs[0], e.inputs[0])
        nt.links.new(e.outputs[0], out.inputs[0]); back.append((nt, out, was))
    return back
# the light parts: cut down, then laid out together on one sheet
lo = []
for hi, name in ((body, 'body'), (lid, 'lid')):
    o = hi.copy(); o.data = hi.data.copy(); o.name = name; sc.collection.objects.link(o); pick(o)
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.to_mesh(o.data); bm.free()
    n = len(o.data.polygons); d = o.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, TRIS / n); d.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d'); o.data.materials.clear()
    while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
    o.data.uv_layers.new(name='UVMap'); o.data.attributes.remove(o.data.attributes['custom_normal']) if 'custom_normal' in o.data.attributes else None
    for p in o.data.polygons: p.use_smooth = True
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(40)); print(KIND, name, n, '->', len(o.data.polygons)); lo.append(o)
pick(*lo); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.0025, area_weight=0.3, correct_aspect=True, scale_to_bounds=False); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(margin=0.003, rotate=True); bpy.ops.object.mode_set(mode='OBJECT')
mat = bpy.data.materials.new('case'); mat.use_nodes = True; N, L = mat.node_tree.nodes, mat.node_tree.links; b = N['Principled BSDF']; tex = {}
for o in lo: o.data.materials.append(mat)
for k in ('col', 'orm', 'glow', 'nrm'):
    im = bpy.data.images.new('case_' + k, SIZE, SIZE, alpha=False); im.colorspace_settings.name = 'sRGB' if k in ('col', 'glow') else 'Non-Color'; t = N.new('ShaderNodeTexImage'); t.image = im; tex[k] = t
def bake(k, kind):
    N.active = tex[k]; [setattr(n, 'select', n == tex[k]) for n in N]
    for i, (hi, o) in enumerate(zip((body, lid), lo)):
        pick(o, hi); bpy.context.view_layer.objects.active = o; other = (lid, body)[i]; other.hide_render = True; hi.hide_render = False; lo[1 - i].hide_render = True; o.hide_render = False
        bpy.ops.object.bake(type=kind, use_selected_to_active=True, cage_extrusion=0.006, max_ray_distance=0.014, margin=6, use_clear=i == 0, normal_space='TANGENT')
for k in ('col', 'glow', 'orm'):
    back = feeds(k); bake(k, 'EMIT'); [nt.links.new(was, out.inputs[0]) for nt, out, was in back]
sc.cycles.samples = 16; bake('nrm', 'NORMAL')
for k, s in (('col', 1024), ('orm', 512), ('glow', 512), ('nrm', 1024)): im = tex[k].image; im.scale(s, s); im.pack()
L.new(tex['col'].outputs[0], b.inputs['Base Color']); L.new(tex['glow'].outputs[0], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = 1.0
sep = N.new('ShaderNodeSeparateColor'); L.new(tex['orm'].outputs[0], sep.inputs[0]); L.new(sep.outputs[1], b.inputs['Roughness']); L.new(sep.outputs[2], b.inputs['Metallic']); nm = N.new('ShaderNodeNormalMap'); L.new(tex['nrm'].outputs[0], nm.inputs['Color']); L.new(nm.outputs[0], b.inputs['Normal'])
for o in (body, lid): bpy.data.objects.remove(o)
r = bpy.data.objects.new('CaseRoot', None); sc.collection.objects.link(r); p = bpy.data.objects.new('LidHinge', None); sc.collection.objects.link(p); p.parent = r; p.location = hinge
lo[0].parent = r; lo[1].data.transform(Matrix.Translation(-hinge)); lo[1].parent = p
f = os.path.join(OUT, KIND + '.glb'); bpy.ops.export_scene.gltf(filepath=f, export_format='GLB', export_image_format='WEBP', export_image_quality=82, export_yup=True, export_animations=False, export_tangents=False)
print('CASE', KIND, 'hinge', tuple(round(v, 4) for v in hinge), os.path.getsize(f) // 1024, 'KB')
