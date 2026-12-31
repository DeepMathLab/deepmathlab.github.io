const energyCases=[
 {
  title:['회생 제동으로 돌려받는 에너지','Energy recovered by regenerative braking'],
  context:['평면 위 시험 카트의 발전기가 카트에 일정한 힘 (3, 4) N을 가합니다. 마찰 없는 직선 레일이 옆 방향 힘을 받아 주므로 레일은 일을 하지 않습니다. 발전기의 힘이 음의 일을 하면 빼낸 역학적 에너지의 75%를 전기에너지로 저장합니다. 카트는 각 방향으로 3 m를 이동할 만큼 운동에너지가 충분합니다.','A generator exerts a constant force of (3, 4) N on a test cart in a horizontal plane. A frictionless straight rail balances the sideways force and does no work. When the generator does negative work, 75% of the mechanical energy it removes is stored electrically. The cart has enough kinetic energy for either 3 m run.'],
  task:['180°와 270° 중 어느 방향에서 전기에너지를 얼마나 더 회수할지 예측하고 이동 방향을 바꿔 확인하세요.','Which direction, 180° or 270°, recovers more electrical energy, and by how much? Predict and check by changing the travel direction.'],
  steps:[
   ['180°에서 변위는 (−3, 0) m입니다. 발전기가 한 일은 3 × (−3) = −9 J이고, 저장량은 0.75 × 9 = 6.75 J입니다.','At 180° the displacement is (−3, 0) m. Generator work is 3 × (−3) = −9 J, so the stored energy is 0.75 × 9 = 6.75 J.'],
   ['거리를 3 m로 두고 270°로 돌리세요. 변위는 (0, −3) m이고 화면의 일은 4 × (−3) = −12 J입니다.','Keep the distance at 3 m and turn to 270°. The displacement is (0, −3) m. Check that the work reading is 4 × (−3) = −12 J.'],
   ['270°에서 0.75 × 12 = 9 J를 저장합니다. 180°보다 9 − 6.75 = 2.25 J를 더 회수합니다.','At 270° the generator stores 0.75 × 12 = 9 J. This recovers 9 − 6.75 = 2.25 J more than at 180°.']
  ],
  deeper:['힘의 크기는 5 N입니다. 힘과 정반대로 3 m 움직이면 일은 최솟값 −15 J에 이릅니다. 정반대 방향은 약 233.13°입니다. 슬라이더에서 가장 가까운 233°의 일은 약 −14.99996 J로 화면에서 −15 J로 반올림됩니다.','The force has magnitude 5 N. Moving 3 m directly against it minimizes work at −15 J. The exact direction is about 233.13°. At the nearest slider setting of 233°, the work is about −14.99996 J, displayed as −15 J.'],
  compare:[270,3],
  values:[180,3]
 },
 {
  title:['수류가 나르는 운동에너지','Kinetic energy carried by a current'],
  context:['수류 발전기 앞에서 물을 방해하지 않는 가상의 측정면을 잡습니다. 영상에서 2 m²였던 면적을 이번에는 3 m²로 고정합니다. 물의 밀도는 1,000 kg/m³이고 모든 곳의 유속은 같은 방향으로 3 m/s입니다.','Place an imaginary measuring surface upstream of a river turbine without disturbing the flow. The video uses 2 m². Here, keep the area at 3 m². Assume uniform water velocity of 3 m/s and density of 1,000 kg/m³.'],
  task:['물살과 법선 사이의 각도를 0°에서 60°로 바꾸면 초당 통과하는 운동에너지가 얼마나 줄까요? 유량을 확인하고 물 1 m³의 에너지에는 어느 속력을 쓸지 생각해 보세요.','How much less kinetic energy crosses each second as the angle to the normal rises from 0° to 60°? Check the flow rate. Which speed belongs in the energy formula for 1 m³ of water?'],
  steps:[
   ['물 1 m³의 운동에너지는 질량 × 속력² ÷ 2 = 1,000 × 3² ÷ 2 = 4,500 J입니다. 측정면을 돌려도 물의 속력은 같습니다.','Each cubic metre carries mass × speed² ÷ 2 = 1,000 × 3² ÷ 2 = 4,500 J. Turning the surface leaves the water speed unchanged.'],
   ['0°에서 유량은 3 × 3 = 9 m³/s입니다. 매초 4,500 × 9 = 40,500 J가 지나므로 운동에너지 전달률은 40.5 kW입니다.','At 0° the flow is 3 × 3 = 9 m³/s. Each second 4,500 × 9 = 40,500 J crosses the surface, a rate of 40.5 kW.'],
   ['60°로 바꾸면 법선 속도는 1.5 m/s, 유량은 4.5 m³/s입니다. 전달률은 4.5 kJ/m³ × 4.5 m³/s = 20.25 kW로 절반이 됩니다.','Turn to 60°. Normal speed falls to 1.5 m/s and flow to 4.5 m³/s. The rate halves to 4.5 kJ/m³ × 4.5 m³/s = 20.25 kW.']
  ],
  deeper:['통과 질량은 법선 속도로, 단위 질량당 운동에너지는 전체 속력으로 계산합니다. 실제 발전 출력을 구하려면 물에서 꺼낼 수 있는 에너지의 비율과 발전기 효율도 필요합니다.','Normal speed determines mass crossing the surface. Full speed determines kinetic energy per unit mass. Electrical output also depends on the fraction the turbine extracts and on generator efficiency.'],
  compare:[60,3],
  values:[0,3]
 },
 {
  title:['냉각판에서 열이 흐르는 방향','Heat flow in a cooling plate'],
  context:['배터리 냉각판의 온도는 T = 20 + x² + 2y입니다. 위치의 단위는 m, 온도의 단위는 °C입니다. 판의 열전도율은 모든 방향에서 10 W/(m·K)입니다. 방향 u의 열유속은 그 방향 온도 변화율에 −10을 곱한 값입니다.','A battery cooling plate has T = 20 + x² + 2y in °C with positions in metres. Assume thermal conductivity of 10 W/(m·K) in every direction. Heat flux along u equals −10 times the directional temperature derivative.'],
  task:['점 (1, 1)에서 45°와 225° 중 열이 흐르는 방향과 열유속의 크기를 예측하고 두 방향의 변화율을 확인하세요.','At (1, 1), predict which way heat flows, 45° or 225°, and the magnitude of the heat flux. Check both directional rates.'],
  steps:[
   ['온도 기울기 ∇T는 온도가 가장 빠르게 높아지는 방향을 가리킵니다. 이 점에서는 ∇T = (2, 2) °C/m입니다. 45° 방향의 단위벡터는 (1, 1)/√2이므로 내적은 4/√2 ≈ 2.828 °C/m입니다.','The gradient ∇T = (2, 2) °C/m points in the direction of fastest temperature increase. The unit vector at 45° is (1, 1)/√2, so their dot product is 4/√2 ≈ 2.828 °C/m.'],
   ['방향을 225°로 바꾸세요. 두 성분의 부호가 모두 바뀌어 방향 변화율은 약 −2.828 °C/m가 됩니다.','Turn to 225°. Both components change sign, so the directional rate becomes about −2.828 °C/m.'],
   ['온도 차 1 °C는 1 K와 같습니다. 225° 방향의 열유속은 −10 × (−2.828) ≈ 28.28 W/m²입니다. 열은 온도가 가장 빨리 낮아지는 225°로 흐릅니다.','A temperature difference of 1 °C equals 1 K. At 225° the flux is −10 × (−2.828) ≈ 28.28 W/m². Heat flows toward 225°, the steepest descent in temperature.']
  ],
  deeper:['135°에서는 등온선에 접하므로 출발점의 방향 변화율은 0입니다. 이 방향으로 직선 거리를 s m만큼 가면 T = 23 + s²/2가 되어 0.2 m 뒤에는 23.02 °C입니다.','At 135° the line is tangent to the isotherm, giving zero initial rate. Along that straight line at distance s metres, T = 23 + s²/2. After 0.2 m it reaches 23.02 °C.'],
  compare:[225],
  values:[45]
 },
 {
  title:['수차 입구의 소용돌이','Swirl at a turbine inlet'],
  context:['수차 입구의 물이 각속도 1 rad/s로 한 덩어리처럼 회전합니다. 중심에서 반지름이 R인 원을 반시계 방향으로 따라가며 순환을 잽니다. 유속에는 회전 성분만 있다고 가정합니다.','At a turbine inlet water rotates as a solid body at 1 rad/s. Measure circulation counterclockwise around a circle of radius R centred on the axis. Assume purely tangential flow.'],
  task:['측정 반지름을 1.2 m에서 1.8 m로 늘리면 순환과 단위 질량당 운동에너지가 각각 몇 배가 될지 예측하고 순환 표시값으로 확인하세요.','Predict the factors by which circulation and kinetic energy per unit mass change when the radius grows from 1.2 m to 1.8 m. Check the circulation readings.'],
  steps:[
   ['반지름 1.2 m에서 속력은 1.2 m/s입니다. 순환은 2π × 1.2² ≈ 9.048 m²/s이고, 단위 질량당 운동에너지는 1.2² ÷ 2 = 0.72 J/kg입니다.','At 1.2 m the speed is 1.2 m/s. Circulation is 2π × 1.2² ≈ 9.048 m²/s. Kinetic energy per unit mass is 1.2² ÷ 2 = 0.72 J/kg.'],
   ['반지름을 1.8 m로 옮기세요. 순환은 2π × 1.8² ≈ 20.358 m²/s이고, 단위 질량당 운동에너지는 1.8² ÷ 2 = 1.62 J/kg입니다.','Move the radius to 1.8 m. Circulation is 2π × 1.8² ≈ 20.358 m²/s. Kinetic energy per unit mass is 1.8² ÷ 2 = 1.62 J/kg.'],
   ['순환은 원둘레와 속력이 각각 1.5배가 되어 2.25배가 됩니다. 단위 질량당 운동에너지도 속력의 제곱에 비례해 2.25배가 됩니다.','Both circumference and speed grow by a factor of 1.5, so circulation grows by 2.25. Energy per unit mass scales with speed squared and also grows by 2.25.']
  ],
  deeper:['순환을 원의 넓이 πR²으로 나누면 어느 반지름에서나 2 s⁻¹입니다. 이는 원판 위의 평균 와도이며, 이 흐름에서는 각속도의 두 배입니다.','Divide circulation by the enclosed area πR² to obtain 2 s⁻¹ at any radius. This is the mean vorticity over the disk, twice the angular speed for this flow.'],
  compare:[1.8],
  values:[1.2]
 }
];
