const enrichment={
 "paper": [
  "Learning Hamiltonian Dynamics at Scale: A Differential-Geometric Approach",
  "2026",
  "https://proceedings.mlr.press/v306/friedl26a.html",
  "Friedl 연구팀은 물리계의 많은 변수를 적은 수로 압축하면서 위치와 운동량의 관계를 보존하고 그 안에서 운동을 학습했다. 실험에서 예측은 안정적이었다. 3강의 진자처럼 에너지를 추적해 보자. 모형에 보존 구조를 넣어도 시간을 끊어 계산할 때 별도의 오차가 생길 수 있다. | Friedl and colleagues compressed physical states while preserving the geometric relation between position and momentum, then learned dynamics in that space. They reported stable predictions in their tests. Track energy as in the lesson 3 pendulum. Time stepping can still introduce error even with conservation built into a model."
 ],
 "topics": [
  [
   "한 걸음을 두 번으로 나누기 | Split one step into two",
   "전진 오일러법으로 시간 h 뒤를 구할 때 h/2씩 두 번 가면 중간 상태에서 기울기를 새로 계산할 수 있다. 한 번에 갔을 때와의 차이는 시간 간격에 대한 민감도를 보여 준다. 정확한 오차를 알려면 기준해가 필요하다. | Two forward Euler steps of size h/2 let you update the slope at the halfway state. Compare against one full step to see sensitivity to step size. Measuring the actual error requires a reference solution.",
   [
    "학습한 상태 방정식은 y′=4−y이고 처음 y=0이다. 전진 오일러법으로 0.5씩 두 번 진행할 때 y(1)의 근삿값은? | A learned state equation is y′=4−y with initial y=0. Estimate y(1) with two forward Euler steps of 0.5.",
    3,
    "",
    "첫 단계의 새 y로 다음 기울기를 다시 계산한다. | Recompute the second slope with the new y.",
    "첫 값은 0+0.5×4=2다. 새 기울기는 4−2=2이므로 다음 값은 2+0.5×2=3이다. 한 번에 가면 4가 나온다. | First get 0+0.5×4=2. The slope becomes 4−2=2, giving 2+0.5×2=3. A single full step would give 4."
   ],
   [
    "축전기 전압이 V′=(12−V)/2를 따른다. 시간은 초, 처음 전압은 0 V이다. 전진 오일러법의 2초 한 단계 결과에서 1초 두 단계 결과를 빼면? | A capacitor follows V′=(12−V)/2 with time in seconds and initial voltage 0 V. Using forward Euler, subtract the result of two 1-second steps from the result of one 2-second step.",
    3,
    "V",
    "첫 기울기는 6 V/s다. 작은 단계에서는 1초 뒤 기울기가 달라진다. | The initial slope is 6 V/s. Recalculate it after a second for the smaller steps.",
    "큰 단계는 2×6=12 V이다. 작은 단계는 6 V를 거쳐 6+(12−6)/2=9 V가 된다. 차이는 12−9=3 V이다. | The full step gives 2×6=12 V. Two shorter steps reach 6 V and then 6+(12−6)/2=9 V. The difference is 12−9=3 V."
   ]
  ],
  [
   "네 기울기의 단위와 가중치 | Weights and units of four slopes",
   "RK4에서 k₁부터 k₄까지를 변화율로 정의하면 중간의 두 기울기에 두 배의 가중치를 준다. (k₁+2k₂+2k₃+k₄)/6은 여전히 변화율이다. 시간 간격을 한 번 곱해 얻은 변화량을 출발값에 더한다. | When k₁ through k₄ are rates, RK4 gives double weight to the middle pair. The expression (k₁+2k₂+2k₃+k₄)/6 is still a rate. Multiply by the step length once and add the increment to the starting state.",
   [
    "신경 미분방정식에서 한 상태값이 5로 시작한다. RK4의 네 단계 변화율이 순서대로 1, 2, 3, 4이고 시간 간격은 0.4이다. 새 상태값은? | A neural ODE state starts at 5. Its four RK4 stage rates are 1, 2, 3, 4 in order, with step size 0.4. What is the updated state?",
    6,
    "",
    "가중치 1, 2, 2, 1의 합은 6이다. | The weights 1, 2, 2, 1 sum to 6.",
    "가중평균은 (1+4+6+4)/6=2.5이다. 따라서 새 값은 5+0.4×2.5=6이다. | The weighted rate is (1+4+6+4)/6=2.5. Update to 5+0.4×2.5=6."
   ],
   [
    "풍력 회전자의 초기 각속도는 2 rad/s이고 관성모멘트는 4 kg·m²이다. 0.5초 동안 RK4 단계별 각가속도가 4, 3, 3, 2 rad/s²라면 마지막 회전 에너지는? | A wind rotor starts at 2 rad/s with inertia 4 kg·m². RK4 stage accelerations over 0.5 s are 4, 3, 3, 2 rad/s². What is its final rotational energy?",
    24.5,
    "J",
    "각속도를 먼저 갱신하고 에너지 Iω²/2를 계산한다. | Update angular speed first, then compute Iω²/2.",
    "가중평균은 (4+6+6+2)/6=3 rad/s²이다. 각속도는 2+0.5×3=3.5 rad/s가 되어 에너지는 4×3.5²/2=24.5 J이다. | Weighted acceleration is (4+6+6+2)/6=3 rad/s². Speed reaches 2+0.5×3=3.5 rad/s, so energy is 4×3.5²/2=24.5 J."
   ]
  ],
  [
   "진자 에너지의 상대 오차 | Relative energy error in a pendulum",
   "손실이나 외력이 없는 진자는 운동에너지와 위치에너지의 합이 일정하다. 초기 에너지 E₀가 양수이면 (E−E₀)/E₀로 방향과 크기를 함께 본다. 같은 에너지에서도 진자가 다른 방향으로 움직일 수 있으므로 각도와 속도도 확인한다. | For an undriven lossless pendulum, kinetic and potential energies sum to a constant. With positive initial energy E₀, (E−E₀)/E₀ shows the size and sign of drift. Also check angle and velocity, since two states can have equal energy but opposite motion.",
   [
    "마찰 없는 자유 진자의 초기 에너지는 5 J다. AI 모형이 나중에 운동에너지 3.2 J와 위치에너지 1.6 J를 예측했다. 같은 기준을 쓸 때 부호 있는 상대 에너지 오차는 몇 %인가? | A frictionless free pendulum starts with 5 J. A learned model later predicts 3.2 J kinetic and 1.6 J potential energy using the same reference. What is the signed relative energy error in percent?",
    -4,
    "%",
    "두 에너지를 더한 뒤 초기 에너지를 뺀다. | Sum both energies before subtracting the initial energy.",
    "예측 합은 3.2+1.6=4.8 J다. (4.8−5)/5×100=−4%이므로 모형에서 에너지가 줄었다. | Predicted energy is 3.2+1.6=4.8 J. The result (4.8−5)/5×100=−4% means the model lost energy."
   ],
   [
    "발전 부하를 뗀 무손실 자유 진자가 최저점 기준 에너지 8 J로 출발한다. 모의 계산에서 최저점을 지날 때 질량 1 kg인 추의 속력이 4.2 m/s다. 부호 있는 상대 에너지 오차는 몇 %인가? | A lossless free pendulum with the generator disconnected starts with 8 J relative to its lowest point. In simulation its 1 kg bob crosses that point at 4.2 m/s. What is the signed relative energy error in percent?",
    10.25,
    "%",
    "최저점의 위치에너지는 0이다. 추의 운동에너지는 mv²/2이다. | Potential energy is zero at the bottom. Use mv²/2 for the bob.",
    "계산 에너지는 1×4.2²/2=8.82 J다. (8.82−8)/8×100=10.25%로 늘어난 0.82 J는 수치 오차다. | Computed energy is 1×4.2²/2=8.82 J. The drift is (8.82−8)/8×100=10.25%. The excess 0.82 J is a numerical error."
   ]
  ]
 ]
};
