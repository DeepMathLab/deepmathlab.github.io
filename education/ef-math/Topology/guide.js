const lessonGuides = [
 [
  ["길을 따라 다섯 지점이 있고 맨 왼쪽에만 태양광 전원이 있습니다. 전선을 이웃끼리 연결할 때 한 구간을 몇 km까지 놓아야 모든 집에 전기가 닿을까요?","Five sites lie along a road with a solar source only at the left end. If cables join neighbours, how far must each cable be able to reach to supply every house?"],
  ["이어진 선을 따라 서로 오갈 수 있는 점들의 최대 묶음을 연결 성분이라고 합니다. 이 일렬 배치에서는 선 하나가 생길 때마다 따로 있던 두 성분이 합쳐져요.","A connected component is a whole group of points reachable from one another along links. In this row of sites, each new link joins two previously separate components."],
  ["위치는 0, 2, 5, 9, 10 km이고 전원은 8 kW, 각 집의 수요는 2 kW입니다. 손실을 무시하고 전선 길이 한도를 1 km부터 늘려 보세요.","The sites are at 0, 2, 5, 9 and 10 km. The source can supply 8 kW and each house needs 2 kW. Ignore losses and start with a span limit of 1 km."],
  ["한도가 1 km면 마지막 두 점만 이어요. 2 km면 전원에서 한 집까지, 3 km로 늘리면 5 km 지점까지 닿습니다. 전원을 뺀 두 집이 받는 전력은 2 × 2 = 4 kW예요.","At 1 km only the last pair connect. At 2 km the source reaches one house. At 3 km it reaches the house at kilometre five too. The two houses draw 2 × 2 = 4 kW."],
  ["남은 두 묶음 사이 거리는 9 − 5 = 4 km입니다. 한도를 4 km로 올리면 네 집 모두 이어지고 4 × 2 = 8 kW로 전원의 공급 한도에 꼭 맞아요.","The two remaining groups are 9 − 5 = 4 km apart. A span of 4 km connects all four houses. Their demand of 4 × 2 = 8 kW exactly matches the source capacity."]
 ],
 [
  ["여섯 건물에 온수를 나르는 관이 한 줄로 이어져 있습니다. 가운데 관 하나를 막고 수리해도 다른 쪽으로 물을 보낼 수 있게 하려면 어디를 더 이을까요?","Six buildings share a single chain of hot-water pipes. Where could we add a pipe so water has a detour when a middle section closes for repair?"],
  ["모든 점을 고리 없이 잇는 그물망을 나무라고 합니다. 두 점 사이 길이 하나뿐이라 관 하나만 빼도 두 묶음으로 나뉘어요. 양 끝을 이으면 처음으로 우회로가 생깁니다.","A connected network with no loops is called a tree. Each pair has just one route, so removing any pipe splits the tree in two. Joining the ends creates a detour."],
  ["여섯 점을 잇는 첫 다섯 관은 각각 2 km입니다. 점이 V개인 나무에는 선이 V − 1개 필요하므로, 전체 E개에서 이 수를 빼면 새로 생긴 독립 고리 수가 됩니다.","Each of the five initial pipes joining six sites measures 2 km. A tree on V vertices needs V − 1 edges. Subtract that number from the total E to count independent loops."],
  ["왼쪽 양 끝을 잇는 2 km 관을 놓으면 총길이가 5 × 2 + 2 = 12 km입니다. 독립 고리는 6 − 6 + 1 = 1개이고 모든 관이 이 고리 위에 있어요.","A 2 km pipe joining the ends on the left brings total length to 5 × 2 + 2 = 12 km. The count is 6 − 6 + 1 = 1. Every pipe belongs to this loop."],
  ["이제 어느 관 하나가 막혀도 반대편 길이 남아요. 가운데 관과 대각선까지 놓으면 8 − 6 + 1 = 3으로, 작은 삼각형 두 개와 사각형 하나를 세면 맞습니다.","Any single closure now leaves a route the other way round. Add a middle pipe and a diagonal to get 8 − 6 + 1 = 3 independent loops. Look for two triangles and a rectangle."]
 ],
 [
  ["동그란 고무 고리를 양옆으로 잡아당기면 타원이 됩니다. 열교환기 통로의 테두리도 이렇게 늘렸을 때 고리 수와 통과하는 물의 양은 각각 어떻게 될까요?","Stretch a circular rubber ring sideways to form an ellipse. If we reshape the rim of a heat exchanger passage this way, what happens to its loop count and water flow?"],
  ["테두리의 각 점을 끊김 없이 일대일로 옮기고 거꾸로도 연속해서 되돌릴 수 있으면 두 테두리는 위상동형입니다. 이렇게 바꾸면 한 바퀴 이어지는 길이 남아요.","Two boundaries are homeomorphic if their points correspond one to one by a continuous map with a continuous inverse. A path all the way around the rim survives this change."],
  ["원래 반지름은 2 cm이고 세로 반지름은 그대로 둡니다. 가로 반지름을 a cm로 바꿀 때 가로 좌표만 a/2배로 늘리고 물의 평균 속력은 10 cm/s로 고정해요.","Start with radius 2 cm and keep the vertical radius fixed. To obtain horizontal radius a centimetres, scale horizontal coordinates by a/2. Hold the mean water speed at 10 cm/s."],
  ["처음 넓이는 π × 2² = 4π cm²예요. 가로가 3/2배가 되면 넓이도 6π cm²가 되어 유량은 4π × 10 = 40π에서 6π × 10 = 60π cm³/s로 늘어요.","The original area is π × 2² = 4π cm². Stretching horizontally by 3/2 increases area to 6π cm². Flow rises from 4π × 10 = 40π to 6π × 10 = 60π cm³/s."],
  ["가로 반지름이 4 cm가 되면 처음 2 cm일 때보다 유량은 두 배지만 고리는 여전히 하나예요. 가로 좌표를 2로 나누면 처음 원이 그대로 돌아옵니다.","At a horizontal radius of 4 cm the flow doubles compared with the original radius of 2 cm. One loop remains. Dividing every horizontal coordinate by two restores the original circle."]
 ],
 [
  ["전선 가까이 둔 원형 센서를 조금 옮기니 전류 표시가 6 A에서 0 A로 바뀝니다. 전선까지의 최단 거리가 전과 같은데도 이런 일이 생길 수 있을까요?","Moving a circular sensor near a wire changes its reading from 6 A to zero. Could this happen even if the shortest distance to the wire stays the same?"],
  ["원점에서 원 위의 움직이는 점을 바라본다고 상상하세요. 반시계 방향은 양수로 두고 시선이 돈 각도를 끊지 않고 더한 뒤 360°로 나눈 값이 감김수입니다.","Imagine watching a moving point on the circle from the origin. Count counterclockwise angles as positive and keep a running total without resetting. Dividing this total turn by 360° gives the winding number."],
  ["반지름 2.5 cm인 원을 반시계로 한 바퀴 돕니다. 원점의 전선에는 종이 밖으로 6 A가 흐르고 이상적인 센서는 감김수에 6 A를 곱해 표시한다고 합시다.","Trace a circle of radius 2.5 cm counterclockwise once. A wire at the origin carries 6 A out of the page. Our ideal sensor displays the winding number times 6 A."],
  ["중심을 2 cm 옮기면 원점이 안에 있어 360° ÷ 360° = 1이고 표시는 6 A예요. 3 cm 옮기면 원점이 밖에 있어 시선이 오갔다 돌아오므로 감김수와 표시는 모두 0입니다.","At 2 cm the origin lies inside, so 360° ÷ 360° = 1 gives 6 A. At 3 cm the origin lies outside, and the gaze swings back and forth with zero net turn, giving zero."],
  ["두 경우 모두 전선까지 0.5 cm 남습니다. 중간인 2.5 cm에서 원이 원점을 지나면 시선의 방향을 정할 수 없어서 바로 그 순간에는 감김수가 정의되지 않아요.","Both arrangements leave 0.5 cm of clearance. At a shift of exactly 2.5 cm the circle passes through the origin. The viewing direction is then undefined, so the winding number is undefined too."]
 ],
 [
  ["무선 충전 시험에서 휴대전화의 코일 중심이 충전대의 코일 중심에서 5 cm 미만일 때만 기록을 채택합니다. 정확히 5 cm 떨어진 점도 포함될까요?","A wireless charging test accepts readings only when the phone and charger coil centres are less than 5 cm apart. Does a separation of exactly 5 cm qualify?"],
  ["중심까지의 거리가 반지름보다 짧은 점들의 모임을 열린 공이라고 해요. 평면에서는 테두리를 뺀 원판으로, 안쪽의 어느 점이든 조금 움직여도 안에 남을 여유가 있습니다.","An open ball contains all points closer to its centre than its radius. In a plane it is a disc without its rim. Every interior point has room to move a little in any direction."],
  ["충전대 코일 중심을 기준으로 두 중심의 수평 거리를 d, 시험 반지름을 r이라 둡니다. 여유 m = r − d가 양수인지 확인하면 채택 여부를 판정할 수 있어요.","Measure the horizontal separation d from the charger coil centre. Let r be the test radius. The reading qualifies whenever the remaining margin m = r − d is positive."],
  ["r = 5 cm에서 d가 3 cm라면 여유는 5 − 3 = 2 cm입니다. 4 cm에서는 1 cm만 남고 5 cm에서는 5 − 5 = 0이라 경계에 닿아 제외해요.","With r = 5 cm and d = 3 cm the margin is 5 − 3 = 2 cm. At 4 cm only 1 cm remains. At 5 cm the margin is zero, excluding this boundary point."],
  ["같은 측정점을 두고 시험 반지름만 6 cm로 키우면 6 − 5 = 1 cm의 여유가 생겨 내부가 됩니다. 어느 방향이든 1 cm 미만 움직이면 여전히 채택돼요.","Keep the same point and increase the test radius to 6 cm. A margin of 6 − 5 = 1 cm puts it inside. Moving less than 1 cm in any direction still qualifies."]
 ],
 [
  ["전류 센서가 정해진 두 전압 사이에서만 측정값을 기록합니다. 실험 전에 입력 전류를 어디까지 바꿔도 기록이 남을지 거꾸로 알아낼 수 있을까요?","A current sensor records a reading only when its voltage lies between two limits. Before the experiment, can we work backwards to find which input currents will be recorded?"],
  ["출력 조건을 만족하는 모든 입력의 집합을 역상이라고 해요. 한 출력에 입력이 여러 개여도 모두 모으면 되므로 역함수가 없어도 역상을 구할 수 있어요.","The preimage of an output set consists of every input that produces an output in that set. Several inputs may qualify for the same output, so we can find preimages even without an inverse function."],
  ["전류 t A를 넣으면 전압은 2t + 1 V입니다. 1 V보다 높고 9 V보다 낮은 출력만 허용하면 이 열린구간에 대응하는 전류의 양 끝은 어디일까요?","A current of t amperes produces a voltage of 2t + 1 volts. Only outputs strictly between 1 V and 9 V qualify. Find both ends of the corresponding current interval."],
  ["두 전압에서 1을 빼면 0과 8, 다시 2로 나누면 0과 4입니다. 0 A와 4 A에서는 각각 1 V와 9 V가 되므로 양 끝을 뺀 열린구간 (0, 4) A가 역상입니다.","Subtract 1 from each limit to get 0 and 8, then divide by 2 to get 0 and 4. The endpoints produce exactly 1 V and 9 V, so the preimage is the open interval (0, 4) A."],
  ["기울기를 4 V/A로 바꾸면 위쪽 끝은 (9 − 1) ÷ 4 = 2 A로 줄어요. 어느 열린 출력 구간에도 같은 계산으로 열린 역상이 나오므로 이 직선 함수는 연속입니다.","At a gain of 4 V/A the upper endpoint drops to (9 − 1) ÷ 4 = 2 A. The same calculation gives an open preimage for every open output interval, so this linear function is continuous."]
 ],
 [
  ["축열조 겉면을 여러 장의 판으로 조립합니다. 옆판 한 장을 대각선으로 나눠 붙이면 이음매는 늘어요. 그래도 같은 겉면임을 보여 주는 수가 있을까요?","A heat storage tank has a shell assembled from panels. Splitting one side panel diagonally adds a seam. Can we find a number that stays unchanged for the same surface?"],
  ["꼭짓점 수 V에서 모서리 수 E를 빼고 면 수 F를 더한 값이 오일러 지표입니다. 대각선 하나를 그으면 모서리와 면이 하나씩 늘어나 두 변화가 서로 지워져요.","The Euler characteristic is the vertex count V minus the edge count E plus the face count F. Drawing a diagonal adds one edge and one face, whose contributions cancel."],
  ["닫힌 오각기둥을 봅시다. 꼭짓점은 위아래 5개씩, 모서리는 두 테두리와 세로에 5개씩 있습니다. 옆면 다섯 장과 위아래 두 장을 합쳐 면은 7개예요.","On a closed pentagonal prism each end has five vertices. Edges come in three groups of five, around both rims and between them. Five side panels and two ends give seven faces."],
  ["처음 지표는 10 − 15 + 7 = 2입니다. 한 옆면을 두 삼각형으로 나누면 꼭짓점은 그대로이고 모서리가 16개, 면이 8개가 되어 10 − 16 + 8 = 2예요.","Initially we get 10 − 15 + 7 = 2. Splitting a side into triangles adds no vertices. With 16 edges and eight faces we still get 10 − 16 + 8 = 2."],
  ["닫힌 팔각기둥도 16 − 24 + 10 = 2입니다. 테두리를 남기고 윗면만 떼면 지표는 1로 줄지만 모서리당 2 Wh인 검사는 여전히 24 × 2 = 48 Wh가 들어요.","A closed octagonal prism gives 16 − 24 + 10 = 2. Remove only the top panel, keeping its rim. The characteristic drops to 1, while edge inspection still takes 24 × 2 = 48 Wh."]
 ],
 [
  ["절연 띠의 짧은 두 변을 붙여 고리를 만들고 한쪽 가장자리를 따라 가열선을 놓습니다. 붙이기 전에 반 바퀴 비틀면 필요한 가열선 길이가 왜 달라질까요?","Join the short ends of an insulating strip and lay a heater wire along one boundary. Why would giving the strip a half twist before joining change the required wire length?"],
  ["가장자리를 따라 출발점에 처음 돌아올 때까지 이어진 길이 한 경계 성분입니다. 한 번 비튼 뫼비우스 띠는 이음부에서 반대편 변으로 넘어가므로 두 긴 변이 한 길로 이어져요.","Trace an edge until you first return to your starting point. That circuit is one boundary component. On a Möbius strip a half twist joins each long edge to the opposite one, forming one circuit."],
  ["늘어나지 않는 띠의 긴 변은 3 m이고 가열선은 1 m에 4 W를 씁니다. 반 바퀴씩 세 번 비튼 경우와 네 번 비튼 경우에 한 경계를 데울 전력을 비교해요.","Each long edge measures 3 m and the strip does not stretch. The heater draws 4 W per metre. Compare the power for one boundary after three and four half twists."],
  ["세 번은 홀수라서 반대편으로 넘어가 3 + 3 = 6 m를 돌아야 해요. 전력은 6 × 4 = 24 W입니다. 네 번은 짝수라서 같은 변으로 돌아와 3 × 4 = 12 W면 돼요.","Three half twists swap the edges, giving 3 + 3 = 6 m and 6 × 4 = 24 W. Four restore the original pairing, so one circuit takes only 3 × 4 = 12 W."],
  ["짝수 번 비틀면 경계가 두 개라서 둘 다 데울 때는 다시 24 W입니다. 긴 변을 각각 5 m로 바꾸면 두 경계에 2 × 5 × 4 = 40 W가 필요해요.","An even number of half twists leaves two boundaries. Heating both takes 24 W again. If each edge measures 5 m, heating both requires 2 × 5 × 4 = 40 W."]
 ]
];
