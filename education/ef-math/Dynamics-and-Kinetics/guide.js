const lessonGuides = [
 [
  ["모터가 수레를 끌 때 케이블도 반대쪽으로 당깁니다. 모터가 한 일이 모두 수레를 빠르게 만드는 데 쓰일까요?","A motor pulls a cart while the cable resists its motion. Does all the work done by the motor go into speeding up the cart?"],
  ["운동의 변화는 알짜힘으로 계산합니다. 한편 모터에 필요한 일은 모터 힘으로 계산해야 합니다. 같은 이동 거리에 서로 다른 두 힘을 곱해 차이를 추적합시다.","Use net force to find the change in motion. Use motor force to calculate the work supplied. Multiply each by the same displacement to track the difference."],
  ["4 kg 수레가 정지해 있습니다. 오른쪽 12 N과 왼쪽 4 N을 합치면 오른쪽 8 N입니다. 가속도는 8 ÷ 4 = 2 m/s²입니다.","A 4 kg cart starts from rest. A 12 N pull to the right and 4 N resistance to the left leave 8 N rightward. Acceleration is 8 ÷ 4 = 2 m/s²."],
  ["4초 뒤 속력은 2 × 4 = 8 m/s이고 평균 속력은 4 m/s입니다. 이동 거리는 16 m이므로 모터는 12 × 16 = 192 J의 일을 합니다.","After four seconds speed reaches 2 × 4 = 8 m/s. Average speed is 4 m/s, so the cart travels 16 m. Motor work is 12 × 16 = 192 J."],
  ["운동에너지는 4 × 8² ÷ 2 = 128 J입니다. 차이 64 J는 저항에 쓴 4 × 16과 같습니다. 영상 끝의 5초에서는 25 m를 가므로 저항에 100 J가 듭니다.","Kinetic energy is 4 × 8² ÷ 2 = 128 J. The 64 J difference equals 4 × 16 against resistance. At five seconds in the final scene, the 25 m travel costs 100 J against resistance."]
 ],
 [
  ["움직이는 운반차가 제동하면서 배터리를 충전합니다. 속력이 절반으로 줄었을 때 처음 에너지의 몇 퍼센트가 남을까요?","A moving carrier charges a battery as it brakes. When speed falls by half, what percentage of the original energy remains?"],
  ["운동에너지는 속력의 제곱에 비례합니다. 제동력이 이동 방향과 반대이면 한 일은 음수입니다. 처음 에너지에서 제동력이 빼낸 양을 차감합니다.","Kinetic energy scales with speed squared. Braking acts against motion and does negative work. Subtract the amount removed by braking from the starting energy."],
  ["질량 10 kg, 속력 6 m/s이면 처음 에너지는 10 × 6² ÷ 2 = 180 J입니다. 일정한 30 N의 제동력은 1 m마다 30 J를 빼냅니다.","At 10 kg and 6 m/s the initial energy is 10 × 6² ÷ 2 = 180 J. A constant 30 N braking force removes 30 J per meter."],
  ["속력이 3 m/s이면 에너지는 10 × 3² ÷ 2 = 45 J로 처음의 25%입니다. 제거한 135 J를 30 N으로 나누면 4.5 m입니다.","At 3 m/s the energy is 10 × 3² ÷ 2 = 45 J, or 25% of the initial value. Divide the 135 J removed by 30 N to get 4.5 m."],
  ["멈출 때까지 180 ÷ 30 = 6 m입니다. 회수 효율이 80%이면 144 J를 저장하고 열로 36 J가 나갑니다. 둘을 더하면 처음 값입니다.","Stopping takes 180 ÷ 30 = 6 m. At 80% recovery the battery stores 144 J and 36 J becomes heat. Their sum matches the original energy."]
 ],
 [
  ["파도가 움직이는 추를 밉니다. 가장 큰 힘이 같더라도 파도가 오래 밀면 추의 속도와 에너지는 어떻게 변할까요?","A wave pushes a sliding mass. With the same peak force, how do speed and energy change if the push lasts longer?"],
  ["알짜힘과 시간 그래프에서 시간축 위쪽 넓이는 더하고 아래쪽 넓이는 뺍니다. 이 넓이가 충격량이고 운동량의 변화와 같습니다. 운동량은 질량과 속도의 곱입니다.","Find the signed area under the net force–time graph. Count areas below the time axis as negative. This impulse equals the change in momentum. Momentum is mass times velocity."],
  ["6 kg의 추가 처음에 1 m/s로 갑니다. 밀어 주는 힘의 그래프는 높이 24 N인 삼각형입니다. 1초 동안의 넓이는 24 × 1 ÷ 2 = 12 N·s입니다.","The 6 kg mass starts at 1 m/s. The force graph is a triangle of height 24 N. For one second the area is 24 × 1 ÷ 2 = 12 N·s."],
  ["처음 운동량은 6 kg·m/s입니다. 1초 밀면 속도는 (6 + 12) ÷ 6 = 3 m/s입니다. 2초 밀면 충격량이 24 N·s가 되어 속도는 5 m/s입니다.","Initial momentum is 6 kg·m/s. A one-second push gives (6 + 12) ÷ 6 = 3 m/s. A two-second push delivers 24 N·s and gives 5 m/s."],
  ["처음 에너지 3 J를 각각 빼면 증가량은 27 − 3 = 24 J와 75 − 3 = 72 J입니다. 충격량은 두 배, 에너지 증가량은 세 배입니다.","Subtract the initial 3 J. The gains are 27 − 3 = 24 J and 75 − 3 = 72 J. Doubling impulse triples the energy gain here."]
 ],
 [
  ["문을 밀 때 손잡이가 경첩에서 멀면 쉽게 열립니다. 같은 원리로 바퀴의 중심에서 두 배 멀리 밀면 저장되는 회전 에너지도 두 배일까요?","A door opens easily when pushed far from its hinges. If we push a wheel twice as far from its axis, does it store twice the rotational energy?"],
  ["회전을 바꾸는 효과를 토크라고 합니다. 반지름에 직각인 힘의 크기와 반지름을 곱하면 토크입니다. 회전 속도의 변화를 얼마나 어렵게 만드는지는 관성모멘트가 정합니다.","Torque measures the turning effect. Multiply a perpendicular force by its distance from the axis. The moment of inertia determines resistance to changes in rotational speed."],
  ["관성모멘트가 2 kg·m²인 바퀴가 멈춰 있습니다. 반지름 0.25 m에서 8 N으로 밀면 토크는 2 N·m이고 각가속도는 2 ÷ 2 = 1 rad/s²입니다.","A wheel with inertia 2 kg·m² starts at rest. An 8 N push at radius 0.25 m gives 2 N·m of torque and angular acceleration of 2 ÷ 2 = 1 rad/s²."],
  ["2초 뒤 각속도는 2 rad/s이고 에너지는 2 × 2² ÷ 2 = 4 J입니다. 반지름을 0.5 m로 늘리면 각속도가 4 rad/s로 두 배가 됩니다.","After two seconds angular speed is 2 rad/s and energy is 2 × 2² ÷ 2 = 4 J. Increasing the lever arm to 0.5 m doubles speed to 4 rad/s."],
  ["에너지는 16 J로 네 배가 됩니다. 이때 회전각은 평균 각속도에 시간을 곱한 (0 + 4) ÷ 2 × 2 = 4 rad입니다. 토크 4 N·m에 곱해도 16 J입니다.","Energy quadruples to 16 J. The angle turned is average angular speed times time, (0 + 4) ÷ 2 × 2 = 4 rad. Multiplying by the 4 N·m torque also gives 16 J."]
 ],
 [
  ["분사기로 천장 아래 수조에 물을 보냅니다. 같은 거리까지 가는 두 발사각이 있다면 어느 쪽이 천장에 걸리지 않을까요?","A nozzle sends water to a tank under a ceiling. If two angles give the same range, which path clears the ceiling?"],
  ["수평 속도는 그대로이고 수직 속도는 중력 때문에 줄어듭니다. 비행 시간과 수평 거리를 따로 구한 다음 최고 높이를 확인합니다. 화면의 가로축은 발사각입니다.","Horizontal speed stays constant while gravity changes vertical speed. Compute flight time and range, then check peak height. The graph uses launch angle on its horizontal axis."],
  ["출발과 도착 높이가 같고 공기 저항이 없으며 중력가속도는 10 m/s²입니다. 10 m/s로 30° 위를 향해 쏘면 수직 속도는 5 m/s입니다.","Assume equal launch and landing heights, no air drag and gravity of 10 m/s². Launch at 10 m/s at 30° above horizontal. Vertical speed starts at 5 m/s."],
  ["최고점까지 5 ÷ 10 = 0.5초, 왕복 높이 변화에 1초가 걸립니다. 수평 속력 약 8.66 m/s로 8.66 m를 가고 최고점은 5² ÷ 20 = 1.25 m입니다.","It takes 5 ÷ 10 = 0.5 s to the peak and 1 s to return to launch height. At about 8.66 m/s horizontally the drop travels 8.66 m. Peak height is 5² ÷ 20 = 1.25 m."],
  ["60°도 장애물이 없으면 같은 거리지만 최고점은 75 ÷ 20 = 3.75 m입니다. 천장 높이가 3 m이면 60° 경로는 천장에 막혀 그 거리까지 자유롭게 갈 수 없습니다.","At 60° the unobstructed range is the same but peak height is 75 ÷ 20 = 3.75 m. A 3 m ceiling blocks that path before the drop reaches its free-flight range."]
 ],
 [
  ["배터리 운반대를 당겼는데 처음에는 꼼짝하지 않다가 조금 더 세게 당기자 움직였습니다. 움직이기 전과 후의 마찰력은 어떻게 다를까요?","A battery sled stays put until we pull a little harder. How does friction change when sliding begins?"],
  ["멈춰 있을 때 마찰력은 필요한 만큼만 생기며 한계가 있습니다. 한계를 넘으면 미끄러지고 이 모형에서는 더 작은 운동 마찰력을 씁니다. 매 실험은 정지 상태에서 시작합니다.","At rest friction matches the required force up to a limit. Exceed it and sliding begins with a smaller kinetic friction in this model. Each experiment starts from rest."],
  ["질량 10 kg, 중력가속도 10 m/s²이면 수평 바닥이 받쳐 주는 힘은 100 N입니다. 정지 마찰계수 0.4를 곱하면 한계는 40 N입니다.","A mass of 10 kg under gravity of 10 m/s² gives a normal force of 100 N on a level floor. Multiply by the static friction coefficient 0.4 for a limit of 40 N."],
  ["40 N까지는 마찰력이 맞서 이동 거리가 0입니다. 50 N으로 당기면 운동 마찰력 0.3 × 100 = 30 N을 빼고 20 N이 남아 가속도는 2 m/s²입니다.","Up to 40 N friction balances the pull and displacement stays zero. At 50 N subtract kinetic friction of 0.3 × 100 = 30 N. The remaining 20 N gives 2 m/s²."],
  ["첫 1초에 1 m를 이동합니다. 모터가 한 일은 50 J이고 마찰로 30 J가 소모돼 운동에너지는 20 J 늘어납니다. 정지한 경우 모터가 운반대에 한 일은 0입니다.","The sled travels 1 m in its first second. Of 50 J supplied, 30 J goes to friction and 20 J to kinetic energy. A stationary sled receives zero mechanical work."]
 ],
 [
  ["달려오는 수레가 멈춘 수레를 칩니다. 충돌 뒤 두 속도를 알려면 운동량 보존식 하나로 충분할까요?","A moving cart strikes a stationary cart. Can conservation of momentum alone determine both final velocities?"],
  ["미지수가 둘이므로 관계식이 하나 더 필요합니다. 충돌 후 서로 멀어지는 속력을 충돌 전 가까워지던 속력으로 나눈 반발계수를 이용합니다.","Two unknown velocities require another relation. The coefficient of restitution divides the separation speed after impact by the approach speed before impact."],
  ["각각 2 kg인 두 수레가 직선에서 충돌합니다. 외부 충격량은 무시합니다. 처음 속도 4와 0 m/s의 합은 충돌 후에도 4입니다.","Two 2 kg carts collide along a line with negligible external impulse. Their initial velocities are 4 and 0 m/s. Equal masses make the sum of the final velocities 4."],
  ["반발계수가 0.5이면 뒤의 속도 차는 0.5 × 4 = 2 m/s입니다. 합이 4, 둘째에서 첫째를 뺀 차가 2이므로 둘째는 3, 첫째는 1 m/s입니다.","Restitution 0.5 gives a separation speed of 0.5 × 4 = 2 m/s. The sum is 4 and the second velocity minus the first is 2. Thus the second is 3 and the first is 1 m/s."],
  ["운동에너지는 처음 16 J에서 1² + 3² = 10 J로 줄었습니다. 운동량은 보존되지만 운동에너지 6 J는 변형과 열 등으로 바뀝니다.","Kinetic energy falls from 16 J to 1² + 3² = 10 J. Momentum is conserved while 6 J of kinetic energy becomes deformation, heat or other forms."]
 ],
 [
  ["회전하는 팔의 추를 중심 쪽으로 옮깁니다. 줄에 걸리는 장력은 반지름이 짧아지면 항상 작아질까요?","We bring a spinning mass closer to the rotation axis. Does a shorter radius always mean lower tension?"],
  ["중심을 향한 힘은 축에 대한 토크를 만들지 않습니다. 각운동량이 보존되면 반지름을 줄일수록 더 빨리 돕니다. 모터로 각속도를 일정하게 유지하는 경우와 구별해야 합니다.","A central force produces no torque about the axis. With angular momentum conserved, moving inward raises angular speed. A motor holding the speed fixed gives a different result."],
  ["1 kg 추가 반지름 1 m에서 4 rad/s로 돕니다. 처음 장력은 질량 × 반지름 × 각속도의 제곱이므로 16 N입니다. 반지름을 0.5 m로 옮긴 뒤 비교합니다.","A 1 kg mass spins at 4 rad/s at radius 1 m. Initial tension is mass times radius times angular speed squared, or 16 N. Compare after settling at 0.5 m."],
  ["토크가 0이면 반지름 제곱과 각속도의 곱이 유지됩니다. 각속도는 4 ÷ 0.5² = 16 rad/s, 장력은 0.5 × 16² = 128 N입니다.","Zero torque preserves radius squared times angular speed. The new rate is 4 ÷ 0.5² = 16 rad/s and tension is 0.5 × 16² = 128 N."],
  ["모터로 4 rad/s를 유지하면 0.5 × 4² = 8 N입니다. 두 장력은 16배 차이가 납니다. 표에서 N은 힘의 단위이고 토크의 단위는 N·m입니다.","Holding 4 rad/s gives 0.5 × 4² = 8 N. The two tensions differ by a factor of 16. The table reports force in N. Torque would be measured in N·m."]
 ]
];
