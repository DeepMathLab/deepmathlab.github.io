const lessonGuides = [
 [
  ["풍력 터빈 세 대가 돌 때마다 한 대당 2 MW를 냅니다. 어느 순간 공장에 4 MW가 필요하다면 정확히 두 대가 돌아야 할까요, 세 대가 돌아도 될까요?","Three wind turbines can each supply 2 MW when running. If a factory needs 4 MW at a particular instant, must exactly two turbines run, or can all three meet the demand?"],
  ["서로 독립인 터빈들의 상태가 한꺼번에 나타날 확률은 곱해서 구합니다. 어느 한 대만 멈춘 세 가지 배치는 동시에 일어날 수 없으므로 확률을 더해요.","Multiply probabilities to find the chance of a particular combination of independent turbine states. The three ways to have exactly one stopped turbine are mutually exclusive, so we add their probabilities."],
  ["바람은 충분하고 각 터빈은 서로 독립적으로 80%의 확률로 가동 가능합니다. 가동 가능한 터빈을 모두 돌린다고 할 때 두 대 이상이 도는 확률을 구해요.","Assume enough wind and an independent 80% chance that each turbine is available. We run every available turbine. Find the probability that at least two run."],
  ["A와 B만 돌려면 C는 멈춰야 하므로 0.8 × 0.8 × 0.2 = 0.128입니다. 멈출 한 대를 고르는 방법이 세 가지여서 정확히 두 대일 확률은 3 × 0.128 = 0.384예요.","For A and B alone to run, C must stop. The probability is 0.8 × 0.8 × 0.2 = 0.128. With three choices of the stopped turbine, exactly two run with probability 3 × 0.128 = 0.384."],
  ["세 대가 모두 돌 확률은 0.8³ = 0.512입니다. 6 MW로도 수요를 채우므로 4 MW 이상을 공급할 확률은 0.384 + 0.512 = 89.6%예요.","All three run with probability 0.8³ = 0.512. Their 6 MW also meets demand, so the chance of supplying at least 4 MW is 0.384 + 0.512 = 89.6%."]
 ],
 [
  ["전력계가 한 시간마다 2, 4, 4, 6 kW를 기록했어요. 네 번 모두 4 kW인 날과 평균은 같아도 전력의 흔들림까지 같다고 볼 수 있을까요?","A meter records 2, 4, 4 and 6 kW at hourly checks. Another day gives 4 kW every time. The means match, but how different are the fluctuations?"],
  ["각 값에서 평균을 뺀 차이를 편차라고 합니다. 편차를 그대로 더하면 늘 0이므로, 흩어진 정도를 재려면 각 편차를 제곱한 뒤 평균을 내요.","The difference between a reading and its mean is a deviation. Deviations always sum to zero. To measure spread, square each deviation before averaging."],
  ["이 네 기록을 조사하려는 모집단 전체로 보고 모분산을 구합니다. 평균은 (2 + 4 + 4 + 6) ÷ 4 = 4 kW이고 편차는 차례로 −2, 0, 0, 2 kW예요.","Treat these four readings as the entire population. The mean is (2 + 4 + 4 + 6) ÷ 4 = 4 kW, so the deviations are −2, 0, 0 and 2 kW."],
  ["양 끝의 편차를 제곱하면 각각 4입니다. 모분산은 (4 + 0 + 0 + 4) ÷ 4 = 2 kW²이고 제곱근을 취한 표준편차는 √2 ≈ 1.41 kW예요.","The two outer deviations each square to 4. The population variance is (4 + 0 + 0 + 4) ÷ 4 = 2 kW². Taking its square root gives a standard deviation of about 1.41 kW."],
  ["가장 높은 막대에서 낮은 막대로 2 kW만큼 옮기면 모두 4 kW입니다. 평균은 그대로인데 이제 모든 편차가 0이라서 표준편차도 0 kW예요.","Transfer 2 kW from the tallest bar to the shortest to level all four at 4 kW. The mean stays the same. Every deviation is now zero, giving a standard deviation of 0 kW."]
 ],
 [
  ["고장 열 건 중 아홉 건을 잡아내는 센서가 방금 경보를 울렸습니다. 이 경보가 실제 고장일 확률도 90%라고 생각해도 될까요?","A sensor detects nine out of ten faults. It just sounded an alarm. Does that mean there is a 90% chance that this machine is faulty?"],
  ["감지율은 고장 난 설비만 모아 경보가 울린 비율을 셉니다. 지금은 경보가 울린 설비만 모아 그중 고장인 비율을 세야 해요. 이렇게 대상을 좁혀 구하는 값이 조건부확률입니다.","Detection rate starts with faulty units and counts alarms. Here we start with alarms and count faults. Restricting attention to a specified group gives a conditional probability."],
  ["설비 10,000대의 고장률을 1%로 놓으면 평균 100대가 고장이고 9,900대가 정상입니다. 고장일 때 경보 확률은 90%, 정상일 때는 5%라고 해요.","At a fault rate of 1%, expect 100 faulty units and 9,900 healthy ones in 10,000. The alarm probability is 90% for a faulty unit and 5% for a healthy one."],
  ["진짜 경보는 평균 100 × 0.9 = 90건, 오경보는 9,900 × 0.05 = 495건입니다. 경보 중 실제 고장 비율은 90 ÷ (90 + 495) ≈ 15.4%예요.","Expect 100 × 0.9 = 90 true alarms and 9,900 × 0.05 = 495 false alarms. The fraction of alarms indicating a fault is 90 ÷ (90 + 495) ≈ 15.4%."],
  ["정상 설비가 많아서 작은 오경보율도 큰 영향을 줍니다. 감지율은 90%로 두고 오경보율만 1%로 낮추면 실제 고장 비율은 90 ÷ (90 + 99) ≈ 47.6%가 돼요.","With so many healthy units, even a small false alarm rate matters. Keep detection at 90% and lower false alarms to 1%. The share of genuine alarms rises to 90 ÷ (90 + 99) ≈ 47.6%."]
 ],
 [
  ["같은 조건의 발전기를 두 팀이 각각 25번 점검합니다. 가동 가능하다는 기록이 한 팀은 20번, 다른 팀은 18번이면 어느 팀이 잘못 조사한 걸까요?","Two teams each check a generator 25 times under identical conditions. One records 20 successful checks and the other 18. Does that difference mean a team made a mistake?"],
  ["가동 횟수를 관찰 횟수로 나눈 표본 비율은 조사할 때마다 달라질 수 있습니다. 같은 조사를 여러 번 반복할 때 이 비율의 표준편차를 표준오차라고 해요.","The sample proportion divides successful checks by total checks. It can vary from survey to survey. The standard deviation of these proportions across repeated surveys is called the standard error."],
  ["매번 가동 가능할 확률 p는 0.8로 일정하고 각 관찰은 독립입니다. 관찰 횟수 n을 25에서 100으로 늘리면 표준오차가 얼마나 줄어드는지 비교합시다.","Each check is independent, with a fixed probability p = 0.8 of finding the generator available. Compare the standard error for n = 25 checks with that for 100 checks."],
  ["두 팀의 비율은 20/25 = 80%와 18/25 = 72%입니다. 25회 조사에서 표준오차는 √(0.8 × 0.2 ÷ 25) = 0.08, 곧 8퍼센트포인트예요.","The teams report 20/25 = 80% and 18/25 = 72%. For 25 observations the standard error is √(0.8 × 0.2 ÷ 25) = 0.08, or eight percentage points."],
  ["100번 조사하면 √(0.16 ÷ 100) = 0.04로 4퍼센트포인트입니다. 횟수를 네 배로 늘려도 표준오차는 절반이 되며, 개별 조사의 오차는 이보다 클 수도 있어요.","With 100 checks, √(0.16 ÷ 100) = 0.04, or four percentage points. Quadrupling the sample size halves the standard error. An individual survey can still miss by more than that."]
 ]
];
