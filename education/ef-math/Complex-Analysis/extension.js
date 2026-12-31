const enrichment={
 "paper": [
  "When do complex-valued neural networks help? A study of representation, geometry, and optimization",
  "2026",
  "https://arxiv.org/abs/2605.27673",
  "합성 무선 신호를 비교한 사전 논문에서 위상 변조 신호만 분류할 때는 위상을 쓰는 모델이, 일부 진폭·위상 변조 과제에서는 크기를 쓰는 모델이 유리했습니다. 1·2강에서 크기가 같은 두 점의 위상을 바꿔 보세요. 어떤 표현이 유리한지는 과제와 학습 설정에 따라 달라집니다. | In this preprint on synthetic radio signals, phase-aware models fared well on phase-shift keying, while magnitude models did better on the quadrature amplitude modulation tasks tested. Compare equal-magnitude points with different phases in lessons 1 and 2. The advantage depends on task and training settings."
 ],
 "topics": [
  [
   "켤레복소수와 크기의 제곱 | Conjugates and squared magnitude",
   "켤레복소수는 허수부의 부호를 바꿉니다. z=a+bi와 그 켤레를 곱하면 허수부가 사라져 a²+b²이 남습니다. 오차나 전력 계산에 이 제곱값을 바로 쓸 수 있습니다. | Conjugation flips the imaginary part. Multiplying z=a+bi by its conjugate cancels the imaginary terms and leaves a²+b². This square is useful directly in errors and power calculations.",
   [
    "신경망이 복소 신호를 5+i로 예측했고 목표는 2−3i입니다. 차이에 그 켤레를 곱한 제곱 오차는 얼마인가요? | A neural network predicts 5+i for target 2−3i. What is the squared error obtained by multiplying the difference by its conjugate?",
    25,
    "",
    "두 신호를 먼저 빼세요. | Subtract the two signals first.",
    "차이는 3+4i입니다. (3+4i)(3−4i)=9+16=25입니다. | The difference is 3+4i. Its squared magnitude is (3+4i)(3−4i)=9+16=25."
   ],
   [
    "케이블 저항이 0.5 Ω이고 전류의 실효값 페이저는 6−2i A입니다. 저항 손실이 전류 크기의 제곱에 저항을 곱한 값이면 손실은 얼마인가요? | A cable of resistance 0.5 Ω carries RMS current phasor 6−2i A. Loss equals resistance times squared current magnitude. What is the loss?",
    20,
    "W",
    "실효값을 썼으므로 추가로 2로 나누지 않습니다. | With RMS phasors no extra division by 2 is needed.",
    "전류 크기의 제곱은 6²+(−2)²=40 A²입니다. 손실은 0.5×40=20 W입니다. | Squared current magnitude is 6²+(−2)²=40 A². The loss is 0.5×40=20 W."
   ]
  ],
  [
   "켤레를 곱해 위상 차만 남기기 | Extracting a phase difference",
   "두 복소수의 곱은 위상을 더합니다. 둘째 수의 켤레를 곱하면 위상 차가 남고 실수부는 두 크기의 곱에 위상 차의 코사인을 곱한 값입니다. | Multiplication adds angles. Conjugate the second number before multiplying to obtain the phase difference. The real part equals the product of magnitudes times the cosine of that difference.",
   [
    "AI가 두 신호 z=2∠80°, w=3∠20°의 유사도를 z와 w의 켤레를 곱한 실수부로 정합니다. 유사도는 얼마인가요? | An AI model scores signals z=2∠80° and w=3∠20° by the real part of z times the conjugate of w. Find the score.",
    3,
    "",
    "cos 60°=0.5입니다. | Use cos 60°=0.5.",
    "위상 차는 80°−20°=60°이므로 2×3×0.5=3입니다. | The phase difference is 80°−20°=60°, giving 2×3×0.5=3."
   ],
   [
    "단상 교류의 실효값 페이저가 V=100∠10° V, I=4∠−50° A입니다. V와 I의 켤레를 곱한 값의 실수부인 유효전력은 얼마인가요? | Single-phase RMS phasors are V=100∠10° V and I=4∠−50° A. What is the active power, the real part of V times the conjugate of I?",
    200,
    "W",
    "전류의 음의 위상을 빼세요. | Subtract the negative current angle.",
    "위상 차는 10°−(−50°)=60°입니다. 유효전력은 100×4×0.5=200 W입니다. | The phase difference is 10°−(−50°)=60°. Power is 100×4×0.5=200 W."
   ]
  ],
  [
   "작은 변화에서 버린 항 | The term omitted by linearization",
   "f(z)=z²이면 정확한 변화는 2zh+h²입니다. 복소미분을 쓰는 1차 근사는 2zh만 남겨 오차의 크기는 h의 크기를 제곱한 값입니다. | For f(z)=z² the exact change is 2zh+h². The derivative gives the linear approximation 2zh, so the error magnitude is the squared magnitude of h.",
   [
    "복소 신경망의 f(z)=z² 층에서 입력 변화가 h=0.3+0.4i입니다. 1차 근사 2zh가 빠뜨린 항의 크기는 얼마인가요? | A complex network layer f(z)=z² receives input change h=0.3+0.4i. What is the magnitude of the term omitted by 2zh?",
    0.25,
    "",
    "h²의 크기는 h의 크기의 제곱입니다. | The magnitude of h² is the squared magnitude of h.",
    "0.3²+0.4²=0.09+0.16=0.25입니다. | The error magnitude is 0.3²+0.4²=0.09+0.16=0.25."
   ],
   [
    "발전기 센서의 정규화 모형 f(z)=z²에서 z=2+i, 작은 변화는 h=0.1i입니다. 1차 근사한 출력 변화의 실수부는 얼마인가요? | A normalized generator sensor model uses f(z)=z². At z=2+i with h=0.1i, what is the real part of the first-order output change?",
    -0.2,
    "",
    "2zh를 전개할 때 i²=−1입니다. | Expand 2zh using i²=−1.",
    "2(2+i)×0.1i=0.4i−0.2이므로 실수부는 −0.2입니다. | 2(2+i)×0.1i=0.4i−0.2, giving real part −0.2."
   ]
  ],
  [
   "경로 대신 끝점으로 계산하기 | Integrating from endpoints",
   "원시함수 F가 경로 전체를 포함하는 영역에서 F′=f를 만족하면 ∫f(z)dz=F(끝)−F(시작)입니다. 예를 들어 2z의 원시함수는 z²입니다. | If a single antiderivative F satisfies F′=f on a domain containing the path, then ∫f(z)dz=F(end)−F(start). For example, 2z has antiderivative z².",
   [
    "복소 특징을 분석하는 AI가 1에서 2i까지 곡선을 따라 ∫2z dz를 계산합니다. 결과의 실수부는 얼마인가요? | An AI model analyzes a complex feature path from 1 to 2i using ∫2z dz. What is the real part of the integral?",
    -5,
    "",
    "끝점의 제곱에서 시작점의 제곱을 빼세요. | Subtract the squared start from the squared end.",
    "(2i)²−1²=−4−1=−5입니다. | The integral is (2i)²−1²=−4−1=−5."
   ],
   [
    "냉각판의 무차원 복소 좌표 z에서 온도 변화량을 ∫2z dz의 실수부에 1 K를 곱해 모형화합니다. i에서 3+i로 이동하면 온도 변화는 얼마인가요? | In dimensionless plate coordinates z, model the temperature change as the real part of ∫2z dz times 1 K. What is the change from i to 3+i?",
    9,
    "K",
    "원시함수는 z²입니다. | Use antiderivative z².",
    "(3+i)²−i²=9+6i입니다. 실수부에 1 K를 곱하면 9 K입니다. | (3+i)²−i²=9+6i. Multiplying the real part by 1 K gives 9 K."
   ]
  ],
  [
   "이전 값에 가까운 근 고르기 | Choosing the nearer square root",
   "0이 아닌 복소수의 두 제곱근은 서로 반대입니다. 연속 신호를 짧은 간격으로 추적할 때는 이전 근과 거리가 더 가까운 쪽을 택할 수 있습니다. 거리가 같으면 이 기준만으로는 결정할 수 없습니다. | The square roots of a nonzero complex number are opposites. For closely spaced samples of a continuous signal, one can choose the root nearer the previous value. A tie requires more information.",
   [
    "AI 위상 추적기의 이전 근은 2+i입니다. 다음 값 −3+4i의 두 근 1+2i와 −1−2i 중 가까운 근의 허수부는 얼마인가요? | An AI phase tracker previously chose 2+i. The next value −3+4i has roots 1+2i and −1−2i. What is the imaginary part of the nearer root?",
    2,
    "",
    "두 거리의 제곱을 비교하세요. | Compare squared distances.",
    "거리 제곱은 1²+1²=2와 3²+3²=18입니다. 가까운 1+2i의 허수부는 2입니다. | Squared distances are 1²+1²=2 and 3²+3²=18. The nearer root 1+2i has imaginary part 2."
   ],
   [
    "인버터의 위상 보정기 두 단이 같은 복소 이득을 씁니다. 전체 이득이 −4이면 한 단의 후보는 ±2i입니다. 직전 이득이 1−i일 때 더 가까운 후보의 허수부는 얼마인가요? | Two identical inverter phase stages have total gain −4. Each stage can use ±2i. If the previous gain was 1−i, what is the imaginary part of the closer choice?",
    -2,
    "",
    "1−i에서 위와 아래 후보까지의 거리를 비교하세요. | Compare distances from 1−i to both candidates.",
    "2i까지 거리 제곱은 1+9=10이고 −2i까지는 1+1=2입니다. 따라서 허수부는 −2입니다. | Squared distances to 2i and −2i are 1+9=10 and 1+1=2. Choose imaginary part −2."
   ]
  ],
  [
   "미분계수와 면적 배율 | Derivative and area scale",
   "코시–리만 식을 만족하는 매끄러운 함수의 미분 행렬은 [[a,−b],[b,a]]입니다. 작은 도형의 국소 면적 배율은 행렬식 a²+b²이며 길이 배율은 그 제곱근입니다. | For a smooth map satisfying the Cauchy–Riemann equations the derivative matrix is [[a,−b],[b,a]]. Its determinant a²+b² gives local area scaling. The length factor is the square root.",
   [
    "복소 신경망 층의 미분 행렬이 [[2,−3],[3,2]]입니다. 아주 작은 특징 영역의 국소 면적 배율은 얼마인가요? | A complex neural layer has derivative matrix [[2,−3],[3,2]]. What is its local area scale for a tiny feature region?",
    13,
    "",
    "행렬의 두 대각선 곱을 빼세요. | Subtract the off-diagonal product from the diagonal product.",
    "2×2−(−3)×3=4+9=13입니다. | The determinant is 2×2−(−3)×3=4+9=13."
   ],
   [
    "태양열 반사판의 평면 영상 보정이 선형이며 행렬은 [[0,−2],[2,0]]입니다. 보정 전 3 mm²인 영역은 보정 후 얼마인가요? | A solar reflector image uses linear calibration [[0,−2],[2,0]]. What area results from a region of 3 mm² before calibration?",
    12,
    "mm²",
    "길이가 두 배이면 면적 배율은 얼마인가요? | If lengths double, what happens to area?",
    "행렬식은 0²+2²=4이므로 면적은 3×4=12 mm²입니다. | The determinant is 0²+2²=4, giving area 3×4=12 mm²."
   ]
  ],
  [
   "첫 누락 항으로 상대오차 구하기 | Relative error from the first omitted term",
   "H=1/(1−z)를 Sₙ=1+z+⋯+zⁿ으로 근사하세요. (1−z)Sₙ=1−zⁿ⁺¹이므로 상대오차의 크기는 z의 크기를 n+1제곱한 값입니다. z의 크기가 1 미만이면 차수를 늘릴수록 줄어듭니다. | Approximate H=1/(1−z) by Sₙ=1+z+⋯+zⁿ. Since (1−z)Sₙ=1−zⁿ⁺¹, the relative error magnitude is the magnitude of z raised to n+1. It shrinks with degree when the magnitude is below 1.",
   [
    "AI 순환층의 이득 1/(1−z)를 1+z+z²로 근사합니다. z=0.5i일 때 상대오차는 몇 퍼센트인가요? | An AI recurrent layer approximates gain 1/(1−z) by 1+z+z². For z=0.5i, what is the percentage relative error?",
    12.5,
    "%",
    "빠진 첫 항은 z³입니다. | The first omitted term is z³.",
    "오차 비율은 0.5³=0.125입니다. 100을 곱하면 12.5%입니다. | The error ratio is 0.5³=0.125. Multiplying by 100 gives 12.5%."
   ],
   [
    "전력 필터의 이득 1/(1−z)를 0차부터 n차까지 더해 근사합니다. z의 크기가 0.5이면 상대오차를 10% 미만으로 만드는 최소 차수 n은 얼마인가요? | Approximate power filter gain 1/(1−z) by its series through degree n. For magnitude 0.5 of z, what least n gives relative error below 10%?",
    3,
    "",
    "0.5의 거듭제곱과 0.1을 비교하세요. | Compare powers of 0.5 with 0.1.",
    "n=2이면 0.5³=0.125이고 n=3이면 0.5⁴=0.0625이므로 최소 차수는 3입니다. | Degree 2 gives 0.5³=0.125. Degree 3 gives 0.5⁴=0.0625, so 3 is minimal."
   ]
  ],
  [
   "여러 극의 유수 더하기 | Summing residues at several poles",
   "경로와 그 내부에서 함수가 몇 개의 내부 극을 제외하고 해석적이라 합시다. 단순한 닫힌 경로를 반시계로 한 번 돌면 적분은 내부 유수 합의 2πi배입니다. 서로 반대인 유수는 상쇄됩니다. | For a meromorphic function with no poles on a simple closed contour, one counterclockwise traversal gives 2πi times the sum of residues inside. Opposite signs can cancel.",
   [
    "AI가 학습한 유리함수의 극은 0, 1, 4이고 유수는 각각 5, −2, 8입니다. 원점 중심 반지름 2인 원을 반시계로 한 번 돈 적분을 2πi로 나누면 얼마인가요? | A learned rational model has poles 0, 1 and 4 with residues 5, −2 and 8. Divide the integral around the radius-2 circle centered at 0 once counterclockwise by 2πi. What is the result?",
    3,
    "",
    "반지름보다 가까운 극만 고르세요. | Include poles strictly inside the radius.",
    "0과 1이 내부라 5+(−2)=3입니다. | Only 0 and 1 lie inside, giving 5+(−2)=3."
   ],
   [
    "본문의 열류 함수 f 대신 F=2πf를 씁니다. F의 반시계 경로 적분을 2πi로 나누면 내부 순발열률입니다. 내부 유수는 12, −4, 3 W이고 외부 유수는 9 W입니다. 순발열률은 얼마인가요? | Scale the heat flux function f in the lesson to F=2πf. Divide its counterclockwise contour integral by 2πi to get the net heat rate inside. Inside residues are 12, −4 and 3 W. One outside is 9 W. What is the net heat rate?",
    11,
    "W",
    "음의 유수는 열을 제거하는 항입니다. | A negative residue removes heat.",
    "외부 9 W는 제외합니다. 내부 합은 12−4+3=11 W입니다. | Exclude the outside 9 W. The inside sum is 12−4+3=11 W."
   ]
  ]
 ]
};
