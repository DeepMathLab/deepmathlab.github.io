const enrichment={
 "paper": [
  "The Shape of Addition: Geometric Structures of Arithmetic in Large Language Models",
  "2026",
  "https://proceedings.mlr.press/v306/wen26l.html",
  "여러 수를 더하는 언어 모델의 내부 표현에서 연구진은 자릿값과 받아올림에 관련된 패턴을 찾아 일부 오류를 바로잡았습니다. 1강에서 한 자리의 합을 10으로 나누면 몫은 받아올림, 나머지는 남길 숫자입니다. 덧셈 실험만으로 다른 연산의 정확도까지 알 수는 없습니다. | Researchers found digit and carry patterns in internal model representations during multi-operand addition and used them to correct some errors. In lesson 1, dividing a column sum by 10 gives the carry as quotient and the written digit as remainder. These addition tests do not establish accuracy on other operations."
 ],
 "topics": [
  [
   "나머지를 다음 묶음으로 넘기기 | Carrying leftovers into the next group",
   "두 묶음의 나머지를 합치면 새 묶음이 완성될 수 있습니다. 십진 덧셈도 한 자리의 합을 10으로 나누어 몫은 왼쪽으로 보내고 나머지는 그 자리에 씁니다. | Combining two remainders can complete another group. In decimal addition, divide a column sum by 10. Carry the quotient left and write the remainder in place.",
   [
    "AI 수학 튜터가 48+37+26의 일의 자리를 확인합니다. 십의 자리로 올려야 할 수는 얼마인가요? | An AI tutor checks the units column of 48+37+26. What number should carry into the tens column?",
    2,
    "",
    "일의 자리 숫자만 더하세요. | Add only the units digits.",
    "8+7+6=21=10×2+1입니다. 1을 남기고 2를 올립니다. | 8+7+6=21=10×2+1. Write 1 and carry 2."
   ],
   [
    "계량기에서 펄스 8개가 1 Wh입니다. 어제 남은 펄스 6개에 오늘 29개가 더 들어왔습니다. 완성된 Wh를 모두 기록한 뒤 남는 펄스는 몇 개인가요? | A meter records 1 Wh for every 8 pulses. It carries over 6 pulses and receives 29 more. How many remain after recording all complete Wh?",
    3,
    "",
    "먼저 어제와 오늘 펄스를 합치세요. | Combine the old and new pulses first.",
    "6+29=35=8×4+3이므로 4 Wh를 기록하고 3개가 남습니다. | 6+29=35=8×4+3. Record 4 Wh and retain 3 pulses."
   ]
  ],
  [
   "가로와 세로의 순서를 구별하기 | Distinguishing width from height",
   "배열을 돌린 결과도 따로 세면 한 변의 길이 d를 고를 때마다 다른 변은 N/d로 정해집니다. 소수 개의 칸은 한 줄 또는 한 열로만 배열할 수 있습니다. | If rotations count separately, choosing a side d fixes the other side as N/d. A prime number of cells permits just a single row or a single column.",
   [
    "영상 모델이 패치 18개를 직사각형으로 배열합니다. 한 줄과 한 열은 제외하고 가로와 세로가 바뀌면 다르게 셉니다. 가능한 모양은 몇 개인가요? | A vision model arranges 18 patches in a rectangle. Exclude single rows and columns and distinguish swapped dimensions. How many shapes are possible?",
    4,
    "",
    "두 변이 모두 2 이상인 약수 쌍을 찾으세요. | Use factor pairs with both sides at least 2.",
    "18=2×9=3×6입니다. 각 쌍을 뒤집을 수 있어 2×2=4가지입니다. | 18=2×9=3×6. Both pairs can be reversed, giving 2×2=4 shapes."
   ],
   [
    "집열판 17장을 모두 써서 두 변이 각각 2장 이상인 직사각형을 만들려고 합니다. 최소 몇 장을 더 사야 하나요? | Use all 17 collectors in a rectangle at least two collectors wide and two high. What is the minimum number of additional collectors needed?",
    1,
    "",
    "17은 소수입니다. 바로 다음 수를 살펴보세요. | 17 is prime. Try the next integer.",
    "17장으로는 한 줄만 가능하지만 18=3×6이므로 18−17=1장만 더 필요합니다. | Only a strip is possible at 17. Since 18=3×6, buying 18−17=1 suffices."
   ]
  ],
  [
   "같은 비율로 나눌 수 있는 최대 묶음 수 | Most groups with identical composition",
   "두 종류를 남김없이 같은 구성으로 나누려면 그룹 수가 두 수의 공약수여야 합니다. 최대공약수만큼 그룹을 만들면 각 그룹의 두 수는 더 줄일 수 없는 비율을 이룹니다. | For identical groups without leftovers, the group count must divide both totals. Using the greatest common divisor gives each group the simplest whole-number ratio.",
   [
    "학습 이미지 중 정상 24개와 이상 16개를 모두 써서 구성이 같은 미니배치를 최대한 많이 만듭니다. 한 배치에 이미지가 총 몇 개인가요? | Split all 24 normal and 16 anomalous training images into as many identical-composition mini-batches as possible. How many images go in each batch?",
    5,
    "",
    "배치 수와 배치당 이미지 수를 구별하세요. | Distinguish the batch count from images per batch.",
    "최대공약수는 8이므로 한 배치에는 24/8+16/8=3+2=5개가 들어갑니다. | The GCD is 8, so each batch has 24/8+16/8=3+2=5 images."
   ],
   [
    "태양광 실습 키트에 모듈 30개, 센서 18개, 표시기 12개를 전부 나눠 넣습니다. 구성이 똑같은 키트는 최대 몇 세트인가요? | Distribute all 30 solar modules, 18 sensors and 12 displays among identical teaching kits. What is the maximum kit count?",
    6,
    "",
    "세 수를 모두 나누는 수를 찾으세요. | Look for a divisor of all three counts.",
    "30=6×5, 18=6×3, 12=6×2입니다. 5, 3, 2는 공약수가 1뿐이므로 최대 6세트입니다. | 30=6×5, 18=6×3 and 12=6×2. Only 1 divides 5, 3 and 2 together, so 6 is maximal."
   ]
  ],
  [
   "한 기간에 동시 사건 세기 | Counting coincidences in a time window",
   "함께 시작하는 두 주기 사건은 최소공배수 L마다 겹칩니다. 시작 시각 0을 빼고 종료 시각 T를 포함하면 겹치는 횟수는 T를 L로 나눈 정수 몫입니다. | Two periodic events starting together recur jointly every L units, where L is the LCM. Excluding time 0 and including T, the count is the integer quotient of T by L.",
   [
    "학습 중 6단계마다 평가하고 8단계마다 저장합니다. 0단계에서 함께 시작한 뒤 1~100단계에서 두 작업을 함께 하는 횟수는 몇 번인가요? | A training run evaluates every 6 steps and saves every 8. Both begin at step 0. How many coincidences occur in steps 1 through 100?",
    4,
    "",
    "6과 8의 첫 양의 공배수를 찾으세요. | Find the first positive common multiple of 6 and 8.",
    "최소공배수는 24입니다. 100=24×4+4이므로 4번입니다. | The LCM is 24. Since 100=24×4+4, there are 4 coincidences."
   ],
   [
    "발전량계와 풍속계가 0초에 함께 기록을 시작해 각각 10초와 15초마다 기록합니다. 시작과 끝을 모두 포함해 0초부터 120초까지 함께 기록하는 시각은 몇 개인가요? | Power and wind meters log every 10 and 15 seconds starting together. How many joint readings occur from 0 through 120 seconds, including both endpoints?",
    5,
    "",
    "0초의 기록도 한 번 셉니다. | Include the reading at zero.",
    "공통 주기는 30초입니다. 120/30+1=5번이며 마지막은 120초입니다. | The shared period is 30 s. There are 120/30+1=5 readings, the last at 120 s."
   ]
  ],
  [
   "조건을 만족하는 약수만 세기 | Counting only eligible divisors",
   "N=2ᵃ×3ᵇ의 약수 중 4의 배수라면 2의 지수가 적어도 2입니다. 지수의 선택 범위를 먼저 좁힌 다음 두 소수의 선택 수를 곱합니다. | For a divisor of N=2ᵃ×3ᵇ to be a multiple of 4, its exponent of 2 must be at least 2. Restrict the exponent choices before multiplying their counts.",
   [
    "특징 채널 72=2³×3²개를 남김없이 같은 크기로 묶습니다. 그룹 크기가 4의 배수여야 할 때 가능한 크기는 몇 가지인가요? | Group 72=2³×3² feature channels evenly. How many group sizes divide 72 and are multiples of 4?",
    6,
    "",
    "2의 지수는 2 또는 3입니다. | The exponent of 2 is 2 or 3.",
    "2의 지수는 2가지, 3의 지수는 0, 1, 2의 3가지이므로 2×3=6가지입니다. | There are 2 choices for the exponent of 2 and 3 for that of 3, giving 2×3=6."
   ],
   [
    "전력량계 108=2²×3³개를 같은 크기의 묶음으로 나눕니다. 묶음당 계량기 수가 홀수이면서 3의 배수라면 가능한 크기는 몇 가지인가요? | Divide 108=2²×3³ energy meters into equal groups. How many possible group sizes are odd multiples of 3?",
    3,
    "",
    "홀수이면 2의 지수는 0입니다. | Odd sizes have exponent 0 for 2.",
    "2의 지수는 0, 3의 지수는 1, 2, 3입니다. 1×3=3가지로 크기는 3, 9, 27입니다. | Use exponent 0 for 2 and 1, 2 or 3 for 3. The 1×3=3 sizes are 3, 9 and 27."
   ]
  ],
  [
   "정사각형의 테두리 넓이 | Area of a square border",
   "한 변에 n칸인 정사각형 사방에 한 줄을 붙이면 한 변이 n+2칸입니다. 새 칸 수는 연속한 두 홀수의 합 (2n+1)+(2n+3)=4n+4입니다. | A one-cell border on every side grows an n by n square to side n+2. The new cells count as two successive odd numbers, (2n+1)+(2n+3)=4n+4.",
   [
    "합성곱 신경망이 7×7 영상의 네 변에 한 칸씩 패딩합니다. 모서리까지 포함해 새 픽셀은 몇 개인가요? | A convolutional network adds one pixel of padding on all sides of a 7×7 image. How many pixels are added including corners?",
    32,
    "",
    "새 정사각형의 한 변은 9입니다. | The padded square has side 9.",
    "9²−7²=81−49=32개로 15+17과 같습니다. | 9²−7²=81−49=32, equal to 15+17."
   ],
   [
    "정사각형 5×5 발열 소자 배열 사방에 한 줄씩 더합니다. 새 소자마다 2 W를 쓴다면 전력은 몇 W 증가하나요? | Add a one-element border around a 5×5 square heater array. If each new element draws 2 W, what is the increase in power?",
    48,
    "W",
    "바깥 정사각형에서 안쪽을 빼세요. | Subtract the inner square from the outer one.",
    "7²−5²=24개가 늘어 24×2=48 W 증가합니다. | The new 7²−5²=24 elements add 24×2=48 W."
   ]
  ],
  [
   "처음 만난 뒤의 기록 | Records after the first coincidence",
   "시작 시각이 달라도 두 신호가 한 번 만났다면 그 뒤로는 두 주기의 최소공배수만큼 지나야 다시 만납니다. 첫 만남 이전에는 이 간격만으로 만남을 확정할 수 없습니다. | Once two offset signals coincide, their next meeting comes one LCM later. The spacing alone cannot tell you whether a first meeting exists.",
   [
    "학습 로그는 1단계부터 4단계마다, 검증은 3단계부터 6단계마다 실행합니다. 두 작업이 처음 겹치는 단계는 9입니다. 세 번째로 겹치는 단계는 얼마인가요? | Logging starts at step 1 every 4 steps. Validation starts at 3 every 6 steps. Their first overlap is step 9. At which step is their third overlap?",
    33,
    "",
    "첫 만남에서 공통 주기 두 번을 더하세요. | Add two common periods to the first meeting.",
    "공통 주기는 12이므로 9+2×12=33단계입니다. | The common period is 12, giving step 9+2×12=33."
   ],
   [
    "일사량계가 2분부터 5분마다, 온도계가 4분부터 3분마다 기록합니다. 첫 동시 기록은 7분입니다. 40분까지 마지막으로 함께 기록하는 시각은 몇 분인가요? | Solar irradiance logs start at minute 2 every 5 minutes. Temperature logs start at minute 4 every 3 minutes. The first joint reading is at 7. What is the last joint minute through 40?",
    37,
    "min",
    "7분부터 15분 간격으로 세세요. | Count in steps of 15 from minute 7.",
    "7+2×15=37분입니다. 다음은 52분이므로 범위를 벗어납니다. | 7+2×15=37 min. The next time, 52 min, is outside the window."
   ]
  ],
  [
   "총개수가 정해진 조합 | Combinations with a fixed total count",
   "모두 작은 단위라고 가정해 기준 합을 구합니다. 큰 단위로 하나 바꿀 때마다 두 단위의 차만큼 합이 커집니다. 필요한 교체 수가 전체 개수 이내의 음이 아닌 정수인지 확인합니다. | Start with every item at the smaller size. Each replacement by a larger item adds the size difference. Check that the replacement count is a nonnegative integer no larger than the total count.",
   [
    "AI 학습 묶음 10개에 표본이 각각 4개 또는 7개 들어 있습니다. 총 58개라면 표본 7개짜리 묶음은 몇 개인가요? | Ten AI training batches contain either 4 or 7 samples each. If there are 58 samples, how many batches have 7?",
    6,
    "",
    "모든 묶음이 4개짜리라면 총 40개입니다. | All small batches would total 40 samples.",
    "한 묶음을 바꾸면 7−4=3개 늘어 (58−40)/3=6묶음입니다. | A switch adds 7−4=3 samples, so (58−40)/3=6 batches."
   ],
   [
    "시험용 조명 12개는 각각 5 W 또는 9 W입니다. 모두 켜서 80 W를 쓸 때 5 W 조명은 몇 개인가요? | Twelve test lamps draw either 5 or 9 W each. With all on, total power is 80 W. How many are 5 W lamps?",
    7,
    "",
    "9 W 조명 수를 먼저 구하세요. | Count the 9 W lamps first.",
    "9 W 조명은 (80−12×5)/(9−5)=5개입니다. 5 W 조명은 12−5=7개입니다. | There are (80−12×5)/(9−5)=5 larger lamps, leaving 12−5=7 at 5 W."
   ]
  ]
 ]
};
