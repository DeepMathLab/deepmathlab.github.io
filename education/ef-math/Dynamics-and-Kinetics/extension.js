const enrichment={
 "paper": [
  "PhysDuo: Learning Self and Pairwise Contact Dynamics for Compositional Multi-Object Simulation",
  "2026",
  "https://arxiv.org/abs/2612.16958",
  "PhysDuo 공개 전자원고는 충돌 단원의 선운동량 조건을 두 물체의 접촉 예측에 넣었습니다. 저자들은 MOVi 모의 장면에서 기존 신경망보다 여러 물체의 운동을 더 정확히 예측했다고 보고했습니다. 실제 장치의 반발계수는 별도의 실험으로 확인해야 합니다. | The PhysDuo preprint applies linear momentum constraints from the collision lesson to pairwise contact predictions. The authors report more accurate multi-object motion than earlier neural simulators on simulated MOVi scenes. A real device’s restitution coefficient still requires experimental checks."
 ],
 "topics": [
  [
   "속도 예측에서 빠진 힘 찾기 | Inferring a missing force from velocity",
   "한 축에서 힘이 일정하면 속도 변화에 질량을 곱하고 걸린 시간으로 나누어 알짜힘을 얻습니다. 여기서 알려진 힘의 합을 빼면 설명되지 않은 힘이 남습니다. 음수는 기준 방향의 반대입니다. | With constant forces along one axis, multiply the velocity change by mass and divide by elapsed time. Subtract the known forces from this net force. A negative remainder acts against the positive axis.",
   [
    "AI가 질량 3 kg인 수레의 속도가 2초에 1에서 5 m/s로 변한다고 예측합니다. 알려진 힘은 +10 N입니다. 힘이 일정할 때 추가로 필요한 힘은 부호를 포함해 몇 N인가요? | AI predicts a 3 kg cart changes velocity from 1 to 5 m/s in 2 s. A known force is +10 N. Assuming constant forces, what additional signed force in N fits the prediction?",
    -4,
    "N",
    "속도 변화율에서 알짜힘을 구하세요. | Use the rate of velocity change for the net force.",
    "알짜힘은 3×(5−1)/2=6 N입니다. 나머지는 6−10=−4 N입니다. | Net force is 3×(5−1)/2=6 N. The remainder is 6−10=−4 N."
   ],
   [
    "전동 승강기가 50 kg 추를 정지 상태에서 위로 3초 만에 6 m/s까지 일정하게 가속합니다. 중력가속도 10 m/s², 저항 무시 시 줄의 장력은 몇 N인가요? | An electric hoist accelerates a 50 kg weight uniformly upward from rest to 6 m/s in 3 s. With gravity 10 m/s² and no drag, what is the cable tension in N?",
    600,
    "N",
    "위쪽을 양으로 두면 알짜힘은 장력에서 무게를 뺀 값입니다. | With up positive, net force equals tension minus weight.",
    "가속도는 6/3=2 m/s²입니다. 장력은 50×(2+10)=600 N입니다. | Acceleration is 6/3=2 m/s². Tension is 50×(2+10)=600 N."
   ]
  ],
  [
   "거리에 따라 달라지는 힘의 일 | Work under a variable force",
   "이동 방향의 힘을 거리의 함수로 그리면 그래프 아래 부호 있는 넓이가 일입니다. 힘이 거리에 따라 직선으로 변하면 양 끝 힘의 평균에 이동 거리를 곱합니다. 알짜힘의 일은 운동에너지 변화입니다. | Work is the signed area under the force–distance graph along the motion. For force linear in distance, multiply the average of its two endpoint values by distance. Net work changes kinetic energy.",
   [
    "AI가 직진 로봇의 알짜힘을 4 m 동안 2 N에서 8 N까지 거리에 따라 선형으로 예측합니다. 초기 운동에너지가 6 J이면 마지막 운동에너지는 몇 J인가요? | AI predicts net force along a robot’s path rises linearly with distance from 2 to 8 N over 4 m. With initial kinetic energy 6 J, what is the final value in J?",
    26,
    "J",
    "일을 초기 운동에너지에 더하세요. | Add work to the initial kinetic energy.",
    "일은 (2+8)×4/2=20 J입니다. 마지막 값은 6+20=26 J입니다. | Work is (2+8)×4/2=20 J. Final energy is 6+20=26 J."
   ],
   [
    "회생제동 저항력의 크기가 거리 5 m에 걸쳐 40 N에서 20 N으로 선형 감소합니다. 제동기가 흡수한 일의 70%를 저장하면 몇 J인가요? | Regenerative braking force magnitude drops linearly with distance from 40 to 20 N over 5 m. How many J are stored at 70% conversion of absorbed work?",
    105,
    "J",
    "차량이 잃는 에너지의 크기를 구합니다. | Find the magnitude of energy removed from the vehicle.",
    "흡수량은 (40+20)×5/2=150 J입니다. 저장량은 0.7×150=105 J입니다. | Absorbed work is (40+20)×5/2=150 J. Storage is 0.7×150=105 J."
   ]
  ],
  [
   "반대 방향 충격량 합치기 | Combining opposing impulses",
   "충격량은 힘과 시간 그래프의 부호 있는 넓이입니다. 방향이 바뀌어도 구간별 충격량을 부호와 함께 더합니다. 알짜힘의 충격량이 운동량 변화입니다. 이를 총시간으로 나누면 평균 힘입니다. | Impulse is signed area under a force–time graph. Add the signed contributions even when force reverses. For the net force, the total equals the momentum change. Divide by elapsed time for the mean force.",
   [
    "AI가 2 kg 물체에 작용하는 알짜힘을 처음 0.5초간 +12 N, 다음 0.25초간 −8 N으로 예측합니다. 초기 속도 −1 m/s라면 최종 속도는 몇 m/s인가요? | AI predicts a net force of +12 N for 0.5 s then −8 N for 0.25 s on a 2 kg body. Starting at −1 m/s, what is its final velocity in m/s?",
    1,
    "m/s",
    "총충격량을 질량으로 나누면 속도 변화입니다. | Divide total impulse by mass for the velocity change.",
    "충격량은 12×0.5−8×0.25=4 N·s입니다. 속도는 −1+4/2=1 m/s입니다. | Impulse is 12×0.5−8×0.25=4 N·s. Velocity is −1+4/2=1 m/s."
   ],
   [
    "파력 발전기 부표에 파도가 2초간 +30 N, 이어서 3초간 −10 N의 힘을 가합니다. 5초 동안 파도가 가한 평균 힘은 부호를 포함해 몇 N인가요? | A wave pushes a generator buoy with +30 N for 2 s then −10 N for 3 s. What is the signed mean wave force over 5 s in N?",
    6,
    "N",
    "각 힘에 지속 시간을 곱하세요. | Weight each force by its duration.",
    "총충격량은 30×2−10×3=30 N·s입니다. 평균은 30/5=6 N입니다. | Total impulse is 30×2−10×3=30 N·s. Mean force is 30/5=6 N."
   ]
  ],
  [
   "회전축의 순간 동력 | Instantaneous shaft power",
   "축이 작은 각도 Δθ만큼 돌 때 일정한 토크 τ가 한 일은 τΔθ입니다. 걸린 시간 Δt로 나누면 평균 동력입니다. Δt가 0에 가까워질 때의 극한이 순간 동력 P=τω입니다. 각속도는 rad/s로 쓰고 회전을 방해하는 토크에는 반대 부호를 붙입니다. | A constant torque τ does work τΔθ through angle Δθ. Divide by Δt for mean power. As Δt tends to zero, the limit is instantaneous power P=τω. Use rad/s for angular speed and an opposing sign for resisting torque.",
   [
    "로봇 AI가 관절 각속도 +5 rad/s에서 구동 토크 +9 N·m, 저항 토크 −3 N·m를 예측합니다. 순간 알짜 동력은 몇 W인가요? | Robot AI predicts drive torque +9 N·m and resisting torque −3 N·m at +5 rad/s. What is the instantaneous net power in W?",
    30,
    "W",
    "토크를 먼저 합합니다. | Add the signed torques first.",
    "알짜 토크는 9−3=6 N·m입니다. 동력은 6×5=30 W입니다. | Net torque is 9−3=6 N·m. Power is 6×5=30 W."
   ],
   [
    "터빈 축이 발전기에 40 N·m의 토크를 20 rad/s로 전달합니다. 효율이 85%일 때 전기 출력은 몇 W인가요? | A turbine shaft delivers 40 N·m to a generator at 20 rad/s. At 85% efficiency, what is the electrical output in W?",
    680,
    "W",
    "축동력에 효율을 곱합니다. | Multiply shaft power by efficiency.",
    "축동력은 40×20=800 W입니다. 전기 출력은 800×0.85=680 W입니다. | Shaft power is 40×20=800 W. Electrical output is 800×0.85=680 W."
   ]
  ],
  [
   "정해진 수평 거리에서의 높이 | Height at a chosen horizontal distance",
   "공기 저항을 무시하고 수평 속도 u가 양수이면 거리 x까지 걸리는 시간은 x/u입니다. 이 시간을 수직 변위 wt−gt²/2에 넣습니다. w는 초기 수직 속도이며 발사 높이도 더해야 합니다. | Without drag and with positive horizontal speed u, travel time to x is x/u. Substitute it into vertical displacement wt−gt²/2, where w is initial vertical velocity. Add the launch height.",
   [
    "AI 궤적 모델에서 공을 높이 1 m에서 수평 8 m/s, 위로 6 m/s로 발사합니다. 공기 저항 없이 g=10 m/s²이면 수평 4 m 지점의 높이는 몇 m인가요? | An AI trajectory model launches a ball at height 1 m with speeds 8 m/s horizontally and 6 m/s upward. Neglect drag and take g=10 m/s². What is its height in metres at x=4 m?",
    2.75,
    "m",
    "도달 시간은 4/8초입니다. | Travel time is 4/8 seconds.",
    "t=0.5 s입니다. 높이는 1+6×0.5−5×0.5²=2.75 m입니다. | At t=0.5 s, height is 1+6×0.5−5×0.5²=2.75 m."
   ],
   [
    "수력 실험 장치의 물줄기가 수평 속도 3 m/s로 6 m 떨어진 수차에 닿습니다. 수차 입구는 분사점보다 2 m 낮습니다. 저항 없이 g=10 m/s²일 때 초기 위쪽 속도는 몇 m/s인가요? | A hydro rig jet reaches a wheel 6 m away with horizontal speed 3 m/s. Its inlet lies 2 m below the nozzle. With no drag and g=10 m/s², what upward launch speed is needed in m/s?",
    9,
    "m/s",
    "수직 변위는 −2 m입니다. | Vertical displacement is −2 m.",
    "t=6/3=2 s이므로 −2=2w−5×2²입니다. w=(20−2)/2=9 m/s입니다. | With t=6/3=2 s, −2=2w−5×2². Thus w=(20−2)/2=9 m/s."
   ]
  ],
  [
   "위로 당길 때의 마찰 한계 | Friction under an upward pull",
   "수평면에서 물체가 들리지 않고 수직 가속도가 없으면 수직항력은 무게에서 위로 당기는 힘을 뺀 값입니다. 따라서 같은 수평 힘이라도 위쪽 성분이 커지면 최대 정지 마찰력이 작아집니다. | On a level surface with contact maintained and no vertical acceleration, normal force equals weight minus upward pull. Increasing that pull lowers the maximum static friction even if the horizontal force stays fixed.",
   [
    "로봇 AI가 무게 100 N 상자를 위로 20 N, 수평으로 26 N 당깁니다. 수직 가속도는 0, 정지 마찰계수는 0.4입니다. 미끄럼 한계까지 수평 힘의 여유는 몇 N인가요? | A robot policy pulls a 100 N box upward with 20 N and horizontally with 26 N. With zero vertical acceleration and static friction coefficient 0.4, how much horizontal force margin remains in N?",
    6,
    "N",
    "최대 마찰력에서 현재 수평 힘을 뺍니다. | Subtract the current horizontal pull from the friction limit.",
    "수직항력은 100−20=80 N입니다. 여유는 0.4×80−26=6 N입니다. | Normal force is 100−20=80 N. The margin is 0.4×80−26=6 N."
   ],
   [
    "수평 바닥에 놓인 무게 200 N 전지 모듈에 수평 힘 60 N이 작용합니다. 정지 마찰계수 0.5, 수직 가속도 0일 때 정지 상태를 유지할 수 있는 최대 위쪽 당김은 몇 N인가요? | A 200 N battery module on a level floor is pulled horizontally with 60 N. With static friction coefficient 0.5 and zero vertical acceleration, what is the largest upward pull in N consistent with rest?",
    80,
    "N",
    "최소 수직항력을 구하세요. | Find the minimum normal force.",
    "수직항력은 최소 60/0.5=120 N입니다. 따라서 위로 200−120=80 N까지 가능합니다. | Minimum normal force is 60/0.5=120 N. The maximum upward pull is 200−120=80 N."
   ]
  ],
  [
   "질량이 다른 두 물체의 충돌 | Collisions with unequal masses",
   "일직선 충돌에서 외부 충격량이 무시되면 전체 운동량은 보존됩니다. 둘째 물체가 정지해 있다면 충돌 뒤 속도 차이는 v₂−v₁=e u₁입니다. v₁을 이 식으로 바꿔 운동량 식에 넣습니다. | With negligible external impulse in a head-on collision, total momentum is conserved. If body two starts at rest, separation speed satisfies v₂−v₁=e u₁. Substitute v₁ from this relation into the momentum equation.",
   [
    "AI 충돌 모형에서 2 kg 물체가 +6 m/s로 정지한 1 kg 물체와 정면충돌합니다. 반발계수 0.5, 외부 충격량 0일 때 1 kg 물체의 충돌 후 속도는 몇 m/s인가요? | In an AI contact model, a 2 kg body moving at +6 m/s hits a stationary 1 kg body head-on. With restitution 0.5 and zero external impulse, what is the 1 kg body’s final velocity in m/s?",
    6,
    "m/s",
    "v₁=v₂−3을 운동량 식에 넣으세요. | Substitute v₁=v₂−3 in the momentum equation.",
    "초기 운동량은 2×6=12입니다. 2(v₂−3)+v₂=12이므로 v₂=18/3=6 m/s입니다. | Initial momentum is 2×6=12. From 2(v₂−3)+v₂=12, v₂=18/3=6 m/s."
   ],
   [
    "축전 장치 모형의 1 kg 추와 정지한 3 kg 추가 일직선에서 충돌해 붙습니다. 첫 추의 초기 속도는 8 m/s입니다. 외부 충격량이 없다면 줄어든 운동에너지는 몇 J인가요? | In a storage model, a 1 kg mass moving at 8 m/s hits a stationary 3 kg mass head-on and they stick. With zero external impulse, how many J of kinetic energy are lost?",
    24,
    "J",
    "붙은 두 물체의 공통 속도를 구합니다. | Find the shared velocity after impact.",
    "공통 속도는 8/4=2 m/s입니다. 감소량은 (1×8²−4×2²)/2=24 J입니다. | Shared velocity is 8/4=2 m/s. The loss is (1×8²−4×2²)/2=24 J."
   ]
  ],
  [
   "각운동량이 같을 때 필요한 일 | Work at fixed angular momentum",
   "외부 토크가 0인 고정축 모형에서는 L=Iω가 일정합니다. 회전 에너지 Iω²/2에 ω=L/I를 넣으면 L²/(2I)입니다. 관성모멘트 I가 작아질 때 에너지 증가는 안으로 당긴 힘의 일로 설명됩니다. | In a fixed-axis model with zero external torque, L=Iω stays constant. Substitute ω=L/I into Iω²/2 to get L²/(2I). An inward pull can supply the energy increase as inertia I falls.",
   [
    "AI가 외부 토크가 없는 회전체에서 각운동량 12 kg·m²/s, 관성모멘트가 6에서 3 kg·m²로 변할 때 회전 에너지 증가를 예측합니다. 이 증가량은 몇 J이어야 하나요? | An AI model predicts the rotational energy gain when inertia drops from 6 to 3 kg·m² at angular momentum 12 kg·m²/s and zero external torque. What gain in J is consistent?",
    12,
    "J",
    "같은 L로 두 회전 에너지를 계산하세요. | Evaluate both energies with the same L.",
    "처음 144/(2×6)=12 J, 나중 144/(2×3)=24 J로 증가량은 24−12=12 J입니다. | Initially 144/(2×6)=12 J and finally 144/(2×3)=24 J. The gain is 24−12=12 J."
   ],
   [
    "외부 토크 없이 각운동량 20 kg·m²/s인 축전용 회전체의 관성모멘트를 조절합니다. 회전 에너지를 50 J로 맞추려면 마지막 관성모멘트는 몇 kg·m²인가요? | A storage rotor has angular momentum 20 kg·m²/s and no external torque. What final moment of inertia in kg·m² yields rotational energy of 50 J?",
    4,
    "kg·m²",
    "에너지 식을 I에 대해 푸세요. | Solve the energy expression for I.",
    "I=L²/(2E)이므로 20²/(2×50)=4 kg·m²입니다. | With I=L²/(2E), we get 20²/(2×50)=4 kg·m²."
   ]
  ]
 ]
};
