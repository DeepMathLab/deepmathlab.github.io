const enrichment={
 "paper": [
  "Predictive variational inference: Learn the predictively optimal posterior distribution",
  "2026",
  "https://proceedings.mlr.press/v306/lai26c.html",
  "애초에 가정한 모형이 현실과 다르면 사후분포를 정확히 구해도 예측이 빗나갈 수 있습니다. 이 연구는 미래 관측의 예측분포에 점수를 매겨 모수의 분포를 학습합니다. 일반 베이즈 사후분포와 목표부터 다릅니다. 여러 현장의 장치가 하나의 고장률을 공유한다는 가정을 어떻게 검토할지 생각해 보세요.|A precise posterior can still predict poorly if the model is wrong. This paper learns a distribution over parameters by scoring predictive distributions. Its target can differ from the ordinary Bayesian posterior. How would you check the assumption that devices at many sites share one failure rate?"
 ],
 "topics": [
  [
   "경보가 울리지 않았을 때|When the alarm stays silent",
   "경보가 없다는 것도 관측입니다. 고장 중 놓친 건수와 정상 중 경보가 없던 건수의 합이 새 분모입니다.|Silence is evidence. The new denominator counts missed faults and correctly silent normal cases.",
   [
    "분류기가 양성 40건 중 8건을 놓치고 음성 72건을 올바르게 기각했습니다. 음성으로 판정된 사례 중 실제 양성 비율은?|A classifier misses 8 of 40 positives and correctly rejects 72 negatives. What percentage of negative predictions are actually positive?",
    10,
    "%",
    "음성으로 나온 두 경우를 모으세요.|Pool the two kinds of negative predictions.",
    "음성 판정은 8+72 = 80건이므로 8/80 = 10%입니다.|There are 8+72 = 80 negative predictions. The proportion is 8/80 = 10%."
   ],
   [
    "패널 500장 중 고장 20장, 민감도 90%, 정상 판정 특이도 100%입니다. 평균 몇 장에서 경보가 없을 것으로 예상하나요?|Of 500 panels, 20 are faulty. Sensitivity is 90% and specificity is 100%. How many panels are expected to generate no alarm?",
    482,
    "",
    "정상 패널과 놓친 패널을 더하세요.|Add normal and missed panels.",
    "정상 480장과 평균 20 × 0.1 = 2장의 미검출을 합해 482장입니다.|All 480 normal panels and an expected 2 missed faults give 482."
   ]
  ],
  [
   "관측 한 건이 주는 변화|One more observation",
   "성공확률 p의 분포가 Beta(a,b)라면 다음 성공 뒤 평균은 (a+1)/(a+b+1)입니다. 결과가 조건부 독립일 때 쓸 수 있어요.|For a Beta(a,b) distribution on success probability p, one more success gives mean (a+1)/(a+b+1) under conditionally independent trials.",
   [
    "정답률에 Beta(2,3)을 두었어요. 검증에서 정답 6개와 오답 1개를 얻은 뒤 평균 정답률은 몇 퍼센트인가요? 소수 셋째 자리까지 쓰세요.|Start with Beta(2,3) for accuracy. After six correct answers and one error, what is mean accuracy in percent to three decimals?",
    66.667,
    "%",
    "정답은 첫 수에, 오답은 둘째 수에 더하세요.|Add correct answers to the first count and errors to the second.",
    "Beta(8,4)의 평균은 8/12 ≈ 66.667%입니다.|The Beta(8,4) mean is 8/12 ≈ 66.667%."
   ],
   [
    "충전에 성공할 확률이 현재 Beta(7,2)를 따릅니다. 다음 충전에 실패하면 새 평균 성공률은?|Charging success has distribution Beta(7,2). If the next charge fails, what is the new mean success rate in percent?",
    70,
    "%",
    "실패하면 b만 1 늘어요.|A failure adds one only to b.",
    "Beta(7,3)으로 갱신돼 7/10 = 70%입니다.|The updated distribution is Beta(7,3), with mean 7/10 = 70%."
   ]
  ],
  [
   "순서가 다른 두 결과|Outcomes in either order",
   "이 모형에서는 p가 주어지면 두 시행이 독립이라고 가정합니다. p를 모르면 첫 결과가 다음 예측을 바꿉니다. 두 번 중 한 번만 성공하려면 두 순서를 모두 세세요.|This model assumes independent trials given p. With p unknown, the first result changes the next prediction. Exactly one success can happen in either order.",
   [
    "정답률이 Beta(2,2)입니다. 같은 정답률로 두 번 시도할 때 한 번만 정답일 확률은 몇 퍼센트인가요?|Accuracy is Beta(2,2). For two trials sharing this accuracy, what is the chance of exactly one correct answer in percent?",
    40,
    "%",
    "첫 정답 뒤 오답 확률은 2/5예요.|After one correct result, the error probability is 2/5.",
    "두 순서를 더하면 2 × (2/4) × (2/5) = 40%입니다.|Adding both orders gives 2 × (2/4) × (2/5) = 40%."
   ],
   [
    "시동 확률이 Beta(3,1)입니다. 같은 p를 공유하는 두 시동 중 적어도 하나 성공할 확률은?|Start probability is Beta(3,1). What is the probability in percent of at least one success in two starts with the same p?",
    90,
    "%",
    "전부 실패할 확률부터 구하세요.|First compute the chance that both fail.",
    "두 실패의 확률은 (1/4)(2/5) = 0.1입니다. 따라서 90%입니다.|Both fail with probability (1/4)(2/5) = 0.1. Its complement is 90%."
   ]
  ],
  [
   "행동이 바뀌는 확률|The decision threshold",
   "기대손실이 같은 지점을 찾으면 언제 행동을 바꿀지 알 수 있습니다. 비용과 확률을 섞기 전에 각 선택의 결과를 표로 적으세요.|Equating expected losses gives a decision threshold. List outcomes for each action before multiplying costs by probabilities.",
   [
    "자동 판정이 틀리면 50점 손실이고 수동 검토는 항상 4점 손실입니다. 동점이 되는 오류 확률은 몇 퍼센트인가요?|An automated mistake costs 50 points. Manual review always costs 4 points. At what error probability in percent do the costs tie?",
    8,
    "%",
    "자동 판정의 기대비용은 50p입니다.|The expected automatic cost is 50p.",
    "50p = 4에서 p = 0.08입니다. 이를 넘으면 검토의 기대손실이 작아요.|50p = 4 gives 0.08. Above this value review costs less on average."
   ],
   [
    "가상 실험에서 정비 비용은 12점입니다. 정비하지 않으면 20% 확률로 90점을 잃고 아니면 손실이 없습니다. 정비가 손실을 막으면 절감되는 기대비용은?|In a simulation, maintenance costs 12 points. Without it there is a 20% chance of losing 90 points and otherwise no loss. How many expected points are saved if maintenance prevents the loss?",
    6,
    "",
    "정비하는 경우에는 12점만 냅니다.|With maintenance the cost is 12 points.",
    "미정비 기대비용 0.2 × 90 = 18점에서 12점을 빼면 6점입니다.|Without maintenance the cost is 0.2 × 90 = 18. Subtract 12 to save 6."
   ]
  ],
  [
   "두 증거를 곱할 조건|When evidence can be multiplied",
   "두 증거가 각 가설 아래 조건부 독립이면 두 우도비를 곱할 수 있습니다. 일반적으로는 첫 증거를 반영한 두 번째 우도비를 씁니다. 같은 관측을 복사해도 정보가 늘지는 않아요.|Under conditional independence in each hypothesis, multiply the separate likelihood ratios. In general, condition the second ratio on the first result. Copying one observation adds no information.",
   [
    "사전 오즈가 1 대 9이고 조건부 독립인 두 분류 단서의 우도비가 3과 6입니다. 사후 오즈의 앞수를 구하세요. 뒷수는 1입니다.|Prior odds are 1 to 9. Two conditionally independent clues have likelihood ratios 3 and 6. What are the posterior odds expressed as a number to one?",
    2,
    "",
    "오즈는 확률을 그 여사건의 확률로 나눕니다.|Odds are a probability divided by its complement.",
    "(1/9) × 3 × 6 = 2입니다. 확률은 2/3입니다.|(1/9) × 3 × 6 = 2. The probability is 2/3."
   ],
   [
    "태양광 패널 이상 사전 오즈가 1 대 4이고 열화상 한 장의 우도비는 4입니다. 같은 사진이 두 번 저장됐다면 이상 확률은 몇 퍼센트인가요?|Prior odds of a panel anomaly are 1 to 4. A thermal image has likelihood ratio 4. It is saved twice. What is the resulting probability in percent?",
    50,
    "%",
    "독립적인 관측이 몇 개인가요?|Count independent observations.",
    "한 번만 갱신합니다. 오즈는 1이므로 확률은 1/(1+1) = 50%입니다.|Update once. Odds of 1 give 1/(1+1) = 50%."
   ]
  ],
  [
   "사전평균으로 당기는 힘|Shrinkage toward the prior mean",
   "Beta(a,b)의 평균과 관측 성공률을 합칠 때 가중치는 a+b와 표본 수입니다. 표본 수가 클수록 관측 비율이 더 많이 반영됩니다.|Combining the Beta(a,b) mean with the observed rate weights them by a+b and the sample count. More observations give the sample rate more weight.",
   [
    "정확도에 대한 사전 평균은 0.5, 사전 강도는 10입니다. 새 자료 30개에서 정답률 0.9를 얻었습니다. 사후평균은 몇 퍼센트인가요?|The prior mean accuracy is 0.5 with strength 10. Accuracy on 30 new examples is 0.9. What is the posterior mean in percent?",
    80,
    "%",
    "사전 성공 수는 5입니다.|The prior contributes five successes.",
    "(5+27)/(10+30) = 32/40 = 80%입니다.|(5+27)/(10+30) = 32/40 = 80%."
   ],
   [
    "기동 성공률의 사전분포가 Beta(6,4)입니다. 연속으로 몇 번 성공하면 평균이 처음으로 80% 이상인가요?|Start reliability has prior Beta(6,4). How many consecutive successes first bring the mean to at least 80%?",
    10,
    "",
    "(6+n)/(10+n)을 0.8과 비교하세요.|Compare (6+n)/(10+n) with 0.8.",
    "6+n ≥ 8+0.8n이면 n ≥ 10입니다. 10회 뒤에는 16/20입니다.|6+n ≥ 8+0.8n requires n ≥ 10. Ten successes give 16/20."
   ]
  ],
  [
   "구간의 길이와 확률|Interval width versus probability",
   "확률밀도는 한 점에서의 높이입니다. 확률은 구간의 넓이이므로 길이가 같은 구간도 위치에 따라 확률이 달라져요.|A density gives height at a point. Probability is area, so equal lengths may carry different probabilities.",
   [
    "AI 분류기의 성공률 p에 대한 사후 누적분포가 F(p) = p²입니다. 0.5 이상 0.9 이하일 확률은?|A classifier success rate p has continuous posterior CDF F(p) = p². What percentage lies between 0.5 and 0.9?",
    56,
    "%",
    "양 끝의 누적확률을 빼세요.|Subtract cumulative probabilities at the endpoints.",
    "0.9²−0.5² = 0.81−0.25 = 0.56입니다.|0.9²−0.5² = 0.81−0.25 = 0.56."
   ],
   [
    "맑은 날 충전 성공률 p의 사후 누적분포가 F(p) = p³입니다. p가 0.8을 초과할 확률은 몇 퍼센트인가요?|The sunny-day charging success rate p has posterior CDF F(p) = p³. What is the probability in percent that p exceeds 0.8?",
    48.8,
    "%",
    "0.8 이하일 확률의 여사건입니다.|Use the complement of p at most 0.8.",
    "1−0.8³ = 1−0.512 = 0.488입니다. 내일의 성공 확률과는 다른 질문입니다.|1−0.8³ = 1−0.512 = 0.488. This differs from the probability of success tomorrow."
   ]
  ],
  [
   "같은 오차가 남을 때|Shared sensor errors",
   "센서의 공통 편향은 평균으로 지울 수 없습니다. 독립 오차 가정이 깨졌을 때는 함께 움직이는 정도도 추정해야 합니다.|Averaging cannot remove a shared bias. When errors are dependent, estimate how much they move together.",
   [
    "분산이 각각 4인 두 AI 예측 오차의 공분산은 3입니다. 오차 평균의 분산은? Var(X+Y) = Var(X)+Var(Y)+2Cov(X,Y)입니다.|Two forecast errors each have variance 4 and covariance 3. Find the variance of their mean using Var(X+Y) = Var(X)+Var(Y)+2Cov(X,Y).",
    3.5,
    "",
    "합을 2로 나누면 분산은 4로 나눕니다.|Halving a sum quarters its variance.",
    "(4+4+2 × 3)/4 = 3.5입니다. 독립이면 2가 됩니다.|(4+4+2 × 3)/4 = 3.5. Independence would give 2."
   ],
   [
    "전류계 두 대의 측정치는 11 A와 13 A입니다. 둘 다 공통 오프셋 +2 A가 있고 나머지 잡음 분산은 같습니다. 오프셋을 뺀 단순 평균은?|Two meters show 11 A and 13 A. Both have a known offset of +2 A with equal noise variance. What is the corrected simple mean?",
    10,
    "A",
    "두 측정값에서 각각 2 A를 빼세요.|Remove the bias from each reading.",
    "보정값은 9 A와 11 A입니다. 평균은 10 A입니다.|Corrected readings are 9 and 11 A. Their mean is 10 A."
   ]
  ]
 ]
};
