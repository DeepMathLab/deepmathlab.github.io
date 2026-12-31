const enrichment={
 "paper": [
  "SPDNet: Seasonal-Periodic Decomposition Network for Advanced Residential Demand Forecasting",
  "2025",
  "https://arxiv.org/abs/2503.22485",
  "Nematirad 연구팀의 사전공개 논문은 1강의 일주기처럼 반복되는 패턴을 고속 푸리에 변환으로 찾아 신경망에 반영했다. 미국 캔자스주의 여섯 가구에서 예측 오차를 줄였다고 보고했다. 15분 간격 자료의 하루가 96칸이라는 점을 이용해 다른 지역에서도 이 주기가 강한지 검토해 보자. | In a preprint, Nematirad and colleagues used a fast Fourier transform to find cycles like the daily pattern in lesson 1 and fed them into a neural network. They reported lower forecast errors on six Kansas homes. A day spans 96 quarter-hour samples. Test whether that cycle is also prominent elsewhere."
 ],
 "topics": [
  [
   "하루에 여러 번 나타나는 고조파 | Harmonics that repeat within a day",
   "기본 주기가 T이면 n번째 고조파는 같은 시간에 n번 진동해 주기가 T/n이다. 관측 간격으로 이 주기를 나누면 한 번 반복되는 데 필요한 표본 간격 수가 나온다. | For a base period T, harmonic n completes n cycles in that time and has period T/n. Divide this by the sampling interval to find how many sample intervals span one cycle.",
   [
    "AI 부하 예측기에 15분마다 자료를 넣는다. 24시간을 기본 주기로 한 3차 고조파 한 주기는 몇 표본 간격인가? | A load predictor receives a sample every 15 minutes. How many sample intervals span one cycle of the third harmonic of a 24-hour day?",
    32,
    "",
    "한 시간에는 15분 간격이 네 번 있다. | There are four 15-minute intervals per hour.",
    "3차 고조파의 주기는 24/3=8시간이다. 8×4=32칸이다. | The third harmonic has period 24/3=8 hours, giving 8×4=32 intervals."
   ],
   [
    "전력 수요가 P(t)=50+8cos(2πt/24)+3cos(4πt/24) MW이다. t는 자정부터 지난 시간이다. 정오의 수요는? | Demand is P(t)=50+8cos(2πt/24)+3cos(4πt/24) MW, where t is hours after midnight. What is demand at noon?",
    45,
    "MW",
    "정오까지 기본파는 반 주기, 2차 고조파는 한 주기를 돈다. | At noon the base wave has run half a cycle and the second harmonic a full cycle.",
    "t=12일 때 cos π=−1, cos 2π=1이다. 수요는 50−8+3=45 MW이다. | At t=12, cos π=−1 and cos 2π=1. Demand is 50−8+3=45 MW."
   ]
  ],
  [
   "진동 자료에서 강성 추정하기 | Infer stiffness from oscillation data",
   "감쇠와 외력이 없는 용수철에서 질량 m, 변위 x, 가속도 a는 ma=−kx로 연결된다. x가 0에 가까우면 가속도 오차가 k=−ma/x에 크게 반영된다. 평형점에서 떨어진 자료를 골라 보자. | For a free undamped spring, mass m, displacement x and acceleration a satisfy ma=−kx. Near x=0, acceleration errors are magnified in k=−ma/x. Choose a sample away from equilibrium.",
   [
    "영상 AI가 자유 진동 중인 2 kg 추의 변위를 0.04 m, 가속도를 −1.2 m/s²로 추정했다. 감쇠가 없을 때 용수철 상수는? | A vision model estimates a displacement of 0.04 m and acceleration of −1.2 m/s² for a freely vibrating 2 kg mass. With no damping, what is the spring constant?",
    60,
    "N/m",
    "복원력은 변위와 부호가 반대다. | The restoring force has the opposite sign to displacement.",
    "복원력은 2×(−1.2)=−2.4 N이다. k=−(−2.4)/0.04=60 N/m이다. | The restoring force is 2×(−1.2)=−2.4 N. Thus k=−(−2.4)/0.04=60 N/m."
   ],
   [
    "진동 발전기에서 전기 부하를 뗀 이상적인 추의 질량은 1 kg이다. 변위 0.1 m에서 가속도가 −4 m/s²라면 이 순간 용수철 에너지는? 감쇠와 외력은 없다. | An ideal vibration harvester with its electrical load disconnected has a 1 kg mass. At 0.1 m displacement its acceleration is −4 m/s². With no damping or external drive, what is the spring energy then?",
    0.2,
    "J",
    "k를 먼저 구하고 kx²/2를 쓴다. | Solve for k first, then use kx²/2.",
    "k=−1×(−4)/0.1=40 N/m이다. 용수철 에너지는 40×0.1²/2=0.2 J이다. | First k=−1×(−4)/0.1=40 N/m. Stored spring energy is 40×0.1²/2=0.2 J."
   ]
  ],
  [
   "반감기와 제곱에 비례하는 양 | Half-life and squared quantities",
   "지수적으로 감소하는 양은 반감기마다 직전 값의 절반이 된다. 그 양을 제곱하면 매번 1/4이 된다. 축전기의 전압과 저장 에너지는 이처럼 다른 속도로 감소한다. | An exponentially decaying quantity halves in each half-life. Its square falls to one quarter each time. This explains why stored capacitor energy decays faster than voltage.",
   [
    "시계열 AI에서 과거 관측의 가중치가 6분마다 절반이 된다. 처음 0.8이었다면 18분 뒤 가중치는? | In a time-series model the weight on an old observation halves every 6 minutes. Starting at 0.8, what is its weight after 18 minutes?",
    0.1,
    "",
    "경과 시간을 반감기로 나눈다. | Divide the elapsed time by the half-life.",
    "18/6=3번 반으로 줄어 0.8×(1/2)³=0.1이다. | There are 18/6=3 halvings, giving 0.8×(1/2)³=0.1."
   ],
   [
    "일정한 저항을 통해 방전하는 축전기의 전압 반감기는 5초이다. 처음 에너지가 32 J이면 10초 뒤 남은 에너지는? | A capacitor discharges through a fixed resistance with a voltage half-life of 5 s. If it starts with 32 J, how much energy remains after 10 s?",
    2,
    "J",
    "정전용량 C가 일정하면 에너지는 CV²/2이다. | At constant capacitance C, energy is CV²/2.",
    "두 번 반감된 전압은 처음의 1/4이다. 에너지는 32×(1/4)²=2 J이다. | After two halvings the voltage fraction is 1/4. Energy is 32×(1/4)²=2 J."
   ]
  ],
  [
   "진동 속도와 손실 전력 | Vibration speed and power loss",
   "점성 댐퍼의 힘은 −cv이고 소산 전력은 cv²이다. 진동 속도가 사인파이면 한 주기 동안 속도 제곱의 평균은 최대 속도 제곱의 절반이다. 속도 자체의 평균이 0이어도 발열은 남는다. | A viscous damper exerts −cv and dissipates power cv². For sinusoidal velocity, mean square speed over a cycle is half the squared peak speed. Heating persists even when mean velocity is zero.",
   [
    "AI 진동 모형이 한 주기의 네 등간격 속도를 0, 2, 0, −2 m/s로 예측한다. c=3 N·s/m이면 네 표본으로 추정한 평균 소산 전력은? | An AI vibration model predicts four equally spaced velocity samples of 0, 2, 0, −2 m/s in a cycle. With c=3 N·s/m, what mean dissipated power do the samples imply?",
    6,
    "W",
    "각 속도를 먼저 제곱한 뒤 평균을 낸다. | Square each velocity before averaging.",
    "속도 제곱 평균은 (0+4+0+4)/4=2 m²/s²이다. 평균 전력은 3×2=6 W이다. | Mean square speed is (0+4+0+4)/4=2 m²/s². Mean power is 3×2=6 W."
   ],
   [
    "풍력 타워의 댐퍼가 최대 속도 0.4 m/s로 사인파 진동을 한다. c=500 N·s/m이고 1분이 정수 개 주기라면 이 시간에 발생한 열은? | A tower damper moves sinusoidally at peak speed 0.4 m/s. Its c is 500 N·s/m. How much heat is generated in a minute spanning a whole number of cycles?",
    2400,
    "J",
    "평균 전력에 초 단위 시간을 곱한다. | Multiply mean power by elapsed seconds.",
    "평균 소산 전력은 500×0.4²/2=40 W이다. 60초간 발생한 열은 40×60=2400 J이다. | Mean dissipated power is 500×0.4²/2=40 W. Over 60 seconds it releases 40×60=2400 J."
   ]
  ]
 ]
};
