const enrichment={
 "paper": [
  "Newton's Lantern: A Reinforcement Learning Framework for Finetuning AC Power Flow Warm Start Models",
  "2026",
  "https://arxiv.org/abs/2605.11102",
  "Bose 연구팀의 사전공개 논문은 교류 전력망의 전압을 구할 때 뉴턴법의 반복 횟수를 이용해 초기값을 제안하는 모형을 훈련했다. 세 시험 전력망에서 평균 반복 횟수가 가장 적었지만 다른 운전 조건의 수렴까지 보장할 수는 없다. 3강에서 초기값을 바꾸며 반복 횟수와 마지막 잔차를 함께 기록해 보자. | In a preprint, Bose and colleagues used Newton iteration counts to train a model that proposes starting values for AC power flow. It had the lowest mean iteration count on three test grids. Convergence elsewhere remains open. In lesson 3, vary the starting point and record both the step count and the final residual."
 ],
 "topics": [
  [
   "남은 구간으로 오차 제한하기 | Bound the error from the remaining interval",
   "연속 함수의 양 끝값 부호가 다르면 그 사이에 근이 있다. 이분법으로 부호가 다른 구간을 n번 골라 남기면 폭은 처음의 1/2ⁿ이다. 그 뒤 남은 구간의 중점을 답으로 쓰면 최대 오차는 남은 폭의 절반이다. | Opposite endpoint signs for a continuous function bracket a root. After n bisections the retained width is the original width divided by 2ⁿ. Returning the midpoint of that final interval bounds the error by half its width.",
   [
    "신경망의 연속 점수 함수가 입력 −4와 4에서 서로 반대 부호다. 근을 정확히 만나지 않고 구간을 세 번 반으로 줄인 뒤 남은 중점을 쓰면 입력 오차의 상한은? | A continuous neural score has opposite signs at inputs −4 and 4. After three halvings without hitting a root, what is the error bound for the final midpoint?",
    0.5,
    "",
    "처음 폭은 8이다. 마지막 구간의 반지름을 묻는다. | Start with width 8 and find the radius of the last interval.",
    "구간 폭은 8/2³=1이다. 남은 구간의 근과 중점 사이 거리는 최대 1/2=0.5이다. | Width drops to 8/2³=1. The midpoint is at most 1/2=0.5 from a root in the interval."
   ],
   [
    "히터의 목표 전류가 0~16 A에 있다. 연속인 전력 오차의 부호로 매번 근을 포함한 구간을 반으로 줄인다. 남은 중점 오차를 0.25 A 이하로 보장하려면 최소 몇 번 줄여야 하는가? | A heater target lies between 0 and 16 A. Use signs of the continuous power error to halve the bracket each time. How many halvings guarantee final midpoint error at most 0.25 A?",
    5,
    "",
    "남은 구간의 폭은 0.5 A 이하여야 한다. | The final width must be at most 0.5 A.",
    "4회 뒤 폭은 16/16=1 A라서 오차 상한은 0.5 A다. 5회 뒤 폭은 0.5 A, 오차 상한은 0.25 A다. | Four halvings leave width 16/16=1 A and error bound 0.5 A. Five leave width 0.5 A and error bound 0.25 A."
   ]
  ],
  [
   "간격이 다른 자료의 사다리꼴 | Trapezoids at irregular times",
   "인접한 측정값 사이를 직선으로 잇는다. 각 구간의 넓이는 양 끝값의 평균에 그 구간 길이를 곱한 값이다. 시간 간격이 제각각일 때는 구간별로 길이를 다시 계산한다. | Connect successive samples with straight segments. Each trapezoid has area equal to its endpoint average times that interval’s length. Recompute each width when the sampling times are uneven.",
   [
    "AI 서버의 요청 도착률 예측이 0, 1, 4초에 각각 초당 2, 6, 4건이다. 사다리꼴 공식으로 4초간 예상 요청 수를 구하면? | An AI server forecasts arrival rates of 2, 6, 4 requests per second at 0, 1, 4 seconds. How many arrivals does trapezoidal integration predict over 4 seconds?",
    19,
    "",
    "두 번째 구간의 길이는 4−1초다. | The second width is 4−1 seconds.",
    "첫 구간은 (2+6)×1/2=4건, 다음은 (6+4)×3/2=15건이다. 합은 19건이다. | The first interval contributes (2+6)×1/2=4 arrivals and the second (6+4)×3/2=15. The total is 19."
   ],
   [
    "발전기 출력이 0, 30, 120분에 각각 10, 14, 6 kW다. 사다리꼴 공식으로 총발전량을 추정하면? | Generator readings are 10, 14, 6 kW at 0, 30, 120 minutes. Use trapezoids to estimate total generation.",
    21,
    "kWh",
    "폭을 각각 0.5시간과 1.5시간으로 바꾼다. | Use interval widths of 0.5 and 1.5 hours.",
    "첫 구간은 (10+14)×0.5/2=6 kWh, 둘째는 (14+6)×1.5/2=15 kWh다. 합은 21 kWh이다. | The two areas are (10+14)×0.5/2=6 kWh and (14+6)×1.5/2=15 kWh. Their sum is 21 kWh."
   ]
  ],
  [
   "뉴턴 보정 뒤 잔차 확인하기 | Check the residual after a Newton update",
   "f′(x₀) ≠ 0일 때 접선의 영점 x₁=x₀−f(x₀)/f′(x₀)을 구해 원래 함수에 넣는다. 잔차 f(x₁)는 식이 얼마나 어긋나는지를 보여 준다. 근처의 기울기가 작으면 작은 잔차도 큰 위치 오차와 함께 나타날 수 있다. | When f′(x₀) ≠ 0, substitute the tangent intercept x₁=x₀−f(x₀)/f′(x₀) into the original equation. Its residual f(x₁) measures how far the equation is from balance. A small residual can accompany a large position error where the slope is shallow.",
   [
    "AI가 f(x)=x²−8의 양의 근으로 4를 제안했다. 뉴턴법으로 한 번 보정한 뒤 부호 있는 잔차 f(x₁)는? | An AI model suggests 4 for the positive root of f(x)=x²−8. After one Newton update, what is the signed residual f(x₁)?",
    1,
    "",
    "f′(4)=8로 보정량을 구하고 보정값을 다시 제곱한다. | Use f′(4)=8 for the correction, then square the updated value.",
    "f(4)=8이므로 x₁=4−8/8=3이다. 잔차는 f(3)=9−8=1이다. | Since f(4)=8, x₁=4−8/8=3. The residual is f(3)=9−8=1."
   ],
   [
    "2 Ω 히터의 목표 전력은 64 W이다. 전류 I에 대해 f(I)=2I²−64를 놓고 8 A에서 뉴턴법을 한 번 적용한다. 보정 뒤 실제 전력에서 목표 전력을 뺀 값은? | A 2 Ω heater targets 64 W. Starting at 8 A, take one Newton step on f(I)=2I²−64. What is the resulting power minus target power?",
    8,
    "W",
    "f′(I)=4I이다. 답은 전력 단위다. | Use f′(I)=4I and report the result in watts.",
    "f(8)=64 W, f′(8)=32 W/A이므로 전류는 8−64/32=6 A다. 잔차는 2×6²−64=8 W이다. | Since f(8)=64 W and f′(8)=32 W/A, current becomes 8−64/32=6 A. The residual is 2×6²−64=8 W."
   ]
  ],
  [
   "오일러법의 감쇠와 부호 반전 | Euler decay and sign reversal",
   "주변 온도와의 차이 u가 u′=−ku를 따르면 오일러법은 매번 u에 1−kh를 곱한다. 이 수가 −1과 0 사이면 크기는 줄어도 부호가 바뀐다. k가 양수인 정확한 지수 감쇠에서는 처음 부호가 유지된다. | For a temperature gap obeying u′=−ku, Euler multiplies u by 1−kh per step. A multiplier between −1 and 0 shrinks the magnitude while flipping the sign. Exact exponential decay with positive k preserves the initial sign.",
   [
    "신경망의 연속 상태가 u′=−3u를 따른다. 처음 u=8이고 시간 간격이 0.5일 때 전진 오일러법 두 단계 뒤 u는? | A network state follows u′=−3u from u=8. What is u after two forward Euler steps of size 0.5?",
    2,
    "",
    "곱셈 인수 1−3×0.5를 두 번 적용한다. | Apply the multiplier 1−3×0.5 twice.",
    "인수는 −0.5이다. 첫 단계는 8×(−0.5)=−4이고 둘째 단계는 −4×(−0.5)=2이다. | The multiplier is −0.5. The first step gives 8×(−0.5)=−4 and the second gives −4×(−0.5)=2."
   ],
   [
    "주변이 20°C인 곳에 60°C 인버터가 있다. 주변과의 차이가 분당 u′=−0.4u로 줄어든다. 3분 간격으로 전진 오일러법을 한 번 적용하면 예측 온도는? | An inverter starts at 60°C in 20°C air. Its temperature gap follows u′=−0.4u with time in minutes. What temperature does one 3-minute forward Euler step predict?",
    12,
    "°C",
    "온도 차에 인수를 곱하고 주변 온도를 더한다. | Multiply the gap by the Euler factor and add ambient temperature.",
    "처음 차이 40 K에 1−0.4×3=−0.2를 곱하면 −8 K다. 20−8=12°C는 시간 간격이 커서 생긴 비물리적 예측이다. | The initial gap of 40 K times 1−0.4×3=−0.2 gives −8 K. The prediction 20−8=12°C is an unphysical overshoot caused by the large step."
   ]
  ]
 ]
};
