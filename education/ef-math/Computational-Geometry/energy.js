const energyCases=[
 {
  title:['냉각수 배관의 분기 길이','Cooling pipe branch length'],
  context:['냉각수 주 배관은 A(0, 0)와 B(6, 2)를 잇는 직선 구간입니다. 장치 P(3, y)에서 주 배관까지 장애물 없이 가장 짧게 분기합니다.','A straight cooling pipe runs from A(0, 0) to B(6, 2). Take the shortest unobstructed branch from a device at P(3, y) to the pipe segment.'],
  task:['여분의 관이 1.5 m입니다. 장치 높이를 2 m에서 3 m로 옮기면 두 위치에서 모두 연결할 수 있을까요?','There is 1.5 m of spare pipe. Can it reach the device at both heights of 2 m and 3 m?'],
  steps:[
   ['두 위치 모두 수선의 발이 선분 안에 있으므로 수직 거리가 가장 짧은 길이입니다.','Both perpendiculars land inside the segment, so their lengths give the shortest connections.'],
   ['y = 2이면 D = 6 m²입니다. 길이는 6/√40 ≈ 0.949 m여서 충분합니다.','At y = 2, D = 6 m². A length of 6/√40 ≈ 0.949 m fits the budget.'],
   ['y = 3이면 D = 12 m²입니다. 12/√40 ≈ 1.897 m가 필요해 약 0.397 m 모자랍니다.','At y = 3, D = 12 m². The required 12/√40 ≈ 1.897 m leaves a shortfall of about 0.397 m.']
  ],
  deeper:['P를 세로로만 옮겨 y = 1에 두면 주 배관에 닿습니다. 다른 배치에서 수선의 발이 선분 밖이면 가까운 끝점까지 거리를 써야 합니다.','At y = 1 the device reaches the main pipe. In another layout, if the perpendicular lands beyond the segment, use the nearer endpoint.'],
  values:[2],compare:[3]
 },
 {
  title:['저장 시설 외곽의 케이블','Cable around a storage yard'],
  context:['에너지 저장 시설의 다섯 지점을 모두 둘러싸는 가장 짧은 볼록 경계에 계측 케이블을 놓습니다. 연결 여유는 무시하고 케이블은 21 m입니다.','Run a monitoring cable along the shortest convex boundary enclosing five points at an energy storage yard. There are 21 m of cable. Ignore connection allowances.'],
  task:['가운데 지점 P의 높이가 5 m일 때와 6 m일 때 모두 케이블이 충분한가요?','Is there enough cable with the central point P at both 5 m and 6 m high?'],
  steps:[
   ['밑변과 두 옆변은 6 + 4 + 4 = 14 m입니다. 위쪽 두 변의 길이는 각각 √(9 + u²) m입니다.','The base and sides total 6 + 4 + 4 = 14 m. Each upper edge measures √(9 + u²) m.'],
   ['높이 5 m라면 u = 1이므로 둘레가 14 + 2√10 ≈ 20.325 m입니다.','At 5 m the rise u is 1. The perimeter is 14 + 2√10 ≈ 20.325 m.'],
   ['높이 6 m에서는 u = 2입니다. 14 + 2√13 ≈ 21.211 m라서 첫 위치만 가능합니다.','At 6 m the rise is 2. The perimeter is 14 + 2√13 ≈ 21.211 m. Only the first layout fits.']
  ],
  deeper:['높이를 4 m까지 낮추면 껍질은 직사각형입니다. 더 낮춰도 둘레 20 m와 넓이 24 m²는 바뀌지 않아요.','At 4 m the hull is rectangular. Lowering P further leaves the 20 m perimeter and 24 m² area unchanged.'],
  values:[5],compare:[6]
 },
 {
  title:['충전 지점과 배선 손실','Charging point and line loss'],
  context:['충전 지점 P를 A 또는 B의 전원에 직선으로 연결합니다. 같은 전류와 같은 종류의 배선을 가정하고, 왕복 배선 손실을 편도 거리 1 m당 2 W로 잡습니다.','Connect charging point P straight to source A or B. At a fixed current with identical wire types, assume a round trip loss of 2 W per meter of one way distance.'],
  task:['y = 2 m에서 x를 3 m에서 6 m로 옮기면 선호 전원이 바뀔까요? 새 위치에서 전원을 바꾸면 손실이 얼마나 줄까요?','Hold y at 2 m and move x from 3 m to 6 m. Does the preferred source change? How much loss can switching save at the new location?'],
  steps:[
   ['처음에는 A까지 √5 m, B까지 √17 m입니다. A가 가까워 손실이 작습니다.','Initially A is √5 m away and B is √17 m away. A is closer and gives a smaller loss.'],
   ['새 위치에서는 A까지 √26 m, B까지 √2 m입니다. 경계를 넘어 B가 가까워졌어요.','At the new location the distances are √26 m to A and √2 m to B. Crossing the boundary makes B closer.'],
   ['A 대신 B를 택하면 손실이 2 × (√26 − √2) ≈ 7.37 W 줄어듭니다.','Switching from A to B cuts the loss by 2 × (√26 − √2) ≈ 7.37 W.']
  ],
  deeper:['전원마다 배선 종류가 다르면 거리당 손실도 달라집니다. 이때는 각 거리에 해당 손실률을 곱한 뒤 비교하세요.','If the wire types differ, their losses per meter may differ too. Multiply each distance by the corresponding loss rate before comparing.'],
  values:[3,2],compare:[6,2]
 },
 {
  title:['태양광 지붕의 정격 출력','Rated power of a solar roof'],
  context:['수평 지붕의 75%를 태양광 모듈로 덮을 수 있다고 가정합니다. 모듈의 면적당 정격 출력은 0.2 kW/m²이고 개별 모듈 크기의 제약은 무시합니다.','Assume solar modules cover 75% of a flat roof and provide 0.2 kW of rated power per square meter of module area. Ignore individual module sizes.'],
  task:['윗점의 가로 위치를 2 m에서 6 m로 바꾸면 정격 출력이 5.8 kW 이상인 배치는 어느 쪽인가요?','Move the top vertex from x = 2 m to x = 6 m. Which layout reaches at least 5.8 kW of rated power?'],
  steps:[
   ['세 항을 합하면 두 배 넓이는 24 + 48 − 3x + 4x = 72 + x입니다.','Add the three terms for twice the area to get 24 + 48 − 3x + 4x = 72 + x.'],
   ['x = 2이면 넓이 37 m²에 0.75와 0.2를 곱해 5.55 kW를 얻어요.','For x = 2, multiply 37 m² by 0.75 and 0.2 to obtain 5.55 kW.'],
   ['x = 6이면 39 × 0.75 × 0.2 = 5.85 kW입니다. 둘째 배치만 목표를 넘어요.','For x = 6 the power is 39 × 0.75 × 0.2 = 5.85 kW. Only this layout reaches the target.']
  ],
  deeper:['정격 출력 차이는 0.3 kW입니다. 두 배치가 각각 정격 출력으로 네 시간 작동한다면 전기 에너지의 차이는 1.2 kWh입니다.','Rated power differs by 0.3 kW. Four hours at each rated output would give an energy difference of 1.2 kWh.'],
  values:[2],compare:[6]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["냉각 배관의 겹침 검사","Checking cooling pipe layouts"],"context":["평면 설계에서 두 냉각 배관의 중심선을 선분으로 표시합니다. 같은 높이의 직선 배관만 고려하며 두께와 연결구 길이는 무시합니다.","Represent two straight cooling pipes at the same elevation by their centerlines in plan view. Ignore pipe thickness and fitting lengths."],"task":["중점 x를 6 m에 두고 h를 1 m에서 0 m로 낮추면 접촉 형태와 겹친 길이는 어떻게 될까요?","At x = 6 m, how do contact type and overlap change when h drops from 1 m to 0 m?"],"steps":[["h = 1 m이면 (6,0)에서 첫 배관 끝에 닿아 번호는 1입니다.","At h = 1 m the second pipe touches the right endpoint of the first segment at (6,0), giving code 1."],["h = 0 m이면 둘째 배관이 5 m부터 7 m까지 놓입니다.","At h = 0 m the second pipe runs from 5 m to 7 m."],["5 m부터 6 m까지 1 m가 겹쳐 번호는 3입니다.","The interval from 5 m to 6 m overlaps for 1 m, giving code 3."]],"deeper":["도면이 같아도 높이가 다르면? 평면 투영이 겹쳐도 실제 중심선이 만나지 않을 수 있습니다.","What if the elevations differ? Overlapping projections can represent centerlines that never meet in space."],"values":[6,1],"compare":[6,0],"control":1,"direction":-1},
{"title":["열화상 센서의 설치 후보","Thermal sensor locations"],"context":["열교환기 덮개의 왼쪽 아래 모서리가 원점입니다. 파낸 부분은 통로이고 센서 중심은 덮개 내부에만 허용합니다. 센서 크기는 무시합니다.","The lower left corner of a heat exchanger cover is the origin. A notch forms an access aisle. Place the sensor center strictly inside the cover and ignore its size."],"task":["높이 4 m에서 가로 위치를 1 m에서 3 m로 옮겨도 설치할 수 있을까요?","At height 4 m can we still install the sensor after moving from x = 1 m to x = 3 m?"],"steps":[["두 후보 모두 높이 4 m에서 변 위에 있지 않습니다.","Neither candidate lies on an edge at height 4 m."],["1 m 위치에서 오른쪽으로 2, 4, 6 m의 세 변을 지나므로 내부입니다.","From 1 m the ray crosses sides at 2, 4 and 6 m. Three crossings mean inside."],["3 m 위치에서는 4, 6 m만 지나 통로에 놓여 설치할 수 없습니다.","From 3 m only the sides at 4 and 6 m remain, so the point is in the aisle and cannot be used."]],"deeper":["가로 3 m를 그대로 두고 높이를 1 m로 내리면? 오른쪽의 6 m 변만 만나므로 내부입니다.","Keep x = 3 m and lower the height to 1 m. Only the 6 m side lies to the right, so the point is inside."],"values":[1,4],"compare":[3,4],"control":0,"direction":1},
{"title":["단열재를 붙일 지붕 면적","Roof area for insulation"],"context":["평평한 지붕에서 잘라 남긴 구역 전체를 단열합니다. 단열 전후의 열손실률 차이가 단위 면적당 5 W로 일정하고 이음부 영향은 무시합니다.","Insulate the full clipped region of a flat roof. Assume heat loss drops uniformly by 5 W per square meter and ignore seams."],"task":["절단 위치를 4 m에서 6 m로 바꾸면 줄일 수 있는 열손실률이 얼마나 늘까요?","How much extra heat loss can be avoided by moving the cut from 4 m to 6 m?"],"steps":[["4 m에서 넓이는 12 + 8 = 20 m²이므로 100 W를 줄입니다.","At 4 m the area is 12 + 8 = 20 m², saving 100 W."],["6 m에서 높이는 3 m이고 넓이는 18 + 9 = 27 m²입니다.","At 6 m the height is 3 m and the area is 18 + 9 = 27 m²."],["넓이가 7 m² 늘어 7 × 5 = 35 W를 더 줄입니다.","The extra 7 m² saves an additional 7 × 5 = 35 W."]],"deeper":["폭을 2 m에서 4 m로 두 배 늘리면 넓이도 두 배가 될까요? 경사 변 때문에 11 m²에서 20 m²로만 늘어납니다.","Does doubling width from 2 m to 4 m double the area? The slope limits the increase from 11 m² to 20 m²."],"values":[4],"compare":[6],"control":0,"direction":1},
{"title":["지중 열교환기의 배치","Ground heat exchanger layout"],"context":["지중 열교환기 세 곳의 중심 간격을 비교합니다. 이 연습의 설계 목표를 모든 쌍에서 5.5 m 이상으로 정합니다. 실제 지반과 열간섭은 따로 모형화하지 않습니다.","Compare the centers of three ground heat exchangers. Set an exercise target of at least 5.5 m between every pair. Soil conditions and thermal interference are outside this model."],"task":["C를 (3,4)에서 (3,6)으로 옮기면 간격 목표를 만족할까요? 좌표 단위는 m입니다.","Does moving C from (3,4) to (3,6) meet the spacing target? Coordinates are in meters."],"steps":[["처음에는 AC와 BC가 각각 5 m여서 0.5 m씩 부족합니다.","Initially AC and BC are 5 m each, both short by 0.5 m."],["나중에는 두 거리 모두 √45 ≈ 6.71 m입니다.","After the move both distances are √45 ≈ 6.71 m."],["AB가 6 m로 가장 짧아져 세 쌍 모두 목표를 만족합니다.","AB becomes the shortest at 6 m, so all pairs meet the target."]],"deeper":["목표를 6.5 m로 바꾸면? 고정점 사이가 6 m라 C만 옮겨서는 해결할 수 없습니다.","At a target of 6.5 m the fixed points remain only 6 m apart, so moving C alone cannot succeed."],"values":[3,4],"compare":[3,6],"control":1,"direction":1}
);
