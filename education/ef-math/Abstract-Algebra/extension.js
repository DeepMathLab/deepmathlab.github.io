const enrichment={
 "paper": [
  "Any-Subgroup Equivariant Networks via Symmetry Breaking",
  "2026",
  "https://proceedings.mlr.press/v322/goel26a.html",
  "ASEN 연구진은 보조 입력을 바꿔 하나의 신경망이 여러 순열 부분군에 맞춰 출력도 함께 바꾸게 했습니다. 3·6강의 순열 중 어떤 것들이 보조 표지를 그대로 두는지 찾아보세요. 그래프와 수열 과제에서 장점을 보였지만, 원하는 대칭을 정하는 데 근사법도 사용했습니다. | ASEN used an auxiliary input to make one network transform its outputs consistently under different permutation subgroups. In lessons 3 and 6, test which permutations preserve an auxiliary label. Results favored the method on the graph and sequence tasks studied, with approximations used to select symmetries."
 ],
 "topics": [
  [
   "두 회전을 한 번에 되돌리기 | Undoing a pair of rotations",
   "회전 두 개를 차례로 적용한 뒤에는 마지막 회전부터 거꾸로 풉니다. 한 중심 주위의 회전은 각도를 더한 뒤 부호를 바꿔도 됩니다. 온전한 한 바퀴는 같은 위치를 줍니다. | To undo two successive rotations, reverse the last one first. For rotations about one center, you can also negate their summed angles. Adding a full turn preserves the result.",
   [
    "학습 영상에 중심 기준 반시계 90°와 180° 회전을 차례로 적용했습니다. 원래대로 돌릴 최소 음이 아닌 반시계 각도는 몇 도인가요? | A training image is rotated counterclockwise by 90° then 180° about its center. What least nonnegative counterclockwise angle restores it?",
    90,
    "°",
    "합을 한 바퀴에서 빼세요. | Subtract the total from a full turn.",
    "90°+180°=270°입니다. 360°−270°=90°를 더합니다. | The total is 90°+180°=270°. Add 360°−270°=90°."
   ],
   [
    "태양광 검사대가 같은 축에서 시계로 120°, 반시계로 30° 돌았습니다. 15°씩 반시계로만 움직여 처음 방향으로 돌아가려면 최소 몇 번 움직여야 하나요? | A solar tester turns 120° clockwise and 30° counterclockwise on one axis. How many 15° counterclockwise steps are needed at minimum to restore the heading?",
    6,
    "",
    "두 회전의 방향을 부호로 나타내세요. | Give opposite turns opposite signs.",
    "순회전은 −120°+30°=−90°입니다. 90/15=6번이면 됩니다. | Net rotation is −120°+30°=−90°. It takes 90/15=6 steps."
   ]
  ],
  [
   "반사 사이에 넣은 회전 | A rotation between reflections",
   "가로축 반사 F를 하고 반시계 90° 회전 R을 한 뒤 다시 F를 하면 시계 90° 회전과 같습니다. F가 방향을 뒤집어 FRF=R⁻¹이 됩니다. | Reflect across the horizontal axis with F, rotate 90° counterclockwise with R and reflect again. Reflection reverses orientation, so FRF=R⁻¹ is a clockwise quarter-turn.",
   [
    "영상 신경망의 특징점 (2,5)에 가로축 반사, 반시계 90° 회전, 가로축 반사를 차례로 적용합니다. 최종 x좌표는 얼마인가요? | Apply horizontal-axis reflection, a 90° counterclockwise rotation and another horizontal-axis reflection to a network feature at (2,5). What is its final x-coordinate?",
    5,
    "",
    "회전은 (x,y)를 (−y,x)로 보냅니다. | Rotation sends (x,y) to (−y,x).",
    "(2,5)→(2,−5)→(5,2)→(5,−2)이므로 x=5입니다. | (2,5)→(2,−5)→(5,2)→(5,−2), so x=5."
   ],
   [
    "풍력 날개 열화상의 점 (4,−3) mm를 가로축에 반사하고 반시계 90° 돌린 뒤 다시 가로축에 반사합니다. 처음 점과 최종 점 사이 거리의 제곱은 얼마인가요? | Reflect a turbine thermogram point (4,−3) mm across the horizontal axis, rotate 90° counterclockwise and reflect across that axis again. What is the squared distance from the starting point?",
    50,
    "mm²",
    "합성은 시계 90° 회전입니다. 두 좌표의 변화량을 각각 제곱해 더하세요. | The composition is a 90° clockwise turn. Add the squares of the two coordinate changes.",
    "최종 점은 (−3,−4) mm입니다. 거리 제곱은 (−3−4)²+(−4+3)²=49+1=50 mm²입니다. | The final point is (−3,−4) mm. Squared distance is (−3−4)²+(−4+3)²=49+1=50 mm²."
   ]
  ],
  [
   "따로 도는 순환이 함께 돌아올 때 | When disjoint cycles return together",
   "겹치지 않는 순환은 각자 한 바퀴를 도는 데 필요한 반복 수가 다를 수 있습니다. 모든 위치가 동시에 돌아오는 첫 양의 반복 수는 순환 길이들의 최소공배수입니다. | Disjoint cycles may take different numbers of steps to return. The first positive step restoring every position is the least common multiple of the cycle lengths.",
   [
    "AI의 특징 채널 재배열이 (1 2 3)(4 5)입니다. 모든 채널이 제자리로 돌아가는 최소 양의 반복 수는 얼마인가요? | An AI channel shuffle uses (1 2 3)(4 5). What is the first positive repetition count restoring all channels?",
    6,
    "",
    "두 순환의 길이는 3과 2입니다. | The cycles have lengths 3 and 2.",
    "3×2=6이고 3과 2의 더 작은 양의 공배수는 없습니다. | 3×2=6 is the smallest positive multiple of both 3 and 2."
   ],
   [
    "축전지 시험 순서를 하루마다 바꿉니다. 별개인 두 그룹은 각각 길이 4, 6인 순환을 하루 한 칸씩 따릅니다. 모든 위치가 처음으로 복원되려면 며칠이 걸리나요? | A battery test schedule advances one step daily in separate cycles of length 4 and 6. After how many days do all positions first return?",
    12,
    "d",
    "4의 배수 중 6으로도 나누어지는 수를 찾으세요. | Find the first positive multiple of 4 divisible by 6.",
    "4×3=6×2=12이므로 12일입니다. | The first match is 4×3=6×2=12 days."
   ]
  ],
  [
   "다항식의 한 계수만 구하기 | Extracting one product coefficient",
   "zᵏ의 계수에는 두 지수의 합이 k인 항만 기여합니다. 각 항의 지수가 지연 시간을 뜻하면 같은 시각에 도착하는 여러 경로의 기여를 더하는 셈입니다. | Only pairs of powers whose exponents sum to k contribute to zᵏ. When exponents encode delays, this adds contributions of paths arriving at the same time.",
   [
    "AI 시계열 모델의 두 선형 필터가 (1+2z+3z²)와 (2+z)입니다. 연속 적용한 곱에서 z²의 계수는 얼마인가요? | An AI time-series model cascades filters (1+2z+3z²) and (2+z). What is the coefficient of z² in the product?",
    8,
    "",
    "지수 쌍 (2,0)과 (1,1)을 확인하세요. | Use exponent pairs (2,0) and (1,1).",
    "3×2+2×1=6+2=8입니다. | The coefficient is 3×2+2×1=6+2=8."
   ],
   [
    "두 시점에 투입한 열량은 (4+6z) kWh이고 전달 비율은 0.5+0.3z+0.2z²입니다. z는 한 칸 지연입니다. 곱의 z² 시점에 도착한 열량은 얼마인가요? | Heat inputs are (4+6z) kWh and delivery fractions are 0.5+0.3z+0.2z², with z a one-step delay. How much heat arrives at step 2, the z² coefficient of the product?",
    2.6,
    "kWh",
    "처음 투입량의 두 칸 지연과 다음 투입량의 한 칸 지연을 더하세요. | Add the two-step delay of the first input and one-step delay of the second.",
    "4×0.2+6×0.3=0.8+1.8=2.6 kWh입니다. | Delivered heat is 4×0.2+6×0.3=0.8+1.8=2.6 kWh."
   ]
  ],
  [
   "반례가 되는 순서쌍 세기 | Counting ordered counterexamples",
   "유한집합 S에서 닫힘을 확인하려면 순서쌍마다 연산 결과가 S에 들어가는지 봅니다. 결과가 벗어나는 쌍이 하나라도 있으면 닫혀 있지 않습니다. 같은 원소를 두 번 고를 수도 있습니다. | For a finite set S, check whether each ordered pair produces a value in S. One escape disproves closure. Both inputs can be the same element.",
   [
    "양자화 신경망의 값 집합 S={−1,0,1}에서 보통 덧셈을 합니다. 합이 S를 벗어나는 순서쌍은 몇 개인가요? | A quantized network uses S={−1,0,1}. Under ordinary addition, how many ordered pairs have sums outside S?",
    2,
    "",
    "같은 부호의 두 끝값을 시험하세요. | Try each extreme added to itself.",
    "−1+(−1)=−2와 1+1=2만 벗어나므로 2쌍입니다. | Only −1+(−1)=−2 and 1+1=2 escape, giving 2 pairs."
   ],
   [
    "전력 모형에서 두 부하가 각각 0, 2, 4 kW 중 하나를 선택합니다. 합이 허용 집합 {0,2,4} kW를 벗어나는 순서쌍은 몇 개인가요? | Two loads each select 0, 2 or 4 kW. How many ordered pairs have total power outside {0,2,4} kW?",
    3,
    "",
    "(2,4)와 (4,2)는 서로 다릅니다. | Count (2,4) and (4,2) separately.",
    "2+4=6, 4+2=6, 4+4=8이므로 3쌍입니다. | The sums 2+4=6, 4+2=6 and 4+4=8 give 3 pairs."
   ]
  ],
  [
   "반복 이동이 나누는 자리 묶음 | Position groups under repeated shifts",
   "원형으로 놓인 n개 자리에서 고정 칸 수만큼 반복 이동해 m번 만에 처음 돌아오면 한 출발점에서 방문하는 자리는 m개입니다. 서로 겹치지 않는 자리 묶음은 n/m개입니다. | On a ring of n positions, suppose a fixed shift first returns after m steps. Each start reaches m positions. The ring splits into n/m disjoint groups.",
   [
    "회전 영상 모델은 12개 방향 중 매번 4칸씩 이동한 자료를 묶습니다. 모든 방향을 덮으려면 서로 다른 묶음이 몇 개 필요한가요? | A rotation model groups 12 orientations by repeated shifts of 4 positions. How many distinct groups cover all orientations?",
    4,
    "",
    "0에서 출발해 다시 0으로 올 때까지 세세요. | Count the positions reached before returning to 0.",
    "0→4→8→0이므로 한 묶음은 3개입니다. 12/3=4묶음입니다. | The path 0→4→8→0 visits 3 positions. There are 12/3=4 groups."
   ],
   [
    "열저장 시험대의 15개 자리를 원으로 배치하고 매번 6칸씩 옮깁니다. 모든 자리를 검사하려면 출발점을 최소 몇 개 골라야 하나요? | A thermal-storage test carousel has 15 positions. Each shift advances 6. How many starting positions are needed at minimum to inspect every position?",
    3,
    "",
    "한 출발점의 반복 방문 수를 먼저 구하세요. | Count distinct visits from one start first.",
    "0→6→12→3→9→0으로 5곳을 봅니다. 15/5=3개 출발점이 필요합니다. | The path 0→6→12→3→9→0 visits 5 positions. It takes 15/5=3 starts."
   ]
  ],
  [
   "같은 출력으로 가는 입력 수 | Counting inputs with the same output",
   "유한군의 준동형에서 실제로 나오는 각 출력은 핵과 같은 수의 입력을 가집니다. 그 출력의 입력 하나에 핵의 원소를 하나씩 곱하면 가능한 입력을 모두 얻습니다. | For a finite group homomorphism, each attained output has as many inputs as the kernel has elements. Multiply one input by every kernel element to obtain all inputs for that output.",
   [
    "AI 방향 부호기가 회전군의 12개 원소를 준동형으로 3개의 서로 다른 출력에 보냅니다. 한 출력에 대응하는 회전은 몇 개인가요? | An AI orientation encoder maps a rotation group of 12 elements homomorphically onto 3 distinct outputs. How many rotations give each output?",
    4,
    "",
    "출력별 입력 수는 모두 같습니다. | Every output has equally many inputs.",
    "12개를 3묶음으로 나누면 12/3=4개입니다. | Splitting 12 elements into 3 equal groups gives 12/3=4."
   ],
   [
    "회전식 일사 센서의 방향 16개가 군을 이룹니다. 표시값을 정하는 준동형의 핵에는 방향 2개가 있습니다. 구별되는 표시값은 몇 개인가요? | The 16 orientations of a solar sensor form a group. Its display homomorphism has a kernel of size 2. How many distinct readings are possible?",
    8,
    "",
    "한 표시값마다 방향 두 개가 대응합니다. | Each reading corresponds to two orientations.",
    "16/2=8개 표시값이 나옵니다. | The image has 16/2=8 readings."
   ]
  ],
  [
   "다항식 전체에서 공통 인수 없애기 | Cancelling a common polynomial factor",
   "실수 계수 다항식의 항등식 AB=AC에서 A가 영다항식이 아니면 B=C입니다. A가 0이 되는 한 점만 대입해서는 이 결론을 낼 수 없습니다. | In a polynomial identity AB=AC over the reals, a nonzero polynomial A can be cancelled to give B=C. Evaluating only at one root of A cannot justify the conclusion.",
   [
    "AI 필터 두 개가 모든 실수 z에서 (1−z)(2+az)=(1−z)(2+8z−2z)를 만족합니다. a는 얼마인가요? | Two AI filters satisfy (1−z)(2+az)=(1−z)(2+8z−2z) for every real z. What is a?",
    6,
    "",
    "1−z는 영다항식이 아닙니다. | The factor 1−z is a nonzero polynomial.",
    "공통 인수를 없애면 2+az=2+(8−2)z입니다. 계수를 비교하면 a=8−2=6입니다. | Cancel to get 2+az=2+(8−2)z. Comparing coefficients gives a=8−2=6."
   ],
   [
    "전압 V=(2+t) V에서 병렬 전류가 (1+at) A와 (3−2t) A입니다. 무차원 시간 t가 0≤t≤1인 모든 순간에 총전력이 (2+t)(4+3t) W가 되려면 a는 얼마인가요? | At voltage (2+t) V, parallel currents are (1+at) A and (3−2t) A. What a gives total power (2+t)(4+3t) W at every dimensionless time t from 0 to 1?",
    5,
    "",
    "전류를 더하고 공통 전압 인수를 없애세요. | Sum the currents and cancel the common voltage polynomial.",
    "합성 전류는 4+(a−2)t입니다. t=1일 때 전압을 양변에서 약분하면 a−2=3이므로 a=3+2=5입니다. | Current is 4+(a−2)t. Cancel the voltage at t=1, so a−2=3 gives a=3+2=5."
   ]
  ]
 ]
};
