const enrichment={
 "paper": [
  "SDFoam: Signed-Distance Foam for explicit surface reconstruction",
  "2026",
  "https://openaccess.thecvf.com/content/CVPR2026W/3DMV/papers/Rech_SDFoam_Signed-Distance_Foam_for_explicit_surface_reconstruction_CVPRW_2026_paper.pdf",
  "SDFoam은 보로노이 단원의 최근접점 규칙으로 3차원 공간을 나누고 각 칸에 표면까지의 부호 있는 거리를 학습합니다. 저자들은 RadiantFoam보다 표면 그물을 빨리 추출했지만, 기준점 수를 고정하면 얇은 구조를 놓칠 수 있다고 보고했습니다. | SDFoam uses the nearest-site rule from the Voronoi lesson to divide 3D space and learns signed distance to a surface in each cell. The authors extracted meshes faster than RadiantFoam but noted that a fixed number of sites can miss thin structures."
 ],
 "topics": [
  [
   "방향을 유지하는 이동 폭 | How far can a point move?",
   "선분 AB를 기준으로 방향을 정한 값 D를 AB 길이로 나누면 부호 있는 수직 거리입니다. 왼쪽을 양으로 두면 오른쪽으로 수직 이동한 거리만큼 이 값이 줄어듭니다. | Divide the orientation determinant D by the length of AB to obtain signed perpendicular distance. With left positive, each unit moved perpendicularly to the right subtracts one unit from that distance.",
   [
    "영상 모델의 특징점에 대해 방향 행렬식 D=30 px², 기준선분 길이 5 px입니다. 오른쪽으로 수직 8 px 옮기면 부호 있는 거리는 몇 px인가요? 왼쪽이 양입니다. | A vision feature has orientation determinant 30 px² relative to a directed segment of length 5 px. After moving 8 px perpendicularly right, what is its signed distance in px, with left positive?",
    -2,
    "px",
    "처음 거리를 먼저 구합니다. | Find the initial distance first.",
    "30/5−8=−2 px입니다. 점이 오른쪽으로 넘어갔습니다. | 30/5−8=−2 px. The feature crossed to the right."
   ],
   [
    "태양광 부지 경계의 직선에 대해 기둥의 방향 행렬식이 48 m², 경계선분 길이가 12 m입니다. 왼쪽 여유를 1.5 m 이상 남기며 오른쪽으로 수직 이동할 수 있는 최대 거리는? | A solar post has orientation determinant 48 m² relative to a directed boundary segment of length 12 m. How far in metres can it move perpendicularly right while staying at least 1.5 m left of the boundary line?",
    2.5,
    "m",
    "현재 수직 거리에서 남길 여유를 뺍니다. | Subtract the required clearance from the present distance.",
    "처음 거리는 48/12=4 m입니다. 최대 이동 거리는 4−1.5=2.5 m입니다. | Initial clearance is 48/12=4 m. The maximum move is 4−1.5=2.5 m."
   ]
  ],
  [
   "볼록껍질의 방향별 폭 | Directional width of a hull",
   "각 점을 길이가 1인 방향벡터에 내적하면 그 방향으로 본 위치가 됩니다. 가장 큰 위치와 작은 위치의 차이가 볼록껍질의 폭입니다. 내부 점은 양 끝을 넓힐 수 없습니다. | Dot each point with a unit direction to get its position along that direction. The largest minus the smallest position gives the width of the convex hull. Interior points cannot extend either extreme.",
   [
    "AI가 찾은 윤곽점 (0,0), (5,0), (0,5), (1,1)의 볼록껍질은 단위 방향 (0.6,0.8)으로 몇 px 폭인가요? 좌표는 px입니다. | An AI contour detector returns (0,0), (5,0), (0,5), (1,1) in px. What is the convex hull width in px along the unit direction (0.6,0.8)?",
    4,
    "px",
    "각 점에서 0.6x+0.8y를 구하세요. | Compute 0.6x+0.8y at each point.",
    "투영값은 0, 3, 4, 1.4입니다. 폭은 4−0=4 px입니다. | The projections are 0, 3, 4, 1.4. The width is 4−0=4 px."
   ],
   [
    "풍력단지 좌표(m)가 (−3,1), (2,4), (5,−1)입니다. 동쪽이 x축일 때 단지의 동서 폭에 양쪽 여유 2 m씩을 더하면 몇 m인가요? | Wind farm locations in metres are (−3,1), (2,4), (5,−1), with x pointing east. What east–west width in metres includes 2 m of clearance at each end?",
    12,
    "m",
    "x좌표의 최댓값과 최솟값을 찾으세요. | Find the largest and smallest x values.",
    "동서 폭은 5−(−3)=8 m입니다. 여유까지 8+2×2=12 m입니다. | East–west width is 5−(−3)=8 m. With clearance, 8+2×2=12 m."
   ]
  ],
  [
   "가중 보로노이 경계 | A weighted Voronoi boundary",
   "기준점마다 거리 제곱에서 가중치 w를 뺀 점수를 매기고 작은 쪽을 선택하면 파워 다이어그램이 됩니다. 두 점수를 같게 놓으면 x²이 지워져 경계 위치를 구할 수 있습니다. | In a power diagram, each site scores squared distance minus a weight w. The lower score wins. Equating two scores cancels x² and locates the boundary.",
   [
    "AI 분류기의 두 대표점 점수가 x²−8과 (x−6)²입니다. 두 점수가 같은 x를 소수 셋째 자리까지 반올림하세요. | Two AI prototypes score x²−8 and (x−6)². At what x do the scores tie? Round to three decimal places.",
    3.667,
    "",
    "(x−6)²을 펼치세요. | Expand (x−6)².",
    "−8=−12x+36이므로 x=44/12≈3.667입니다. | From −8=−12x+36 we get x=44/12≈3.667."
   ],
   [
    "열공급 지점이 길 위 0 m와 10 m에 있습니다. 배정 점수는 x²과 (x−10)²−20입니다(x는 m, 점수는 m²). 경계는 0 m 지점에서 몇 m 떨어져 있나요? | Heat supply sites are at 0 and 10 m on a road. Assignment scores are x² and (x−10)²−20, in m² with x in metres. How far in metres is the boundary from the first site?",
    4,
    "m",
    "두 점수의 차이가 0입니다. | Set the difference of the scores to zero.",
    "0=−20x+100−20에서 x=80/20=4 m입니다. | From 0=−20x+100−20, x=80/20=4 m."
   ]
  ],
  [
   "구멍을 뺀 순면적 | Net area with a hole",
   "바깥 경계와 구멍 경계를 반대 방향으로 돌면 신발끈 교차곱의 합은 서로 반대 부호입니다. 두 합을 먼저 더한 뒤 절댓값을 취하고 2로 나누면 구멍이 빠집니다. | Trace the outer boundary and a hole in opposite directions. Their shoelace cross-product sums have opposite signs. Add them before taking the absolute value and dividing by two to exclude the hole.",
   [
    "영상 분할 모델이 찾은 바깥 윤곽과 안쪽 구멍의 신발끈 교차곱 합은 각각 96과 −16 px²입니다. 분할 영역의 순면적은 몇 px²인가요? | A segmentation model gives shoelace cross-product sums of 96 and −16 px² for an outer outline and its hole. What is the net area in px²?",
    40,
    "px²",
    "절댓값은 합친 뒤 취합니다. | Take the absolute value only after combining.",
    "부호를 살려 더하면 96−16=80이므로 순면적은 80/2=40 px²입니다. | The signed sum is 96−16=80, giving 80/2=40 px²."
   ],
   [
    "집열판 외곽과 두 통풍구의 신발끈 교차곱 합이 −120, 10, 6 m²입니다. 남는 면적에 m²당 80 W의 열을 모으면 총 몇 W인가요? | Shoelace cross-product sums for a collector outline and two vents are −120, 10 and 6 m². At 80 W of collected heat per usable m², what total power in W results?",
    4160,
    "W",
    "순면적에 단위면적당 출력을 곱하세요. | Multiply the net area by power per unit area.",
    "합은 −104이므로 면적은 104/2=52 m²입니다. 출력은 52×80=4160 W입니다. | The sum is −104, so the area is 104/2=52 m². Power is 52×80=4160 W."
   ]
  ],
  [
   "교차점까지의 비율 | Fraction along a crossing segment",
   "두 끝점이 직선 반대편에 있고 수직 거리가 a와 b라면 선분의 처음부터 교차점까지의 비율은 a/(a+b)입니다. 직선과 만나는 점이 상대 선분의 범위 안인지도 확인합니다. | When endpoints lie on opposite sides of a line at perpendicular distances a and b, the crossing lies a fraction a/(a+b) from the start. Also check that the crossing lies within the other segment.",
   [
    "AI 추적점이 (1,−2)에서 (10,4)까지 직선으로 움직입니다. (0,0)~(6,0) 선분과 만나는 x좌표는? | An AI tracker follows a straight path from (1,−2) to (10,4). At what x does it cross the segment from (0,0) to (6,0)?",
    4,
    "",
    "가로 이동량 9에 교차 비율을 곱하세요. | Multiply the horizontal change of 9 by the crossing fraction.",
    "비율은 2/(2+4)=1/3입니다. x=1+9/3=4로 0과 6 사이입니다. | The fraction is 2/(2+4)=1/3. Thus x=1+9/3=4, between 0 and 6."
   ],
   [
    "직선 열배관 25 m의 두 끝은 점검선 양쪽에 있고 수직 거리가 시작점 6 m, 끝점 9 m입니다. 시작점부터 교차점까지 배관 길이는 몇 m인가요? | The ends of a straight 25 m heat pipe are on opposite sides of an inspection line. Perpendicular distances are 6 m at the start and 9 m at the end. How many metres along the pipe is the crossing?",
    10,
    "m",
    "수직 거리의 비율은 배관 길이의 비율과 같습니다. | The perpendicular fraction equals the fraction along the pipe.",
    "처음부터 전체의 6/(6+9)=0.4이므로 25×0.4=10 m입니다. | The fraction from the start is 6/(6+9)=0.4, so the distance is 25×0.4=10 m."
   ]
  ],
  [
   "꼭짓점을 한 번만 세기 | Counting a vertex once",
   "경계 위의 점을 먼저 따로 처리합니다. 오른쪽으로 쏜 광선과 만나는 변 중 낮은 끝의 높이는 포함하고 높은 끝의 높이는 제외하면 수평 변은 빠지고 통과하는 꼭짓점은 한 번만 셉니다. | Handle boundary points first. For a ray to the right, include the lower endpoint height of an edge and exclude the upper. This skips horizontal edges and counts a vertex once when the boundary crosses the ray there.",
   [
    "AI 마스크의 꼭짓점은 (0,2), (2,0), (4,2), (2,4) 순입니다. (2,2)에서 오른쪽으로 쏜 광선은 낮은 끝만 포함하는 규칙으로 몇 번 교차하나요? | An AI mask has vertices (0,2), (2,0), (4,2), (2,4) in order. How many crossings does a rightward ray from (2,2) count when only lower endpoints are included?",
    1,
    "",
    "오른쪽 꼭짓점에 닿는 두 변을 비교하세요. | Compare the two edges meeting at the right vertex.",
    "(4,2)가 낮은 끝인 위쪽 변만 셉니다. 0+1=1로 홀수라 내부입니다. | Only the upper edge has (4,2) as its lower end. The odd count 0+1=1 places the point inside."
   ],
   [
    "태양광 부지 밖의 점에서 오른쪽으로 보낸 광선이 경계를 두 곳에서 가로지르고, 두 이웃보다 낮은 꼭짓점 한 곳에 접합니다. 낮은 끝만 포함할 때 세는 변의 수는? | A rightward ray from outside a solar lot crosses its boundary twice away from vertices and touches one vertex lower than both neighbors. How many edges count under the lower-endpoint rule?",
    4,
    "",
    "접하는 꼭짓점은 두 변 모두의 낮은 끝입니다. | The touching vertex is the lower end of both incident edges.",
    "통과한 두 변에 접점의 두 변을 더해 2+2=4입니다. 짝수라 외부입니다. | Two crossings plus the two edges at the touch give 2+2=4. Even parity indicates outside."
   ]
  ],
  [
   "꼭짓점 절단 뒤 삼각형 수 | Triangles after clipping a corner",
   "볼록 다각형에서 꼭짓점 하나만 잘라 내고 양옆 변 안쪽에 교점 두 개를 만들면 꼭짓점이 하나 늘어납니다. 새 점을 더 넣지 않고 볼록 n각형을 삼각분할하면 삼각형은 n−2개입니다. | Cutting a single corner off a convex polygon removes one vertex and creates two intersections inside adjacent edges. A convex n-gon can be split into n−2 triangles without adding any further vertices.",
   [
    "AI가 검출한 볼록 육각형의 꼭짓점 하나를 두 인접 변 내부에서 잘라 냅니다. 점을 더 넣지 않고 남은 영역을 삼각분할하면 몇 개인가요? | Clip one corner of an AI-detected convex hexagon across the interiors of adjacent edges. How many triangles cover the remainder in a triangulation with no extra vertices?",
    5,
    "",
    "잘린 뒤 꼭짓점 수부터 세세요. | Count vertices after clipping.",
    "꼭짓점은 6−1+2=7개입니다. 삼각형은 7−2=5개입니다. | There are 6−1+2=7 vertices, hence 7−2=5 triangles."
   ],
   [
    "직사각형 집열판에서 서로 마주 보는 꼭짓점 둘을 각각 인접 변 내부를 가로질러 작게 자릅니다. 새 꼭짓점 추가 없이 삼각분할하고 삼각형마다 센서 3개를 두면 총 몇 개인가요? | Two small cuts across adjacent edge interiors remove opposite corners of a rectangular collector. Triangulate with no further vertices. How many sensors are needed at three per triangle?",
    12,
    "",
    "각 절단으로 꼭짓점이 하나씩 늘어납니다. | Each cut adds one net vertex.",
    "꼭짓점 4+2=6개에서 삼각형은 6−2=4개입니다. 센서는 4×3=12개입니다. | With 4+2=6 vertices there are 6−2=4 triangles, requiring 4×3=12 sensors."
   ]
  ],
  [
   "좌표 하나로 후보 줄이기 | Pruning pairs with one coordinate",
   "두 점의 직선 거리는 x좌표 차이의 크기 이상입니다. 현재 최소 거리가 d라면 가로 간격이 d보다 큰 쌍은 건너뜁니다. 동률까지 찾으려면 d와 같은 쌍은 남겨 둡니다. | Euclidean distance is at least the absolute x gap. With a current best distance d, skip pairs whose x gap exceeds d. Keep equality when ties count.",
   [
    "AI 특징점 x=5와 비교할 후보의 x좌표는 1, 2, 4, 8, 10입니다. 현재 최소 거리가 3이면 가로 간격만 보고 동률까지 고려해 몇 개를 남기나요? | Candidates for an AI keypoint at x=5 have x values 1, 2, 4, 8, 10. If the current minimum distance is 3, how many pass the horizontal filter including ties?",
    3,
    "",
    "[5−3,5+3] 안을 보세요. | Look inside [5−3,5+3].",
    "닫힌 구간 [2,8]에 2, 4, 8이 있어 1+1+1=3개입니다. | The closed interval [2,8] contains 2, 4 and 8, giving 1+1+1=3."
   ],
   [
    "지열공 한 곳과 다른 공들의 가로 간격이 2, 5, 5, 7, 9, 11 m입니다. 현재 최소 거리가 5 m라면 동률을 놓치지 않고 가로 간격만으로 몇 쌍을 제외할 수 있나요? | Horizontal gaps from one geothermal borehole to others are 2, 5, 5, 7, 9, 11 m. With current minimum distance 5 m, how many pairs can the horizontal test discard without losing ties?",
    3,
    "",
    "5 m를 초과하는 값만 제외합니다. | Discard only gaps strictly over 5 m.",
    "7, 9, 11 m는 최소 거리를 넘습니다. 전체 6쌍에서 후보 3쌍을 빼면 6−3=3쌍입니다. | Gaps of 7, 9 and 11 m exceed the current minimum. With three survivors, 6−3=3 pairs are discarded."
   ]
  ]
 ]
};
