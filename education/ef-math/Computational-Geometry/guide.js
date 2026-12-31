const lessonGuides = [
 [
  ["냉각수 주 배관이 대각선으로 지나갑니다. 장치를 어느 쪽에 두었는지, 연결할 관이 얼마나 필요한지 좌표만으로 판정할까요?","A cooling pipe crosses a site diagonally. Can we tell which side a device is on and how much branch pipe it needs just from coordinates?"],
  ["같은 밑변 위에 만든 삼각형은 높이가 클수록 넓습니다. 두 화살표의 좌표를 엇갈려 곱해 빼면 부호는 방향을, 절댓값은 삼각형 넓이의 두 배를 알려 줍니다.","With a fixed base a taller triangle has greater area. For vectors (a, b) and (c, d), subtract bc from ad. The sign tells orientation and the magnitude gives twice the triangle area."],
  ["배관의 양 끝은 (0, 0), (6, 2)이고 장치는 (3, 2)에 있습니다. 단위는 m입니다. 방향 판정값은 6 × 2 − 2 × 3 = 6 m²이므로 앞쪽 끝을 향해 볼 때 왼쪽입니다.","The pipe runs from (0, 0) to (6, 2) and the device is at (3, 2) in meters. The signed value is 6 × 2 − 2 × 3 = 6 m², positive for the left side facing the second endpoint."],
  ["밑변 길이는 √(6² + 2²) = √40 m입니다. 두 배 넓이는 밑변과 높이의 곱이므로 최단 거리는 6 ÷ √40 ≈ 0.95 m입니다.","The base is √(6² + 2²) = √40 m long. Twice the area is base times height, so the perpendicular distance is 6 ÷ √40 ≈ 0.95 m."],
  ["수선의 발은 배관 시작점에서 전체 길이의 (6 × 3 + 2 × 2) ÷ 40 = 0.55 지점입니다. 0과 1 사이이므로 실제 선분에 닿습니다.","The projection lies (6 × 3 + 2 × 2) ÷ 40 = 0.55 of the way along the pipe. This lies between zero and one, so the foot lands on the segment."]
 ],
 [
  ["저장 시설의 말뚝을 모두 감싸도록 케이블을 팽팽히 당깁니다. 가운데 말뚝 하나를 움직일 때 케이블 길이는 언제부터 늘어날까요?","Stretch a cable around every post of a storage site. When does moving one central post start increasing the required length?"],
  ["팽팽한 경계는 안으로 움푹 들어가지 않습니다. 안쪽 점은 건너뛰고 바깥 점들만 잇는 볼록껍질의 둘레를 구하면 됩니다.","A taut boundary has no inward dents. Skip interior points and measure the perimeter of the convex hull joining the extreme posts."],
  ["직사각형은 가로 6 m, 세로 4 m입니다. 가운데 점 (3, h)가 안에 있으면 둘레는 2 × (6 + 4) = 20 m입니다.","The rectangle is 6 m wide and 4 m tall. With (3, h) inside, the perimeter is 2 × (6 + 4) = 20 m."],
  ["h = 6 m이면 윗변에서 2 m 솟습니다. 윗변 6 m를 빼고 가로 3 m, 세로 2 m인 빗변 두 개를 넣어 14 + 2√13 ≈ 21.21 m를 얻습니다.","At h = 6 m the post rises 2 m above the top edge. Replace that 6 m edge by two diagonals with legs of 3 and 2 m. The length becomes 14 + 2√13 ≈ 21.21 m."],
  ["21 m로는 약 0.21 m 모자랍니다. 같은 변화로 면적도 6 × 2 ÷ 2 = 6 m² 늘지만 케이블 주문에는 둘레를 써야 합니다.","A 21 m cable falls about 0.21 m short. Area also grows by 6 × 2 ÷ 2 = 6 m², but cable length depends on perimeter."]
 ],
 [
  ["충전기에서 두 전원까지 직선으로 배선을 놓습니다. 어디서부터 더 가까운 전원이 바뀔까요? 이 경계를 알아두면 매번 두 거리를 다시 잴 필요가 없습니다.","A charger can connect directly to either of two sources. Where does the closer source change? A boundary saves us from measuring both lengths at every site."],
  ["거리가 짧으면 제곱한 값도 작습니다. 거리 제곱을 빼면 두 식에 공통인 제곱항이 지워져 두 곳에서 같은 거리인 직선이 남습니다.","The shorter distance also has the smaller square. Subtracting the squared distances cancels their common quadratic terms and gives a straight line of equal distances."],
  ["전원 A(1, 1), B(7, 3)과 충전기 (3, 2)를 놓습니다. 거리 제곱은 A까지 2² + 1² = 5, B까지 4² + 1² = 17 m²입니다.","Take sources A(1, 1) and B(7, 3) and a charger at (3, 2). Squared distances are 2² + 1² = 5 to A and 4² + 1² = 17 m² to B."],
  ["두 거리 제곱의 차는 12x + 4y − 56입니다. 이 값이 0인 직선 3x + y = 14가 경계이고, y = 2에서는 x = 4입니다. 충전기를 (6, 2)로 옮기면 두 값은 26과 2 m²가 됩니다. 더 가까운 전원이 A에서 B로 바뀝니다.","The difference of the squares is 12x + 4y − 56. Setting this to zero gives the boundary 3x + y = 14, or x = 4 at y = 2. Move the charger to (6, 2). The squares become 26 and 2 m², so the nearer source switches from A to B."],
  ["거리를 구하려면 제곱근을 취합니다. 편도 1 m당 왕복 손실이 2 W라면 절감량은 2(√26 − √2) ≈ 7.37 W입니다. 왕복을 이미 반영했습니다.","Take square roots for length. At 2 W round-trip loss per meter of one-way distance, savings are 2(√26 − √2) ≈ 7.37 W. The rate already counts both directions."]
 ],
 [
  ["위쪽 가장자리가 기울어진 지붕에 태양광 모듈을 설치합니다. 꼭짓점의 위치만 기록해 놓았다면 면적을 어떻게 구할까요?","A solar installation has a roof with sloping upper edges. How can we find its area from a list of corner positions?"],
  ["이웃하는 두 점과 원점을 이은 삼각형의 부호 있는 넓이를 더합니다. 경계 순서대로 한 바퀴 돌면 겹친 부분이 상쇄됩니다. 좌표를 잇는 모양이 신발끈과 닮았습니다.","Sum signed areas of triangles formed by the origin and consecutive vertices. Following the boundary cancels overlapping contributions. The crossed products resemble shoelaces."],
  ["단위는 m입니다. (0, 0), (8, 0), (8, 3), (4, 6), (0, 4)를 순서대로 쓰고 첫 점을 맨 아래 다시 적습니다.","Use meters. List (0, 0), (8, 0), (8, 3), (4, 6), (0, 4) in order. Repeat the first point at the bottom."],
  ["각 줄의 x와 다음 줄의 y를 곱한 값에서 반대 방향 곱을 뺍니다. 합은 0 + 24 + (48 − 12) + 16 + 0 = 76입니다. 절반이 38 m²입니다.","For each pair take x times the next y minus y times the next x. Sum 0 + 24 + (48 − 12) + 16 + 0 = 76. Half is 38 m²."],
  ["거꾸로 돌면 합이 −76이므로 절댓값을 씁니다. 면적의 75%를 채우고 1 m²당 0.2 kW라면 정격 출력은 38 × 0.75 × 0.2 = 5.7 kW입니다.","Reversing direction gives −76, so take the absolute value. At 75% coverage and 0.2 kW per m², rated power is 38 × 0.75 × 0.2 = 5.7 kW."]
 ],
 [
  ["배관 두 개의 중심선을 평면 설계도에 그렸습니다. 한 점에서 만나는 경우와 나란히 겹치는 경우를 어떻게 구별할까요?","Two pipe centerlines appear on a plan. How can we distinguish a single contact from a shared stretch?"],
  ["비스듬한 선분은 가로축과 많아야 한 번 만납니다. 두 선분이 같은 직선 위에 놓이면 각 끝점의 순서를 비교해 공통 구간을 구해야 합니다.","A sloping segment crosses the horizontal axis at most once. When both segments lie on the same line, compare their endpoints to find the common interval."],
  ["첫 관은 가로축의 0부터 6 m입니다. 둘째 관의 양 끝이 (5, −1), (7, 1)이면 중점 (6, 0)에서 첫 관 끝에 닿습니다.","The first pipe runs from 0 to 6 m along the horizontal axis. A second pipe from (5, −1) to (7, 1) touches its endpoint at the midpoint (6, 0)."],
  ["둘째 관의 양 끝 높이를 0으로 맞춥니다. 이제 구간 [0, 6]과 [5, 7]에서 늦은 시작은 5, 이른 끝은 6입니다.","Set both heights to zero. For intervals [0, 6] and [5, 7], the later start is 5 and the earlier end is 6."],
  ["공통 길이는 6 − 5 = 1 m입니다. 끝과 시작이 같다면 한 점만 닿아 길이는 0입니다. 길이가 0인 경우에도 접촉 여부를 따로 확인합니다.","The shared length is 6 − 5 = 1 m. Equal endpoints give one contact but zero length. A zero length therefore needs a separate contact check."]
 ],
 [
  ["열교환기 덮개에는 통로가 파여 있습니다. 센서가 바깥 사각형 안에 있어도 실제 덮개 위가 아닐 수 있어요. 좌표로 설치 위치를 판정할까요?","A heat exchanger cover has a notch. A sensor inside the outer rectangle might land in the opening. How can coordinates settle the question?"],
  ["점에서 오른쪽으로 선을 뻗어 멀리 바깥으로 나가 봅니다. 경계를 가로지를 때마다 안팎이 바뀌므로 교차 횟수가 홀수라면 출발점은 안쪽입니다.","Trace a ray to the right past the entire polygon. Each crossing toggles inside and outside, so an odd count puts the starting point inside."],
  ["우선 점이 변이나 꼭짓점에 놓이면 경계로 분류합니다. 높이 4 m의 수평선은 x가 0, 2, 4, 6 m인 네 곳에서 세로 변을 만납니다.","First label points on edges or vertices as boundary points. At height 4 m a horizontal line meets vertical edges at x equal to 0, 2, 4 and 6 m."],
  ["(1, 4)에서 오른쪽은 2, 4, 6으로 세 번이므로 내부입니다. (3, 4)에서는 4, 6 두 번이라 통로 안, 즉 덮개 외부입니다.","From (1, 4) the ray crosses at 2, 4 and 6, an odd count. From (3, 4) only 4 and 6 remain, so the point lies in the opening outside the cover."],
  ["꼭짓점에서 두 번 세지 않으려면 수평 변을 빼고 각 변의 낮은 끝은 포함하고 높은 끝은 제외합니다. 스치기만 하면 홀짝은 바뀌지 않습니다.","Ignore horizontal edges and include each lower endpoint but exclude the upper one. A ray that merely grazes a corner then leaves parity unchanged."]
 ],
 [
  ["비스듬한 지붕에 단열재를 붙입니다. 왼쪽부터 덮는 폭을 4 m에서 6 m로 늘리면 열손실을 얼마나 더 줄일 수 있을까요?","We are insulating a roof with a sloping edge. How much more heat loss can we prevent by extending the covered width from 4 to 6 m?"],
  ["잘라 낸 뒤의 면적은 폭에 비례하지 않습니다. 오른쪽으로 갈수록 높이가 낮아집니다. 남은 부분을 대각선으로 나눠 삼각형 두 개의 넓이를 더합니다.","Area is not proportional to width because the top edge descends to the right. Divide the covered region along a diagonal and add the areas of two triangles."],
  ["왼쪽 높이는 6 m이고 오른쪽으로 1 m 갈 때마다 0.5 m 낮아집니다. 폭 4 m에서 오른쪽 높이는 6 − 2 = 4 m입니다.","The left height is 6 m and the top drops 0.5 m per meter to the right. At width 4 m the right height is 6 − 2 = 4 m."],
  ["폭 4 m이면 두 삼각형의 합은 (6 + 4) × 4 ÷ 2 = 20 m²입니다. 폭 6 m에서는 높이가 3 m가 되어 (6 + 3) × 6 ÷ 2 = 27 m²입니다.","At width 4 m the two triangles total (6 + 4) × 4 ÷ 2 = 20 m². At width 6 m the right height is 3 m, giving (6 + 3) × 6 ÷ 2 = 27 m²."],
  ["면적은 27 − 20 = 7 m² 늘었습니다. 1 m²당 열손실률이 5 W씩 줄어든다면 추가 절감은 7 × 5 = 35 W입니다.","The area increases by 27 − 20 = 7 m². Saving 5 W of heat loss per m² yields an additional 7 × 5 = 35 W."]
 ],
 [
  ["지중 열교환기 세 곳은 서로 적어도 5.5 m 떨어져야 합니다. 한 곳만 옮겨 세 쌍이 모두 이 조건을 만족하게 할 수 있을까요?","Three ground heat exchangers must be at least 5.5 m apart. Can moving just one put all three pairs at or above the required distance?"],
  ["모든 쌍이 기준을 지켜야 하므로 가장 짧은 거리를 찾습니다. 세 점에서 비교할 쌍은 AB, AC, BC 세 개입니다.","Every pair must meet the target, so find the minimum distance. The three possibilities are AB, AC and BC."],
  ["A(0, 0)와 B(6, 0)는 고정합니다. C(3, 4)까지 두 거리는 모두 √(3² + 4²) = 5 m입니다. AB는 6 m입니다.","Fix A(0, 0) and B(6, 0). Both distances to C(3, 4) equal √(3² + 4²) = 5 m. AB is 6 m."],
  ["C를 (3, 6)으로 올리면 AC와 BC는 모두 √45 ≈ 6.71 m가 됩니다. 이제 변하지 않은 AB가 가장 짧습니다.","Move C to (3, 6). Both AC and BC become √45 ≈ 6.71 m. The unchanged pair AB is now closest."],
  ["이 예의 목표가 5.5 m 이상이면 첫 배치는 두 쌍이 실패하고 둘째는 모두 통과합니다. C를 더 올려도 AB 때문에 최소 거리는 6 m를 넘지 못합니다.","With this exercise's 5.5 m minimum, two pairs fail at first and all pass after the move. Further raising C cannot improve the minimum beyond the fixed 6 m of AB."]
 ]
];
