const lessonGuides = [
 [
  ["작은 시험용 히터에서 전류를 올리니 전력이 목표 2 W를 넘었습니다. 한 번에 정답을 찾지 못해도 전류가 들어갈 범위를 절반씩 줄일 수 있을까요?","Increasing the current in a test heater takes its power past the 2 W target. Can we halve the range of possible currents even before finding the exact answer?"],
  ["연속인 그래프가 한쪽에서 목표보다 낮고 다른 쪽에서 높으면 사이에 목표를 지나는 점이 있어요. 중점을 시험해 이런 구간만 남기는 방법이 이분법입니다.","A continuous curve that starts below the target and ends above it must reach the target somewhere between. Bisection tests the midpoint and keeps a half that still brackets the target."],
  ["저항 R은 1 Ω이므로 전력은 I²R = I² W입니다. 양의 전류 I 중에서 차이 f(I) = I² − 2가 0인 값을 찾아요. 1 A와 2 A에서 차이는 −1 W와 2 W예요.","With resistance 1 Ω the power is I² watts. Seek a positive current where f(I) = I² − 2 vanishes. At 1 A and 2 A the differences are −1 W and 2 W."],
  ["1.5² − 2 = 0.25라서 1과 1.5 사이를 남겨요. 다음에는 1.25² − 2 = −0.4375라서 1.25와 1.5 사이가 남습니다. 다음 두 중점에서 f(1.375) = −0.109375, f(1.4375) = 0.06640625입니다. 부호가 달라 1.375에서 1.4375 A까지 남겨요.","Since 1.5² − 2 = 0.25, keep 1 to 1.5 A. Then 1.25² − 2 = −0.4375 leaves 1.25 to 1.5 A. The next midpoints give f(1.375) = −0.109375 and f(1.4375) = 0.06640625. Opposite signs bracket the solution between 1.375 and 1.4375 A."],
  ["남은 구간의 중점은 (1.375 + 1.4375) ÷ 2 = 1.40625 A입니다. 해가 어느 끝에 가깝더라도 중점에서의 거리는 폭의 절반인 0.03125 A 이하입니다.","The midpoint of the remaining interval is (1.375 + 1.4375) ÷ 2 = 1.40625 A. Wherever the solution lies inside, it is at most half the width, or 0.03125 A, from this estimate."]
 ],
 [
  ["발전기를 켠 뒤 전력계 숫자를 한 시간마다 적었습니다. 두 기록 사이의 출력이 계속 변했다면 이 메모만으로 두 시간 동안 발전한 에너지를 어떻게 추정할까요?","We wrote down the power when a generator started and once every hour afterwards. With the output changing between readings, how can we estimate two hours of generated energy?"],
  ["이웃한 두 점을 직선으로 이으면 그 아래 넓이는 사다리꼴 공식으로 구할 수 있어요. 양 끝 출력의 평균에 시간 간격을 곱하면 그 구간의 예상 발전량입니다.","Connect neighbouring readings with a straight line. The trapezoid rule gives the area underneath. Multiply the average of the two endpoint powers by the time interval to estimate energy."],
  ["시동 후 t시간의 출력은 P(t) = t² kW입니다. 0, 1, 2시간에서 잰 값은 각각 0, 1, 4 kW이고 각 구간의 폭 h는 1시간이에요.","At t hours after startup, power is P(t) = t² kW. Readings at hours 0, 1 and 2 are 0, 1 and 4 kW. Each interval has width h = 1 hour."],
  ["첫 구간은 (0 + 1) ÷ 2 × 1 = 0.5 kWh, 둘째 구간만의 발전량은 ΔE₂ ≈ (1 + 4) ÷ 2 × 1 = 2.5 kWh입니다. 두 구간을 합한 추정값은 3 kWh예요.","The first interval gives (0 + 1) ÷ 2 × 1 = 0.5 kWh. The second alone gives ΔE₂ ≈ (1 + 4) ÷ 2 × 1 = 2.5 kWh. Together they give 3 kWh."],
  ["두 점을 잇는 선이 곡선 위에 있어 정확한 적분값 8/3 kWh보다 크게 나옵니다. 30분마다 재면 합은 2.75 kWh이고 오차는 1/3에서 1/12 kWh로 줄어요.","The connecting lines sit above the curve, so the estimate exceeds the exact integral of 8/3 kWh. Half-hour readings give 2.75 kWh, reducing the error from 1/3 to 1/12 kWh."]
 ],
 [
  ["발열체에 2 A를 흘렸더니 목표보다 2 W가 더 나왔습니다. 전류를 조금 바꿀 때 전력이 얼마나 민감하게 변하는지 알면 다음 전류를 고를 수 있을까요?","At 2 A a heater produces 2 W more than we want. Can the sensitivity of power to a small change in current help us choose a better setting?"],
  ["곡선을 한 점 근처에서 확대하면 접선과 거의 겹쳐요. 전력 차이를 그린 그래프에서 접선이 가로축과 만나는 전류를 다음 추정값으로 쓰는 방법이 뉴턴법입니다.","A curve looks nearly straight close to a point. Newton’s method draws the tangent on the graph of power difference and uses its horizontal intercept as the next current estimate."],
  ["저항은 1 Ω이고 목표 전력은 2 W입니다. 전류 I가 양수일 때 차이 f(I) = I² − 2의 기울기는 2I W/A라서 차이를 기울기로 나누면 조정할 전류량이 나와요.","Take a 1 Ω resistor and a target of 2 W. For positive I, the slope of f(I) = I² − 2 is 2I W/A. Dividing the difference by this slope gives a current correction."],
  ["2 A에서는 기울기가 4 W/A이므로 2 − 2/4 = 1.5 A로 내립니다. 1 A에서 출발하면 차이가 −1 W라서 1 − (−1)/2 = 1.5 A로 올리게 돼요.","At 2 A the slope is 4 W/A, so reduce the current to 2 − 2/4 = 1.5 A. Starting at 1 A gives a difference of −1 W, raising the estimate to 1 − (−1)/2 = 1.5 A."],
  ["1.5 A에서 두 번 더 보정하면 17/12 A를 거쳐 577/408 A가 됩니다. 중간에 반올림하지 않고 (577/408)² ≈ 2.000006 W를 구하면 목표에 얼마나 가까운지 보여요.","Two more updates from 1.5 A give 17/12 A and then 577/408 A. Keeping full precision until we square the current gives about 2.000006 W, very close to the target."]
 ],
 [
  ["전원을 끈 직후 부품이 분당 4 °C의 비율로 식습니다. 이 속도로 10분이면 실내 온도까지 식을까요? 부품과 공기의 온도 차가 줄어드는 점을 생각해 보세요.","Just after shutdown a component cools at 4 °C per minute. Will it reach room temperature in ten minutes? Consider how the gap between component and air changes."],
  ["공기와 온도 차가 작아질수록 냉각은 느려집니다. 짧은 시간만 지금의 변화율을 유지한다고 보고 다음 온도를 구한 뒤, 거기서 변화율을 새로 계산하는 방법이 오일러법이에요.","Cooling slows as the temperature gap narrows. Euler’s method holds the current rate for a short interval, predicts a new temperature and then recalculates the rate there."],
  ["처음 부품은 60 °C, 공기는 계속 20 °C입니다. 온도 T의 분당 변화율이 −0.1(T − 20)일 때 2분 간격으로 다섯 걸음을 계산해 10분 뒤 온도를 예측해요.","Start the component at 60 °C with air held at 20 °C. Its rate of change per minute is −0.1(T − 20). Use five two-minute steps to predict its temperature after ten minutes."],
  ["처음에는 60 − 2 × 4 = 52 °C입니다. 새 온도 차는 32 °C라서 다음에는 52 − 2 × 3.2 = 45.6 °C예요. 이 계산에서는 2분마다 남은 차이의 20%를 빼요.","The first step gives 60 − 2 × 4 = 52 °C. The gap is now 32 °C, so the next gives 52 − 2 × 3.2 = 45.6 °C. Each numerical step removes 20% of the remaining gap."],
  ["다섯 걸음 뒤 20 + 40 × 0.8⁵ ≈ 33.11 °C로 정확해 34.72 °C보다 낮습니다. 1분 간격이면 20 + 40 × 0.9¹⁰ ≈ 33.95 °C로 차이가 줄어요.","Five steps give 20 + 40 × 0.8⁵ ≈ 33.11 °C, below the exact model result of 34.72 °C. One-minute steps give 20 + 40 × 0.9¹⁰ ≈ 33.95 °C, reducing the discrepancy."]
 ]
];
