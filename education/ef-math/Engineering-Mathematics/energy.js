const energyCases=[
 {
  title:['하루 사용량과 계약 전력','Daily energy and peak demand'],
  context:['건물의 하루 평균 수요는 4 kW이고 하루 한 번 반복되는 파동의 진폭은 2 kW입니다. 전력망에서 순간적으로 7.5 kW까지만 받는다고 가정합니다. 이 한도를 넘는 수요는 배터리가 공급합니다.','A building averages 4 kW with a once-daily demand wave of amplitude 2 kW. Assume the grid can supply up to 7.5 kW at any instant. A battery covers any excess.'],
  task:['배터리에 필요한 최대 출력은 어떻게 달라질까요? 시각을 정오(12 h)로 고정하고 두 번째 파동의 진폭 a만 0.5에서 1.8 kW로 올려 수요를 비교하세요.','How will the required peak battery output change? Keep time at noon (12 h) and raise only the second amplitude a from 0.5 to 1.8 kW. Compare the demand readings.'],
  steps:[
   ['두 코사인은 모두 1 이하이고 정오에 함께 1입니다. a가 양수이므로 하루 최대 수요는 정오의 4 + 2 + a입니다.','Both cosines are at most 1 and reach 1 together at noon. Since a is positive, peak demand is the noon value 4 + 2 + a.'],
   ['시각을 12시간에 두세요. a = 0.5 kW에서 수요는 6.5 kW이므로 하루 종일 전력망만으로 공급할 수 있습니다.','Keep time at 12 h. With a = 0.5 kW, demand reaches 6.5 kW. The grid can cover the full day.'],
   ['a를 1.8 kW로 올리면 수요가 7.8 kW에 이릅니다. 배터리에 필요한 최대 출력은 0에서 7.8 − 7.5 = 0.3 kW로 늘어납니다.','Increase a to 1.8 kW. Demand reaches 7.8 kW. Required peak battery output rises from zero to 7.8 − 7.5 = 0.3 kW.']
  ],
  deeper:['두 파동의 하루 적분은 각각 0이므로 두 경우 모두 수요 에너지는 96 kWh입니다. 충전을 따로 하지 않는다면 필요한 배터리 방전량은 수요 곡선에서 7.5 kW를 초과한 부분의 넓이입니다.','Each wave integrates to zero over a day, so energy demand is 96 kWh in both cases. With no recharging, required discharge energy is the area of the demand curve above 7.5 kW.'],
  control:1,
  compare:[12,1.8],
  values:[12,0.5]
 },
 {
  title:['진동 발전기에서 에너지가 오가는 과정','Energy exchange in a vibration harvester'],
  context:['진동 발전기의 전기 부하를 분리하고 마찰과 외력을 무시합니다. 질량 1 kg, 용수철 상수 4 N/m인 장치를 0.2 m 당겼다가 가만히 놓습니다.','Disconnect the electrical load of a vibration harvester and neglect friction and external forcing. The moving mass is 1 kg and the stiffness is 4 N/m. Release it from rest at a displacement of 0.2 m.'],
  task:['0.8초와 1.55초 중 운동에너지가 더 큰 시각을 예측하고 두 시각의 속도로 확인하세요.','At which time is kinetic energy greater, 0.8 s or 1.55 s? Predict and check the two velocity readings.'],
  steps:[
   ['처음 에너지는 모두 용수철에 저장됩니다. 그 크기는 4 × 0.2² ÷ 2 = 0.08 J입니다. 평형점을 처음 지나는 시각은 주기의 1/4인 π/4 ≈ 0.785초입니다.','All the initial energy is in the spring, 4 × 0.2² ÷ 2 = 0.08 J. The first equilibrium crossing occurs a quarter period later at π/4 ≈ 0.785 s.'],
   ['0.8초는 평형점을 막 지난 때입니다. 속도는 약 −0.400 m/s이므로 운동에너지는 1 × 0.400² ÷ 2 ≈ 0.08 J입니다.','At 0.8 s the mass has just passed equilibrium. Its velocity is about −0.400 m/s, so kinetic energy is 1 × 0.400² ÷ 2 ≈ 0.08 J.'],
   ['1.55초로 옮기면 속도는 약 −0.017 m/s입니다. 운동에너지는 약 0.00014 J이고 나머지는 용수철에 있습니다. 운동에너지는 0.8초에 더 큽니다.','Move to 1.55 s. Velocity is about −0.017 m/s, giving roughly 0.00014 J of kinetic energy. The spring holds the rest. Kinetic energy is greater at 0.8 s.']
  ],
  deeper:['전기 부하를 연결해 속도에 비례하는 제동력 −cv가 생기면 역학적 에너지는 초당 cv²만큼 줄어듭니다. 이때는 실습의 일정한 진폭을 그대로 쓸 수 없습니다.','If an electrical load adds a braking force −cv, mechanical energy decreases at a rate cv². The constant-amplitude motion in this lab then needs a damping term.'],
  compare:[1.55],
  values:[0.8]
 },
 {
  title:['방전 중 남은 에너지','Energy left during discharge'],
  context:['센서 전원에 쓰는 0.02 F 축전기를 5 V로 충전한 뒤 저항 하나로만 방전합니다. 저장 에너지는 전기 용량과 전압 제곱을 곱한 값의 절반입니다. 저항을 바꾸어 시간 상수를 조절합니다.','A sensor supply uses a 0.02 F capacitor charged to 5 V. It discharges through a single resistor. Stored energy is half the capacitance times voltage squared. Change the resistance to adjust the time constant.'],
  task:['초기 에너지의 10% 이상이 남을까요? 방전 시간을 3초로 고정하고 시간 상수 τ만 1.5초에서 3초로 바꾸세요. 각 경우에 전압 비율 V/5와 그 제곱을 나란히 적어 보세요.','Does at least 10% of the initial energy remain? Hold discharge time at 3 s and change only the time constant τ from 1.5 s to 3 s. Write the voltage ratio V/5 and its square side by side for both settings.'],
  steps:[
   ['초기 에너지는 0.02 × 5² ÷ 2 = 0.25 J입니다. 목표는 0.025 J이므로 필요한 전압은 5 × √0.1 ≈ 1.581 V입니다.','Initial energy is 0.02 × 5² ÷ 2 = 0.25 J. The target is 0.025 J, requiring a voltage of 5 × √0.1 ≈ 1.581 V.'],
   ['시간을 3초에 두고 τ = 1.5초의 전압을 읽으세요. 약 0.677 V입니다. 반올림 전 값으로 계산하면 전압은 처음의 약 13.53%, 에너지는 그 비율의 제곱인 약 1.83%가 남습니다.','Keep time at 3 s and read the voltage for τ = 1.5 s. The voltage reads about 0.677 V. Using unrounded values, the voltage is about 13.53% of its initial value. Squaring that ratio gives about 1.83% of the initial energy.'],
   ['τ를 3초로 바꾸면 약 1.839 V입니다. 전압은 처음의 약 36.79%, 에너지는 약 13.53%가 남습니다. 두 설정 중 τ = 3초만 목표를 달성합니다.','Change τ to 3 s. At about 1.839 V, roughly 36.79% of the initial voltage and 13.53% of the initial energy remain. Only τ = 3 s meets the target.']
  ],
  deeper:['남은 에너지 비율은 exp(−2t/τ)입니다. 에너지가 처음의 절반이 되는 시각은 τ ln 2 ÷ 2로, 전압이 절반이 되는 데 걸리는 시간의 절반입니다.','The energy fraction is exp(−2t/τ). Energy halves at τ ln 2 ÷ 2, half the time it takes voltage to halve.'],
  control:1,
  compare:[3,3],
  values:[3,1.5]
 },
 {
  title:['진동을 줄이는 댐퍼의 발열','Heat dissipated by a vibration damper'],
  context:['모터가 진폭 1 N, 각진동수 2 rad/s인 힘으로 질량 1 kg, 강성 4 N/m인 장치를 흔듭니다. 정상상태에서 댐퍼가 빼앗는 에너지는 모두 열로 바뀝니다. 한 주기 평균 발열률은 c(ωA)² ÷ 2입니다.','A motor drives a 1 kg mass on a 4 N/m spring with a sinusoidal force of amplitude 1 N at 2 rad/s. Assume steady motion and convert all damper losses to heat. Mean heating power over a cycle is c(ωA)² ÷ 2.'],
  task:['모터가 흔드는 빠르기 ω는 2 rad/s로 고정하세요. 움직임을 방해하는 정도인 감쇠 계수 c만 0.8에서 1.6 N·s/m로 늘리면 평균 발열률은 어떻게 달라질까요? 진폭을 읽어 계산하세요.','Keep the driving frequency ω at 2 rad/s. How does mean heating power change as you increase only the damping coefficient c from 0.8 to 1.6 N·s/m? Use the amplitude readings to check.'],
  steps:[
   ['ω = 2이면 4 − ω² = 0이므로 진폭 A는 1/(2c)입니다. c = 0.8에서 A = 0.625 m이고 속도 진폭은 2 × 0.625 = 1.25 m/s입니다.','At ω = 2 the term 4 − ω² vanishes, so amplitude A is 1/(2c). At c = 0.8, A = 0.625 m and the speed amplitude is 2 × 0.625 = 1.25 m/s.'],
   ['평균 발열률은 0.8 × 1.25² ÷ 2 = 0.625 W입니다. 각진동수를 고정하고 c만 1.6으로 올리세요.','Mean heating power is 0.8 × 1.25² ÷ 2 = 0.625 W. Hold angular frequency fixed and raise only c to 1.6.'],
   ['진폭은 0.3125 m로 화면에는 반올림되어 표시됩니다. 속도 진폭이 절반이 되어 평균 발열률은 1.6 × 0.625² ÷ 2 = 0.3125 W로 줄어듭니다.','The new amplitude is 0.3125 m, rounded on screen. The speed amplitude halves, reducing mean heating power to 1.6 × 0.625² ÷ 2 = 0.3125 W.']
  ],
  deeper:['감쇠 계수 c를 고정하면 평균 발열률은 ω²A²에 비례하고 ω = 2 rad/s에서 최대입니다. 변위 진폭의 최고점은 화면에 표시된 것처럼 이보다 낮은 각진동수에 있습니다.','For fixed c, mean heating power is proportional to ω²A² and peaks at ω = 2 rad/s. The displayed peak of displacement amplitude occurs at a lower frequency.'],
  control:1,
  compare:[2,1.6],
  values:[2,0.8]
 }
];
