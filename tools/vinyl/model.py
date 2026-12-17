# The owner's vinyl (source_assets/vinyl) as a thing in a Blender scene, for pictures that have one in them: the Music tab's
# (tools/customize_panel/panel.py) and the Market's Songs (tools/shop/art.py). It is r across from its middle to its edge, its middle at
# 0, 0, 0 and its face towards -Y. black, label and hole are materials; the grooves are lit by the owner's picture of them, this much.
import bpy, math, os
from mathutils import Matrix
def record(folder, black, label, hole, r=1.0, lit=1.0):
    bpy.ops.wm.stl_import(filepath=os.path.join(folder, 'midnight-vinyl.stl')); d = bpy.context.object; d.data.transform(Matrix.Scale(r / 25, 4) @ Matrix.Translation((0, 0, -25))); P = d.data.polygons; P.foreach_set('use_smooth', [True] * len(P))
    n, l = black.node_tree.nodes, black.node_tree.links; t = n.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(folder, 'picture.webp')); k = 592.5 / 1254 / r
    c, q, u, m = n.new('ShaderNodeTexCoord'), n.new('ShaderNodeSeparateXYZ'), n.new('ShaderNodeCombineXYZ'), n.new('ShaderNodeMapping')
    l.new(c.outputs['Object'], q.inputs[0]); l.new(q.outputs[0], u.inputs[0]); l.new(q.outputs[2], u.inputs[1]); l.new(u.outputs[0], m.inputs[0]); m.inputs['Scale'].default_value = (k, k, 1); m.inputs['Location'].default_value = (621.5 / 1254, 1 - 623.5 / 1254, 0); l.new(m.outputs[0], t.inputs[0])
    far, on = n.new('ShaderNodeVectorMath'), n.new('ShaderNodeMath'); far.operation = 'LENGTH'; l.new(u.outputs[0], far.inputs[0]); on.operation = 'LESS_THAN'; on.inputs[1].default_value = r * .972; l.new(far.outputs['Value'], on.inputs[0])
    by = n.new('ShaderNodeMath'); by.operation = 'MULTIPLY'; by.inputs[1].default_value = lit; l.new(on.outputs[0], by.inputs[0]); b = next(x for x in n if x.type == 'BSDF_PRINCIPLED'); l.new(t.outputs[0], b.inputs['Emission Color']); l.new(by.outputs[0], b.inputs['Emission Strength'])
    d.data.materials.clear(); [d.data.materials.append(x) for x in (black, label)]
    for f in P: f.material_index = 1 if f.normal.y < -.5 and math.hypot(f.center.x, f.center.z) < .6535 * r else 0
    y = -2.05 / 25 * r                                                                  # (the label is paper: flat, where the model has small dents, and its hole is round)
    for v in d.data.vertices:
        if v.co.y < 0 and math.hypot(v.co.x, v.co.z) < .646 * r: v.co.y = y
    bpy.ops.mesh.primitive_cylinder_add(vertices=96, radius=.04 * r, depth=.004 * r, location=(0, y, 0), rotation=(math.pi / 2, 0, 0)); h = bpy.context.object; h.data.materials.append(hole); h.parent = d
    return d
