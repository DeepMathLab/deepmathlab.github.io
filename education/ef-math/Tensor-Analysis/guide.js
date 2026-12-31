const lessonGuides = [
 [
  ["터빈 안에 같은 넓이의 접합면을 만들더라도 방향에 따라 받는 힘이 달라집니다. 접합면을 비스듬히 놓으면 힘의 크기가 얼마나 달라질까요?","Two joints inside a turbine can have the same area but carry different forces. How much can tilting the joint change the load?"],
  ["면에 수직인 길이 1의 화살표를 단위 법선이라고 합니다. 이 방향을 넣으면 단위 면적당 힘인 응력벡터를 주는 것이 응력 텐서입니다.","Describe a face by a unit normal, an arrow of length one perpendicular to it. The stress tensor maps that direction to the traction, or force per area."],
  ["법선이 오른쪽 (1, 0)이면 응력 행렬의 첫 열 (4, 2) kPa를 읽습니다. 둘째 열은 (2, 4) kPa입니다. 첫 열의 크기는 √(4² + 2²) ≈ 4.47 kPa입니다.","For the rightward normal (1, 0), read the first matrix column (4, 2) kPa. The second column is (2, 4) kPa. The magnitude of the first column is √(4² + 2²) ≈ 4.47 kPa."],
  ["45°에서는 법선의 두 성분이 1/√2입니다. 각 응력 성분은 (4 + 2)/√2입니다. 두 성분의 제곱합은 36이므로 크기는 6 kPa입니다.","At 45° each normal component is 1/√2. Both traction components are (4 + 2)/√2. Their squares sum to 36, giving 6 kPa."],
  ["균일한 응력과 면적 0.02 m²를 가정합니다. 1 kPa는 1000 N/m²이므로 힘은 약 89.44 N에서 120 N으로 커집니다.","Assume uniform traction over 0.02 m². Since 1 kPa is 1000 N/m², the force rises from about 89.44 N to 120 N."]
 ],
 [
  ["늘어나는 판에 센서를 붙입니다. 같은 자리에 센서 두 개를 서로 직각으로 놓았는데 읽는 값이 다릅니다. 센서를 돌리면 어느 쪽이 더 크게 늘어날까요?","Two perpendicular gauges at the same location on a stretching plate give different readings. Which will show greater extension when we turn them?"],
  ["변형률은 원래 길이에 대한 길이 변화의 비입니다. 전단이 없으면 각 축으로 나누어 본 변화량을 센서 방향으로 다시 투영합니다. 따라서 방향 성분을 두 번 곱합니다.","Strain is change in length divided by initial length. With no shear, project onto the axes and then project the changes back along the gauge. Each direction factor appears twice."],
  ["가로와 세로 변형률이 400, 100 µε입니다. 1 µε는 원래 길이의 백만분의 일입니다. 센서 A를 가로에서 30° 돌립니다.","Horizontal and vertical strains are 400 and 100 µε. One µε means one part in a million. Turn gauge A 30° from horizontal."],
  ["cos²30° = 3/4, sin²30° = 1/4입니다. A는 400 × 3/4 + 100 × 1/4 = 325 µε, 직각인 B는 100 + 75 = 175 µε입니다.","Use cos²30° = 3/4 and sin²30° = 1/4. A reads 400 × 3/4 + 100 × 1/4 = 325 µε. Perpendicular B reads 100 + 75 = 175 µε."],
  ["두 센서의 길이가 각각 200 mm라면 늘어난 길이의 차이는 200 × (325 − 175) ÷ 1000000 = 0.03 mm입니다.","For two gauges each 200 mm long, the difference in extension is 200 × (325 − 175) ÷ 1000000 = 0.03 mm."]
 ],
 [
  ["판을 가로와 세로로 잡아당기면서 옆으로 미는 힘도 가합니다. 면의 방향을 바꿔 보면 압축을 받는 방향까지 생길까요?","Pull a plate along two perpendicular directions and also apply shear. Could some plane within the plate then experience compression?"],
  ["어떤 면에서 힘이 법선과 나란하면 그 면에는 전단이 없습니다. 이 방향에서 얻는 주응력 두 개가 평면 안 수직응력의 최댓값과 최솟값입니다.","A plane has no shear traction when the force is parallel to its normal. The two principal stresses give the extremes of normal stress in this plane."],
  ["가로 8 MPa, 세로 2 MPa이고 전단응력의 수치를 s로 씁니다. 전단이 없으면 두 값 자체가 주응력입니다.","Take normal stresses of 8 and 2 MPa. Let s be the shear stress in MPa. With zero shear the given values are already principal stresses."],
  ["두 값의 평균은 5, 차이의 절반은 3입니다. s = 4이면 평균에서의 거리는 √(3² + 4²) = 5입니다. 주응력은 10과 0 MPa입니다.","Their mean is 5 and half their difference is 3. For s = 4 the distance from the mean is √(3² + 4²) = 5. Principal stresses are 10 and 0 MPa."],
  ["전단의 크기가 4 MPa를 넘으면 이 거리가 5보다 커집니다. 작은 주응력이 음수가 되어 압축이 나타납니다.","A shear magnitude above 4 MPa makes the distance greater than 5. The smaller principal stress becomes negative, indicating compression."]
 ],
 [
  ["냉각판에서 열이 왼쪽 아래로 흐릅니다. 왼쪽을 향한 단면을 지나는 열을 계산할 때 아래로 흐르는 양도 더해야 할까요?","Heat flows down and left in a cooling plate. When measuring heat crossing a left-facing section, should we include the downward component?"],
  ["면과 나란한 흐름은 그 면을 통과하지 않습니다. 방향별로 전도율이 다르면 먼저 각 축의 열유속을 구한 뒤 면에 수직인 성분만 고릅니다.","Flow tangent to the face does not cross it. When conductivity depends on direction, first find each flux component, then select the one normal to the face."],
  ["온도가 오른쪽으로 1 K/m, 위로 2 K/m 증가합니다. 두 방향의 전도율을 각각 4와 1 W/(m·K)로 둡니다.","Temperature rises by 1 K/m to the right and 2 K/m upward. Set the conductivities to 4 and 1 W/(m·K) respectively."],
  ["열은 온도가 낮은 쪽으로 흐릅니다. 기울기에 전도율을 곱하고 부호를 바꿔 (−4, −2) W/m²를 얻습니다.","Heat flows toward lower temperature. Multiply each slope by its conductivity and reverse the signs, giving (−4, −2) W/m²."],
  ["왼쪽 법선 (−1, 0)과 내적하면 4 W/m²입니다. 0.5 m²를 통과하는 일률은 2 W입니다. 아래쪽 성분의 기여는 0입니다.","Dot with the leftward normal (−1, 0) to get 4 W/m². Through 0.5 m² the rate is 2 W. The downward component contributes zero."]
 ],
 [
  ["판에 가한 힘은 그대로인데 측정 방향만 돌리자 수직응력 두 값이 바뀌었습니다. 좌표를 바꿔도 같은 상태임을 어떻게 확인할까요?","Rotate only the measuring directions while keeping the plate loaded. Both normal readings change. What quantity can we check across coordinate systems?"],
  ["서로 직각인 두 축은 같은 성분을 서로 보완해 나누어 갖습니다. 대각 성분의 합인 대각합을 비교해 보세요. 대각합이 같다는 사실만으로 모든 응력이 같다고 결론 내릴 수는 없습니다.","The two perpendicular directions receive complementary shares. Compare the trace, the sum of diagonal entries. Matching traces alone cannot establish identical stresses."],
  ["주응력이 6, 2 kPa인 판에서 처음 합은 8 kPa입니다. 축을 45° 돌리면 각 방향의 제곱 가중치가 1/2씩입니다.","The starting principal stresses of 6 and 2 kPa sum to 8 kPa. At 45° the squared direction weights are both 1/2."],
  ["첫 수직응력은 (6 + 2) ÷ 2 = 4 kPa입니다. 둘째도 4 kPa여서 합은 여전히 8 kPa입니다.","The first normal reading is (6 + 2) ÷ 2 = 4 kPa. The second is also 4 kPa and the sum remains 8 kPa."],
  ["새 좌표에서 전단응력은 −2 kPa입니다. 행렬식도 4 × 4 − (−2)² = 12 kPa²로 처음 6 × 2와 같습니다.","In the new coordinates shear is −2 kPa. The determinant is 4 × 4 − (−2)² = 12 kPa², matching the initial 6 × 2."]
 ],
 [
  ["완충재를 누르면서 비틀고 있습니다. 이 순간 전체 완충재에 초당 얼마의 일이 전달될까요? 누르는 힘과 변형 속도를 함께 봐야 합니다.","A pad is being compressed and sheared. How much work reaches the whole pad each second? We need both stress and the rate of deformation."],
  ["두 행렬에서 같은 자리에 있는 수끼리 곱해 모두 더하면 부피당 일률이 됩니다. 대칭이라도 가로와 세로가 뒤바뀐 두 칸은 각각 더해야 합니다.","Multiply matching entries of the two matrices and sum them to get power per volume. Even in symmetric matrices the two off-diagonal positions each contribute."],
  ["응력은 kPa, 변형률 속도는 초당 0.001을 한 눈금으로 씁니다. 1000 Pa × 0.001/s = 1 W/m³이므로 눈금끼리 곱해도 됩니다.","Use kPa for stress and 0.001 per second per rate tick. Since 1000 Pa × 0.001/s = 1 W/m³, the tick values multiply directly."],
  ["대각에서 6 × 10 + 2 × (−10) = 40입니다. 전단응력 2와 전단 눈금 5의 곱은 두 칸에서 각각 10입니다. 합은 60 W/m³입니다.","The diagonal gives 6 × 10 + 2 × (−10) = 40. Shear stress 2 times rate tick 5 adds 10 in each of two positions, giving 60 W/m³."],
  ["균일한 상태에서 부피 0.05 m³를 곱하면 3 W입니다. 눈금을 −5로 바꾸면 (40 − 20) × 0.05 = 1 W입니다.","For a uniform pad multiply by its volume, 0.05 m³, to get 3 W. Changing the tick to −5 gives (40 − 20) × 0.05 = 1 W."]
 ],
 [
  ["온도는 가로로만 내려가는데 열이 위쪽으로도 흐를까요? 열이 잘 통하는 섬유가 비스듬히 들어간 판을 생각해 봅시다.","Can heat flow upward when temperature drops only horizontally? Consider a plate with highly conducting fibers set at an angle."],
  ["이번에는 실험실 좌표를 고정하고 실제 섬유를 회전합니다. 온도가 내려가는 방향을 섬유를 따르는 성분과 가로지르는 성분으로 나눠야 각 전도율을 적용할 수 있습니다.","Keep laboratory directions fixed and rotate the fibers themselves. Split the temperature drop along and across the fibers to apply the correct conductivity to each component."],
  ["온도 하강 벡터는 (2, 0) K/m입니다. 전도율은 섬유 방향 8, 가로지르는 방향 2 W/(m·K)입니다. 각도 45°에서 코사인과 사인은 모두 1/√2입니다.","The temperature drop vector is (2, 0) K/m. Conductivities along and across the fibers are 8 and 2 W/(m·K). At 45° both cosine and sine equal 1/√2."],
  ["섬유 좌표에서 두 성분은 √2와 −√2입니다. 전도율을 곱해 8√2와 −2√2를 얻습니다. 원래 축으로 돌리면 가로는 8 + 2 = 10, 세로는 8 − 2 = 6 W/m²입니다.","In fiber coordinates the components are √2 and −√2. Scale them to 8√2 and −2√2. Rotating back gives 8 + 2 = 10 horizontally and 8 − 2 = 6 W/m² vertically."],
  ["섬유를 반대로 기울이면 가로 성분은 같고 세로 성분의 부호만 바뀝니다. 두 전도율이 같을 때는 세로 성분이 0입니다.","Reverse the tilt. The horizontal part stays fixed and the vertical part flips sign. Equal conductivities would make the vertical part zero."]
 ],
 [
  ["얇은 판의 양옆을 틀로 잡아 폭이 줄지 않게 하고 길이를 늘립니다. 폭이 그대로라면 틀이 판에 가하는 힘도 0일까요?","Stretch a thin sheet while a frame prevents it from narrowing. Does zero width change mean that the frame exerts zero force?"],
  ["자유롭게 두면 폭이 줄어드는 재료는 폭을 유지하려면 옆으로 당겨야 합니다. 변형률의 각 성분을 응력의 각 성분에 연결하려면 입력과 출력에 각각 두 첨자가 필요합니다.","A sheet that would narrow freely needs a sideways pull to maintain width. Mapping each strain component to each stress component requires two indices for the input and two for the output."],
  ["두께 방향 응력과 전단은 0입니다. 탄성계수 15 GPa는 15000 MPa, 길이 변형률 0.5%는 0.005입니다. 푸아송비를 0.25로 둡니다.","Assume zero thickness stress and shear. Convert the modulus of 15 GPa to 15000 MPa and the longitudinal strain of 0.5% to 0.005. Use a Poisson ratio of 0.25."],
  ["폭 변형률이 0이려면 폭 응력이 길이 응력의 0.25배입니다. 길이 응력은 15000 × 0.005 ÷ (1 − 0.25²) = 80 MPa입니다.","Zero width strain requires transverse stress equal to 0.25 times the axial stress. The axial stress is 15000 × 0.005 ÷ (1 − 0.25²) = 80 MPa."],
  ["폭 방향에는 0.25 × 80 = 20 MPa가 필요합니다. 폭 변형률 식에 넣으면 (20 − 0.25 × 80) ÷ 15000 = 0으로 조건과 맞습니다.","The transverse stress is 0.25 × 80 = 20 MPa. Substitute into the width strain formula to get (20 − 0.25 × 80) ÷ 15000 = 0 as required."]
 ]
];
