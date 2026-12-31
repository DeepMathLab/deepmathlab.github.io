const energyCases=[
 {
  title:['히터 전류의 오차 보장','Bounding heater current error'],
  context:['저항이 1 Ω으로 일정한 시험용 히터에서 2 W를 내는 양의 전류를 찾습니다. 시작 구간은 1 A에서 2 A까지이고, 매번 남은 구간의 중점을 추정값으로 씁니다.','A test heater has a fixed resistance of 1 Ω. Find the positive current that produces 2 W. Start with the interval from 1 to 2 A and use the midpoint of the remaining interval as the estimate.'],
  task:['6회와 7회 중 어느 중점이 √2 A에 더 가까울까요? 구간 폭만으로 오차가 5 mA 이하임을 처음 보장하는 횟수도 따로 찾아보세요.','Which midpoint is closer to √2 A after 6 or 7 halvings? Separately, when does the interval width first guarantee an error of at most 5 mA?'],
  steps:[
   ['처음 폭은 1 A입니다. n번 나누면 폭은 1 ÷ 2ⁿ A이고 중점은 정답에서 그 절반인 500 ÷ 2ⁿ mA 이내에 있습니다.','The starting width is 1 A. After n halvings the width is 1 ÷ 2ⁿ A, so the midpoint lies within half that width, 500 ÷ 2ⁿ mA, of the root.'],
   ['상한을 5 mA 이하로 만들려면 2ⁿ이 100 이상이어야 합니다. 6회에서는 2⁶ = 64이므로 상한은 0.0078125 A입니다.','A bound of at most 5 mA requires 2ⁿ to reach 100. After 6 halvings, 2⁶ = 64 and the bound is 0.0078125 A.'],
   ['7회로 한 단계 옮기세요. 2⁷ = 128이므로 상한은 0.00390625 A, 즉 약 3.91 mA입니다. 7회부터 보장됩니다. 실제로는 두 중점 1.4140625 A와 1.41796875 A 중 6회의 값이 √2 A에 더 가깝습니다.','Advance to 7 halvings. With 2⁷ = 128, the bound drops to 0.00390625 A, about 3.91 mA. This is the first guarantee. Of the two actual midpoints, 1.4140625 A and 1.41796875 A, the one after 6 halvings is closer to √2 A.']
  ],
  deeper:['실제 오차는 6회에서 약 0.15 mA, 7회에서 약 3.76 mA입니다. √2 A와 직접 비교해 보세요. 구간 폭은 매번 줄어도 중점은 잠시 정답에서 더 멀어질 수 있습니다.','Compare the estimates directly with √2 A. Actual error grows from about 0.15 mA at 6 halvings to 3.76 mA at 7. Even as the interval shrinks, its midpoint can temporarily move farther from the root.'],
  compare:[7],
  values:[6]
 },
 {
  title:['발전량 기록에 필요한 측정 간격','Choosing a generator sampling interval'],
  context:['발전기 시동 후 두 시간 동안 t를 시간 단위로 나타내면 출력은 P(t) = t² kW입니다. 계기 오차는 없고 등간격의 양 끝 측정값을 직선으로 이어 발전량을 추정합니다.','For two hours after startup, a generator delivers P(t) = t² kW with t in hours. Assume exact meter readings. Join equally spaced readings by straight lines to estimate generated energy.'],
  task:['적분 오차를 0.02 kWh 이하로 만들려면 8구간과 9구간 중 어느 쪽이 필요한지 예측하고 절대오차를 비교하세요.','Predict whether 8 or 9 intervals are needed to keep integration error at or below 0.02 kWh. Compare the absolute errors.'],
  steps:[
   ['한 구간만 쓰면 사다리꼴 넓이는 2 × (0 + 4) ÷ 2 = 4 kWh입니다. 정확한 값 8/3 kWh를 빼면 오차는 4/3 kWh입니다.','With one interval, the trapezoid area is 2 × (0 + 4) ÷ 2 = 4 kWh. Subtract the exact value 8/3 kWh to get an error of 4/3 kWh.'],
   ['이 포물선에서 폭이 h인 구간 하나의 오차는 h³/6입니다. h = 2/n을 넣고 n개를 더하면 전체 오차는 4/(3n²) kWh입니다.','For this parabola each interval of width h contributes an error of h³/6. Substitute h = 2/n and sum n contributions to get 4/(3n²) kWh.'],
   ['8구간에서 9구간으로 옮기세요. 오차는 약 0.020833에서 0.016461 kWh로 줄어 9구간에서 목표를 만족합니다. 양 끝을 포함한 측정 횟수는 10회입니다.','Move from 8 to 9 intervals. Error falls from about 0.020833 to 0.016461 kWh, meeting the target at 9 intervals. Including both endpoints takes 10 readings.']
  ],
  deeper:['시작점이 a이면 국소 좌표 s에서 출력은 (a + s)² = a² + 2as + s²입니다. 앞 두 항의 적분은 사다리꼴이 정확히 구합니다. 마지막 항에서만 h³/2 − h³/3 = h³/6의 오차가 생깁니다.','Starting at a, write local power as (a + s)² = a² + 2as + s². The trapezoid integrates the first two terms exactly. Only s² contributes error, h³/2 − h³/3 = h³/6.'],
  compare:[9],
  values:[8]
 },
 {
  title:['한 번의 보정으로 맞추는 발열 전력','Correcting heater power in one update'],
  context:['저항 1 Ω인 발열체의 목표 전력은 2 W입니다. 저항은 온도에 따라 바뀌지 않고 전류를 연속으로 조절할 수 있다고 가정합니다. 초기 전류는 1.4 A입니다.','A 1 Ω heating element targets 2 W. Assume resistance stays constant with temperature and current can be adjusted continuously. Start at 1.4 A.'],
  task:['시작 전류를 1.4 A에 두고 뉴턴법으로 한 번 보정하면 전력 오차가 1 mW 이내가 될까요? 화면의 오차는 전류 오차입니다. 추정 전류를 제곱해 2 W와 비교하세요.','Starting at 1.4 A, will one Newton update bring the power error within 1 mW? The display reports current error. Square the current estimate and compare the result with 2 W.'],
  steps:[
   ['0회에서 전력은 1.4² = 1.96 W로 0.04 W 부족합니다. 이 점에서 전력의 기울기는 2 × 1.4 = 2.8 W/A입니다.','At update 0, power is 1.4² = 1.96 W, a shortfall of 0.04 W. The local power slope is 2 × 1.4 = 2.8 W/A.'],
   ['전류를 0.04 ÷ 2.8 A만큼 늘려 1.414285714 A를 예상합니다. 시작 전류는 그대로 두고 갱신 횟수를 1로 옮겨 확인하세요.','Raise current by 0.04 ÷ 2.8 A to predict 1.414285714 A. Keep the starting current fixed and advance to one update to check.'],
   ['표시된 추정 전류를 제곱하면 약 2.000204 W입니다. 목표보다 약 0.204 mW 높으므로 조건을 만족합니다. 화면의 절대오차는 전류 단위 A로 표시됩니다.','Square the estimated current to get about 2.000204 W. This is roughly 0.204 mW above target, within tolerance. The displayed absolute error is measured in amperes.']
  ],
  deeper:['전류를 ΔI만큼 바꾸면 전력에 2IΔI와 (ΔI)²가 더해집니다. 접선으로 첫 항을 맞추고 남는 전력 오차는 이 1 Ω 발열체에서 (ΔI)² W입니다.','For a change ΔI in amperes, the power increase in watts is 2IΔI + (ΔI)². The tangent accounts for the first term. The remaining power error for this 1 Ω heater is (ΔI)² W.'],
  compare:[1,1.4],
  values:[0,1.4]
 },
 {
  title:['인버터 냉각 예측의 시간 간격','A time step for inverter cooling'],
  context:['전원을 끈 인버터의 방열판은 처음에 60 °C이고 주변 공기는 20 °C로 일정합니다. 방열판 전체의 온도는 같고 내부 발열은 없으며 냉각 계수는 0.1 min⁻¹입니다.','An inverter heat sink starts at 60 °C after shutdown in constant 20 °C air. Assume uniform temperature, no internal heating and a cooling rate coefficient of 0.1 min⁻¹.'],
  task:['10분 뒤 온도를 오일러법으로 예측할 때 7걸음과 8걸음 중 어느 쪽이 정확해와 1 °C 이내로 일치하는지 계산하고 확인하세요.','Predict whether 7 or 8 Euler steps give a temperature within 1 °C of the exact solution after 10 minutes. Check both settings.'],
  steps:[
   ['공기와의 온도 차는 한 걸음마다 1 − 0.1h배가 됩니다. h = 10/n분이므로 n걸음 뒤 예측 온도는 20 + 40(1 − 1/n)ⁿ °C입니다.','The temperature gap is multiplied by 1 − 0.1h each step. With h = 10/n min, the n-step prediction is 20 + 40(1 − 1/n)ⁿ °C.'],
   ['정확해는 20 + 40/e ≈ 34.715 °C입니다. 7걸음에서는 20 + 40(6/7)⁷ ≈ 33.597 °C이고 반올림 전 값으로 계산한 절대오차는 약 1.119 °C입니다.','The exact solution is 20 + 40/e ≈ 34.715 °C. With 7 steps, 20 + 40(6/7)⁷ ≈ 33.597 °C and the absolute error from unrounded values is about 1.119 °C.'],
   ['8걸음으로 바꾸면 h = 1.25분입니다. 예측 온도는 20 + 40(7/8)⁸ ≈ 33.744 °C이고 절대오차는 약 0.971 °C입니다. 8걸음에서 목표를 만족합니다.','Change to 8 steps, making h = 1.25 min. The estimate is 20 + 40(7/8)⁸ ≈ 33.744 °C, with error about 0.971 °C. This meets the target.']
  ],
  deeper:['10걸음으로 바꿔 보세요. ODE 실험실의 배터리 냉각에서도 계수 0.1 min⁻¹, 간격 1분으로 10걸음 진행하면 두 오일러 예측값이 모두 약 33.947 °C입니다. 처음 온도와 주변 온도, 냉각 계수가 같기 때문입니다. 방열판의 온도가 위치마다 다르다면 센서 한 곳의 측정값과 모형 사이의 차이는 별도로 평가해야 합니다.','Try 10 steps. In the ODE battery cooling lab, take 10 Euler steps of 1 minute at a rate of 0.1 min⁻¹. Both Euler estimates are about 33.947 °C because the initial temperature, air temperature and cooling coefficient agree. If the heat sink has spatial temperature gradients, disagreement between one sensor and the model needs a separate check.'],
  compare:[8],
  values:[7]
 }
];
