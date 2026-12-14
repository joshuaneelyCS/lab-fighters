# Makes any model fit for the arena: a Meshy download, a Blender scene, an FBX or OBJ in, a GLB small enough for a phone out.
# Then bring it in with tools/arena-kit/import.mjs (which measures it, scales it, checks it and writes its metadata).
#
#   Blender -b --factory-startup --python tools/blender/arena_prep.py -- <model.blend|.glb|.gltf|.fbx|.obj> <out.glb> [--tris 8000] [--tex 512] [--webp] [--keep-anim]
#
# Runs in the background (no window). What it does:
#   - opens the model (a .blend as it is; anything else imported into an empty scene)
#   - joins its meshes into one (fewer draws on the phone), its transforms applied, unused materials dropped
#   - lowers its triangles to about --tris (default 8000, the arena's props budget is 12000) with Blender's Decimate (collapse)
#   - shrinks every picture to at most --tex pixels across (default 512); --webp writes them as WebP inside the GLB (smaller)
#   - writes a GLB, glTF's axes (+Y up), its animations kept with --keep-anim (rigged models are left unjoined then)
# It prints what it started with and what it wrote, so a model that is still too big shows up at once.
import bpy, sys, os

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, OUT = argv[0], argv[1]
opt = lambda k, d: argv[argv.index(k) + 1] if k in argv else d
TRIS, TEX, WEBP, ANIM = int(opt('--tris', 8000)), int(opt('--tex', 512)), '--webp' in argv, '--keep-anim' in argv


def tris():
    n = 0
    for o in bpy.context.scene.objects:
        if o.type == 'MESH':
            n += sum(len(p.vertices) - 2 for p in o.data.polygons)
    return n


ext = os.path.splitext(SRC)[1].lower()
if ext == '.blend':
    bpy.ops.wm.open_mainfile(filepath=SRC)
else:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    {'.glb': lambda: bpy.ops.import_scene.gltf(filepath=SRC), '.gltf': lambda: bpy.ops.import_scene.gltf(filepath=SRC),
     '.fbx': lambda: bpy.ops.import_scene.fbx(filepath=SRC), '.obj': lambda: bpy.ops.wm.obj_import(filepath=SRC)}[ext]()
meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
if not meshes:
    raise SystemExit('no meshes in ' + SRC)
t0 = tris()
print('in:', SRC, len(meshes), 'meshes,', t0, 'triangles,', len(bpy.data.images), 'pictures', [(i.name, tuple(i.size)) for i in bpy.data.images])

bpy.ops.object.select_all(action='DESELECT')
for o in meshes:
    o.select_set(True)
bpy.context.view_layer.objects.active = meshes[0]
if not ANIM:
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    if len(meshes) > 1:
        bpy.ops.object.join()
    meshes = [bpy.context.view_layer.objects.active]

if t0 > TRIS:
    for o in meshes:
        n = sum(len(p.vertices) - 2 for p in o.data.polygons)
        m = o.modifiers.new('decimate', 'DECIMATE'); m.decimate_type = 'COLLAPSE'; m.ratio = max(0.0005, TRIS / t0); m.use_collapse_triangulate = True
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.modifier_apply(modifier=m.name)
for im in bpy.data.images:
    if im.size[0] > TEX or im.size[1] > TEX:
        k = TEX / max(im.size[0], im.size[1])
        im.scale(max(1, int(im.size[0] * k)), max(1, int(im.size[1] * k)))
        im.pack()

bpy.ops.object.select_all(action='DESELECT')
for o in meshes:
    o.select_set(True)
os.makedirs(os.path.dirname(os.path.abspath(OUT)), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
                          export_animations=ANIM, export_image_format='WEBP' if WEBP else 'AUTO', export_materials='EXPORT')
print('out:', OUT, os.path.getsize(OUT), 'bytes,', tris(), 'triangles,', [(i.name, tuple(i.size)) for i in bpy.data.images if i.users])
