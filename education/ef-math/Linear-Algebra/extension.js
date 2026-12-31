const enrichment={
 "paper": [
  "A Deep-Learning Enhanced Gappy Proper Orthogonal Decomposition Method for Conjugate Heat Transfer Problem",
  "2025",
  "https://arxiv.org/abs/2508.20633",
  "Hajisharifi 연구팀의 사전공개 논문은 냉장고의 드문드문 놓인 센서와 열전달 모의 결과로 내부 온도 분포를 복원한다. 신경망을 결합한 방법이 기존 방식보다 이 사례에서 오차가 작았다. 4강의 최소제곱으로 몇 가지 온도 패턴의 비중을 정할 때 센서가 각 패턴을 구별할 수 있을지 생각해 보자. | In a preprint, Hajisharifi and colleagues reconstructed temperatures inside a refrigerator from sparse sensors and heat transfer simulations. Adding a neural network improved accuracy over conventional reconstruction in this case. When fitting the weights of several temperature patterns by least squares in lesson 4, ask whether the sensors can distinguish those patterns."
 ],
 "topics": [
  [
   "두 기록이 주는 정보 구별하기 | Do two records add independent information?",
   "두 일차방정식에서 미지수의 계수 쌍이 서로 비례하지 않으면 두 직선은 한 점에서 만난다. 한 변수를 없앤 뒤 남은 계수가 0이 아닌지 보고, 구한 두 값을 원래 식에 넣어 확인한다. | Two linear equations in two variables give a unique intersection when their coefficient pairs are not proportional. Eliminate one variable, check for a nonzero coefficient on the other, then test both values in the original equations.",
   [
    "예측기 y=ax+b가 훈련점 (1,7), (3,15)를 정확히 지난다. 입력이 0일 때의 예측값은? | A predictor y=ax+b fits training points (1,7) and (3,15) exactly. What does it predict at input zero?",
    3,
    "",
    "두 식을 빼서 b를 지운 뒤 다시 구한다. | Eliminate b by subtraction, then recover it.",
    "3a+b−(a+b)=15−7이므로 a=4다. b=7−4=3이고 4×3+3=15도 맞는다. 입력이 0이면 b만 남는다. | Subtract to get 2a=15−7, so a=4. Then b=7−4=3 and 4×3+3=15 checks. Only b remains at zero input."
   ],
   [
    "2 kW 펌프와 5 kW 펌프의 운전 시간을 합하면 9시간이고 총사용량은 30 kWh이다. 각 펌프가 정격으로만 돌았다면 5 kW 펌프의 운전 시간은? | A 2 kW pump and a 5 kW pump log 9 total pump-hours and use 30 kWh. Both run at rated power when on. How long does the 5 kW pump run?",
    4,
    "h",
    "시간 식의 두 배를 에너지 식에서 뺀다. | Subtract twice the hours equation from the energy equation.",
    "x+y=9, 2x+5y=30에서 3y=30−18=12다. y=4 h, x=5 h이면 2×5+5×4=30 kWh이다. | From x+y=9 and 2x+5y=30, get 3y=30−18=12. With y=4 h and x=5 h, the check gives 2×5+5×4=30 kWh."
   ]
  ],
  [
   "원점 밖의 점을 중심으로 회전하기 | Rotate around a point away from the origin",
   "중심 c를 먼저 빼면 그 점이 임시 원점이 된다. 상대 위치를 회전한 뒤 c를 다시 더한다. 위쪽이 양의 y축이면 반시계 90° 회전은 (x,y)를 (−y,x)로 보낸다. | Subtract the center c to make it a temporary origin, rotate the offset, then add c back. With positive y upward, a 90° counterclockwise turn maps (x,y) to (−y,x).",
   [
    "이미지 학습 자료를 늘리려고 위쪽이 +y인 좌표계에서 표식 (7,5)를 (4,4) 둘레로 반시계 90° 돌린다. 새 x좌표는? | To augment image training data with y upward, rotate a landmark (7,5) by 90° counterclockwise about (4,4). What is its new x-coordinate?",
    3,
    "px",
    "표식과 회전 중심의 좌표 차부터 구한다. | Start with the offset of the landmark from the pivot.",
    "(7,5)−(4,4)=(3,1)을 돌리면 (−1,3)이다. 중심을 더하면 (3,7)이므로 x=3이다. | Rotate (7,5)−(4,4)=(3,1) to (−1,3). Adding the pivot gives (3,7), so x=3."
   ],
   [
    "태양 추적기의 축은 (2,1) m, 센서는 (5,3) m에 있다. 위가 +y인 평면에서 축 둘레로 시계 방향 90° 돌리면 센서의 새 y좌표는? | A solar tracker pivots at (2,1) m and carries a sensor at (5,3) m. With y upward, what is the new y-coordinate after a 90° clockwise turn?",
    -2,
    "m",
    "시계 방향 90° 회전은 (x,y)를 (y,−x)로 바꾼다. | Clockwise rotation by 90° maps (x,y) to (y,−x).",
    "상대 위치 (3,2)를 돌려 (2,−3)을 얻는다. 축 좌표를 더한 (4,−2) m에서 y=−2 m이다. | Rotate the offset (3,2) to (2,−3). Add the pivot to get (4,−2) m, so y=−2 m."
   ]
  ],
  [
   "평균과 차이를 따로 추적하기 | Track a mean and a difference separately",
   "두 값이 동시에 자기 값의 1−r배와 상대 값의 r배를 더해 갱신되면 평균은 그대로이고 두 값의 차이는 매번 1−2r배가 된다. 같은 방향으로 움직이는 성분과 반대로 움직이는 성분은 각각 고유값 1과 1−2r를 갖는다. | If each value mixes a fraction r of the other with 1−r of itself simultaneously, the mean stays fixed. The difference scales by 1−2r at each step. The common and opposing modes have eigenvalues 1 and 1−2r respectively.",
   [
    "그래프 신경망의 두 노드 점수는 10과 2다. 두 노드가 동시에 자기 점수의 75%와 이웃 점수의 25%를 더하는 과정을 두 번 거치면 점수 차의 크기는? | Two graph network nodes score 10 and 2. Both simultaneously mix 75% of their own score with 25% of the other at each step. What is the absolute gap after two steps?",
    2,
    "",
    "차이에 곱하는 수는 0.75−0.25이다. | The gap multiplier is 0.75−0.25.",
    "처음 차이는 10−2=8이다. 한 번에 절반씩 줄어 8×0.5²=2가 된다. | The initial gap is 10−2=8. It halves twice to 8×0.5²=2."
   ],
   [
    "열용량이 같은 두 축열조가 80°C와 40°C에서 시작한다. 외부 손실 없이 한 단계마다 두 온도 차가 절반이 된다. 두 단계 뒤 더 뜨거운 조의 온도는? | Two stores of equal heat capacity start at 80°C and 40°C. With no external losses the gap halves each step. What is the warmer temperature after two steps?",
    65,
    "°C",
    "평균보다 높은 양은 그때 온도 차의 절반이다. | The warmer store is half the current gap above the mean.",
    "평균은 (80+40)/2=60°C다. 남은 차이는 40/4=10 K이므로 높은 쪽은 60+10/2=65°C다. | The mean stays at (80+40)/2=60°C. The gap is now 40/4=10 K, so the warmer store is at 60+10/2=65°C."
   ]
  ],
  [
   "반복 관측과 가중 최소제곱 | Repeated readings and weighted least squares",
   "여러 관측을 하나의 상수로 맞출 때 가중 제곱오차의 합이 가장 작은 값은 가중평균이다. 각 값에 양의 가중치를 곱한 뒤 더하고 가중치의 합으로 나눈다. 가중치 3은 같은 관측을 세 번 넣는 효과가 있다. | A constant minimizing a weighted sum of squared errors is the weighted mean. Sum the values times their positive weights, then divide by the total weight. A weight of 3 acts like three copies of a reading.",
   [
    "예측 모델이 목표값 2, 5, 8에 같은 상수만 출력한다. 가중치가 각각 1, 1, 4라면 가중 제곱오차 합을 최소화하는 출력은? | A model gives one constant prediction for targets 2, 5, 8. With weights 1, 1, 4, which output minimizes the weighted sum of squared errors?",
    6.5,
    "",
    "분모에 자료 수 대신 가중치의 합을 쓴다. | Divide by the sum of the weights.",
    "가중합은 2+5+4×8=39다. 총가중치 6으로 나누면 6.5이다. | The weighted sum is 2+5+4×8=39. Divide by the total weight of 6 to get 6.5."
   ],
   [
    "전력계의 표시값에서 기준값을 뺀 오차가 2 kW, −1 kW이고 가중치는 각각 3, 1이다. 보정 뒤 가중 제곱오차 합을 최소화하려면 모든 표시값에 얼마를 더할까? | A meter reads 2 kW above and 1 kW below a reference, with weights 3 and 1 respectively. What constant should be added to all readings to minimize weighted squared error?",
    -1.25,
    "kW",
    "오차의 가중평균을 구해 부호를 바꾼다. | Negate the weighted mean of the errors.",
    "평균 오차는 (3×2−1)/4=1.25 kW이다. 표시값이 평균적으로 높으므로 −1.25 kW를 더한다. | The mean error is (3×2−1)/4=1.25 kW. The meter reads high on average, so add −1.25 kW."
   ]
  ]
 ]
};
