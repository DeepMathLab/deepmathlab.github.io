const enrichment={
 "paper": [
  "Joint yaw-induction control optimization for wind farms",
  "2026",
  "https://wes.copernicus.org/articles/11/4623/2026/",
  "Heck 연구팀은 자동미분으로 터빈 방향과 추력을 조절할 때 단지 출력이 얼마나 변하는지 계산했다. 두 터빈을 한 풍향에서 모의한 결과, 두 설정을 함께 최적화한 경우와 추력 계수를 고정하고 방향을 조정한 경우의 출력 증가율 차이는 통계적으로 뚜렷하지 않았다. 4강에서 구한 최댓값도 다른 조건에서 다시 비교해 보자. | Heck and colleagues used automatic differentiation to find how farm power responds to rotor direction and thrust. In two-turbine simulations at one wind direction, gains from joint control were statistically indistinguishable from gains with yaw control at constant thrust coefficient. Revisit the maximum in lesson 4 under a different constraint."
 ],
 "topics": [
  [
   "접선으로 가까운 값 예측하기 | Predict a nearby value with a tangent",
   "현재 기울기 f′(a)에 짧은 이동량 h를 곱하면 값의 변화량을 어림할 수 있다. 예측값은 여기에 출발값을 더한 f(a)+h f′(a)이다. 곡선이 많이 휘면 먼 곳까지 이 기울기를 쓰기 어렵다. | Multiply the current slope f′(a) by a short step h to estimate the change. Add the starting value to predict f(a)+h f′(a). On a sharply bending curve the same slope can give a poor prediction farther away.",
   [
    "신경망의 손실이 L(w)=(w−5)²이다. w=3에서 그은 접선으로 w=3.2의 손실을 어림하면? | A network has loss L(w)=(w−5)². Use the tangent at w=3 to estimate the loss at w=3.2.",
    3.2,
    "",
    "L′(w)=2(w−5)이고 h는 두 가중치의 차이다. | Use L′(w)=2(w−5) and take h as the change in weight.",
    "L(3)=4, L′(3)=−4이다. 접선 예측값은 4−4×0.2=3.2이다. 식에 직접 넣은 값 3.24와 0.04 차이 난다. | L(3)=4 and L′(3)=−4. The tangent gives 4−4×0.2=3.2. Direct substitution gives 3.24, a gap of 0.04."
   ],
   [
    "풍력 단지 출력이 지금 8 MW이고 순간 변화율은 −0.6 MW/min이다. 접선으로 30초 뒤 출력을 예측하면? | A wind farm produces 8 MW with a current rate of −0.6 MW/min. What does the tangent predict 30 seconds later?",
    7.7,
    "MW",
    "변화율의 시간 단위에 맞춰 초를 분으로 바꾼다. | Match the time unit in the rate by converting seconds to minutes.",
    "30초는 0.5분이므로 변화량은 −0.6×0.5=−0.3 MW이다. 예상 출력은 8−0.3=7.7 MW이다. | In 0.5 min the estimated change is −0.6×0.5=−0.3 MW. The forecast is 8−0.3=7.7 MW."
   ]
  ],
  [
   "누적량이 가장 클 때 | When does the total peak?",
   "유입률에서 유출률을 빼면 저장량의 기울기가 된다. 이 값이 양에서 음으로 바뀌는 시각에는 저장량이 국소적으로 가장 크다. 전체 구간의 최댓값을 찾으려면 양 끝도 살핀다. | Inflow minus outflow gives the slope of the stored amount. A change from positive to negative marks a local maximum. Check both endpoints too when looking for the largest total on the whole interval.",
   [
    "AI 서버의 대기 작업이 처음 10개이다. 0~4분 동안 순증가율을 분당 6−2t개로 연속 근사한다. t는 분 단위다. 최대 대기량은? | An AI server starts with 10 queued jobs. Approximate the net rate as 6−2t jobs per minute for t from 0 to 4 minutes. What is the peak queue size?",
    19,
    "",
    "순증가율이 0이 될 때까지 삼각형 넓이를 더한다. | Add the triangular area up to the zero of the net rate.",
    "t=3에서 증가가 감소로 바뀐다. 그때까지 6×3/2=9개가 늘어 최대 대기량은 10+9=19개이다. | The rate changes sign at t=3. The queue gains 6×3/2=9 jobs by then, so its peak is 10+9=19 jobs."
   ],
   [
    "열손실을 포함한 축열조의 순유입 열률이 처음 2시간은 4 kW, 다음 3시간은 −2 kW이다. 처음 12 kWh가 있다면 최대 저장 열량은? | Net heat input to a thermal store, including losses, is 4 kW for 2 hours and −2 kW for the next 3. Starting with 12 kWh, what is the maximum stored heat?",
    20,
    "kWh",
    "순유입 부호가 바뀌기 직전의 저장량을 찾는다. | Find the stored heat at the change of sign.",
    "처음 2시간에 4×2=8 kWh가 늘어 최고 12+8=20 kWh가 된다. 이후 6 kWh가 줄어 마지막에는 14 kWh가 남는다. | The first 2 hours add 4×2=8 kWh, giving a peak of 12+8=20 kWh. The store then loses 6 kWh and ends at 14 kWh."
   ]
  ],
  [
   "같은 누적량을 내는 일정한 속도 | A steady rate with the same total",
   "누적량을 구간 길이로 나누면 같은 넓이를 갖는 직사각형의 높이인 평균 변화율을 얻는다. 구간 길이가 다르면 각 속도에 해당 시간을 곱한 뒤 합한다. | Dividing the accumulated amount by the duration gives the height of an equal-area rectangle, the average rate. For unequal intervals, weight each rate by its duration before adding.",
   [
    "추론 서버가 처음 2초 동안 초당 30개, 그 뒤 6초 동안 초당 10개의 요청을 처리했다면 전체 평균 처리율은 초당 몇 개인가? | An inference server handles 30 requests per second for 2 seconds and 10 per second for the next 6. What is its overall rate in requests per second?",
    15,
    "",
    "각 구간의 처리 건수를 먼저 센다. | Count completed requests in each interval first.",
    "총 30×2+10×6=120건이다. 8초로 나누면 초당 15건이다. 낮은 처리율이 더 오래 지속됐다. | The server handles 30×2+10×6=120 requests. Dividing by 8 gives 15 per second. The lower rate lasted longer."
   ],
   [
    "수전해 장치의 소비 전력이 1시간 동안 2 kW에서 6 kW까지 직선으로 증가한 뒤 3시간 동안 6 kW를 유지한다. 4시간 평균 전력은? | An electrolyzer ramps linearly from 2 to 6 kW in 1 hour, then holds 6 kW for 3 hours. What is its average power over all 4 hours?",
    5.5,
    "kW",
    "첫 구간의 사다리꼴과 둘째 구간의 직사각형 넓이를 더한다. | Add a trapezoid for the ramp and a rectangle for steady operation.",
    "사용량은 (2+6)×1/2+6×3=22 kWh이다. 평균은 22/4=5.5 kW이다. | Energy use is (2+6)×1/2+6×3=22 kWh. The average is 22/4=5.5 kW."
   ]
  ],
  [
   "허용 구간 끝에서 찾는 최적값 | An optimum at a boundary",
   "도함수가 0인 지점이 허용 범위를 벗어날 수 있다. 닫힌 구간에서 미분 가능한 함수를 최적화할 때는 구간 안의 정지점과 양 끝에서 함수값을 비교한다. | A point with zero derivative can lie outside the allowed range. To optimize a smooth function on a closed interval, compare the values at interior stationary points and both endpoints.",
   [
    "AI 예측 두 개를 섞을 때 첫 예측의 비중 w는 0~1이다. 검증 손실 (w−1.4)²+2를 가장 작게 하는 w는? | When blending two AI forecasts, the share w of the first must lie from 0 to 1. Which w minimizes the validation loss (w−1.4)²+2?",
    1,
    "",
    "제곱항을 가장 작게 하는 허용값을 찾는다. | Find the allowed weight closest to the center of the square.",
    "정지점 1.4는 허용 범위 밖이다. 손실은 w=0에서 3.96, w=1에서 2.16이므로 w=1을 택한다. | The stationary point 1.4 is out of range. Loss falls from 3.96 at w=0 to 2.16 at w=1, so choose w=1."
   ],
   [
    "태양열 집열판을 놓을 직사각형의 둘레는 40 m이다. 한 변 x를 2~8 m로 제한할 때 최대 넓이는? | A rectangular solar collector field has perimeter 40 m. If side x must be between 2 and 8 m, what is the largest area?",
    96,
    "m²",
    "다른 변은 20−x이다. 가장 넓을 때의 x와 넓이를 구별한다. | The other side is 20−x. Distinguish the maximizing side from the area.",
    "A=x(20−x)의 기울기 20−2x가 허용 구간에서 양수다. x=8에서 A=8×12=96 m²이다. | The slope of A=x(20−x) is 20−2x, positive throughout the interval. At x=8 the area is 8×12=96 m²."
   ]
  ]
 ]
};
