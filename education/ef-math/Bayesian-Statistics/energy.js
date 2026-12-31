const energyCases=[
 {
  title:['인버터 경보의 의미','Reading inverter alarms'],
  context:['태양광 인버터 두 집단에 같은 경보기를 씁니다. 고장 감지율 80%와 정상일 때의 오경보율 20%는 두 집단에서 같습니다.','Two solar inverter fleets use the same alarm. Both have an 80% detection rate and a 20% false alarm rate among healthy units.'],
  task:['고장 사전확률을 10%에서 20%로 바꾸면 경보 중 실제 고장의 비율은 두 배가 될까요?','When prior risk rises from 10% to 20%, does the share of alarms due to faults double?'],
  steps:[
   ['100대 중 고장 10대라면 고장 경보 8건과 오경보 18건이 예상됩니다.','For 10 faults in 100 units, expect 8 true alarms and 18 false alarms.'],
   ['실제 고장일 확률은 8/26 ≈ 30.77%입니다.','A triggered alarm means a probability of 8/26 ≈ 30.77% for a real fault.'],
   ['20%에서는 16/(16 + 16) = 50%입니다. 전체 경보 수도 변하므로 두 배까지 오르지 않습니다.','At 20% the fraction is 16/(16 + 16) = 50%. The total alarm count changes too, so the share grows less than twofold.']
  ],
  deeper:['감지율을 고정하고 오경보율만 10%로 낮추면 사전확률 10%에서 사후확률은 8/(8 + 9) ≈ 47.06%가 됩니다.','If only the false alarm rate drops to 10%, a prior of 10% gives 8/(8 + 9) ≈ 47.06% after an alarm.'],
  values:[10],compare:[20]
 },
 {
  title:['비상 발전기의 시동 시험','Generator start tests'],
  context:['조건이 같고 성공 확률 p가 고정되면 시동 시험은 서로 독립입니다. 현장 자료를 보기 전에는 Beta(2, 2)를 사용합니다.','Model starts under identical conditions as independent given a common probability p. Use Beta(2, 2) before the tests.'],
  task:['여섯 번 중 네 번과 다섯 번 성공한 두 시험 기록을 비교하세요. 사후평균이 65% 이상인 기록은 어느 쪽일까요?','Compare records of four and five successes in six attempts. Which posterior mean reaches at least 65%?'],
  steps:[
   ['네 번 성공하면 실패는 두 번이므로 Beta(6, 4)가 됩니다.','Four successes and two failures give Beta(6, 4).'],
   ['평균은 6/10 = 60%입니다. 실제 성공 비율 4/6과 구분하세요.','The mean is 6/10 = 60%. Compare this with the observed fraction 4/6.'],
   ['다섯 번 성공하면 Beta(7, 3)의 평균은 70%입니다. 둘째 기록만 기준에 도달합니다.','Five successes give Beta(7, 3) with mean 70%. Only the second record meets this criterion.']
  ],
  deeper:['사후평균은 다음 한 번의 성공을 예측하는 확률입니다. p 자체가 65% 이상일 확률은 0.65 오른쪽의 밀도 곡선 아래 넓이입니다.','The posterior mean predicts the next success. The probability that p itself exceeds 65% is the area under the density to the right of 0.65.'],
  values:[4],compare:[5]
 },
 {
  title:['두 번의 열펌프 시동','Two heat pump starts'],
  context:['기존 시험 여섯 번과 앞으로의 시험 두 번은 같은 미지의 성공 확률을 공유합니다. 조건부 독립과 Beta(2, 2) 사전 분포를 가정합니다.','Six past and two upcoming tests share one unknown success probability. Assume conditional independence and a Beta(2, 2) prior.'],
  task:['기존 성공이 세 번일 때와 네 번일 때, 다음 두 번 중 한 번 이상 성공할 확률이 80%를 넘는지 판단하세요.','For three and four earlier successes, does the probability of at least one future success in two tests exceed 80%?'],
  steps:[
   ['기존 성공이 세 번이면 b = 5입니다. 두 번 모두 실패할 확률은 5/10 × 6/11입니다.','Three earlier successes give b = 5. Two failures have probability 5/10 × 6/11.'],
   ['한 번 이상 성공할 확률은 1 − 30/110 ≈ 72.73%입니다.','The chance of at least one success is 1 − 30/110 ≈ 72.73%.'],
   ['네 번이면 b = 4여서 1 − 20/110 ≈ 81.82%입니다. 둘째 경우만 기준을 넘습니다.','With four earlier successes, b = 4 and 1 − 20/110 ≈ 81.82%. Only this case clears the target.']
  ],
  deeper:['성공 확률을 0.6으로 고정하면 두 번 모두 실패할 확률은 16%입니다. 공통 확률의 불확실성을 반영하면 약 18.18%로 커집니다.','Fixing p at 0.6 gives a 16% chance of two failures. Accounting for uncertainty in the shared probability raises this to about 18.18%.'],
  values:[3],compare:[4]
 },
 {
  title:['발전 손실과 점검 시점','Energy lost during inspection'],
  context:['가상의 발전 설비를 한 기간만 비교합니다. 점검은 12 kWh의 발전 기회를 쓰고 고장을 막습니다. 점검하지 않으면 고장 때 60 kWh를 잃습니다.','Consider one period for a hypothetical generator. Inspection forgoes 12 kWh and prevents failure. Otherwise a failure would lose 60 kWh.'],
  task:['고장 사후확률이 15%에서 25%로 오르면 평균 손실을 최소화하는 선택이 달라질까요?','When posterior risk rises from 15% to 25%, does the action minimizing average loss change?'],
  steps:[
   ['15%에서 그대로 두면 평균 60 × 0.15 = 9 kWh를 잃어 점검보다 3 kWh 적습니다.','At 15%, waiting loses 60 × 0.15 = 9 kWh on average, 3 kWh less than inspection.'],
   ['20%에서 60 × 0.2 = 12 kWh입니다. 두 선택이 만나는 지점이에요.','At 20%, 60 × 0.2 = 12 kWh. The options are tied.'],
   ['25%에서 그대로 두면 한 번의 손실은 0 또는 60 kWh입니다. 기대손실은 60 × 0.25 = 15 kWh이므로 점검으로 평균 3 kWh를 아낍니다.','At 25%, waiting loses either 0 or 60 kWh in one trial. Its expected loss is 60 × 0.25 = 15 kWh. Inspection saves an average of 3 kWh.']
  ],
  deeper:['점검 손실만 18 kWh로 바뀌면 경계는 18/60 = 30%입니다. 이 단순한 비교는 에너지 손실 하나만 고려합니다.','If inspection alone rises to 18 kWh, the threshold becomes 18/60 = 30%. This simplified comparison considers only lost energy.'],
  values:[15],compare:[25]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["변압기 경보의 증거","Transformer alarm evidence"],"context":["비슷한 부하의 변압기에서 고장 사전확률을 10%로 둡니다. 같은 장치에 대한 서로 다른 두 종류의 검사 중 하나만 선택합니다.","Use a prior fault probability of 10% for similarly loaded transformers. Choose one of two tests for the same device."],"task":["각각 우도비가 3과 9인 경보를 따로 받으면 사후확률은 얼마일까요?","Compare the posterior after a single alarm with likelihood ratio 3 or 9."],"steps":[["사전 오즈는 10/90 = 1/9입니다.","Prior odds are 10/90 = 1/9."],["첫 검사는 3/9 = 1/3이므로 확률은 1/4입니다.","The first gives odds of 1/3 and probability 1/4."],["둘째 검사는 9/9 = 1이므로 확률은 1/2입니다.","The second gives odds of one and probability one half."]],"deeper":["우도비가 1이면 어느 쪽의 가능성도 바꾸지 않습니다. 0.5이면 사후 오즈가 1/18로 낮아지고 사후확률은 1/19입니다.","A ratio of one changes nothing. A ratio of 0.5 lowers the odds to 1/18 and the probability to 1/19."],"values":[3,10],"compare":[9,10],"control":0,"direction":1},
{"title":["예비 발전기 시동률","Backup generator starts"],"context":["같은 조건에서 열 번 중 아홉 번 시동했습니다. 과거 정보는 평균 50%이지만 근거의 강도를 다르게 설정해 봅니다.","Nine of ten starts succeeded under matching conditions. Both analysts use a prior mean of 50% but differ in prior weight."],"task":["k를 2에서 30으로 바꾸면 다음 시동의 예측 성공 확률은 얼마나 낮아질까요?","How much does the predicted chance of success drop as k rises from 2 to 30?"],"steps":[["k = 2이면 (1 + 9)/12 ≈ 83.33%입니다.","For k = 2 the prediction is 10/12 or about 83.33%."],["k = 30이면 (15 + 9)/40 = 60%입니다.","For k = 30 it is 24/40 or 60%."],["약 23.33%포인트 낮아집니다. 관측 기록은 같습니다.","It falls about 23.33 percentage points with unchanged observations."]],"deeper":["성공이 5회이면 사전평균과 관측 비율이 같아 어떤 k에서도 평균은 50%입니다. 분포의 폭까지 같은 것은 아닙니다.","With five successes both means agree, so the result remains 50% for every k. The widths of the distributions can still differ."],"values":[2,9],"compare":[30,9],"control":0,"direction":1},
{"title":["배터리 검사 통과율","Battery test pass rates"],"context":["같은 공정에서 무작위로 가져온 전지가 모두 검사를 통과했습니다. 실제 통과율이 80% 이상일 사후확률을 구합니다.","All cells randomly sampled from the same process passed inspection. Estimate the posterior probability that its true pass rate is at least 80%."],"task":["네 개와 열세 개를 검사했을 때 구간 [0.8, 1]의 확률이 95% 이상인가요?","Does the interval [0.8, 1] contain at least 95% probability after four or thirteen passes?"],"steps":[["네 개에서는 1 − 0.8⁵ = 0.67232입니다.","Four passes give 1 − 0.8⁵ = 0.67232."],["열세 개에서는 1 − 0.8¹⁴ ≈ 0.956입니다.","Thirteen give 1 − 0.8¹⁴ ≈ 0.956."],["열세 개일 때만 조건을 만족합니다. 평균과 구간 확률은 서로 다릅니다.","Only thirteen meet the target. Posterior mean and interval mass are distinct."]],"deeper":["정확히 95%를 담는 하한은 x = 0.05^(1/(n+1))입니다. 열세 번 성공했다면 약 0.807입니다.","For exactly 95% probability the lower limit is 0.05^(1/(n+1)), about 0.807 after thirteen passes."],"values":[0.8,4],"compare":[0.8,13],"control":1,"direction":1},
{"title":["축열조 온도 읽기","Reading a thermal tank"],"context":["탱크 모형의 예상 온도는 20 °C입니다. 새 센서는 25 °C를 읽습니다. 잡음이 다른 두 센서를 각각 단독으로 사용하는 상황을 비교합니다.","A tank model predicts 20 °C. A new reading is 25 °C. Consider using either of two sensors alone."],"task":["잡음 표준편차를 1 °C에서 4 °C로 바꾸면 추정 온도는 얼마나 달라지나요?","How does the estimate change when the noise standard deviation rises from 1 to 4 °C?"],"steps":[["관측과 예측의 차이는 5 °C입니다.","The reading differs from the prediction by 5 °C."],["첫 비중은 4/5이므로 20 + 4 = 24 °C입니다.","The first weight is 4/5, giving 24 °C."],["둘째는 4/20이므로 21 °C입니다. 추정값은 3 °C 낮아집니다.","The second weight is 4/20, giving 21 °C. The estimate falls by 3 °C."]],"deeper":["포함된 잡음이 매우 크면 관측 비중이 0에 가까워져 추정 온도는 20 °C로 돌아갑니다. 사후 표준편차도 2 °C에 가까워집니다.","As noise grows the data weight approaches zero. The estimate approaches 20 °C and posterior standard deviation approaches 2 °C."],"values":[25,1],"compare":[25,4],"control":1,"direction":1}
);
