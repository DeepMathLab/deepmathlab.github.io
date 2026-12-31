const enrichment={
 "paper": [
  "Probabilistic day-ahead forecasting of system-level renewable energy and electricity demand",
  "2026",
  "https://www.nature.com/articles/s41467-026-69015-w",
  "순수요는 수요에서 재생 발전을 뺀 값입니다. 두 예측이 함께 흔들리면 오차도 함께 움직일 수 있습니다. 연구진은 수요와 공급의 결합분포를 예측해 다음 날의 불확실성을 다뤘습니다. 한 지역에서 효과가 있더라도 다른 지역의 날씨와 수요에서는 검증 자료를 새로 나눠 확인해야 합니다.|Net demand subtracts renewable generation from consumption. If both vary together, so can their forecast errors. Researchers modeled the two quantities jointly to forecast uncertainty a day ahead. A benefit in one system still needs testing on held-out weather and demand from a new region."
 ],
 "topics": [
  [
   "가중치와 단위|Weights have units",
   "같은 예측도 입력 단위를 바꾸면 가중치가 달라집니다. 눈금이 큰 입력의 가중치가 작아도 영향은 클 수 있어요.|Changing the input unit changes its weight. A small coefficient can have a large effect on a large input.",
   [
    "길이 1 m당 점수 5를 주는 분류기가 cm를 입력받습니다. cm당 가중치는?|A classifier adds 5 points per meter. What weight per centimeter keeps its score unchanged?",
    0.05,
    "",
    "1 m는 100 cm입니다.|One meter equals 100 cm.",
    "100w = 5를 풀면 w = 0.05입니다.|Solve 100w = 5 to get 0.05."
   ],
   [
    "P = 0.3G + 2 kW에서 G는 일사량 지수입니다. G가 20에서 26으로 늘 때 출력 증가량은?|Power is P = 0.3G + 2 kW for an irradiance index G. How much does power rise when G goes from 20 to 26?",
    1.8,
    "kW",
    "상수항은 차에서 사라져요.|The constant cancels in a difference.",
    "두 출력은 8과 9.8 kW입니다. 차는 0.3 × 6 = 1.8 kW입니다.|The outputs are 8 and 9.8 kW. Their difference is 0.3 × 6 = 1.8 kW."
   ]
  ],
  [
   "두 문턱으로 상한 만들기|Capping with two thresholds",
   "R(x) = max(0,x)라 두고 R(x) − R(x−c)를 그려 보세요. c가 양수이면 두 번째 항이 켜진 뒤 기울기가 0이 됩니다.|Let R(x) = max(0,x). Plot R(x) − R(x−c) for positive c. When the second term activates, the slope becomes zero.",
   [
    "은닉값 R(x) − R(x−4)에 x = 7을 넣고 출력 가중치 2를 적용합니다. 최종값은?|For hidden feature R(x) − R(x−4) at x = 7, apply output weight 2. What is the result?",
    8,
    "",
    "첫 항과 둘째 항을 별도로 계산하세요.|Compute each term separately.",
    "2 × (7−3) = 8로, 더 큰 입력에서도 같습니다.|2 × (7−3) = 8. Larger inputs give the same value."
   ],
   [
    "두 시간 이상 방전할 에너지가 있는 배터리의 최대 출력은 4 kW이고 부족 전력은 7 kW입니다. 남은 부족분이 2시간 지속되면 필요한 외부 에너지는?|A battery with enough charge for two hours can cover 4 kW of a 7 kW shortfall. How much external energy is needed over two hours at this level?",
    6,
    "kWh",
    "출력 한도를 먼저 적용해요.|Apply the power cap first.",
    "남은 3 kW에 2시간을 곱해 6 kWh입니다.|The remaining 3 kW for two hours requires 6 kWh."
   ]
  ],
  [
   "큰 오차가 손실을 지배할 때|When one error dominates",
   "평균제곱오차는 큰 오차를 강하게 벌합니다. 제곱근을 취한 RMSE는 원래 관측과 단위가 같습니다.|Mean squared error strongly penalizes large misses. Taking its square root gives RMSE in the units of the observations.",
   [
    "예측 오차가 −1, 1, 4입니다. 가장 큰 오차가 제곱오차 총합에서 차지하는 비율은 몇 퍼센트인가요? 소수 셋째 자리까지 쓰세요.|Prediction errors are −1, 1 and 4. What percentage of the sum of squares comes from the largest error? Give three decimals.",
    88.889,
    "%",
    "분모에는 3이 아니라 제곱합을 써요.|Use the sum of squares as denominator.",
    "16/(1+1+16) × 100 ≈ 88.889%입니다.|The share is 16/(1+1+16) × 100 ≈ 88.889%."
   ],
   [
    "풍력 예측 오차가 0, 3, −3, 6 kW입니다. RMSE를 소수 셋째 자리까지 구하세요.|Wind forecast errors are 0, 3, −3 and 6 kW. Find RMSE to three decimals.",
    3.674,
    "kW",
    "평균을 낸 뒤 루트를 씌우세요.|Average before taking the square root.",
    "√((0+9+9+36)/4) = √13.5 ≈ 3.674 kW입니다.|√((0+9+9+36)/4) = √13.5 ≈ 3.674 kW."
   ]
  ],
  [
   "학습률과 오차의 부호|Step size and error sign",
   "손실이 (w−a)²일 때 한 번 갱신하면 오차 w−a는 1−2η배입니다. 음수 배율이면 최적점을 지나치지만 절댓값이 1보다 작으면 가까워져요.|For loss (w−a)², a step multiplies the error by 1−2η. A negative factor crosses the optimum but still shrinks the error if its magnitude is below one.",
   [
    "목표 a = 2, 시작 w = 6, 학습률 η = 0.75입니다. 두 번 갱신한 w는?|With a = 2, initial w = 6 and η = 0.75, what is w after two updates?",
    3,
    "",
    "오차에 −0.5를 두 번 곱하세요.|Apply −0.5 to the error twice.",
    "오차 4가 −2, 1로 바뀌므로 마지막 w = 2+1 = 3입니다.|Error 4 becomes −2 then 1. Add the target to get 3."
   ],
   [
    "열 수요를 5 kW 높게 추정했습니다. 매번 오차의 40%를 빼면 세 번 뒤 남은 오차는?|Heat demand is overestimated by 5 kW. Subtract 40% of the remaining error at each adjustment. What error remains after three adjustments?",
    1.08,
    "kW",
    "한 번에 60%가 남습니다.|Each step keeps 60%.",
    "5 × 0.6³ = 1.08 kW입니다. 목표값이 고정돼 있다고 가정했습니다.|5 × 0.6³ = 1.08 kW for a fixed target."
   ]
  ],
  [
   "학습 자료로만 눈금 정하기|Fit the scale on training data",
   "새 자료까지 써서 평균과 표준편차를 정하면 평가 정보가 학습에 들어갑니다. 학습 집합의 μ와 σ를 저장해 새 값도 같은 자로 잽니다.|Including evaluation data when computing the mean and spread leaks information. Keep the training mean μ and standard deviation σ for future observations.",
   [
    "학습 평균 8, 표준편차 2로 검증값 14를 바꿉니다. z 점수는?|Training mean and standard deviation are 8 and 2. What is the z score for validation value 14?",
    3,
    "",
    "새 값에 맞춰 평균을 고치지 마세요.|Keep the old mean.",
    "z = (14−8)/2 = 3입니다. 평균보다 세 표준편차 높습니다.|z = (14−8)/2 = 3, three standard deviations above the mean."
   ],
   [
    "평소 평균 부하 150 kW, 표준편차 12 kW인 날의 예측 z는 −1.5입니다. 실제 단위의 예측값은?|Mean load is 150 kW with standard deviation 12 kW. A forecast has z = −1.5. What load does that represent?",
    132,
    "kW",
    "z에서 원래 값으로 돌아가세요.|Undo the scaling.",
    "150 + 12 × (−1.5) = 132 kW입니다.|150 + 12 × (−1.5) = 132 kW."
   ]
  ],
  [
   "확률의 비와 점수 차이|Odds and score gaps",
   "소프트맥스의 두 확률을 나누면 공통 분모가 사라집니다. 온도 T에서 그 비는 exp((s₁−s₂)/T)입니다. T = 1이고 점수 차가 ln 3이면 큰 쪽 확률은 작은 쪽의 세 배예요.|Dividing two softmax probabilities cancels their denominator. At temperature T the ratio is exp((s₁−s₂)/T). With T = 1, a score gap of ln 3 makes the higher probability three times the lower one.",
   [
    "온도 T = 1에서 세 분류 점수가 0, ln 2, ln 5입니다. 마지막 분류의 확률은 몇 퍼센트인가요?|At T = 1, class scores are 0, ln 2 and ln 5. What percentage goes to the last class?",
    62.5,
    "%",
    "지수함수를 먼저 적용하세요.|Exponentiate first.",
    "가중치 1, 2, 5의 합은 8입니다. 5/8 = 62.5%입니다.|Weights 1, 2 and 5 sum to 8. The last share is 5/8 = 62.5%."
   ],
   [
    "T = 1에서 서로 배타적인 저부하와 고부하 시나리오의 점수는 8과 8+ln 3입니다. 각각 20, 60 kW일 때 기대 부하는?|At T = 1, mutually exclusive low and high load scenarios score 8 and 8+ln 3. Their loads are 20 and 60 kW. What is expected load?",
    50,
    "kW",
    "두 점수에서 모두 8을 빼세요.|Subtract 8 from both scores.",
    "확률은 1/4과 3/4입니다. 20/4 + 60 × 3/4 = 50 kW입니다.|The probabilities are 1/4 and 3/4. The average is 20/4 + 60 × 3/4 = 50 kW."
   ]
  ],
  [
   "갈라진 경로의 기울기|Gradients on branching paths",
   "한 입력이 두 경로로 출력에 도달하면 경로마다 미분을 곱한 후 더합니다. 두 영향의 부호가 다르면 일부가 상쇄돼요.|If two paths lead from one input to an output, multiply derivatives along each path and add the results. Opposite signs can cancel.",
   [
    "y = (2x)² − 3x를 계산하는 망에서 x = 2일 때 dy/dx는?|A network computes y = (2x)² − 3x. What is dy/dx at x = 2?",
    13,
    "",
    "제곱의 안쪽 2x도 미분하세요.|Differentiate the inner 2x too.",
    "2(2x) × 2 − 3 = 8x−3입니다. x = 2에서 13입니다.|2(2x) × 2 − 3 = 8x−3, which equals 13 at x = 2."
   ],
   [
    "외기온이 1 K 높아질 때 냉방은 4 kW 늘고 난방은 1.5 kW 줄어요. 선형 변화가 2 K 동안 이어지면 합계 전력 증가량은?|Per kelvin, cooling power rises by 4 kW while heating falls by 1.5 kW. Under this linear model how much does total power rise for 2 K?",
    5,
    "kW",
    "감소량에는 음의 부호를 붙이세요.|Use a negative sign for the decrease.",
    "합계 기울기는 2.5 kW/K입니다. 2 K에서는 5 kW입니다.|The net slope is 2.5 kW/K. Multiply by 2 K to get 5 kW."
   ]
  ],
  [
   "시간 순서와 검증 오차|Validation in time order",
   "시간 예측은 과거로 학습하고 그보다 나중의 구간에서 평가하세요. 검증으로 모형을 고른 뒤 최종 시험 구간은 한 번만 사용합니다.|Train a forecast on the past and validate it on a later period. After model selection, use the held-out test period once.",
   [
    "세 검증 구간의 관측 수가 2, 3, 5이고 각 MAE가 4, 2, 1입니다. 전체 자료의 평균절대오차는?|Three validation windows have 2, 3 and 5 observations and MAEs 4, 2 and 1. What is the overall mean absolute error?",
    1.9,
    "",
    "각 구간의 오차에 자료 수를 곱하세요.|Weight each error by its count.",
    "총 절대오차는 8+6+5 = 19입니다. 열 개로 나누면 1.9입니다.|Absolute errors total 8+6+5 = 19 over ten cases, giving 1.9."
   ],
   [
    "새 모형의 다음 달 수요 MAE는 6 kW이고 어제 값을 그대로 쓰는 기준은 8 kW입니다. 기준 대비 감소율은?|Next-month demand MAE is 6 kW for a new model and 8 kW for a persistence baseline. What is the percentage reduction?",
    25,
    "%",
    "분모는 기준 모형의 오차입니다.|Use the baseline error in the denominator.",
    "(8−6)/8 × 100 = 25%입니다. 다른 계절은 별도로 시험합니다.|(8−6)/8 × 100 = 25%. Test other seasons separately."
   ]
  ]
 ]
};
