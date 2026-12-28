# Alpha 2.0's Lab Bot (charge_beast): the robot from the Home screen, light enough for a fight. The owner's Meshy robot as tools/lab_assistant dumps it (source_assets/lab_assistant/work/mesh.npz
# and attr.npz: its points, its painted colours, and which part of it is which; only read here), made light and painted by its points, and written to tools/arena3d/joybot-mesh.mjs.
#   Blender -b --factory-startup -P tools/basics/joybot.py -- <the folder with mesh.npz, attr.npz and visor.npz> [triangles]
# (headless; then node tools/arena3d/build.mjs). Its dark screen is left out: joybot.mjs lays a clean one there, with its face on it.
import bpy, sys, os, base64, numpy as np
arg = sys.argv[sys.argv.index('--') + 1:]; S = os.path.join(arg[0], ''); WANT = int(arg[1]) if len(arg) > 1 else 8600
d = np.load(S + 'mesh.npz'); A = np.load(S + 'attr.npz'); co, tri = d['co'], d['tri']; tex = np.clip(d['col'], 0, 1)      # (its texture's own colours, as they are shown)
n = len(co); at = {k: np.clip((A[k] - .35) / .3, 0, 1) for k in A.files}; mixc = lambda c, to, m: c * (1 - m[:, None]) + np.asarray(to) * m[:, None]
lin = np.where(tex <= .04045, tex / 12.92, ((tex + .055) / 1.055) ** 2.4)
shell = np.clip(lin * (1.30, 1.45, .945), 0, 1); shell = mixc(shell, (.60, .595, .655), at['bleed']); col = shell       # the very paint of tools/lab_assistant/scene.py
am = np.clip(lin * (.86, .86, 1), 0, 1) * .45 + np.array((.86, .335, .022)) * .55; col = col * (1 - at['amber'][:, None]) + am * at['amber'][:, None]
col = mixc(col, (.016, .017, .024), (1 - at['amber']) * at['dark']); col = mixc(col, (.004, .16, .24), at['teal']); col = mixc(col, (.62, .63, .68), at['rod']); col = mixc(col, (.20, .215, .26), at['ring']); col = mixc(col, (.1, .6, .8), at['ball'])
cur = A['curv']; edge = np.clip((cur - .62) / .16, 0, 1) * .5; col = col * (1 + edge[:, None] * .5) * (1 - .35 * np.clip((.38 - cur) / .2, 0, 1))[:, None]                                               # its ridges catch the light, its grooves are dirty
metal = np.maximum(at['amber'] * .75, np.maximum(at['rod'], at['ring'])); band = at['ring'] * (co[:, 2] < -.912); glow = np.maximum(np.maximum(at['lens'], at['ball']), np.maximum(at['teal'] * .35, band))
keep = ~((A['visor'] > .5)[tri].all(1)); tri = tri[keep]
used = np.zeros(n, bool); used[tri] = True; ix = np.cumsum(used) - 1; tri = ix[tri]; co, col, metal, glow = co[used], np.clip(col[used], 0, 1), metal[used], glow[used]
kind = np.stack([A[k][used] > .5 for k in ('amber', 'dark', 'teal', 'ring', 'ball', 'lens')], 1) @ (1 << np.arange(6)); mixd = (kind[tri].min(1) != kind[tri].max(1)); near = np.zeros(len(co)); near[tri[mixd]] = 1
for _ in range(10): near = np.maximum(near, np.bincount(tri.ravel(), weights=np.repeat(near[tri].mean(1), 3), minlength=len(co)) / np.maximum(1, np.bincount(tri.ravel(), minlength=len(co))) * .96)
me = bpy.data.meshes.new('joy'); me.vertices.add(len(co)); me.vertices.foreach_set('co', co.astype(np.float32).ravel()); me.loops.add(len(tri) * 3); me.loops.foreach_set('vertex_index', tri.astype(np.int32).ravel())
me.polygons.add(len(tri)); me.polygons.foreach_set('loop_start', np.arange(0, len(tri) * 3, 3, dtype=np.int32)); me.update(); me.validate()
for k, v in (('c', np.concatenate([np.sqrt(col), np.ones((len(co), 1))], 1)), ('m', np.stack([metal, glow, glow * 0, glow * 0 + 1], 1))): a = me.color_attributes.new(k, 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', v.astype(np.float32).ravel())
o = bpy.data.objects.new('joy', me); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.objects.active = o; o.select_set(True)
g = o.vertex_groups.new(name='near')
for w in np.unique(np.round(near, 1)): g.add(np.nonzero(np.round(near, 1) == w)[0].tolist(), float(1 - .75 * w), 'REPLACE')
m = o.modifiers.new('d', 'DECIMATE'); m.ratio = WANT / len(tri); m.vertex_group = 'near'; m.vertex_group_factor = 1.0; m.use_symmetry = False
bpy.ops.object.modifier_apply(modifier='d'); me = o.data; print('triangles', len(me.polygons), 'points', len(me.vertices))
bpy.ops.object.shade_smooth(); N = len(me.vertices); P = np.empty(N * 3, np.float32); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3); Nn = np.empty(N * 3, np.float32); me.vertices.foreach_get('normal', Nn); Nn = Nn.reshape(-1, 3)
rd = lambda k: (lambda b: (me.color_attributes[k].data.foreach_get('color', b), b.reshape(-1, 4))[1])(np.empty(N * 4, np.float32)); C, M = rd('c'), rd('m')
F = np.empty(len(me.polygons) * 3, np.int32); me.loops.foreach_get('vertex_index', F); b64 = lambda a: base64.b64encode(a.tobytes()).decode()
v = np.load(S + 'visor.npz'); P2 = np.stack([-P[:, 0], P[:, 2], P[:, 1]], 1); N2 = np.stack([-Nn[:, 0], Nn[:, 2], Nn[:, 1]], 1)       # up is y, and its face is toward -z
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'arena3d', 'joybot-mesh.mjs')
open(out, 'w').write("// The Lab Bot's mesh, made by tools/basics/joybot.py: don't edit. pos: its points x 32000; nor x 127; col: its colours (the square root of each, x 255); mat: how much of each is metal, and lit\n"
  f"export const JOYMESH = {{ visor: {{ k: {[round(float(q), 5) for q in v['k']]}, cz: {float(v['cz']):.4f}, rx: {float(v['rx']):.4f}, rz: {float(v['rz']):.4f} }},\n  pos: '{b64(np.round(P2 * 32000).astype(np.int16))}',\n  nor: '{b64(np.round(N2 * 127).astype(np.int8))}',\n"
  f"  col: '{b64(np.round(np.clip(C[:, :3], 0, 1) * 255).astype(np.uint8))}',\n  mat: '{b64(np.round(np.clip(M[:, :2], 0, 1) * 255).astype(np.uint8))}',\n  ix: '{b64(F.astype(np.uint16))}' }};\n")
print('wrote', os.path.getsize(out) // 1024, 'KB')
