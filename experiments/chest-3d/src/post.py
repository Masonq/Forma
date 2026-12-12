import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import bpy, os
W=ROOT+'/'
bpy.ops.wm.open_mainfile(filepath=W+'chest_gold.blend')
sc=bpy.context.scene
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=96
if sc.world is None: sc.world=bpy.data.worlds.new('w')
sc.world.light_settings.distance=0.18
# glTF occlusion group
g=bpy.data.node_groups.get('glTF Material Output') or bpy.data.node_groups.new('glTF Material Output','ShaderNodeTree')
if not g.interface.items_tree: g.interface.new_socket('Occlusion',in_out='INPUT',socket_type='NodeSocketFloat')
SIZE={'ChestBody':1024,'ChestLid':512}
for name in ('ChestBody','ChestLid'):
    o=bpy.data.objects[name]
    me=o.data
    base_uv=me.uv_layers[0]; assert len(me.uv_layers)==1, [u.name for u in me.uv_layers]; base_uv.name='UVMap'
    ao_uv=me.uv_layers.new(name='AO'); me.uv_layers.active=ao_uv; base_uv.active_render=True
    for ob in bpy.context.view_layer.objects: ob.select_set(False)
    bpy.context.view_layer.objects.active=o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=0.004)
    bpy.ops.object.mode_set(mode='OBJECT')
    img=bpy.data.images.new(name+'_AO',SIZE[name],SIZE[name],alpha=False); img.colorspace_settings.name='Non-Color'
    # per-object material copies
    for i,slot in enumerate(o.material_slots):
        m=slot.material.copy(); m.name=slot.material.name+'_'+name[5:]; slot.material=m
        nt=m.node_tree; b=nt.nodes['Principled BSDF']
        for n in nt.nodes:
            if n.type=='TEX_IMAGE':
                uvn=nt.nodes.new('ShaderNodeUVMap'); uvn.uv_map='UVMap'; nt.links.new(uvn.outputs[0],n.inputs['Vector'])
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=img; t.name='AO_TEX'
        u2=nt.nodes.new('ShaderNodeUVMap'); u2.uv_map='AO'; nt.links.new(u2.outputs[0],t.inputs['Vector'])
        nt.nodes.active=t
    bpy.ops.object.bake(type='AO',margin=6,use_clear=True)
    img.filepath_raw=W+'textures/'+name+'_AO.png'; img.file_format='PNG'; img.save()
    for slot in o.material_slots:
        nt=slot.material.node_tree; t=nt.nodes['AO_TEX']
        sep=nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(t.outputs['Color'],sep.inputs['Color'])
        gn=nt.nodes.new('ShaderNodeGroup'); gn.node_tree=g; nt.links.new(sep.outputs['Red'],gn.inputs['Occlusion'])
    me.uv_layers.active=base_uv
bpy.ops.wm.save_as_mainfile(filepath=W+'chest_gold_final.blend')
for ob in bpy.context.view_layer.objects: ob.select_set(True)
bpy.ops.export_scene.gltf(filepath=W+'chest_gold.glb',export_format='GLB',export_image_format='JPEG',export_jpeg_quality=85,
    export_apply=True,export_yup=True,export_animations=True,export_lights=False,export_cameras=False,use_selection=False)
print('SIZE',os.path.getsize(W+'chest_gold.glb'))
