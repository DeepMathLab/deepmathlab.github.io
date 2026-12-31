const lessonGuides = [
 [
  ["태양광 인버터 경보가 울렸습니다. 고장 난 기기 열 대 중 여덟 대를 잡는 검출기라면, 경보가 울린 기기 열 대 중 여덟 대가 고장일까요?","An alarm sounds on a solar inverter. A detector catches eight of every ten faults. Does that mean eight of every ten alarms indicate a fault?"],
  ["두 질문에서 열 대를 고르는 기준이 다릅니다. 고장 여부로 먼저 나눈 뒤 경보가 울린 기기만 다시 모으면 우리가 원하는 분모가 보입니다.","The questions select different groups of ten. Sort by fault status first, then collect only machines that raised an alarm. That gives the denominator we need."],
  ["100대 중 10대가 고장이라고 합시다. 고장 감지율이 80%라면 고장 경보는 평균 10 × 0.8 = 8건입니다.","Suppose 10 of 100 machines have faults. With an 80% detection rate, expect 10 × 0.8 = 8 true alarms."],
  ["정상 90대도 20% 확률로 경보를 울립니다. 오경보는 평균 90 × 0.2 = 18건, 전체 경보는 8 + 18 = 26건입니다.","Each of the 90 healthy machines has a 20% false alarm chance. Expect 90 × 0.2 = 18 false alarms and 8 + 18 = 26 alarms overall."],
  ["경보 집단에서 고장 비율은 8 ÷ 26 ≈ 30.77%입니다. 기기 전체의 10%보다는 높지만 정상 기기 수가 많아 오경보가 더 많습니다.","Among alarms the fault fraction is 8 ÷ 26 ≈ 30.77%. That exceeds the original 10%, yet the large healthy group produces more false alarms than true ones."]
 ],
 [
  ["열펌프가 여섯 번 중 네 번 시동에 성공했습니다. 시험이 몇 번뿐일 때 성공 가능성을 딱 한 숫자로 정하면 무엇을 놓칠까요?","A heat pump started four times in six attempts. What uncertainty would we hide by reporting only one success rate after so few trials?"],
  ["성공할 확률을 p라고 합시다. 0에서 1 사이 후보마다 관측과 얼마나 잘 맞는지에 따라 무게를 줍니다. 베타분포는 두 수로 이 무게의 모양을 나타냅니다.","Call the unknown chance of success p. Give each possible p between 0 and 1 weight according to how well it fits the observations. A beta distribution describes the shape with two numbers."],
  ["시작할 때 큰 값과 작은 값보다 가운데에 무게를 주는 Beta(2, 2)를 고릅니다. 첫 수에 성공, 둘째 수에 실패를 더할 거예요.","Start with Beta(2, 2), which favors the middle. Add successes to the first number and failures to the second."],
  ["성공 4번과 실패 2번을 더해 Beta(2 + 4, 2 + 2) = Beta(6, 4)를 얻습니다. 이 분포의 평균은 6 ÷ (6 + 4) = 0.6입니다.","Four successes and two failures give Beta(2 + 4, 2 + 2) = Beta(6, 4). Its mean is 6 ÷ (6 + 4) = 0.6."],
  ["관측 비율 4/6보다 낮고 처음 평균 1/2보다 높습니다. 시험을 거듭할수록 처음 정한 두 수의 상대적 영향은 작아집니다.","This is below the observed 4/6 and above the initial 1/2. As more trials arrive, those first two numbers have less relative influence."]
 ],
 [
  ["추운 아침에 난방을 켤 기회가 두 번 있습니다. 펌프가 한 번이라도 시동되면 됩니다. 두 번 성공과 한 번 이상 성공은 어떻게 다를까요?","There are two chances to start the heating pump on a cold morning. One successful start is enough. How does that differ from needing two successes?"],
  ["둘 중 한 번 이상 성공하는 경우를 세려면 성공 순서까지 나눠야 합니다. 빠지는 경우는 두 번 연속 실패뿐이니 그 확률을 구해 1에서 빼면 됩니다.","Counting successful cases directly requires tracking their order. Only two failures in a row miss the target, so subtract that probability from one."],
  ["앞선 여섯 번 중 성공 횟수 s가 4라면 Beta(2, 2)에 성공 4와 실패 2를 더합니다. 갱신된 두 수 a = 6, b = 4 중 실패 몫은 4/10입니다.","If the success count s was 4 in six trials, add four successes and two failures to Beta(2, 2). The updated counts are a = 6 and b = 4, giving failure probability 4/10."],
  ["첫 시도가 실패했다고 가정합니다. 실패 쪽에 1을 더하면 다음 실패 확률은 5/11입니다. 연속 실패는 (4/10) × (5/11) = 20/110입니다.","Suppose the first attempt fails. Adding one to the failure count makes the next failure probability 5/11. Both fail with probability (4/10) × (5/11) = 20/110."],
  ["한 번 이상 성공할 확률은 90/110 ≈ 81.82%입니다. 두 번 다 성공할 확률은 (6/10) × (7/11) = 42/110이므로 차이인 48/110은 딱 한 번 성공할 확률입니다.","At least one success has probability 90/110 ≈ 81.82%. Both succeed with probability (6/10) × (7/11) = 42/110. The gap of 48/110 is exactly one success."]
 ],
 [
  ["기계를 멈춰 점검하면 생산할 전기를 잃습니다. 그대로 두면 고장이 났을 때 더 많은 전기를 잃습니다. 고장 확률이 얼마일 때 점검이 유리할까요?","Stopping for inspection costs some generation. Running until a fault can cost more. At what fault probability does inspection save energy on average?"],
  ["각 결과에서 잃는 에너지에 그 결과의 확률을 곱해 더합니다. 이를 기대손실이라고 하며 같은 선택을 여러 번 할 때 평균으로 해석할 수 있어요.","Multiply the energy lost in each outcome by its probability and add. This expected loss describes the average over repeated decisions."],
  ["점검 손실은 언제나 12 kWh입니다. 가동을 계속하면 고장 시 60 kWh, 정상이면 0 kWh를 잃는다고 둡니다.","Inspection always costs 12 kWh. Continuing costs 60 kWh if a fault occurs and 0 kWh otherwise."],
  ["고장 확률이 15%면 기대손실은 60 × 0.15 = 9 kWh입니다. 두 선택이 같아지는 지점은 12 ÷ 60 = 0.20입니다.","At a 15% fault probability the expected loss is 60 × 0.15 = 9 kWh. Break-even occurs at 12 ÷ 60 = 0.20."],
  ["25%에서는 15 kWh로 점검 손실보다 큽니다. 이 판단은 에너지만 센 모형 안에서의 비교입니다. 실제 안전 기준을 대신할 수 없습니다.","At 25% the loss reaches 15 kWh, above inspection cost. This model compares energy alone. Actual safety requirements still apply."]
 ],
 [
  ["같은 경보라도 정상 기기에서 아주 드물게 울린다면 더 중요한 단서가 됩니다. 단서 하나가 고장 판단을 얼마나 바꾸는지 재 볼까요?","An alarm is more informative if it rarely sounds on healthy machines. How much should one piece of evidence change our judgment?"],
  ["고장과 정상의 확률을 비로 쓴 것이 오즈입니다. 경보가 고장 기기에서 몇 배 더 흔한지를 나타내는 우도비를 곱하면 새 오즈를 얻습니다.","Odds compare the probability of a fault to the probability of no fault. Multiply by the likelihood ratio, how many times as common the alarm is with a fault, to get updated odds."],
  ["고장 확률 10%이면 정상 확률은 90%입니다. 고장 대 정상은 10 대 90, 즉 1 대 9입니다.","A 10% fault chance leaves 90% for no fault. The odds are 10 to 90, or 1 to 9."],
  ["경보가 고장 기기에서 세 배 더 흔하면 3 대 9입니다. 전체 12몫 중 고장이 3몫이므로 3/12 = 25%입니다.","If an alarm is three times as likely with a fault, the odds become 3 to 9. Faults take 3 of 12 shares, or 25%."],
  ["우도비가 1인 경보라면 1 대 9 그대로입니다. 확률 10%를 세 배 하는 방식과 결과가 다른 이유를 분모에서 찾아보세요.","A ratio of one leaves the odds at 1 to 9. Look at how the total number of shares changes to see why tripling 10% would be wrong."]
 ],
 [
  ["시동 성공률을 반반으로 예상한 두 팀이 같은 시험을 지켜봅니다. 한 팀은 자료가 적고 다른 팀은 과거 자료가 많아요. 새 결과가 두 팀에 미치는 영향은 같을까요?","Two teams initially expect a fifty-fifty chance of a successful start. One has little historical evidence and the other has plenty. Should the same test move both estimates equally?"],
  ["이전 정보의 무게를 가상의 시험 횟수 k로 환산합니다. 절반씩 성공과 실패에 배정하면 두 팀 모두 처음 평균이 0.5가 됩니다.","Represent prior weight as k equivalent trials. Split these equally between successes and failures to give both teams an initial mean of 0.5."],
  ["새 시험은 열 번 중 아홉 번 성공했습니다. k = 2인 팀은 성공에 1을 보태 (1 + 9) ÷ (2 + 10) = 10/12를 얻습니다.","Nine of ten new starts succeed. With k = 2 add one earlier success to get (1 + 9) ÷ (2 + 10) = 10/12."],
  ["k = 30이면 과거 성공 몫이 15이므로 (15 + 9) ÷ (30 + 10) = 24/40입니다.","With k = 30 the earlier success weight is 15, giving (15 + 9) ÷ (30 + 10) = 24/40."],
  ["약 83.3%와 60%는 모두 50%와 90% 사이입니다. 과거에 더 큰 무게를 준 둘째 팀이 처음 평균에 더 가깝습니다.","Both 83.3% and 60% lie between 50% and 90%. Giving more weight to the past keeps the second estimate closer to its starting value."]
 ],
 [
  ["표본으로 뽑은 전지가 모두 검사에 통과했습니다. 네 개가 모두 합격한 경우와 열세 개가 모두 합격한 경우, 공정의 실제 통과율이 80% 이상이라는 근거가 같을까요?","Every sampled cell passed inspection. Do four passes and thirteen passes give equal support to a true pass rate of at least 80%?"],
  ["실제 통과율 p의 후보를 처음에는 똑같이 봅니다. 모두 합격할 확률은 p를 시험 횟수만큼 곱한 값입니다. 횟수가 늘면 작은 p가 관측을 설명하기 어려워집니다.","Begin with a uniform density for the true rate p. The chance of all passes multiplies p once for each test. More passes make small values of p less plausible."],
  ["네 번 통과하면 사후밀도는 5p⁴입니다. 0부터 1까지의 넓이를 1로 만들기 위해 5를 곱했습니다.","Four passes give posterior density 5p⁴. The factor 5 makes the total area from zero to one equal to one."],
  ["0부터 0.8까지의 넓이는 0.8⁵ = 0.32768입니다. 나머지 1 − 0.32768 = 0.67232가 원하는 확률입니다.","The area up to 0.8 is 0.8⁵ = 0.32768. The remaining 1 − 0.32768 = 0.67232 is the probability we want."],
  ["그래프의 높이가 이미 남은 넓이입니다. 하한을 0에 놓으면 100%, 1에 놓으면 0%가 되는지 확인하세요.","The graph height already gives that remaining area. Verify that a lower bound of zero gives 100% and a bound of one gives 0%."]
 ],
 [
  ["탱크 온도를 모형은 20 °C, 온도계는 25 °C라고 합니다. 센서 잡음이 심해도 두 수를 절반씩 섞어야 할까요?","A model predicts 20 °C for a tank. A thermometer reads 25 °C. Should we average them equally even if the sensor is noisy?"],
  ["오차가 덜 퍼지는 쪽에 더 큰 무게를 줍니다. 정규분포 모형에서 표준편차를 제곱한 분산의 역수를 정밀도라고 합니다.","Give more weight to the less variable source. In this normal model, precision is the reciprocal of variance, the squared standard deviation."],
  ["모형의 표준편차가 2 °C이고 센서가 1 °C이면 두 정밀도는 각각 1/4과 1입니다.","With standard deviations of 2 °C for the model and 1 °C for the sensor, the precisions are 1/4 and 1."],
  ["센서의 몫은 1 ÷ (1/4 + 1) = 0.8입니다. 두 온도의 차이 5 °C 중 80%를 더해 20 + 4 = 24 °C입니다.","The sensor share is 1 ÷ (1/4 + 1) = 0.8. Move 80% of the 5 °C gap from the model to obtain 20 + 4 = 24 °C."],
  ["센서 표준편차가 4 °C라면 센서 몫은 4/20 = 0.2입니다. 추정값은 21 °C로 모형 쪽에 가까워집니다.","With a sensor standard deviation of 4 °C its share falls to 4/20 = 0.2. The estimate moves closer to the model at 21 °C."]
 ]
];
