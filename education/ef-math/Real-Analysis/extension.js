const enrichment={
 "paper": [
  "LR-RaNN: Lipschitz Regularized Randomized Neural Networks for System Identification",
  "2026",
  "https://proceedings.mlr.press/v321/liao26a.html",
  "Liao는 미분방정식을 데이터로 학습할 때 입력 변화가 출력에 미치는 영향을 제한하는 항을 넣고 립시츠 상수를 추정했습니다. 이 추정값이 관심 구간 전체에서 변화율의 상한임을 확인해야 연속성 단원처럼 입력 허용 폭을 보장할 수 있습니다. 실험에는 합성 데이터를 사용해 실제 설비의 오차 한계는 별도로 확인해야 합니다. | Liao estimated a Lipschitz constant and penalized sensitivity when learning differential equations from data. An input tolerance like the one in the continuity lesson is guaranteed only after verifying an upper bound on sensitivity throughout the interval. The experiments used synthetic data, so error bounds for real equipment need separate checks."
 ],
 "topics": [
  [
   "두 오차를 함께 줄이기 | Controlling two errors at once",
   "두 근삿값을 더하면 전체 오차 크기는 각 오차 크기의 합 이하입니다. 부호가 같을 수도 있으므로 먼저 두 상한을 더한 다음, 그 합이 목표보다 작아지는 첫 항을 찾습니다. | When you add two estimates, the absolute error is at most the sum of their error bounds. The errors could have the same sign. Add their bounds first, then find the first index where the sum falls below the target.",
   [
    "AI가 두 점수를 더합니다. n번째 단계의 절대 오차가 각각 3/n, 2/n 이하라면 합의 오차가 0.25 미만임을 보장하는 최소 양의 정수 n은? | An AI model adds two scores with absolute errors at most 3/n and 2/n at step n. What is the first positive integer n that guarantees a total error below 0.25?",
    21,
    "",
    "정확히 0.25인 경우는 제외합니다. | Exclude equality at 0.25.",
    "5/n이 0.25보다 작으려면 n이 20보다 커야 하므로 21입니다. | For 5/n to fall below 0.25, n must exceed 20. Start at 21."
   ],
   [
    "두 발전량 추정치의 오차 한계는 6/n과 3/n kWh입니다. n=12에서 두 추정치 차이의 절대 오차 상한은 몇 kWh인가요? | Two generation estimates have error bounds 6/n and 3/n kWh. At n=12, what absolute error bound in kWh applies to their difference?",
    0.75,
    "kWh",
    "뺄 때는 두 오차의 부호가 반대인 경우를 생각하세요. | Consider errors of opposite signs when subtracting.",
    "두 오차가 반대 방향이면 차이가 최대 (6+3)/12=0.75 kWh만큼 변합니다. | Opposite errors can shift the difference by up to (6+3)/12=0.75 kWh."
   ]
  ],
  [
   "연속인 두 단계의 민감도 | Sensitivity across two stages",
   "입력 거리의 L배 이내로 출력 거리가 제한되면 L을 립시츠 상수라 합니다. 첫 단계의 출력이 둘째 단계의 입력이므로 두 상수를 곱하면 전체 변화의 상한을 정할 수 있습니다. | A Lipschitz constant L bounds the output distance by L times the input distance. The first output feeds the next stage, so multiply the two constants to bound the final change.",
   [
    "신경망의 두 층이 차례로 입력 차이를 최대 3배, 0.5배로 바꿉니다. 입력 차이가 0.08 이하일 때 출력 차이의 상한은? | Two neural layers amplify differences by factors of at most 3 and 0.5, in order. If inputs differ by at most 0.08, what bound follows for the output difference?",
    0.12,
    "",
    "첫 층의 출력 차이부터 구하세요. | Bound the difference after the first layer.",
    "첫 층에서 3×0.08=0.24, 둘째 층에서 0.5×0.24=0.12 이하입니다. | The bounds are 3×0.08=0.24 after layer one and 0.5×0.24=0.12 after layer two."
   ],
   [
    "온도 신호가 최대 2 V/°C, 히터 전력이 최대 30 W/V로 변합니다. 전력 차이 9 W 이하를 보장할 수 있는 최대 온도 차이는 몇 °C인가요? | A sensor changes by at most 2 V/°C and heater power by at most 30 W/V. What is the largest temperature difference in °C these bounds allow for a power change of at most 9 W?",
    0.15,
    "°C",
    "출력 허용 폭을 전체 민감도로 나눕니다. | Divide the allowed output change by the combined sensitivity.",
    "전체 민감도 상한은 2×30=60 W/°C입니다. 따라서 9/60=0.15 °C입니다. | The combined bound is 2×30=60 W/°C, giving 9/60=0.15 °C."
   ]
  ],
  [
   "부호 변화로 서로 다른 근 세기 | Counting distinct roots by sign changes",
   "연속함수의 값이 양수에서 음수로 또는 반대로 바뀌면 두 점 사이에 근이 있습니다. 양 끝의 함수값이 서로 반대 부호인 열린 구간들이 겹치지 않으면 각 구간에서 서로 다른 근을 하나 이상 찾을 수 있습니다. | Opposite signs at two points force a continuous function to have a root between them. With nonzero endpoint values, every disjoint open interval with a sign change contributes a distinct root.",
   [
    "분류기의 연속 점수 차가 순서대로 x=0,1,2,3,4에서 −2, 1, 3, −1, 2입니다. 서로 다른 동점 지점이 최소 몇 개인가요? | A classifier’s continuous score difference at x=0,1,2,3,4 is −2, 1, 3, −1, 2 respectively. What is the minimum number of distinct ties?",
    3,
    "",
    "이웃한 값의 부호를 차례로 비교합니다. | Compare signs in consecutive pairs.",
    "(0,1), (2,3), (3,4)에서 각각 한 번 이상이므로 1+1+1=3입니다. | Each of (0,1), (2,3), (3,4) contains a tie, giving 1+1+1=3."
   ],
   [
    "연속인 순발전 전력은 0, 2, 5, 9시간에 각각 4, −1, −2, 1 kW입니다. 부호가 바뀌는 두 표본 구간의 길이를 합하면 몇 시간인가요? | Continuous net generation is 4, −1, −2 and 1 kW at hours 0, 2, 5 and 9. What is the combined length in hours of the two sample intervals with sign changes?",
    6,
    "h",
    "각 구간의 길이는 양 끝 시각의 차입니다. | Subtract the endpoint times for each interval.",
    "0~2시간과 5~9시간에 각각 영점이 있습니다. 길이의 합은 (2−0)+(9−5)=6 h입니다. | Each of 0–2 h and 5–9 h contains a zero. Their lengths sum to (2−0)+(9−5)=6 h."
   ]
  ],
  [
   "비율이 달라지는 꼬리의 상한 | Bounding a tail with varying ratios",
   "첫 생략항의 크기가 a 이하이고 그 뒤 항의 크기가 매번 직전의 r배 이하라면, 0≤r＜1에서 남은 합의 크기는 a/(1−r) 이하입니다. 실제 비율이 작아지면 이 한계에는 여유가 생깁니다. | Suppose the first omitted term has magnitude at most a and each later magnitude is at most r times the previous one. For 0≤r＜1 the tail is bounded by a/(1−r). Smaller ratios can make the true error lower.",
   [
    "AI 앙상블에서 첫 생략 보정량의 크기는 0.12 이하입니다. 이후 보정량은 크기가 매번 직전의 40% 이하라면 남은 보정 합의 절댓값 상한은? | The first omitted correction in an AI ensemble has magnitude at most 0.12. Each later magnitude is at most 40% of the previous one. What bounds the magnitude of the remaining sum?",
    0.2,
    "",
    "40%를 공비의 상한으로 씁니다. | Use 40% as the maximum ratio.",
    "0.12+0.048+…=0.12/(1−0.4)=0.2가 상한입니다. | The upper bound is 0.12+0.048+…=0.12/(1−0.4)=0.2."
   ],
   [
    "축열조에서 다음 회수 열량은 최대 6 kWh입니다. 이후 회수량이 매번 직전의 r배 이하일 때 남은 총량 상한을 8 kWh 이하로 유지할 최대 r은? | The next heat recovery from a store is at most 6 kWh. Each later recovery is at most r times its predecessor. What largest r keeps the remaining heat bound at or below 8 kWh?",
    0.25,
    "",
    "6/(1−r)≤8을 풀어 보세요. | Solve 6/(1−r)≤8.",
    "1−r≥6/8=0.75이므로 r은 최대 1−0.75=0.25입니다. | Since 1−r≥6/8=0.75, the largest r is 1−0.75=0.25."
   ]
  ],
  [
   "꼬리의 폭으로 코시 조건 확인하기 | Testing the Cauchy condition with tail width",
   "n번째 이후의 모든 값이 한 구간 안에 있으면 그중 어느 두 항의 거리도 구간 폭 이하입니다. 이런 폭을 원하는 만큼 작게 만들 수 있으면 극한을 몰라도 코시 조건을 확인할 수 있습니다. | If every term from index n onward lies in one interval, its width bounds the distance between any two of those terms. Widths tending to zero establish the Cauchy condition without knowing the limit.",
   [
    "학습 단계 n 이후 모든 가중치가 [c−2/n, c+4/n]에 있습니다. n=30일 때 이 구간이 보장하는 두 가중치 사이 거리의 상한은? | All weights from training step n onward lie in [c−2/n, c+4/n]. At n=30, what upper bound does this give on the distance between two such weights?",
    0.2,
    "",
    "오른쪽 끝에서 왼쪽 끝을 뺍니다. | Subtract the lower endpoint from the upper one.",
    "양 끝점에서 공통항 c가 소거되어 (4+2)/30=0.2입니다. | The c terms cancel, giving (4+2)/30=0.2."
   ],
   [
    "열수요 계산에서 n회 이후 모든 추정치가 폭 15/n kW인 구간에 있습니다. 폭이 처음으로 0.6 kW 미만이 되는 정수 n은? | From iteration n onward, all heat demand estimates fit inside an interval of width 15/n kW. What is the first positive integer n for which this width is below 0.6 kW?",
    26,
    "",
    "너비가 정확히 0.6이면 제외합니다. | A width of exactly 0.6 does not qualify.",
    "15/0.6=25에서 폭은 경계와 같습니다. 첫 허용 값은 25+1=26입니다. | At 15/0.6=25 the width equals the threshold. The first qualifying index is 25+1=26."
   ]
  ],
  [
   "기울기 한계로 필요한 간격 구하기 | Minimum separation from a slope bound",
   "닫힌 구간에서 연속이고 내부에서 미분 가능한 함수의 평균 기울기는 어딘가의 도함숫값과 같습니다. 도함수의 크기가 M 이하라면 출력 차이 D를 만들려면 입력 간격이 적어도 D/M이어야 합니다(M>0). | For a function continuous on the closed interval and differentiable inside, the average slope equals a derivative somewhere inside. If the derivative magnitude is bounded by M>0, an output change D requires an input gap of at least D/M.",
   [
    "미분 가능한 예측 점수의 도함수 크기가 항상 2.5 이하입니다. 점수가 0.2에서 0.95로 바뀌려면 입력 차이가 최소 얼마여야 하나요? | A differentiable predictor has derivative magnitude at most 2.5. What minimum input gap is required for the score to go from 0.2 to 0.95?",
    0.3,
    "",
    "점수 차이를 먼저 구하세요. | Start with the score change.",
    "점수 차이는 0.95−0.2=0.75이므로 간격은 적어도 0.75/2.5=0.3입니다. | The score changes by 0.95−0.2=0.75, requiring a gap of at least 0.75/2.5=0.3."
   ],
   [
    "미분 가능한 축전지 충전 에너지가 4분 동안 3 kWh 늘었습니다. 이 구간의 순간 충전 전력 최댓값이 존재한다면 적어도 몇 kW인가요? | Differentiable stored energy rises by 3 kWh in 4 minutes. If a peak charging power exists on this interval, how many kW must it reach at least?",
    45,
    "kW",
    "분을 시간으로 바꿔 평균 전력을 구하세요. | Convert minutes to hours before averaging.",
    "어느 순간의 전력은 평균 3/(4/60)=45 kW와 같으므로 최댓값은 그 이상입니다. | At some instant power equals the average 3/(4/60)=45 kW. The peak is at least this high."
   ]
  ],
  [
   "어느 구간을 더 나눌까 | Choosing an interval to refine",
   "한 구간이 상합과 하합의 차이에 보태는 양은 폭과 함수의 진동폭(상한−하한)의 곱입니다. 분할 전 기여량에서 두 자식 구간의 기여량을 빼면 실제로 줄인 불확실성을 알 수 있습니다. | Each interval adds its width times its range (supremum minus infimum) to the upper–lower sum gap. Subtract the two new contributions from the old one to see how much refinement reduces uncertainty.",
   [
    "폭 4인 입력 구간에서 AI 손실의 진동폭은 5입니다. 반으로 나누니 각 구간의 진동폭이 2와 3입니다. 적분 상합과 하합의 차이가 얼마나 줄었나요? | AI loss has range 5 across an input interval of width 4. After bisecting it the ranges are 2 and 3. By how much does the gap between upper and lower integral sums shrink?",
    10,
    "",
    "각 작은 구간의 폭은 2입니다. | Each new interval has width 2.",
    "처음 차이는 4×5=20이고 새 차이는 2×2+2×3=10이므로 20−10=10만큼 줄었습니다. | The gap falls from 4×5=20 to 2×2+2×3=10, a decrease of 20−10=10."
   ],
   [
    "3시간 동안 전력 범위는 2~8 kW입니다. 첫 1시간에는 2~5 kW, 다음 2시간에는 4~8 kW라면 분할로 발전량 상하한 폭이 몇 kWh 줄어드나요? | Power ranges from 2 to 8 kW over 3 h, from 2 to 5 in the first hour and 4 to 8 over the next 2 h. How many kWh does partitioning remove from the energy bound gap?",
    7,
    "kWh",
    "길이가 다른 두 구간에 각자의 폭을 곱하세요. | Weight the two ranges by their different durations.",
    "원래 폭은 3×6=18, 새 폭은 1×3+2×4=11입니다. 18−11=7 kWh가 줄었습니다. | The old gap is 3×6=18 and the new one is 1×3+2×4=11. The saving is 18−11=7 kWh."
   ]
  ],
  [
   "균등 오차에서 누적 오차로 | From uniform to accumulated error",
   "구간 전체에서 두 적분 가능한 함수의 차이의 크기가 ε 이하라면 적분값 차이의 크기는 구간 길이×ε 이하입니다. 오차가 쌓일 수 있는 최대 넓이를 직사각형으로 감싸는 셈입니다. | If two integrable functions differ by at most ε everywhere, their integrals differ by at most interval length times ε. A rectangle covers the entire area where error can accumulate.",
   [
    "AI가 구간 [−2,3]에서 적분 가능한 함수값을 모든 점에서 오차 0.04 이하로 근사합니다. 근사함수도 적분 가능할 때 두 적분값 차이의 절댓값 상한은? | An AI approximation and its target are integrable on [−2,3] and differ by at most 0.04 everywhere. What upper bound follows for the absolute difference of their integrals?",
    0.2,
    "",
    "구간 길이를 구하세요. | Find the interval length.",
    "구간 길이가 3−(−2)=5이므로 상한은 5×0.04=0.2입니다. | The interval length is 3−(−2)=5, giving a bound of 5×0.04=0.2."
   ],
   [
    "6시간 동안 두 연속 전력 곡선의 적분값 차이를 1.8 kWh 이하로 보장하려 합니다. 직사각형 상한에서 허용할 수 있는 최대 균등 오차는 몇 kW인가요? | Over 6 h, two continuous power curves must give energy totals within 1.8 kWh. What is the largest uniform power error in kW allowed by the rectangle bound?",
    0.3,
    "kW",
    "허용 넓이를 시간으로 나누세요. | Divide the allowed area by duration.",
    "6ε≤1.8이므로 ε는 최대 1.8/6=0.3 kW입니다. | Since 6ε≤1.8, the largest ε is 1.8/6=0.3 kW."
   ]
  ]
 ]
};
