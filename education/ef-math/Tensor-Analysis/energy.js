const energyCases=[
 {
  title:['풍력 터빈 모형의 접합면','A joint in a model wind turbine'],
  context:['터빈 모형의 부품에서 넓이가 같은 두 작은 절단면을 비교합니다. 응력은 강의의 행렬로 일정하며 각 면의 넓이는 0.02 m²입니다.','Compare two small cuts of equal area in a model turbine part. The stress matrix from the lesson is uniform. Each face has area 0.02 m².'],
  task:['힘 밀도의 크기(kPa)에 1000과 면적 0.02 m²를 곱하면 힘(N)이 됩니다. 법선 각도를 0°에서 45°로 돌리면 면에 작용하는 합력의 크기가 몇 N 늘어날까요?','Multiply the traction magnitude in kPa by 1000 and by the area of 0.02 m² to get newtons. Turn the normal from 0° to 45°. By how many newtons does the magnitude of the resultant force increase?'],
  steps:[
   ['0°에서는 힘 밀도가 (4, 2) kPa입니다. 두 직각 성분으로 크기 √20 ≈ 4.472 kPa를 구합니다.','At 0° the traction is (4, 2) kPa. Its perpendicular components give a magnitude of √20 ≈ 4.472 kPa.'],
   ['1 kPa는 1000 N/m²입니다. 0°에서 힘의 크기는 √20 × 1000 × 0.02 ≈ 89.44 N입니다.','One kPa is 1000 N/m². At 0° the force magnitude is √20 × 1000 × 0.02 ≈ 89.44 N.'],
   ['45°에서는 두 성분이 각각 6/√2 kPa입니다. 크기가 6 kPa이므로 합력은 120 N이고 약 30.56 N 늘어납니다.','At 45° each component is 6/√2 kPa. The magnitude is 6 kPa, giving 120 N, an increase of about 30.56 N.']
  ],
  deeper:['법선을 90°로 돌려 보세요. 두 성분의 순서가 바뀌므로 합력의 크기는 0°에서와 같지만 방향은 다릅니다.','Turn the normal to 90°. The components trade places. The force has the same magnitude as at 0° but a different direction.'],
  values:[0],compare:[45]
 },
 {
  title:['태양광 지지판의 변형 측정','Strain on a solar panel support'],
  context:['지지판에 길이 200 mm인 센서 A와 B를 직각으로 붙입니다. A는 가로축에서 30° 기울어져 있고 두 센서가 판의 작은 변형을 그대로 따른다고 가정합니다.','Two perpendicular sensors A and B, each 200 mm long, follow the small strains of a support plate. Sensor A starts at 30° from horizontal.'],
  task:['A의 각도가 30°일 때와 45°일 때 두 센서가 늘어나는 길이의 차이를 mm로 비교하세요.','Compare the difference in extension between the two sensors when A is at 30° and at 45°. Give your answers in millimetres.'],
  steps:[
   ['30°에서 cos²θ = 3/4입니다. A는 325 µε, B는 175 µε이므로 차이는 150 µε입니다.','At 30°, cos²θ = 3/4. A reads 325 microstrain and B reads 175, a difference of 150 microstrain.'],
   ['변형률 차이에 처음 길이를 곱합니다. 150 × 200 ÷ 1000000 = 0.03 mm로 A가 더 늘어납니다.','Multiply the strain difference by the initial length. A stretches 150 × 200 ÷ 1000000 = 0.03 mm more than B.'],
   ['45°로 돌리면 두 센서가 모두 250 µε을 읽습니다. 각각 0.05 mm만큼 늘어나므로 차이는 0 mm입니다.','At 45° both sensors read 250 microstrain. They each extend by 0.05 mm, so the difference is 0 mm.']
  ],
  deeper:['45°에서 두 값이 같아도 가로와 세로의 변형률은 다릅니다. 센서를 0°로 돌리면 두 방향의 차이가 다시 드러납니다.','Equal readings at 45° can hide the difference between horizontal and vertical strains. Rotate back to 0° to reveal it.'],
  values:[30],compare:[45]
 },
 {
  title:['발전기 지지판의 하중 비교','Loading a generator support plate'],
  context:['발전기 지지판의 두 모의 실험에서 가로와 세로의 인장응력은 8 MPa와 2 MPa로 같습니다. 전단응력만 바꿉니다.','In two simulations of a generator support plate, the horizontal and vertical tensile stresses stay at 8 MPa and 2 MPa. Only shear changes.'],
  task:['전단응력을 0 MPa에서 4 MPa로 높입니다. 가장 큰 평면 내 주응력이 몇 퍼센트 증가하는지 계산하세요.','Increase shear stress from 0 to 4 MPa. Find the percentage increase in the largest in-plane principal stress.'],
  steps:[
   ['전단이 없으면 두 주응력은 5 ± 3 MPa입니다. 큰 값은 8 MPa입니다.','With zero shear, the principal stresses are 5 ± 3 MPa. The larger value is 8 MPa.'],
   ['전단응력이 4 MPa이면 √(9 + 16) = 5입니다. 큰 주응력은 10 MPa가 됩니다.','At a shear stress of 4 MPa, √(9 + 16) = 5. The larger principal stress is now 10 MPa.'],
   ['처음 값과 비교한 증가율은 (10 − 8) ÷ 8 × 100 = 25%입니다. 작은 주응력은 2 MPa에서 0 MPa로 내려갑니다.','The increase relative to the first value is (10 − 8) ÷ 8 × 100 = 25%. The smaller stress falls from 2 MPa to 0 MPa.']
  ],
  deeper:['s를 4 MPa보다 크게 해 보세요. 두 주응력의 곱 16 − s²이 음수가 되어 한 주축에서는 압축이 나타납니다.','Try s above 4 MPa. The product of the two principal stresses, 16 − s², becomes negative. One principal direction is now in compression.'],
  values:[0],compare:[4]
 },
 {
  title:['배터리 냉각판의 옆면','Side cooling of a battery plate'],
  context:['냉각판 내부에서 왼쪽을 법선으로 하는 가상의 단면 넓이는 0.5 m²입니다. 외부에서 강의의 온도 기울기를 유지하고 열유속은 단면 전체에서 일정합니다.','Inside a cooling plate, consider a 0.5 m² section with its normal pointing left. Maintain the temperature gradient from the lesson with uniform heat flux over the section.'],
  task:['가로 열전도율 k를 1에서 4 W/(m·K)로 바꾸면 왼쪽으로 통과하는 열전달률은 몇 W만큼 증가할까요?','Raise horizontal conductivity k from 1 to 4 W/(m·K). By how many watts does the leftward heat transfer rate increase?'],
  steps:[
   ['이 단면에서는 가로 성분만 면을 통과합니다. 왼쪽을 양으로 보면 단위 면적당 열전달률은 −qₓ입니다.','Only the horizontal component crosses this section. Count leftward transfer as positive, giving −qₓ per unit area.'],
   ['k = 1이면 qₓ = −1 W/m²입니다. 0.5 m²를 곱하면 왼쪽으로 0.5 W가 전달됩니다.','At k = 1, qₓ = −1 W/m². Multiplying the leftward flux by 0.5 m² gives 0.5 W.'],
   ['k = 4이면 qₓ = −4 W/m²입니다. 따라서 2 W가 통과하고 처음보다 1.5 W 늘어납니다.','At k = 4, qₓ = −4 W/m². The transfer is 2 W, an increase of 1.5 W.']
  ],
  deeper:['이 조건을 60초 동안 유지하면 추가로 통과한 열은 1.5 W × 60 s = 90 J입니다. 온도 기울기가 변하면 시간을 짧게 나누어 각 구간의 열전달률(W)에 구간 길이(s)를 곱한 뒤 더하면 열량(J)을 어림할 수 있습니다.','Maintained for 60 seconds, the extra heat transferred is 1.5 W × 60 s = 90 J. If the gradient changes, integrate the changing transfer rate over time.'],
  values:[1],compare:[4]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["풍력 지지판의 이축 계측","Two readings on a turbine support"],"context":["평면 응력이 균일한 모형 지지판의 주응력은 6, 2 kPa입니다. 서로 직각인 두 방향의 수직응력을 한 쌍으로 기록해요.","A model support has uniform principal stresses of 6 and 2 kPa in its plane. Record normal stresses in two perpendicular directions."],"task":["첫 축이 30°에서 60°로 돌 때 두 눈금과 평균은 어떻게 바뀔까요?","How do the two readings and their mean change from 30° to 60°?"],"steps":[["30°에서 c² = 3/4이므로 첫 눈금은 6×3/4 + 2×1/4 = 5 kPa예요.","At 30°, c² = 3/4 gives 6×3/4 + 2×1/4 = 5 kPa."],["60°에서는 c² = 1/4이어서 첫 눈금이 3 kPa로 줄어요.","At 60°, c² = 1/4 lowers the first reading to 3 kPa."],["합이 8 kPa라서 둘째는 3에서 5 kPa로 늘고 평균은 4 kPa를 유지해요.","The sum is 8 kPa. The second rises from 3 to 5 kPa and the mean stays at 4 kPa."]],"deeper":["45°에서 두 눈금이 같으면 전단도 사라질까요? 축 사이 성분은 (2−6)cs = −2 kPa이므로 남아 있어요.","Does equal normal stress at 45° eliminate shear? The off-diagonal entry is (2−6)cs = −2 kPa, so shear remains."],"values":[30,6],"compare":[60,6],"control":0,"direction":1},
{"title":["발전기 완충재가 받는 일률","Stress power in a generator pad"],"context":["부피 0.05 m³인 완충재 전체에 같은 순간 응력과 변형률 속도가 걸립니다. 전단응력은 2 kPa예요.","A generator pad of volume 0.05 m³ has uniform instantaneous stress and strain rate. Its shear stress is 2 kPa."],"task":["전단 성분 d가 5에서 −5로 바뀌면 완충재 전체의 응력 일률은 얼마나 달라질까요?","How does total stress power change when the shear entry d goes from 5 to −5?"],"steps":[["전단 항은 2×2×5 = 20 W/m³에서 −20 W/m³로 바뀝니다.","Shear contributes 2×2×5 = 20 W/m³ at first and −20 W/m³ afterward."],["대각 항 40 W/m³를 더하면 각각 60, 20 W/m³입니다.","Adding the normal contribution of 40 W/m³ gives 60 and 20 W/m³."],["부피 0.05 m³를 곱하면 3 W에서 1 W로 2 W 줄어요.","Multiplying by 0.05 m³ gives a drop of 2 W, from 3 W to 1 W."]],"deeper":["d = −10이면 왜 전체 일률이 0일까요? 두 기여가 상쇄돼요. 변형률 속도 자체는 여전히 0이 아닙니다.","Why does total power vanish at d = −10? The terms cancel although the strain rate remains nonzero."],"values":[5,2],"compare":[-5,2],"control":0,"direction":-1},
{"title":["축전지 방열재의 섬유 배치","Fiber layout in a battery heat spreader"],"context":["위쪽을 양으로 잡고 면적 0.5 m²인 수평 단면을 통과하는 열을 봅니다. 단면 전체에서 기울기는 (−2,0) K/m이고 k = 8 W/(m·K)예요.","Take upward as positive across a horizontal cut of area 0.5 m². The gradient is (−2,0) K/m throughout the cut and k = 8 W/(m·K)."],"task":["섬유를 45°에서 −45°로 바꾸면 위쪽으로 전달되는 부호 있는 열전달률은 어떻게 바뀔까요?","How does signed upward heat transfer change as the fiber angle goes from 45° to −45°?"],"steps":[["45°에서 cs = 1/2이므로 세로 열유속은 6 W/m²예요.","At 45°, cs = 1/2 gives vertical flux of 6 W/m²."],["−45°에서는 사인만 부호가 바뀌어 −6 W/m²입니다.","At −45° only the sine switches sign, giving −6 W/m²."],["0.5 m²를 곱하면 +3 W에서 −3 W로 바뀌어요. 크기는 같고 방향은 반대예요.","Multiplying by 0.5 m² changes +3 W to −3 W. The magnitudes match and directions reverse."]],"deeper":["섬유 전도율도 2로 낮추면 어떨까요? 두 전도율이 같아져 어떤 각도에서도 qᵧ = 0입니다.","What if k drops to 2? Equal conductivities make qᵧ zero at every angle."],"values":[45,8],"compare":[-45,8],"control":0,"direction":-1},
{"title":["태양광 모듈의 폭을 고정하는 틀","A frame holding a solar module at fixed width"],"context":["모형 뒷판의 폭을 고정하고 길이를 0.5% 늘립니다. 두 후보 재료의 E는 모두 15 GPa이고 탄성 범위라고 가정합니다.","A model backsheet stretches by 0.5% at fixed width. Both candidate materials have E = 15 GPa and remain elastic by assumption."],"task":["ν가 0인 재료와 0.25인 재료에서 틀이 유지해야 하는 폭 방향 응력을 비교하세요.","Compare the transverse stresses the frame must maintain for materials with ν of 0 and 0.25."],"steps":[["0.5%는 5‰라서 E에 길이 변형률을 곱하면 75 MPa예요.","The elongation is 5‰, giving 75 MPa when multiplied by E."],["ν = 0이면 길이 응력이 75 MPa이고 폭 응력은 0 MPa입니다.","At ν = 0 the axial stress is 75 MPa and transverse stress is 0 MPa."],["ν = 0.25면 길이 응력은 75/(1−0.25²) = 80 MPa, 폭 응력은 20 MPa로 늘어요.","At ν = 0.25 the axial stress reaches 75/(1−0.25²) = 80 MPa, so transverse stress rises to 20 MPa."]],"deeper":["두 번째 판의 폭을 자유롭게 두면요? σᵧ = 0이라서 폭 변형률은 −0.25×5‰ = −1.25‰입니다.","What if the second sheet is free to narrow? With σᵧ = 0 its width strain becomes −0.25×5‰ = −1.25‰."],"values":[5,0],"compare":[5,0.25],"control":1,"direction":1}
);
