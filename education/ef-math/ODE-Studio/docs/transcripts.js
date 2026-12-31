const transcripts = {
  "euler-en": [
    [
      0.0,
      8.0,
      "We start at height one. How high will we be half a unit later?"
    ],
    [
      8.0,
      16.0,
      "Our equation says the slope at each point equals its height."
    ],
    [
      16.0,
      24.0,
      "Euler’s method uses the starting slope to estimate the rise over one step."
    ],
    [
      24.0,
      32.0,
      "Move right by one half. With a slope of one, the rise is also one half."
    ],
    [
      32.0,
      40.0,
      "Add the rise to the starting height. Euler’s estimate is one point five."
    ],
    [
      40.0,
      48.0,
      "The exact curve steepens as it rises. Our straight path ends below it."
    ],
    [
      48.0,
      56.0,
      "The vertical gap at the same time is the absolute error, about zero point one four nine."
    ],
    [
      56.0,
      64.0,
      "Split the step in two. The first half step takes us to one point two five."
    ],
    [
      64.0,
      72.0,
      "Use one point two five as the new slope. How much did the error shrink?"
    ]
  ],
  "euler-ko": [
    [
      0.0,
      8.0,
      "처음 높이는 일입니다. 영 점 오만큼 오른쪽으로 가면 높이는 얼마일까요?"
    ],
    [
      8.0,
      16.0,
      "이 문제에서는 어느 점에서나 기울기가 그 점의 높이와 같습니다."
    ],
    [
      16.0,
      24.0,
      "오일러법에서는 출발점의 기울기로 한 걸음 동안의 높이 변화를 어림합니다."
    ],
    [
      24.0,
      32.0,
      "가로로 영 점 오만큼 가는 동안 기울기 일을 유지하면 높이도 영 점 오만큼 늘어납니다."
    ],
    [
      32.0,
      40.0,
      "처음 높이 일에 변화량 영 점 오를 더하면 예측값은 일 점 오입니다."
    ],
    [
      40.0,
      48.0,
      "정확한 해는 높아질수록 가팔라집니다. 직선으로 가면 곡선보다 낮게 도착합니다."
    ],
    [
      48.0,
      56.0,
      "같은 시점에서 두 높이의 차이를 재면 절대 오차가 약 영 점 일 사 구입니다."
    ],
    [
      56.0,
      64.0,
      "한 걸음을 반으로 나눠 봅시다. 첫 번째 짧은 걸음의 도착 높이는 일 점 이 오입니다."
    ],
    [
      64.0,
      72.0,
      "두 번째 걸음에서는 새 높이 일 점 이 오를 기울기로 씁니다. 오차는 얼마나 줄었나요?"
    ]
  ],
  "pendulum-en": [
    [
      0.0,
      6.0,
      "Why do two identical pendulums move differently in this simulation?"
    ],
    [
      6.0,
      12.0,
      "We ignore friction. Theta is the angle and omega is the angular velocity."
    ],
    [
      12.0,
      18.0,
      "For small swings, the restoring torque is proportional to the angle."
    ],
    [
      18.0,
      24.0,
      "The bob starts at rest, so Euler keeps the angle unchanged on the first step."
    ],
    [
      24.0,
      30.0,
      "Fourth-order Runge-Kutta samples four slopes. This gives a more accurate first step."
    ],
    [
      30.0,
      36.0,
      "We take a step every tenth of a second. Watch the orange peaks."
    ],
    [
      36.0,
      42.0,
      "The orange swings grow wider. The mint dots stay close to the dashed white curve."
    ],
    [
      42.0,
      48.0,
      "After six seconds, Euler is off by about zero point three two radians."
    ],
    [
      48.0,
      54.0,
      "At this step size, Euler adds four percent to the computed energy each step."
    ],
    [
      54.0,
      60.0,
      "What happens to the angle error if we take twice as many steps in six seconds?"
    ],
    [
      60.0,
      66.0,
      "Euler’s error drops to about zero point one three radians. Try a smaller step."
    ]
  ],
  "pendulum-ko": [
    [
      0.0,
      6.0,
      "같은 높이에서 놓은 두 진자가 왜 다르게 움직일까요?"
    ],
    [
      6.0,
      12.0,
      "마찰은 없습니다. 세타는 각도이고 오메가는 각속도입니다."
    ],
    [
      12.0,
      18.0,
      "작은 각도에선 중심에서 멀수록 복원력이 커져요."
    ],
    [
      18.0,
      24.0,
      "처음 속도가 영이라서 오일러법은 첫걸음에 각도를 그대로 둡니다."
    ],
    [
      24.0,
      30.0,
      "룽게 쿠타 사차 방법은 기울기를 네 번 구해 첫걸음부터 오차를 줄입니다."
    ],
    [
      30.0,
      36.0,
      "영 점 일 초마다 계산합니다. 주황색 선의 봉우리를 살펴보세요."
    ],
    [
      36.0,
      42.0,
      "주황색 진폭만 눈에 띄게 커집니다. 민트색 점은 흰 점선과 거의 겹칩니다."
    ],
    [
      42.0,
      48.0,
      "육 초 뒤 오일러법의 각도 오차는 약 영 점 삼이 라디안입니다."
    ],
    [
      48.0,
      54.0,
      "이 간격에서 오일러법으로 계산한 에너지는 매번 사 퍼센트씩 늘어요."
    ],
    [
      54.0,
      60.0,
      "같은 육 초를 두 배 더 잘게 나누면 각도 오차가 어떻게 될까요?"
    ],
    [
      60.0,
      66.0,
      "오일러법의 오차가 약 영 점 일삼 라디안으로 줄었습니다. 직접 바꿔 보세요."
    ]
  ],
  "rk4-en": [
    [
      0.0,
      8.0,
      "How close can we get if we check four slopes within one step?"
    ],
    [
      8.0,
      16.0,
      "Find the first slope at the start. In this problem, height gives the slope."
    ],
    [
      16.0,
      24.0,
      "Try half a step with the first slope. The second slope is one point two five."
    ],
    [
      24.0,
      32.0,
      "Start again with the second slope. The time is the same, but the trial height changes."
    ],
    [
      32.0,
      40.0,
      "Try a full step from the start using the third slope. Read the fourth slope there."
    ],
    [
      40.0,
      48.0,
      "These four slopes belong to a single step. Count each middle slope twice."
    ],
    [
      48.0,
      56.0,
      "We counted six contributions. Divide their sum by six to get the weighted mean slope."
    ],
    [
      56.0,
      64.0,
      "Multiply the mean slope by the step size. Add that rise to the starting height."
    ],
    [
      64.0,
      72.0,
      "The two points nearly overlap. Look at the fourth digit after the decimal point."
    ],
    [
      72.0,
      80.0,
      "With four slope calculations each, how does one R K four step compare with four Euler steps?"
    ]
  ],
  "rk4-ko": [
    [
      0.0,
      8.0,
      "같은 한 걸음 안에서 기울기를 네 번 살피면 얼마나 정확해질까요?"
    ],
    [
      8.0,
      16.0,
      "첫 기울기는 출발점에서 구합니다. 이 문제에서는 높이가 곧 기울기입니다."
    ],
    [
      16.0,
      24.0,
      "첫 기울기로 절반만 가 봅시다. 예상 높이 일 점 이 오가 두 번째 기울기입니다."
    ],
    [
      24.0,
      32.0,
      "출발점에서 두 번째 기울기로 다시 절반만 갑니다. 같은 시각에 높이가 다르죠?"
    ],
    [
      32.0,
      40.0,
      "세 번째 기울기로 처음부터 한 걸음을 가 봅니다. 여기서 마지막 기울기를 구합니다."
    ],
    [
      40.0,
      48.0,
      "네 값은 한 걸음에 쓸 후보 기울기입니다. 가운데 두 값은 두 번씩 셉니다."
    ],
    [
      48.0,
      56.0,
      "모두 여섯 번 셌으니 합을 육으로 나눕니다. 이 가중 평균이 한 걸음의 기울기입니다."
    ],
    [
      56.0,
      64.0,
      "평균 기울기에 걸음 크기를 곱하고 처음 높이에 더합니다. 이제 한 걸음이 끝났습니다."
    ],
    [
      64.0,
      72.0,
      "정확한 해와 거의 겹칩니다. 소수점 아래 네 번째 자리에서 차이가 보이네요."
    ],
    [
      72.0,
      80.0,
      "기울기를 네 번 계산할 수 있다면, 오일러법 네 걸음과 비교해 볼까요?"
    ]
  ]
};
