# The Punk's guitar (js/cine-wins.js): the owner's Meshy "Crimson Electric Guitar" made light enough for a phone. Blender, no window:
#   /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --disable-autoexec <guitar.blend> --python tools/cine/guitar.py -- <out dir> [triangles]
# then python3 tools/cine/props_pack.py guitar <out dir> puts it where the game looks. Writes guitar.json (its points as they are in the .blend: neck up +z, strings toward -y),
# col.png, nrm.png and mat.png (red: how rough, green: how much metal), and front.png, back.png: the light one, to compare with the owner's.
import bpy, json, math, os, sys
import numpy as np
from mathutils import Vector
A = sys.argv[sys.argv.index('--') + 1:]; OUT = A[0]; TRIS = int(A[1]) if len(A) > 1 else 16000; os.makedirs(OUT, exist_ok=True)
sc = bpy.context.scene; hi = next(o for o in bpy.data.objects if o.type == 'MESH')
for o in list(bpy.data.objects):
    if o is not hi: bpy.data.objects.remove(o)
bpy.context.view_layer.objects.active = hi; hi.select_set(True)
# the whole one stays, to take the way its surface faces from
lo = hi.copy(); lo.data = hi.data.copy(); sc.collection.objects.link(lo); bpy.context.view_layer.objects.active = lo; hi.select_set(False); lo.select_set(True)
if lo.data.has_custom_normals: bpy.ops.mesh.customdata_custom_splitnormals_clear()
m = lo.modifiers.new('d', 'DECIMATE'); m.ratio = TRIS / len(lo.data.polygons); m.use_collapse_triangulate = True; bpy.ops.object.modifier_apply(modifier='d')
bpy.ops.object.shade_smooth()
t = lo.modifiers.new('n', 'DATA_TRANSFER'); t.object = hi; t.use_loop_data = True; t.data_types_loops = {'CUSTOM_NORMAL'}; t.loop_mapping = 'POLYINTERP_NEAREST'; bpy.ops.object.modifier_apply(modifier='n')
me = lo.data; me.calc_loop_triangles(); uv = me.uv_layers.active.data; no = me.corner_normals
P, N, T, I, seen = [], [], [], [], {}
for tri in me.loop_triangles:
    q = []
    for l in tri.loops:
        v = me.loops[l].vertex_index; n = no[l].vector; u = uv[l].uv; k = (v, round(u[0], 4), round(u[1], 4), round(n[0], 1), round(n[1], 1), round(n[2], 1))
        if k not in seen: seen[k] = len(P); P.append([round(c, 5) for c in me.vertices[v].co]); N.append([round(c, 3) for c in n]); T.append([round(u[0], 5), round(1 - u[1], 5)])
        q.append(seen[k])
    I.append(q)
json.dump({'p': P, 'n': N, 'uv': T, 't': I}, open(os.path.join(OUT, 'guitar.json'), 'w')); print('GUITAR', len(I), 'triangles', len(P), 'points')
im = {l.to_socket.name: l.from_node.image for l in hi.data.materials[0].node_tree.links if l.from_node.type == 'TEX_IMAGE'}
def px(i): a = np.empty(i.size[0] * i.size[1] * 4, np.float32); i.pixels.foreach_get(a); return a.reshape(i.size[1], i.size[0], 4)
def save(a, name): i = bpy.data.images.new(name, a.shape[1], a.shape[0]); i.colorspace_settings.name = 'Non-Color'; i.pixels.foreach_set(a.astype(np.float32).ravel()); i.filepath_raw = os.path.join(OUT, name + '.png'); i.file_format = 'PNG'; i.save()
for i in im.values(): i.colorspace_settings.name = 'Non-Color'      # (as they are: no colours changed on the way)
save(px(im['Base Color']), 'col'); o = px(next(l.from_node.image for l in hi.data.materials[0].node_tree.links if l.to_node.type == 'SEPARATE_COLOR')); m2 = o.copy(); m2[..., 0] = o[..., 1]; m2[..., 1] = o[..., 2]; m2[..., 2] = 0; m2[..., 3] = 1; save(m2, 'mat')
save(px(next(l.from_node.image for l in hi.data.materials[0].node_tree.links if l.to_node.type == 'NORMAL_MAP')), 'nrm')
im['Base Color'].colorspace_settings.name = 'sRGB'
hi.hide_render = True; sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.use_denoising = False; sc.render.resolution_x = 420; sc.render.resolution_y = 1000; sc.view_settings.view_transform = 'Standard'
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (1, 1, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 0.9
c = bpy.data.cameras.new('c'); c.type = 'ORTHO'; c.ortho_scale = 2; co = bpy.data.objects.new('c', c); sc.collection.objects.link(co); sc.camera = co
for n, d in {'front': (0, -1, 0), 'back': (0, 1, 0)}.items(): co.location = Vector(d) * 4; co.rotation_euler = (-Vector(d)).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = os.path.join(OUT, n + '.png'); bpy.ops.render.render(write_still=True)
