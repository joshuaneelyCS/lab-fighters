# The Credit's engraving, traced from the owner's model ("Copper Tech Plate") as clean outlines, for tools/blender/credit_plate.py.
#   Blender -b --factory-startup -P tools/blender/credit_trace.py -- source_assets/credit/copper_plate.stl source_assets/credit/height.npy
#   <venv>/bin/python tools/blender/credit_trace.py source_assets/credit/height.npy source_assets/credit/plate.json      (needs numpy and scikit-image)
# The first measures how high the plate's face is, every half unit; the second follows the walls of what is cut into it.
import sys, json
import numpy as np
X, Y = np.linspace(-292, 292, 1168), np.linspace(148.5, -148.5, 594)
if '--' in sys.argv:
    import bpy
    from mathutils import Vector
    from mathutils.bvhtree import BVHTree
    src, out = sys.argv[sys.argv.index('--') + 1:]; bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.wm.stl_import(filepath=src); me = bpy.context.object.data
    P = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get('co', P); T = np.empty(len(me.polygons) * 3, np.int32); me.polygons.foreach_get('vertices', T); b = BVHTree.FromPolygons(P.reshape(-1, 3).tolist(), T.reshape(-1, 3).tolist())
    np.save(out, np.array([[(b.ray_cast(Vector((x, y, 100)), Vector((0, 0, -1)), 200)[0] or Vector()).z for x in X] for y in Y], np.float32))
else:
    from skimage.measure import find_contours, approximate_polygon
    H = np.load(sys.argv[1]); H[:24] = H[-24:] = 48.36; H[:, :22] = H[:, -22:] = 48.36; out = []
    for c in find_contours(H, 46.67):
        if len(c) < 24 or np.abs(c[0] - c[-1]).max() > 0.01: continue
        p = approximate_polygon(np.stack([np.interp(c[:, 1], range(len(X)), X), np.interp(c[:, 0], range(len(Y)), Y)], 1), 0.85)[:-1]
        area = 0.5 * np.sum(p[:, 0] * np.roll(p[:, 1], -1) - p[:, 1] * np.roll(p[:, 0], -1)); size = np.ptp(p, 0)
        if abs(area) < 25: continue
        if abs(size[0] - size[1]) < 1.6 and size[0] < 14 and abs(area) < 0.88 * size[0] * size[1]: m = (p.max(0) + p.min(0)) / 2; r = size.mean() / 2; p = np.array([[m[0] + r * np.cos(a), m[1] + r * np.sin(a)] for a in np.linspace(0, 2 * np.pi, 28, endpoint=False)])      # a rivet hole: round
        out.append({'p': np.round(p, 2).tolist(), 'w': round(float(size[0]), 1), 'h': round(float(size[1]), 1), 'area': round(float(area)), 'at': np.round(p.mean(0), 1).tolist()}); print(out[-1]['at'], out[-1]['w'], out[-1]['h'], out[-1]['area'], len(p))
    json.dump(out, open(sys.argv[2], 'w')); print(len(out), 'outlines')
