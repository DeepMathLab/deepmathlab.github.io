import bpy, math, os, sys, random
from mathutils import Vector
from pathlib import Path
from math import sin,cos,pi,sqrt
random.seed(17)
ROOT=Path(__file__).parent
def reset():
    bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
    for d in bpy.data.materials: bpy.data.materials.remove(d)
def mat(name,c,metal=0,rough=.4):
    m=bpy.data.materials.new(name); m.diffuse_color=(*c,1); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*c,1); p.inputs['Metallic'].default_value=metal; p.inputs['Roughness'].default_value=rough
    return m
def std():
    global blue,black,steel,alu,pcb,teal,white,copper,glass,orange
    blue=mat('Engineering blue anodized',(0.035,.16,.33),.65,.28); black=mat('Black polymers',(.025,.03,.035),.15,.45); steel=mat('Brushed stainless steel',(.30,.37,.43),.8,.27); alu=mat('Aluminium',(.60,.65,.7),.75,.28); pcb=mat('Green solder mask',(.016,.17,.085),.28,.34); teal=mat('Teal powder-coated',(.02,.43,.42),.2); white=mat('Ceramic polymer',(.76,.81,.85),.05,.32); copper=mat('Copper conductors',(.73,.35,.095),.75,.26); glass=mat('Lens',(.025,.1,.13),.8,.15);orange=mat('Orange powdercoat',(.93,.29,.03),.25,.3)
def apply(obj,m):
    obj.data.materials.append(m); return obj
def box(name,loc,size,m,bev=.02):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object;o.name=name;o.dimensions=size;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bev>0:
      b=o.modifiers.new('Machined edge radius','BEVEL');b.width=bev;b.segments=3
      o.data.use_auto_smooth=True; o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    return apply(o,m)
def cyl(name,loc,r,dep,m,rot=(0,0,0),vertices=48):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=dep,location=loc,rotation=rot); o=bpy.context.object;o.name=name
    for p in o.data.polygons: p.use_smooth=True
    b=o.modifiers.new('Edge radius','BEVEL');b.width=min(.02,dep/8);b.segments=2;o.data.use_auto_smooth=True;o.modifiers.new('Normals','WEIGHTED_NORMAL')
    return apply(o,m)
def pipe(name,a,b,r,m):
    d=Vector(b)-Vector(a); q=d.to_track_quat('Z','Y'); return cyl(name,(Vector(a)+Vector(b))/2,r,d.length,m,q.to_euler(),24)
def path(name,pts,m,r=.02):
    cu=bpy.data.curves.new(name,'CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=3
    s=cu.splines.new('POLY');s.points.add(len(pts)-1)
    for p,v in zip(s.points,pts):p.co=(*v,1)
    ob=bpy.data.objects.new(name,cu); bpy.context.collection.objects.link(ob);return apply(ob,m)
def donut(name,loc,major,minor,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=major,minor_radius=minor,major_segments=80,minor_segments=16,location=loc,rotation=rot)
    o=bpy.context.object;o.name=name
    for p in o.data.polygons:p.use_smooth=True
    return apply(o,m)
def text(name,loc,body,size,m,rot=(0,0,0)):
    data=bpy.data.curves.new(name,'FONT'); data.body=body;data.size=size;data.extrude=.0003;data.align_x='CENTER';data.align_y='CENTER';o=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;return apply(o,m)
def stage(cam,center,scale):
    ground=mat('Light neutral engineering studio',(.76,.79,.82),0,.62)
    box('Seamless stage',(0,0,-.1),(200,200,.2),ground,0)
    scene=bpy.context.scene; scene.render.engine='CYCLES';scene.cycles.samples=20;scene.cycles.use_denoising=True;scene.cycles.max_bounces=5
    scene.world.color=(.22,.22,.22)
    for name,loc,power,size in [('Overhead softbox',(0,-1,10),1500,8),('Side key',(7,-5,6),1200,6),('Rim',(-5,6,5),1000,5)]:
      bpy.ops.object.light_add(type='AREA',location=loc); o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector(center)-o.location).to_track_quat('-Z','Y').to_euler()
    bpy.ops.object.camera_add(location=cam); camera=bpy.context.object; camera.rotation_euler=(Vector(center)-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=scale;scene.camera=camera
    scene.render.resolution_x=1152;scene.render.resolution_y=768;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.render.film_transparent=False
    scene.view_settings.view_transform='Filmic'; scene.view_settings.look='Medium High Contrast';scene.view_settings.exposure=0
def board(loc=(0,0,.1),scale=1):
    x,y,z=loc
    def L(a,b,c):return(x+a*scale,y+b*scale,z+c*scale)
    def B(n,a,b,c,S,m,bev=.02):return box(n,L(a,b,c),[s*scale for s in S],m,bev*scale)
    B('Embedded control board',0,0,0,(2.70,1.78,.08),pcb,.06)
    for px in [-1.12,1.12]:
      for py in [-.68,.68]:
        cyl('Mount pad',L(px,py,.047),.087*scale,.018*scale,copper)
    B('Microcontroller',-.20,0,.11,(.68,.62,.13),black)
    for j in range(14):
      pos=-.28+j*.043
      for a in [-1,1]:
        B('QFP pin',pos,a*.35,.052,(.025,.135,.021),steel,.003)
        B('QFP side pin',-.20+a*.38,pos+.05,.052,(.134,.025,.021),steel,.003)
    B('USB interface',-1.21,0,.13,(.64,.54,.22),alu,.04)
    B('USB socket shadow',-1.54,0,.14,(.03,.32,.10),black,.005)
    B('Power connector',-.98,-.65,.13,(.38,.32,.20),black)
    B('Crystal oscillator',.55,.02,.10,(.28,.15,.095),steel)
    for sy in [-.68,.68]:
      B('Female header',.16,sy,.16,(1.72,.18,.20),black,.025)
      for j in range(13):
        B('Gold socket',-.61+j*.125,sy,.267,(.055,.055,.018),copper,.005)
    for i in range(22):
      px=random.uniform(-.75,1.1); py=random.uniform(-.48,.48)
      if -.64<px<.26 and -.37<py<.37:continue
      B('Surface mount capacitor',px,py,.058,(.075,.041,.035),white,.004)
    for j in range(6):
      y0=.45-j*.145
      path('Copper trace',[L(.2,y0,.046),L(.6,y0,.046),L(.9,y0+.1,.046),L(1.10,y0+.1,.046)],copper,.008*scale)
    text('Solder mask marking',L(.74,.22,.051),'CONTROL',.12*scale,white)
def wheel(x,y,z,r=.62,w=.34):
    cyl('Rubber tire',(x,y,z),r,w,black,(pi/2,0,0))
    for j in range(32):
      a=2*pi*j/32; o=box('Tread block',(x+(r-.01)*cos(a),y,z+(r-.01)*sin(a)),(.15,w*.82,.09),black,.015);o.rotation_euler[1]=-a+pi/2
    cyl('Alloy wheel',(x,y+(w/2+.015)*(1 if y>0 else -1),z),r*.61,.045,alu,(pi/2,0,0))
    cyl('Hub',(x,y+(w/2+.045)*(1 if y>0 else -1),z),r*.21,.04,steel,(pi/2,0,0))
    for j in range(6):
      a=2*pi*j/6; yy=y+(w/2+.045)*(1 if y>0 else -1)
      cyl('Wheel bolts',(x+r*.42*cos(a),yy,z+r*.42*sin(a)),.045,.035,black,(pi/2,0,0),16)
def rc_car():
    reset();std()
    for x in [-1.65,1.65]:
      pipe('Wheel axle',(x,-1.3,.64),(x,1.3,.64),.09,steel)
      for y in [-1.25,1.25]:wheel(x,y,.64)
    box('Laser-cut chassis',(0,0,.78),(3.9,2.0,.20),blue,.12)
    for x in [-1.65,1.65]:
      box('Gearbox',(x,0,.98),(.56,.63,.36),steel)
      pipe('Drive shaft',(x,-.9,.83),(x,.9,.83),.055,steel)
      for y in [-.75,.75]:
        a=(x,y,.83);b=(x*.8,y*.7,1.4);pipe('Coilover damper',a,b,.055,alu)
        vec=Vector(b)-Vector(a);v=vec.normalized();n=v.cross(Vector((0,1,0))).normalized();k=v.cross(n)
        pts=[Vector(a)+vec*(j/160)+.112*(cos(2*pi*6*j/160)*n+sin(2*pi*6*j/160)*k) for j in range(161)]
        path('Coil spring',pts,orange,.026)
    box('Li-ion battery housing',(-.9,0,1.05),(1.12,1.1,.36),black,.08)
    for y in [-.36,.36]:box('Battery retaining bracket',(-.9,y,1.24),(1.21,.13,.10),orange,.025)
    board((.43,0,1.10),.52)
    box('Camera gimbal',(1.40,0,1.52),(.38,.8,.46),black)
    cyl('Camera lens',(1.62,0,1.56),.20,.25,glass,(0,pi/2,0))
    box('Ultrasonic module',(1.92,0,1.07),(.12,.8,.30),pcb)
    for y in [-.20,.20]:cyl('Ultrasonic transducer',(2.02,y,1.07),.13,.20,alu,(0,pi/2,0))
    path('Power cable',[(-.43,.18,1.28),(-.22,.45,1.42),(.25,.54,1.35),(.60,.15,1.20)],orange,.045)
    path('Ground cable',[(-.43,-.15,1.27),(-.18,-.43,1.38),(.34,-.49,1.2)],black,.04)
    stage((6.8,-8.5,6.2),(0,0,.72),6.3)
def printer():
    reset();std()
    # Cartesian frame, extruded rails
    for x in [-1.8,1.8]:
      for y in [-1.42,1.42]:
        box('Vertical aluminium extrusion',(x,y,1.85),(.16,.16,3.6),black)
        for i in [-1,1]:
          box('T-slot',(x+i*.081,y,1.85),(.016,.055,3.5),alu,.004)
    for z in [.15,3.6]:
      for y in [-1.42,1.42]:box('Cross extrusion',(0,y,z),(3.75,.16,.16),black)
      for x in [-1.8,1.8]:box('Depth extrusion',(x,0,z),(.16,2.95,.16),black)
    box('Electronics base',(0,0,.28),(3.4,2.65,.37),blue,.07)
    for x in [-1.10,1.1]:pipe('Y axis guide',(x,-1.15,.6),(x,1.17,.6),.06,steel)
    box('Print bed',(0,0,.75),(2.6,2.12,.16),alu,.06)
    box('Build plate',(0,0,.85),(2.49,2.03,.035),black,.03)
    # printed loft vase shell and layer lines
    def vr(z):return .31 + .17*(sin(z*4.5)**2) + .06*cos(z*12)
    verts=[];faces=[];N=64;M=80
    for j in range(M+1):
      z=.88+j*.018; rr=vr(j*.018)
      for k in range(N):
        a=2*pi*k/N;r=rr*(1+.05*cos(a*8)); verts.append((.6+r*cos(a),.04+r*sin(a),z))
    for j in range(M):
      for k in range(N):faces.append((j*N+k,j*N+(k+1)%N,(j+1)*N+(k+1)%N,(j+1)*N+k))
    me=bpy.data.meshes.new('Lofted printed geometry');me.from_pydata(verts,[],faces);me.update();o=bpy.data.objects.new('Layered PLA vase',me);bpy.context.collection.objects.link(o); apply(o,teal)
    for p in me.polygons:p.use_smooth=True
    sol=o.modifiers.new('Printed wall','SOLIDIFY');sol.thickness=.035
    for j in range(0,M+1,4):
      z=.88+j*.018;rr=vr(j*.018);pts=[(.6+rr*(1+.05*cos(2*pi*k/N*8))*cos(2*pi*k/N),.04+rr*(1+.05*cos(2*pi*k/N*8))*sin(2*pi*k/N),z) for k in range(N+1)];path('Extrusion layer',pts,teal,.009)
    for x in [-1.55,1.55]:pipe('Lead screw',(x,-.5,.6),(x,-.5,3.4),.055,steel)
    box('X linear rail',(0,-.02,2.63),(3.3,.18,.22),alu)
    box('Timing belt',(0,-.13,2.65),(3.2,.055,.06),black,.005)
    box('Tool carriage',(.6,-.02,2.63),(.56,.49,.54),blue)
    cyl('Nozzle throat',(.6,0,2.31),.08,.18,copper)
    bpy.ops.mesh.primitive_cone_add(vertices=32,radius1=.028,radius2=.10,depth=.14,location=(.6,0,2.18));apply(bpy.context.object,copper)
    cyl('Filament spool',(0,1.22,4.0),.55,.27,black,(pi/2,0,0))
    for j in range(7):donut('Filament winding',(0,1.22-.09+j*.03,4.0),.40,.028,teal,(pi/2,0,0))
    pts=[(0,1.22,4.43),(.22,.65,4.28),(.60,.24,3.92),(.60,-.02,2.89)];path('Filament feed path',pts,teal,.028)
    stage((7,-8,6.2),(0,0,2.05),8.6)
def electronics():
    reset();std();board((0,0,.22),1.25)
    # sensor board and jumper wiring
    box('Ultrasonic ranging board',(2.2,0,.245),(.85,1.40,.10),pcb,.08)
    for y in [-.39,.39]:
      cyl('Ultrasonic emitter or receiver',(2.2,y,.44),.27,.28,alu)
      cyl('Transducer grille',(2.2,y,.586),.20,.02,black)
      for j in range(8):
        a=2*pi*j/8;cyl('Grille hole',(2.2+.11*cos(a),y+.11*sin(a),.598),.02,.01,steel,vertices=12)
    box('OLED display carrier',(-.8,1.75,.21),(1.6,.9,.11),pcb,.07)
    box('Display black bezel',(-.8,1.75,.31),(1.38,.70,.13),black,.03)
    screen=mat('Display glass',(.01,.02,.04),.32,.13)
    box('Display panel',(-.8,1.75,.385),(1.20,.56,.014),screen,.01)
    pts=[(-1.36+1.1*i/30,1.75+.12*sin(i/3),.401) for i in range(31)]
    path('Illustrative signal graph',pts,teal,.017)
    for j,m in enumerate([orange,black,teal,white]):
      path('Jumper wire',[(.11+j*.15,.85,.50),(.25+j*.14,1.0,.74),(.50+j*.17,1.33,.81),(1.7+j*.13,.63,.65),(1.82+j*.08,.48,.4)],m,.026)
    box('Solderless breadboard',(0,-1.92,.18),(3.2,1.05,.22),white,.06)
    for k in range(24):
      for j in [-.27,-.11,.12,.28]:
        cyl('Breadboard contact',(-1.35+k*.118,-1.92+j,.297),.024,.014,black,vertices=12)
    for j in [-1.78,-2.21]:path('Power rail',[(-1.45,j,.305),(1.45,j,.305)],orange if j>-2 else blue,.012)
    for i in range(3):
      x=-.8+i*.6; pipe('Component lead',(x,-1.63,.31),(x,-1.63,.62),.018,steel)
      pipe('Component lead',(x+.24,-1.63,.31),(x+.24,-1.63,.62),.018,steel)
      pipe('Resistor',(x,-1.63,.62),(x+.24,-1.63,.62),.045,copper)
    stage((5.8,-6.3,8.8),(0,0,.25),7.4)
def gokart():
    reset();std()
    for x in [-2,2]:
      pipe('Axle',(x,-1.55,.74),(x,1.55,.74),.10,steel)
      for y in [-1.64,1.64]:wheel(x,y,.75,.72,.44)
    # welded steel tube frame, rounded front
    for y in [-1.15,1.15]:
      pipe('Main longitudinal chassis rail',(-2.0,y,.60),(2.0,y,.60),.12,blue)
      pipe('Seat support',(-.85,y,.62),(.45,y,.95),.09,steel)
    for x in [-2.0,-.65,.7,2.0]:pipe('Cross member',(x,-1.15,.60),(x,1.15,.60),.105,blue)
    for x in [-2,2]:
      pipe('Bumper',(x*1.15,-.8,.55),(x*1.15,.8,.55),.115,blue)
      for y in [-.8,.8]:pipe('Bumper corner',(x,y*1.43,.60),(x*1.15,y,.55),.11,blue)
    # seat pan and backrest
    box('Seat shell',(-.25,0,1.07),(1.10,1.05,.18),black,.15)
    back=box('Seat back',(-.85,0,1.55),(.19,1.05,1.09),black,.12);back.rotation_euler[1]=-.26
    box('Battery pack',(-1.58,0,.88),(1.0,1.65,.32),blue,.07)
    for y in [-.51,.51]:box('Battery bracket',(-1.58,y,1.055),(1.16,.12,.09),orange,.012)
    cyl('Brushless drive motor',(-2.02,.40,.91),.28,.70,steel,(pi/2,0,0))
    for j in range(7):donut('Motor cooling fins',(-2.02,.10+j*.105,.91),.28,.018,steel,(pi/2,0,0))
    cyl('Drive sprocket',(-2.02,1.18,.75),.30,.075,steel,(pi/2,0,0))
    cyl('Brake disc',(-2.0,-.98,.75),.28,.05,alu,(pi/2,0,0))
    for j in range(8):a=2*pi*j/8;cyl('Brake disk holes',(-2.0+.19*cos(a),-1.014,.75+.19*sin(a)),.032,.03,black,(pi/2,0,0),16)
    pipe('Steering shaft',(1.58,0,.69),(.95,0,1.65),.067,steel)
    donut('Steering wheel',(.95,0,1.75),.37,.052,black,(0,pi/4,0))
    for a in [0,2*pi/3,4*pi/3]:pipe('Steering spokes',(.95,0,1.75),(.95+.26*cos(a),.32*sin(a),1.75-.26*cos(a)),.032,steel)
    for y in [-.25,.25]:
      box('Pedal',(1.8,y,.84),(.12,.20,.29),black,.035)
    path('HV cable',[(-1.09,.4,1.06),(-1.42,.73,1.19),(-2.02,.78,1.15)],orange,.06)
    stage((7,-9,6.6),(0,0,.9),7.8)
def numerical():
    reset();std()
    # stylized exact analytic benchmark surface, not real measurements or lab result
    palette=[mat('Level %s'%i,(.035+.12*i/8,.12+.65*i/8,.40+.30*(1-i/8)),.15,.30) for i in range(9)]
    N=66;v=[];faces=[]
    for i in range(N+1):
      x=-2.65+i*5.30/N
      for j in range(N+1):
        y=-1.8+j*3.60/N
        z=.37+1.35*math.exp(-.28*(x*x+y*y))+.27*sin(2.6*x)*cos(2.15*y)
        v.append((x,y,z))
    for i in range(N):
      for j in range(N):faces.append((i*(N+1)+j,i*(N+1)+j+1,(i+1)*(N+1)+j+1,(i+1)*(N+1)+j))
    mesh=bpy.data.meshes.new('Illustrative scalar field');mesh.from_pydata(v,[],faces);mesh.update();o=bpy.data.objects.new('Analytical surface',mesh);bpy.context.collection.objects.link(o)
    for m in palette:mesh.materials.append(m)
    for p in mesh.polygons:p.use_smooth=True;p.material_index=max(0,min(8,int(8*(sum(v[k][2] for k in p.vertices)/4-.1)/1.9)))
    for i in range(0,N+1,6):path('Surface isolines',[v[i*(N+1)+j] for j in range(N+1)],white,.006)
    for j in range(0,N+1,6):path('Surface isolines',[v[i*(N+1)+j] for i in range(N+1)],white,.006)
    # axis frame and coordinate grid, mathematical not measured
    for x in [-2.65,-1.325,0,1.325,2.65]:path('Coordinate grid',[(x,-1.8,.025),(x,1.8,.025)],steel,.014)
    for y in [-1.8,-.9,0,.9,1.8]:path('Coordinate grid',[(-2.65,y,.025),(2.65,y,.025)],steel,.014)
    path('Axis x',[(-2.85,-2,.08),(2.85,-2,.08)],black,.025)
    path('Axis y',[(-2.85,-2,.08),(-2.85,2,.08)],black,.025)
    path('Axis z',[(-2.85,-2,.08),(-2.85,-2,2.0)],black,.025)
    for x in [-2.65,-1.325,0,1.325,2.65]:path('Axis tick',[(x,-2,.08),(x,-2.1,.08)],black,.02)
    stage((5.6,-7.8,6.6),(0,0,.65),8.0)
def woodwork():
    reset();std()
    wood=mat('Oiled pale timber',(.42,.22,.09),0,.64)
    nt=wood.node_tree;pr=nt.nodes.get('Principled BSDF');tex=nt.nodes.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=5;tex.inputs['Detail'].default_value=3
    mapping=nt.nodes.new('ShaderNodeVectorMath');mapping.operation='MULTIPLY';mapping.inputs[1].default_value=(.6,22,14)
    co=nt.nodes.new('ShaderNodeTexCoord');ramp=nt.nodes.new('ShaderNodeValToRGB');ramp.color_ramp.elements[0].position=.18;ramp.color_ramp.elements[0].color=(.23,.095,.033,1);ramp.color_ramp.elements[1].position=.85;ramp.color_ramp.elements[1].color=(.81,.48,.21,1)
    nt.links.new(co.outputs['Generated'],mapping.inputs[0]);nt.links.new(mapping.outputs[0],tex.inputs['Vector']);nt.links.new(tex.outputs['Fac'],ramp.inputs['Fac']);nt.links.new(ramp.outputs['Color'],pr.inputs['Base Color'])
    bench=mat('Workbench',(.30,.34,.38),.3,.52)
    box('Machine table',(0,0,.08),(5.7,3.9,.16),bench,.055)
    # dimensioned lap-joint practice frame; illustrative, not a real student build
    for y in [-.92,.92]:
      box('Long timber',(0,y,.34),(3.8,.31,.36),wood,.025)
    for x in [-1.74,1.74]:
      box('End rail',(x,0,.34),(.32,1.68,.36),wood,.025)
    # two sample perpendicular components at the side
    box('Cross lap specimen',(0,-.2,.82),(1.75,.55,.36),wood,.02)
    b=box('Cross lap arm',(.15,-.2,.91),(.48,1.55,.22),wood,.02)
    for x in [-1.74,1.74]:
      for y in [-.92,.92]:
        for dx in [-.07,.07]:cyl('Pilot hole screw head',(x+dx,y,.532),.043,.024,steel)
    # two clamps, threaded spindle and fixed jaws
    for y in [-1.23,1.23]:
      box('Clamp steel bar',(0,y,.25),(4.25,.10,.10),steel,.02)
      for sx in [-1,1]:
        x=sx*2.05;box('Clamp head',(x,y,.47),(.23,.18,.53),blue,.04)
        box('Clamping pad',(x-sx*.21,y,.55),(.28,.18,.20),black,.025)
      pipe('Clamp screw',(1.94,y,.55),(2.50,y,.55),.055,steel)
      pipe('Clamp T-handle',(2.5,y-.23,.55),(2.5,y+.23,.55),.045,orange)
    # machinist square, not a functional instruction diagram
    box('Square blade',(-1.15,.12,.148),(1.58,.09,.03),alu,.007)
    box('Square stock',(-1.91,.52,.19),(.12,1.03,.10),blue,.02)
    for i in range(14):box('Ruler graduations',(-1.84+i*.10,.155,.167),(.008,.035 if i%2 else .058,.003),black,.001)
    # drill bit and carpenter pencil on table
    pipe('Steel drill bit',(.9,.60,.19),(1.75,.6,.19),.037,steel)
    for j in range(6):donut('Drill flute representation',(.92+j*.11,.60,.19),.039,.008,steel,(0,pi/2,0))
    p=box('Carpenter pencil',(.1,1.65,.19),(1.10,.12,.075),orange,.018);p.rotation_euler[2]=.15
    stage((5.7,-7.5,7.8),(0,0,.4),7.8)
def main():
    for name,fn in [('rc-car',rc_car),('3d-printer',printer),('embedded-electronics',electronics),('electric-kart',gokart),('numerical-surface',numerical),('woodworking',woodwork)]:
      if len(sys.argv)>1 and '--' in sys.argv and name not in sys.argv[sys.argv.index('--')+1:]:continue
      fn()
      bpy.context.scene.render.filepath=str(ROOT/(name+'.png'))
      bpy.ops.render.render(write_still=True)
      print('COMPLETE',name,flush=True)
if __name__=='__main__':main()
