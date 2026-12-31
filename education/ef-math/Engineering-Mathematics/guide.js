const lessonGuides = [
 [
  ["같은 건물에서 하루 동안 쓴 전기량은 어제와 같은데 정오에는 더 많은 전력이 필요합니다. 하루 총량이 같아도 최대 수요 전력이 달라질 수 있을까요?","A building uses the same amount of energy today as yesterday, yet it draws more power at noon. How can peak demand change when daily consumption stays the same?"],
  ["평균보다 높거나 낮은 정도를 반복되는 파동으로 그립니다. 주기가 다른 파동들을 같은 시각에 더해 복잡한 변화를 나타내는 것이 푸리에 급수의 기본 생각이에요.","Draw a repeating wave to describe departures above or below the mean. Adding waves with different periods at each instant to represent a complex pattern is the idea behind Fourier series."],
  ["평균은 4 kW입니다. 정오에 가장 높은 24시간 주기 파동의 진폭은 2 kW, 자정과 정오에 가장 높은 12시간 주기 파동의 진폭은 1 kW로 둡니다.","Start with a mean of 4 kW. A daily wave peaks at noon with amplitude 2 kW. A second wave repeats every 12 hours, peaking at midnight and noon with amplitude 1 kW."],
  ["정오에는 두 파동이 모두 꼭대기에 있어 4 + 2 + 1 = 7 kW입니다. 아침 6시에는 첫 파동이 0이고 둘째가 최저여서 4 + 0 − 1 = 3 kW예요.","Both waves peak at noon, giving 4 + 2 + 1 = 7 kW. At six in the morning the first wave crosses zero and the second reaches its minimum, giving 4 + 0 − 1 = 3 kW."],
  ["각 파동의 하루 평균은 0이라서 하루 전력량은 4 × 24 = 96 kWh입니다. 두 번째 파동을 빼도 이 값은 같지만 최대 수요는 7에서 6 kW로 낮아져요.","Each wave averages zero over a day, so daily consumption is 4 × 24 = 96 kWh. Removing the second wave preserves that total while reducing peak demand from 7 to 6 kW."]
 ],
 [
  ["용수철에 달린 물체를 오른쪽으로 20 cm 당겼다가 조용히 놓습니다. 중심을 지나 반대쪽 끝까지 간 뒤 원래 자리로 돌아오려면 얼마나 걸릴까요?","Pull a mass 20 cm to the right on a spring and release it gently. How long will it take to pass the centre, reach the opposite end and come back?"],
  ["원래 자리에서 벗어난 거리에 비례해 중심으로 당기는 힘을 복원력이라고 해요. 중심에서 가장 멀고 속도가 0인 상태로 출발하므로 코사인 곡선의 꼭대기에서 시작합니다.","The restoring force pulls toward equilibrium in proportion to displacement. At release the mass is farthest from the centre and stationary, matching the peak of a cosine curve."],
  ["질량은 1 kg, 용수철 상수는 4 N/m이고 마찰은 없습니다. 중심에서 오른쪽을 양으로 잡으면 처음 힘은 −4 × 0.2 = −0.8 N으로 왼쪽을 향해요.","Use a 1 kg mass and a spring stiffness of 4 N/m with no friction. Taking right as positive, the initial force is −4 × 0.2 = −0.8 N, directed left."],
  ["각진동수는 용수철 상수를 질량으로 나눈 값의 제곱근인 √(4/1) = 2 rad/s입니다. 위치 x = 0.2 cos(2t)에서 2t가 2π까지 가면 한 번 왕복해요.","The angular frequency is the square root of stiffness divided by mass, √(4/1) = 2 rad/s. In the position formula x = 0.2 cos(2t), one cycle ends when 2t reaches 2π."],
  ["주기는 2π ÷ 2 = π초입니다. 절반인 π/2초에서 x = 0.2 cos π = −0.2 m이므로 물체가 왼쪽 끝까지 갔다가 되돌아오는 것도 확인할 수 있어요.","The period is 2π ÷ 2 = π seconds. Halfway through, at π/2 seconds, the position is 0.2 cos π = −0.2 m. The mass has reached its left turning point."]
 ],
 [
  ["센서의 전원을 끈 뒤에도 축전기에 남은 전하가 저항을 통해 흘러나갑니다. 처음 2초와 다음 2초 동안 전압이 같은 만큼 떨어질까요?","After we switch off a sensor, charge on its capacitor drains through a resistor. Does the voltage fall by the same number of volts in each two-second interval?"],
  ["전압이 높을수록 저항에 큰 전류가 흘러 전압도 빨리 내려가요. 저항 R과 전기 용량 C의 곱을 시간 상수 τ라고 하며 이 시간이 지날 때마다 전압은 직전의 약 37%가 됩니다.","Higher voltage drives more current and falls faster. Resistance R times capacitance C gives the time constant τ. After each such interval about 37% of the preceding voltage remains."],
  ["처음 전압은 5 V, 시간 상수는 2초로 정합니다. 2초가 지날 때마다 전압이 1/e배가 된다는 규칙으로 2초와 4초 뒤의 전압을 구해요. e는 약 2.718입니다.","Start at 5 V with a two-second time constant. Multiply by 1/e every two seconds to predict the readings at two and four seconds. The number e is about 2.718."],
  ["2초 뒤에는 5/e ≈ 1.84 V, 4초 뒤에는 5/e² ≈ 0.68 V예요. 처음에는 5 − 1.84 = 3.16 V, 다음에는 약 1.16 V 떨어집니다.","After two seconds we have 5/e ≈ 1.84 V. After four we have 5/e² ≈ 0.68 V. The first drop is about 3.16 V and the second only 1.16 V."],
  ["전기 용량 C를 고정하면 저장 에너지 CV²/2의 비는 전압 비의 제곱입니다. 2초 뒤 전압이 36.8% 남을 때 에너지는 0.368² ≈ 13.5%만 남아요.","With C fixed, the stored energy CV²/2 scales with voltage squared. After two seconds about 36.8% of the voltage remains, so the energy fraction is roughly 0.368², or 13.5%."]
 ],
 [
  ["모터가 같은 세기로 밀고 당겨도 어느 빠르기에서 유난히 크게 흔들립니다. 움직임을 억제하는 댐퍼를 약하게 하면 흔들리는 폭은 얼마나 달라질까요?","A motor pushes and pulls with a fixed force amplitude, yet the motion gets especially large at certain frequencies. What happens to that motion if we weaken the damper?"],
  ["처음의 흔들림이 가라앉은 뒤 중심에서 가장 멀어지는 거리가 진폭입니다. 외력이 작용하는 각진동수를 바꿀 때 진폭이 뚜렷하게 커지는 현상을 공진이라고 해요.","Once the initial motion settles, amplitude measures the greatest distance from the centre. A pronounced rise in amplitude near a particular driving frequency is called resonance."],
  ["질량 1 kg, 용수철 상수 4 N/m, 힘의 진폭 1 N입니다. 모터의 각진동수 ω는 2 rad/s로 고정하고 속도에 비례하는 저항의 계수 c만 바꿉니다.","Use a 1 kg mass, spring stiffness 4 N/m and force amplitude 1 N. Hold the drive at ω = 2 rad/s and vary only c, the damping force per unit speed."],
  ["진폭 식에서 관성과 용수철에 해당하는 4 − ω² = 4 − 2² = 0이므로 A = 1/(2c)입니다. c를 1에서 0.5 N·s/m로 낮추면 A는 0.5 m에서 1 m로 늘어요.","In the amplitude formula, inertia and stiffness cancel because 4 − 2² = 0. This leaves A = 1/(2c). Reducing c from 1 to 0.5 N·s/m increases A from 0.5 m to 1 m."],
  ["두 배가 된 진폭은 같은 2 rad/s에서 비교한 값이에요. c를 1로 되돌리고 각진동수를 바꾸면 최대 진폭은 2보다 조금 작은 약 1.87 rad/s에서 나타납니다.","The doubling compares amplitudes at the same drive frequency of 2 rad/s. Restore c to 1 and vary the frequency. The peak occurs slightly below 2, at about 1.87 rad/s."]
 ]
];
