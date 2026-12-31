const energyCases=[
 {
  title:['물류 수레를 당기는 전동기','A drive motor on a cargo cart'],
  context:['전동기가 수레를 오른쪽으로 12 N의 힘으로 당깁니다. 왼쪽으로 작용하는 4 N은 케이블의 저항력입니다. 두 힘은 일정하며 전동기 내부 손실은 무시합니다.','A motor pulls the cart to the right with 12 N. A cable resists with 4 N to the left. Both forces stay constant. Ignore losses inside the motor.'],
  task:['출발 후 2초와 4초에 전동기가 한 일과 수레가 얻은 운동에너지를 비교하세요. 차이는 어디서 생길까요?','At 2 s and 4 s after starting, compare the work done by the motor with the kinetic energy gained by the cart. What accounts for the difference?'],
  steps:[
   ['2초에 이동 거리는 4 m입니다. 전동기는 12 × 4 = 48 J의 일을 하고 수레는 8 × 4 = 32 J를 얻습니다.','At 2 s the cart has moved 4 m. Motor work is 12 × 4 = 48 J. The cart gains 8 × 4 = 32 J.'],
   ['4초에는 16 m를 이동합니다. 전동기가 한 일은 192 J이고 수레의 운동에너지는 128 J입니다.','At 4 s the distance is 16 m. Motor work is 192 J and the kinetic energy of the cart is 128 J.'],
   ['차이는 각각 16 J와 64 J입니다. 케이블의 저항에 맞서 한 일은 거리마다 4 N을 곱한 값입니다.','The differences are 16 J and 64 J. They equal the work done against cable resistance, 4 N times the distance travelled.']
  ],
  deeper:['두 시각에 전동기가 내는 순간 출력은 힘과 속력의 곱입니다. 12 × 4 = 48 W와 12 × 8 = 96 W입니다. 한 일과 출력의 단위를 비교하세요.','Instantaneous motor power is force times speed, so the two powers are 12 × 4 = 48 W and 12 × 8 = 96 W. Compare the units of work and power.'],
  values:[2],compare:[4]
 },
 {
  title:['회생 제동으로 충전하기','Charging by regenerative braking'],
  context:['운반차가 잃는 운동에너지의 80%를 배터리에 저장하고 나머지는 열이 된다고 가정합니다. 일정한 제동력과 변환 효율을 쓰는 단순 모형입니다.','Assume the battery stores 80% of the kinetic energy removed from the carrier. The rest becomes heat. This model uses constant braking force and conversion efficiency.'],
  task:['제동 거리 3 m에서 6 m까지 추가로 저장되는 에너지는 얼마일까요? 멈출 때까지 발생한 열도 계산하세요.','How much additional energy is stored between 3 m and 6 m of braking? Also find the total heat released by the time the carrier stops.'],
  steps:[
   ['3 m에서 줄어든 운동에너지는 90 J입니다. 지금까지 90 × 0.8 = 72 J를 저장했습니다.','At 3 m the carrier has lost 90 J of kinetic energy. Storage so far is 90 × 0.8 = 72 J.'],
   ['6 m에서 속력은 0이고 운동에너지는 180 J 줄었습니다. 배터리에는 총 180 × 0.8 = 144 J가 들어갑니다.','At 6 m the speed is zero. All 180 J have been removed, storing 180 × 0.8 = 144 J in total.'],
   ['추가 충전량은 144 − 72 = 72 J입니다. 전체 구간에서 열로 바뀐 양은 180 − 144 = 36 J입니다.','The extra energy stored is 144 − 72 = 72 J. Over the full stop, 180 − 144 = 36 J becomes heat.']
  ],
  deeper:['1 Wh는 3600 J입니다. 한 번에 144 J씩 저장하는 제동을 25번 반복하면 총 1 Wh입니다. 다시 속도를 올릴 때는 별도의 에너지가 필요합니다.','One watt hour equals 3600 J. Repeating this stop 25 times at 144 J per stop would store 1 Wh. Accelerating again requires a separate energy input.'],
  values:[3],compare:[6]
 },
 {
  title:['파력 장치의 한 번의 밀림','One push on a wave energy device'],
  context:['파력 모형의 6 kg 슬라이더가 1 m/s로 움직일 때 파도가 같은 방향으로 밉니다. 발전기를 분리하고 알짜힘을 강의의 삼각형으로 근사합니다.','A 6 kg slider in a wave energy model is moving at 1 m/s when a wave pushes in the same direction. Disconnect the generator and approximate the net force by the triangular pulse.'],
  task:['파도가 미는 시간이 1초에서 2초로 늘어나면 슬라이더가 얻는 운동에너지도 두 배가 될까요?','If the duration of the push increases from 1 s to 2 s, does the kinetic energy gained by the slider also double?'],
  steps:[
   ['처음 운동에너지는 6 × 1² ÷ 2 = 3 J입니다. 1초 동안의 충격량은 12 N·s이고 나중 속력은 3 m/s입니다.','Initial kinetic energy is 6 × 1² ÷ 2 = 3 J. A pulse lasting 1 s gives 12 N·s of impulse and a final speed of 3 m/s.'],
   ['1초 동안 얻은 에너지는 3 × 3² − 3 = 24 J입니다. 2초 동안 밀면 충격량은 24 N·s이고 나중 속력은 5 m/s입니다.','The shorter pulse adds 3 × 3² − 3 = 24 J. The 2 s pulse gives 24 N·s of impulse and a final speed of 5 m/s.'],
   ['2초 동안 얻은 에너지는 3 × 5² − 3 = 72 J입니다. 충격량은 두 배이고 얻은 운동에너지는 세 배입니다.','The longer pulse adds 3 × 5² − 3 = 72 J. The impulse doubles and the gain in kinetic energy triples.']
  ],
  deeper:['슬라이더가 처음에 정지했다면 같은 두 충격량은 속력을 각각 2 m/s와 4 m/s로 만듭니다. 이때 운동에너지 증가량은 12 J와 48 J입니다.','From rest, the same impulses would give final speeds of 2 m/s and 4 m/s. The kinetic energy gains would then be 12 J and 48 J.'],
  values:[1],compare:[2]
 },
 {
  title:['플라이휠에 저장한 에너지','Energy in a flywheel'],
  context:['전동기로 바퀴를 돌려 회전 에너지를 저장합니다. 같은 바퀴를 정지 상태에서 2초간 8 N으로 밀되 힘을 가하는 반지름만 바꿉니다.','A motor spins a wheel to store kinetic energy. Use the same wheel, starting from rest with 8 N applied for 2 seconds. Change only the radius where the force acts.'],
  task:['작용 반지름이 0.25 m에서 0.5 m로 바뀌면 각속도와 저장 에너지는 각각 몇 배가 될까요?','When the lever arm changes from 0.25 m to 0.5 m, by what factors do angular speed and stored energy change?'],
  steps:[
   ['0.25 m에서 토크는 2 N·m입니다. 각가속도는 2 ÷ 2 = 1 rad/s²이고 2초 뒤 각속도는 2 rad/s입니다.','At 0.25 m, torque is 2 N·m. Angular acceleration is 2 ÷ 2 = 1 rad/s². After 2 s the angular speed is 2 rad/s.'],
   ['저장 에너지는 2 × 2² ÷ 2 = 4 J입니다. 0.5 m에서는 토크가 두 배여서 각속도도 4 rad/s로 두 배입니다.','Energy stored is 2 × 2² ÷ 2 = 4 J. At 0.5 m, torque doubles and angular speed doubles to 4 rad/s.'],
   ['저장 에너지는 2 × 4² ÷ 2 = 16 J입니다. 관성모멘트가 같으면 각속도가 두 배일 때 에너지는 네 배가 됩니다.','The wheel now stores 2 × 4² ÷ 2 = 16 J. With fixed inertia, doubling angular speed multiplies energy by four.']
  ],
  deeper:['큰 반지름에서는 힘을 가한 점이 4 rad만큼 돌아 0.5 × 4 = 2 m를 이동합니다. 전동기가 한 일 8 × 2 = 16 J가 저장 에너지와 같습니다.','At the larger radius the wheel turns through 4 radians. The contact point travels 0.5 × 4 = 2 m. Motor work of 8 × 2 = 16 J matches the energy stored.'],
  values:[.25],compare:[0.5]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["냉각수 분사와 천장 간격","Coolant spray beneath a ceiling"],"context":["물방울이 분사구와 같은 높이의 수조로 갑니다. 분사 속력은 10 m/s이고 평평한 천장은 분사구 위 3 m에 있어요.","Drops travel to a basin at nozzle height. Launch speed is 10 m/s and a flat ceiling lies 3 m above the nozzle."],"task":["30°와 60°의 자유 비행 거리를 비교하고 어느 경로가 천장에 닿는지 판단하세요.","Compare unobstructed ranges at 30° and 60°. Which path hits the ceiling?"],"steps":[["두 배 각 60°와 120°의 사인이 같아 두 거리 모두 약 8.66 m예요.","The sines of 60° and 120° agree, giving both ranges about 8.66 m."],["30°에서는 최고점이 1.25 m라서 천장까지 1.75 m 남아요.","At 30° the peak of 1.25 m leaves 1.75 m of clearance."],["60°의 자유 비행 최고점은 3.75 m예요. 실제로는 최고점 전에 천장에 닿아요.","At 60° the free peak would be 3.75 m. The drop strikes the ceiling before reaching it."]],"deeper":["분사 속력을 두 배로 하면요? 각도를 유지하면 비행 시간은 두 배, 장애물이 없을 때 거리와 높이는 네 배예요.","What if launch speed doubles? At fixed angle, unobstructed flight time doubles while range and height quadruple."],"values":[30,10],"compare":[60,10],"control":0,"direction":1},
{"title":["배터리 운반대의 출발","Starting a battery sled"],"context":["수평 시험대에 정지한 배터리 운반대를 모터로 당깁니다. 정지 마찰계수는 0.4, 운동 마찰계수는 0.3이고 다른 저항은 없어요.","A motor pulls a resting battery sled on a level track. The static and kinetic coefficients are 0.4 and 0.3. Ignore other resistance."],"task":["각각 40 N과 50 N을 일정하게 가할 때 출발 후 첫 1초간 모터가 한 일을 비교하세요.","Compare motor work over the first second of separate trials with constant pulls of 40 N and 50 N."],"steps":[["40 N이면 정지 한계에 걸려 변위가 0 m이므로 일도 0 J입니다.","At the 40 N limit the sled stays still, so zero displacement gives 0 J."],["50 N이면 알짜힘 20 N으로 가속도가 2 m/s²입니다. 1초간 변위는 2×1²/2 = 1 m예요.","At 50 N the net 20 N gives 2 m/s². Displacement in one second is 2×1²/2 = 1 m."],["모터의 일은 50 N×1 m = 50 J예요. 마찰이 한 일 −30 J를 합하면 운동에너지는 20 J 늘어요.","Motor work is 50 N×1 m = 50 J. Including −30 J of friction work gives a kinetic energy gain of 20 J."]],"deeper":["이미 움직일 때 당기는 힘이 40 N으로 줄면요? 마찰이 30 N이어서 가속도는 여전히 1 m/s²예요.","What if the pull drops to 40 N during sliding? Friction remains 30 N and acceleration is still 1 m/s²."],"values":[40,0.4],"compare":[50,0.4],"control":0,"direction":1},
{"title":["에너지 저장 모형의 완충기 시험","Buffer test for a storage model"],"context":["저장 장치 모형의 이동 추 두 개를 수레로 나타냅니다. 첫 수레가 4 m/s로 정지한 둘째 수레에 부딪혀요.","Two carts represent moving masses in a storage model. The first hits the stationary second cart at 4 m/s."],"task":["반발계수 0.5와 1인 완충기에서 두 수레가 잃은 운동에너지를 비교하세요.","Compare the total kinetic energy lost with buffers of restitution 0.5 and 1."],"steps":[["충돌 전 운동에너지는 2×4²/2 = 16 J입니다.","Initial kinetic energy is 2×4²/2 = 16 J."],["e = 0.5면 충돌 후 1² + 3² = 10 J가 남으므로 6 J가 다른 형태로 바뀝니다.","At e = 0.5 the remaining 1² + 3² = 10 J leaves 6 J converted to other forms."],["e = 1이면 첫 수레는 멈추고 둘째가 4 m/s로 움직여 16 J가 모두 남아요. 감소량은 0 J예요.","At e = 1 the first stops and the second takes all 16 J at 4 m/s. Loss is 0 J."]],"deeper":["e = 0이면 모두 멈출까요? 두 속도가 2 m/s로 같아져도 합계 8 J는 남습니다.","Does e = 0 stop both carts? They share a speed of 2 m/s and retain 8 J together."],"values":[0.5,4],"compare":[1,4],"control":0,"direction":1},
{"title":["반지름이 바뀌는 축전용 회전체","A variable-radius energy store"],"context":["질량이 없는 회전팔 끝의 추 하나가 처음 4 rad/s로 돕니다. 마찰은 무시하고 추를 옮긴 뒤 두 운전 방식의 장력을 비교해요.","A mass at the end of a massless arm starts at 4 rad/s. Ignore friction and compare the arm tension in two modes after moving the mass."],"task":["반지름을 1 m에서 0.5 m로 줄이면 각 방식의 장력은 얼마가 될까요?","How does tension change in each mode when radius shrinks from 1 m to 0.5 m?"],"steps":[["처음에는 두 방식 모두 1×1×4² = 16 N이 필요해요.","Initially both require 1×1×4² = 16 N."],["토크가 없으면 각속도는 4/0.5² = 16 rad/s로 커지고 장력은 128 N이 됩니다.","With zero torque the rate rises to 4/0.5² = 16 rad/s and tension reaches 128 N."],["모터가 4 rad/s로 유지하면 0.5×4² = 8 N이에요. 같은 반지름에서 장력이 16배 차이 납니다.","Holding 4 rad/s gives 0.5×4² = 8 N. Tensions at the same radius differ by a factor of 16."]],"deeper":["토크 없이 에너지가 늘 수 있나요? 안으로 당기는 동안 중심력이 일을 하므로 운동에너지가 8 J에서 32 J로 늘어요.","Can energy grow with zero torque? The inward pull does work during transfer, raising kinetic energy from 8 J to 32 J."],"values":[1,4],"compare":[0.5,4],"control":0,"direction":-1}
);
