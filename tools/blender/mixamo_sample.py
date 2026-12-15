# Samples a Mixamo animation (FBX, with or without a skin) into plain numbers: for every frame, where each main joint
# is and how it is turned, in Blender's world (metres, Z up; Mixamo characters face -Y with their left hand on +X, as
# the Lumen Bot does). tools/rig/mocap.mjs turns these into one of the robot's clips (js/dances.js).
#   /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python tools/blender/mixamo_sample.py -- \
#       source_assets/dances/gangnam.fbx /tmp/gangnam.json
import bpy, json, sys

src, out = sys.argv[sys.argv.index('--') + 1:][:2]
bpy.ops.import_scene.fbx(filepath=src)
arm = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
act = arm.animation_data.action
f0, f1 = (int(round(v)) for v in act.frame_range)
sc = bpy.context.scene
fps = sc.render.fps / sc.render.fps_base

NAMES = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'HeadTop_End']
for s in ('Left', 'Right'):
    NAMES += [s + n for n in ('Shoulder', 'Arm', 'ForeArm', 'Hand', 'UpLeg', 'Leg', 'Foot', 'ToeBase', 'Toe_End')]
    NAMES += [s + 'Hand' + f + str(k) for f in ('Thumb', 'Index', 'Middle', 'Ring', 'Pinky') for k in (1, 2, 3, 4)]   # the fingers' joints
pre = next(b.name.split(':')[0] + ':' for b in arm.data.bones if b.name.endswith('Hips'))


def pack(m):
    # the joint's place, and its turn (3x3, rows, the scale taken out)
    r = m.to_3x3().normalized()
    return [round(v, 5) for v in m.translation] + [round(r[i][j], 6) for i in range(3) for j in range(3)]


W = arm.matrix_world
NAMES = [n for n in NAMES if pre + n in arm.data.bones]        # (a rig without finger bones still samples)
rest = {n: pack(W @ arm.data.bones[pre + n].matrix_local) for n in NAMES}
frames = []
for f in range(f0, f1 + 1):
    sc.frame_set(f)
    frames.append({n: pack(W @ arm.pose.bones[pre + n].matrix) for n in NAMES})
json.dump({'fps': fps, 'frames': frames, 'rest': rest, 'names': NAMES}, open(out, 'w'))
print('sampled', len(frames), 'frames at', fps, 'fps into', out)
