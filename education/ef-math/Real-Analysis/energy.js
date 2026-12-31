const energyCases=[
 {
  title:['가동 초기의 평균 전력','Average power after startup'],
  context:['설비가 시작할 때 한 번 2 kWh를 쓰고 이후 5 kW로 일정하게 운전합니다. 시동 에너지를 첫 기록에 포함하면 n시간 평균 전력은 (2 + 5n)/n kW입니다.','A machine consumes 2 kWh once at startup and runs at 5 kW. Including startup in the first reading gives an average power of (2 + 5n)/n kW over n hours.'],
  task:['녹색 띠는 ±0.5입니다. 이번에는 거리 < 0.25를 확인하세요. 운전 전력과 평균 전력의 차이가 처음으로 0.25 kW보다 작아지는 정수 시간을 찾으세요.','The green band shows ±0.5. Here, check distance < 0.25. At which whole hour does average power first differ from running power by less than 0.25 kW?'],
  steps:[
   ['차이는 2/n kW입니다. 이 값은 시간이 갈수록 작아집니다.','The difference is 2/n kW. It decreases as the run gets longer.'],
   ['8시간에서는 2 ÷ 8 = 0.25 kW이므로 경계에 있습니다. 화면의 녹색 띠는 기본 문제의 0.5 기준입니다.','At eight hours the gap is 2 ÷ 8 = 0.25 kW, exactly on the boundary. The green band shows the original 0.5 tolerance.'],
   ['9시간에서는 차이가 약 0.2222 kW입니다. 이때부터 모든 정수 시간에서 조건을 만족합니다.','At nine hours the gap is about 0.2222 kW. This and every later whole hour satisfy the requirement.']
  ],
  deeper:['허용 차이가 0.125 kW 미만이면 n은 16보다 커야 합니다. 화면의 마지막 항 다음에 올 값을 직접 계산해 보세요.','A gap below 0.125 kW requires n greater than sixteen. Calculate the first term just beyond the slider.'],
  values:[8],compare:[9]
 },
 {
  title:['전원 시험의 오차 범위','Power supply test'],
  context:['3 V 전원에서 목표 전류는 2 A입니다. 전류가 정확히 2.2 A로 바뀌었을 때 목표 전력 6 W에서 얼마나 벗어나는지 확인합니다.','A 3 V supply has a target current of 2 A. Check the deviation from the 6 W target when current rises to exactly 2.2 A.'],
  task:['출력 차이가 허용 오차보다 작아야 할 때 0.6 W와 0.9 W 중 어느 조건을 만족할까요?','The power difference must be strictly below the tolerance. Which setting works, 0.6 W or 0.9 W?'],
  steps:[
   ['전류 차이는 0.2 A이고 전력 차이는 3 × 0.2 = 0.6 W입니다.','The current changes by 0.2 A, so the power difference is 3 × 0.2 = 0.6 W.'],
   ['허용 오차 0.6 W에서는 입력 상한이 2.2 A입니다. 경계는 제외하므로 조건을 만족하지 못합니다.','With a 0.6 W tolerance the upper bound is 2.2 A. This boundary is excluded, so the test fails.'],
   ['0.9 W로 바꾸면 입력 범위가 1.7 A 초과, 2.3 A 미만으로 넓어집니다. 2.2 A는 이 안에 있습니다.','At 0.9 W the current must be above 1.7 A and below 2.3 A. The reading of 2.2 A lies inside.']
  ],
  deeper:['전압까지 바뀌면 같은 반폭을 쓸 수 있을까요? 이 예제의 오차 관계는 전압을 3 V로 고정했기 때문에 성립합니다.','What if voltage also changes? The error relation here relies on holding the voltage at 3 V.'],
  values:[.6],compare:[0.9]
 },
 {
  title:['발전과 수요가 같아지는 시각','When generation meets demand'],
  context:['발전기의 순간 출력이 t시간에 t² kW이고 수요는 5 kW입니다. 두 값이 같아지는 시각을 남은 구간의 중점으로 추정합니다.','Model generator power at t hours as t² kW against a steady 5 kW demand. Estimate the crossing time by the midpoint of the retained interval.'],
  task:['구간을 4번과 5번 나눈 뒤 구간 폭만으로 시간 오차가 1분 이내임을 보장할 수 있을까요?','After four and five halvings, can interval width alone guarantee a time error of at most one minute?'],
  steps:[
   ['처음 구간의 폭은 1시간으로 60분입니다. 중점에서 양 끝까지는 그 절반입니다.','The original width is one hour, or sixty minutes. The midpoint is half that distance from either end.'],
   ['4회 뒤 폭은 60 ÷ 16 = 3.75분입니다. 오차 상한이 1.875분이어서 1분 이내라고 보장할 수 없습니다.','After four halvings the width is 60 ÷ 16 = 3.75 minutes. The bound of 1.875 minutes cannot guarantee one minute.'],
   ['5회 뒤에는 폭이 1.875분입니다. 그 절반인 0.9375분 이내이므로 조건을 보장합니다.','After five halvings the width is 1.875 minutes. The error is at most half that, or 0.9375 minutes.']
  ],
  deeper:['4회 뒤 중점은 2.21875시간입니다. 실제 해 √5시간과의 차이를 분으로 환산해 오차 상한과 비교하세요.','After four halvings the midpoint is 2.21875 hours. Compare its actual error relative to √5 hours, in minutes, with the bound.'],
  values:[4],compare:[5]
 },
 {
  title:['폐열을 거듭 회수하기','Repeated heat recovery'],
  context:['처음 남은 열은 8 kWh입니다. 매 단계 남은 열의 절반을 회수하며 다른 손실이나 추가 열 공급은 없는 모형을 가정합니다.','Start with 8 kWh of waste heat. Each stage recovers half the remaining heat. Assume no other losses or new heat input.'],
  task:['총회수율이 처음으로 95% 이상이 되려면 4단계와 5단계 중 어느 쪽이 필요할까요?','Does the recovery fraction first reach at least 95% in four stages or five?'],
  steps:[
   ['목표는 8 × 0.95 = 7.6 kWh입니다. 남은 열이 0.4 kWh 이하여야 합니다.','The target is 8 × 0.95 = 7.6 kWh. At most 0.4 kWh may remain.'],
   ['4단계에서는 0.5 kWh가 남아 7.5 kWh를 회수합니다. 목표에 모자랍니다.','At stage four, 0.5 kWh remains and 7.5 kWh has been recovered. This falls short.'],
   ['5단계에서는 7.75 kWh를 회수합니다. 회수율은 7.75 ÷ 8 × 100 = 96.875%입니다.','At stage five, 7.75 kWh has been recovered. The recovery fraction is 7.75 ÷ 8 × 100 = 96.875%.']
  ],
  deeper:['6단계에서 추가로 얻는 열은 0.125 kWh입니다. 목표 회수율과 단계마다 늘어나는 비용을 함께 고려해 보세요.','A sixth stage adds only 0.125 kWh. Consider both the target fraction and the cost of adding each stage.'],
  values:[4],compare:[5]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["출력 추정치의 안정성","Stability of power estimates"],"context":["발전 출력 추정기가 n번째에 uₙ kW를 표시합니다. 식이 계속 성립한다고 가정하고 이후 어느 두 표시값의 차이도 1 kW 미만이어야 판독을 끝냅니다.","A generator estimator displays uₙ kW on update n. Assume the formula continues to hold. Stop when every pair of readings from that point onward differs by less than 1 kW."],"task":["네 번째와 여덟 번째 중 언제부터 판독을 끝내도 될까요? 네 번 뒤의 차이와 전체 상한을 함께 보세요.","Can readings stop at update four or eight? Compare the change four steps ahead with the supremum over all future changes."],"steps":[["네 번째부터 네 번 더 가면 2 − 1 = 1 kW 차이여서 허용 범위를 벗어납니다.","From update four to eight, 2 − 1 = 1 kW fails the strict requirement."],["여덟 번째부터 네 번 뒤의 차이는 1 − 8/12 ≈ 0.33 kW입니다.","Four steps after update eight the change is 1 − 8/12 ≈ 0.33 kW."],["여덟 번째 이후에는 상한 1 kW에 닿지 않아 모든 쌍이 통과합니다.","From update eight onward the 1 kW bound is never attained, so every pair passes."]],"deeper":["마지막에 극한 10 kW도 비교 대상에 넣으면? 여덟 번째 값 9 kW와 정확히 1 kW 차이라 아홉 번째까지 기다려야 합니다.","If the 10 kW limit also counts, the eighth reading of 9 kW differs by exactly 1 kW. Wait until update nine."],"values":[4,4],"compare":[8,4],"control":0,"direction":1},
{"title":["출력이 오르는 발전기","A generator ramping up"],"context":["발전기가 시동 후 누적 에너지 E(t)를 위 식대로 생산합니다. 초기 전력은 1 kW이고 전력 증가율은 시간당 4 kW로 일정합니다.","After startup a generator produces cumulative energy E(t) as modeled above. Its initial power is 1 kW and power rises steadily by 4 kW each hour."],"task":["관측을 4시간에서 6시간으로 늘리면 평균 전력과 같은 순간은 언제로 옮겨갈까요?","When does instantaneous power equal the average as the observation window expands from four to six hours?"],"steps":[["4시간에는 36 kWh를 생산해 평균 9 kW입니다.","In four hours the generator produces 36 kWh, averaging 9 kW."],["6시간에는 78 kWh를 생산해 평균 13 kW입니다.","In six hours it produces 78 kWh, averaging 13 kW."],["1 + 4c가 각 평균과 같아지는 시각은 2시간과 3시간입니다.","Solving 1 + 4c for each average gives times of two and three hours."]],"deeper":["항상 중간 시각일까요? E(t) = t³이면 평균 T²와 도함수 3c²이 같아지는 시각은 T/√3입니다.","Is the match always halfway through? For E(t) = t³, equating T² with 3c² gives c = T/√3."],"values":[4,2],"compare":[6,2],"control":0,"direction":1},
{"title":["발전 전력량의 보증 구간","Bounds on generated energy"],"context":["태양광 모의 전원이 0 kW에서 시작해 두 시간 동안 시간당 2 kW씩 출력을 높입니다. 양 끝값으로 구한 전력량 범위의 폭을 1 kWh 이하로 만들려고 합니다.","A solar simulator starts at 0 kW and increases by 2 kW per hour for two hours. We want the energy interval obtained from endpoints to be at most 1 kWh wide."],"task":["네 구간과 열 구간 중 어느 분할이 목표에 맞을까요?","Which partition meets the target, four or ten subintervals?"],"steps":[["네 구간의 하합은 (0 + 1 + 2 + 3) × 0.5 = 3 kWh입니다.","With four pieces the lower sum is (0 + 1 + 2 + 3) × 0.5 = 3 kWh."],["상합은 5 kWh라서 폭 2 kWh는 기준을 넘습니다.","The upper sum is 5 kWh, so the 2 kWh width exceeds the target."],["열 구간은 3.6 kWh와 4.4 kWh 사이로 폭 0.8 kWh가 됩니다.","Ten pieces give bounds of 3.6 and 4.4 kWh, a width of 0.8 kWh."]],"deeper":["최소 몇 구간이면 될까요? 8/n이 1 이하이면 되므로 여덟 구간이면 충분하고 일곱 구간은 부족합니다.","How few pieces suffice? We need 8/n at most one. Eight suffice and seven fall short."],"values":[4,2],"compare":[10,2],"control":0,"direction":1},
{"title":["전력 제어 곡선의 오차","Error in a power control curve"],"context":["입력 비율 t에 대해 출력이 10tⁿ kW인 제어기 모형입니다. 목표는 t가 1 미만이면 0 kW, 정확히 1이면 10 kW입니다. 허용 오차는 1.2 kW입니다.","A controller produces 10tⁿ kW at input fraction t. Its target is 0 kW below one and 10 kW at exactly one. Allow an error of 1.2 kW."],"task":["입력을 0부터 0.8까지 허용할 때 이차와 십차 중 어느 모형이 모든 점에서 기준을 지킬까요?","Which meets the limit everywhere from 0 to 0.8, the quadratic or the tenth power model?"],"steps":[["구간 끝 0.8에서 두 모형의 오차가 각각 가장 큽니다.","Both models have their largest error at 0.8."],["이차식은 10 × 0.64 = 6.4 kW로 기준을 넘습니다.","The quadratic gives 10 × 0.64 = 6.4 kW, above tolerance."],["십차식은 10 × 0.8¹⁰ ≈ 1.07 kW라서 통과합니다.","The tenth power gives 10 × 0.8¹⁰ ≈ 1.07 kW and passes."]],"deeper":["입력 1까지 허용하면? 십차식도 0.99에서 약 9.04 kW의 오차가 납니다. 끝점 하나에서는 정확해도 구간 전체를 보증하지 못합니다.","If inputs extend to one, even the tenth power misses by about 9.04 kW at 0.99. Exact agreement at the endpoint gives no guarantee across the interval."],"values":[2,0.8],"compare":[10,0.8],"control":0,"direction":1}
);
