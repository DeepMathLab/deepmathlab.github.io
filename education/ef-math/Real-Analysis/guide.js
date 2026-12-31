const lessonGuides = [
 [
  ["발전기를 켤 때만 에너지를 따로 씁니다. 운전 시간이 길어지면 이 시동 비용이 시간당 평균에 얼마나 남을까요? 평균 전력이 정해진 범위 안에 들어오는 시점을 찾아봅시다.","A generator uses extra energy only at startup. How much of that cost remains in the hourly average after a long run? Find when the average enters a specified band."],
  ["한 시간, 두 시간, 세 시간 뒤의 평균을 차례로 적으면 수열이 됩니다. 극한을 확인하려면 원하는 오차를 먼저 정하고 그 뒤 모든 항이 오차 안에 드는 시점을 찾습니다.","Write down the average after one, two and three hours to make a sequence. To test a limit, choose a tolerance first and find a point after which every term stays within it."],
  ["시동에 2 kWh, 운전에 매시간 5 kWh가 듭니다. n시간 사용량 2 + 5n을 n으로 나누면 평균은 5 + 2/n kW입니다.","Startup costs 2 kWh and operation costs 5 kWh each hour. Divide 2 + 5n by the n hours to get an average of 5 + 2/n kW."],
  ["5 kW와의 차이는 2/n입니다. 이 차이가 0.25 kW보다 작으려면 양수 n을 곱해 2가 0.25n보다 작아야 합니다. 따라서 n은 8보다 큽니다.","The gap from 5 kW is 2/n. To keep it below 0.25 kW, multiply by the positive n. Then 2 must be less than 0.25n, so n must exceed 8."],
  ["8시간에는 차이가 정확히 0.25라서 제외합니다. 9시간에는 약 0.222이고 이후 더 작아지므로 처음 조건을 만족하는 정수 시간은 9입니다. 허용 오차를 0.5 kW로 완화하면 2/n < 0.5에서 n > 4이므로 5시간부터입니다.","At eight hours the gap equals 0.25 and fails the strict test. At nine it is about 0.222 and keeps shrinking. Nine is the first qualifying whole hour. With a looser tolerance of 0.5 kW, the condition 2/n < 0.5 gives n > 4, so five hours suffice."]
 ],
 [
  ["전류계는 조금씩 흔들립니다. 원하는 전력의 오차를 먼저 정했다면 전류는 어느 정도까지 흔들려도 될까요?","An ammeter reading fluctuates. If we first specify a tolerance on power, how far may the current move?"],
  ["출력의 허용 폭을 입력의 허용 폭으로 거슬러 갑니다. 연속이라는 말에는 원하는 출력 오차를 아무리 작게 정해도 알맞은 양의 입력 폭을 찾을 수 있다는 뜻이 담겨 있습니다.","Work backward from a permitted output error to an input tolerance. Continuity means that even for an arbitrarily small positive output tolerance, a suitable positive input tolerance exists."],
  ["전압을 3 V로 고정하면 전력은 전류의 수치에 3을 곱한 값입니다. 기준 2 A의 전력은 6 W입니다.","Hold voltage at 3 V. Multiply the current in amperes by 3 to get watts. The reference current of 2 A gives 6 W."],
  ["전력 오차를 0.9 W 미만으로 정합니다. 전류 오차가 세 배로 반영되므로 입력 차이를 0.9 ÷ 3 = 0.3 A 미만으로 제한합니다.","Require power error below 0.9 W. Current error is multiplied by three, so require the input difference to be less than 0.9 ÷ 3 = 0.3 A."],
  ["2.2 A이면 기준보다 0.2 A 높고 전력은 6.6 W입니다. 오차 0.6 W는 0.9 W 미만이지만 0.6 W 미만이라는 조건에는 맞지 않습니다.","At 2.2 A we are 0.2 A above target and power is 6.6 W. The error of 0.6 W is below 0.9 W but fails a strict limit of 0.6 W."]
 ],
 [
  ["발전기의 출력을 두 번만 읽었습니다. 처음에는 수요에 못 미쳤고 나중에는 수요를 넘었습니다. 그 사이 두 값이 같아진 순간이 반드시 있었을까요?","We read a generator twice. It first delivered less power than demand and later delivered more. Was there necessarily a moment of equality?"],
  ["수요가 일정하고 출력이 끊김 없이 변한다면 출력과 수요의 차이는 음수에서 양수로 바뀔 때 0을 지나야 합니다. 이 중간값 정리를 쓰면 답을 포함한 구간을 절반씩 좁힐 수 있습니다.","With fixed demand and a continuously varying output, the difference from demand must pass through zero when going from negative to positive. The intermediate value theorem lets us halve a bracket while keeping a solution."],
  ["경과 시간 t를 시간 단위로 넣으면 출력은 t² kW, 수요는 5 kW입니다. 차이는 2시간에 −1 kW, 3시간에 4 kW입니다.","For elapsed time t in hours, output is t² kW and demand is 5 kW. The gap is −1 kW at two hours and 4 kW at three."],
  ["가운데 2.5시간의 차이는 6.25 − 5 = 1.25 kW입니다. 부호가 다른 2와 2.5 사이를 남깁니다. 다음 중점 2.25에서도 차이가 양수입니다.","At the midpoint of 2.5 hours the gap is 6.25 − 5 = 1.25 kW. Keep 2 to 2.5, whose ends have opposite signs. The next midpoint of 2.25 also gives a positive gap."],
  ["남은 폭은 0.25시간입니다. 그 중점을 답으로 쓰면 오차는 최대 0.125시간, 즉 7.5분입니다. 갑자기 뛰는 출력에는 이 보장을 쓸 수 없습니다.","The remaining width is 0.25 hours. Its midpoint is at most 0.125 hours or 7.5 minutes from a solution. A jump in output can invalidate the guarantee."]
 ],
 [
  ["회수 장치가 매번 남은 열의 절반을 모읍니다. 처음 8 kWh 중 95%인 7.6 kWh를 모으려면 몇 단계를 가동할까요?","A recovery unit collects half the remaining heat in each stage. How many stages will recover 95% of the initial 8 kWh, or 7.6 kWh?"],
  ["4, 2, 1처럼 줄어드는 회수량을 계속 더하는 대신 아직 남은 양을 구하면 목표와의 차이를 바로 알 수 있습니다.","The recovered amounts start at 4, 2 and 1. Tracking what remains lets us compare directly with the target without adding a long series."],
  ["회수하지 못해도 되는 양은 8 − 7.6 = 0.4 kWh입니다. 다른 손실이 없다면 n단계 뒤 남은 양은 8을 2로 n번 나눈 값입니다.","At most 8 − 7.6 = 0.4 kWh may remain. Assuming no other losses, divide 8 by 2 a total of n times."],
  ["네 단계 후 8 ÷ 16 = 0.5 kWh가 남습니다. 한 번 더 거치면 0.25 kWh로 줄어 기준을 충족합니다.","Four stages leave 8 ÷ 16 = 0.5 kWh. A fifth reduces this to 0.25 kWh, which meets the requirement."],
  ["회수량은 8 − 0.25 = 7.75 kWh입니다. 7.75 ÷ 8 = 96.875%입니다. 매번 남은 양이 줄어드니 다섯 번째가 처음입니다.","Recovery is 8 − 0.25 = 7.75 kWh. That is 7.75 ÷ 8 = 96.875%. The remainder shrinks each time, so five is the first stage that works."]
 ],
 [
  ["계측기가 발전 출력을 계속 갱신합니다. 바로 다음 값만 비슷하면 화면을 꺼도 될까요? 한참 뒤의 두 값도 서로 가까울지 보장하고 싶습니다.","A meter keeps updating a generator estimate. Is it enough for the next reading to be close? We want a guarantee for any pair of late readings."],
  ["코시 조건은 충분히 뒤쪽의 모든 쌍을 비교합니다. 차이의 상한은 차이가 넘지 못하는 가장 작은 경계입니다. 실제로 경계에 도달하는지는 별개입니다.","The Cauchy condition compares every pair of sufficiently late terms. A supremum is the smallest upper bound. The differences need never reach it."],
  ["n번째 값은 10 − 8/n kW입니다. 수열 자체는 10 kW에 가까워집니다. n번째부터 앞으로 더 늘 수 있는 양의 상한은 8/n kW입니다.","Reading n is 10 − 8/n kW. The sequence itself approaches 10 kW. The supremum of the change from reading n is 8/n kW."],
  ["네 번째는 8 kW, 여덟 번째는 9 kW입니다. 차이가 1 kW라서 1 kW 미만이라는 조건을 네 번째부터는 보장할 수 없습니다.","Readings four and eight are 8 and 9 kW. The gap equals 1 kW, so starting at four fails the strict test."],
  ["여덟 번째부터 모든 값은 9 이상이고 10 미만입니다. 차이의 상한은 1이지만 실제 두 항의 차이는 항상 1 미만입니다.","From eight onward every value is at least 9 and strictly below 10. The supremum of the gap is 1, yet every actual pair differs by less than 1."]
 ],
 [
  ["네 시간 동안 모은 에너지를 알면 평균 전력을 구할 수 있습니다. 발전기가 바로 그 전력을 낸 순간도 있을까요?","From energy collected over four hours we can find average power. Did the generator ever deliver precisely that power?"],
  ["누적 에너지 그래프에서 양 끝을 잇는 선의 기울기는 평균 전력, 접선의 기울기는 순간 전력입니다. 그래프가 연속이고 안쪽에서 미분 가능하면 두 기울기가 같아지는 곳이 있습니다.","On a cumulative energy graph the endpoint chord gives average power and the tangent gives instantaneous power. Continuity on the interval and differentiability inside ensure these slopes match somewhere."],
  ["시간 t를 시간 단위로 넣고 에너지를 t + 2t² kWh로 둡니다. 네 시간에는 4 + 32 = 36 kWh이므로 평균은 36 ÷ 4 = 9 kW입니다.","For t in hours take energy t + 2t² kWh. At four hours it is 4 + 32 = 36 kWh. Average power is 36 ÷ 4 = 9 kW."],
  ["미분하면 순간 전력은 1 + 4t입니다. 이를 9와 같게 놓으면 4t = 8, 따라서 t = 2시간입니다.","Differentiate to obtain instantaneous power 1 + 4t. Set it equal to 9. Then 4t = 8, so t is two hours."],
  ["일반식 t + at²에서는 1 + 2ac = 1 + aT입니다. a가 양수이면 a로 나누어 c = T/2입니다. 중점이라는 결론은 이 이차식의 특징입니다.","For t + at² we solve 1 + 2ac = 1 + aT. With positive a, divide by a to obtain c = T/2. The midpoint result depends on this quadratic model."]
 ],
 [
  ["태양광 출력이 오르는 동안 띄엄띄엄 잰 값만 있습니다. 실제 발전량이 어느 범위에 있는지, 그 범위를 더 좁히려면 얼마나 자주 재야 할지 알아봅시다.","We have intermittent readings of steadily rising solar power. How tightly can we bracket the energy, and how often should we measure to narrow that bracket?"],
  ["출력이 계속 증가하면 구간의 왼쪽 값은 최솟값, 오른쪽 값은 최댓값입니다. 각각으로 직사각형 넓이를 더하면 실제 넓이를 양쪽에서 가둘 수 있습니다.","For increasing power each left endpoint is the minimum and each right endpoint is the maximum. Rectangles using these heights bracket the true area."],
  ["두 시간에 출력이 0에서 4 kW로 일정하게 증가합니다. 네 구간으로 나누면 폭은 0.5시간이고 양 끝의 차이는 1 kW입니다.","Power rises linearly from 0 to 4 kW over two hours. Four equal intervals have width 0.5 hours and an endpoint difference of 1 kW."],
  ["작은 쪽의 합은 0.5 × (0 + 1 + 2 + 3) = 3 kWh입니다. 큰 쪽은 0.5 × (1 + 2 + 3 + 4) = 5 kWh입니다.","The lower sum is 0.5 × (0 + 1 + 2 + 3) = 3 kWh. The upper sum is 0.5 × (1 + 2 + 3 + 4) = 5 kWh."],
  ["차이는 2 kWh입니다. 여덟 구간이면 각 폭 0.25시간에 높이 차이 0.5 kW라서 8 × 0.25 × 0.5 = 1 kWh로 줄어듭니다.","The gap is 2 kWh. With eight intervals the width is 0.25 hours and the height difference 0.5 kW, giving 8 × 0.25 × 0.5 = 1 kWh."]
 ],
 [
  ["제어기를 시험하며 입력 하나를 정해 놓으면 오차가 줄어듭니다. 이 사실만으로 허용된 모든 입력에서 동시에 오차 기준을 지킨다고 말할 수 있을까요?","A controller improves when we hold any single input fixed. Does this imply that it will meet an error tolerance for all permitted inputs at once?"],
  ["입력마다 필요한 단계를 따로 고르면 점별수렴입니다. 모든 입력에 공통인 단계 하나를 고르려면 가장 큰 오차가 얼마나 작아지는지 따져야 합니다.","Pointwise convergence allows a different stage for each input. Uniform convergence requires one stage for all inputs, so we examine a bound on the worst error."],
  ["입력 t가 1 미만이면 목표는 0 kW이고 출력은 10tⁿ kW입니다. 0부터 0.8까지에서는 가장 큰 입력 0.8이 가장 큰 오차를 냅니다.","For input t below 1 the target is 0 kW and output is 10tⁿ kW. On the interval from 0 to 0.8 the largest input gives the largest error."],
  ["n = 2에서 최대 오차는 10 × 0.64 = 6.4 kW입니다. n = 10에서는 10 × 0.8¹⁰ ≈ 1.074 kW로 1.2 kW보다 작습니다.","At n = 2 the largest error is 10 × 0.64 = 6.4 kW. At n = 10 it is 10 × 0.8¹⁰ ≈ 1.074 kW, below 1.2 kW."],
  ["1까지 허용하면 정확히 1에서는 목표도 10 kW라서 오차가 0입니다. 하지만 1 바로 왼쪽에서는 어떤 고정된 n에도 오차가 10 kW에 한없이 가까워집니다.","If we include 1, the target there is 10 kW and error is zero. Yet for every fixed n the error just to the left can approach 10 kW arbitrarily closely."]
 ]
];
