const lessonGuides = [
 [
  ["뜨거운 물통에 찬물이 들어오고 같은 양의 물이 빠져나갑니다. 1초마다 확인하면 처음으로 45 °C 이하가 되는 시각은 몇 초일까요? 1초마다 한 번에 바꾸는 계산과 계속 섞이는 모형을 비교합니다.","Cold water enters a hot tank while an equal amount flows out. At which whole-second reading will the temperature first reach 45 °C or below? Compare one exchange per second with continuous mixing."],
  ["물의 양이 일정하므로 물과 함께 들어오고 나가는 열만 세면 됩니다. 매초 물의 20%가 바뀌면 유입 온도보다 얼마나 높은지가 냉각 속도를 결정합니다.","With constant volume, track only the heat carried in and out. At an exchange rate of 20% per second, the excess over inlet temperature determines how quickly the tank cools."],
  ["10 L가 60 °C이고 20 °C 물이 초당 2 L 들어옵니다. 첫 1초간 60 °C로 빠져나간다고 계산하면 0.8 × 60 + 0.2 × 20 = 52 °C입니다.","Start with 10 L at 60 °C. Water at 20 °C enters at 2 L/s. Treating the first second of outflow as 60 °C gives 0.8 × 60 + 0.2 × 20 = 52 °C."],
  ["계속 섞으면 온도 차 D = T − 20의 변화율은 dD/dt = −(2/10)D입니다. 자신의 크기에 비례해 감소하므로 D = 40 exp(−0.2t)입니다. t는 초 단위입니다.","With continuous mixing, the excess D = T − 20 follows dD/dt = −(2/10)D. A quantity falling in proportion to itself gives D = 40 exp(−0.2t) with time t in seconds."],
  ["D = 25를 풀면 t = ln(40/25) ÷ 0.2 ≈ 2.35초입니다. 20을 다시 더하면 2초에 약 46.81 °C, 3초에 약 41.95 °C입니다. 정수 시각 중 3초가 처음입니다. 매초 한 번씩 계산한 40.48 °C보다 높은 이유는 나가는 물도 계속 식기 때문입니다.","Solving D = 25 gives t = ln(40/25) ÷ 0.2 ≈ 2.35 seconds. Add 20 back. At two seconds we get about 46.81 °C and at three about 41.95 °C. Three is the first whole second that works. The outflow also cools, explaining why the continuous value exceeds the stepped 40.48 °C."]
 ],
 [
  ["관 속 뜨거운 물 한 덩어리가 오른쪽으로 이동합니다. 벽으로 열이 새지 않는데도 계산 화면에서 가장 높은 온도가 낮아집니다. 열은 어디에 있을까요?","A hot patch of water moves right through an insulated pipe. The computed peak temperature falls even without heat loss through the wall. Where did the heat go?"],
  ["한 칸의 물이 어느 쪽에서 왔는지 추적합니다. 한 걸음 동안 절반만 교체되면 절반은 그 칸, 절반은 왼쪽 이웃의 이전 온도를 갖습니다.","Trace where each cell's water came from. If half is replaced in one step, half retains the cell's previous temperature and half comes from its left neighbor."],
  ["1번 칸만 60 °C이고 다른 칸과 유입수는 20 °C입니다. 물이 네 칸을 갈 시간을 여덟 걸음으로 나누면 한 걸음의 이동 비율은 4/8 = 0.5입니다.","Only cell one starts at 60 °C. All other cells and incoming water are at 20 °C. Cover four cells in eight steps for a travel fraction of 4/8 = 0.5."],
  ["처음에 1번과 2번은 각각 (60 + 20) ÷ 2 = 40 °C가 됩니다. 이 두 값을 함께 써서 다시 평균하면 1번부터 30, 40, 30 °C입니다.","The first update gives (60 + 20) ÷ 2 = 40 °C in cells one and two. Use these old values together in the next update to obtain 30, 40 and 30 °C."],
  ["기준 20 °C를 빼고 합하면 10 + 20 + 10 = 40 K입니다. 처음 초과 온도 40 K와 같으므로 열용량이 같은 칸 전체의 추가 열은 그대로입니다.","Subtract the 20 °C baseline and add the differences. The sum 10 + 20 + 10 = 40 K matches the initial excess. Equal cell heat capacities therefore give the same total extra heat."]
 ],
 [
  ["가운데만 뜨겁고 양옆은 차가운 액체가 있습니다. 열이 퍼지기만 하는데 계산 결과가 처음의 가장 차가운 온도보다 낮아질 수 있을까요?","A hot cell sits between two cooler ones. If all that happens is diffusion, can a computed temperature fall below the original minimum?"],
  ["세 온도를 음수가 아닌 비율로 섞고 비율의 합이 1이면 결과는 세 값 사이에 있습니다. 시간 간격을 키우면 가운데 비율이 음수가 될 수 있어서 그 범위를 먼저 확인합니다.","A weighted average with nonnegative weights summing to one stays within the original range. Increasing the time step can make the central weight negative. Check it first."],
  ["가운데는 60 °C, 이웃은 모두 20 °C입니다. 시간 간격을 초로 넣으면 양쪽 가중치는 각각 0.1 × 시간 간격이고, 가운데는 1에서 두 가중치를 뺀 값입니다.","The center starts at 60 °C and both neighbors at 20 °C. Each neighbor gets weight 0.1 times the step in seconds. The center gets what remains of one."],
  ["2초를 쓰면 양쪽은 0.2씩, 가운데는 0.6입니다. 새 온도는 0.6 × 60 + 0.4 × 20 = 44 °C입니다. 6초면 가운데 가중치가 −0.2입니다.","At two seconds each neighbor gets 0.2 and the center gets 0.6. The result is 0.6 × 60 + 0.4 × 20 = 44 °C. A six-second step gives the center weight −0.2."],
  ["6초 한 걸음의 결과는 −0.2 × 60 + 1.2 × 20 = 12 °C입니다. 범위를 벗어나므로 이 계산을 신뢰할 수 없습니다. 6초를 2초씩 세 번으로 나누면 매번 조건을 지킵니다.","One six-second update yields −0.2 × 60 + 1.2 × 20 = 12 °C. This violates the range. Three two-second updates reach the same time while respecting the weight condition."]
 ],
 [
  ["두 판 사이로 액체를 밀어 냉각합니다. 벽에서는 액체가 멈추는데 가운데는 얼마나 빨리 흐를까요? 몇 지점의 속도에서 출발해 필요한 동력을 추정합니다.","Pressure drives coolant between plates. The fluid is stationary at each wall. How fast is it at the center? Use velocities at a few locations to estimate power."],
  ["벽과 내부 세 점을 같은 간격으로 놓습니다. 정상 흐름에서 압력이 미는 효과와 점성이 맞섭니다. 각 내부 값을 양옆의 평균에 압력 효과를 더한 값으로 고쳐 갑니다.","Space three interior points evenly between the walls. In steady flow pressure forcing balances viscosity. Revise each interior speed to the average of its neighbors plus a pressure contribution."],
  ["압력 기울기 크기 2000 Pa/m, 간격 0.005 m, 점도 1 Pa·s를 넣습니다. 압력 항은 2000 × 0.005² ÷ (2 × 1) = 0.025 m/s, 즉 2.5 cm/s입니다.","Use pressure gradient magnitude 2000 Pa/m, spacing 0.005 m and viscosity 1 Pa·s. The correction is 2000 × 0.005² ÷ (2 × 1) = 0.025 m/s or 2.5 cm/s."],
  ["처음 속력을 모두 0으로 놓으면 첫 반복의 내부 세 점은 모두 2.5입니다. 둘째 반복에서 벽 옆은 (0 + 2.5) ÷ 2 + 2.5 = 3.75, 가운데는 5 cm/s입니다.","Start at zero everywhere. All three interior speeds become 2.5 in the first iteration. In the second the wall neighbor gets (0 + 2.5) ÷ 2 + 2.5 = 3.75 and the center gets 5 cm/s."],
  ["폭과 길이를 각각 1 m로 둡니다. 속력을 m/s로 바꾸고 띠의 단면적을 곱해 더하면 유량은 0.005 × (0.0375 + 0.05 + 0.0375) = 0.000625 m³/s입니다. 압력차 2000 Pa를 곱한 유체 동력은 1.25 W입니다. 두 번 반복한 근삿값이므로 더 반복해 확인합니다.","For a channel 1 m wide and 1 m long, convert speeds to m/s and sum the flows through the strips. Flow is 0.005 × (0.0375 + 0.05 + 0.0375) = 0.000625 m³/s. Multiply by the pressure drop of 2000 Pa for 1.25 W of hydraulic power. Check this two-iteration estimate by iterating further."]
 ],
 [
  ["같은 양의 물을 더 가는 관으로 보냅니다. 지름을 절반으로 줄이면 평균 속력과 흐름의 성격을 나타내는 레이놀즈 수가 각각 얼마나 바뀔까요?","Send the same water flow through a narrower pipe. How does halving the diameter affect both mean speed and the Reynolds number used to characterize the flow?"],
  ["초당 통과하는 부피는 단면적과 평균 속력의 곱입니다. 레이놀즈 수는 관성 효과와 점성 효과를 비교하므로 속력뿐 아니라 길이 척도인 지름도 들어갑니다.","Volume per second equals area times mean speed. Reynolds number compares inertial and viscous effects, so it uses the pipe diameter as a length scale as well as speed."],
  ["8 mL/s는 8000 mm³/s입니다. 지름 8 mm의 단면적은 반지름 4 mm를 써서 16π mm²입니다. 동점도는 1 mm²/s입니다.","Convert 8 mL/s to 8000 mm³/s. A diameter of 8 mm means a radius of 4 mm and area 16π mm². Use kinematic viscosity 1 mm²/s."],
  ["평균 속력은 8000 ÷ (16π) ≈ 159.15 mm/s입니다. 레이놀즈 수는 159.15 × 8 ÷ 1 ≈ 1273입니다. 길이와 시간 단위가 모두 약분됩니다.","Mean speed is 8000 ÷ (16π) ≈ 159.15 mm/s. Reynolds number is 159.15 × 8 ÷ 1 ≈ 1273. The length and time units cancel."],
  ["지름을 절반으로 줄이면 넓이는 1/4, 속력은 네 배입니다. 레이놀즈 수는 4 × 1/2 = 2배입니다. 이 수만으로 실제 천이 지점을 정확히 정할 수는 없습니다.","Half the diameter gives a quarter of the area and four times the speed. Reynolds number increases by 4 × 1/2 = 2. The exact transition point cannot be inferred from this number alone."]
 ],
 [
  ["고리 모양의 단열 관에서 뜨거운 물을 1초 동안 1 m 옮깁니다. 온도 봉우리가 퍼져 보이면 그만큼 에너지가 사라졌다고 해석해도 될까요?","Hot water moves one meter in one second around an insulated loop. If the computed peak spreads out, has thermal energy gone missing?"],
  ["열이 실제로 퍼지지 않는 이동 모형에서도 이웃과 평균을 반복하면 경계가 흐려집니다. 이 수치확산을 열손실과 구분하려면 각 칸의 에너지를 더합니다.","Repeated averaging can blur an edge even in pure transport. To distinguish this numerical diffusion from heat loss, add the energy in all cells."],
  ["4 m 고리를 1 m씩 나눕니다. 한 칸은 60 °C, 나머지는 20 °C입니다. 1 m당 열용량은 1 kJ/K이므로 기준을 넘는 에너지는 40 kJ입니다.","Divide a 4 m loop into 1 m cells. One is at 60 °C and the others at 20 °C. With 1 kJ/K of heat capacity per meter, the excess is 40 kJ."],
  ["반 칸씩 움직이도록 매번 왼쪽과 평균합니다. 한 번 뒤 뜨거운 두 칸은 40 °C씩, 두 번 뒤 세 칸은 30, 40, 30 °C입니다.","Average each cell with its left neighbor to advance half a cell. The two warm cells reach 40 °C each. The next step gives 30, 40 and 30 °C."],
  ["기준보다 높은 양은 10, 20, 10 K입니다. 합에 칸의 열용량을 곱하면 여전히 40 kJ입니다. 칸 폭을 1/4로 줄이면 칸당 열용량도 1/4로 줄여야 합니다.","Excesses of 10, 20 and 10 K still give 40 kJ after multiplying by cell heat capacity. A grid with a quarter of the cell width must use a quarter of the heat capacity per cell."]
 ],
 [
  ["컴퓨터가 계산을 32번만 반복할 수 있습니다. 유로를 더 잘게 나누면 항상 더 정확한 유량을 얻을까요?","Suppose a computer can afford only 32 iterations. Will using more grid points across a channel always give a better flow estimate?"],
  ["점 몇 개로 곡선을 대신할 때 격자 오차가 생깁니다. 그 점들의 계산도 끝까지 수렴시키지 못하면 반복 오차가 남습니다. 두 원인을 분리해 비교합니다.","A few points approximate a curve, creating grid error. Stopping before their values converge leaves iteration error. Measure the two contributions separately."],
  ["정확한 유량은 4/3 L/s입니다. n등분한 뒤 충분히 반복해 각 띠의 유량을 더합니다. i가 1부터 n−1일 때 Σ i(n−i) = n(n²−1)/6이므로 Qₙ = (8/n³)Σ i(n−i) = (4/3)(1−1/n²) L/s입니다. 상대 격자 오차는 1/n²입니다.","The exact flow is 4/3 L/s. After convergence, sum the strip flows. From i = 1 to n−1, Σ i(n−i) = n(n²−1)/6. Thus Qₙ = (8/n³)Σ i(n−i) = (4/3)(1−1/n²) L/s. Relative grid error is 1/n²."],
  ["4등분이면 1/16 = 6.25%, 8등분이면 1/64 = 1.5625%입니다. 그런데 32회째 반복 오차는 각각 약 0.0014%와 7.72%입니다. 여기서는 정확한 유량으로 나눈 값입니다.","Four intervals give 1/16 = 6.25% and eight give 1/64 = 1.5625%. At iteration 32 the iteration errors relative to the exact flow are about 0.0014% and 7.72%."],
  ["둘 다 작게 예측하므로 두 오차를 더합니다. 8등분에서 약 9.28%로 더 큽니다. 격자를 촘촘하게 바꾼 뒤에는 반복을 더 해도 값이 변하는지 확인하세요.","Both errors underestimate flow and add. The finer grid gives about 9.28% total error, which is larger. After refining a grid, check whether additional iterations still change the result."]
 ],
 [
  ["부피가 일정하고 물로 가득 찬 냉각실에서 초당 6 L가 들어오고 2 L만 나간다는 계산 결과를 얻었습니다. 물이 압축되지 않는다면 무엇을 고쳐야 할까요?","A calculation predicts 6 L/s entering a rigid, water-filled cooling chamber and only 2 L/s leaving. If water is incompressible, what must we correct?"],
  ["유입과 유출의 차이를 없애야 합니다. 칸의 압력을 높이면 들어오는 물은 줄고 나가는 물은 늘어납니다. 한쪽만 고치는 것보다 두 효과를 함께 계산해야 합니다.","The imbalance must vanish. Raising chamber pressure reduces inflow and increases outflow. Account for both effects in a single correction."],
  ["처음 차이는 6 − 2 = 4 L/s입니다. 압력 1 kPa마다 유입이 0.3 L/s 줄고 유출이 0.2 L/s 늘면 차이는 0.5 L/s씩 줄어듭니다.","The initial gap is 6 − 2 = 4 L/s. Each extra kPa lowers inflow by 0.3 L/s and raises outflow by 0.2 L/s, shrinking the gap by 0.5 L/s."],
  ["필요한 압력 변화는 4 ÷ 0.5 = 8 kPa입니다. 유입은 6 − 0.3 × 8 = 3.6 L/s, 유출은 2 + 0.2 × 8 = 3.6 L/s입니다.","The required pressure change is 4 ÷ 0.5 = 8 kPa. Inflow becomes 6 − 0.3 × 8 = 3.6 L/s and outflow becomes 2 + 0.2 × 8 = 3.6 L/s."],
  ["절반만 보정하면 유입 4.8과 유출 2.8 사이에 2 L/s가 남습니다. 한 번에 차이가 0이 되는 것은 주어진 선형 관계에서의 결과입니다.","Applying half the correction leaves a 2 L/s gap between 4.8 and 2.8. Exact balance in one full step depends on the stated linear relations."]
 ]
];
