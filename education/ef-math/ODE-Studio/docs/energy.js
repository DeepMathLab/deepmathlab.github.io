const energyCases=[
 {
  title:['센서 전원의 충전 시점','When can the sensor switch on?'],
  context:['전압이 0 V인 축전기를 저항을 통해 일정한 5 V 전원에 연결합니다. 시간 상수 τ는 1초이고 센서는 전류를 뽑지 않은 채 전압이 4 V에 이르기를 기다립니다.','Connect an initially uncharged capacitor to a steady 5 V source through a resistor. The time constant τ is 1 s. A sensor waits for 4 V without drawing current during charging.'],
  task:['오일러법의 간격을 1초와 0.5초로 설정했을 때 각각 1초 뒤 전압이 4 V 이상일지 예측하세요. 그래프 바로 아래에서 1초의 전압을 정확해와 비교하세요.','Predict whether Euler says the voltage has reached 4 V after 1 s when the step changes from 1 s to 0.5 s. Read the voltages at 1 s just below the graph and compare them with the exact solution.'],
  steps:[
   ['처음 기울기는 (5 − 0) ÷ 1 = 5 V/s입니다. h = 1초에서 처음으로 돌아가 한 걸음 진행하세요. 전압은 0 + 1 × 5 = 5 V로 예측되어 4 V를 넘습니다.','The starting slope is (5 − 0) ÷ 1 = 5 V/s. At h = 1 s, rewind and advance one step. Euler predicts 0 + 1 × 5 = 5 V, above 4 V.'],
   ['h = 0.5초에서 첫걸음의 전압은 2.5 V입니다. 기울기가 (5 − 2.5) ÷ 1 = 2.5 V/s로 줄어 둘째 걸음의 전압은 2.5 + 0.5 × 2.5 = 3.75 V입니다.','At h = 0.5 s the first step gives 2.5 V. The slope falls to (5 − 2.5) ÷ 1 = 2.5 V/s, so the second step gives 2.5 + 0.5 × 2.5 = 3.75 V.'],
   ['간격을 0.5초로 바꾸고 2번째 걸음인 1초에서 확인하세요. 정확해는 5(1 − 1/e) ≈ 3.161 V입니다. 더 짧은 간격으로 계산하니 아직 4 V에 이르지 않았다는 판단이 정확해와 일치합니다.','Set the step to 0.5 s and check step 2 at 1 s. The exact voltage is 5(1 − 1/e) ≈ 3.161 V. The finer calculation agrees that charging has yet to reach 4 V.']
  ],
  deeper:['정확해에서 5(1 − exp(−t)) = 4를 풀면 처음 4 V에 이르는 시각은 ln 5 ≈ 1.609초입니다. 전압 오차가 작아도 문턱값 근처에서는 작동 시점의 판단이 달라질 수 있습니다.','Solving 5(1 − exp(−t)) = 4 gives the first crossing at ln 5 ≈ 1.609 s. Near a threshold, even a small voltage error can change a switch decision.'],
  values:{model:'rc',parameter:1,intervals:10,method:'euler'}
 },
 {
  title:['풍력 터빈이 시동 때 저장하는 에너지','Energy stored in a starting wind rotor'],
  context:['정지한 소형 풍력 터빈에 일정한 토크 25 N·m가 작용합니다. 회전 관성은 50 kg·m²이고 저항 토크의 크기는 10ω N·m입니다. 회전 운동에너지는 50ω² ÷ 2 J입니다.','A small wind rotor starts from rest under a constant torque of 25 N·m. Its inertia is 50 kg·m² and the opposing torque has magnitude 10ω N·m. Rotational kinetic energy is 50ω² ÷ 2 joules.'],
  task:['2초 뒤 터빈의 회전 운동에너지가 20 J를 넘을지 RK4 한 걸음으로 예측하고 같은 시각의 오일러법 및 정확해와 비교하세요.','Will rotational kinetic energy exceed 20 J after 2 s? Predict with one RK4 step, then compare with Euler and the exact solution at the same time.'],
  steps:[
   ['기울기는 (25 − 10ω) ÷ 50 = 0.5 − 0.2ω입니다. h = 2초에서 첫 기울기는 0.5입니다. 중간의 두 시험 각속도는 1 × 0.5와 1 × 0.4이므로 두 기울기는 0.4와 0.42입니다.','The slope is (25 − 10ω) ÷ 50 = 0.5 − 0.2ω. For h = 2 s the first slope is 0.5. Midpoint trial speeds of 1 × 0.5 and 1 × 0.4 give slopes of 0.4 and 0.42.'],
   ['끝의 시험 각속도는 2 × 0.42 = 0.84 rad/s이고 기울기는 0.332입니다. 가중평균은 (0.5 + 2 × 0.4 + 2 × 0.42 + 0.332) ÷ 6 = 0.412 rad/s²입니다.','The endpoint trial speed is 2 × 0.42 = 0.84 rad/s, giving a slope of 0.332. The weighted mean is (0.5 + 2 × 0.4 + 2 × 0.42 + 0.332) ÷ 6 = 0.412 rad/s².'],
   ['처음으로 돌아가 한 걸음 진행한 뒤 계산 과정을 펼치세요. RK4의 각속도는 2 × 0.412 = 0.824 rad/s이고 에너지는 25 × 0.824² ≈ 16.97 J로 20 J보다 작습니다.','Rewind and advance one step, then open the step calculation. RK4 gives 2 × 0.412 = 0.824 rad/s and 25 × 0.824² ≈ 16.97 J, below 20 J.'],
   ['비교를 선택하세요. 오일러법은 1 rad/s로 25 J를 예측합니다. 정확해는 약 0.8242 rad/s로 16.98 J이므로 RK4의 판단과 일치합니다.','Select Both. Euler gives 1 rad/s and predicts 25 J. The exact speed of about 0.8242 rad/s gives 16.98 J, confirming the RK4 decision.']
  ],
  deeper:['에너지는 각속도의 제곱에 비례합니다. 각속도를 10% 크게 예측하면 에너지 추정값은 1.1² = 1.21배로 21% 커집니다.','Energy scales with speed squared. Overestimating speed by 10% multiplies the energy estimate by 1.1² = 1.21, an increase of 21%.'],
  values:{model:'wind',parameter:25,intervals:10,method:'rk4'}
 },
 {
  title:['수치 오차로 늘어난 진자 발전기의 에너지','Spurious energy in a pendulum harvester'],
  context:['진자 발전기에서 전기 부하를 분리합니다. 마찰과 외력은 없고 작은 각도 모형에서 회전 관성은 1 kg·m², g/L은 4 s⁻²입니다. 영상의 처음 각도 0.2 rad를 절반인 0.1 rad로 줄입니다. 이 각도에서 가만히 놓으면 역학적 에너지는 (ω² + 4θ²) ÷ 2 J로 계산됩니다.','Disconnect the electrical load of a pendulum harvester. Assume small angles, no friction or external drive, inertia of 1 kg·m² and g/L = 4 s⁻². Halve the 0.2 rad starting angle from the video. Release the pendulum from rest at 0.1 rad. Mechanical energy in joules is (ω² + 4θ²) ÷ 2.'],
  task:['오일러법으로 0.1초씩 60걸음 뒤 에너지가 처음의 몇 배인지 예측하세요. 각도 θ와 각속도 ω를 함께 써서 확인한 다음 6초의 각도를 RK4 및 정확해와 비교하세요.','Predict the energy factor after 60 Euler steps of 0.1 s. Check using both angle θ and angular velocity ω. Then compare the angle at 6 s with RK4 and the exact solution.'],
  steps:[
   ['초기 에너지는 4 × 0.1² ÷ 2 = 0.02 J입니다. 처음으로 돌아가 한 걸음 진행한 뒤 계산 과정을 펼치세요. 오일러법은 θ = 0.1 rad, ω = −0.04 rad/s를 줍니다.','Initial energy is 4 × 0.1² ÷ 2 = 0.02 J. Rewind, take one step and open the calculation. Euler gives θ = 0.1 rad and ω = −0.04 rad/s.'],
   ['첫걸음 뒤 에너지는 (0.04² + 4 × 0.1²) ÷ 2 = 0.0208 J입니다. 갱신식 θ + hω와 ω − 4hθ를 에너지 식에 넣으면 교차항이 사라져 매번 1 + 4h² = 1.04배가 됩니다.','After one step the energy is (0.04² + 4 × 0.1²) ÷ 2 = 0.0208 J. Substitute the updates θ + hω and ω − 4hθ into the energy formula. The cross terms cancel, giving a factor of 1 + 4h² = 1.04 each step.'],
   ['60번째 걸음에서 계산 과정을 펼치세요. 오일러법의 θ ≈ 0.243276 rad, ω ≈ 0.429014 rad/s를 (ω² + 4θ²) ÷ 2에 넣으면 약 0.21039 J입니다. 처음 0.02 J의 1.04⁶⁰ ≈ 10.52배입니다. 오일러법의 각도는 초기 진폭을 넘습니다. RK4 각도는 약 0.08437 rad, 정확해는 약 0.08439 rad입니다.','Open the calculation at step 60. Substitute the Euler values θ ≈ 0.243276 rad and ω ≈ 0.429014 rad/s into (ω² + 4θ²) ÷ 2. The result is about 0.21039 J, or 1.04⁶⁰ ≈ 10.52 times the initial 0.02 J. The Euler angle exceeds the release amplitude. RK4 gives about 0.08437 rad and the exact angle is about 0.08439 rad.']
  ],
  deeper:['이 모형의 정확한 에너지는 0.02 J로 일정합니다. h를 0.05초로 줄여 6초에서 다시 비교하면 오일러법의 에너지 배율은 1.01¹²⁰ ≈ 3.30으로 줄어듭니다. 계산에서 늘어난 에너지는 발전에 쓸 수 없습니다. 처음 각도를 0.2 rad로 바꾸면 6초의 각도 오차는 두 배가 되지만 에너지 배율 1 + 4h²에는 처음 각도가 없어 걸음마다 같은 배율이 적용됩니다.','Exact energy stays at 0.02 J. Halve h to 0.05 s and compare again at 6 s. The Euler energy factor drops to 1.01¹²⁰ ≈ 3.30. The artificial energy gain cannot be harvested. Reset the initial angle to 0.2 rad. The angle error at 6 s doubles, yet the energy factor per step stays the same because 1 + 4h² is independent of the initial angle.'],
  values:{model:'pendulum',parameter:0.1,intervals:60,method:'both'}
 }
];
