const lessonGuides = [
 [
  ["태양광 모듈을 다섯 장씩 연결합니다. 이 모형에서는 한 조를 완성해야 그 조의 전력을 쓸 수 있어요. 열네 장에 한 장만 보태도 출력이 크게 늘어나는 이유는 뭘까요?","Connect solar modules in groups of five. In this model only complete groups supply power. Why might adding just one module to fourteen make such a large difference?"],
  ["다섯 장씩 한 줄을 채우면 완성한 줄 수가 나눗셈의 몫이고 줄을 채우지 못한 장수가 나머지입니다. 다섯 장이 남으면 한 줄을 더 만들 수 있으니 나머지는 0부터 4까지예요.","Fill rows of five. The number of full rows is the quotient, and the number left over is the remainder. Five leftovers would form another row, so the remainder ranges from zero to four."],
  ["모듈 한 장은 300 W를 내고 손실은 없다고 합시다. 전체 n장을 5q + r로 쓰면 완성한 조가 q개, 남은 모듈이 r장이에요. 13장은 5 × 2 + 3입니다.","Assume 300 W per module with no losses. Write the total n as 5q + r for q complete groups and r spares. For example, 13 = 5 × 2 + 3."],
  ["14장은 두 조에 네 장이 남아 10 × 300 = 3,000 W를 써요. 15장째가 들어오면 남던 네 장까지 연결되어 15 × 300 = 4,500 W를 쓸 수 있습니다.","Fourteen modules give two groups and four spares, supplying 10 × 300 = 3,000 W. The fifteenth brings all four spares into service, raising usable power to 15 × 300 = 4,500 W."],
  ["활성화된 한 조 덕분에 4,500 − 3,000 = 1,500 W가 늘어요. 16장이라면 5 × 3 + 1이므로 네 장을 더 보태야 20장으로 넷째 조를 완성합니다.","Completing one group adds 4,500 − 3,000 = 1,500 W. With sixteen modules we have 5 × 3 + 1, so we need four more to complete the fourth group at twenty."]
 ],
 [
  ["정사각형 집열판을 빈틈없이 직사각형으로 깔고 바깥에 단열재를 두릅니다. 집열판을 한 장 더 놓고도 단열재 길이를 줄일 수 있을까요?","Arrange square solar collectors in a solid rectangle and insulate only the outside rim. Could adding one more collector actually reduce the length of insulation needed?"],
  ["한 줄에 같은 수를 놓아 남김없이 채울 수 있으면 그 수는 전체 장수의 약수입니다. 약수가 1과 자기 자신뿐인 1보다 큰 자연수는 소수라서 한 줄 배치만 가능해요.","A row length that divides the total exactly is a divisor. A prime is an integer greater than one with only two positive divisors, one and itself. A prime number of panels permits only a single row."],
  ["한 변이 1 m인 집열판 13장과 14장을 비교해요. 가로와 세로의 곱이 장수인 모든 약수 쌍 중 두 길이의 합이 가장 작아야 둘레도 가장 짧습니다.","Compare thirteen and fourteen collectors, each a square with 1 m sides. Among factor pairs giving the panel count, the smallest sum of side lengths yields the shortest perimeter."],
  ["13은 소수라서 둘레가 2 × (1 + 13) = 28 m입니다. 14는 1 × 14와 2 × 7 중 두 줄 배치가 더 짧아 2 × (2 + 7) = 18 m예요.","Thirteen is prime, giving 2 × (1 + 13) = 28 m. For fourteen, compare 1 × 14 with 2 × 7. Two rows give the shorter perimeter of 2 × (2 + 7) = 18 m."],
  ["한 장을 더 놓았는데 단열재는 28 − 18 = 10 m 줄었어요. 16장으로 4 × 4 정사각형을 만들면 둘레는 16 m라서 14장일 때보다 2 m 더 짧습니다.","One extra collector saves 28 − 18 = 10 m of insulation. Sixteen collectors form a 4 × 4 square with perimeter 16 m, saving another 2 m compared with fourteen."]
 ],
 [
  ["발전소 모형에 쓸 케이블 두 가닥을 같은 길이의 조각들로 자릅니다. 자투리를 남기지 않으면서 양 끝에 붙일 단자 수도 줄이려면 얼마나 길게 잘라야 할까요?","Cut two cables into equal pieces for a model power station. How long should each piece be to avoid scraps and minimise the number of connectors fitted to the ends?"],
  ["두 길이를 모두 나누어떨어지게 하는 양의 정수가 공약수입니다. 그중 가장 큰 값인 최대공약수를 한 조각의 길이로 쓰면 조각 수가 가장 적어져요.","A common divisor is a positive integer that divides both lengths exactly. Choosing the greatest common divisor as the piece length gives the fewest equal pieces."],
  ["첫 케이블은 18 m이고 둘째는 12 m입니다. 정수 m로 잘라 각 조각 양 끝에 단자를 하나씩 붙여요. 둘째만 13 m로 바꾸면 단자를 몇 개 더 사야 할까요?","Start with cables of 18 m and 12 m. Use whole-metre lengths and two connectors per piece. How many extra connectors will we need if the second cable measures 13 m instead?"],
  ["18과 12의 최대공약수는 6이라서 18 ÷ 6 + 12 ÷ 6 = 5조각에 단자 10개가 필요합니다. 13의 약수 1과 13 중 18을 나누는 수는 1뿐이라 이제 18 + 13 = 31조각이에요.","The greatest common divisor is 6, giving 18 ÷ 6 + 12 ÷ 6 = 5 pieces and ten connectors. Of the divisors of 13, only 1 divides 18, so now we get 18 + 13 = 31 pieces."],
  ["필요한 단자는 모두 31 × 2 = 62개이고 추가로 사는 양은 62 − 10 = 52개입니다. 둘째가 15 m라면 3 m씩 6 + 5 = 11조각이어서 22개면 돼요.","The total is 31 × 2 = 62 connectors, so buy 62 − 10 = 52 more. With a 15 m second cable, 3 m pieces give 6 + 5 = 11 pieces needing 22 connectors."]
 ],
 [
  ["동시에 켜진 펌프 두 대가 각자 정해진 간격으로 다시 켜집니다. 두 번째 펌프의 간격을 늘리면 두 대가 다음에 함께 켜지는 시각도 꼭 늦어질까요?","Two pumps start together and then switch on at regular intervals of their own. If the second interval grows longer, must their next simultaneous start happen later?"],
  ["한 펌프가 다시 켜지는 시각은 그 주기의 양의 배수입니다. 두 줄의 시간표에서 처음으로 겹치는 양의 수, 곧 두 주기의 최소공배수가 다음 동시 가동 시각이에요.","Each pump restarts at positive multiples of its period. The first positive time that appears on both schedules is their least common multiple. It tells us when the next joint start occurs."],
  ["첫째는 4분마다, 둘째는 처음에 6분마다 켜집니다. 두 펌프 모두 한 번에 10초 동안 2 kW씩 쓰므로 함께 켜지는 10초에는 2 + 2 = 4 kW가 필요합니다.","The first pump starts every four minutes and the second initially every six. Each draws 2 kW for ten seconds, so simultaneous starts require 2 + 2 = 4 kW for those ten seconds."],
  ["첫째는 4, 8, 12분에, 둘째는 6, 12분에 켜져 처음 다시 겹치는 시각이 12분입니다. 둘째를 7분 주기로 바꾸면 7, 14, 21, 28 중 28이 첫 4의 배수예요.","The first starts at minutes 4, 8 and 12, the second at 6 and 12. They meet at 12. With a seven-minute period, the first multiple of four among 7, 14, 21 and 28 is 28."],
  ["둘째를 8분 주기로 늘리면 8 = 4 × 2라서 8분 만에 겹칩니다. 처음 이후 15분까지는 6분과 8분 주기에서만 다시 4 kW가 필요해요.","Lengthen the second period to eight minutes. Since 8 = 4 × 2, the pumps meet after only eight minutes. Of these three settings, only six and eight minutes require another 4 kW start within fifteen minutes."]
 ],
 [
  ["발전기용 센서를 매번 같은 개수씩 시험합니다. 한 개씩 해도 되고 전부 한 번에 해도 돼요. 센서가 72개라면 남는 것 없이 몇 가지 크기로 묶을 수 있을까요?","A lab tests generator sensors in equal batches. It may test one at a time or all at once. With 72 sensors, how many batch sizes leave none over?"],
  ["묶음 크기는 전체 개수의 약수여야 합니다. 전체를 소수의 곱으로 쓰고 각 소수를 몇 번씩 쓸지 고르면 약수를 하나씩 빠뜨리거나 중복하지 않고 셀 수 있어요.","A batch size must divide the total. Write that total as a product of primes. Choosing how many copies of each prime to include counts all the divisors exactly once."],
  ["먼저 24 = 2³ × 3을 봅시다. 24에서 2의 지수는 3으로 정해져 있어요. 24의 약수를 만들 때는 2를 전혀 쓰지 않는 경우까지 넣어 지수를 0, 1, 2, 3 중에서 고릅니다.","First look at 24 = 2³ × 3. In 24 itself the exponent of 2 is fixed at three. In a divisor it can be 0, 1, 2 or 3, including the option to omit 2 entirely."],
  ["72 = 2³ × 3²에서는 2의 지수에 네 가지, 3의 지수에 0, 1, 2의 세 가지 선택이 있어요. 서로 독립적으로 고르므로 4 × 3 = 12가지 묶음 크기를 얻습니다.","For 72 = 2³ × 3² there are four choices for the exponent of 2 and three choices, 0, 1 or 2, for that of 3. Combining them independently gives 4 × 3 = 12 batch sizes."],
  ["두 지수를 모두 0으로 고르면 2⁰ × 3⁰ = 1도 약수입니다. 센서가 12개일 때는 12 = 2² × 3이라 3 × 2 = 6가지였으니 72개에서는 여섯 가지가 늘었어요.","Choosing zero for both exponents gives 2⁰ × 3⁰ = 1, also a divisor. With 12 = 2² × 3 sensors we had 3 × 2 = 6 choices. The larger batch of 72 offers six more."]
 ],
 [
  ["정사각형 발열판에 작은 발열 소자를 한 줄씩 덧붙여 키웁니다. 한 변을 한 칸 늘릴 때마다 새로 필요한 소자 수가 왜 3, 5, 7처럼 홀수로 늘어날까요?","Build a square heating panel by adding small elements along two sides. Why do successive expansions by one cell per side require odd numbers of elements such as 3, 5 and 7?"],
  ["새로 붙이는 가로줄과 세로줄을 그려 보세요. 두 줄은 모서리 한 칸을 함께 쓰므로 가로 n칸을 먼저 세고 세로에서 그 칸을 빼면 n + (n − 1) = 2n − 1칸입니다.","Draw the new row and column. They share one corner. Count n cells across, then skip that corner when counting down. The new layer contains n + (n − 1) = 2n − 1 cells."],
  ["처음 발열판은 한 변이 네 칸이고 모든 소자가 동시에 2 W씩 씁니다. 한 변을 여섯 칸으로 키울 때 더할 소자 수와 완성한 판의 전력을 구해요.","Start with four cells on each side. Every element runs at 2 W simultaneously. Find how many elements we add to reach six cells per side and how much power the finished panel draws."],
  ["다섯 번째 층에는 5 + 4 = 9개, 여섯 번째 층에는 6 + 5 = 11개가 들어갑니다. 20개를 더해 모두 16 + 20 = 36개이므로 전력은 36 × 2 = 72 W입니다.","Layer five adds 5 + 4 = 9 elements and layer six adds 6 + 5 = 11. Adding twenty gives 16 + 20 = 36 elements drawing 36 × 2 = 72 W."],
  ["정사각형 넓이의 차이로도 6² − 4² = 20개를 확인할 수 있습니다. 한 변이 일곱 칸인 판을 여덟 칸으로 키울 때는 8² − 7² = 64 − 49 = 15개가 더 필요해요.","Check by subtracting square areas, 6² − 4² = 20 cells. Expanding from seven cells per side to eight requires 8² − 7² = 64 − 49 = 15 more elements."]
 ],
 [
  ["풍력 단지의 계측기 두 대가 정기적으로 자료를 보내요. 신호가 겹칠 때만 중계기가 켜진다면 둘째 계측기의 출발을 1분 앞당겨도 에너지 사용량이 달라질까요?","Two instruments at a wind farm send regular readings. A relay runs only when their signals coincide. Can starting the second instrument one minute earlier change the relay’s energy use?"],
  ["같은 수로 나눈 나머지가 같으면 두 시각은 그 수를 법으로 합동입니다. 6분마다 울리는 신호는 첫 시각부터 6분씩 더하므로 시작 시각과 같은 나머지를 유지해요.","Two times are congruent modulo a number if dividing them by that number leaves the same remainder. A signal repeating every six minutes keeps the starting time’s remainder modulo six."],
  ["24분 직전까지 첫째는 0, 4, 8, 12, 16, 20분에, 둘째는 d분부터 6분마다 신호를 보냅니다. 겹칠 때마다 중계기가 3 J를 써요. d를 3에서 2로 바꿔 봅시다.","Before minute 24, the first instrument signals at 0, 4, 8, 12, 16 and 20 minutes. The second starts at minute d and repeats every six. Budget 3 J per coincidence as d changes from three to two."],
  ["3분 늦추면 둘째는 3, 9, 15, 21분이라 짝수 분에만 울리는 첫째와 만나지 않아요. 2분 늦추면 2, 8, 14, 20분 중 8과 20이 4의 배수입니다.","With a three-minute delay, 3, 9, 15 and 21 are all odd, while the first signal always falls on even minutes. A two-minute delay gives 2, 8, 14 and 20. Both 8 and 20 are multiples of four."],
  ["중계기 사용량이 0 J에서 2 × 3 = 6 J로 늘어요. 6분 늦추면 0분에는 아직 둘째가 시작하지 않았고 24분은 제외하므로 12분에 한 번만 겹쳐 3 J입니다.","Relay use rises from zero to 2 × 3 = 6 J. With a six-minute delay the second instrument misses minute zero. Minute 24 is excluded, leaving just one match at minute 12 and a cost of 3 J."]
 ],
 [
  ["부하 시험대에서 3 kW와 5 kW 저항기를 하나씩 켜서 원하는 전력을 맞춥니다. 30 kW를 만들려면 가장 적게 몇 대가 필요할까요? 7 kW도 맞출 수 있을까요?","A test bench has 3 kW and 5 kW resistors with individual switches. What is the fewest units needed to draw exactly 30 kW? Can we also make 7 kW?"],
  ["한 대를 반만 켤 수 없으므로 각 장치 수는 0 이상의 정수입니다. 먼저 5 kW 장치 수를 고른 뒤 남은 전력을 3으로 나누어떨어지게 할 수 있는지 살핍니다.","Each unit is either off or fully on, so the counts must be nonnegative integers. Choose the number of 5 kW units first and check whether the remaining power is divisible by three."],
  ["3 kW 장치 수를 a, 5 kW 장치 수를 b로 두면 3a + 5b = 30입니다. 장치는 충분하고 5 kW짜리는 일곱 대부터 목표를 넘으므로 b는 0부터 6까지 일곱 후보예요.","Let a count 3 kW units and b count 5 kW units. We need 3a + 5b = 30. Seven large units already exceed the target, so test seven candidates for b, from zero to six."],
  ["남은 전력은 30, 25, 20, 15, 10, 5, 0 kW입니다. 이 중 30, 15, 0만 3으로 나누어떨어져 (a, b)는 (10, 0), (5, 3), (0, 6) 세 조합입니다.","The remainders are 30, 25, 20, 15, 10, 5 and 0 kW. Only 30, 15 and 0 are divisible by three, giving three pairs (10, 0), (5, 3) and (0, 6)."],
  ["한 대가 최대 5 kW라서 최소 30 ÷ 5 = 6대가 필요하고 실제로 여섯 대면 됩니다. 7 kW에서는 b가 0 또는 1이라 남는 7과 2가 모두 3의 배수가 아니어서 불가능해요.","Each unit draws at most 5 kW, so at least 30 ÷ 5 = 6 are needed, and six suffice. For 7 kW, b can only be zero or one. Neither remainder, 7 or 2, is divisible by three."]
 ]
];
