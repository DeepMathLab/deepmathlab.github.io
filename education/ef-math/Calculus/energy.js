const energyCases=[
 {
  title:['태양광을 보완하는 배터리','Balancing solar power with a battery'],
  context:['부하가 일정하게 4 kW를 씁니다. 화면의 출력 P는 태양광이 공급하는 전력입니다. 배터리는 부족한 4 − P kW를 즉시 공급하며 변환 손실은 없습니다.','A load draws a steady 4 kW. The graph shows solar power P in kW. A lossless battery instantly supplies the remaining 4 − P kW.'],
  task:['1.5시간과 2.5시간에 배터리 출력이 어느 쪽으로 얼마나 빠르게 변할지 예측하고 시각을 옮겨 확인하세요.','Predict the direction and rate of change of battery power at 1.5 h and 2.5 h. Move the time slider to check.'],
  steps:[
   ['배터리 출력은 B = 4 − P입니다. 두 시각 모두 태양광 출력이 1.5 × 2.5 = 3.75 kW이므로 B는 0.25 kW입니다.','Battery power is B = 4 − P. At both times solar power is 1.5 × 2.5 = 3.75 kW, leaving 0.25 kW for the battery.'],
   ['부하는 일정하므로 B′ = −P′입니다. 1.5시간에 태양광의 기울기는 4 − 3 = 1 kW/h입니다. 배터리 출력은 시간당 1 kW의 비율로 줄고 있습니다.','The load is constant, so B′ = −P′. At 1.5 h the solar slope is 4 − 3 = 1 kW/h. Battery power is falling at 1 kW/h.'],
   ['시각을 2.5시간으로 옮기세요. 화면의 기울기가 −1 kW/h로 바뀌므로 배터리 출력은 시간당 1 kW의 비율로 늘고 있습니다.','Move to 2.5 h. The displayed slope changes to −1 kW/h, so battery power is rising at 1 kW/h.']
  ],
  deeper:['1.5시간에서 접선으로 0.1시간 뒤를 예측하면 B는 0.15 kW입니다. 1.6시간에서 확인한 값은 0.16 kW입니다. B = (t − 2)²에서 접선이 놓친 항은 시간 변화량의 제곱입니다.','The tangent at 1.5 h predicts 0.15 kW from the battery 0.1 h later. Check at 1.6 h to find 0.16 kW. In B = (t − 2)² the tangent misses a term equal to the squared time increment.'],
  compare:[2.5],
  values:[1.5]
 },
 {
  title:['양수 발전의 위쪽 저수조','Water stored for pumped hydro'],
  context:['위쪽 저수조에 처음부터 있던 물 1 m³는 남겨 둡니다. 펌프를 4분간 돌리며 물은 새지 않습니다. 높이 차는 18 m로 일정하고 물 1 m³의 질량은 1,000 kg, 중력가속도는 약 10 m/s²로 둡니다.','Keep the initial 1 m³ in the upper tank as a reserve. Pump for 4 min with no leakage. Assume a constant lift of 18 m, a mass of 1,000 kg per cubic metre of water and gravity of about 10 m/s².'],
  task:['새로 올린 물에 0.6 kWh를 저장하려면 유량이 얼마여야 할까요? 작동 시간을 4분에 두고 유량만 2에서 3 m³/min으로 올려 유입 부피를 비교하세요.','Which flow rate stores 0.6 kWh in the new water? Hold pumping time at 4 min. Raise only the flow rate from 2 to 3 m³/min and compare the added volumes.'],
  steps:[
   ['물 1 m³를 올리면 위치에너지가 1,000 × 10 × 18 = 180,000 J만큼 증가합니다. 1 kWh는 3,600,000 J이므로 1 m³당 0.05 kWh입니다.','Lifting 1 m³ adds 1,000 × 10 × 18 = 180,000 J. Divide by 3,600,000 J per kWh to get 0.05 kWh per cubic metre.'],
   ['목표에 필요한 유입 부피는 0.6 ÷ 0.05 = 12 m³입니다. 4분에 유량 2 m³/min이면 8 m³만 들어와 0.4 kWh가 저장됩니다.','The target requires 0.6 ÷ 0.05 = 12 m³ of new water. At 2 m³/min for 4 min, only 8 m³ enters, storing 0.4 kWh.'],
   ['시간을 그대로 두고 유량을 3 m³/min으로 올리세요. 유입 부피는 12 m³, 탱크 속 물은 13 m³입니다. 새로 저장한 에너지는 12 × 0.05 = 0.6 kWh입니다.','Keep the time fixed and raise the rate to 3 m³/min. The display shows 12 m³ added and 13 m³ in the tank. The added energy is 12 × 0.05 = 0.6 kWh.']
  ],
  deeper:['전기에너지의 75%만 위치에너지로 바뀐다면 전기 입력은 0.6 ÷ 0.75 = 0.8 kWh입니다. 수위에 따라 높이 차도 바뀌면 각 부피를 올린 높이에 따라 에너지를 따로 계산해 더합니다.','If 75% of the electrical input becomes potential energy, the pump draws 0.6 ÷ 0.75 = 0.8 kWh. If the lift varies with water level, sum the energy of each volume increment at its own lift.'],
  control:1,
  compare:[4,3],
  values:[4,2]
 },
 {
  title:['두 시각 사이에 충전한 에너지','Solar energy stored between two readings'],
  context:['태양광 발전 시작을 t = 0으로 두고 t = 1시간에 배터리를 연결해 t = 3시간에 분리합니다. 영상에서는 직사각형의 폭을 줄였습니다. 여기서 조절하는 값은 누적 발전량을 읽는 시각입니다. 이 구간에는 발전량의 90%가 배터리에 저장되며 충전 전력과 용량에는 여유가 있습니다.','Connect a battery at hour 1 of solar generation and disconnect it at hour 3. In the video you saw rectangles get narrower. Here the slider sets the time of a cumulative energy reading. Assume 90% of the energy generated in this interval is stored, with ample charging power and capacity.'],
  task:['배터리에 6.5 kWh 이상이 추가될까요? 연결 전 발전량을 어떻게 처리할지 생각하고 1시간과 3시간의 누적값으로 확인하세요.','Will the battery gain at least 6.5 kWh? Decide how to treat energy generated before connection, then check the cumulative readings at 1 h and 3 h.'],
  steps:[
   ['1시간까지의 발전량은 E(1) = 2 − 1/3 = 5/3 kWh입니다. 이 에너지는 연결 전에 생산됐습니다.','By hour 1, E(1) = 2 − 1/3 = 5/3 kWh. This energy was generated before connection.'],
   ['누적 시간을 1시간에서 3시간으로 옮기세요. E(3) = 18 − 9 = 9 kWh이므로 두 시각 사이에 9 − 5/3 = 22/3 kWh를 생산했습니다.','Move elapsed time from 1 h to 3 h. Since E(3) = 18 − 9 = 9 kWh, generation during the interval is 9 − 5/3 = 22/3 kWh.'],
   ['저장량은 0.9 × 22/3 = 6.6 kWh입니다. 목표를 0.1 kWh 넘습니다.','The battery gains 0.9 × 22/3 = 6.6 kWh, clearing the target by 0.1 kWh.']
  ],
  deeper:['두 끝에서 출력은 모두 3 kW이지만 구간 평균은 (22/3) ÷ 2 ≈ 3.67 kW입니다. 중간에 출력이 더 커서 두 끝의 평균만 쓰면 충전량을 작게 추정합니다.','Power is 3 kW at both ends, yet mean power is (22/3) ÷ 2 ≈ 3.67 kW. The higher output in between makes the endpoint average underestimate the charge.'],
  compare:[3],
  values:[1]
 },
 {
  title:['태양광 부지의 허용 깊이','Allowable depth of a solar yard'],
  context:['벽을 한 변으로 쓰고 울타리 20 m로 나머지 세 변을 만듭니다. 통로와 그늘을 무시하고 부지 1 m²마다 정격출력 0.2 kW를 설치할 수 있다고 가정합니다.','Use a wall and 20 m of fencing for the other three sides. Ignore walkways and shade. Assume each square metre accommodates 0.2 kW of rated solar capacity.'],
  task:['정격출력 9.6 kW 이상을 확보할 수 있는 깊이의 범위를 예측하고 양쪽 경계에서 넓이를 확인하세요.','Predict the range of depths that can accommodate at least 9.6 kW of rated capacity. Check the area at both limits.'],
  steps:[
   ['필요한 넓이는 9.6 ÷ 0.2 = 48 m²입니다. 깊이 5 m에서 기울기가 0이고 넓이는 최대인 50 m²입니다.','The required area is 9.6 ÷ 0.2 = 48 m². At 5 m depth the slope is zero and the area peaks at 50 m².'],
   ['최대 넓이에서 줄어든 양은 2(x − 5)²입니다. 2 m²까지 줄어도 되므로 깊이는 5 m에서 양쪽으로 1 m까지 바꿀 수 있습니다.','The area lost from the maximum is 2(x − 5)². A loss of up to 2 m² allows a change of up to 1 m on either side of 5 m.'],
   ['깊이를 4 m와 6 m로 옮기세요. 4 × 12와 6 × 8은 모두 48 m²입니다. 따라서 4 m부터 6 m까지 가능합니다. 6.25 m에서는 46.875 m²로 부족합니다.','Try depths of 4 m and 6 m. Both 4 × 12 and 6 × 8 give 48 m², so the range is 4 through 6 m. At 6.25 m only 46.875 m² remains.']
  ],
  deeper:['최적점에서 깊이 오차가 두 배가 되면 잃는 면적은 네 배가 됩니다. 실제 모듈은 정해진 크기로 배치하므로 면적이 같아도 들어가는 모듈 수는 달라질 수 있습니다.','Doubling the deviation from the optimum quadruples the lost area. Real modules come in fixed sizes, so two layouts with equal area can fit different module counts.'],
  compare:[6],
  values:[5]
 }
];
