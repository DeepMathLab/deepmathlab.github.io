const lessonGuides = [
 [
  ["공장의 기계 A와 B가 두 전원에서 전기를 끌어 씁니다. 두 전력량계에 각각 5 kWh가 찍혔다면 어느 기계를 몇 시간씩 돌렸을까요?","Machines A and B both draw power from two supplies. If the meters each record 5 kWh, how many hours did each machine run?"],
  ["전력에 운전 시간을 곱하면 사용한 에너지입니다. 기계별 소비 전력을 표로 정리한 행렬에서 한 행은 한 전원을, 한 열은 한 기계를 나타내요.","Multiply power by running time to get energy. Arrange the power readings in a rectangular table called a matrix. Each row represents a supply and each column a machine."],
  ["A와 B의 운전 시간을 각각 x, y시간으로 둡니다. 전원별로 두 기계가 쓰는 전력이 (2, 1), (1, 3) kW이면 2x + y = 5와 x + 3y = 5를 함께 풀어야 해요.","Let x and y count hours for A and B. Their power draws are (2, 1) kW on one supply and (1, 3) kW on the other. We need both 2x + y = 5 and x + 3y = 5."],
  ["둘째 식의 양변을 두 배 하면 2x + 6y = 10입니다. 여기서 첫 식을 빼면 2x가 사라져 5y = 5이고, y = 1을 첫 식에 넣으면 x = 2예요.","Double the second equation to get 2x + 6y = 10. Subtract the first to cancel 2x, leaving 5y = 5. Substitute y = 1 into the first equation to get x = 2."],
  ["두 직선의 교점 (2, 1)은 A를 2시간, B를 1시간 돌렸다는 뜻입니다. 첫 전원은 2 × 2 + 1 = 5, 둘째는 2 + 3 × 1 = 5 kWh로 맞아요.","The intersection (2, 1) means two hours for A and one for B. The first supply delivers 2 × 2 + 1 = 5 kWh and the second delivers 2 + 3 × 1 = 5 kWh."]
 ],
 [
  ["태양광 모듈 위로 센서를 옮기는 로봇 팔이 있습니다. 관절을 고정하고 받침만 왼쪽으로 90° 돌리면 센서가 처음 위치에서 어디로 갈까요?","A robot arm moves a sensor over solar panels. With the joints locked, where will the sensor land if we rotate the base 90° counterclockwise?"],
  ["먼저 오른쪽 한 칸과 위쪽 한 칸이 어디로 가는지 보세요. 회전 뒤 두 화살표의 좌표를 차례대로 열에 적으면 어느 점에나 쓸 수 있는 회전행렬이 됩니다.","Track one step right and one step up. Write the two rotated arrows as columns of a table. This rotation matrix lets us find the new position of any point."],
  ["받침은 원점이고 한 칸은 1 m입니다. 센서의 출발점 (2, 1)을 오른쪽 두 칸과 위쪽 한 칸으로 나눈 뒤, 두 방향을 똑같이 반시계로 돌려요.","The base is at the origin and each grid step is 1 m. Split the starting position (2, 1) into two steps right and one up. Rotate both directions counterclockwise together."],
  ["오른쪽은 위쪽 (0, 1)로, 위쪽은 왼쪽 (−1, 0)으로 바뀝니다. 따라서 센서의 도착점은 2 × (0, 1) + 1 × (−1, 0) = (−1, 2) m입니다.","Right becomes up, (0, 1), and up becomes left, (−1, 0). Combine the rotated steps to get 2 × (0, 1) + 1 × (−1, 0) = (−1, 2) m."],
  ["중심에서의 거리는 처음에 √(2² + 1²), 나중에 √((−1)² + 2²)로 모두 √5 m입니다. 시계 방향으로 90° 되돌리면 (2, 1)에 다시 닿아요.","The distance from the centre is √(2² + 1²) before rotation and √((−1)² + 2²) afterwards. Both equal √5 m. Turning 90° clockwise takes the sensor back to (2, 1)."]
 ],
 [
  ["뜨거운 물통과 찬 물통이 서로 열을 주고받습니다. 매번 두 온도를 따로 계산하지 않고도 몇 번 뒤의 온도 차를 예측할 수 있을까요?","A hot tank exchanges heat with a cold one. Can we predict their temperature difference several rounds ahead without calculating both temperatures at every round?"],
  ["두 온도를 평균과 평균에서 벗어난 양으로 나눠 봅시다. 열 교환을 나타내는 행렬을 곱했을 때 자기 자신의 일정한 배수가 되는 영벡터 이외의 벡터가 고유벡터예요.","Separate the temperatures into their mean and deviations from it. An eigenvector is a nonzero vector that a matrix transforms into a multiple of itself."],
  ["열용량이 같고 외부로 열이 새지 않아요. 처음 80 °C와 20 °C인 두 물통의 온도가 교환할 때마다 직전 온도 차의 20%만큼 서로 가까워집니다.","The tanks have equal heat capacity and lose no heat to their surroundings. They start at 80 °C and 20 °C. Each temperature moves toward the other by 20% of the preceding gap."],
  ["처음 차이는 60 °C라서 양쪽이 각각 0.2 × 60 = 12 °C씩 변해 68 °C와 32 °C가 됩니다. 평균은 50 °C 그대로이고 편차는 (30, −30)에서 (18, −18)로 줄어요.","The initial gap is 60 °C. Both temperatures change by 0.2 × 60 = 12 °C, reaching 68 °C and 32 °C. Their mean stays at 50 °C while deviations shrink from (30, −30) to (18, −18)."],
  ["편차가 0.6배가 되므로 (30, −30)은 고유벡터입니다. 온도 차도 매번 0.6배가 되어 두 번 뒤에는 60 × 0.6 × 0.6 = 21.6 °C까지 줄어요.","The deviations scale by 0.6, making (30, −30) an eigenvector. The gap keeps the same fraction each round. After two rounds it is 60 × 0.6 × 0.6 = 21.6 °C."]
 ],
 [
  ["센서 신호가 1 V에서 2 V로 두 배가 되면 기준 전력도 2 kW에서 4 kW로 늘어요. 그런데 3 V에서는 7 kW입니다. 어떤 직선으로 보정할까요?","When a sensor signal doubles from 1 V to 2 V, reference power doubles from 2 kW to 4 kW. At 3 V it reaches 7 kW. Which straight line fits best?"],
  ["기준값에서 직선의 예측값을 빼면 잔차입니다. 잔차의 부호가 달라도 실수가 서로 지워지지 않도록 제곱해서 더하고 그 합을 가장 작게 하는 최소제곱법을 씁니다.","Subtract each prediction from its reference value to get a residual. Squaring keeps errors of opposite signs from cancelling. Least squares chooses the line with the smallest sum of squared residuals."],
  ["영점이 맞으므로 예측 전력을 ax로 두고 기울기 a를 찾습니다. 세 점을 똑같이 반영하면 잔차 제곱합은 S = (2 − a)² + (4 − 2a)² + (7 − 3a)²입니다.","With zero already calibrated, predict power as ax and find the slope a. Giving each point equal weight yields S = (2 − a)² + (4 − 2a)² + (7 − 3a)²."],
  ["식을 펼치면 S = 14a² − 62a + 69입니다. 위로 열린 포물선의 가장 낮은 곳에서 기울기 28a − 62가 0이므로 a = 62/28 = 31/14 kW/V예요.","Expand to get S = 14a² − 62a + 69. At the lowest point of this upward-opening parabola, its slope 28a − 62 is zero. This gives a = 62/28 = 31/14 kW/V."],
  ["3 V에서 정확한 기울기를 쓰면 93/14 ≈ 6.64 kW입니다. 슬라이더에서는 기울기를 먼저 2.21로 반올림하므로 3 × 2.21 = 6.63 kW가 표시돼요.","Using the exact slope at 3 V gives 93/14 ≈ 6.64 kW. The slider rounds the slope first to 2.21, so its display reads 3 × 2.21 = 6.63 kW."]
 ]
];
