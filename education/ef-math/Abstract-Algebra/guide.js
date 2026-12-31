const lessonGuides = [
 [
  ["태양광 실험용 정사각형 틀의 오른쪽 위에 센서를 표시했습니다. 받침이 반시계로만 90°씩 돌고 한 번에 2 J를 쓴다면 한 번 돌린 센서를 어떻게 되돌릴까요?","Mark the upper right sensor on a square solar test frame. The base moves only in counterclockwise quarter turns, each costing 2 J. After one move, how can we return the sensor?"],
  ["아무것도 움직이지 않은 것과 같은 결과를 주는 동작이 항등원입니다. 어떤 동작 뒤에 이어서 처음 상태를 되찾게 해 주는 동작을 그 동작의 역원이라고 해요.","An operation that leaves everything in place is the identity. An operation that undoes a previous move and restores the starting arrangement is its inverse."],
  ["반시계 90° 회전을 R이라 쓰고 같은 동작을 네 번 하면 R⁴이 됩니다. 4 × 90° = 360°라서 R⁴은 항등원이에요. 표시한 센서가 원래 꼭짓점으로 돌아오는지 보세요.","Call a counterclockwise quarter turn R. Repeating it four times gives R⁴. Since 4 × 90° = 360°, R⁴ is the identity. Watch when the marked sensor regains its original corner."],
  ["한 번 돌린 뒤 센서는 왼쪽 위에 있습니다. 여기서 왼쪽 아래, 오른쪽 아래, 오른쪽 위까지 세 번 더 돌아야 하므로 역원은 R³이고 복귀 비용은 3 × 2 = 6 J예요.","One turn puts the sensor at the upper left. Three more carry it through the lower left and lower right to its start. The inverse is R³, and the return costs 3 × 2 = 6 J."],
  ["두 번 돌린 뒤에는 두 번 더 돌아 4 J가 들고 세 번 돌린 뒤에는 한 번만 더 돌아 2 J가 듭니다. 어느 경우든 처음 동작과 복귀 동작을 합치면 한 바퀴예요.","After two quarter turns, two more cost 4 J. After three, just one more costs 2 J. In each case the original motion and its inverse complete a full turn."]
 ],
 [
  ["열화상 사진에서 과열된 지점을 찾아 지도에 표시하려 합니다. 사진을 왼쪽으로 돌린 뒤 위아래를 뒤집는 것과 뒤집고 나서 돌리는 것은 같은 결과를 줄까요?","A thermal image reveals a hot spot that we need to mark on a map. Does rotating left and then flipping vertically give the same result as flipping first and then rotating?"],
  ["두 동작을 차례로 적용하는 것을 합성이라고 해요. 순서를 바꾸어도 모든 점의 결과가 같으면 두 동작이 교환됩니다. 한 점만 다르게 옮겨져도 순서가 중요하다는 증거예요.","Applying two operations in sequence is composition. If reversing their order preserves every result, the operations commute. A single point with two different destinations proves that order matters."],
  ["출발점은 (2, 1) m입니다. 원점 둘레로 반시계 90° 회전하면 (x, y)가 (−y, x)로 바뀌고 가로축에 비추면 세로 부호만 바뀌어 (x, −y)가 됩니다.","Start at (2, 1) m. A counterclockwise quarter turn about the origin sends (x, y) to (−y, x). Reflection across the horizontal axis changes only the vertical sign, giving (x, −y)."],
  ["먼저 돌리면 (−1, 2)이고 이어서 비추면 파란 점 (−1, −2)입니다. 먼저 비추면 (2, −1)이고 그 뒤 90° 돌리면 주황 점 (1, 2)가 나와요.","Rotate to (−1, 2), then reflect to reach the blue point (−1, −2). Reversing the order, reflect to (2, −1) and rotate 90° to reach the orange point (1, 2)."],
  ["가로 2 m, 세로 4 m 차이라서 위치 오차가 √(2² + 4²) = √20 ≈ 4.47 m입니다. 180° 회전은 두 부호를 모두 뒤집어 어느 순서든 (−2, 1)에서 만나요.","The points differ by 2 m horizontally and 4 m vertically, so the error is √20 ≈ 4.47 m. A 180° rotation flips both signs, giving (−2, 1) in either order."]
 ],
 [
  ["충전기 세 대에 서로 다른 일을 맡기되 한 시간마다 역할을 바꾸기로 했어요. 처음에는 한 대가 쉬더라도 나중에는 세 대의 누적 전력량이 같아질까요?","Three chargers take different jobs and switch roles every hour. Although one charger starts out idle, will all three eventually have used the same amount of energy?"],
  ["모든 일을 중복이나 누락 없이 다시 배치하는 규칙이 순열입니다. 첫째 일을 둘째로, 둘째 일을 셋째로, 셋째 일을 첫째로 보내면 세 번 만에 처음으로 돌아오는 순환이 돼요.","A permutation rearranges the jobs without dropping or duplicating any. Moving each job to the next charger and the last job to the first creates a cycle that returns to its start after three moves."],
  ["첫 한 시간의 부하는 차례로 6, 3, 0 kW이고 교체 시간과 손실은 무시해요. 6 kW를 한 시간 맡으면 6 kWh가 쌓이므로 시간마다 세 장치의 전력량을 따로 더합니다.","The first loads are 6, 3 and 0 kW. Ignore switching time and losses. One hour at 6 kW adds 6 kWh, so keep a running energy total for each charger."],
  ["둘째 시간에는 (0, 6, 3) kW를 맡아 누적량이 (6 + 0, 3 + 6, 0 + 3) = (6, 9, 3) kWh가 돼요. 셋째 시간의 (3, 0, 6)을 더하면 모두 9 kWh입니다.","Hour two assigns (0, 6, 3) kW, bringing the totals to (6 + 0, 3 + 6, 0 + 3) = (6, 9, 3) kWh. Adding (3, 0, 6) in hour three gives 9 kWh each."],
  ["한 순환 동안 모든 충전기가 세 역할을 한 번씩 맡기 때문에 같아진 거예요. 아홉 시간은 세 순환이므로 한 대당 3 × 9 = 27 kWh, 세 대 합계는 81 kWh입니다.","The totals agree because each charger handles every role once per cycle. Nine hours cover three cycles, giving 3 × 9 = 27 kWh per charger and 81 kWh altogether."]
 ],
 [
  ["12 kWh가 필요한 작업을 두 단계에 걸쳐 지금, 한 시간 뒤, 두 시간 뒤로 나눕니다. 한 시간 뒤에 일이 몰리는 까닭을 다항식으로 어떻게 설명할 수 있을까요?","A two-stage scheduler distributes 12 kWh of work among three start times, now, one hour later and two hours later. Why does the middle slot get so much work?"],
  ["한 시간 지연을 z로 쓰면 두 번 지연은 z²입니다. 단계별 다항식을 곱해 시간을 합치고 같은 시간의 항은 더해요. 더하고 빼고 곱해도 다항식으로 남는 이 연산 구조를 다항식환이라고 합니다.","Write z for one hour of delay and z² for two. Multiply stage polynomials to combine delays, then add terms for matching times. Real polynomials form a ring under their usual addition and multiplication."],
  ["첫 단계의 가중치는 1 + z, 둘째는 1 + bz입니다. 각 시간에 필요한 에너지를 구하려면 그 시간의 계수를 전체 계수 합으로 나눈 뒤 12 kWh를 곱해요.","The first stage has weights 1 + z and the second 1 + bz. To allocate energy to a slot, divide its coefficient by the sum of all coefficients and multiply by 12 kWh."],
  ["b = 2이면 (1 + z)(1 + 2z) = 1 + 2z + z + 2z²입니다. 한 번만 미루는 두 경우가 합쳐져 계수는 1, 3, 2이고 세 시간대의 에너지는 2, 6, 4 kWh예요.","For b = 2, expand (1 + z)(1 + 2z) = 1 + 2z + z + 2z². Combining both single delays gives weights 1, 3 and 2, allocating 2, 6 and 4 kWh."],
  ["마지막 몫은 12 × 2/6 = 4 kWh입니다. b를 다른 양수로 바꿔도 가운데 계수는 1 + b, 전체는 2(1 + b)이므로 가운데 몫은 늘 절반인 6 kWh예요.","The last slot receives 12 × 2/6 = 4 kWh. For any positive b the middle coefficient is 1 + b and the total is 2(1 + b), so the middle always gets half, or 6 kWh."]
 ],
 [
  ["충전기 한 대가 최대 8 kW를 공급합니다. 두 사람이 각각 한도 안에서 전력을 요청하면 둘의 요청을 그대로 더해도 항상 한도를 지킬 수 있을까요?","A charger can deliver at most 8 kW. If two people each request an amount within that limit, will adding their requests always keep the total within the limit?"],
  ["집합에서 어떤 두 값을 골라도 계산한 결과가 그 안에 남으면 그 연산에 대해 닫혀 있다고 합니다. 모든 경우에 성립해야 하므로 벗어나는 예 하나만 찾아도 반례가 돼요.","A set is closed under an operation if every pair of members produces another member. Because the claim covers every pair, a single result outside the set is a counterexample."],
  ["허용하는 전력은 0부터 8까지의 정수 kW입니다. 요청 a와 b를 그냥 더하는 방법과 합이 8을 넘으면 8로 제한하는 방법을 비교합니다. 두 요청은 한 시간 동안 일정해요.","Allowed power levels are integer values from 0 to 8 kW. Compare ordinary addition of requests a and b with a rule that caps the sum at 8. Both requests last one hour."],
  ["3 + 4 = 7과 4 + 4 = 8은 허용됩니다. 하지만 6 + 4 = 10은 집합 밖이므로 보통 덧셈에는 닫혀 있지 않아요. 제한한 합은 언제나 0에서 8 사이의 정수입니다.","Both 3 + 4 = 7 and 4 + 4 = 8 qualify. But 6 + 4 = 10 disproves closure under ordinary addition. The capped sum always stays an integer from zero to eight."],
  ["10 kW를 요청하면 실제 공급은 8 kW여서 한 시간에 (10 − 8) × 1 = 2 kWh가 부족해요. 공급량이 8 kW라는 정보만으로는 원래 합이 8인지 10인지 가릴 수 없습니다.","For a 10 kW request the charger supplies 8 kW. The shortfall over one hour is (10 − 8) × 1 = 2 kWh. An 8 kW reading alone cannot distinguish requests totalling 8 from those totalling 10."]
 ],
 [
  ["원형 검사대에 태양전지 열두 개가 놓여 있습니다. 0번에서 시작해 처음 도착한 자리만 한 번씩 검사해요. 매번 네 칸씩 움직이면 모든 전지를 검사할 수 있을까요?","A circular test stand holds twelve solar cells. Start at slot zero and test each slot only on its first visit. Will repeated jumps of four slots reach every cell?"],
  ["같은 회전을 몇 번 반복해야 처음으로 제자리로 돌아올까요? 그 가장 작은 양의 횟수를 위수라고 해요. 반복해서 얻은 회전은 서로 합성하거나 되돌려도 그 안에 남아 부분군을 이룹니다.","The order of a rotation is the smallest positive number of repetitions that returns us to the start. The resulting rotations form a subgroup because composition and reversal keep us within that collection."],
  ["한 번에 k칸씩 m번 가면 총 mk칸입니다. 12의 배수만큼 움직여야 0번으로 돌아와요. 출발점도 검사하며 한 자리당 2 J가 들고 회전에 드는 에너지는 빼고 셉니다.","After m jumps of k slots we have moved mk slots. A return requires a multiple of twelve. Include the starting slot and count 2 J per test, ignoring energy for rotation."],
  ["네 칸씩 가면 0 → 4 → 8 → 0이라서 위수가 3이고 검사에 3 × 2 = 6 J가 듭니다. 네 칸 회전과 여덟 칸 회전은 합치면 열두 칸이므로 서로 역원이에요.","Four-slot jumps give 0 → 4 → 8 → 0, so the order is three and testing uses 3 × 2 = 6 J. Rotations by four and eight are inverses since together they cover twelve slots."],
  ["다섯 칸씩 가면 5와 12의 공약수가 1뿐이므로 5m이 처음으로 12의 배수가 되는 때는 m = 12입니다. 열두 곳을 모두 검사해 24 J가 들고 이전보다 18 J가 늘어요.","Five and twelve have no common divisor except one. Thus 5m first reaches a positive multiple of twelve at m = 12. Testing every slot costs 24 J, an increase of 18 J."]
 ],
 [
  ["수평 편광 빛이 편광판에 들어옵니다. 판의 축이 가로면 전부 통과하고 세로면 막힌다고 해요. 90°씩 돌릴 때 통과 여부만 보고 원래 몇 번 돌렸는지 알 수 있을까요?","Horizontally polarised light passes fully through a horizontal ideal polariser and is blocked by a vertical one. If we rotate in quarter turns, can the transmitted light reveal exactly how many turns we made?"],
  ["축이 가로일 때 +1, 세로일 때 −1로 표시하면 90° 돌릴 때마다 부호가 바뀝니다. 회전을 합성한 표시가 두 표시의 곱과 같아 연산을 보존하는 이런 대응을 준동형이라고 해요.","Label a horizontal axis +1 and a vertical axis −1. Each quarter turn flips the sign. Composing rotations multiplies their labels. A map that preserves operations this way is a homomorphism."],
  ["처음 축은 가로이고 빛의 출력은 6 W입니다. 직각으로 두 번 돌면 180°라 다시 +1이고 세 번 돌면 270°라 −1입니다. 각각 6 W와 0 W가 통과해요.","The axis starts horizontal and the incident light carries 6 W. Two quarter turns give 180° and label +1. Three give 270° and label −1. The transmitted powers are 6 W and 0 W respectively."],
  ["90°와 270°를 합치면 360°이고 표시도 (−1) × (−1) = +1입니다. 네 회전 중 곱셈의 항등원 +1로 가는 0°와 180°를 모은 집합이 핵이에요.","Combining 90° and 270° gives 360°, with label (−1) × (−1) = +1. Among the four rotations, those mapping to the multiplicative identity +1 form the kernel, consisting of 0° and 180°."],
  ["90°에 핵의 두 각도를 더하면 −1로 가는 90°와 270°가 나옵니다. 같은 표시의 두 회전은 하나를 되돌린 뒤 다른 하나를 하면 +1이 되므로 그 차이가 반드시 핵에 있어요.","Add each kernel angle to 90° to get 90° and 270°, both labelled −1. Undoing one rotation and applying another with the same label gives +1, so their difference must belong to the kernel."]
 ],
 [
  ["같은 전압을 쓰는 두 부하에서 한쪽 전류는 줄고 다른 쪽은 늘어납니다. 각각의 전력을 그리면 곡선인데 두 전력을 합친 그래프는 직선이 될 수 있을까요?","Two loads share a voltage. One current falls as the other rises. If each power graph curves, can the graph of their combined power still be a straight line?"],
  ["전력은 전압과 전류의 곱입니다. 공통 전압 V를 밖으로 묶는 분배법칙 VI₁ + VI₂ = V(I₁ + I₂)을 쓰면 전류의 변화가 서로 지워지는지 먼저 볼 수 있어요.","Power is voltage times current. Use the distributive law VI₁ + VI₂ = V(I₁ + I₂) to factor out the shared voltage and see whether the changes in current cancel."],
  ["설정값 t에는 단위가 없습니다. 전압은 (2 + t) V, 두 전류는 (3 − t) A와 (1 + at) A입니다. a = 1일 때 t를 1에서 2로 높여 전력의 합을 비교해요.","Let t be a dimensionless setting. Voltage is (2 + t) V, and the currents are (3 − t) A and (1 + at) A. Set a = 1 and compare total power at settings one and two."],
  ["t = 1이면 3 V에 2 A씩이어서 6 + 6 = 12 W입니다. t = 2이면 4 V에 1 A와 3 A이므로 4 + 12 = 16 W예요. 전류 합은 두 번 모두 4 A입니다.","At t = 1 each branch draws 2 A at 3 V, giving 6 + 6 = 12 W. At t = 2 the currents are 1 and 3 A at 4 V, giving 4 + 12 = 16 W."],
  ["전류 합 4 + (a − 1)t에서 a = 1이면 총전력은 4(2 + t)로 직선입니다. 심화 문제는 첫 전류가 3 − 2t라서 a = 5를 넣으면 모든 t에서 4 + (5 − 2)t = 4 + 3t가 됩니다.","At a = 1 total power is linear, 4(2 + t). The challenge changes the first current to 3 − 2t. Substituting a = 5 gives 4 + (5 − 2)t = 4 + 3t for all t."]
 ]
];
