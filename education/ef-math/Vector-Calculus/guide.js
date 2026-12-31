const lessonGuides = [
 [
  ["수레를 대각선으로 당깁니다. 수레는 가로 레일을 따라 먼저 오른쪽으로 움직여요. 손이 가하는 힘 전체가 수레의 운동에너지를 늘리는 데 쓰일까요?","You pull a cart diagonally. It first moves right on a horizontal rail. How much of your pulling force helps increase the cart’s kinetic energy?"],
  ["힘이 이동 방향으로 에너지를 전달한 양을 일이라고 합니다. 힘과 변위를 같은 축의 성분끼리 곱해 더하는 내적을 쓰면 각 축에서 한 일이 합쳐져요.","Work measures energy transferred by a force as an object moves. The dot product pairs each force component with displacement along the same axis, then adds the work from both axes."],
  ["위에서 본 바닥 그림에서 오른쪽과 위쪽을 양의 방향으로 잡아요. 일정한 힘은 (3, 4) N이고 변위는 (2, 0) m일 때 이 힘이 한 일을 구해 봅시다.","On a floor plan, take right and up as positive. Find the work done by a constant force of (3, 4) N as the cart moves by (2, 0) m."],
  ["세로로는 전혀 움직이지 않아 4 × 0 = 0입니다. 가로로 한 일까지 합하면 3 × 2 + 4 × 0 = 6 N·m이고, 1 N·m는 1 J입니다.","There is no movement along the vertical axis, so that contribution is 4 × 0 = 0. Altogether, 3 × 2 + 4 × 0 = 6 N·m. Each N·m equals one joule."],
  ["이번에는 같은 힘을 받으며 왼쪽으로 2 m 움직이면 3 × (−2) = −6 J입니다. 음의 부호는 이 힘이 수레에서 에너지를 빼낸다는 뜻이에요.","Now let the cart travel 2 m left under the same force. The work becomes 3 × (−2) = −6 J. The negative sign means this force removes energy from the cart."]
 ],
 [
  ["흐르는 물에 빈 사각 틀을 넣습니다. 물살은 그대로인데 틀을 옆으로 기울이면 매초 틀 안을 지나가는 물의 부피는 어떻게 달라질까요?","Hold an open rectangular frame in a stream. If the current stays steady but we tilt the frame, how much water passes through it each second?"],
  ["틀에 수직인 방향을 법선이라고 해요. 물이 면을 따라 움직인 만큼은 건너지 않으므로 속도를 법선 쪽으로 투영해 면을 가로지르는 성분만 구합니다.","The normal points straight out of the frame. Motion along the surface carries no water across it. Projecting the velocity onto the normal picks out the part that crosses."],
  ["물의 속력은 3 m/s, 틀 안의 넓이는 2 m²입니다. 법선과 물살 사이 각을 θ라 하면 물이 1초에 수직으로 나아가는 거리는 3 cos θ m예요.","Water moves at 3 m/s through a region containing a 2 m² frame. Let θ be the angle between flow and normal. In one second the water advances 3 cos θ metres along the normal."],
  ["정면에서는 초당 3 × 2 = 6 m³가 통과합니다. 60°로 기울이면 cos 60° = 1/2이어서 유량은 3 × 2 × 1/2 = 3 m³/s로 줄어요.","Facing the current directly, the frame passes 3 × 2 = 6 m³ each second. At 60°, cos 60° = 1/2, so the flow rate drops to 3 × 2 × 1/2 = 3 m³/s."],
  ["90°에서는 물이 면을 따라 흘러 유량이 0입니다. 각도를 다시 30°까지 돌리면 6 × √3/2 ≈ 5.20 m³/s로 늘어나는지 확인해 보세요.","At 90° the water flows along the frame and the flow through it is zero. Turn back to 30° and check that the reading rises to 6 × √3/2 ≈ 5.20 m³/s."]
 ],
 [
  ["냉각판 위의 온도 센서를 아주 조금 움직여 뜨거워지는 방향을 찾으려 합니다. 오른쪽과 위쪽의 변화율을 알면 가장 빨리 뜨거워지는 방향도 알 수 있을까요?","Move a temperature probe a tiny distance across a cooling plate. Can the rates measured to the right and upward tell us which direction gives the steepest rise?"],
  ["한 좌표를 고정하고 다른 좌표로 미분한 값을 편미분계수라고 해요. 두 값을 모은 기울기 벡터를 길이 1인 방향 벡터에 투영하면 그 방향의 순간변화율입니다.","A partial derivative measures change along one axis while holding the other coordinate fixed. Combine both rates into the gradient vector. Its projection onto a unit direction gives the rate in that direction."],
  ["위치 x, y는 m로 재고 온도는 T = 20 + x² + 2y °C로 정합니다. 출발점 (1, 1)은 23 °C예요. 여기서 이동 방향만 바꿔 비교합시다.","Measure x and y in metres and temperature in degrees Celsius using T = 20 + x² + 2y. Start at (1, 1), where it is 23 °C, and compare directions from that point."],
  ["오른쪽 변화율은 2x = 2이고 위쪽도 2입니다. 기울기 (2, 2)와 나란한 45° 방향에서 변화율이 최대이고 그 값은 √(2² + 2²) = 2√2 °C/m예요.","The rightward rate is 2x = 2 and the upward rate is also 2. Along the gradient (2, 2) at 45°, the rate reaches its maximum of √(2² + 2²) = 2√2 °C/m."],
  ["오른쪽으로 1 m 가면 26 − 23 = 3 °C 오릅니다. 출발점에서의 2 °C/m는 순간변화율이고, 이동하는 동안 오른쪽 기울기는 2에서 4까지 커져요.","Moving a full metre right raises the temperature by 26 − 23 = 3 °C. The initial rate was 2 °C/m. Along the trip it increased from 2 to 4 °C/m."]
 ],
 [
  ["물통 속 냉각수가 한 덩어리처럼 빙글빙글 돕니다. 중심에서 두 배 멀리 떨어진 원을 따라 물살을 재면 회전의 효과도 두 배일까요?","Cooling water turns as a single body in a tank. If we follow a circle twice as far from the centre, will we measure twice as much circulation?"],
  ["원 위의 짧은 호마다 진행 방향의 속도에 호의 길이를 곱합니다. 한 바퀴에 걸쳐 더한 값이 순환이고 단위는 속력과 길이를 곱한 m²/s예요.","For each tiny arc, multiply the velocity along the chosen path by the arc length. The sum around the closed loop is circulation. Speed times length gives the unit m²/s."],
  ["물이 반시계 방향으로 초당 1라디안씩 회전할 때 같은 방향으로 원을 돕니다. 반지름 R m인 원에서는 매초 길이 R m의 호를 지나므로 속력은 R m/s입니다.","Trace a circle counterclockwise with water turning one radian per second. On a circle of radius R metres, a one-radian arc measures R metres, so the speed is R m/s."],
  ["반지름 1 m에서는 속력 1 m/s에 둘레 2π m를 곱해 순환이 2π m²/s예요. 반지름을 2 m로 바꾸면 2 × 4π = 8π m²/s입니다.","At radius 1 m, multiply the speed of 1 m/s by the circumference of 2π m to get 2π m²/s. At radius 2 m, we get 2 × 4π = 8π m²/s."],
  ["속력과 둘레가 함께 두 배가 되어 순환은 네 배입니다. 물살을 그대로 두고 바깥 원을 시계 방향으로 따라가면 부호만 바뀌어 −8π m²/s가 돼요.","Speed and circumference both double, so circulation quadruples. Keep the current unchanged and trace the outer circle clockwise. Reversing the path changes the sign to −8π m²/s."]
 ]
];
