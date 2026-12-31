const enrichment={
 "paper": [
  "Large Language Models as Topological Thinkers: A Benchmark on Graph Persistent Homology",
  "2026",
  "https://proceedings.mlr.press/v306/li26gg.html",
  "LLM4PH 연구에서 평가한 언어 모델 대부분은 그래프의 구조가 언제 바뀌고 얼마나 유지되는지 추론하는 데 어려움을 보였습니다. 1·2강처럼 간선을 하나씩 더하며 연결 성분과 고리가 바뀌는 순간을 기록해 보세요. 이 결과는 해당 그래프 과제에 한정됩니다. | Most models evaluated in LLM4PH struggled to track structural changes and persistence in graphs. As in lessons 1 and 2, add one edge at a time and record when components and loops change. The finding concerns the graph tasks tested."
 ],
 "topics": [
  [
   "연결이 처음 생기는 문턱 | The first threshold for connection",
   "거리가 r 이하인 점끼리 잇습니다. 일직선 위의 모든 점이 이어지는 최소 r은 이웃한 점 사이의 가장 큰 간격입니다. 그 틈을 건너는 더 짧은 길은 없습니다. | Join points at distance at most r. On a line, the smallest r connecting every point is the largest consecutive gap. No shorter edge can cross that gap.",
   [
    "군집 모델의 일차원 특징값이 0, 2, 5, 11, 12입니다. 거리 r 이하인 점을 연결할 때 모두 한 성분이 되는 최소 r은 얼마인가요? | A clustering model has features 0, 2, 5, 11, 12 on a line. Join pairs at distance at most r. What is the least r giving one component?",
    6,
    "",
    "이웃한 값의 차를 비교하세요. | Compare consecutive gaps.",
    "간격은 2, 3, 6, 1입니다. 11−5=6인 틈이 마지막으로 연결됩니다. | The gaps are 2, 3, 6, 1. The last gap to close is 11−5=6."
   ],
   [
    "직선 송전로의 0, 4, 12 km 지점에 중계기가 있습니다. 각 중계기는 4 km 이내에서 통신합니다. 모두 연결하려면 중계기를 최소 몇 개 더 놓아야 하나요? | Relays along a power line at 0, 4 and 12 km communicate over at most 4 km. How many more relays are needed at minimum to connect them all?",
    1,
    "",
    "8 km 간격을 몇 구간으로 나누어야 할까요? | How many spans are needed across the 8 km gap?",
    "(12−4)/4=2구간이 필요하므로 8 km에 2−1=1개를 놓습니다. | The gap requires (12−4)/4=2 spans, hence 2−1=1 relay at 8 km."
   ]
  ],
  [
   "고리가 살아 있는 구간 | Lifetime of a loop",
   "실험처럼 그래프에 변만 더하면 이미 생긴 독립 고리는 사라지지 않습니다. 이번에는 면도 더합니다. 삼각형의 세 변이 모이면 고리가 생기고 내부를 면으로 채우면 그 고리가 사라집니다. 다른 경로가 없다면 지속 길이는 면을 채운 값에서 마지막 변이 생긴 값을 뺀 것입니다. | Adding edges alone as in the lab cannot remove an existing independent loop. Now allow faces too. A triangle forms a loop when its last edge appears. Filling its face kills that loop. For an isolated triangle, subtract the last edge threshold from the face threshold to get persistence.",
   [
    "AI 특징점 세 개만 있는 모형에 변이 문턱값 1, 3, 4에서 생기고 면은 9에서 채워집니다. 고리의 지속 길이는 얼마인가요? | In a model of three AI feature points, the edges appear at thresholds 1, 3 and 4. The face fills at 9. What is the loop persistence?",
    5,
    "",
    "세 변이 모두 필요한 시점을 찾으세요. | Find when all three edges are present.",
    "고리는 4에서 생겨 9에서 사라지므로 9−4=5입니다. | The loop appears at 4 and disappears at 9, giving 9−4=5."
   ],
   [
    "태양전지 영상에서 열점 세 개의 삼각형만 추적합니다. 사용자가 정한 분석 단계 2, 4, 5 mm에서 각 변을 추가하고 7.5 mm에서 별도로 면을 채웁니다. 고리는 몇 mm 동안 유지되나요? | A solar-cell image model tracks only a triangle of three hot spots. Use a custom sequence of thresholds. Add edges at 2, 4 and 5 mm and insert the face separately at 7.5 mm. Over how many mm does the loop persist?",
    2.5,
    "mm",
    "첫 변과 마지막 변을 구별하세요. | Distinguish the first and last edges.",
    "마지막 변은 5 mm에서 생겨 지속 길이는 7.5−5=2.5 mm입니다. | The last edge appears at 5 mm, giving 7.5−5=2.5 mm."
   ]
  ],
  [
   "면적이 같아도 달라지는 모양 | Different shapes at the same area",
   "가로와 세로를 양수 a, b배 하면 넓이는 ab배가 됩니다. 변형을 되돌리려면 두 배율이 모두 0이 아니어야 합니다. ab=1이면 넓이도 보존됩니다. | Scaling width and height by positive factors a and b multiplies area by ab. Both factors must be nonzero to undo the deformation. If ab=1, area is preserved too.",
   [
    "영상 분류기의 학습용 고리 그림을 가로로 1.25배 늘립니다. 내부 넓이를 유지할 세로 배율은 얼마인가요? | A classifier’s training image of a loop is stretched horizontally by 1.25. What vertical factor preserves the enclosed area?",
    0.8,
    "",
    "두 배율의 곱을 1로 두세요. | Set the product of the factors to 1.",
    "1.25b=1에서 b=1/1.25=0.8입니다. | From 1.25b=1, b=1/1.25=0.8."
   ],
   [
    "열교환기 유로의 단면적은 40 cm²입니다. 가로 0.75배, 세로 1.2배로 변형한 뒤 단면적은 얼마인가요? | A heat exchanger passage has cross section 40 cm². What is its area after scaling width by 0.75 and height by 1.2?",
    36,
    "cm²",
    "두 배율을 먼저 곱하세요. | Multiply the scale factors first.",
    "넓이 배율은 0.75×1.2=0.9이므로 40×0.9=36 cm²입니다. | Area scales by 0.75×1.2=0.9, giving 40×0.9=36 cm²."
   ]
  ],
  [
   "이어 붙인 경로의 감김수 | Winding of joined paths",
   "같은 점에서 출발하는 두 닫힌 경로가 기준점을 지나지 않으면, 차례로 따라간 경로의 감김수는 둘의 합입니다. 경로를 거꾸로 따라가면 부호가 바뀝니다. | For two loops based at the same point and avoiding the reference point, traversing them in succession adds their winding numbers. Reversing a loop flips its sign.",
   [
    "AI가 추적한 두 닫힌 경로 A, B의 원점 기준 감김수는 2, −1입니다. 같은 출발점에서 A를 따른 뒤 B를 거꾸로 따르면 총 감김수는 얼마인가요? | Two AI-tracked loops A and B share a base point and wind 2 and −1 times about the origin. What is the winding of A followed by reversed B?",
    3,
    "",
    "B의 부호만 바꾸세요. | Change only the sign of B.",
    "2+(−(−1))=3입니다. | Reversal gives 2+(−(−1))=3."
   ],
   [
    "도선 주위를 닫힌 감지선이 반시계로 3바퀴, 시계로 5바퀴 감습니다. 반시계를 양으로 두면 순감김수는 얼마인가요? | A closed sensing loop winds around a conductor 3 turns counterclockwise and 5 clockwise. With counterclockwise positive, what is the net winding?",
    -2,
    "",
    "방향이 다른 바퀴는 서로 지워집니다. | Opposite turns cancel.",
    "3×1+5×(−1)=−2로 시계 방향 두 바퀴가 남습니다. | 3×1+5×(−1)=−2 leaves two clockwise turns."
   ]
  ],
  [
   "열린 공 두 개가 만나는 조건 | When two open balls meet",
   "평면에서 두 열린 공이 겹치려면 중심 거리가 두 반지름의 합보다 작아야 합니다. 정확히 맞닿는 한 점은 양쪽 경계에 있어 어느 쪽에도 속하지 않습니다. | In the plane two open balls overlap if the center distance is strictly less than the sum of their radii. A point of tangency lies on both boundaries and belongs to neither.",
   [
    "최근접 분류기의 두 원형 후보 영역은 열린 공입니다. 중심 거리가 9이고 한쪽 반지름이 4일 때 두 영역이 겹치도록 하는 다른 쪽 반지름의 최소 양의 정숫값은 얼마인가요? | Two candidate regions of a nearest-neighbor classifier are open disks with centers 9 apart. One radius is 4. What is the smallest positive integer radius for the other to overlap it?",
    6,
    "",
    "등호는 허용되지 않습니다. | Equality is excluded.",
    "4+r>9이므로 r>5이고 최소 정수는 6입니다. | Since 4+r>9, r>5. The least integer is 6."
   ],
   [
    "충전 코일 두 개의 허용 영역은 반지름 3 cm와 5 cm인 열린 원판입니다. 두 영역이 겹치는 중심 거리 중 가장 큰 정수 cm 값은 얼마인가요? | Two charging coils have allowable regions modeled by open disks of radii 3 and 5 cm. What is the largest integer center distance in cm allowing overlap?",
    7,
    "cm",
    "반지름 합보다 짧아야 합니다. | Stay below the sum of the radii.",
    "중심 거리는 3+5=8 cm 미만이므로 최대 정수는 7 cm입니다. | The distance must be below 3+5=8 cm, so the greatest integer is 7 cm."
   ]
  ],
  [
   "한 구간의 역상이 두 갈래일 때 | When an interval has a split preimage",
   "실수에서 f(x)=x²이면 양수 y에 대응하는 입력은 ±√y입니다. 양의 열린구간을 거꾸로 따라가면 양쪽에 떨어진 두 열린구간이 생겨도 연속성에 어긋나지 않습니다. | For f(x)=x² on the real line, each positive y has inputs ±√y. The preimage of an open interval of positive values can be two disjoint open intervals and still be open.",
   [
    "이상 탐지 모델의 점수는 x²입니다. 실수 입력 중 점수가 1 초과 9 미만인 구간들의 길이 합은 얼마인가요? | An anomaly detector scores real input x by x². What is the total length of input intervals with scores strictly between 1 and 9?",
    4,
    "",
    "음수 입력 구간도 포함하세요. | Include the negative inputs.",
    "역상은 (−3,−1)과 (1,3)입니다. 길이는 2+2=4입니다. | The intervals are (−3,−1) and (1,3), with length 2+2=4."
   ],
   [
    "저항 2 Ω에서 부호 있는 전류 I에 따른 손실은 P=2I² W입니다. 8 W 초과 50 W 미만인 전류 구간의 길이 합은 몇 A인가요? | For signed current I in a 2 Ω resistor the loss is P=2I² W. What total interval length in A gives a loss strictly between 8 and 50 W?",
    6,
    "A",
    "먼저 I²의 범위를 구하세요. | Find the range of I² first.",
    "4 < I² < 25이므로 (−5,−2)와 (2,5)를 얻습니다. 길이는 3+3=6 A입니다. | From 4 < I² < 25 the intervals are (−5,−2) and (2,5), totaling 3+3=6 A."
   ]
  ],
  [
   "손잡이 수를 알려 주는 오일러 지표 | Counting handles with Euler characteristic",
   "한 덩어리로 연결되고 안팎이 구별되는 닫힌 가향곡면은 손잡이가 g개이면 χ=2−2g입니다. 꼭짓점·모서리·면으로 χ를 센 뒤 식을 거꾸로 풀 수 있습니다. | A connected, closed, two-sided (orientable) surface with g handles has χ=2−2g. Count vertices, edges and faces to get χ, then solve for g.",
   [
    "AI가 복원한 연결된 닫힌 가향곡면에 꼭짓점 30개, 모서리 96개, 면 64개가 있습니다. 손잡이는 몇 개인가요? | An AI reconstruction of a connected closed orientable surface has 30 vertices, 96 edges and 64 faces. How many handles does it have?",
    2,
    "",
    "χ=V−E+F를 먼저 구하세요. | First compute χ=V−E+F.",
    "χ=30−96+64=−2입니다. g=(2−(−2))/2=2입니다. | χ=30−96+64=−2, so g=(2−(−2))/2=2."
   ],
   [
    "고리형 열저장 탱크의 표면은 손잡이 하나인 토러스입니다. 격자에 꼭짓점 40개와 모서리 120개가 있다면 면은 몇 개인가요? | The surface of a ring-shaped thermal tank is a torus with one handle. A mesh has 40 vertices and 120 edges. How many faces does it have?",
    80,
    "",
    "토러스에서는 χ=0입니다. | A torus has χ=0.",
    "χ=2−2×1=0이므로 40−120+F=0에서 F=80입니다. | χ=2−2×1=0, so 40−120+F=0 gives F=80."
   ]
  ],
  [
   "가운데를 잘랐을 때의 연결 성분 | Components after a center cut",
   "띠를 길이 방향의 중앙선을 따라 자른다고 상상하세요. 양끝을 붙일 때 두 반쪽이 서로 바뀌면 한 조각으로 이어지고, 같은 쪽끼리 붙으면 두 조각이 됩니다. | Imagine cutting a strip along its centerline. If the end join exchanges the two halves they remain one piece after cutting. If each half joins itself, two pieces result.",
   [
    "AI가 서로 떨어진 띠 세 개의 중앙선을 표시합니다. 띠들은 각각 반 바퀴씩 1, 2, 3회 비틀어 양끝을 붙였습니다. 중앙선을 따라 완전히 자르면 총 몇 조각인가요? | An AI segmenter marks centerlines of three separate bands joined after 1, 2 and 3 half-twists. How many pieces result from cutting fully along all centerlines?",
    4,
    "",
    "홀수 번 비틀면 양쪽이 바뀝니다. | An odd half-twist count exchanges sides.",
    "홀수 띠는 한 조각씩, 짝수 띠는 두 조각이라 1+2+1=4입니다. | Each odd band gives one piece and the even band two, totaling 1+2+1=4."
   ],
   [
    "태양열 흡수 띠 모형 5개 중 2개는 뫼비우스 띠이고 3개는 비틀지 않은 원통형 띠입니다. 각각 중앙선을 따라 길게 잘랐을 때 총 몇 조각인가요? | Of five separate solar absorber strip models, two are Möbius bands and three are untwisted cylindrical bands. How many pieces result from cutting each along its centerline?",
    8,
    "",
    "원통형 띠는 두 반쪽이 따로 이어집니다. | Each half of a cylindrical band joins itself.",
    "뫼비우스 띠는 한 조각씩 남아 2×1+3×2=8조각입니다. | Each Möbius band stays in one piece, giving 2×1+3×2=8 pieces."
   ]
  ]
 ]
};
