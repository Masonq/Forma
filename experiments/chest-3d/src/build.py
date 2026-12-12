import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import bpy, bmesh, math, random, sys
from mathutils import Vector, Matrix, Euler
random.seed(3)
R=math.radians
TEX=ROOT+'/textures/'
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene

# ---------------- materials
def img(name,cs='sRGB'):
    im=bpy.data.images.load(TEX+name); im.colorspace_settings.name=cs; return im
def pbr(name, albedo=None, mr=None, base=(0.8,0.8,0.8,1), metal=0.0, rough=0.5, emis=None, es=0.0, uvscale=1.0):
    m=bpy.data.materials.new(name); m.use_nodes=True; m.use_backface_culling=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=base; b.inputs['Metallic'].default_value=metal; b.inputs['Roughness'].default_value=rough
    if albedo:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=img(albedo); nt.links.new(t.outputs['Color'],b.inputs['Base Color'])
    if mr:
        t2=nt.nodes.new('ShaderNodeTexImage'); t2.image=img(mr,'Non-Color')
        sep=nt.nodes.new('ShaderNodeSeparateColor')
        nt.links.new(t2.outputs['Color'],sep.inputs['Color'])
        nt.links.new(sep.outputs['Green'],b.inputs['Roughness']); nt.links.new(sep.outputs['Blue'],b.inputs['Metallic'])
    if emis:
        b.inputs['Emission Color'].default_value=emis; b.inputs['Emission Strength'].default_value=es
    return m
M_GOLD=pbr('Gold',albedo='gold_albedo.jpg',mr='gold_rough.png')
M_BLACK=pbr('BlackLacquer',albedo='black_albedo.jpg',mr='black_mr.png')
M_BLACK.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0.3
M_GEM=pbr('Ruby',base=(0.32,0.0,0.015,1),metal=0.1,rough=0.05,emis=(0.6,0.0,0.03,1),es=0.3)
M_COIN=pbr('CoinGlow',albedo='coin_albedo.jpg',mr='gold_rough.png',emis=(1.0,0.55,0.12,1),es=0.25)
M_COIN.node_tree.nodes['Principled BSDF'].inputs['Specular Tint'].default_value=(1.0,0.75,0.35,1)
M_COIN.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(0.9,0.6,0.15,1)
M_INNER=pbr('Inner',base=(0.05,0.03,0.015,1),rough=0.8)

# ---------------- helpers
def obj_from_bm(bm,name,mat,uvscale=2.0):
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o=bpy.data.objects.new(name,me); sc.collection.objects.link(o); o.data.materials.append(mat)
    return o
def box(name,mn,mx,mat,bev=0.006,seg=1):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1.0)
    s=[mx[i]-mn[i] for i in range(3)]; c=[(mx[i]+mn[i])/2 for i in range(3)]
    for v in bm.verts: v.co=Vector((v.co.x*s[0]+c[0],v.co.y*s[1]+c[1],v.co.z*s[2]+c[2]))
    if bev>0: bmesh.ops.bevel(bm,geom=bm.edges[:]+bm.verts[:],offset=bev,segments=seg,affect='EDGES',profile=0.5,clamp_overlap=True)
    return obj_from_bm(bm,name,mat)
def cone(name,base,r1,r2,h,mat,verts=8,rotz=0.0):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=verts,radius1=r1,radius2=r2,depth=h)
    bmesh.ops.rotate(bm,verts=bm.verts,cent=(0,0,0),matrix=Matrix.Rotation(rotz,3,'Z'))
    bmesh.ops.translate(bm,verts=bm.verts,vec=Vector(base)+Vector((0,0,h/2)))
    return obj_from_bm(bm,name,mat)
def spire(name,base,r,h,mat):
    x,y,z=base; parts=[]
    parts.append(cone(name+'c',(x,y,z),r*1.25,r*1.25,r*0.6,mat,10))
    parts.append(cone(name+'k',(x,y,z+r*0.6),r*1.25,r*0.55,r*0.5,mat,10))
    parts.append(cone(name+'b',(x,y,z+r*1.1),r*0.7,r*0.9,r*0.5,mat,10))
    parts.append(cone(name+'s',(x,y,z+r*1.6),r*0.9,0.0005,h,mat,10))
    return parts
def chaikin(pts,it=2,closed=True):
    for _ in range(it):
        q=[]; n=len(pts)
        for i in range(n if closed else n-1):
            a=pts[i]; b=pts[(i+1)%n]
            q.append((0.75*a[0]+0.25*b[0],0.75*a[1]+0.25*b[1])); q.append((0.25*a[0]+0.75*b[0],0.25*a[1]+0.75*b[1]))
        pts=q
    return pts
def shape2d(name,loops,depth,bev,mat):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'
    cu.extrude=depth; cu.bevel_depth=bev; cu.bevel_resolution=0; cu.resolution_u=1
    for lp in loops:
        sp=cu.splines.new('POLY'); sp.points.add(len(lp)-1)
        for i,(x,y) in enumerate(lp): sp.points[i].co=(x,y,0,1)
        sp.use_cyclic_u=True
    o=bpy.data.objects.new(name,cu); sc.collection.objects.link(o)
    dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    bpy.data.objects.remove(o); bpy.data.curves.remove(cu)
    ob=bpy.data.objects.new(name,me); sc.collection.objects.link(ob); me.materials.clear(); me.materials.append(mat)
    # push so the back sits at z=0 (local)
    for v in me.vertices: v.co.z+=depth+bev
    return ob
def arch(w,h,rf=0.8,n=6):
    r=w*rf; cx=-w/2+r; dy=math.sqrt(max(r*r-cx*cx,1e-6)); a1=math.acos(-cx/r)
    L=[(-w/2,0),(-w/2,h)]
    for i in range(1,n+1):
        a=math.pi+(a1-math.pi)*i/n; L.append((cx+r*math.cos(a),h+r*math.sin(a)))
    R_=[(-x,y) for (x,y) in reversed(L[2:-1])]
    return L+R_+[(w/2,h),(w/2,0)]
def arch_frame(name,w,h,t,rf,mat,depth=0.008,bev=0.004):
    outer=arch(w,h,rf); inner=[(x,y+t) for (x,y) in arch(w-2*t,h-t*0.6,rf*(w/(w-2*t))*0.97)]
    return shape2d(name,[outer,inner[::-1]],depth,bev,mat)
FLEUR_R=[(0,1.0),(0.05,0.90),(0.11,0.76),(0.13,0.62),(0.11,0.50),(0.07,0.42),
 (0.12,0.47),(0.20,0.56),(0.29,0.62),(0.38,0.61),(0.43,0.53),(0.42,0.44),(0.37,0.39),(0.33,0.41),(0.33,0.46),(0.29,0.48),
 (0.24,0.44),(0.17,0.37),(0.20,0.36),(0.21,0.30),(0.08,0.29),(0.07,0.25),
 (0.11,0.20),(0.18,0.13),(0.21,0.06),(0.15,0.05),(0.07,0.11),(0.03,0.0)]
def fleur(name,size,mat,depth=0.008,bev=0.004,it=None):
    half=FLEUR_R; full=half+[(-x,y) for (x,y) in reversed(half[1:-1])]
    full=[(x*size,(y-0.5)*size) for (x,y) in full]
    return shape2d(name,[chaikin(full,FLEUR_IT if it is None else it)[::-1]],depth,bev,mat)
FLEUR_IT=1
def place(o,face,u,v,off=0.0):
    """face: 'F'(-Y),'B'(+Y),'R'(+X),'L'(-X); u horizontal, v=z height of local origin; off=surface coordinate"""
    if face=='F': o.rotation_euler=(R(90),0,0); o.location=(u,-off,v)
    if face=='B': o.rotation_euler=(R(90),0,R(180)); o.location=(-u,off,v)
    if face=='R': o.rotation_euler=(R(90),0,R(90)); o.location=(off,u,v)
    if face=='L': o.rotation_euler=(R(90),0,R(-90)); o.location=(-off,-u,v)
    return o
def bake_xform(objs):
    for o in objs:
        o.data.transform(o.matrix_world); o.matrix_world=Matrix.Identity(4)
# lid barrel geometry (world): ellipse centre at (y=0,z=Z0)
Z0=0.80; A=0.42; B=0.40
def ell(t,a,b): return Vector((0,a*math.cos(t),Z0+b*math.sin(t)))
def band(name,x0,x1,ai,bi,ao,bo,mat,N=28,t0=0.0,t1=math.pi):
    bm=bmesh.new(); rows=[]
    for i in range(N+1):
        t=t0+(t1-t0)*i/N; r=[]
        for (a,b) in ((ao,bo),(ai,bi)):
            p=ell(t,a,b)
            for x in (x0,x1): r.append(bm.verts.new((x,p.y,p.z)))
        rows.append(r)  # [o0,o1,i0,i1]
    for i in range(N):
        a,b=rows[i],rows[i+1]
        bm.faces.new((a[0],a[1],b[1],b[0])); bm.faces.new((a[3],a[2],b[2],b[3]))
        bm.faces.new((a[2],a[0],b[0],b[2])); bm.faces.new((a[1],a[3],b[3],b[1]))
    for r in (rows[0],rows[-1]):
        try: bm.faces.new((r[0],r[2],r[3],r[1]))
        except: pass
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    return obj_from_bm(bm,name,mat)
def halfdisk(name,x0,x1,a,b,mat,N=28):
    bm=bmesh.new()
    for x in (x0,x1):
        vs=[bm.verts.new((x,a*math.cos(math.pi*i/N),Z0+b*math.sin(math.pi*i/N))) for i in range(N+1)]
        bm.faces.new(vs)
    bmesh.ops.convex_hull(bm,input=bm.verts)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    return obj_from_bm(bm,name,mat)
def wrap_to_lid(o,xc,tc,a=A,b=B,lift=0.0):
    """o: flat shape (local x,y, z=thickness). maps local y-> arc along ellipse from param tc; z-> normal offset."""
    me=o.data
    p=ell(tc,a,b); dp=Vector((0,-a*math.sin(tc),b*math.cos(tc))); speed=dp.length
    for v in me.vertices:
        x,y,z=v.co
        t=tc - y/speed  # +local y goes "up" the slope (towards top): for front (t>90) increasing y -> decreasing t
        if tc<math.pi/2: t=tc + y/speed
        q=ell(t,a,b); n=Vector((0,b*math.cos(t),a*math.sin(t))).normalized()
        w=q+n*(z+lift); v.co=(xc+x,w.y,w.z)
    me.update()
    return o


body=[]; lid=[]
G=M_GOLD; K=M_BLACK
W=0.60; D=0.42; T=0.04   # half width, half depth (outer wall), wall thickness
# walls + floor
body+= [box('wallF',(-W,-D,0.16),(W,-D+T,0.80),K,0.004), box('wallB',(-W,D-T,0.16),(W,D,0.80),K,0.004),
        box('wallR',(W-T,-D+T,0.16),(W,D-T,0.80),K,0.004), box('wallL',(-W,-D+T,0.16),(-W+T,D-T,0.80),K,0.004),
        box('floor',(-W+T,-D+T,0.38),(W-T,D-T,0.42),M_INNER,0)]
body.append(box('plinth',(-W-0.055,-D-0.055,0.09),(W+0.055,D+0.055,0.17),G,0.014,2))
body.append(box('plinth2',(-W-0.025,-D-0.025,0.17),(W+0.025,D+0.025,0.195),G,0.006))
# top band + moulding
def ring(name,x,y,z0,z1,o,bev,seg=1):
    return [box(name,(-x-o,-y-o,z0),(x+o,-y+0.012,z1),G,bev,seg), box(name,(-x-o,y-0.012,z0),(x+o,y+o,z1),G,bev,seg),
            box(name,(x-0.012,-y+0.012,z0),(x+o,y-0.012,z1),G,bev,seg), box(name,(-x-o,-y+0.012,z0),(-x+0.012,y-0.012,z1),G,bev,seg)]
body+=ring('band',W,D,0.715,0.80,0.028,0.009,2)
body+=ring('mould',W,D,0.69,0.712,0.018,0.004)
# corner pillars
for sx in (1,-1):
    for sy in (1,-1):
        x=sx*(W+0.01); y=sy*(D+0.01)
        body.append(box('pil',(x-0.042,y-0.042,0.17),(x+0.042,y+0.042,0.80),G,0.01,2))
        body.append(box('cap',(x-0.066,y-0.066,0.80),(x+0.066,y+0.066,0.85),G,0.012,2))
        for k in range(3):
            body.append(box('ring',(x-0.05,y-0.05,0.27+k*0.19),(x+0.05,y+0.05,0.29+k*0.19),G,0.006))
        body+=spire('cs',(x,y,0.85),0.042,0.27 if sy<0 else 0.21,G)
        body.append(cone('foot',(x,y,0.025),0.105,0.07,0.07,G,4,R(45)))
        body.append(cone('footb',(x,y,0.0),0.085,0.12,0.03,G,4,R(45)))
        body.append(cone('footk',(x+sx*0.07,y+sy*0.07,0.0),0.03,0.0,0.06,G,4,R(45)))
# front/back arch panels
PX=[-0.385,0.0,0.385]; PW=0.30
for face in ('F','B'):
    for u in PX:
        f=arch_frame('arch',PW,0.20,0.022,1.0,G); place(f,face,u,0.215,D); body.append(f)
        f2=arch_frame('arch2',PW-0.06,0.19,0.008,1.0,G,0.004,0.002); place(f2,face,u,0.245,D); body.append(f2)
        fl=fleur('fleur',0.205,G); place(fl,face,u,0.40,D); body.append(fl)
    for u in (-0.193,0.193):
        sy=-1 if face=='F' else 1
        y0,y1=(-D-0.024,-D+0.005) if face=='F' else (D-0.005,D+0.024)
        body.append(box('pilaster',(u-0.024,y0,0.195),(u+0.024,y1,0.715),G,0.006))
        body+=spire('ps',(u,sy*(D+0.012),0.80),0.02,0.10,G)
# sides
for face in ('R','L'):
    f=arch_frame('sarch',0.62,0.06,0.024,0.75,G); place(f,face,0,0.215,W); body.append(f)
    f2=arch_frame('sarch2',0.54,0.06,0.008,0.75,G,0.004,0.002); place(f2,face,0,0.25,W); body.append(f2)
    fl=fleur('sfleur',0.22,G); place(fl,face,0,0.41,W); body.append(fl)
# lock plate + ruby
LOCK=[(-0.12,0.13),(0.12,0.13),(0.135,-0.03),(0.0,-0.19),(-0.135,-0.03)]
lp=shape2d('lockplate',[LOCK[::-1]],0.012,0.006,G); place(lp,'F',0,0.66,D+0.03); body.append(lp)
inner=[(x*0.74,y*0.74-0.008) for (x,y) in LOCK]
lr=shape2d('lockrim',[LOCK[::-1],inner],0.009,0.004,G); place(lr,'F',0,0.66,D+0.054); body.append(lr)
bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=8,radius1=1,radius2=1,depth=1)
for v in bm.verts: v.co=Vector((v.co.x*0.07,v.co.y*0.09,(v.co.z+0.5)*0.03))
top=[f for f in bm.faces if f.normal.z>0.9][0]
r1=bmesh.ops.inset_region(bm,faces=[top],thickness=0.012,depth=0.012)
bmesh.ops.inset_region(bm,faces=[top],thickness=0.012,depth=0.006)
gem=obj_from_bm(bm,'ruby',M_GEM); gem.rotation_euler=(R(90),0,0); gem.location=(0,-D-0.06,0.665); body.append(gem)
for k in (-1,1):
    body+=spire('lockpin',(k*0.105,-D-0.045,0.79),0.012,0.05,G)
# hinges (body part)
for x in (-0.33,0.33):
    body.append(box('hingeB',(x-0.055,D+0.024,0.58),(x+0.055,D+0.04,0.79),G,0.004))
# interior coins
IW=W-T; ID=D-T
bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=16,v_segments=8,radius=1)
for v in bm.verts: v.co=Vector((v.co.x*IW,v.co.y*ID,max(v.co.z,-0.2)*0.28+0.56))
body.append(obj_from_bm(bm,'mound',M_COIN))
coins=bmesh.new()
for i in range(150):
    x=random.uniform(-IW*0.92,IW*0.92); y=random.uniform(-ID*0.9,ID*0.9)
    e=1-(x/IW)**2-(y/ID)**2
    if e<0.05: continue
    z=0.56+0.28*math.sqrt(e)+0.004
    tmp=bmesh.new(); bmesh.ops.create_cone(tmp,cap_ends=True,segments=8,radius1=0.05,radius2=0.05,depth=0.011)
    nrm=Vector((x/IW**2*0.28,y/ID**2*0.28,1)).normalized()
    rot=Vector((0,0,1)).rotation_difference(nrm).to_matrix().to_4x4()@Matrix.Rotation(random.uniform(-0.5,0.5),4,'X')@Matrix.Rotation(random.uniform(-0.5,0.5),4,'Y')
    bmesh.ops.transform(tmp,verts=tmp.verts,matrix=Matrix.Translation((x,y,z))@rot)
    me=bpy.data.meshes.new('t'); tmp.to_mesh(me); tmp.free(); coins.from_mesh(me); bpy.data.meshes.remove(me)
body.append(obj_from_bm(coins,'coins',M_COIN))

# ---------------- lid
LW=W-0.005
lid.append(band('shell',-LW,LW,A-0.028,B-0.028,A,B,K,30))
for sx in (1,-1):
    lid.append(halfdisk('endcap',sx*(LW-0.028),sx*(LW+0.03),A-0.004,B-0.004,K,24))
RIBS=[-(LW+0.005),-0.193,0.193,LW+0.005]
for x in RIBS:
    w=0.03
    lid.append(band('rib',x-w,x+w,A-0.012,B-0.012,A+0.032,B+0.032,G,30))
    lid.append(band('ribl',x-w-0.013,x+w+0.013,A-0.006,B-0.006,A+0.013,B+0.013,G,30))
    lid+=spire('ls',(x,0,Z0+B+0.03),0.03,0.17,G)
    for t in (R(38),R(142)):
        p=ell(t,A+0.032,B+0.032)
        lid+=spire('lsm',(x,p.y*0.985,p.z-0.008),0.017,0.075,G)
lid+= [box('lrimF',(-W-0.03,-D-0.03,0.80),(W+0.03,-D+0.02,0.855),G,0.008,2), box('lrimB',(-W-0.03,D-0.02,0.80),(W+0.03,D+0.03,0.855),G,0.008,2)]
for xc in (-0.385,0.0,0.385):
    for tc in (R(125),R(55)):
        if not (xc==0.0 and tc>R(90)):
            fl=fleur('lfleur',0.21,G,0.008,0.003); wrap_to_lid(fl,xc,tc); lid.append(fl)
        for sx in (-1,1):
            sm=fleur('lfs',0.06,G,0.005,0.002,0); wrap_to_lid(sm,xc+sx*0.125,tc+(R(-17) if tc>R(90) else R(17))); lid.append(sm)
    c=fleur('lcrest',0.08,G,0.006,0.003,0); wrap_to_lid(c,xc,R(90.5)); lid.append(c)
for face in ('R','L'):
    f=arch_frame('earch',0.50,0.05,0.022,0.58,G,0.006,0.003); place(f,face,0,Z0+0.055,LW+0.03); lid.append(f)
    fl=fleur('efleur',0.19,G); place(fl,face,0,Z0+0.19,LW+0.03); lid.append(fl)
GAB=[(-0.12,0.0),(0.12,0.0),(0.12,0.06),(0.0,0.24),(-0.12,0.06)]
hp=shape2d('gable',[GAB[::-1],[(x*0.6,y*0.6+0.025) for (x,y) in GAB]],0.012,0.005,G); place(hp,'F',0,0.80,D+0.008); hp.rotation_euler[0]=R(90-14); lid.append(hp)
hb=shape2d('gableback',[GAB[::-1]],0.006,0.002,K); place(hb,'F',0,0.80,D+0.004); hb.rotation_euler[0]=R(90-14); lid.append(hb)
hf=fleur('gfleur',0.10,G,0.006,0.002,0); place(hf,'F',0,0.875,D+0.04); hf.rotation_euler[0]=R(90-14); lid.append(hf)
lid+=spire('hs',(0,-D+0.01,1.03),0.02,0.12,G)
for k in (-1,1): lid+=spire('hs2',(k*0.12,-D-0.025,0.855),0.015,0.09,G)
for x in (-0.33,0.33):
    lid.append(box('hingeL',(x-0.055,D+0.004,0.80),(x+0.055,D+0.02,0.93),G,0.004))

# ornaments on the inside of the lid (seen when open)
def flip_inward(o):
    me=o.data
    for v in me.vertices: v.co.y=-v.co.y; v.co.z=-v.co.z
    return o
for xc in (-0.385,0.0,0.385):
    f=arch_frame('iarch',0.30,0.10,0.014,1.0,G,0.005,0.002)
    flip_inward(f)
    for v in f.data.vertices: v.co.y+=0.2
    wrap_to_lid(f,xc,R(90),A-0.028,B-0.028,-0.001); lid.append(f)
    fl=fleur('ifleur',0.17 if xc==0 else 0.13,G,0.006,0.002); flip_inward(fl); wrap_to_lid(fl,xc,R(90),A-0.028,B-0.028,-0.001); lid.append(fl)
# ---------------- finish: bake transforms, uvs, smoothing, join
def finalize(objs,name):
    bake_xform(objs)
    for o in objs:
        while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
        bm=bmesh.new(); bm.from_mesh(o.data)
        uv=bm.loops.layers.uv.verify()
        for f in bm.faces:
            n=f.normal; ax=max(range(3),key=lambda i:abs(n[i]))
            for l in f.loops:
                c=l.vert.co
                l[uv].uv=(c.y*2,c.z*2) if ax==0 else ((c.x*2,c.z*2) if ax==1 else (c.x*2,c.y*2))
        for e in bm.edges:
            if len(e.link_faces)==2:
                e.smooth = e.link_faces[0].normal.angle(e.link_faces[1].normal,0)<R(38)
        for f in bm.faces: f.smooth=True
        bm.to_mesh(o.data); bm.free()
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]
    bpy.ops.object.join(); j=bpy.context.view_layer.objects.active; j.name=name; j.data.name=name
    bpy.ops.mesh.customdata_custom_splitnormals_clear() if False else None
    return j
B_=finalize(body,'ChestBody')
L_=finalize(lid,'ChestLid')
# hinge pivot
piv=Vector((0,D+0.03,0.80))
L_.data.transform(Matrix.Translation(-piv)); L_.location=piv
# animation: open
L_.rotation_mode='XYZ'
L_.rotation_euler=(0,0,0); L_.keyframe_insert('rotation_euler',frame=1)
L_.rotation_euler=(R(-8),0,0); L_.keyframe_insert('rotation_euler',frame=8)
L_.rotation_euler=(R(-112),0,0); L_.keyframe_insert('rotation_euler',frame=24)
L_.rotation_euler=(R(-104),0,0); L_.keyframe_insert('rotation_euler',frame=30)
act=L_.animation_data.action; act.name='open'
sc.frame_start=1; sc.frame_end=30; sc.frame_set(1)
root=bpy.data.objects.new('Chest_Gold',None); sc.collection.objects.link(root)
B_.parent=root; L_.parent=root
bpy.ops.wm.save_as_mainfile(filepath=ROOT+'/chest_gold.blend')
for o in (B_,L_): o.data.calc_loop_triangles()
print('TRIS', len(B_.data.loop_triangles)+len(L_.data.loop_triangles), 'body',len(B_.data.loop_triangles),'lid',len(L_.data.loop_triangles))
