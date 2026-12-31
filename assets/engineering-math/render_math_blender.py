import bpy, math, os, sys
from mathutils import Vector
from math import sin,cos,pi,exp,sqrt
from pathlib import Path
BASE=Path(sys.argv[sys.argv.index('--')+1]) if '--' in sys.argv and sys.argv.index('--')+1<len(sys.argv) else Path.cwd()
BASE.mkdir(parents=True, exist_ok=True)
COLORS=[(0.015,.04,.13,1),(.015,.16,.47,1),(.025,.58,.70,1),(.16,.80,.65,1),(.94,.73,.27,1)]
def mat(name,c,metal=0.05,rough=.38, emission=0):
    m=bpy.data.materials.new(name);m.diffuse_color=tuple(c);m.use_nodes=True
    p=m.node_tree.nodes.get("Principled BSDF");p.inputs["Base Color"].default_value=c;p.inputs["Metallic"].default_value=metal;p.inputs["Roughness"].default_value=rough
    if emission:p.inputs["Emission"].default_value=c;p.inputs["Emission Strength"].default_value=emission
    return m
def gradient_material():
    m=mat('Scalar field / physically shaded',(.2,.5,.8,1),.25,.27)
    n=m.node_tree.nodes; p=n.get('Principled BSDF');a=n.new('ShaderNodeAttribute');a.attribute_name='scalar_color';m.node_tree.links.new(a.outputs['Color'],p.inputs['Base Color'])
    return m
def mix(v,palette=COLORS):
    v=max(0,min(0.999999,v))*(len(palette)-1);i=int(v);u=v-i;return tuple(palette[i][j]*(1-u)+palette[i+1][j]*u for j in range(4))
def objmesh(name,vertices,faces,material,colors=None,solid=0):
    me=bpy.data.meshes.new(name);me.from_pydata(vertices,[],faces);me.update();ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob);ob.data.materials.append(material)
    for p in me.polygons:p.use_smooth=True
    if colors:
        attr=me.color_attributes.new(name='scalar_color',type='FLOAT_COLOR',domain='POINT')
        for j,c in enumerate(colors):attr.data[j].color=c
    if solid:
        mod=ob.modifiers.new('Solid field thickness','SOLIDIFY');mod.thickness=solid
    return ob
def grid_surface(name,fn,umin,umax,vmin,vmax,n=120,m=100):
    vs=[];cs=[];faces=[]
    for j in range(m+1):
        v=vmin+(vmax-vmin)*j/m
        for i in range(n+1):
            u=umin+(umax-umin)*i/n
            xyz,s=fn(u,v);vs.append(xyz);cs.append(mix(s))
    for j in range(m):
        for i in range(n):
            a=j*(n+1)+i;faces.append((a,a+1,a+n+2,a+n+1))
    return objmesh(name,vs,faces,gradient_material(),cs,.045)
def curve(name,pts,material,r=.012):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.resolution_u=1;cu.bevel_depth=r;cu.bevel_resolution=2
    sp=cu.splines.new('POLY');sp.points.add(len(pts)-1)
    for co,p in zip(pts,sp.points):p.co=(*co,1)
    o=bpy.data.objects.new(name,cu);bpy.context.collection.objects.link(o);o.data.materials.append(material);return o
def plane(name,z,material,size=22):
    bpy.ops.mesh.primitive_plane_add(size=size,location=(0,0,z));o=bpy.context.object;o.name=name;o.data.materials.append(material);return o
def box(name,location,scale,material,bevel=.06):
    bpy.ops.mesh.primitive_cube_add(size=1,location=location);o=bpy.context.object;o.name=name;o.dimensions=scale;bpy.ops.object.transform_apply(location=False,scale=True,rotation=False);o.data.materials.append(material)
    mod=o.modifiers.new('Precision edge','BEVEL');mod.width=bevel;mod.segments=3
    o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');return o
def ball(name,p,r,material):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,radius=r,location=p);o=bpy.context.object;o.name=name;o.data.materials.append(material)
    for f in o.data.polygons:f.use_smooth=True
    return o
def look(obj,target):
    obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
def light(loc,power,color,size,target=(0,0,0)):
    data=bpy.data.lights.new('Softbox','AREA');data.energy=power;data.color=color;data.shape='DISK';data.size=size
    o=bpy.data.objects.new('Softbox',data);bpy.context.collection.objects.link(o);o.location=loc;look(o,target)
def setup(name,dark,camera,target,ortho,res):
    bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
    s=bpy.context.scene;s.render.engine='BLENDER_EEVEE';s.eevee.taa_render_samples=48;s.eevee.use_gtao=True;s.eevee.gtao_distance=3;s.eevee.gtao_factor=1.25
    s.eevee.use_bloom=False;s.eevee.use_ssr=True
    s.render.resolution_x,s.render.resolution_y=res;s.render.resolution_percentage=100;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGB'
    s.world.color=(.035,.04,.06) if dark else (.65,.75,.86)
    s.world.use_nodes=True;s.world.node_tree.nodes['Background'].inputs['Color'].default_value=(.025,.035,.06,1) if dark else (.44,.51,.64,1)
    s.world.node_tree.nodes['Background'].inputs['Strength'].default_value=.45 if dark else .7
    s.view_settings.view_transform='Filmic';s.view_settings.look='Medium High Contrast';s.view_settings.exposure=0.4 if dark else 0
    bpy.ops.object.camera_add(location=camera);cam=bpy.context.object;cam.data.type='ORTHO';cam.data.ortho_scale=ortho;look(cam,target);s.camera=cam
    light((0,-5,9),1700,(.75,.86,1),5)
    light((-6,3,7),1900,(.42,.70,1),5)
    light((5,6,5),1900,(1,.72,.4),4)
    light((6,-5,4),850,(.45,1,.92),4)
    return s
def draw_deck(dark=True,width=9,height=7,z=-.15):
    material=mat('Anodized base',(.016,.027,.057,1) if dark else (.54,.62,.74,1),.34,.3)
    box('Machined presentation substrate',(0,0,z-.22),(width,height,.30),material,.1)
    ln=mat('Reference-grid etched lines',(.13,.23,.36,1) if dark else (.24,.35,.48,1),.18,.38)
    for i in range(-int(width),int(width)+1):
        x=i/2
        if abs(x)<width/2-.01:curve('Etched x',[(x,-height/2+.14,z-.06),(x,height/2-.14,z-.06)],ln,.007)
    for i in range(-int(height),int(height)+1):
        y=i/2
        if abs(y)<height/2-.01:curve('Etched y',[(-width/2+.14,y,z-.06),(width/2-.14,y,z-.06)],ln,.007)
    return ln
def analytic(x,y):
    return .62*cos(1.06*x)*sin(1.12*y)+.82*exp(-((x+1.12)**2+(y-.62)**2)/2.4)-.48*exp(-((x-1.85)**2+(y+1.34)**2)/1.1)+.22*sin(.8*x+.3*y)
def fieldfn(x,y,shift=1.9):
    z=analytic(x,y);return ((x,y,z+shift),(z+1.10)/2.35)
def field_lines(fn,umin,umax,vmin,vmax,material,count=18,thick=.010):
    for i in range(count+1):
        u=umin+(umax-umin)*i/count;pts=[fn(u,vmin+(vmax-vmin)*j/110)[0] for j in range(111)];curve('Iso-parametric u',[(x,y,z+.023) for x,y,z in pts],material,thick)
        v=vmin+(vmax-vmin)*i/count;pts=[fn(umin+(umax-umin)*j/110,v)[0] for j in range(111)];curve('Iso-parametric v',[(x,y,z+.023) for x,y,z in pts],material,thick)
def contours(fn,levels,deckz,extentx=3.6,extenty=2.55,n=120):
    # Marching squares of the analytic scalar field on a horizontal reference plane.
    for k,lv in enumerate(levels):
        m=mat('Isocontour '+str(k),mix(k/(len(levels)-1)),.1,.4,.16)
        for ix in range(n):
            x=-extentx+2*extentx*ix/n;dx=2*extentx/n
            for iy in range(n):
                y=-extenty+2*extenty*iy/n;dy=2*extenty/n
                corners=[(x,y),(x+dx,y),(x+dx,y+dy),(x,y+dy)]
                vals=[fn(*p)-lv for p in corners];cross=[]
                for a,b in [(0,1),(1,2),(2,3),(3,0)]:
                    if vals[a]*vals[b]<0:
                        q=vals[a]/(vals[a]-vals[b]);cross.append((corners[a][0]+q*(corners[b][0]-corners[a][0]),corners[a][1]+q*(corners[b][1]-corners[a][1]),deckz))
                if len(cross)==2:curve('Level curve',cross,m,.010)
                elif len(cross)==4:
                    curve('Level curve',cross[:2],m,.010);curve('Level curve',cross[2:],m,.010)
def render(s,name):
    s.render.filepath=str(BASE/(name+'.png'));bpy.ops.render.render(write_still=True)
def hero():
    s=setup('hero',True,(10,-12,9),(0,0,.85),11.7,(1450,1100))
    floor=mat('Dark architecture',(.006,.012,.026,1),.11,.55);plane('Studio infinity',-.65,floor,200)
    draw_deck(True,8.4,6.6,-.25)
    # Upper analytic field, finely meshed and lit; lower contour projection expressed as iso-level layers.
    zfn=lambda x,y:fieldfn(x,y,1.60)
    grid_surface('Analytic two-dimensional scalar field',zfn,-3.6,3.6,-2.55,2.55,135,105)
    wire=mat('Fine surface grid',(.03,.16,.25,1),.25,.36)
    field_lines(zfn,-3.6,3.6,-2.55,2.55,wire,23,.008)
    # Four exact edge traces in pale cyan on floating surface.
    rim=mat('Boundary trace',(.20,.84,.88,1),.4,.25,.3)
    for u in [-3.6,3.6]:curve('Field boundary',[zfn(u,-2.55+5.1*j/100)[0] for j in range(101)],rim,.026)
    for v in [-2.55,2.55]:curve('Field boundary',[zfn(-3.6+7.2*j/100,v)[0] for j in range(101)],rim,.026)
    # Orthogonal projection, with actual scalar field color (not a numerical solution).
    def proj(x,y):
        z=analytic(x,y);return ((x,y,-.19),(z+1.10)/2.35)
    lower=grid_surface('Reference scalar projection',proj,-3.6,3.6,-2.55,2.55,135,105)
    # Structural measuring/coordinate columns connect layer corners.
    supports=mat('Coordinate columns',(.18,.32,.47,1),.55,.23)
    for x,y in [(-3.6,-2.55),(-3.6,2.55),(3.6,-2.55),(3.6,2.55)]:
        z=zfn(x,y)[0][2];curve('Projection line',[(x,y,-.15),(x,y,z)],supports,.023)
        ball('Reference sample',(x,y,z),.052,rim)
    # Thin exact contour curves at z-plane projected from analytic level values — use long level curves from surface-intersection algorithm efficiently.
    # Add sample vector arrows as independent geometric annotations instead of pretending PDE residual.
    render(s,'hero-analytic-field')
def geometry():
    s=setup('geometry',False,(10,-13,10),(0,0,.80),11.1,(1280,820))
    floor=mat('Pale studio',(.80,.87,.94,1),0,.70);plane('Studio',-.6,floor,200)
    draw_deck(False,8.3,6.5,-.2)
    def fn(u,v):
        x=u+.18*sin(.85*v)*cos(.7*u);y=v+.20*sin(1.1*u)*cos(.65*v);z=1.40+.34*u*sin(.55*v)+.45*cos(.9*u)*cos(1.1*v)
        return ((x,y,z),(z-.35)/2.6)
    grid_surface('Curvilinear analytic parameterization',fn,-3.65,3.65,-2.65,2.65,115,95)
    ink=mat('Parametric element edges',(.038,.11,.20,1),.12,.32)
    field_lines(fn,-3.65,3.65,-2.65,2.65,ink,18,.014)
    base=mat('Control lattice',(.12,.25,.42,1),.2,.36)
    nodes=mat('Parameter samples',(.98,.55,.13,1),.24,.24)
    # Show quadrature-like parameter samples as schematic geometry samples, not validated FEM nodes.
    for j in range(7):
        for i in range(9):
            u=-3.65+7.3*i/8;v=-2.65+5.3*j/6;x,y,z=fn(u,v)[0]
            ball('Geometry sample',(x,y,z+.032),.037,nodes)
            if i%4==0 and j%3==0:curve('Coordinate guide',[(x,y,-.10),(x,y,z)],base,.016)
    render(s,'computational-mathematics')
def network():
    s=setup('network',False,(11,-13,12),(0,0,.50),13.0,(1280,820))
    floor=mat('Pale studio',(.77,.83,.91,1),0,.72);plane('Studio',-.65,floor,200)
    draw_deck(True,10.2,7.7,-.18)
    # An entirely synthetic 18-node graph; positions are explicit mathematical spiral / ring coordinates.
    points=[(0,0)]+[(1.9*cos(2*pi*i/6+.22),1.66*sin(2*pi*i/6+.22)) for i in range(6)]+[(4.0*cos(2*pi*i/11+.10),3.0*sin(2*pi*i/11+.10)) for i in range(11)]
    weights=[.3+.5*(.5+.5*sin(i*1.78+.2)) for i in range(len(points))]
    edge=mat('Conductive links',(.08,.48,.79,1),.52,.28,.08);edge2=mat('Secondary links',(.25,.78,.77,1),.22,.3,.06)
    metallic=mat('Bus pedestals',(.09,.13,.19,1),.55,.27)
    for i,(x,y) in enumerate(points):
        r=.16+.16*weights[i];h=.55+weights[i]*.68
        box('Synthetic network bus',(x,y,h/2-.10),(.38+weights[i]*.15,.38+weights[i]*.15,h),metallic,.06)
        ball('Bus node',(x,y,h-.08),r,mat('Synthetic node '+str(i),mix(.2+.7*weights[i]),.24,.25,.09))
        for d,j in sorted((math.hypot(x-X,y-Y),j) for j,(X,Y) in enumerate(points) if j!=i)[:3]:
            if j<i:continue
            X,Y=points[j];h2=.55+weights[j]*.68;z=h-.08;z2=h2-.08
            pts=[(x+(X-x)*k/24,y+(Y-y)*k/24,z+(z2-z)*k/24+.19*sin(pi*k/24)) for k in range(25)]
            curve('Synthetic network connection',pts,edge if d<2.5 else edge2,.032 if d<2.5 else .023)
    render(s,'energy-networks')
def ai():
    s=setup('ai',False,(12,-12,9),(0,0,.95),12.8,(1280,820))
    floor=mat('Pale studio',(.80,.87,.95,1),0,.72);plane('Studio',-.65,floor,200)
    draw_deck(True,10,7,-.18)
    # Deterministic illustrative feed-forward graph with 3x3 input grid, two hidden layers and output grid.
    layers=[(-3.95,3,3),(-1.35,3,4),(1.25,3,4),(3.95,2,3)]
    ps=[];mats=[]
    for k,(x,ny,nz) in enumerate(layers):
        pts=[]
        top=.70+(nz-1)*.74;sep=2.0
        for j in range(ny):
            for h in range(nz):pts.append((x,(j-(ny-1)/2)*1.04,.70+h*.74))
        ps.append(pts);mats.append(mat('Layer '+str(k+1),COLORS[k+1],.21,.23,.18 if k==3 else 0))
        rail=mat('Layer frame',(.13,.24,.36,1),.45,.32)
        for y in [-(ny-1)*.52-.34,(ny-1)*.52+.34]:
            curve('Layer reference frame',[(x,y,.38),(x,y,top+.37)],rail,.025)
        for z in [.38,top+.37]:curve('Layer reference frame',[(x,-(ny-1)*.52-.34,z),(x,(ny-1)*.52+.34,z)],rail,.025)
    connects=mat('Graph edges',(.08,.24,.42,1),.35,.31)
    hot=mat('Highlighted activation path',(.85,.55,.12,1),.33,.28,.10)
    for k in range(3):
        for i,p in enumerate(ps[k]):
            dst=sorted((sum((p[a]-q[a])**2 for a in (1,2)),j,q) for j,q in enumerate(ps[k+1]))
            for _,j,q in dst[:3]:
                P=[p]+[((p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2+.055)]+[q];curve('Layer connection',P,hot if i%5==0 and j%4==0 else connects,.016 if i%5 else .022)
    for k,pts in enumerate(ps):
        for p in pts:ball('Illustrative neural node',p,.112 if k in (1,2) else .14,mats[k])
    # Small analytic activation response surface as a front strip, exact sigmoid product.
    def activation(u,v):
        a=1/(1+exp(-(1.8*u-1.2*v)));return ((u*1.15,-2.4+v*.35,.08+a*.51),a)
    grid_surface('Synthetic analytic activation function',activation,-2.8,2.8,-1.0,1.0,80,40)
    render(s,'scientific-ai')
for name,fn in [('hero',hero),('geometry',geometry),('network',network),('ai',ai)]:
    print('RENDERING',name,flush=True);fn()
