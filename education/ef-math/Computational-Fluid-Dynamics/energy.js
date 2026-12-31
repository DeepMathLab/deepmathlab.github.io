const energyCases=[
 {
  title:['냉각수 온도 예측의 오차','Timing a coolant temperature drop'],
  context:['연속적으로 저온수를 공급하는 혼합 탱크가 있습니다. 처음 60 °C인 물이 45 °C 이하가 되는지 매초 확인합니다. 기준은 강의의 연속 혼합 식입니다.','Cold water enters a mixing tank continuously. At each whole second, check whether the water that began at 60 °C has reached 45 °C or less. Use the continuous mixing model as a reference.'],
  task:['목표는 45 °C 이하입니다. 2초와 3초에 단순 계산과 연속 혼합 식이 같은 판단을 내릴까요? 온도 차가 어느 쪽으로 생기는지 설명하세요.','The target is 45 °C or less. Do the one-second calculation and the continuous mixing model agree at 2 and 3 seconds? Explain the direction of the error.'],
  steps:[
   ['2초 후 온도는 20 + 40 × 0.8² = 45.6 °C입니다. 연속 혼합은 약 46.81 °C입니다. 두 값 모두 목표보다 높습니다.','After 2 s the estimate is 20 + 40 × 0.8² = 45.6 °C. Continuous mixing gives about 46.81 °C. Both are above the target.'],
   ['3초에는 각각 40.48 °C와 약 41.95 °C입니다. 두 값 모두 45 °C 이하이므로 처음 확인되는 정수 시각은 3초입니다.','At 3 s the values are 40.48 °C and about 41.95 °C. Both are below 45 °C, so both first meet the target at the 3 s check.'],
   ['1초씩 계산하면 실제 모형보다 열을 더 많이 내보낸 것으로 계산합니다. 3초의 온도는 약 1.47 °C 낮습니다.','A one-second step removes more heat than the continuous model. At 3 s the estimate is low by about 1.47 °C.']
  ],
  deeper:['목표를 41 °C 이하로 바꾸면 3초에서 두 판단이 갈립니다. 4초에서 연속 혼합 온도는 약 37.97 °C입니다.','Change the target to 41 °C or below. Now the decisions differ at 3 s. At 4 s the continuous temperature is about 37.97 °C.'],
  values:[2],compare:[3]
 },
 {
  title:['열수송관의 뜨거운 물 추적','Following heat through a pipe'],
  context:['모든 칸의 물은 질량과 비열이 같습니다. 20 °C를 기준으로 처음 물에 저장된 추가 열에너지는 320 kJ입니다. 4초 후 5번 칸에 얼마가 남는지 두 계산을 비교합니다.','Each cell holds the same mass of water with constant specific heat. At the start, water in the pipe stores 320 kJ of extra thermal energy above 20 °C. Compare two estimates for cell 5 at 4 seconds.'],
  task:['4걸음과 8걸음으로 계산할 때 5번 칸에 들어 있는 추가 열에너지는 각각 몇 kJ일까요? 다른 칸까지 합하면 어떻게 될까요?','With four and eight steps, how much extra energy is in cell 5 in kJ? What happens when all cells are included?'],
  steps:[
   ['4걸음이면 C = 1이고 한 번에 한 칸씩 이동합니다. 5번 칸이 60 °C이므로 추가 열에너지 320 kJ가 모두 그곳에 있습니다.','With four steps, C = 1 moves the water one full cell at a time. Cell 5 reaches 60 °C and contains all 320 kJ.'],
   ['8걸음이면 C = 0.5입니다. 5번 칸은 30.9375 °C이므로 추가 에너지는 320 × (30.9375 − 20) ÷ 40 = 87.5 kJ입니다.','With eight steps, C = 0.5. Cell 5 reaches 30.9375 °C. Its extra energy is 320 × (30.9375 − 20) ÷ 40 = 87.5 kJ.'],
   ['나머지 232.5 kJ는 다른 칸에 나뉩니다. 한 칸에서 빠져나간 만큼 다음 칸이 받고 뜨거운 부분이 출구에 닿지 않아 총 320 kJ가 보존됩니다.','The other 232.5 kJ is spread among neighbouring cells. Each transfer out of one cell enters the next. The warm region has yet to reach the outlet, so the full 320 kJ remains.']
  ],
  deeper:['이 문제에서는 C = 1일 때 격자와 이동 거리가 딱 맞습니다. 시간 간격만 줄이면 수치 확산이 커질 수 있어요. 칸 길이도 줄이면서 같은 시각에 비교해 보세요.','Here C = 1 aligns travel exactly with the grid. Shortening the time step alone can increase numerical diffusion. Consider refining cell length too and comparing at the same time.'],
  values:[4],compare:[8]
 },
 {
  title:['축열액의 가짜 냉각 찾기','Spotting false cooling in thermal storage'],
  context:['열을 저장한 액체가 외부와 열을 주고받지 않습니다. 실제로 열이 퍼지기만 한다면 가장 차가운 부분의 초기 온도 20 °C보다 낮아질 수 없습니다.','A thermal storage liquid exchanges no heat with the exterior. Diffusion alone cannot produce a temperature below the initial minimum of 20 °C.'],
  task:['시간 간격 2초와 6초로 각각 한 번 계산합니다. 어느 쪽에서 불가능한 온도가 생길까요? 두 계산은 도착 시각이 다릅니다.','Take a single step of 2 seconds and a separate single step of 6 seconds. Which gives an impossible temperature? The two runs end at different times.'],
  steps:[
   ['2초 간격이면 r = 0.2입니다. 가운데는 60 − 80 × 0.2 = 44 °C, 양옆은 각각 20 + 40 × 0.2 = 28 °C입니다.','For 2 seconds, r = 0.2. The centre reaches 60 − 80 × 0.2 = 44 °C. Both neighbours reach 20 + 40 × 0.2 = 28 °C.'],
   ['6초 간격이면 r = 0.6입니다. 가운데는 12 °C이고 양옆은 각각 44 °C입니다. 가운데가 20 °C 아래로 떨어집니다.','For 6 seconds, r = 0.6. The centre reaches 12 °C and both neighbours reach 44 °C. The centre has fallen below 20 °C.'],
   ['가운데 값의 가중치 1 − 2r이 −0.2가 되어 생긴 계산 오류입니다. 6초를 2초씩 세 번으로 나누면 매번 가중치가 0 이상입니다.','The centre weight 1 − 2r becomes −0.2, producing a numerical error. Splitting the 6 seconds into three 2-second steps keeps every weight nonnegative.']
  ],
  deeper:['칸 간격을 0.5 mm로 줄이면 r이 네 배가 됩니다. 같은 계산법에서 최대 시간 간격은 5초의 1/4인 1.25초가 됩니다.','Halving the spacing to 0.5 mm multiplies r by four. The maximum time step for this scheme falls to a quarter of 5 seconds, or 1.25 seconds.'],
  values:[2],compare:[6]
 },
 {
  title:['냉각 유로의 펌프 동력','Pump power in a cooling channel'],
  context:['길이와 폭이 각각 1 m인 평판 유로에서 압력 강하는 2000 Pa입니다. 액체에 전달되는 동력은 압력 강하와 유량의 곱입니다. 유량은 m³/s로 바꾸어 씁니다. 반복 횟수는 계산을 고친 횟수이며 경과 시간과 다릅니다.','A parallel-plate channel is 1 m long and 1 m wide with a pressure drop of 2000 Pa. Hydraulic power is pressure drop times flow rate. Use cubic metres per second for flow. The iteration count tracks calculation steps. It is independent of elapsed time.'],
  task:['4회와 8회 반복한 유량으로 동력을 추정하세요. 반복을 늘리면 유량 추정에서 생기는 모든 오차가 사라질까요?','Estimate hydraulic power from the flow rates after four and eight iterations. Can more iterations remove all the error in this flow estimate?'],
  steps:[
   ['폭 1 m × 간격 0.005 m × 0.01 m/cm × 1000 L/m³ = 0.05입니다. 양 벽에서 속력이 0이므로 내부 세 속력(cm/s)의 합에 0.05를 곱합니다. 4회 후 유량은 0.9375 L/s입니다. 1 L = 0.001 m³이므로 동력은 2000 × 0.0009375 = 1.875 W입니다.','Multiply the sum of the interior speeds in cm/s by 1 m × 0.005 m × 0.01 m/cm × 1000 L/m³ = 0.05. Both wall speeds are zero. Four iterations give 0.9375 L/s. Since 1 L = 0.001 m³, the power is 2000 × 0.0009375 = 1.875 W.'],
   ['8회 반복하면 유량은 약 1.172 L/s이고 동력은 약 2.344 W입니다. 중앙 속력은 7.5에서 9.375 cm/s로 정상해 10 cm/s에 가까워집니다.','Eight iterations give about 1.172 L/s and 2.344 W. The centre speed moves from 7.5 to 9.375 cm/s, closer to the steady value of 10 cm/s.'],
   ['계속 반복하면 내부 속력은 7.5, 10, 7.5 cm/s에 접근합니다. 사다리꼴로 계산한 유량은 1.25 L/s, 동력은 2.5 W에 접근합니다.','The interior speeds approach 7.5, 10 and 7.5 cm/s. Trapezoidal integration then gives a limiting flow of 1.25 L/s and power of 2.5 W.']
  ],
  deeper:['정상해 곡선의 평균 속력은 중앙의 2/3이므로 유량은 약 1.333 L/s입니다. 직선으로 이은 사다리꼴은 곡선 아래 넓이를 작게 봅니다. 이 오차를 줄이려면 격자도 더 잘게 나눠야 합니다.','The steady curve averages two thirds of its centre speed, giving about 1.333 L/s. Straight trapezoids underestimate the area under the curve. Refining the grid reduces this integration error.'],
  values:[4],compare:[8]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["냉각관 교체와 유동 모형","Selecting a cooling pipe model"],"context":["열교환기 시험에서 펌프가 8 mL/s를 유지합니다. 두 후보 원관은 충분히 길고 물의 동점도는 같아요.","A pump maintains 8 mL/s in a heat exchanger test. Both candidate pipes are long and the water has the same kinematic viscosity."],"task":["지름을 8 mm에서 4 mm로 줄이면 속력과 레이놀즈 수가 각각 몇 배가 될까요?","How do speed and Reynolds number scale when diameter falls from 8 mm to 4 mm?"],"steps":[["단면적은 약 50.27 mm²에서 12.57 mm²로 줄어 4분의 1이 돼요.","Area drops from about 50.27 to 12.57 mm², a factor of four."],["유량이 같아 속력은 약 0.159 m/s에서 0.637 m/s로 네 배가 됩니다.","At fixed flow the speed quadruples from about 0.159 to 0.637 m/s."],["지름도 곱하므로 Re는 약 1273에서 2546으로 두 배가 돼요. 작은 관에서는 천이를 검토합니다.","Including diameter makes Re double from about 1273 to 2546. Check for transition in the smaller pipe."]],"deeper":["유량도 절반으로 줄이면요? Re는 Q/D에 비례하므로 처음 값으로 돌아오지만 속력은 처음의 두 배입니다.","What if flow also halves? Re scales as Q/D and returns to its original value while speed remains twice its original value."],"values":[8,8],"compare":[4,8],"control":0,"direction":-1},
{"title":["축열 순환관의 온도 신호","A thermal pulse in a storage loop"],"context":["관 속 물의 길이당 열용량은 1 kJ/(m·K)입니다. 벽은 단열이고 20 °C를 기준으로 초과 열량을 계산해요. 한 칸을 두 걸음에 지납니다.","Heat capacity per unit length is 1 kJ/(m·K). Insulate the walls and measure excess energy relative to 20 °C. Each cell crossing takes two steps."],"task":["1초 뒤 미터당 1칸과 4칸에서 최고 온도와 초과 열량을 비교하세요.","Compare peak temperature and excess heat after one second with one and four cells per meter."],"steps":[["1칸 격자에서 기준보다 높은 온도는 10, 20, 10 K입니다. 최고는 40 °C이고 합은 40 K예요.","With one cell per meter the excesses are 10, 20 and 10 K. The peak is 40 °C and the excesses sum to 40 K."],["4칸 격자는 8번 평균한 뒤 최고가 약 52.81 °C이고 초과 온도의 합은 160 K입니다.","Four cells per meter require eight averages. The peak is about 52.81 °C and excesses sum to 160 K."],["각 합에 칸 길이와 길이당 열용량을 곱하면 40×1과 160×0.25로 모두 40 kJ예요.","Multiply each sum by cell length and heat capacity per length. Both 40×1 and 160×0.25 give 40 kJ."]],"deeper":["미터당 4칸에서 m을 1로 바꾸면요? 네 번의 이동으로 최고 60 °C를 유지합니다. 시간 간격만 줄여도 봉우리가 더 낮아질 수 있어요.","What if m becomes one with four cells per meter? Four shifts retain 60 °C. Reducing the time step alone can lower the peak."],"values":[1,2],"compare":[4,2],"control":0,"direction":1},
{"title":["냉각 유로의 계산 예산","A cooling channel computation budget"],"context":["같은 압력 구동 조건에서 두 격자에 각각 32회의 반복을 허용합니다. 벽의 속도는 0이고 유량은 사다리꼴로 계산해요.","Allow 32 sweeps on each of two grids with identical pressure forcing. Wall speeds vanish and flow uses trapezoidal integration."],"task":["4등분에서 8등분으로 바꾸면 같은 반복 횟수에서 유량이 정확해질까요?","Does refining from four to eight intervals improve flow accuracy at the same iteration count?"],"steps":[["4등분은 반복 오차 약 0.0014%에 격자 오차 6.25%가 더해져요.","With four intervals about 0.0014% iteration error adds to 6.25% grid error."],["8등분은 격자 오차가 1.5625%로 줄지만 반복 오차가 약 7.72%입니다.","With eight intervals grid error falls to 1.5625% but iteration error is about 7.72%."],["두 근사가 모두 작게 예측해 총 오차는 약 6.25%에서 9.28%로 늘어요. 유량도 1.250에서 1.210 L/s 정도로 줄어요.","Both approximations undershoot. Total error grows from about 6.25% to 9.28% and flow falls from about 1.250 to 1.210 L/s."]],"deeper":["8등분에서 96회 반복하면요? 반복 오차 약 0.049%와 격자 오차를 합하면 약 1.61%여서 이제 더 정확해요.","What about 96 sweeps with eight intervals? About 0.049% iteration error plus grid error gives about 1.61%, now more accurate."],"values":[32,4],"compare":[32,8],"control":1,"direction":1},
{"title":["냉각수 분배실의 유량 불균형","Coolant chamber flow imbalance"],"context":["부피가 일정한 냉각실의 계산 중간값은 유입 6 L/s, 유출 2 L/s입니다. 한 번의 선형 압력 보정으로 질량 보존을 확인합니다.","An intermediate solution for a fixed coolant chamber predicts 6 L/s entering and 2 L/s leaving. Test mass balance after one linear pressure correction."],"task":["절반 보정과 전부 보정에서 남는 유량 차를 비교하세요.","Compare the remaining flow imbalance after half and full correction."],"steps":[["전부 보정에 필요한 압력 변화는 (6−2)/0.5 = 8 kPa입니다.","Full correction requires (6−2)/0.5 = 8 kPa."],["절반인 4 kPa를 적용하면 유입은 4.8 L/s, 유출은 2.8 L/s여서 차가 2 L/s 남아요.","Applying 4 kPa gives 4.8 L/s in and 2.8 L/s out, leaving 2 L/s."],["8 kPa를 적용하면 두 유량이 모두 3.6 L/s가 되어 차가 0 L/s입니다.","Applying 8 kPa brings both to 3.6 L/s, leaving 0 L/s."]],"deeper":["α = 1.5면 더 정확할까요? 보정이 지나쳐 차가 −2 L/s가 됩니다. 절반 보정과 크기는 같지만 방향이 달라요.","Is α = 1.5 more accurate? Overshoot leaves −2 L/s, equal in magnitude to half correction but opposite in sign."],"values":[0.5,6],"compare":[1,6],"control":0,"direction":1}
);
