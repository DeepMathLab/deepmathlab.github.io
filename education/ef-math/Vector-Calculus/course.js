const units=[
 {
  title:t('내적과 일','Work and the dot product'),
  idea:t('카트를 (3, 4) N의 일정한 힘으로 당겨요. 두 수는 각각 오른쪽과 위쪽 성분입니다. 바닥에 그린 평면도에서 이동 방향만 바꾸면 이 힘이 하는 일은 어떻게 달라질까요?','A constant force of (3, 4) N pulls a cart. The numbers are the rightward and upward components in a plan view. How does work change with the direction of motion?'),
  formula:'W = F · d = 3dₓ + 4dᵧ',
  how:t('같은 축의 성분끼리 곱하고 더하면 내적입니다. 이동 방향의 힘만 일에 기여해요. 오른쪽을 기준으로 반시계 방향 각도를 바꾸세요. 화살표 길이는 각 단위의 숫자를 표시합니다.','The dot product multiplies corresponding components and adds the results. Only the force along the motion contributes. Turn counterclockwise from the right. Each arrow shows numerical components in its own units.'),
  params:[[t('이동 방향','Travel direction'),0,360,1,0,'°'],[t('거리','Distance'),1,4,.5,2,'m']],
  graph(a,d){
   const x=d*cos(rad(a)),y=d*sin(rad(a)),w=3*x+4*y,g=new Graph(-5,5,-5,5,'x','y',4,4,true);
   g.arrow(0,0,3,4);g.arrow(0,0,x,y,orange);
   return chart(g,[[blue,t('힘 F (N)','Force F (N)')],[orange,t('이동 d (m)','Travel d (m)')]],[[t('변위 d','Displacement d'),`(${fmt(x,2)}, ${fmt(y,2)}) m`],[t('일 W','Work W'),fmt(w)+' J']],t(`힘의 이동 방향 성분은 ${fmt(w/d)} N입니다. 이 값에 ${d} m를 곱하면 일을 구할 수 있어요.`,`The force component along the path is ${fmt(w/d)} N. Multiply by ${d} m to find the work.`),[[x,y],w]);
  },
  hint:t('변위의 두 성분부터 적으세요. 왼쪽으로 움직일 때 수평 성분은 어떤 부호인가요?','Write the two displacement components first. What sign does the horizontal component have for motion to the left?'),
  quiz:[t('왼쪽으로 2 m 이동할 때 이 힘이 하는 일은?','How much work does this force do over 2 m to the left?'),['−6 J','6 J','10 J'],0,t('변위는 (−2, 0) m입니다. 3 × (−2) + 4 × 0 = −6 J입니다.','The displacement is (−2, 0) m. Therefore 3 × (−2) + 4 × 0 = −6 J.')]
 },
 {
  title:t('면을 통과하는 유량','Flux through a surface'),
  idea:t('물살이 3 m/s로 고르게 흐릅니다. 면적 A인 가상의 측정면을 통과하는 물의 양을 구해 봅시다.','Water flows uniformly at 3 m/s. Measure how much crosses an imaginary flat surface of area A each second.'),
  formula:'Q = vA cos θ = 3A cos θ',
  how:t('법선은 면에 수직인 방향입니다. θ는 물살과 법선 사이의 각도예요. 법선 방향 속도 3 cos θ에 면적을 곱합니다. 그림은 측정면을 옆에서 본 모습입니다.','The normal points perpendicular to the surface. The angle θ is between the current and that normal. Multiply the normal speed 3 cos θ by area. The diagram shows a side view.'),
  params:[[t('법선과의 각도','Angle to normal'),0,90,1,60,'°'],[t('면적 A','Area A'),1,4,.5,2,'m²']],
  graph(a,A){
   const c=cos(rad(a)),s=sin(rad(a)),g=new Graph(-4,4,-2.5,2.5,'x','y',4,5,true);
   for(let y=-1.5;y<=1.5;y+=.75)g.arrow(-3.7,y,3.6,y,'#86b9ee');
   const w=A/2;
   g.line([[w*s,-w*c],[-w*s,w*c]],green,7);g.arrow(0,0,2*c,2*s,orange);
   return chart(g,[['#498fdc',t('물살','Flow')],[green,t('측정면','Surface')],[orange,t('법선','Normal')]],[[t('법선 속도','Normal speed'),fmt(3*c)+' m/s'],[t('유량','Flow rate'),fmt(3*A*c)+' m³/s']],t(`흐름에 수직으로 보이는 면적은 ${fmt(A*c)} m²입니다. θ가 90°이면 물은 면과 나란히 흘러요.`,`The area projected across the current is ${fmt(A*c)} m². At 90° the flow is parallel to the surface.`),[3*c,3*A*c]);
  },
  hint:t('물살 중 면을 수직으로 통과하는 속도 성분만 골라 면적과 곱해 보세요.','Find the velocity component perpendicular to the surface, then multiply by the area.'),
  quiz:[t('A = 2 m², θ = 60°일 때 유량은?','Find the flow rate at A = 2 m² and θ = 60°. '),['0 m³/s','3 m³/s','6 m³/s'],1,t('cos 60° = 0.5이므로 3 × 2 × 0.5 = 3입니다.','Since cos 60° = 0.5, the flow rate is 3 × 2 × 0.5 = 3 m³/s.')]
 },
 {
  title:t('온도와 기울기 벡터','Temperature gradients'),
  idea:t('얇은 판의 온도를 T = 20 + x² + 2y로 둡니다. 위치는 m, 온도는 °C 단위입니다. 점 (1, 1)에서 어느 쪽으로 움직여야 가장 빨리 뜨거워질까요?','A thin plate has temperature T = 20 + x² + 2y in °C with coordinates in metres. From (1, 1), which direction heats up fastest?'),
  formula:'∇T = (2x, 2),　DᵤT = ∇T · u',
  how:t('한 좌표만 변화시키며 구한 기울기를 편미분이라고 해요. 두 편미분을 모은 벡터가 ∇T입니다. 이 벡터와 길이 1인 방향 벡터 u를 내적하면 그쪽의 변화율이 됩니다.','A partial derivative varies just one coordinate. The two partial derivatives form the gradient ∇T. Dot it with a unit vector u to find the rate along u.'),
  params:[[t('이동 방향','Direction'),0,360,5,45,'°']],
  graph(a){
   const x=cos(rad(a)),y=sin(rad(a)),g=new Graph(-2,4,-2,4,'x (m)','y (m)',6,6,true);
   for(let h=-2;h<=14;h+=2)g.curve(u=>(h-u*u)/2,'#accee8');
   g.curve(u=>(3-u*u)/2,blue);
   g.arrow(1,1,3,3,green);g.arrow(1,1,1+x,1+y,orange);g.dot(1,1,slate);
   return chart(g,[[blue,t('23°C 등온선','23°C isotherm')],[green,'∇T'],[orange,'u']],[[t('시작 온도','Temperature'),'23 °C'],[t('방향 변화율','Directional rate'),fmt(2*x+2*y)+' °C/m']],t('방향 변화율은 2 cos θ + 2 sin θ입니다. 45° 방향에서 최대이고 23°C 등온선에 접하는 135°와 315°에서 0입니다.','The rate 2 cos θ + 2 sin θ peaks at 45° and vanishes at 135° and 315°, tangent to the 23°C contour.'),[23,2*x+2*y]);
  },
  hint:t('오른쪽을 향하는 단위벡터를 써 보세요. 내적에서 기울기 벡터의 어느 성분이 남나요?','Write the unit vector pointing right. Which component of the gradient survives the dot product?'),
  quiz:[t('오른쪽으로만 갈 때 출발점의 변화율은?','What is the starting rate if you move to the right?'),['0 °C/m','1 °C/m','2 °C/m'],2,t('u = (1, 0)이므로 (2, 2) · (1, 0) = 2입니다.','With u = (1, 0), (2, 2) · (1, 0) = 2.')]
 },
 {
  title:t('회전하는 흐름과 순환','Circulation'),
  idea:t('물의 속도가 위치마다 다른 소용돌이를 생각해 보세요. 각속도 1 rad/s로 회전할 때 위치 (x, y) m에서 유속은 F = (−y, x) m/s입니다.','Consider a rotating fluid. At an angular speed of 1 rad/s, the velocity at position (x, y) in metres is F = (−y, x) m/s.'),
  formula:'∮ F · dr = R × 2πR = 2πR²',
  how:t('반시계 방향으로 원을 따라가며 접선 속도와 작은 구간 길이의 곱을 모두 더합니다. 이 선적분이 순환입니다. 반지름 R인 원에서는 속력이 R로 일정합니다.','Follow the circle counterclockwise. Add the tangential speed times each tiny distance. This line integral is the circulation. The speed is R everywhere on a circle of radius R.'),
  params:[[t('반지름 R','Radius R'),.5,3,.1,2,'m']],
  graph(r){
    const g=new Graph(-4,4,-4,4,'x (m)','y (m)',4,4,true);
    g.line(range(121,i=>[r*cos(i*PI/60),r*sin(i*PI/60)]));
    for(let i=0;i<8;i++){const x=r*cos(i*PI/4),y=r*sin(i*PI/4);g.arrow(x,y,x-.46*y,y+.46*x,orange)}
    g.line([[0,0],[r,0]],green,2,'5 4');
    return chart(g,[[blue,t('경로','Path')],[orange,t('유속 방향','Velocity direction')]],[[t('경로 길이','Length'),fmt(2*PI*r)+' m'],[t('순환','Circulation'),fmt(2*PI*r*r)+' m²/s']],t('반지름을 두 배로 키우면 원둘레와 접선 속력이 각각 두 배가 됩니다.','Doubling the radius doubles both the circumference and the tangential speed.'),[2*PI*r,2*PI*r*r]);
  },
  hint:t('반지름을 바꾸면 원둘레와 그 원 위의 속력이 각각 몇 배가 되나요?','When you change the radius, how do the circumference and the speed on the circle each scale?'),
  quiz:[t('반지름이 두 배가 되면 순환은 몇 배인가요?','How does circulation scale when the radius doubles?'),['×2','×4','×8'],1,t('길이와 속력이 함께 두 배가 되므로 2 × 2 = 4입니다.','Both length and speed double, giving a factor of 2 × 2 = 4.')]
 }
];
