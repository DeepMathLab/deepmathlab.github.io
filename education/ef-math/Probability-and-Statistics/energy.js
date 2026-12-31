const energyCases=[
 {
  title:['풍력으로 4 MW를 공급할 확률','Supplying 4 MW from wind'],
  context:['터빈 세 대가 각각 가동 시 2 MW, 정지 시 0 MW를 냅니다. 바람은 충분하고 각 터빈은 같은 확률 p로 서로 독립적으로 가동됩니다. 한 시각에 필요한 전력은 4 MW입니다.','Three turbines each produce 2 MW when running and zero when stopped. Assume sufficient wind and independent operation with equal probability p. Demand at one instant is 4 MW.'],
  task:['p를 70%에서 90%로 올리면 수요를 충족할 확률이 몇 퍼센트포인트 달라질지 예측하고 두 대 이상 가동할 확률로 확인하세요. 정확히 두 대가 도는 막대가 낮아지면 어느 막대가 더 높아질까요?','Predict the change in the chance of meeting demand, in percentage points, as p rises from 70% to 90%. Check the probability of at least two running. If the bar for exactly two falls, which bar grows?'],
  steps:[
   ['4 MW를 내려면 두 대 또는 세 대가 돌아야 합니다. p = 0.7에서 두 확률은 3 × 0.7² × 0.3 = 0.441과 0.7³ = 0.343입니다. 합은 78.4%입니다.','Meeting 4 MW requires two or three turbines. At p = 0.7 the probabilities are 3 × 0.7² × 0.3 = 0.441 and 0.7³ = 0.343. The sum is 78.4%.'],
   ['가동 확률을 90%로 올리세요. 정확히 두 대의 확률은 3 × 0.9² × 0.1 = 24.3%로 줄지만 세 대의 확률은 0.9³ = 72.9%로 커집니다.','Raise availability to 90%. The chance of exactly two falls to 3 × 0.9² × 0.1 = 24.3%, while the chance of all three rises to 0.9³ = 72.9%.'],
   ['두 대 이상 확률은 97.2%입니다. 수요를 충족할 확률은 97.2 − 78.4 = 18.8퍼센트포인트 높아집니다.','The probability of at least two is now 97.2%. The chance of meeting demand rises by 97.2 − 78.4 = 18.8 percentage points.']
  ],
  deeper:['공통 고장으로 세 대가 항상 함께 켜지고 꺼지는 극단적인 경우에는 수요를 충족할 확률이 p와 같습니다. 한 대의 가동 확률이 90%로 같아도 독립성에 따라 결과가 달라집니다.','In the extreme case of a common fault that makes all turbines start and stop together, the chance of meeting demand equals p. Even at the same 90% individual availability, dependence changes the result.'],
  compare:[90],
  values:[70]
 },
 {
  title:['전력 변동이 배선 손실에 미치는 영향','Power fluctuations and wiring losses'],
  context:['직류 부하의 전압은 400 V, 배선의 왕복 저항은 0.4 Ω으로 일정합니다. 네 전력값은 각각 1시간씩 유지됩니다. 부하 전력이 P kW이면 전류는 1,000P ÷ 400 A이고 배선 손실은 전류 제곱에 저항을 곱한 값입니다.','A DC load operates at a fixed 400 V with 0.4 Ω round-trip wire resistance. Each of the four power readings lasts one hour. At P kW the current is 1,000P ÷ 400 A. Wire loss equals current squared times resistance.'],
  task:['평균 전력은 그대로 두고 d를 1에서 3 kW로 늘리면 네 시간 동안 열로 잃는 에너지가 얼마나 늘지 예측하고 분산으로 확인하세요.','With the mean fixed, predict the extra energy lost as heat over four hours when d rises from 1 to 3 kW. Check using the variance.'],
  steps:[
   ['전류는 2.5P A이므로 손실 전력은 0.4 × (2.5P)² = 2.5P² W입니다. P²의 평균은 평균의 제곱에 분산을 더한 값입니다.','Current is 2.5P A, so loss is 0.4 × (2.5P)² = 2.5P² W. The mean of P² is the squared mean plus the variance.'],
   ['d = 1에서 모분산은 1² ÷ 2 = 0.5 kW²입니다. 평균 손실은 2.5 × (4² + 0.5) = 41.25 W입니다.','At d = 1 the population variance is 1² ÷ 2 = 0.5 kW². Mean loss is 2.5 × (4² + 0.5) = 41.25 W.'],
   ['d를 3으로 옮기면 분산은 4.5 kW²입니다. 평균 손실은 2.5 × (16 + 4.5) = 51.25 W입니다. 네 시간의 추가 손실은 (51.25 − 41.25) × 4 = 40 Wh입니다.','Move d to 3. Variance rises to 4.5 kW² and mean loss to 2.5 × (16 + 4.5) = 51.25 W. Extra loss over four hours is (51.25 − 41.25) × 4 = 40 Wh.']
  ],
  deeper:['두 경우 모두 부하가 받은 에너지는 16 kWh입니다. d = 0이면 배선 손실이 40 W로 가장 작습니다. 전압과 저항이 일정할 때는 같은 에너지를 고르게 공급할수록 손실이 줄어듭니다.','The load receives 16 kWh in either case. At d = 0 wire loss reaches its minimum of 40 W. With fixed voltage and resistance, spreading the same energy evenly reduces losses.'],
  compare:[3],
  values:[1]
 },
 {
  title:['인버터 경보 중 실제 고장의 비율','How many inverter alarms signal faults?'],
  context:['태양광 인버터 10,000대 중 고장 비율을 2%로 둡니다. 고장 난 인버터에 경보가 울릴 확률은 90%입니다. 정상 기기의 오경보율만 바뀐다고 가정합니다.','Assume a 2% fault rate among 10,000 solar inverters. An alarm detects 90% of faults. Only the false alarm rate among healthy inverters changes.'],
  task:['고장률은 2%로 고정하세요. 두 번째 슬라이더로 오경보율만 4%에서 1%로 낮추면 경보 중 실제 고장 비율이 절반을 넘을까요? 예상 경보 수로 확인하세요.','Keep the fault rate at 2%. Use the second slider to lower only the false alarm rate from 4% to 1%. Will more than half of all alarms be true? Check the expected counts.'],
  steps:[
   ['고장 200대, 정상 9,800대입니다. 두 설정 모두 실제 고장으로 인한 예상 경보는 200 × 0.9 = 180건입니다.','There are 200 faulty units and 9,800 healthy ones. Both settings give 200 × 0.9 = 180 expected true alarms.'],
   ['오경보율 4%에서 예상 오경보는 9,800 × 0.04 = 392건입니다. 경보 중 실제 고장 비율은 180 ÷ (180 + 392) ≈ 31.47%입니다.','At 4%, expect 9,800 × 0.04 = 392 false alarms. The fraction of true alarms is 180 ÷ (180 + 392) ≈ 31.47%.'],
   ['고장 확률을 2%로 두고 오경보율만 1%로 낮추세요. 오경보가 98건으로 줄어 180 ÷ (180 + 98) ≈ 64.75%가 실제 고장입니다. 절반을 넘습니다.','Keep the fault rate at 2% and lower the false alarm rate to 1%. False alarms fall to 98, so 180 ÷ (180 + 98) ≈ 64.75% of alarms are true, above half.']
  ],
  deeper:['경보 중 실제 고장이 절반을 넘으려면 예상 오경보가 180건 미만이어야 합니다. 경계는 180 ÷ 9,800 ≈ 1.84%입니다. 실제 센서의 기준을 바꾸면 고장 검출률도 달라질 수 있습니다.','A majority of true alarms requires fewer than 180 expected false alarms. The dividing rate is 180 ÷ 9,800 ≈ 1.84%. Changing a real sensor threshold can also change its detection rate.'],
  control:1, direction:-1,
  compare:[2,1],
  values:[2,4]
 },
 {
  title:['충전기 가동률 조사 규모','Sizing a charger availability study'],
  context:['전기차 충전기가 관찰 시점에 작동할 확률을 80%로 둡니다. 각 관찰은 독립이고 가동 확률은 일정합니다. 반복 조사에서 표본 가동률의 표준오차를 5퍼센트포인트 이하로 제한하려 합니다.','Assume an EV charger works with probability 80% at each inspection. Inspections are independent with the same probability. The target standard error of the observed availability is at most 5 percentage points across repeated studies.'],
  task:['관찰 횟수를 5회 단위로 정할 때 목표를 만족하는 가장 작은 횟수를 예측하고 인접한 두 설정으로 확인하세요.','Predict the smallest number of inspections that meets the target in steps of five. Check two neighbouring settings.'],
  steps:[
   ['표본 비율의 표준오차는 √(0.8 × 0.2 ÷ n) = 0.4/√n입니다. 퍼센트포인트로 쓰면 40/√n입니다.','The standard error of the sample proportion is √(0.8 × 0.2 ÷ n) = 0.4/√n. This is 40/√n in percentage points.'],
   ['40/√n이 5 이하가 되려면 √n이 8 이상이어야 합니다. 따라서 최소 64회가 필요하고 5의 배수 중 첫 후보는 65회입니다.','For 40/√n to be at most 5, √n must reach 8. This requires at least 64 observations. The first multiple of five is 65.'],
   ['60회에서 65회로 한 단계 옮기세요. 표준오차가 약 5.16에서 4.96퍼센트포인트로 내려가므로 65회가 첫 설정입니다.','Advance from 60 to 65. The standard error drops from about 5.16 to 4.96 percentage points, so 65 is the first qualifying setting.']
  ],
  deeper:['표준오차는 여러 번 조사한 비율의 표준편차입니다. 한 번의 조사에서 오차가 반드시 5퍼센트포인트 이내라는 보장은 없습니다. 긴 정전 중 연속 관찰하면 독립 가정도 흔들립니다.','Standard error describes the spread of proportions across studies. A single study can still miss by more than 5 percentage points. Repeated checks during one long outage can also violate independence.'],
  compare:[65],
  values:[60]
 }
];
