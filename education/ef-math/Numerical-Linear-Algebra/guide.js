const lessonGuides = [
 [
  ["두 회로에서 발전한 전력을 각각 알고 싶은데 계기에는 합과 가중합만 뜹니다. 계기 두 개만으로 각 회로가 몇 kW를 냈는지 알아낼까요?","Two circuits generate power. Our meters show only a total and a weighted total. Can these readings tell us how many kilowatts came from each circuit?"],
  ["두 식을 동시에 만족하는 값을 찾습니다. 한 식에 수를 곱해 다른 식에서 빼면 한 미지수를 없앨 수 있어요. 이 연산을 되돌릴 수 있으므로 원래 해가 보존됩니다.","We need values satisfying both equations. Subtract a multiple of one equation from the other to eliminate an unknown. This reversible operation preserves the solution."],
  ["첫 회로의 출력을 p, 둘째를 q라고 합니다. 두 계기의 값이 5와 12이면 p + q = 5, 2p + 3q = 12입니다.","Let p and q be the two outputs in kW. Readings of 5 and 12 give p + q = 5 and 2p + 3q = 12."],
  ["첫 식을 두 배 하면 2p + 2q = 10입니다. 둘째 식에서 빼면 2p가 없어지고 3q − 2q = 12 − 10이 남으므로 q = 2입니다.","Doubling the first equation gives 2p + 2q = 10. Subtract this from the second. The 2p terms cancel, leaving 3q − 2q = 12 − 10 and q = 2."],
  ["첫 식에 다시 넣어 p = 5 − 2 = 3 kW입니다. 둘째 계기에도 2 × 3 + 3 × 2 = 12가 나와 두 조건이 맞습니다.","Substitute back to get p = 5 − 2 = 3 kW. The second meter reads 2 × 3 + 3 × 2 = 12, so both conditions hold."]
 ],
 [
  ["같은 연립방정식을 계산기에 넣는데 식을 적는 순서만 바꿔도 답이 달라질 수 있을까요? 유효숫자 세 자리만 기억하는 계산기로 작은 차이가 사라지는 과정을 봅니다.","Can entering the same equations in a different order change a calculator's answer? Track how a three-significant-digit calculator can lose a small difference."],
  ["소거할 때 나눗셈의 기준으로 삼는 값을 피벗이라고 합니다. 작은 피벗은 큰 배수를 만들고 가까운 큰 수끼리 빼면 반올림 오차가 결과를 좌우할 수 있습니다.","The pivot is the entry used as a divisor during elimination. A tiny pivot produces a large multiplier. Rounding can dominate when two large nearby numbers are subtracted."],
  ["첫 식은 0.01p + q = 1, 둘째는 p + q = 2입니다. 정확히 빼면 0.99p = 1이므로 기준값은 p = 1/0.99 ≈ 1.010101 kW입니다.","Use 0.01p + q = 1 and p + q = 2. Exact subtraction gives 0.99p = 1, so our reference is p = 1/0.99 ≈ 1.010101 kW."],
  ["첫 식의 100배를 둘째에서 빼면 −99q = −98입니다. 세 자리로 q = 0.990입니다. 첫 식으로 돌아가면 p = (1 − 0.990)/0.01 = 1.00입니다.","Subtract 100 times the first equation from the second to get −99q = −98. At three digits q = 0.990. Returning to the first equation gives p = (1 − 0.990)/0.01 = 1.00."],
  ["행을 바꾸면 큰 피벗 1을 쓰고 p = 2 − 0.990 = 1.01입니다. 화면의 교환 후 오차는 1.010101과 1.01의 차이인 약 0.0001 kW입니다.","Swapping gives a larger pivot of 1 and p = 2 − 0.990 = 1.01. The displayed pivoted error is the gap between 1.010101 and 1.01, about 0.0001 kW."]
 ],
 [
  ["냉각판의 부품 두 개가 번갈아 발열합니다. 연결 구조는 같은데 발열량이 바뀔 때마다 방정식을 처음부터 정리해야 할까요?","Two components on a cooling plate change their heat output. If the connections stay the same, must we redo the entire elimination each time?"],
  ["계수를 위아래 두 삼각행렬로 나누어 저장하면 열원만 바뀔 때 소거 과정을 재사용할 수 있습니다. 한 줄에 미지수가 하나만 남은 식부터 풉니다.","Store the coefficients as lower and upper triangular factors to reuse elimination when only the heat sources change. Begin where one equation contains only one unknown."],
  ["냉각판 대비 온도 상승을 T₁, T₂라 합니다. 세 경로의 열컨덕턴스 G는 1 W/K입니다. 발열량이 6 W, 0 W이면 2GT₁ − GT₂ = 6 W, −GT₁ + 2GT₂ = 0 W입니다.","Let T₁ and T₂ be rises above the plate temperature. Each link has conductance G = 1 W/K. Heat inputs of 6 and 0 W give 2GT₁ − GT₂ = 6 W and −GT₁ + 2GT₂ = 0 W."],
  ["둘째 식에 첫 식의 절반을 더하면 1.5GT₂ = 3 W가 됩니다. T₂ = 2 K입니다. 첫 식에서는 T₁ = (6 W + G × 2 K)/(2G) = 4 K입니다.","Add half the first equation to the second, giving 1.5GT₂ = 3 W and T₂ = 2 K. Back substitution gives T₁ = (6 W + G × 2 K)/(2G) = 4 K."],
  ["둘째 발열량을 3 W로 바꿔도 첫 식의 절반을 더하는 규칙은 같습니다. 1.5GT₂ = 6 W이므로 T₂ = 4 K, T₁ = 5 K입니다.","Changing the second heat input to 3 W leaves the same half-row operation. Now 1.5GT₂ = 6 W gives T₂ = 4 K and T₁ = 5 K."]
 ],
 [
  ["센서 신호를 거의 똑같이 재현하는 전력 추정값이 있습니다. 신호가 잘 맞는다는 사실만으로 실제 전력과 가깝다고 믿어도 될까요?","A power estimate reproduces the sensor reading almost exactly. How much does agreement in signal tell us about the true power?"],
  ["잔차는 관측 신호에서 예측 신호를 뺀 값입니다. 실제 전력의 차이를 신호로 바꾸는 감도가 작으면 신호에 작은 차이만 나타나도 전력에는 큰 차이가 생깁니다.","Residual means observed signal minus predicted signal. At low sensitivity a large power difference can produce only a small signal difference."],
  ["실제 둘째 전력이 1 kW이고 감도가 0.1이면 관측 신호는 0.1입니다. 추정 전력이 만든 신호는 이보다 0.02 높은 0.12라고 합시다.","Let the true second power be 1 kW and the gain 0.1. The observed signal is 0.1. Suppose the estimate gives a signal 0.02 higher, at 0.12."],
  ["둘째 잔차는 0.1 − 0.12 = −0.02입니다. 추정 전력은 0.12 ÷ 0.1 = 1.2 kW이고 실제 전력과의 차이는 0.2 kW입니다.","The second residual is 0.1 − 0.12 = −0.02. Estimated power is 0.12 ÷ 0.1 = 1.2 kW, so the absolute power error is 0.2 kW."],
  ["같은 신호 차에서 감도를 0.05로 낮추면 전력 오차는 0.02 ÷ 0.05 = 0.4 kW가 됩니다. 잔차의 크기는 같아도 전력 오차는 두 배입니다.","With the same signal gap and gain 0.05, the power error becomes 0.02 ÷ 0.05 = 0.4 kW. The residual magnitude stays fixed while the power error doubles."]
 ],
 [
  ["발전기 두 대에 서로 비슷한 계기 두 개를 달았습니다. 측정식이 거의 같으면 작은 눈금 오차가 발전기별 출력 추정에 얼마나 큰 영향을 줄까요?","Two meters observe the same generators with nearly identical gains. How strongly can a small reading error affect each inferred output?"],
  ["두 계기의 판독값 차를 작은 감도 차 δ로 나누면 측정 잡음이 커집니다. 조건수는 상대적인 입력 오차가 최악의 경우 얼마나 커질 수 있는지 판단하는 데 씁니다.","When subtracting the meters leaves little information, dividing by a small gain difference amplifies noise. A condition number bounds the worst relative amplification."],
  ["실제 전력은 3과 2 kW입니다. 첫 계기는 합계 5를 읽고 둘째는 둘째 전력에만 1 + δ를 곱합니다. 감도 차 δ는 양수이고 둘째 계기에 0.02 kW를 더한 편차가 있습니다.","The true powers are 3 and 2 kW. One meter reads their sum of 5. The other scales only the second power by 1 + δ with positive δ and reads 0.02 kW too high."],
  ["계기 차는 2δ + 0.02입니다. δ = 0.1이면 둘째 추정은 0.22 ÷ 0.1 = 2.2 kW입니다. 첫째는 5 − 2.2 = 2.8 kW입니다.","The reading gap is 2δ + 0.02. With δ = 0.1, the second estimate is 0.22 ÷ 0.1 = 2.2 kW. The first is 5 − 2.2 = 2.8 kW."],
  ["δ = 0.01이면 둘째 추정은 0.04 ÷ 0.01 = 4 kW입니다. 개별 오차는 0.2에서 2 kW로 커져도 합은 5 kW입니다. 두 식을 모두 검토해야 합니다.","At δ = 0.01 the second estimate is 0.04 ÷ 0.01 = 4 kW. Individual errors grow from 0.2 to 2 kW while the total stays at 5 kW. Check both equations."]
 ],
 [
  ["두 센서에 같은 잡음이 들어옵니다. 두 신호 중 공통으로 움직이는 부분과 서로 다르게 움직이는 부분을 어떻게 분리할까요?","Two sensors pick up the same disturbance. How can we separate what they have in common from what differs?"],
  ["두 수가 같으면 좌표평면에서 대각선 위에 놓입니다. 측정점을 이 직선에 수직으로 내려 얻는 그림자를 투영이라 합니다. 투영을 빼면 대각선과 직각인 성분만 남습니다.","Equal readings lie on the diagonal. Dropping a perpendicular to this line gives the projection. Subtract it to keep only the component perpendicular to the diagonal."],
  ["두 센서가 5 V와 1 V를 읽습니다. 공통 방향은 (1, 1)이고 길이가 √2라서 각 성분을 √2로 나누면 길이 1이 됩니다.","The readings are 5 and 1 V. The common direction (1, 1) has length √2. Divide by √2 to obtain a unit vector."],
  ["두 값의 평균 (5 + 1) ÷ 2 = 3을 양쪽에 둡니다. 공통 성분 (3, 3)을 빼면 잔여 성분은 (2, −2)입니다.","Place the mean (5 + 1) ÷ 2 = 3 in both positions. Subtracting the common component (3, 3) leaves (2, −2)."],
  ["(1, 1)과 내적하면 2 − 2 = 0입니다. 두 값이 같다면 남는 벡터는 0이므로 길이로 나눠 새 방향을 만들 수 없습니다.","The dot product with (1, 1) is 2 − 2 = 0. Equal readings would leave a zero vector, which cannot be divided by its length to make a new direction."]
 ],
 [
  ["세 번 잰 발전 출력 중 가운데 값만 유난히 높습니다. 세 점을 한 직선으로 요약하면 가운데 측정이 추세의 기울기까지 바꿀까요?","The middle of three power readings is unusually high. If we summarize them with a straight line, does the middle reading change its slope?"],
  ["시간에서 평균을 빼면 시간 열과 상수 열이 직교합니다. 변하지 않는 수준과 시간에 따른 증가량을 따로 구할 수 있습니다. QR 분해는 이런 직교 방향을 이용해 계산을 단순하게 만듭니다.","Centering time makes its column perpendicular to the constant column. This separates the overall level from the trend. QR factorization uses orthogonal directions to simplify fitting."],
  ["0, 1, 2시간의 출력이 2, 7, 6 kW입니다. 평균 시각은 1시간, 평균 출력은 5 kW입니다. 중심을 옮긴 시간은 −1, 0, 1입니다.","At hours 0, 1 and 2 we observe 2, 7 and 6 kW. Mean time is 1 hour and mean power 5 kW. Centered times are −1, 0 and 1."],
  ["기울기는 (−1 × 2 + 0 × 7 + 1 × 6) ÷ (1 + 0 + 1) = 2 kW/h입니다. 평균점을 지나므로 예측식은 5 + 2(t − 1) = 3 + 2t입니다.","The slope is (−1 × 2 + 0 × 7 + 1 × 6) ÷ (1 + 0 + 1) = 2 kW/h. Through the mean point the fitted line is 5 + 2(t − 1) = 3 + 2t."],
  ["예측값 3, 5, 7을 관측에서 빼면 −1, 2, −1입니다. 제곱합은 6 kW²입니다. 그래프는 가운데 관측에 따른 이 제곱합을 보여 줍니다.","Subtract fitted powers 3, 5 and 7 from the readings. Residuals −1, 2 and −1 have squared sum 6 kW². The curve plots this sum against the middle reading."]
 ],
 [
  ["맞닿은 부품 두 개는 서로의 온도에 영향을 줍니다. 한쪽의 새 온도를 계산했다면 옆 부품을 고칠 때 곧바로 그 값을 쓸까요?","Two neighboring components affect each other's temperature. Once we revise the first temperature, should we immediately use it to revise the second?"],
  ["두 값 모두 이전 결과로 계산하면 동시에 처리할 수 있습니다. 순서대로 계산하면 방금 알아낸 정보를 바로 활용할 수 있습니다. 같은 반복 횟수에서 차이를 비교합니다.","Using old values for both updates permits parallel work. Updating in sequence makes the latest information available immediately. Compare them after the same number of sweeps."],
  ["실제 온도 상승 10 K를 기준으로 각 상승량을 나눕니다. 두 값이 0에서 출발하고 각각의 새 값은 0.5에 이웃 값의 절반을 더합니다.","Divide each temperature rise by its true value of 10 K. Start both at zero. Each update adds half the neighboring value to 0.5."],
  ["동시 방식은 둘 다 0.5가 됩니다. 순차 방식은 첫 값이 0.5가 된 뒤 둘째가 0.5 + 0.5 × 0.5 = 0.75가 됩니다.","Simultaneous updates give 0.5 for both. In sequence the first becomes 0.5, then the second becomes 0.5 + 0.5 × 0.5 = 0.75."],
  ["기준값 1과 비교해 둘째 온도의 오차는 각각 5 K와 2.5 K입니다. 이 예에서는 순차 방식이 빠릅니다. 다른 연결 구조에서는 다시 비교해야 합니다.","Compare with the reference of 1. The second temperature errors are 5 K and 2.5 K. Sequential updates win here. Other connections require a new comparison."]
 ],
 [
  ["막대의 온도를 여러 점에서 계산합니다. 각 점은 양옆과만 열을 주고받는데 모든 점 사이의 관계를 메모리에 보관해야 할까요?","We compute temperature along a rod. Each point exchanges heat only with its immediate neighbors. Must we store a relationship for every pair of points?"],
  ["계수 대부분이 0인 행렬을 희소행렬이라 합니다. 0이 아닌 값과 위치만 기록하면 저장량을 줄일 수 있지만 위치를 적을 공간도 함께 세어야 합니다.","A sparse matrix has many zeros. Store just the nonzero values and their locations. Include the cost of recording those locations when comparing storage."],
  ["내부 점을 10개 둡니다. 양 끝 행에 각각 2개, 나머지 여덟 행에 3개씩이므로 0이 아닌 수는 2 × 2 + 8 × 3 = 28개입니다.","Use ten interior points. The first and last rows have two entries each and eight interior rows have three. This gives 2 × 2 + 8 × 3 = 28 nonzero entries."],
  ["값마다 8바이트, 열 번호에 4바이트가 듭니다. 행의 시작과 마지막 경계 11개를 4바이트씩 기록하면 28 × 12 + 11 × 4 = 380바이트입니다.","Each value costs 8 bytes and each column index costs 4. With eleven row boundaries at four bytes each, total storage is 28 × 12 + 11 × 4 = 380 bytes."],
  ["모든 칸을 저장하면 10 × 10 × 8 = 800바이트입니다. 수학에서 첫째 열이라 부르는 곳이 0부터 세는 프로그램에서는 열 번호 0입니다.","Full storage takes 10 × 10 × 8 = 800 bytes. The first mathematical column is column index zero in a program using zero-based indexing."]
 ],
 [
  ["두 발열체의 온도를 반복 계산할 때 앞 단계에서 맞춘 부분이 다음 단계에서 다시 틀어질 수 있습니다. 이미 줄인 오차를 되살리지 않는 방향을 어떻게 고를까요?","An iteration for two heater temperatures can undo progress made in the previous step. How can we choose a direction that preserves that progress?"],
  ["대칭 양의 정부호 행렬 A가 정하는 내적을 씁니다. 두 방향 p와 q가 pᵀAq = 0을 만족하면 공액입니다. 이 조건은 보통의 내적 pᵀq = 0과 다릅니다.","Use the inner product defined by the symmetric positive definite matrix A. Directions p and q are conjugate when pᵀAq = 0. This differs from ordinary perpendicularity pᵀq = 0."],
  ["대각 성분 1, 3은 각 발열체의 열컨덕턴스 수치입니다. 열입력은 각각 1 W입니다. 0에서 시작해 첫 방향 (1, 1)로 2 ÷ (1 + 3) = 0.5만큼 갑니다.","Use conductances of 1 and 3 W/K and two heat inputs of 1 W. From zero take a step of 2 ÷ (1 + 3) = 0.5 in direction (1, 1)."],
  ["새 잔차는 (1 − 0.5, 1 − 1.5) = (0.5, −0.5)입니다. 잔차 제곱합의 비는 0.5/2 = 0.25입니다. 이전 방향의 0.25배를 더해 (0.75, −0.25)를 얻습니다.","The new residual is (1 − 0.5, 1 − 1.5) = (0.5, −0.5). The ratio of squared residual lengths is 0.5/2 = 0.25. Add 0.25 times the old direction to get (0.75, −0.25)."],
  ["새 방향에 A를 곱해 (0.75, −0.75)를 얻습니다. 첫 방향과 내적하면 0입니다. 두 번째 보폭 2/3를 적용하면 (1, 1/3) K로 두 식을 만족합니다.","A times the new direction gives (0.75, −0.75), whose dot product with the first direction is zero. A second step of 2/3 gives (1, 1/3) K, satisfying both equations."]
 ],
 [
  ["지지대에서 두 가지 진동 모드가 함께 나타납니다. 가장 큰 고유 각진동수를 찾고 싶은데 두 모드가 섞인 값만으로 시작할 수 있을까요?","Two vibration modes appear in a support. Can we estimate the highest natural angular frequency starting from a mixture of the two?"],
  ["행렬을 한 번 곱할 때마다 모드별로 고유값만큼 커집니다. 매번 전체 길이를 다시 1로 줄여도 성분들의 비는 보존되어 더 큰 배율의 모드가 드러납니다.","Each multiplication scales a mode by its eigenvalue. Returning the vector to unit length preserves the ratio of components, revealing the faster growing mode."],
  ["두 고유값이 4와 2 s⁻²이고 시작 비율이 1 대 1입니다. 한 번 곱하면 4 대 2가 되어 둘째 성분이 첫째의 절반입니다.","The eigenvalues are 4 and 2 s⁻² and the starting ratio is one to one. One multiplication gives four to two, so the second component is half the first."],
  ["길이를 맞춘 방향은 (2, 1)/√5입니다. 두 성분의 제곱 4/5와 1/5로 고유값을 가중평균하면 (4 × 4 + 2 × 1)/5 = 3.6 s⁻²입니다.","The unit direction is (2, 1)/√5. Weight the eigenvalues by squared components 4/5 and 1/5 to get (4 × 4 + 2 × 1)/5 = 3.6 s⁻²."],
  ["각진동수는 제곱근 √3.6 ≈ 1.897 rad/s입니다. 기준값은 √4 = 2 rad/s입니다. 처음부터 첫 모드의 성분이 0이면 이 방법으로는 그 모드가 나타나지 않습니다.","Take the square root for angular frequency, √3.6 ≈ 1.897 rad/s. The reference is √4 = 2 rad/s. Without any initial component in the first mode the iteration cannot reveal it."]
 ],
 [
  ["세 센서에서 두 시각의 기준 온도 대비 편차를 받았습니다. 가장 큰 무늬 하나로 압축하면 온도 변화가 큰 특정 센서의 신호까지 잘 보존될까요?","Three sensors each report temperature deviations from a reference at two times. If we keep just the strongest pattern, will a changing signal at one sensor survive compression?"],
  ["두 시각에 같은 부분과 반대로 바뀐 부분을 분리합니다. 두 방향이 직교하므로 각각의 크기를 제곱해 더하면 원래 표의 제곱합이 됩니다. 특잇값은 이 방향별 크기를 나타냅니다.","Separate what stays the same across times from what changes sign. These directions are perpendicular, so their squared strengths add to the original sum of squares. Singular values measure those strengths."],
  ["바깥 두 센서는 모두 (4, 4) K, 가운데는 (2, −2) K입니다. 바깥 네 값의 제곱합은 4 × 4² = 64 K²이고 가운데는 2 × 2² = 8 K²입니다.","Both outer sensors read (4, 4) K while the center reads (2, −2) K. The outer sum of squares is 4 × 4² = 64 K². The center contributes 2 × 2² = 8 K²."],
  ["두 특잇값은 √64 = 8 K와 √8 K입니다. 큰 무늬 하나만 남기면 전체 제곱합 72 중 64를 보존하므로 비율은 64 ÷ 72 ≈ 88.89%입니다.","The singular values are √64 = 8 K and √8 K. Keeping only the stronger pattern retains 64 of the original 72 in squared units, or about 88.89%."],
  ["복원한 가운데 행은 (0, 0)입니다. 평균적인 압축 성능은 높아 보여도 가운데 센서가 4 K만큼 떨어진 사건은 사라집니다.","The reconstructed middle row is (0, 0). The retained fraction looks high, yet the 4 K drop at the middle sensor disappears."]
 ]
];
