const energyCases=[
 {
  title:['센서 틀의 복귀 에너지','Energy to reset a sensor frame'],
  context:['태양광 실험의 센서 틀은 반시계 방향으로만 90°씩 돌릴 수 있습니다. 모형에서 한 번 회전할 때마다 2 J를 씁니다.','A solar experiment uses a sensor frame that can turn only counterclockwise in quarter turns. Each turn uses 2 J in this model.'],
  task:['이미 한 번 돌린 경우와 두 번 돌린 경우에 처음으로 돌아가는 데 추가로 필요한 에너지를 비교하세요.','Compare the extra energy needed to restore the frame after one turn and after two turns.'],
  steps:[
   ['한 번 돌리면 (1, 1)이 (−1, 1)로 갑니다. 세 번 더 돌려야 돌아옵니다.','One turn sends (1, 1) to (−1, 1). Three more turns restore the frame.'],
   ['두 번 돌린 상태라면 두 번만 더 돌리면 됩니다.','After two turns, only two further turns are needed.'],
   ['복귀 에너지는 각각 3 × 2 = 6 J와 2 × 2 = 4 J입니다.','The reset energies are 3 × 2 = 6 J and 2 × 2 = 4 J respectively.']
  ],
  deeper:['어느 방향으로도 돌릴 수 있고 비용이 같다면 첫 경우 시계 방향 한 번으로 돌아와 2 J만 씁니다.','If either direction costs the same, the first case needs just one clockwise turn costing 2 J.'],
  values:[1],compare:[2]
 },
 {
  title:['열화상 좌표의 오차','Thermal image coordinates'],
  context:['태양광 설비의 열화상에서 고온점 하나를 지도에 옮깁니다. 영상 좌표는 미터로 환산했고 기준 동작은 회전 후 반사입니다.','A solar array survey maps a hot spot from a thermal image. Coordinates have been converted to meters. The intended operations are rotation followed by reflection.'],
  task:['회전과 반사를 바꿔 적용하면 n이 1과 2일 때 위치 오차가 각각 1 m 이내일까요?','Reverse the two operations. Is the mapped point within 1 m of its intended position at n equal to one and two?'],
  steps:[
   ['한 번 회전한 경우 기준점은 (−1, −2), 순서를 뒤집은 결과는 (1, 2)입니다.','With one turn the correct point is (−1, −2). Reversing the order gives (1, 2).'],
   ['두 좌표 차이가 2 m와 4 m이므로 거리는 √20 m로 약 4.47 m입니다. 허용 오차를 넘습니다.','Differences of 2 m and 4 m give a distance of √20 m, about 4.47 m. This exceeds the tolerance.'],
   ['두 번 회전한 경우 두 결과가 (−2, 1)로 같아 오차는 0 m입니다.','With two turns both orders give (−2, 1), so the error is 0 m.']
  ],
  deeper:['180° 회전은 두 좌표의 부호를 모두 바꾸므로 가로축 반사와 어느 순서로 적용해도 결과가 같습니다.','A half turn reverses both signs. It therefore commutes with reflection across the horizontal axis for every point.'],
  values:[1],compare:[2]
 },
 {
  title:['충전기 사용량 균등화','Balancing charger use'],
  context:['같은 충전기 세 대가 6, 3, 0 kW의 부하를 매시간 순환하여 맡습니다. 교체 시간과 손실을 무시합니다.','Three identical chargers rotate loads of 6, 3 and 0 kW every hour. Ignore switching time and losses.'],
  task:['시작 후 2시간과 3시간에 충전기별 누적 전력량의 최댓값과 최솟값 차이를 구하세요.','Compare the spread between the largest and smallest energy totals after two and three hours.'],
  steps:[
   ['첫 시간은 (6, 3, 0) kW, 다음 시간은 (0, 6, 3) kW입니다.','The first hour uses (6, 3, 0) kW. The second uses (0, 6, 3) kW.'],
   ['두 시간 누적값은 (6, 9, 3) kWh입니다. 차이는 9 − 3 = 6 kWh입니다.','After two hours the totals are (6, 9, 3) kWh. The spread is 9 − 3 = 6 kWh.'],
   ['셋째 시간에 (3, 0, 6) kWh가 더해져 세 대가 모두 9 kWh를 기록합니다. 차이는 0 kWh입니다.','The third hour adds (3, 0, 6) kWh. All three now show 9 kWh, so the spread is 0 kWh.']
  ],
  deeper:['세 시간마다 세 장치에 같은 전력량이 더해집니다. 9시간 뒤에는 각 장치가 27 kWh씩 사용합니다.','Every three hours adds equal energy to each device. At nine hours each has used 27 kWh.'],
  values:[2],compare:[3]
 },
 {
  title:['전력 수요의 시간 배분','Shifting demand over time'],
  context:['작업에 필요한 12 kWh를 한 시간씩 세 구간에 배분합니다. 연속한 두 배분 단계의 가중치를 곱한 뒤, 세 막대의 합으로 나눠 전체 에너지를 보존합니다.','Schedule a 12 kWh task across three one hour periods. Multiply the two weighting polynomials and divide the resulting coefficients by their sum to preserve total energy.'],
  task:['b가 1에서 2로 바뀌면 마지막 시간에 배정된 에너지가 얼마나 달라질까요?','When b rises from one to two, how does the energy assigned to the last hour change?'],
  steps:[
   ['b가 1이면 막대는 1, 2, 1입니다. 합이 4이므로 마지막 시간에는 12 × 1/4 = 3 kWh를 배정합니다.','At b = 1 the bars are 1, 2, 1. Their sum is four. The last hour gets 12 × 1/4 = 3 kWh.'],
   ['b가 2이면 막대는 1, 3, 2이고 합은 6입니다. 마지막 시간에는 12 × 2/6 = 4 kWh가 갑니다.','At b = 2 the bars are 1, 3, 2 and total six. The final hour gets 12 × 2/6 = 4 kWh.'],
   ['마지막 시간에 1 kWh가 더 배정됩니다. 첫 시간은 3 kWh에서 2 kWh로 줄어듭니다.','The last hour gains 1 kWh while the first drops from 3 kWh to 2 kWh.']
  ],
  deeper:['가운데 막대는 1 + b이고 합은 2(1 + b)입니다. 어느 설정에서도 가운데 시간의 몫은 6 kWh입니다.','The middle bar is 1 + b and the total is 2(1 + b). The middle hour always receives 6 kWh.'],
  values:[1],compare:[2]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["전력을 제한하는 충전기","A charger with a power cap"],"context":["두 충전 요청을 합쳐 최대 8 kW로 공급합니다. 두 요청은 한 시간 동안 일정하며 충전 손실을 무시합니다.","A charger combines two requests and supplies up to 8 kW. Both requests stay constant for one hour. Ignore charging losses."],"task":["둘째 요청이 4 kW일 때 첫 요청을 3 kW에서 6 kW로 높이면 공급하지 못한 전력량은 얼마나 늘까요?","With a second request of 4 kW, how much more energy goes unmet as the first rises from 3 to 6 kW?"],"steps":[["처음에는 7 kW를 모두 공급하므로 부족분은 0 kWh입니다.","All 7 kW are initially supplied, leaving 0 kWh unmet."],["나중에는 10 kW를 요청해도 8 kW만 공급합니다.","The later request totals 10 kW but only 8 kW is supplied."],["한 시간의 부족분은 (10 − 8) × 1 = 2 kWh만큼 늘어요.","Unmet energy rises by (10 − 8) × 1 = 2 kWh over one hour."]],"deeper":["같은 제한을 받고 나온 값이 8 kW이면 원래 요청의 합은? 8 kW부터 16 kW까지 모두 가능해 하나로 복원할 수 없습니다.","A capped reading of 8 kW can result from any total request between 8 and 16 kW. The original total is therefore ambiguous."],"values":[3,4],"compare":[6,4],"control":0,"direction":1},
{"title":["태양전지 회전 검사대","A rotary solar cell tester"],"context":["열두 자리가 있는 검사대에서 출발 자리를 포함해 도달한 자리마다 최초 한 번만 태양전지를 검사합니다. 한 번에 2 J를 쓰며 회전 에너지는 제외합니다.","A twelve slot tester checks a solar cell once at each distinct slot reached, including the start. Each check uses 2 J, excluding rotation energy."],"task":["네 칸씩 이동할 때와 다섯 칸씩 이동할 때 첫 복귀까지 검사한 전지 수와 에너지를 비교하세요.","Compare cells tested and energy used before the first return for moves of four and five slots."],"steps":[["네 칸씩이면 세 자리를 검사해 3 × 2 = 6 J입니다.","Steps of four visit three slots and consume 3 × 2 = 6 J."],["다섯 칸씩이면 5와 12가 서로소라 12번 만에 처음 돌아옵니다.","With steps of five, coprime 5 and 12 imply the first return takes 12 moves."],["열두 자리를 모두 검사해 24 J가 들고 18 J가 늘어요.","Testing all twelve slots takes 24 J, an increase of 18 J."]],"deeper":["정사각형의 네 자리에서 두 칸씩 이동하면? 반 바퀴 회전을 두 번 하면 항등원이라 부분군의 원소는 둘입니다.","What about steps of two on four square corners? Two half turns compose to the identity, so the subgroup has two elements."],"values":[4,12],"compare":[5,12],"control":0,"direction":1},
{"title":["광전 센서의 편광축","Polarization axis of a light sensor"],"context":["수평 편광 빛이 처음에 수평인 이상적인 편광판으로 들어옵니다. 입사 광출력은 6 W입니다. 축이 수평이면 전부 통과하고 수직이면 차단됩니다.","Horizontally polarized light enters an ideal polarizer whose axis starts horizontal. All 6 W pass through a horizontal axis and none through a vertical axis."],"task":["추가 회전은 한 번으로 고정합니다. 첫 회전 수를 한 번에서 두 번으로 바꾸면 투과 광출력은 얼마가 될까요?","Keep one extra quarter turn. How does transmitted power change if the first count rises from one to two?"],"steps":[["처음 합은 두 번이라 180°이고 표시는 +1입니다.","Initially two turns give 180° and label +1."],["수평축으로 되돌아와 6 W 전부 통과합니다.","The horizontal axis transmits all 6 W."],["세 번은 270°로 −1이 되어 투과 광출력이 0 W가 됩니다.","Three turns give 270° and label −1, dropping transmission to 0 W."]],"deeper":["45° 회전도 허용하면 같은 두 표시로 충분할까요? 비스듬한 축은 두 범주에 들어가지 않아 이 판정 규칙의 범위를 벗어납니다.","Do two labels still suffice if 45° turns are allowed? A diagonal axis falls outside the two categories used here."],"values":[1,1],"compare":[2,1],"control":0,"direction":1},
{"title":["병렬 부하의 합성 전력","Combined power of parallel loads"],"context":["직류 전원에 두 전자 부하를 병렬로 연결합니다. 두 부하의 단자 전압이 같고 전류가 위 식을 따르며 배선 손실은 무시합니다.","Two electronic loads share the same DC terminal voltage. Assume their currents obey the model above and ignore wiring losses."],"task":["a = 1 A로 두고 설정을 1에서 2로 바꾸면 전류 합과 전력 합이 어떻게 될까요?","With a = 1 A, how do total current and total power change when the setting goes from 1 to 2?"],"steps":[["처음에는 두 전류가 2 A씩이라 3 V × 4 A = 12 W입니다.","Initially each current is 2 A, giving 3 V × 4 A = 12 W."],["나중에는 1 A와 3 A로 나뉘어 합은 여전히 4 A입니다.","Later the currents are 1 A and 3 A, again totaling 4 A."],["전압이 4 V가 되어 4 × 4 = 16 W로 4 W 늘어요.","The voltage reaches 4 V, giving 4 × 4 = 16 W, an increase of 4 W."]],"deeper":["a = 2 A, t = 2이면? 전류 합은 6 A, 전력은 24 W입니다. 이차항이 남아 합이 직선으로 변하지 않습니다.","At a = 2 A and t = 2 the currents total 6 A and power reaches 24 W. The remaining quadratic term produces curvature."],"values":[1,1],"compare":[2,1],"control":0,"direction":1}
);
