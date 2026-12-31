const enrichment={
 "paper": [
  "CoCopula: Conformal Calibration and Copula Aggregation for Reliable Renewable Energy Forecasting",
  "2026",
  "https://arxiv.org/abs/2602.02583",
  "Moradi 연구팀의 사전공개 논문은 태양광 발전소 사이의 의존성을 반영해 출력을 합산하고 예측 구간을 보정했다. 미국 세 전력망의 자료에서 실제 출력이 구간에 든 비율이 목표치에 가까웠다. 1강의 독립 가정이 깨지면 어떤 일이 생길까? 4강처럼 표본 비율을 계산해 지역별로도 확인해 보자. | In a preprint, Moradi and colleagues modeled dependence among solar sites and calibrated intervals for total generation. Observed coverage approached its target on data from three US grid operators. What changes when independence in lesson 1 fails? Use the sample proportions in lesson 4 to check coverage separately by region."
 ],
 "topics": [
  [
   "둘 중 하나 이상이 성공할 확률 | Probability of at least one success",
   "두 사건의 확률을 더하면 둘 다 일어나는 경우가 두 번 들어간다. 겹치는 확률을 한 번 빼면 된다. 독립성을 확인하지 못했다면 두 확률을 곱해서 겹치는 부분을 정할 수 없다. | Adding the probabilities of two events counts their overlap twice. Subtract the probability of both events once. Multiplying the two individual probabilities for that overlap requires independence.",
   [
    "같은 영상에서 두 AI 검출기가 결함을 찾을 확률이 각각 70%, 60%이고 둘 다 찾을 확률이 50%이다. 적어도 하나가 찾을 확률은 몇 %인가? | Two AI detectors find a defect on the same set of images with probabilities 70% and 60%. Both find it with probability 50%. What percentage does at least one detect?",
    80,
    "%",
    "두 검출기가 모두 찾은 영상을 한 번만 센다. | Count images found by both detectors once.",
    "70+60−50=80%이다. 한쪽만 찾는 20%와 10%에 둘 다 찾는 50%를 합해도 같다. | Compute 70+60−50=80%. Equivalently, the two exclusive groups are 20% and 10%, with 50% found by both."
   ],
   [
    "두 2 MW 터빈은 가동 시 정격 출력을 낸다. 각각 가동 확률이 90%, 85%이고 동시 가동 확률은 80%이다. 합계가 2 MW 미만일 확률은 몇 %인가? | Two 2 MW turbines run at rated power when available. Their availabilities are 90% and 85%, with both operating 80% of the time. What percentage of the time is total power below 2 MW?",
    5,
    "%",
    "한 대라도 가동하면 2 MW 이상이다. | One running turbine is enough to reach 2 MW.",
    "한 대 이상 가동할 확률은 90+85−80=95%이다. 두 대 모두 멈출 확률은 100−95=5%이다. | At least one runs with probability 90+85−80=95%. Both are off for 100−95=5% of the time."
   ]
  ],
  [
   "제곱 평균을 두 부분으로 나누기 | Split the mean square into two parts",
   "어떤 양 X의 제곱 평균은 평균의 제곱과 분산의 합이다. 평균에서 벗어난 차이를 제곱해 평균을 내면 분산을 구한다. 여기서는 모든 경우의 확률을 알고 있는 모집단을 다룬다. | The mean of X² equals the squared mean of X plus its variance. To compute variance, average squared deviations from the mean. Here we use population quantities with known probabilities.",
   [
    "AI 예측의 부호 있는 오차 평균은 −2 kW이고 오차의 모집단 표준편차는 3 kW이다. 평균제곱오차는? | Signed AI forecast errors have mean −2 kW and population standard deviation 3 kW. What is the mean squared error?",
    13,
    "kW²",
    "분산은 표준편차를 제곱한 값이다. | Square the standard deviation to get variance.",
    "평균의 제곱은 4, 분산은 9이다. 평균제곱오차는 (−2)²+3²=13 kW²이다. | The squared mean is 4 and variance is 9. Mean squared error is (−2)²+3²=13 kW²."
   ],
   [
    "저항 0.5 Ω인 선로에 흐르는 전류는 평균 6 A, 모집단 분산 4 A²이다. 손실 전력이 RI²라면 평균 손실 전력은? | Current in a 0.5 Ω line has mean 6 A and population variance 4 A². If power loss is RI², what is its mean?",
    20,
    "W",
    "전류의 제곱 평균에 저항을 곱한다. | Multiply the mean squared current by resistance.",
    "전류의 제곱 평균은 6²+4=40 A²이다. 평균 손실은 0.5×40=20 W로 평균 전류만 사용할 때보다 2 W 크다. | Mean squared current is 6²+4=40 A². Mean loss is 0.5×40=20 W, which is 2 W above the estimate from mean current alone."
   ]
  ],
  [
   "경보가 울린 집단만 다시 세기 | Recount only the flagged cases",
   "실제 이상 중 경보가 울리는 비율과 경보 중 실제 이상인 비율은 분모가 다르다. 두 번째 비율을 구하려면 실제 이상에서 온 경보와 정상에서 온 오경보를 더해 분모로 삼는다. | The fraction of faults flagged and the fraction of flags that are faults use different denominators. For the latter, add true and false alarms to obtain the denominator.",
   [
    "AI 판독기가 불량 사진 40장 중 36장에 경보를 내고 정상 사진 160장 중 24장에도 경보를 냈다. 경보를 낸 사진 가운데 실제 불량은 몇 %인가? | An AI inspector flags 36 of 40 defective images and 24 of 160 normal images. What percentage of flagged images are defective?",
    60,
    "%",
    "분모는 경보가 울린 사진 수다. | The denominator is the number of flagged images.",
    "경보는 36+24=60장이다. 실제 불량은 이 중 36장이므로 36/60×100=60%다. | The model flags 36+24=60 images. Of these, 36 are defective, so 36/60×100=60%."
   ],
   [
    "설비 1000대 중 2%가 고장이다. 고장 설비의 80%와 정상 설비의 5%에 경보가 울린다. 경보가 울린 정상 설비는 몇 대인가? | Of 1000 devices, 2% are faulty. Alarms sound for 80% of faulty devices and 5% of healthy ones. How many healthy devices raise an alarm?",
    49,
    "",
    "정상 설비 수에만 오경보율을 곱한다. | Apply the false alarm rate only to healthy devices.",
    "정상은 1000×0.98=980대다. 오경보는 980×0.05=49대다. 고장 설비의 탐지율은 이 수에 영향을 주지 않는다. | There are 1000×0.98=980 healthy devices. False alarms number 980×0.05=49. The detection rate on faults does not enter this count."
   ]
  ],
  [
   "표본을 늘리면 줄어드는 표준오차 | How sample size changes standard error",
   "성공 확률이 p로 같은 독립 시행 n회에서 표본 비율의 표준오차는 √(p(1−p)/n)이다. 표준오차를 절반으로 줄이려면 시행 수를 네 배로 늘린다. 같은 센서의 연속 기록은 독립인지 확인한다. | For n independent trials with common success probability p, the standard error of the sample proportion is √(p(1−p)/n). Halving it takes four times as many trials. Check independence before counting repeated readings from one sensor.",
   [
    "AI 분류기의 정답 확률이 0.8이다. 서로 독립인 문제 400개에서 정답 비율의 표준오차를 소수로 구하면? | A classifier is correct with probability 0.8 per trial. What is the standard error of the accuracy proportion on 400 independent cases, as a decimal?",
    0.02,
    "",
    "정답 확률과 오답 확률을 곱한 뒤 표본 수로 나눈다. | Multiply the success and failure probabilities and divide by sample size before taking the square root.",
    "분산은 0.8×0.2/400=0.0004다. 제곱근은 0.02이며 2%포인트에 해당한다. | Variance is 0.8×0.2/400=0.0004. The square root is 0.02, equivalent to 2 percentage points."
   ],
   [
    "충전기 가동 확률이 0.5라고 가정한다. 독립 조사로 가동 비율의 표준오차를 0.025 이하로 하려면 최소 몇 회가 필요한가? | Assume a charger availability probability of 0.5. What minimum number of independent checks keeps the standard error of the availability proportion at or below 0.025?",
    400,
    "",
    "양변을 제곱해 n을 구한다. | Square both sides and solve for n.",
    "0.25/n ≤ 0.025²이므로 n ≥ 0.25/0.000625=400이다. 400회에서 표준오차가 정확히 0.025이다. | Since 0.25/n ≤ 0.025², n ≥ 0.25/0.000625=400. At 400 checks the standard error is exactly 0.025."
   ]
  ]
 ]
};
