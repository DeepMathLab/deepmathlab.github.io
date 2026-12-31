const lessonGuides = [
 [
  ["해가 진 온실에서 물을 주면서 조명도 켜려고 해요. 동시에 쓸 수 있는 전력은 5 kW입니다. 펌프를 계속 돌린 채 두 구역에서 여섯 구역으로 불을 늘려도 될까요? 영상은 펌프를 끈 상태에서 시작합니다. 실험에서는 펌프를 켠 상태로 최대 몇 구역까지 가능한지 예측해 봅시다.","After sunset we want to light a greenhouse while watering the plants. The equipment can draw 5 kW in total. Can we light six zones instead of two while the pump runs? The video starts with the pump off. In the lab, predict the maximum number of lit zones with the pump on."],
  ["조명과 펌프를 모두 꺼도 제어 장치가 1 kW를 씁니다. 이 출발값이 편향입니다. 다른 조건을 그대로 두고 한 가지만 바꾸면 전력이 얼마나 늘어날까요? 조명 한 구역은 0.5 kW, 펌프 한 대는 2 kW를 더해요. 각 입력이 한 단위 늘 때 더해지는 양이 가중치입니다.","With both lights and pump off, the controller still draws 1 kW. This starting value is the bias. Change just one thing at a time. One more lit zone adds 0.5 kW, while starting the pump adds 2 kW. Each change per unit of input is a weight."],
  ["불을 켠 구역 수를 x, 펌프 스위치를 y라고 씁니다. 꺼짐은 0, 켜짐은 1로 적으면 2y는 0 또는 2입니다. 세 장치의 전력을 더해 P = 1 + 0.5x + 2y를 얻습니다. P는 지금 필요한 전력(kW)입니다.","Let x count lit zones. Code the pump switch y as 0 for off and 1 for on, so 2y is either 0 or 2. Add the three loads to get P = 1 + 0.5x + 2y. P measures the power needed right now in kW."],
  ["물을 주므로 y = 1입니다. 기본 장치와 펌프가 1 + 2 = 3 kW를 써요. 두 구역이면 3 + 0.5 × 2 = 4 kW, 여섯 구역이면 3 + 0.5 × 6 = 6 kW입니다. 한도를 1 kW 넘습니다.","Watering sets y = 1. The controller and pump use 1 + 2 = 3 kW. Two zones need 3 + 0.5 × 2 = 4 kW in total. Six need 3 + 0.5 × 6 = 6 kW, exceeding the limit by 1 kW."],
  ["남은 5 − 3 = 2 kW를 구역당 0.5 kW로 나누면 네 구역입니다. 네 곳은 5 kW, 다섯 곳은 5.5 kW여서 네 곳이 최대예요. 물 주기가 끝나면 어떻게 될까요? 펌프를 끄면 (5 − 1) ÷ 0.5 = 8곳까지 켤 수 있습니다.","Divide the remaining 5 − 3 = 2 kW by 0.5 kW per zone. Four zones draw exactly 5 kW and five draw 5.5 kW, so four is the maximum. After watering, the pump is off and the limit becomes (5 − 1) ÷ 0.5 = 8 zones."]
 ],
 [
  ["태양광으로 교실에 전기를 공급합니다. 햇빛이 충분하면 배터리를 쉬게 하고, 모자란 만큼만 꺼내 쓰려고 해요. 배터리에 얼마를 요청할까요?","Solar panels power a classroom. Let the battery rest when sunshine is enough and ask it to cover only the shortfall. How much power should it deliver?"],
  ["수요에서 발전을 빼면 남을 때는 음수가 됩니다. 방전 요청은 0 아래로 내려갈 수 없으므로, 차와 0 중 큰 쪽만 통과시키는 규칙을 씁니다. 이 규칙이 신경망의 렐루입니다.","Demand minus generation is negative when we have a surplus. A discharge request cannot be negative. Keep the larger of the difference and zero. Neural networks call this rule ReLU."],
  ["발전이 4 kW일 때 수요가 3 kW라면 차는 3 − 4 = −1 kW입니다. 1 kW가 남으니 방전 요청은 0 kW입니다.","With generation at 4 kW and demand at 3 kW, the gap is 3 − 4 = −1 kW. We have 1 kW to spare, so we request 0 kW."],
  ["수요를 6 kW로 바꾸면 6 − 4 = 2 kW가 모자랍니다. 이 값은 양수이므로 그대로 요청합니다.","Raise demand to 6 kW. The shortfall is 6 − 4 = 2 kW. This is positive, so the request passes through unchanged."],
  ["수요가 정확히 4 kW여도 출력은 0입니다. 3 kW일 때와 출력이 같으므로 요청만 보고 남은 전력을 알아낼 수는 없습니다.","Demand of exactly 4 kW also gives zero. Since demand of 3 kW gave the same result, the request alone cannot tell us the surplus."]
 ],
 [
  ["정오의 태양광 출력을 매일 같은 값으로 예보해야 합니다. 하루는 많이, 다음 날은 적게 예측하면 두 실수가 서로 지워져도 될까요?","We have to issue one fixed forecast for solar power at noon. Should an overestimate one day cancel an underestimate the next?"],
  ["오차가 2와 −2이면 합은 0인데 두 번 다 틀렸습니다. 각 오차를 제곱하면 부호가 사라지고 큰 실수가 더 무겁게 반영됩니다. 날 수로 나누어 하루당 평균을 냅니다.","Errors of 2 and −2 sum to zero even though both predictions missed. Squaring removes signs and gives large misses more weight. Divide by the number of days for a daily average."],
  ["측정값 2, 4, 6 kW에서 예측값을 4 kW로 정합니다. 예측값에서 실제값을 빼면 4 − 2 = 2, 4 − 4 = 0, 4 − 6 = −2입니다.","Take readings of 2, 4 and 6 kW and predict 4 kW each day. Prediction minus observation gives 4 − 2 = 2, 4 − 4 = 0 and 4 − 6 = −2."],
  ["제곱한 오차는 4, 0, 4입니다. 합계 8을 세 날로 나누면 평균제곱오차는 약 2.67 kW²입니다.","The squared errors are 4, 0 and 4. Divide their sum of 8 by three days. The mean squared error is about 2.67 kW²."],
  ["예측을 5 kW로 바꾸면 (9 + 1 + 1) ÷ 3 ≈ 3.67 kW²입니다. 가운데 값에서 멀어지면 여기서는 손실이 커집니다.","Try 5 kW. The loss is (9 + 1 + 1) ÷ 3 ≈ 3.67 kW². Moving away from the middle value increases this loss."]
 ],
 [
  ["예보가 계속 빗나갈 때 한 번에 얼마나 고쳐야 할까요? 크게 고치면 목표를 지나치고, 너무 조금 고치면 시간이 오래 걸립니다.","When a forecast keeps missing, how large a correction should we make? A large step may overshoot and tiny steps take time."],
  ["손실 그래프에서 오른쪽으로 갈 때 높이가 낮아지면 기울기가 음수입니다. 음수인 기울기를 빼면 오른쪽으로 이동합니다. 학습률은 한 걸음의 크기를 조절합니다.","If the loss falls as we move right, the slope is negative. Subtracting a negative slope moves us right. The learning rate scales the step."],
  ["앞 예제의 2, 4, 6 kW를 그대로 씁니다. 예측 전력 w에 대해 세 오차의 제곱을 평균 내고 정리하면 (w − 4)² + 8/3입니다. 8/3 kW²는 w = 4 kW일 때의 최소 손실입니다. 상수항은 경사에 영향을 주지 않으므로 기울기는 2(w − 4)입니다.","Use the same readings of 2, 4 and 6 kW. Expand and average the squared errors for a forecast w to get (w − 4)² + 8/3. The minimum loss is 8/3 kW² at 4 kW. The constant term has no slope. The square gives slope 2(w − 4)."],
  ["1 kW에서 기울기는 −6입니다. 학습률 0.25를 곱해 빼면 1 − 0.25 × (−6) = 2.5 kW가 됩니다.","At 1 kW the slope is −6. Multiply by the learning rate of 0.25 and subtract to obtain 1 − 0.25 × (−6) = 2.5 kW."],
  ["다음 기울기는 −3이므로 2.5 + 0.75 = 3.25 kW입니다. 목표 4까지 거리가 3, 1.5, 0.75로 줄었는지 확인하세요.","The next slope is −3, giving 2.5 + 0.75 = 3.25 kW. Check that the distances to 4 have fallen from 3 to 1.5 to 0.75."]
 ],
 [
  ["두 태양광 발전소가 오늘 똑같이 7 kW를 냅니다. 한 곳은 날마다 출력이 크게 바뀌고 다른 곳은 거의 일정합니다. 어느 기록을 먼저 살펴볼까요?","Two solar sites both produce 7 kW today. One varies widely from day to day and the other is steady. Which reading deserves a closer look?"],
  ["평균과의 차이를 각 발전소의 평소 변동 폭으로 재면 낯선 정도를 비교할 수 있어요. 이때 기준으로 삼는 폭을 표준편차라고 합니다.","Measure each departure from average in units of that site's usual spread. Using the standard deviation as the unit lets us compare how unusual the readings are."],
  ["두 곳 모두 평균이 5 kW이면 오늘은 평균보다 7 − 5 = 2 kW 높습니다.","Both sites average 5 kW, so each reading is 7 − 5 = 2 kW above its mean."],
  ["첫째의 표준편차는 2 kW이므로 2 ÷ 2 = 1입니다. 둘째의 표준편차는 1 kW이므로 2 ÷ 1 = 2입니다.","The first standard deviation is 2 kW, giving 2 ÷ 2 = 1. The second is 1 kW, giving 2 ÷ 1 = 2."],
  ["둘째가 평소 기준으로 더 멀리 벗어났습니다. 와트로 바꿔도 2000 ÷ 1000 = 2입니다. 단위가 사라졌는지 확인하세요.","The second site is farther from its norm. Switching to watts still gives 2000 ÷ 1000 = 2. The units cancel."]
 ],
 [
  ["설비에서 낯선 파형이 나왔습니다. 분류기가 정상, 과열, 센서 오류에 차례로 2점, 0점, 0점을 줬어요. 2점만 보고 정상일 가능성을 말할 수 있을까요?","An unfamiliar waveform appears. A classifier scores normal operation, overheating and sensor error at 2, 0 and 0. Can a score of 2 alone tell us how likely normal operation is?"],
  ["후보를 함께 비교해야 합니다. 각 점수를 양수로 바꿔 합계를 구한 뒤, 각 후보가 그 합에서 차지하는 몫을 구하면 모두 더해 1이 됩니다.","We need to compare all candidates. Convert each score to a positive weight and add the weights. Each candidate takes a share of the total, so the shares sum to one."],
  ["조절값인 온도를 1로 둡니다. 지수함수 exp는 0을 1로, 2를 약 7.39로 바꿉니다. 0점에도 가중치가 남습니다.","Set the temperature control to 1. The exponential function exp sends 0 to 1 and 2 to about 7.39. A score of zero still has weight."],
  ["세 가중치의 합은 약 7.39 + 1 + 1 = 9.39입니다. 정상이 받는 몫은 7.39 ÷ 9.39 ≈ 0.787입니다.","The weights total about 7.39 + 1 + 1 = 9.39. Normal operation receives 7.39 ÷ 9.39 ≈ 0.787."],
  ["나머지 두 후보는 각각 약 10.65%입니다. 78.70 + 10.65 + 10.65 = 100입니다. 실제 정답률은 별도 자료로 확인해야 합니다.","Each other candidate gets about 10.65%. Check that 78.70 + 10.65 + 10.65 = 100. Actual accuracy requires separate observations."]
 ],
 [
  ["배터리 출력 예측기가 두 단계를 거쳐 답을 냅니다. 마지막에 생긴 오차를 줄이려면 첫 단계의 조절값을 어느 방향으로 움직일까요?","A battery power predictor has two stages. In which direction should we move an early control to reduce the final error?"],
  ["중간 신호가 두 배로 변하고 다음 단계에서 그 변화가 세 배로 커지면 처음 변화는 출력에서 여섯 배가 됩니다. 손실에서 출발해 이 배율을 거꾸로 따라가 봅시다.","A change doubles at the first stage and triples at the next. The output change is six times the original. Start at the loss and follow those multipliers backward."],
  ["조절값 w = 2를 넣으면 중간 신호 h = 2 × 2 = 4, 예측 출력 p = 3 × 4 = 12입니다. 목표는 9입니다.","Set the control w to 2. The hidden signal h is 2 × 2 = 4 and prediction p is 3 × 4 = 12. Our target is 9."],
  ["손실은 오차 제곱의 절반입니다. 출력에 대한 기울기는 12 − 9 = 3입니다. 거꾸로 3과 2를 곱해 w에 대한 기울기 18을 얻습니다.","Loss is half the squared error. Its slope with respect to output is 12 − 9 = 3. Multiply back through the stages by 3 and 2 to obtain a slope of 18 with respect to w."],
  ["기울기가 양수이므로 w를 조금 줄여 봅니다. 1.9로 내리면 출력은 11.4, 손실은 4.5에서 2.88로 줄어듭니다.","A positive slope suggests decreasing w a little. At 1.9 the output is 11.4. The loss drops from 4.5 to 2.88."]
 ],
 [
  ["전력 수요 모형을 오래 훈련할수록 지난달 기록을 잘 맞춥니다. 내일도 잘 맞힐까요? 외운 문제와 처음 보는 문제의 성적을 따로 적어 봅시다.","A demand model gets better at fitting last month's readings as it trains. Will it predict tomorrow better? Keep separate scores for familiar and unseen days."],
  ["첫 달은 모형을 맞추고 둘째 달은 훈련을 멈출 시점을 고르는 데 씁니다. 이 선택도 둘째 달 자료를 사용하므로 마지막 평가용으로 셋째 달을 남깁니다.","Fit the model on month one. Choose when to stop using month two. This choice already uses the second month, so reserve month three for the final test."],
  ["예시에서 훈련 오차는 8을 훈련 횟수에 1을 더한 값으로 나눕니다. 검증 오차에는 한 회당 0.5 kW가 더 붙습니다.","In this example divide 8 by one plus the training count for training error. Validation adds 0.5 kW per round."],
  ["세 회면 8 ÷ 4 + 1.5 = 3.5 kW입니다. 네 회면 8 ÷ 5 + 2 = 3.6 kW입니다.","At three rounds validation gives 8 ÷ 4 + 1.5 = 3.5 kW. At four it gives 8 ÷ 5 + 2 = 3.6 kW."],
  ["훈련 오차는 0.4 kW 줄었지만 추가 오차는 0.5 kW 늘었습니다. 검증 오차가 0.1 kW 늘어난 이유입니다.","Training error fell by 0.4 kW but the extra term rose by 0.5 kW. That explains the 0.1 kW increase in validation error."]
 ]
];
