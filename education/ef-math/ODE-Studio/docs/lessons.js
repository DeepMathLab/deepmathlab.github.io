const lessons = [
  {
    id:'euler', duration:'1:12',
    title:['기울기와 오일러법','Slopes and Euler’s method'],
    intro:['지금의 기울기로 다음 점을 예측해 봅니다.','Use the current slope to predict the next point.'],
    body:[
      ['시간 t에 따라 높이 y가 변해요. 순간의 변화율 y′는 그래프에 그은 접선의 기울기입니다. 이처럼 한 변수에 대한 미분이 들어간 식을 상미분방정식(ODE)이라고 해요.','Think of y as a height that changes with time t. Its rate of change y′ is the slope of the tangent line. An ordinary differential equation (ODE) involves derivatives with respect to a single variable.'],
      ['y′ = f(t, y)에서 f는 시각과 높이로 기울기를 정해 줍니다. 예를 들어 y′ = y는 ‘기울기가 지금 높이와 같다’는 규칙이에요. y(0) = 1이라는 출발점도 정해야 하나의 길이 정해집니다. 이때 1이 초기값이에요.','In y′ = f(t, y), f gives the slope at a given time and height. For example, y′ = y says the slope equals the current height. To pick a single path, we also need a starting value, called the initial value. Here y(0) = 1.'],
      ['오일러법은 한 구간에서 처음 기울기만 써요. n은 걸음 번호, h는 한 번에 가는 가로 거리, f는 기울기를 알려 주는 함수입니다.','Euler uses the initial slope throughout each step. The index n counts steps, h is the horizontal step size and f gives the slope.'],
      'yₙ₊₁ = yₙ + h f(tₙ, yₙ)<br>y₁ = 1 + 0.5 × 1 = 1.5',
      ['e는 약 2.71828인 수예요. 정확해 y = eᵗ로 구한 높이는 약 1.64872입니다. 곡선의 기울기는 점점 커지므로 처음 기울기만 쓴 값이 더 낮아요.','Here e is about 2.71828. The exact solution y = eᵗ gives about 1.64872. The curve gets steeper, so the first slope alone gives too small a rise.']
    ],
    question:['h = 0.25로 두 번 가면 t = 0.5에서 오일러법의 높이는 얼마일까요?','With two Euler steps of h = 0.25, what is the height at t = 0.5?'],
    choices:['1.5','1.5625','1.64872'],correct:1,
    hint:['첫걸음 뒤의 높이 1.25가 새 기울기예요.','After one step the height is 1.25. Use that as the new slope.'],
    why:['1.25 + 0.25 × 1.25 = 1.5625입니다. 기울기를 중간에 한 번 더 바꾼 덕분에 정확해에 가까워졌어요.','1.25 + 0.25 × 1.25 = 1.5625. Updating the slope halfway brings us closer to the exact answer.']
  },
  {
    id:'rk4',duration:'1:20',
    title:['네 기울기로 푸는 RK4','Four slopes with RK4'],
    intro:['룽게–쿠타법으로 한 걸음의 오차를 줄여 봅니다.','Try a Runge–Kutta step and measure the error.'],
    body:[
      ['곡선이 휘면 처음 기울기가 한 구간 전체를 대표하기 어려워요. 4차 룽게–쿠타법(RK4)은 출발점, 중간 두 곳, 끝에서 시험 삼아 기울기를 구합니다.','One starting slope can miss a bend. The fourth-order Runge–Kutta method (RK4) tests a slope at the start, twice in the middle and at the end.'],
      ['y′ = y, y(0) = 1, h = 0.5로 해 봅시다. 중간의 두 시각은 같지만, 예상하는 높이가 달라요. 매번 원래 출발점에 변화량을 더합니다.','Try y′ = y with y(0) = 1 and h = 0.5. The middle trials use the same time but different heights. Each trial starts from the original point.'],
      'k₁ = f(t, y) = 1<br>k₂ = f(t+h/2, y+hk₁/2) = 1.25<br>k₃ = f(t+h/2, y+hk₂/2) = 1.3125<br>k₄ = f(t+h, y+hk₃) = 1.65625',
      ['가운데 두 기울기를 두 번씩 세어서 총 여섯 몫으로 나눠요. 이 평균 기울기에 h를 곱해야 높이 변화량이 됩니다.','Count each middle slope twice, then divide by six. Multiply that weighted mean by h to get the change in height.'],
      'y₁ = y₀ + h(k₁ + 2k₂ + 2k₃ + k₄)/6<br>= 1.6484375'
    ],
    question:['기울기를 네 번 구할 수 있어요. t = 0.5까지 가는 두 방법 중 이 예에서 오차가 더 작은 쪽은?','With four slope evaluations to reach t = 0.5, which has less error in this example?'],
    choices:[['오일러법 4걸음','4 Euler steps'],['RK4 1걸음','1 RK4 step'],['같다','Equal']], correct:1,
    hint:['오일러법의 h는 0.125입니다. 1.125를 네 번 곱해 보세요.','Euler uses h = 0.125. Multiply 1.125 by itself four times.'],
    why:['정확한 높이는 약 1.64872입니다. 오일러법은 약 1.60181, RK4는 약 1.64844이므로 RK4가 더 가깝습니다.','The exact height is about 1.64872. Euler gives about 1.60181 and RK4 about 1.64844, so RK4 is closer.']
  },
  {
    id:'pendulum',duration:'1:06',
    title:['진자의 움직임과 오차','Pendulums and error'],
    intro:['진폭이 커지는 이유를 3D 진자로 알아봅니다.','See why a simulated pendulum swings farther.'],
    body:[
      ['진자를 살짝 당겨 놓으면 중력이 아래쪽으로 되돌립니다. 수직선과 이루는 각 θ와 그 각이 변하는 빠르기 ω를 한 쌍으로 기록해요.','Release a pendulum from a small angle. Gravity pulls it toward the bottom. Track the angle θ from vertical and its rate of change ω together.'],
      ['마찰이 없고 각도가 작으면 sin θ ≈ θ입니다. g/L = 4 s⁻²로 두고, 0.2 rad(약 11.5°)에서 정지 상태로 놓아요.','With no friction and a small angle, take sin θ ≈ θ. Let g/L = 4 s⁻² and release it from rest at 0.2 rad, about 11.5°.'],
      'θ′ = ω, &nbsp; ω′ = −4θ<br>θ(0) = 0.2, &nbsp; ω(0) = 0',
      ['오일러법은 두 값을 모두 이전 시점의 값으로 갱신합니다. h = 0.1초로 한 번 계산하면 다음과 같아요.','Euler updates both quantities from their old values. Here is one step of h = 0.1 seconds.'],
      'θ₁ = 0.2 + 0.1 × 0 = 0.2 rad<br>ω₁ = 0 − 0.1 × 4 × 0.2 = −0.08 rad/s',
      ['진폭은 중심에서 가장 멀리 벗어난 각도입니다. 이 선형 모형의 정확해 θ = 0.2 cos(2t)는 진폭이 일정해요. 계산으로 그린 진폭이 커진다면 시간 간격과 방법을 바꿔 확인하세요.','Amplitude is the largest angle from the center. In this linear model the exact angle θ = 0.2 cos(2t) keeps its amplitude. If your computed swing grows, try changing the step and method.']
    ],
    question:['영상을 따라 6초까지 계산하면 오일러법의 각도가 처음 진폭보다 커집니다. 이유는 무엇일까요?','After six seconds Euler gives an angle larger than the initial amplitude. Why?'],
    choices:[['마찰','Friction'],['외부에서 밀어 줌','A push'],['수치 오차','Numerical error']],correct:2,
    hint:['이 모형에는 마찰도, 바깥에서 미는 힘도 없습니다.','The model has neither friction nor external forcing.'],
    why:['한 걸음마다 ω² + 4θ²가 1 + 4h²배가 돼요. 실제로는 일정해야 할 양이 오일러법에서 늘어납니다.','Each Euler step multiplies ω² + 4θ² by 1 + 4h². This quantity should stay constant in the model.']
  }
];
