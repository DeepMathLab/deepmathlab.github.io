const enrichment={
 "paper": [
  "Learning to Solve Related Linear Systems",
  "2025",
  "https://proceedings.mlr.press/v271/hegde25a.html",
  "Hegde와 Cockayne은 이미 푼 연립방정식에서 다음 해의 평균과 공분산을 추정해 공액기울기법의 초깃값과 전처리에 활용했습니다. 하이퍼파라미터 최적화 예제에서 이점을 보였지만 다른 행렬에서는 학습 비용을 포함한 총시간을 다시 비교해야 합니다. | Hegde and Cockayne estimated a solution mean and covariance from related solved systems to initialize and precondition conjugate gradients. Their hyperparameter optimization example showed benefits. For other matrices, compare total time including the cost of learning."
 ],
 "topics": [
  [
   "소거 뒤 남은 식이 0이라면 | When elimination leaves a zero row",
   "두 식의 왼쪽이 서로 배수이면 소거 뒤 왼쪽이 0입니다. 오른쪽도 0이면 같은 조건이 반복됩니다. 오른쪽이 0이 아니면 두 식을 동시에 만족시킬 수 없습니다. | If the left sides are proportional, elimination leaves zero on the left. Zero on the right means a repeated constraint. A nonzero right side rules out an exact simultaneous solution.",
   [
    "AI 보정식 a+2b=5와 3a+6b=17에서 둘째 식에서 첫 식의 3배를 빼면 오른쪽에 어떤 수가 남나요? | AI calibration gives a+2b=5 and 3a+6b=17. What right side remains after subtracting three times the first equation from the second?",
    2,
    "",
    "우변에도 같은 소거를 합니다. | Apply the same elimination to the right side.",
    "17−3×5=2입니다. 0=2가 되어 두 조건을 동시에 맞출 수 없습니다. | 17−3×5=2. The equation 0=2 rules out a simultaneous fit."
   ],
   [
    "두 발전 출력 p,q(kW)가 p+q=7과 4p+4q=b를 만족합니다. 두 식이 서로 모순되지 않으려면 b는 몇 kW여야 하나요? | Generator outputs p,q in kW satisfy p+q=7 and 4p+4q=b. What b in kW makes the equations consistent?",
    28,
    "kW",
    "첫 식에 4를 곱하세요. | Multiply the first equation by 4.",
    "b−4×7=0이므로 b=28 kW입니다. 이 두 식만으로 각 출력은 정해지지 않습니다. | b−4×7=0 gives b=28 kW. These equations leave the individual outputs undetermined."
   ]
  ],
  [
   "행의 크기를 고려한 피벗 | Scaled partial pivoting",
   "각 행에서 계수의 최대 절댓값을 행의 척도로 삼습니다. 첫 열 후보의 절댓값을 그 행의 척도로 나눈 비가 가장 큰 행을 고르면 행마다 단위가 달라도 비교할 수 있습니다. | Use each row’s largest absolute coefficient as its scale. Divide each first-column candidate’s magnitude by its row scale and choose the largest ratio. Rescaling an entire row leaves this comparison unchanged.",
   [
    "AI 가중치 보정의 계수행이 (8,80), (3,5)입니다. 척도 부분 피벗법으로 고른 첫 피벗의 원래 값은? | Weight calibration gives rows (8,80) and (3,5). What original pivot value does scaled partial pivoting choose first?",
    3,
    "",
    "행마다 따로 비율을 계산합니다. | Compute a separate ratio for each row.",
    "8/80=0.1보다 3/5=0.6이 커서 두 번째 행의 3을 고릅니다. | Since 3/5=0.6 exceeds 8/80=0.1, choose 3 from row two."
   ],
   [
    "전력계 방정식의 어느 계수행이 (−2,8)입니다. 단위를 바꾸며 행 전체를 100배 하면 첫 열의 척도 피벗 비는? | A meter equation has coefficients (−2,8). After multiplying the entire row by 100 for a unit conversion, what is its scaled first-column pivot ratio?",
    0.25,
    "",
    "분자와 분모에 같은 배수가 붙습니다. | Both numerator and denominator scale equally.",
    "새 행은 (−200,800)입니다. 절댓값 비는 200/800=0.25입니다. | The new row is (−200,800). Its magnitude ratio is 200/800=0.25."
   ]
  ],
  [
   "입력의 변화량만 다시 풀기 | Solving only for the increment",
   "계수행렬 A가 같으면 AΔx=Δb입니다. 이미 A=LU로 분해했다면 Lz=Δb와 UΔx=z를 차례로 풀고 기존 해에 변화량을 더합니다. | With fixed A, the changes satisfy AΔx=Δb. Reuse A=LU by solving Lz=Δb followed by UΔx=z. Add the increment to the old solution.",
   [
    "AI 회귀식에서 L의 두 행은 (1,0), (2,1), U의 두 행은 (2,1), (0,3)입니다. 우변이 (1,8)만큼 변하면 두 번째 가중치의 변화량은? | In AI regression, L has rows (1,0),(2,1), and U has rows (2,1),(0,3). For a right-side change (1,8), what is the second weight increment?",
    2,
    "",
    "z₁부터 구한 뒤 z₂를 3으로 나눕니다. | Find z₁ first, then divide z₂ by 3.",
    "z₁=1, z₂=8−2×1=6입니다. 따라서 Δx₂=6/3=2입니다. | z₁=1 and z₂=8−2×1=6. Hence Δx₂=6/3=2."
   ],
   [
    "열전달 회로에서 L의 행은 (1,0), (−0.5,1), U의 행은 (2,−1), (0,2) W/K입니다. 입력 변화가 (3,2.5) W이고 첫 온도가 20 °C였다면 새 첫 온도는 몇 °C인가요? | A heat network has L rows (1,0),(−0.5,1) and U rows (2,−1),(0,2) in W/K. Inputs change by (3,2.5) W. If the first temperature was 20 °C, what is its new value in °C?",
    22.5,
    "°C",
    "변화량의 둘째 성분부터 역대입하세요. | Back substitute from the second increment.",
    "z=(3,4)이므로 ΔT₂=4/2=2 K입니다. ΔT₁=(3+2)/2=2.5 K여서 20+2.5=22.5 °C입니다. | z=(3,4), so ΔT₂=4/2=2 K. Then ΔT₁=(3+2)/2=2.5 K and 20+2.5=22.5 °C."
   ]
  ],
  [
   "잔차를 이용한 반복 개선 | Iterative refinement using the residual",
   "근삿값 x에 대해 r=b−Ax를 구하고 Aδ=r을 풀어 x에 δ를 더합니다. 보정이 정확하면 새 잔차 r−Aδ가 0입니다. 실제 계산에서는 반올림 때문에 잔차를 다시 확인합니다. | For an estimate x, compute r=b−Ax, solve Aδ=r and add δ to x. Exact correction leaves residual r−Aδ equal to zero. Check again after floating-point rounding.",
   [
    "AI가 4w=10의 해로 2를 예측합니다. 잔차로 구한 정확한 보정량의 80%만 더하면 새 잔차 10−4w는? | AI proposes 2 for 4w=10. After adding 80% of the exact residual correction, what is the new residual 10−4w?",
    0.4,
    "",
    "남는 잔차는 처음의 20%입니다. | One fifth of the original residual remains.",
    "처음 잔차는 10−8=2입니다. 남는 잔차는 2×0.2=0.4입니다. | Initial residual is 10−8=2. The remainder is 2×0.2=0.4."
   ],
   [
    "열전도식 5T=30에서 T는 온도차(K), 5는 W/K입니다. 근삿값 6.4 K에 더할 정확한 보정량은 부호를 포함해 몇 K인가요? | In 5T=30, T is a temperature difference in K and conductance is 5 W/K. What signed correction in K should be added to 6.4 K?",
    -0.4,
    "K",
    "잔차를 열컨덕턴스로 나누세요. | Divide the residual by conductance.",
    "잔차는 30−5×6.4=−2 W입니다. 보정량은 −2/5=−0.4 K입니다. | Residual is 30−5×6.4=−2 W. Correction is −2/5=−0.4 K."
   ]
  ],
  [
   "상대 오차 예산 정하기 | Budgeting relative error",
   "가역행렬 A가 고정이면 우변의 상대 오차에 조건수 κ를 곱해 해의 상대 오차 상한을 얻습니다. 같은 노름을 사용하고 원래 우변과 해는 0이 아니어야 합니다. 실제 오차는 이보다 작을 수 있습니다. | With fixed invertible A, multiply relative input error in the right side by condition number κ to bound relative solution error. Use consistent norms and nonzero original data and solution. Actual error can be smaller.",
   [
    "AI 회귀의 고정 가역행렬 조건수는 25입니다. 0이 아닌 우변의 상대 오차가 같은 노름에서 0.2% 이하라면 해의 상대 오차 상한은 몇 %인가요? | An AI regression system has fixed invertible matrix with condition number 25. The nonzero right side has at most 0.2% relative error in the same norm. What is the percentage bound for the solution?",
    5,
    "%",
    "조건수를 백분율에 곱합니다. | Multiply the percentage by the condition number.",
    "25×0.2%=5%입니다. | The bound is 25×0.2%=5%."
   ],
   [
    "전력 추정식의 고정 가역행렬 조건수는 40입니다. 해의 상대 오차 상한을 2%로 정하면 같은 노름에서 0이 아닌 우변의 최대 허용 상대 오차는 몇 %인가요? | A power estimation system has fixed invertible matrix with condition number 40. For a solution error bound of 2%, what percentage relative error in the nonzero right side does the same norm allow?",
    0.05,
    "%",
    "목표 오차를 조건수로 나눕니다. | Divide the target by the condition number.",
    "허용 폭은 2%/40=0.05%입니다. | Allowed error is 2%/40=0.05%."
   ]
  ],
  [
   "직교화 뒤 남은 신호의 세기 | Signal energy after orthogonalization",
   "서로 직교하는 단위벡터들로 투영하면 각 투영의 길이 제곱은 내적의 제곱입니다. 원래 길이 제곱에서 이들을 빼면 수직으로 남은 부분의 길이 제곱을 얻습니다. | For mutually orthogonal unit directions, each squared projection length equals the squared dot product. Subtract these from the original squared length to find the squared length of the orthogonal remainder.",
   [
    "AI 특징벡터의 길이는 13이고 직교하는 두 단위벡터와의 내적은 3과 −4입니다. 두 투영을 뺀 뒤 남은 벡터의 길이는? | An AI feature vector has length 13 and dot products 3 and −4 with two orthogonal unit vectors. What length remains after removing both projections?",
    12,
    "",
    "남은 길이 제곱에 제곱근을 취합니다. | Take the square root of the remaining squared length.",
    "남은 제곱 길이는 169−9−16=144입니다. 길이는 √144=12입니다. | Remaining squared length is 169−9−16=144, giving √144=12."
   ],
   [
    "터빈 진동 기록의 제곱합이 100입니다. 직교하는 두 단위 진동 모드에 대한 계수가 6과 2일 때 제곱합의 몇 %가 두 모드를 제거한 뒤 남나요? | A turbine vibration record has sum of squares 100. Coefficients along two orthogonal unit modes are 6 and 2. What percentage of the sum of squares remains after removing them?",
    60,
    "%",
    "제곱한 모드 계수를 뺍니다. | Subtract squared mode coefficients.",
    "남은 비율은 (100−6²−2²)/100×100=60%입니다. | Fraction retained is (100−6²−2²)/100×100=60%."
   ]
  ],
  [
   "QR로 잔차 제곱합 구하기 | Residual sum of squares from QR",
   "열들이 독립인 A의 축소 QR 분해에서 Q의 열들은 서로 직교하는 단위벡터입니다. 최소제곱 예측의 제곱 길이는 Qᵀb의 제곱 길이입니다. 관측값 b의 제곱 길이에서 이를 빼면 잔차 제곱합이 됩니다. | In a reduced QR factorization of a full-column-rank matrix, Q has orthonormal columns. The fitted vector has the same squared length as Qᵀb. Subtract this from the observed squared length to obtain the residual sum of squares.",
   [
    "AI 최소제곱 학습의 축소 QR에서 b의 제곱 길이는 35, Qᵀb=(3,4)입니다. 잔차 제곱합은? | In reduced QR for an AI least-squares fit, b has squared length 35 and Qᵀb=(3,4). What is the residual sum of squares?",
    10,
    "",
    "두 투영 계수를 제곱하세요. | Square both projection coefficients.",
    "예측 제곱합은 3²+4²=25입니다. 잔차 제곱합은 35−25=10입니다. | The fitted sum is 3²+4²=25, leaving 35−25=10."
   ],
   [
    "전력값 4개의 제곱합은 41 kW²입니다. 최소제곱 축소 QR에서 Qᵀb=(4,3) kW이면 네 점의 평균제곱근오차는 몇 kW인가요? | Four power samples have sum of squares 41 kW². If Qᵀb=(4,3) kW in a reduced QR least-squares fit, what is the root mean squared error in kW over the four samples?",
    2,
    "kW",
    "잔차 제곱합을 4로 나눈 뒤 제곱근을 취합니다. | Divide residual sum of squares by 4 before taking a square root.",
    "잔차 제곱합은 41−16−9=16 kW²입니다. √(16/4)=2 kW입니다. | Residual sum of squares is 41−16−9=16 kW², giving √(16/4)=2 kW."
   ]
  ],
  [
   "새 값과 옛 값 섞기 | Relaxing an iterative update",
   "반복식이 제안한 값 y를 곧바로 쓰지 않고 현재 값 x에서 차이의 ω배만 움직이면 x+ω(y−x)입니다. 0과 1 사이의 ω는 이동 폭을 줄입니다. 전체 수렴 여부는 반복식에도 달려 있습니다. | If an iteration proposes y, moving a fraction ω from x gives x+ω(y−x). Choosing ω between 0 and 1 shortens the step. Convergence also depends on the iteration itself.",
   [
    "AI 평형층의 동시 갱신 제안은 y=10−x입니다. x=2에서 시작해 완화 계수 0.25로 두 번 갱신하면 x는? | An AI equilibrium layer proposes y=10−x for each simultaneous update. Starting at x=2, what is x after two relaxed updates with factor 0.25?",
    4.25,
    "",
    "둘째 제안에는 갱신한 x를 씁니다. | Use the updated x for the second proposal.",
    "첫 값은 2+0.25×(8−2)=3.5입니다. 다음은 3.5+0.25×(6.5−3.5)=4.25입니다. | First 2+0.25×(8−2)=3.5, then 3.5+0.25×(6.5−3.5)=4.25."
   ],
   [
    "열평형 반복에서 온도 40 °C에 대해 새 제안이 70 °C입니다. 한 번 완화해 52 °C가 되었다면 사용한 완화 계수는? | A thermal balance iteration proposes 70 °C from a current 40 °C. One relaxed update gives 52 °C. What relaxation factor was used?",
    0.4,
    "",
    "실제 변화량을 제안 변화량으로 나눕니다. | Divide actual change by proposed change.",
    "ω=(52−40)/(70−40)=12/30=0.4입니다. | ω=(52−40)/(70−40)=12/30=0.4."
   ]
  ],
  [
   "압축한 행으로 바로 곱하기 | Multiplication directly from a compressed row",
   "압축 행 저장법에서는 행 시작 위치부터 다음 행 시작 직전까지만 읽습니다. 저장값마다 열 번호로 입력 성분을 찾아 곱해 더합니다. 여기서는 위치와 열 번호 모두 0부터 셉니다. | In compressed sparse row storage, read from a row’s start up to but excluding the next start. Multiply each stored value by the input indexed by its column and sum. Both positions and columns start at zero here.",
   [
    "AI 희소층에서 행 시작 배열은 [0,1,3], 저장값은 [5,−2,4], 열 번호는 [1,0,2]입니다. 입력 [3,6,2]에 대해 두 번째 행의 출력은? 번호는 0부터입니다. | An AI sparse layer uses row pointers [0,1,3], values [5,−2,4] and columns [1,0,2]. With zero-based indices and input [3,6,2], what is the second row’s output?",
    2,
    "",
    "위치 1과 2를 읽으세요. | Read positions 1 and 2.",
    "두 번째 행은 열 0과 2를 써서 (−2)×3+4×2=2입니다. | Row two uses columns 0 and 2, giving (−2)×3+4×2=2."
   ],
   [
    "열망의 한 행에 계수 [−2,5,−3] W/K, 열 번호 [0,2,3]이 있습니다. 0부터 센 온도차 벡터 [10,4,8,5] K를 곱한 행 결과는 몇 W인가요? | A heat network row stores [−2,5,−3] W/K in columns [0,2,3]. For the zero-indexed temperature difference vector [10,4,8,5] K, what is the row product in W?",
    5,
    "W",
    "열 1의 값 4는 건너뜁니다. | Skip the 4 in column 1.",
    "−2×10+5×8−3×5=−20+40−15=5 W입니다. | −2×10+5×8−3×5=−20+40−15=5 W."
   ]
  ],
  [
   "대각 전처리와 첫 방향 | First direction with diagonal preconditioning",
   "대칭 양의 정부호 행렬에서 양의 대각행렬 M으로 전처리하면 첫 방향 p는 Mp=r을 풀어 얻습니다. 성분마다 잔차를 해당 대각값으로 나눕니다. 첫 보폭은 (rᵀp)/(pᵀAp)입니다. | For a symmetric positive definite system with positive diagonal preconditioner M, solve Mp=r for the first direction p. Divide each residual component by its diagonal entry. The first step size is (rᵀp)/(pᵀAp).",
   [
    "AI 이차 손실에서 A=diag(2,8), M=diag(1,4), 초기 잔차 r=(2,4)입니다. 전처리 공액기울기법의 첫 보폭은? | For a quadratic AI loss, A=diag(2,8), M=diag(1,4) and initial residual r=(2,4). What is the first preconditioned conjugate gradient step size?",
    0.5,
    "",
    "p=(2,1)로 두 내적을 구하세요. | Use p=(2,1) in both dot products.",
    "Ap=(4,8)입니다. 보폭은 (2×2+4×1)/(2×4+1×8)=8/16=0.5입니다. | Ap=(4,8). The step size is (2×2+4×1)/(2×4+1×8)=8/16=0.5."
   ],
   [
    "열전도계 A=M=diag(3,5) W/K에서 초기 온도차는 (0,0) K, 잔차는 (6,20) W입니다. 전처리 공액기울기법 한 걸음 뒤 둘째 온도차는 몇 K인가요? | A thermal system has A=M=diag(3,5) W/K, initial temperature differences (0,0) K and residual (6,20) W. What is the second temperature difference in K after one preconditioned conjugate gradient step?",
    4,
    "K",
    "A=M이면 Ap=r이므로 보폭은 1입니다. | When A=M, Ap=r and the step size is 1.",
    "p=(6/3,20/5)=(2,4)입니다. 보폭은 1이므로 0+1×4=4 K입니다. | p=(6/3,20/5)=(2,4). With unit step, 0+1×4=4 K."
   ]
  ],
  [
   "고유쌍의 잔차 검사 | Checking an eigenpair residual",
   "후보 방향 v와 고유값 λ에 대해 Av−λv를 계산합니다. 길이가 1인 v라면 이 잔차의 길이로 후보를 비교할 수 있습니다. 0이면 정확한 고유쌍이지만 지배 고유값인지는 따로 살펴야 합니다. | Compute Av−λv for a candidate direction v and eigenvalue λ. For unit vectors, residual length lets you compare candidates. Zero verifies an eigenpair, though dominance still needs a separate check.",
   [
    "AI 특징 공분산의 단위 방향 v=(0.6,0.8)에서 Av=(3,4.4)입니다. 후보 고유값 5의 잔차 길이는? | For a unit direction v=(0.6,0.8) of an AI feature covariance matrix, Av=(3,4.4). What is the residual length for candidate eigenvalue 5?",
    0.4,
    "",
    "각 성분에서 5v를 뺍니다. | Subtract 5v component by component.",
    "(3,4.4)−(3,4)=(0,0.4)라서 길이는 √0.16=0.4입니다. | (3,4.4)−(3,4)=(0,0.4), so length is √0.16=0.4."
   ],
   [
    "무차원 발전기 진동 모형의 단위 모드 v=(1,0,0)에 대해 Av=(9,0.3,−0.4)입니다. 고유값 후보 9의 잔차 길이는? | In a dimensionless generator vibration model, unit mode v=(1,0,0) gives Av=(9,0.3,−0.4). What is the residual length for eigenvalue candidate 9?",
    0.5,
    "",
    "첫 성분이 상쇄됩니다. | The first component cancels.",
    "잔차는 (0,0.3,−0.4)입니다. 길이는 √(0.09+0.16)=0.5입니다. | The residual is (0,0.3,−0.4). Its length is √(0.09+0.16)=0.5."
   ]
  ],
  [
   "허용 오차로 랭크 정하기 | Choosing rank from an error tolerance",
   "특잇값이 큰 순서로 k개만 남긴 근사의 프로베니우스 오차는 버린 특잇값의 제곱합에 제곱근을 씌운 값입니다. 이는 행렬의 모든 성분 오차를 제곱해 더하고 제곱근을 취한 길이입니다. | Keep the k largest singular values. The Frobenius error is the square root of the sum of squared discarded singular values. It equals the square root of the sum of squared errors over all matrix entries.",
   [
    "AI 가중치 행렬의 특잇값은 10, 6, 4, 3입니다. 절단 SVD의 프로베니우스 오차를 5 이하로 만드는 최소 랭크는? | An AI weight matrix has singular values 10, 6, 4, 3. What is the minimum truncated SVD rank giving Frobenius error at most 5?",
    2,
    "",
    "랭크 1과 2의 버린 값들을 비교하세요. | Compare discarded values at ranks one and two.",
    "랭크 1의 오차는 √(36+16+9)=√61로 5를 넘습니다. 랭크 2에서는 √(16+9)=5여서 2가 최소입니다. | Rank one gives √(36+16+9)=√61 above 5. Rank two gives √(16+9)=5, so 2 is minimal."
   ],
   [
    "태양광 출력 행렬은 4행 4열이고 특잇값은 20, 12, 8, 6 kW입니다. 큰 두 값만 남기면 16개 성분의 평균제곱근오차는 몇 kW인가요? | A 4 by 4 solar power matrix has singular values 20, 12, 8, 6 kW. Keeping the largest two, what is the root mean squared error in kW across all 16 entries?",
    2.5,
    "kW",
    "오차 제곱합을 성분 수로 나눕니다. | Divide the squared error sum by the entry count.",
    "오차 제곱합은 8²+6²=100 kW²입니다. √(100/16)=2.5 kW입니다. | Squared error totals 8²+6²=100 kW². The result is √(100/16)=2.5 kW."
   ]
  ]
 ]
};
