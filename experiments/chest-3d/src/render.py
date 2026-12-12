import bpy, math, sys
from mathutils import Vector
R=math.radians
argv=sys.argv[sys.argv.index('--')+1:]
blend, out, view = argv[0], argv[1], argv[2]
frame=int(argv[3]) if len(argv)>3 else 1
res=int(argv[4]) if len(argv)>4 else 640
bpy.ops.wm.open_mainfile(filepath=blend)
sc=bpy.context.scene; sc.frame_set(frame)
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=48; sc.cycles.use_denoising=True
sc.render.resolution_x=res; sc.render.resolution_y=res; sc.render.film_transparent=True
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Punchy'; sc.view_settings.exposure=0.45
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree
bg=nt.nodes['Background']; tc=nt.nodes.new('ShaderNodeTexCoord'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); ramp=nt.nodes.new('ShaderNodeValToRGB')
nt.links.new(tc.outputs['Generated'],sep.inputs[0]); nt.links.new(sep.outputs['Z'],ramp.inputs[0]); nt.links.new(ramp.outputs[0],bg.inputs[0])
ramp.color_ramp.elements[0].position=0.35; ramp.color_ramp.elements[0].color=(0.22,0.17,0.12,1)
ramp.color_ramp.elements[1].position=0.85; ramp.color_ramp.elements[1].color=(0.10,0.09,0.085,1)
el=ramp.color_ramp.elements.new(0.52); el.color=(0.75,0.62,0.45,1)
el=ramp.color_ramp.elements.new(0.64); el.color=(0.14,0.12,0.11,1)
sep_map=nt.nodes.new('ShaderNodeMapRange'); nt.links.new(sep.outputs['Z'],sep_map.inputs[0]); sep_map.inputs[1].default_value=-1; sep_map.inputs[2].default_value=1; nt.links.new(sep_map.outputs[0],ramp.inputs[0])
def light(name,typ,loc,energy,color,size=1.0):
    d=bpy.data.lights.new(name,typ); d.energy=energy; d.color=color
    if typ=='AREA': d.size=size
    o=bpy.data.objects.new(name,d); sc.collection.objects.link(o); o.location=loc
    o.rotation_euler=(Vector((0,0,0.6))-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
light('key','AREA',(2.2,-3.0,3.2),800,(1.0,0.93,0.82),2.5)
light('fill','AREA',(-3.2,-1.5,1.6),220,(0.75,0.82,1.0),3)
light('rim','AREA',(-0.5,3.5,2.8),700,(1.0,0.8,0.55),2)
light('top','AREA',(0,0,4),150,(1,0.95,0.9),2)
front=light('front','AREA',(0.9,-4.5,2.6),260,(1.0,0.9,0.75),1.5)
il=light('inner','POINT',(0,-0.05,1.0),4,(1.0,0.6,0.25)); il.data.shadow_soft_size=0.3
views={'art':(28,20,4.4),'front':(0,10,4.4),'back':(205,25,4.4),'open':(22,32,4.6),'side':(75,15,4.4)}
az,el,dist=views[view]
tgt=Vector((0,0,0.62))
pos=tgt+dist*Vector((math.sin(R(az))*math.cos(R(el)),-math.cos(R(az))*math.cos(R(el)),math.sin(R(el))))
cd=bpy.data.cameras.new('c'); cd.lens=50; cam=bpy.data.objects.new('cam',cd); sc.collection.objects.link(cam)
cam.location=pos; cam.rotation_euler=(tgt-pos).to_track_quat('-Z','Y').to_euler(); sc.camera=cam
sc.render.filepath=out; bpy.ops.render.render(write_still=True)
