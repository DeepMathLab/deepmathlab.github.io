const enrichment={
 "paper": [
  "On the lidar-turbulence paradox and possible countermeasures",
  "2025",
  "https://wes.copernicus.org/articles/10/83/2025/",
  "라이다는 빛이 향하는 방향으로 바람을 투영해 관측한다. 1강의 내적을 떠올려 보자. Peña 연구팀의 덴마크 실험에서는 한 라이다로 학습한 신경망이 다른 라이다의 난류 강도 추정을 37 m와 103 m에서 대체로 개선했다. 175 m와 241 m에서는 오히려 과대평가했다. | Lidar senses the wind component along its beam, a dot product like the one in lesson 1. In Denmark, Peña and colleagues trained a network on one lidar and applied it to another. Its turbulence intensity estimates generally improved at 37 and 103 m but ran high at 175 and 241 m."
 ],
 "topics": [
  [
   "방향 벡터를 길이 1로 만들기 | Normalize a direction before projecting",
   "기준 방향 d를 그 길이로 나누면 단위벡터 u가 된다. v·u는 그 방향으로 잰 부호 있는 성분이다. 같은 방향을 두 배 긴 화살표로 그려도 이 성분은 같다. | Divide the reference direction d by its length to get a unit vector u. The dot product v·u gives the signed component along it. Drawing the same direction twice as long leaves that component unchanged.",
   [
    "영상 AI가 추정한 이동은 (6,2) 픽셀이다. (3,4) 방향으로 움직인 성분은 몇 픽셀인가? | A vision model estimates a displacement of (6,2) pixels. How many pixels of motion are along (3,4)?",
    5.2,
    "px",
    "(3,4)의 길이로 내적을 나눈다. | Divide the dot product by the length of (3,4).",
    "길이는 √(3²+4²)=5이다. 따라서 (6×3+2×4)/5=5.2 픽셀이다. | The length is √(3²+4²)=5. The projection is (6×3+2×4)/5=5.2 pixels."
   ],
   [
    "발전기 점검용 수레가 (4,3) 방향으로 10 m 움직인다. 일정한 제동력 (−5,0) N이 한 일은? | A generator inspection cart moves 10 m along (4,3). How much work does a constant braking force of (−5,0) N do?",
    -40,
    "J",
    "단위 방향에 10 m를 곱해 실제 변위를 구한다. | Multiply the unit direction by 10 m to get the displacement.",
    "변위는 10(4,3)/5=(8,6) m이다. 일은 −5×8+0×6=−40 J로 제동력이 에너지를 빼앗는다. | The displacement is 10(4,3)/5=(8,6) m. Work is −5×8+0×6=−40 J. The brake removes energy."
   ]
  ],
  [
   "역류까지 세는 순유량 | Count reverse flow with its sign",
   "면을 작은 조각으로 나누고 기준 법선을 정한다. 조각마다 법선 속도와 넓이를 곱해 더한다. 반대쪽으로 흐르는 곳의 기여는 음수이며, 접선 속도는 통과량에 기여하지 않는다. | Divide a surface into patches and choose a normal direction. Add signed normal velocity times area for each patch. Reverse flow contributes negatively and tangential motion contributes zero.",
   [
    "유동 예측 신경망이 한 단면의 2 m², 3 m² 구역에서 같은 법선 기준으로 각각 4, −1 m/s를 예측한다. 각 구역이 균일하면 순유량은? | A flow network predicts normal velocities of 4 and −1 m/s over uniform patches of 2 and 3 m² on one section. Using the same normal, what is the net flux?",
    5,
    "m³/s",
    "각 속도에 그 구역의 넓이를 곱한다. | Match each velocity with its patch area.",
    "정방향은 4×2=8 m³/s이고 역방향은 1×3=3 m³/s이다. 순유량은 8−3=5 m³/s이다. | Forward flow is 4×2=8 m³/s and backflow is 1×3=3 m³/s. The net flux is 8−3=5 m³/s."
   ],
   [
    "방열판의 바깥쪽 열유속이 0.4 m² 구역에서는 200 W/m², 0.2 m² 구역에서는 −50 W/m²다. 두 구역을 합쳐 밖으로 나가는 순열률은? | Outward heat flux is 200 W/m² over 0.4 m² of a heat sink and −50 W/m² over another 0.2 m². What is the combined net outward heat transfer rate?",
    70,
    "W",
    "음의 열유속은 열이 들어오는 구역이다. | A negative outward flux means heat enters there.",
    "200×0.4=80 W가 나가고 50×0.2=10 W가 들어온다. 순방출은 80−10=70 W이다. | The patches release 200×0.4=80 W and admit 50×0.2=10 W. Net output is 80−10=70 W."
   ]
  ],
  [
   "경로를 따라 잰 기울기 | Slope along a chosen path",
   "∇f ≠ 0일 때 기울기 벡터는 가장 빠르게 증가하는 방향을 가리킨다. 단위벡터 u 방향으로 한 단위 거리당 얼마나 바뀌는지는 ∇f·u로 구한다. 기울기에 직각으로 움직이면 1차 변화량은 0이다. | A nonzero gradient ∇f points uphill most steeply. Its dot product with a unit direction u gives the rate per unit distance along u. A perpendicular step has zero first-order change.",
   [
    "두 가중치에 대한 손실 기울기가 (6,−2)이다. 단위 방향 (−0.6,0.8)으로 이동할 때 손실의 방향미분은? | A loss gradient for two weights is (6,−2). What is its directional derivative along the unit vector (−0.6,0.8)?",
    -5.2,
    "",
    "같은 위치의 성분끼리 곱해 합한다. | Multiply matching components, then sum.",
    "6×(−0.6)−2×0.8=−5.2이다. 음수이므로 이 방향으로 조금 움직이면 손실이 줄어든다. | The result is 6×(−0.6)−2×0.8=−5.2. A sufficiently short step in this direction lowers the loss."
   ],
   [
    "열교환기 판에서 온도 기울기가 (12,−5) K/m로 일정하다. 센서를 단위 방향 (0.8,0.6)으로 0.5 m 옮기면 온도 변화는? | Temperature on a heat exchanger plate has constant gradient (12,−5) K/m. What is the temperature change over 0.5 m along the unit vector (0.8,0.6)?",
    3.3,
    "K",
    "방향미분에 이동 거리를 곱한다. | Multiply the directional derivative by the distance.",
    "경로를 따른 기울기는 12×0.8−5×0.6=6.6 K/m이다. 온도는 6.6×0.5=3.3 K 오른다. | The slope is 12×0.8−5×0.6=6.6 K/m. The temperature rises by 6.6×0.5=3.3 K."
   ]
  ],
  [
   "폐곡선의 순회 방향과 순환 | Loop direction and circulation",
   "폐곡선을 따라갈 때 각 구간의 평균 접선 속도에 그 구간 길이를 곱해 더하면 순환이 된다. 경로를 거꾸로 돌면 모든 접선의 부호가 바뀌고 순환의 크기는 그대로다. | To compute circulation, multiply each segment’s mean tangential velocity by its length and sum around a closed path. Reversing the walk flips every tangent and preserves the magnitude of circulation.",
   [
    "AI가 복원한 속도장에서 한 변이 2 m인 정사각형을 반시계 방향으로 돌 때 네 변의 평균 접선 속도가 1, 3, −1, 2 m/s다. 시계 방향 순환은? | In an AI reconstruction the mean tangential velocity components, signed counterclockwise, are 1, 3, −1, 2 m/s along the sides of a 2 m square. What is the clockwise circulation?",
    -10,
    "m²/s",
    "먼저 주어진 방향으로 합하고 마지막에 방향을 바꾼다. | Sum in the given direction before reversing the path.",
    "반시계 방향은 2×(1+3−1+2)=10 m²/s이다. 반대로 돌면 −10 m²/s이다. | Counterclockwise circulation is 2×(1+3−1+2)=10 m²/s. Reversal gives −10 m²/s."
   ],
   [
    "수차 입구에서 원형 경로의 둘레는 6 m이다. 반시계 방향을 양으로 잡을 때 절반의 평균 접선 속도는 4 m/s, 나머지 절반은 −2 m/s이다. 반시계 방향 순환은? | A circular path at a turbine inlet has circumference 6 m. Taking counterclockwise as positive, mean tangential velocity is 4 m/s on one half and −2 m/s on the other. What is the counterclockwise circulation?",
    6,
    "m²/s",
    "각 반원의 길이는 둘레의 절반이다. | Each arc is half the circumference.",
    "두 호의 길이는 각각 3 m다. 순환은 4×3−2×3=6 m²/s이고 양수이므로 반시계 방향 성분이 우세하다. | Each arc is 3 m long. Circulation is 4×3−2×3=6 m²/s. Counterclockwise motion dominates."
   ]
  ]
 ]
};
