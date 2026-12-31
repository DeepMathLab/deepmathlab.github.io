const energyCases=[
 {
  title:['온실의 계약 전력','Greenhouse power budget'],
  context:['기본 부하 1 kW, 조명 구역당 0.5 kW, 펌프 2 kW로 계산합니다. 모두 일정하게 작동하며 펌프는 계속 켜 둡니다.','Assume a constant base load of 1 kW, 0.5 kW per lit zone and 2 kW for a pump that stays on.'],
  task:['조명을 두 구역에서 여섯 구역으로 늘리면 5 kW 한도에 맞을까요? 켤 수 있는 최대 구역 수도 찾으세요.','Can you increase lighting from two to six zones within a 5 kW budget? Find the most zones you can light.'],
  steps:[
   ['펌프 상태를 1로 고정하면 P = 0.5x + 3입니다.','Fix the pump input at one to get P = 0.5x + 3.'],
   ['두 구역은 4 kW이고 여섯 구역은 6 kW입니다. 여섯 구역은 한도를 1 kW 넘어요.','Two zones draw 4 kW and six draw 6 kW. Six exceeds the limit by 1 kW.'],
   ['조명에 쓸 수 있는 2 kW를 0.5 kW로 나누면 최대 네 구역입니다.','Divide the remaining 2 kW by 0.5 kW per zone. You can light four zones.']
  ],
  deeper:['펌프를 두 시간 꺼 두면 절약한 4 kWh로 조명 네 구역을 두 시간 더 켤 수 있습니다. 전력 한도는 순간마다 따로 확인해요.','Two hours without the pump save 4 kWh, enough for four zones for two more hours. Check the power budget at each instant too.'],
  values:[2,1],compare:[6,1]
 },
 {
  title:['태양광을 보완하는 저장 장치','Storage for a solar shortfall'],
  context:['두 시간 동안 발전은 4 kW, 수요는 각 경우에 일정합니다. 다른 전원은 없고 배터리 출력 한도는 3 kW, 쓸 수 있는 에너지는 5 kWh입니다. 손실은 무시합니다.','For two hours, solar generation stays at 4 kW and each demand scenario is steady. The sole backup is a lossless battery rated at 3 kW with 5 kWh available.'],
  task:['수요가 6 kW일 때와 7 kW일 때 모두 배터리로 두 시간을 버틸 수 있을까요?','Can the battery cover two hours at both 6 kW and 7 kW of demand?'],
  steps:[
   ['수요 6 kW에서는 부족분이 2 kW입니다. 두 시간에 4 kWh를 써서 두 한도를 모두 지킵니다.','At 6 kW the shortfall is 2 kW. Over two hours it needs 4 kWh, within both limits.'],
   ['수요 7 kW에서는 부족분이 3 kW입니다. 순간 출력은 한도와 같습니다.','At 7 kW the shortfall is 3 kW, exactly the power limit.'],
   ['3 × 2 = 6 kWh가 필요해 1 kWh 모자랍니다. 출력 한도만으로는 판단할 수 없어요.','This needs 3 × 2 = 6 kWh. The battery falls short by 1 kWh despite meeting the power requirement.']
  ],
  deeper:['두 시간을 버티는 최대 부족분은 5 ÷ 2 = 2.5 kW입니다. 수요를 6.5 kW로 옮겨 확인하세요.','The largest shortfall sustainable for two hours is 5 ÷ 2 = 2.5 kW. Try demand of 6.5 kW.'],
  values:[6],compare:[7]
 },
 {
  title:['태양광 출력 예보 평가','Scoring solar forecasts'],
  context:['비슷한 날 정오에 측정한 태양광 출력은 2, 4, 6 kW입니다. 세 날을 똑같이 중요하게 봅니다.','Solar power at noon measured 2, 4 and 6 kW on three similar days. Give each day equal weight.'],
  task:['매일 3 kW를 예보할 때와 4 kW를 예보할 때 어느 쪽이 평균제곱오차를 얼마나 줄이나요?','Compare constant forecasts of 3 and 4 kW. Which lowers the mean squared error, and by how much?'],
  steps:[
   ['3 kW의 오차는 1, −1, −3 kW입니다. 제곱의 평균은 11/3 kW²입니다.','At 3 kW the errors are 1, −1 and −3 kW. Their mean square is 11/3 kW².'],
   ['4 kW의 오차는 2, 0, −2 kW입니다. 제곱의 평균은 8/3 kW²입니다.','At 4 kW the errors are 2, 0 and −2 kW. Their mean square is 8/3 kW².'],
   ['4 kW로 바꾸면 평균제곱오차가 1 kW² 줄어듭니다. 오차 평균이 0이어도 각 날의 오차는 남아요.','Switching to 4 kW lowers mean squared error by 1 kW². Zero average error still permits daily misses.']
  ],
  deeper:['낮은 손실이 새 날의 성능을 보장하지는 않습니다. 다음 세 날의 자료는 모형을 정할 때 쓰지 말고 검증용으로 남겨 보세요.','A low training loss does not guarantee future accuracy. Reserve three later days to evaluate the chosen model.'],
  values:[3],compare:[4]
 },
 {
  title:['부하 예측기의 학습 속도','Training a load predictor'],
  context:['전력 수요 2, 4, 6 kW에 맞출 상수 예측값의 목표는 4 kW입니다. 매번 같은 세 측정치를 쓰며 시작값은 1 kW입니다.','A constant predictor fitted to loads of 2, 4 and 6 kW targets 4 kW. Start at 1 kW and reuse all three measurements each step.'],
  task:['여섯 번 갱신한 뒤 목표에서 0.05 kW 이내여야 합니다. 학습률 0.25와 1 중 어느 쪽이 맞을까요?','After six updates the estimate must be within 0.05 kW of the target. Which learning rate works, 0.25 or 1?'],
  steps:[
   ['0.25에서는 목표까지 거리가 매번 절반이 됩니다. 처음 거리는 3 kW입니다.','At 0.25, the distance to target halves each time. The initial distance is 3 kW.'],
   ['여섯 번 뒤 거리는 3 ÷ 64 = 0.046875 kW이므로 조건을 만족합니다.','After six steps the distance is 3 ÷ 64 = 0.046875 kW, within tolerance.'],
   ['1에서는 1 kW와 7 kW를 오갑니다. 거리는 3 kW로 고정되어 실패합니다.','At 1 the estimate alternates between 1 and 7 kW. A constant distance of 3 kW fails the test.']
  ],
  deeper:['0.5이면 이 손실 곡선에서는 한 번에 목표에 닿습니다. 손실 곡선의 휘어진 정도가 달라지면 알맞은 학습률도 달라집니다.','A rate of 0.5 reaches this minimum in one update. Different curvature can call for a different rate.'],
  values:[.25],compare:[1]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["태양광 발전량 경보","A solar generation flag"],"context":["같은 시각의 발전 출력이 평균에서 표준편차의 두 배 이상 벗어나면 기록을 검토합니다. 두 발전소 모두 평균 5 kW이고 오늘은 7 kW입니다.","Flag readings at least two standard deviations from the mean at this hour. Two arrays both average 5 kW. Today each produces 7 kW."],"task":["표준편차가 2 kW인 곳과 1 kW인 곳 중 어디에 표시가 생길까요?","Which array is flagged if the spreads are 2 and 1 kW?"],"steps":[["두 곳 모두 차이는 2 kW입니다.","Both gaps are 2 kW."],["첫째는 2 ÷ 2 = 1입니다. 기준보다 작습니다.","The first score is 2 ÷ 2 = 1, below the threshold."],["둘째는 2 ÷ 1 = 2입니다. 경계도 포함하므로 이곳만 표시합니다.","The second score is 2 ÷ 1 = 2. Equality counts, so only this site is flagged."]],"deeper":["둘째 발전소가 3 kW라면 z = −2입니다. 기준은 절댓값이므로 감소도 표시합니다. 경보만으로 고장을 단정할 수는 없습니다.","At 3 kW the second site has z = −2. The magnitude also flags decreases. A flag alone does not diagnose a fault."],"values":[7,2],"compare":[7,1],"control":1,"direction":-1},
{"title":["설비 상태의 세 후보","Three equipment states"],"context":["정상, 과열, 센서 오류의 점수가 2, 0, 0입니다. 모형이 정상에 70% 미만을 주면 사람이 파형을 검토합니다.","Normal, overheating and sensor error score 2, 0 and 0. An operator reviews the waveform when normal gets less than 70%."],"task":["T를 1에서 2로 올리면 검토 여부가 바뀔까요?","Does raising T from 1 to 2 change the review decision?"],"steps":[["처음 정상 확률은 약 78.70%입니다.","Initially normal gets about 78.70%."],["T = 2이면 지수의 입력이 1입니다. 가중치는 약 2.718입니다.","At T = 2 the exponent becomes one and the weight is about 2.718."],["2.718 ÷ 4.718 ≈ 57.61%이므로 이제 검토합니다.","The probability is about 57.61%, so review is now triggered."]],"deeper":["T가 커지면 세 가중치가 모두 1에 가까워집니다. 확률은 각각 1/3에 접근하지만 유한한 양의 T에서는 점수의 순서가 유지됩니다.","As T grows the three weights approach one. Probabilities approach one third each, while every finite positive T preserves the ranking."],"values":[2,1],"compare":[2,2],"control":1,"direction":1},
{"title":["배터리 방전 전력 보정","Calibrating battery discharge"],"context":["출력은 kW 단위 숫자로 계산하고 손실은 예측과 목표 차이의 제곱을 2로 나눈 값입니다. 이 시점의 목표는 9 kW입니다.","Use power in kW. The loss is half the squared difference between prediction and target. The target for this instant is 9 kW."],"task":["w가 1에서 1.5로 바뀔 때 기울기와 손실은 어떻게 될까요?","Compare the gradient and loss as w changes from 1 to 1.5."],"steps":[["w = 1에서 출력 6 kW, 차이 −3 kW입니다.","At w = 1 output is 6 kW and the gap is −3 kW."],["기울기는 6 × (−3) = −18이고 손실은 9/2입니다.","The gradient is 6 × (−3) = −18 and loss is 9/2."],["w = 1.5에서 9 kW에 도달해 둘 다 0이 됩니다.","At w = 1.5 output reaches 9 kW and both vanish."]],"deeper":["한 번에 0.5만큼 늘리려면 학습률은 0.5/18 = 1/36입니다. 이 값은 이 모형의 기울기에 맞춘 값입니다.","For a single increase by 0.5 the learning rate is 0.5/18 = 1/36. This value depends on the slope of this particular model."],"values":[1],"compare":[1.5],"control":0,"direction":1},
{"title":["다음 날 수요 예측","Next-day demand forecasting"],"context":["첫 달은 훈련, 둘째 달은 검증, 셋째 달은 최종 시험에 사용합니다. 검증 평균절대오차가 작은 모형을 먼저 고릅니다.","Use month one for training, month two for validation and month three for testing. Select the model with smaller validation mean absolute error."],"task":["두 회와 일곱 회 중 어느 쪽을 선택할까요? 두 모형의 훈련 오차도 비교하세요.","Choose between two and seven rounds. Compare the training errors too."],"steps":[["두 회는 훈련 약 2.67 kW, 검증 약 3.67 kW입니다.","At two rounds training is about 2.67 kW and validation about 3.67 kW."],["일곱 회는 훈련 1 kW, 검증 4.5 kW입니다.","At seven rounds training is 1 kW and validation 4.5 kW."],["검증 오차는 두 회에서 약 0.83 kW 작아 두 회를 택합니다.","Choose two rounds. Validation error is about 0.83 kW lower."]],"deeper":["세 회에서는 검증 오차가 3.5 kW로 더 낮습니다. 최종 시험에서 이 값을 보장할 수 없으므로 셋째 달을 한 번만 사용해 보고합니다.","Three rounds give 3.5 kW on validation. Report performance once on month three because the validation value is no guarantee."],"values":[2],"compare":[7],"control":0,"direction":1}
);
