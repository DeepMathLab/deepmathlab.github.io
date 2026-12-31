const lessonGuides = [
 [
  ["태양광 발전기의 계기에 한 시간 뒤 3 kW가 뜹니다. 지금 이 순간 출력이 얼마나 빠르게 늘고 있는지도 이 숫자 하나로 알 수 있을까요?","A solar panel’s meter reads 3 kW one hour after sunrise. Can that single reading tell us how quickly power is increasing right now?"],
  ["두 시각의 출력 차를 걸린 시간으로 나누면 평균변화율입니다. 두 시각을 가까이할수록 그래프에서 두 점을 잇는 선은 첫 점의 접선에 가까워져요.","Divide the change in power by the elapsed time to find the average rate. As the readings move closer in time, the line joining the two points approaches the tangent at the first point."],
  ["처음 네 시간의 출력을 P(t) = t(4 − t) kW로 둡니다. 한 시간째부터 h시간 뒤까지의 평균변화율을 구하고, h를 0에 가깝게 줄여 봅시다.","Model power over four hours by P(t) = t(4 − t) kW. Start at hour one, compute the average rate over the next h hours, then shrink h toward zero."],
  ["P(1 + h) = (1 + h)(3 − h) = 3 + 2h − h²입니다. 처음의 3을 빼고 h로 나누면 2 − h이므로 h가 1, 0.5일 때 각각 1, 1.5 kW/h예요.","Expand P(1 + h) to get (1 + h)(3 − h) = 3 + 2h − h². Subtract 3 and divide by h. The result, 2 − h, gives 1 and 1.5 kW/h for h of 1 and 0.5."],
  ["극한값 2 kW/h가 한 시간째의 순간변화율입니다. 세 시간째에도 출력은 3 kW입니다. P(3 + h) = (3 + h)(1 − h) = 3 − 2h − h²이므로 평균변화율은 −2 − h예요. h가 0에 다가갈 때 기울기는 −2 kW/h라서 출력이 줄어요.","The limiting rate of 2 kW/h is the derivative at hour one. At hour three the output is again 3 kW. Expand P(3 + h) = (3 + h)(1 − h) = 3 − 2h − h² to get an average rate of −2 − h. As h tends to zero, the slope tends to −2 kW/h. Power is falling."]
 ],
 [
  ["양수 발전소의 위쪽 저수조에 물이 한 눈금만큼 들어 있습니다. 펌프를 3분 돌리면 어디까지 찰까요? 한 눈금은 1 m³입니다.","A pumped storage plant has water up to the first mark in its upper tank. Each mark represents 1 m³. Which mark will the water reach after three minutes of pumping?"],
  ["유량은 단위 시간에 들어오는 물의 부피예요. 유량 그래프에서 가로의 시간과 세로의 유량을 곱한 넓이가 그동안 새로 들어온 부피입니다.","Flow rate tells us how much water enters per unit of time. Multiply the width in minutes by the height in cubic metres per minute. This area measures the added volume."],
  ["분당 2 m³가 꾸준히 들어오고 물이 새거나 넘치지 않는다고 합시다. 목표 시각은 3분이고, 그때까지 흐른 시간 t에 따른 전체 부피 V를 구해요.","Assume a steady inflow of 2 m³ per minute with no leaks or overflow. The target time is three minutes. Track the total volume V as the current time t advances."],
  ["1분 뒤에는 1 + 2 = 3 m³입니다. 목표 시각인 3분까지 직사각형의 넓이는 3 × 2 = 6 m³이고 처음 물까지 더하면 7 m³예요.","After one minute the tank holds 1 + 2 = 3 m³. By minute three, the rectangle covers 3 × 2 = 6 m³. Including the original water brings the total to 7 m³."],
  ["거꾸로 다섯째 눈금까지 채우려면 5 − 1 = 4 m³를 더 넣어야 합니다. 분당 2 m³씩 넣으니 4 ÷ 2 = 2분이면 되겠네요.","Work backwards from the fifth mark. We need to add 5 − 1 = 4 m³. At 2 m³ per minute this takes 4 ÷ 2 = 2 minutes."]
 ],
 [
  ["해가 구름에 가리면 태양광 출력이 금세 달라집니다. 발전기가 마지막에 멈춰도 그전에 생산한 전기는 어떻게 전력량계에 남을까요?","A cloud can change solar power in seconds. Once the panels stop producing power, how can the energy meter still tell us how much they generated?"],
  ["1 kW를 한 시간 유지하면 에너지는 1 kWh입니다. 출력이 변할 때는 시간을 잘게 나눠 각 구간의 대표 출력과 시간을 곱한 뒤 모두 더해요.","A steady 1 kW for one hour delivers 1 kWh. When power varies, split the time into intervals. Multiply a representative power by each interval’s duration and add the results."],
  ["네 시간 동안 P(t) = 4t − t² kW로 발전합니다. 먼저 한 시간씩 나누고 각 구간 중간인 0.5, 1.5, 2.5, 3.5시간의 출력을 써 봅시다.","Take P(t) = 4t − t² kW over four hours. Start with one-hour intervals and sample the power halfway through each one, at 0.5, 1.5, 2.5 and 3.5 hours."],
  ["첫 중점에서는 4 × 0.5 − 0.5² = 1.75 kW입니다. 네 직사각형의 넓이를 합하면 (1.75 + 3.75 + 3.75 + 1.75) × 1 = 11 kWh예요.","At the first midpoint we get 4 × 0.5 − 0.5² = 1.75 kW. The four rectangle areas total (1.75 + 3.75 + 3.75 + 1.75) × 1 = 11 kWh."],
  ["폭을 한없이 줄이면 합은 정적분에 다가갑니다. 누적량 E(t) = 2t² − t³/3을 미분하면 P(t)이고, E(4) = 32 − 64/3 ≈ 10.67 kWh는 그대로 남아요.","As widths shrink, the sum approaches the integral. Differentiating E(t) = 2t² − t³/3 gives P(t). At shutdown, the meter retains E(4) = 32 − 64/3 ≈ 10.67 kWh."]
 ],
 [
  ["벽에 붙여 직사각형 태양광 부지를 만듭니다. 울타리 20 m로 세 변만 막는다면 벽에서 얼마나 멀리 나와야 가장 넓은 땅을 쓸 수 있을까요?","A wall already encloses one side of a rectangular solar yard. Given 20 m of fencing for the other three sides, how far should we extend from the wall to maximise area?"],
  ["깊이를 1 m 늘리려면 양옆에 울타리가 1 m씩 더 필요해 폭은 2 m 줄어요. 깊이에 따른 넓이의 기울기를 보면 어느 쪽 변화가 더 큰지 알 수 있습니다.","Each extra metre of depth uses a metre of fence on each side, costing two metres of width. The slope of the area graph tells us which effect wins."],
  ["깊이를 x m로 쓰면 폭은 20 − 2x m입니다. 두 길이가 음수가 될 수 없으므로 0 ≤ x ≤ 10에서 넓이 A = x(20 − 2x)를 비교해요.","For a depth of x metres the width is 20 − 2x metres. Both lengths must be nonnegative, so compare A = x(20 − 2x) over 0 ≤ x ≤ 10."],
  ["깊이가 4 m면 4 × 12 = 48 m², 6 m면 6 × 8 = 48 m²예요. 기울기 A′ = 20 − 4x가 양수에서 음수로 바뀌는 곳은 x = 5입니다.","Depths of 4 and 6 m give 4 × 12 = 48 m² and 6 × 8 = 48 m². The slope A′ = 20 − 4x changes from positive to negative at x = 5."],
  ["양 끝에서는 넓이가 0이고, 깊이 5 m에서 폭 10 m로 최대 50 m²를 얻습니다. 울타리도 5 + 10 + 5 = 20 m로 정확히 맞아요.","Both endpoints give zero area. At a depth of 5 m and width of 10 m, the maximum is 50 m². The fence lengths check out at 5 + 10 + 5 = 20 m."]
 ]
];
