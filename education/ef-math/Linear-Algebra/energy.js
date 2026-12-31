const energyCases=[
 {
  title:['전력량계 보정과 운전 기록','Correcting a meter reading'],
  context:['펌프 A는 두 전원에서 각각 2, 1 kW를, 압축기 B는 각각 1, 3 kW를 일정하게 씁니다. 다른 부하는 없습니다. 첫 전력량계의 기록을 4 kWh에서 5 kWh로 정정했고 둘째 기록은 6 kWh로 유지했습니다.','Pump A draws 2 and 1 kW from two sources. Compressor B draws 1 and 3 kW respectively. Assume steady draws and no other loads. The first meter reading is corrected from 4 to 5 kWh. The second stays at 6 kWh.'],
  task:['첫 계기의 기록을 올리면 두 기기의 추정 운전 시간이 각각 얼마나 달라질지 예측하고 교점의 이동으로 확인하세요.','Predict the change in each estimated run time after correcting the first meter. Check how the intersection moves.'],
  steps:[
   ['처음에는 5y = 2 × 6 − 4 = 8입니다. B의 운전 시간은 1.6시간, A의 운전 시간은 6 − 3 × 1.6 = 1.2시간입니다.','Initially 5y = 2 × 6 − 4 = 8. B ran for 1.6 h and A for 6 − 3 × 1.6 = 1.2 h.'],
   ['둘째 계기 값이 고정되어 Δx + 3Δy = 0입니다. 첫 식의 변화량 2Δx + Δy = 1에 Δx = −3Δy를 넣으면 Δy = −0.2, Δx = 0.6입니다.','The second reading stays fixed, so Δx + 3Δy = 0. Substitute Δx = −3Δy into the first change equation 2Δx + Δy = 1. This gives Δy = −0.2 and Δx = 0.6.'],
   ['a만 5 kWh로 올리세요. A는 1.8시간으로 36분 늘고 B는 1.4시간으로 12분 줄어듭니다. 둘째 계기에서 1.8 + 3 × 1.4 = 6 kWh인지 확인하세요.','Raise only a to 5 kWh. A rises by 36 min to 1.8 h and B falls by 12 min to 1.4 h. Check the second reading with 1.8 + 3 × 1.4 = 6 kWh.']
  ],
  deeper:['계수행렬의 행렬식은 2 × 3 − 1 × 1 = 5입니다. 두 전원에서 쓰는 전력의 비가 두 기기에서 같아지면 행렬식이 0이 되어 계기 두 개로도 운전 시간을 따로 알아낼 수 없습니다.','The coefficient matrix has determinant 2 × 3 − 1 × 1 = 5. If both machines drew from the sources in the same ratio, the determinant would vanish and the two readings could no longer separate their run times.'],
  compare:[5,6],
  values:[4,6]
 },
 {
  title:['태양광 검사 센서의 위치','Positioning a solar inspection sensor'],
  context:['태양광 모듈을 검사하는 로봇 팔 끝에 센서가 있습니다. 센서는 (2, 1) m에서 출발하며 원점에 고정된 팔은 늘어나지 않습니다. 목표 지점은 (−2.12, 0.71) m이며 오차는 0.05 m까지 허용합니다.','A robot arm carries a solar module inspection sensor. Its tip starts at (2, 1) m. The arm pivots at the origin and has fixed length. The target is (−2.12, 0.71) m with a tolerance of 0.05 m.'],
  task:['회전각을 90°에서 135°로 늘리면 센서가 허용 범위에 들어갈지 예측하고 끝점 좌표로 확인하세요.','Will increasing the rotation from 90° to 135° bring the sensor within tolerance? Predict and check the tip coordinates.'],
  steps:[
   ['90° 회전하면 (2, 1)은 (−1, 2)가 됩니다. 가로 오차만 1.12 m이므로 목표에 닿지 않습니다.','A 90° turn sends (2, 1) to (−1, 2). The horizontal error alone is 1.12 m, outside tolerance.'],
   ['135°에서는 cos θ = −1/√2, sin θ = 1/√2입니다. 회전식에 넣으면 X = −3/√2, Y = 1/√2입니다.','At 135°, cos θ = −1/√2 and sin θ = 1/√2. Substituting into the rotation equations gives X = −3/√2 and Y = 1/√2.'],
   ['135°로 옮기면 화면에 (−2.12, 0.71) m가 표시됩니다. 더 정밀한 좌표 (−2.1213, 0.7071)로 계산하면 목표점까지 거리는 약 0.0032 m로 허용 범위 안입니다.','Move to 135°. The display reads (−2.12, 0.71) m. Using more digits, (−2.1213, 0.7071) lies about 0.0032 m from the target, within tolerance.']
  ],
  deeper:['회전행렬은 길이를 보존해 센서가 반지름 √5 m인 원 위에만 놓입니다. 목표점의 원점까지 거리가 √5 m와 0.05 m 넘게 다르면 각도를 아무리 바꿔도 목표 범위에 들어갈 수 없습니다.','The rotation matrix preserves length, confining the sensor to a circle of radius √5 m. If the target’s distance from the origin differs from √5 m by more than 0.05 m, no angle can reach the tolerance zone.'],
  compare:[135],
  values:[90]
 },
 {
  title:['두 축열조의 온도 차','Temperature gap between thermal stores'],
  context:['처음 온도가 80 °C와 20 °C인 두 축열조의 열용량은 각각 10 kJ/K입니다. 외부로 열이 새지 않으며 한 번 교환할 때마다 두 온도는 각각 직전 온도 차의 20%만큼 서로 가까워집니다.','Two thermal stores start at 80 °C and 20 °C. Each has a heat capacity of 10 kJ/K. Assume no heat loss to the surroundings. Each round moves each temperature toward the other by 20% of the previous gap.'],
  task:['온도 차가 처음으로 5 °C 이하가 되는 교환 횟수를 예측하고 그 직전과 직후의 두 온도를 비교하세요.','Predict the first round that brings the gap down to 5 °C or less. Compare both temperatures just before and after that round.'],
  steps:[
   ['평균은 50 °C입니다. 첫 교환 뒤에는 68 °C와 32 °C가 되어 평균은 그대로이고, 평균에서 벗어난 크기는 30 °C에서 18 °C로 줄어듭니다. 차이는 매번 양쪽에서 20%씩 줄어 직전의 60%가 되므로 n번 뒤에는 60 × 0.6ⁿ °C입니다.','The mean is 50 °C. After one exchange the readings are 68 °C and 32 °C. Their mean stays fixed while each distance from the mean falls from 30 °C to 18 °C. Each side removes 20% of the gap, leaving 60% after each exchange. After n rounds the gap is 60 × 0.6ⁿ °C.'],
   ['4회에서 온도는 53.888 °C와 46.112 °C입니다. 차이는 7.776 °C로 아직 목표보다 큽니다.','At round 4 the temperatures are 53.888 °C and 46.112 °C. The gap of 7.776 °C still exceeds the target.'],
   ['5회로 한 단계 옮기세요. 차이는 7.776 × 0.6 ≈ 4.666 °C입니다. 매번 차이가 줄어드므로 5회가 처음입니다.','Advance to round 5. The gap falls to 7.776 × 0.6 ≈ 4.666 °C. It shrinks every round, so this is the first time it meets the target.']
  ],
  deeper:['찬 쪽은 5회까지 약 10 × (47.667 − 20) = 276.67 kJ를 받습니다. 고윳값 1은 보존되는 평균을, 고윳값 0.6은 열 교환으로 사라져 가는 온도 차를 나타냅니다.','By round 5 the cooler store has gained about 10 × (47.667 − 20) = 276.67 kJ. Eigenvalue 1 preserves the mean, while eigenvalue 0.6 describes the decaying temperature difference.'],
  compare:[5],
  values:[4]
 },
 {
  title:['인버터 전력 센서의 보정값','Calibrating an inverter power sensor'],
  context:['인버터의 신호 1, 2, 3 V에 대해 기준 전력은 2, 4, 7 kW입니다. 영점은 정확하고 세 측정값의 가중치는 같습니다. 보정 기울기는 0.01 kW/V 간격으로 설정합니다.','Reference powers are 2, 4 and 7 kW at inverter signals of 1, 2 and 3 V. Assume a correct zero and equal weights. The calibration slope is adjustable in steps of 0.01 kW/V.'],
  task:['기울기 2.21과 2.22 kW/V 중 어느 쪽에서 잔차 제곱합이 더 작을까요? 기울기를 한 단계 올릴 때 오차가 커지는 두 점도 찾아보세요.','Which slope, 2.21 or 2.22 kW/V, gives the smaller sum of squared residuals? Increase the slope one step and find the two points whose errors grow.'],
  steps:[
   ['2.21에서 기준값에서 예측값을 빼면 잔차는 −0.21, −0.42, 0.37 kW입니다. 제곱합은 0.0441 + 0.1764 + 0.1369 = 0.3574 kW²입니다.','At 2.21, subtract predicted powers from references to get −0.21, −0.42 and 0.37 kW. Their squares sum to 0.0441 + 0.1764 + 0.1369 = 0.3574 kW².'],
   ['2.22로 한 단계 올리세요. 잔차는 −0.22, −0.44, 0.34 kW가 되고 제곱합은 0.0484 + 0.1936 + 0.1156 = 0.3576 kW²입니다.','Advance to 2.22. Residuals become −0.22, −0.44 and 0.34 kW. Their squares sum to 0.0484 + 0.1936 + 0.1156 = 0.3576 kW².'],
   ['3 V의 예측값은 6.63에서 6.66 kW로 기준에 가까워졌지만 앞의 두 오차가 커졌습니다. 전체 제곱합은 2.21에서 0.0002 kW² 더 작습니다. 영상은 최적 기울기 31/14 kW/V로 3 V에서 약 6.64 kW를 예측합니다. 슬라이더 간격은 0.01 kW/V여서 가장 가까운 설정에서는 2.21 × 3 = 6.63 kW입니다.','At 3 V the estimate improves from 6.63 to 6.66 kW, but the other two errors grow. The slope 2.21 gives a total smaller by 0.0002 kW². The video uses the optimal slope of 31/14 kW/V to predict about 6.64 kW at 3 V. The slider moves in 0.01 kW/V steps, so the nearest setting gives 2.21 × 3 = 6.63 kW.']
  ],
  deeper:['기울기를 연속으로 조절할 수 있으면 최적점에서 신호 벡터와 잔차 벡터의 내적이 0입니다. 1(2 − a) + 2(4 − 2a) + 3(7 − 3a) = 0을 풀면 a = 31/14입니다.','With continuous adjustment the signal and residual vectors are perpendicular at the optimum. Solve 1(2 − a) + 2(4 − 2a) + 3(7 − 3a) = 0 to get a = 31/14.'],
  compare:[2.22],
  values:[2.21]
 }
];
