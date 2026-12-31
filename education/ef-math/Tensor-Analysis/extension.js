const enrichment={
 "paper": [
  "Efficient Equivariant High-Order Crystal Tensor Prediction via Cartesian Local-Environment Many-Body Coupling",
  "2026",
  "https://arxiv.org/abs/2602.04323",
  "2026년 공개된 사전 논문에서 CEITNet은 원자 주위의 배열로 결정의 4차 탄성 텐서를 예측해 주요 오차 지표를 개선했습니다. 8강의 변형률과 응력을 잇는 계수가 예측 대상입니다. 결정 데이터에서의 성능만으로 실제 접합부의 강도를 판단할 수는 없습니다. | The CEITNet preprint reports improved accuracy on key metrics when predicting fourth-order elastic tensors from atomic neighborhoods. The targets are the coefficients mapping strain to stress in lesson 8. Crystal benchmarks alone cannot establish the strength of an assembled joint."
 ],
 "topics": [
  [
   "면을 따라 미는 힘 | Force along a face",
   "면에 수직인 단위벡터가 n=(a,b)이면 s=(−b,a)는 면을 따라갑니다. 힘 밀도 t를 s에 투영한 t·s가 부호를 가진 전단응력입니다. | For unit normal n=(a,b), the vector s=(−b,a) runs along the face. Project traction t onto s to get the signed shear stress t·s.",
   [
    "신경망이 n=(0.6,0.8)인 면의 힘 밀도를 (5,10) kPa로 예측합니다. s=(−0.8,0.6) 방향의 전단응력은 얼마인가요? | A network predicts traction (5,10) kPa for n=(0.6,0.8). What is the signed shear stress along s=(−0.8,0.6)?",
    2,
    "kPa",
    "힘 밀도의 두 성분에 각각 s의 성분을 곱하세요. | Multiply matching components of traction and s.",
    "5×(−0.8)+10×0.6=−4+6=2 kPa입니다. | The projection is 5×(−0.8)+10×0.6=−4+6=2 kPa."
   ],
   [
    "발전기 받침의 면적은 0.02 m²이고 균일한 힘 밀도는 (3,4) kPa입니다. 접선 s=(−1,0) 방향의 힘은 몇 N인가요? | A generator mount has area 0.02 m² and uniform traction (3,4) kPa. What is the signed force in N along tangent s=(−1,0)?",
    -60,
    "N",
    "전단응력에 면적을 곱하세요. 1 kPa=1000 N/m²입니다. | Multiply shear stress by area. Use 1 kPa=1000 N/m².",
    "접선 성분은 −3 kPa이므로 힘은 −3×1000×0.02=−60 N입니다. | The tangential component is −3 kPa, giving −3×1000×0.02=−60 N."
   ]
  ],
  [
   "두 대각선으로 전단 성분 찾기 | Recovering shear from two diagonals",
   "작은 변형에서 ±45° 방향 변형률은 두 축 변형률의 평균에 각각 εₓᵧ를 더하고 뺀 값입니다. 두 측정값의 차를 구하면 평균이 사라집니다. | For small strains, the readings at +45° and −45° equal the mean axial strain plus and minus εₓᵧ, respectively. Subtraction removes the mean.",
   [
    "영상 모델이 +45°에서 180 µε, −45°에서 120 µε를 예측합니다. 작은 변형에서 텐서 전단 성분 εₓᵧ는 얼마인가요? | An image model predicts 180 µε at +45° and 120 µε at −45°. What is the small-strain tensor component εₓᵧ?",
    30,
    "µε",
    "두 방향의 차는 εₓᵧ의 두 배입니다. | The difference is twice εₓᵧ.",
    "(180−120)/2=30 µε입니다. | The tensor component is (180−120)/2=30 µε."
   ],
   [
    "풍력 날개의 작은 변형을 측정할 때 +45° 값은 70 µε, −45° 값은 95 µε입니다. 공학 전단변형률 γ=2εₓᵧ는 얼마인가요? | Small-strain gauges on a turbine blade read 70 µε at +45° and 95 µε at −45°. Find the engineering shear strain γ=2εₓᵧ.",
    -25,
    "µε",
    "+45° 값에서 −45° 값을 빼세요. | Subtract the −45° reading from the +45° reading.",
    "εₓᵧ=(70−95)/2=−12.5 µε이고 γ=2×(−12.5)=−25 µε입니다. | εₓᵧ=(70−95)/2=−12.5 µε, so γ=2×(−12.5)=−25 µε."
   ]
  ],
  [
   "평면 안의 최대 전단응력 | Maximum in-plane shear stress",
   "두 주응력을 σ₁≥σ₂로 놓습니다. 주축에서 45° 기울어진 면에서 평면 내 전단응력의 크기가 가장 크며 그 값은 (σ₁−σ₂)/2입니다. | Order the principal stresses as σ₁≥σ₂. The in-plane shear magnitude peaks on a plane at 45° to the principal axes and equals (σ₁−σ₂)/2.",
   [
    "AI 응력 모델이 평면 내 주응력을 11 MPa와 −3 MPa로 예측합니다. 평면 내 최대 전단응력의 크기는 얼마인가요? | An AI stress model predicts in-plane principal stresses of 11 and −3 MPa. What is the maximum in-plane shear magnitude?",
    7,
    "MPa",
    "압축 응력의 음수 부호를 유지하세요. | Keep the negative sign of the compressive stress.",
    "주응력 차는 11−(−3)=14 MPa이고 절반은 7 MPa입니다. | The gap is 11−(−3)=14 MPa. Half is 7 MPa."
   ],
   [
    "터빈 덮개의 두 평면 내 주응력이 9, 3 MPa에서 모두 2 MPa씩 증가합니다. 변경 후 평면 내 최대 전단응력의 크기는 얼마인가요? | Both in-plane principal stresses of a turbine cover rise by 2 MPa from 9 and 3 MPa. What is the new maximum in-plane shear magnitude?",
    3,
    "MPa",
    "두 값에 공통으로 더한 양은 차에서 지워집니다. | A common increment cancels in the difference.",
    "새 주응력은 11, 5 MPa이므로 (11−5)/2=3 MPa입니다. | The new stresses are 11 and 5 MPa, giving (11−5)/2=3 MPa."
   ]
  ],
  [
   "기울기 방향의 유효 열전도율 | Conductivity along a gradient",
   "온도 기울기가 단위벡터 n 방향이면 그 방향 열유속만 따로 볼 수 있습니다. q=−K∇T를 n에 투영하면 q·n은 기울기 크기에 −n·Kn을 곱한 값입니다. 대각행렬 diag(a,b)의 대각 성분은 a, b이고 나머지는 0입니다. | If the temperature gradient points along unit vector n, project q=−K∇T onto n. The projection q·n is −n·Kn times the gradient magnitude. The matrix diag(a,b) has a and b on the diagonal and zeros elsewhere.",
   [
    "AI가 예측한 열전도율 행렬은 K=diag(10,2) W/(m·K)입니다. 기울기 방향 n=(0.6,0.8)의 유효 열전도율은 얼마인가요? | An AI model predicts conductivity K=diag(10,2) W/(m·K). Find the effective conductivity for gradient direction n=(0.6,0.8).",
    4.88,
    "W/(m·K)",
    "대각행렬에서는 방향 성분을 각각 제곱합니다. | For a diagonal matrix, square each direction component.",
    "n·Kn=10×0.36+2×0.64=4.88 W/(m·K)입니다. | n·Kn=10×0.36+2×0.64=4.88 W/(m·K)."
   ],
   [
    "방열판에서 K=diag(8,4) W/(m·K)이고 온도 기울기는 두 축과 45°를 이루며 크기는 3 K/m입니다. 기울기 방향의 부호 있는 열유속은 얼마인가요? | A heat spreader has K=diag(8,4) W/(m·K). A gradient of 3 K/m makes 45° with both axes. What is the signed heat flux along the gradient?",
    -18,
    "W/m²",
    "두 방향 성분의 제곱은 각각 1/2입니다. | Both squared direction components are 1/2.",
    "유효 열전도율은 (8+4)/2=6입니다. 열은 낮은 온도로 흘러 −6×3=−18 W/m²입니다. | The conductivity is (8+4)/2=6. Heat flows toward lower temperature, giving −6×3=−18 W/m²."
   ]
  ],
  [
   "회전 후에도 같은 성분 제곱합 | A sum of squares preserved by rotation",
   "직교축을 회전해도 응력 행렬의 모든 성분을 제곱해 더한 값은 같습니다. 대칭인 2차원 행렬에서는 두 전단 칸이 같아 a²+2b²+d²가 됩니다. | Rotating orthonormal axes preserves the sum of squares of all stress entries. For a symmetric 2D matrix, the two shear entries coincide, giving a²+2b²+d².",
   [
    "회전 전 AI 예측의 응력 대각값은 5, 1 kPa이고 전단은 0입니다. 회전 후 대각값이 모두 3 kPa라면 같은 응력에 필요한 전단 성분의 크기는 얼마인가요? | Before rotation an AI prediction has diagonal stresses 5 and 1 kPa and zero shear. Both new diagonal entries are 3 kPa. What shear magnitude preserves the stress state?",
    2,
    "kPa",
    "제곱합을 같게 놓고 b²을 구하세요. | Equate the sums of squares and solve for b².",
    "25+1=9+9+2b²에서 b²=4이므로 크기는 2 kPa입니다. | From 25+1=9+9+2b², b²=4 and the magnitude is 2 kPa."
   ],
   [
    "태양광 프레임의 평면 응력 행렬이 [[6,−2],[−2,3]] MPa입니다. 직교축을 30° 회전한 후 모든 성분의 제곱합은 얼마인가요? | A solar frame has in-plane stress [[6,−2],[−2,3]] MPa. What is the sum of squared entries after rotating the axes by 30°?",
    53,
    "MPa²",
    "회전 전 네 칸으로 계산할 수 있습니다. | Use the four entries before rotation.",
    "6²+2×(−2)²+3²=36+8+9=53 MPa²입니다. | The invariant is 6²+2×(−2)²+3²=36+8+9=53 MPa²."
   ]
  ],
  [
   "일률 밀도에서 일로 | From power density to work",
   "이중축약 σ:D는 단위 체적당 일률입니다. 공간과 시간에 걸쳐 일정하면 체적 V와 시간 Δt를 곱해 일 W=(σ:D)VΔt를 얻습니다. | The double contraction σ:D gives power per unit volume. If it is uniform and constant, multiply by volume V and duration Δt to obtain work W=(σ:D)VΔt.",
   [
    "신경망이 한 요소의 균일한 σ:D를 600 W/m³로 예측합니다. 체적 0.02 m³에서 5초 동안 이 값이 일정하다면 일은 얼마인가요? | A network predicts a uniform σ:D of 600 W/m³ in a 0.02 m³ element. How much work is done if the value holds for 5 seconds?",
    60,
    "J",
    "체적을 먼저 곱하면 W 단위의 일률이 됩니다. | Multiply by volume first to get power in watts.",
    "600×0.02=12 W이고 일은 12×5=60 J입니다. | Power is 600×0.02=12 W and work is 12×5=60 J."
   ],
   [
    "발전기 패드에 전단만 작용해 σₓᵧ=σᵧₓ=2000 Pa, Dₓᵧ=Dᵧₓ=0.1 s⁻¹입니다. 체적 0.01 m³ 전체에서 3초간 일정하다면 일은 얼마인가요? | A generator pad undergoes pure shear with σₓᵧ=σᵧₓ=2000 Pa and Dₓᵧ=Dᵧₓ=0.1 s⁻¹. Find the work over 3 s if uniform and constant throughout 0.01 m³.",
    12,
    "J",
    "대칭인 전단 항 두 개를 모두 더하세요. | Include both symmetric shear terms.",
    "일률 밀도는 2×2000×0.1=400 W/m³입니다. 일은 400×0.01×3=12 J입니다. | Power density is 2×2000×0.1=400 W/m³. Work is 400×0.01×3=12 J."
   ]
  ],
  [
   "옆면을 단열하면 달라지는 기울기 | Gradient at an insulated side",
   "재료축이 기울면 x 방향 온도 변화도 y 방향 열유속에 기여합니다. y 방향이 법선인 단열면에서는 Kᵧₓgₓ+Kᵧᵧgᵧ=0이 되도록 기울기 g가 정해집니다. | With tilted material axes, an x gradient contributes to y flux. On an insulated side normal to y, the gradient g must satisfy Kᵧₓgₓ+Kᵧᵧgᵧ=0.",
   [
    "물리 기반 신경망이 단열 경계에서 gₓ=6 K/m를 예측합니다. 열전도율 행렬의 y행이 (2,4) W/(m·K)라면 y 열유속을 0으로 만드는 gᵧ는 얼마인가요? | A physics-informed network predicts gₓ=6 K/m at an insulated edge. For conductivity row y=(2,4) W/(m·K), what gᵧ gives zero y flux?",
    -3,
    "K/m",
    "y행과 기울기의 내적을 0으로 두세요. | Set the dot product of row y and the gradient to zero.",
    "2×6+4gᵧ=0이므로 gᵧ=−12/4=−3 K/m입니다. | From 2×6+4gᵧ=0, gᵧ=−12/4=−3 K/m."
   ],
   [
    "단열 옆면에서 냉각판의 K=[[5,2],[2,4]] W/(m·K), gₓ=4 K/m, qᵧ=0입니다. q=−Kg일 때 qₓ는 얼마인가요? | At an insulated side of a cooling plate, K=[[5,2],[2,4]] W/(m·K), gₓ=4 K/m and qᵧ=0. Find qₓ for q=−Kg.",
    -16,
    "W/m²",
    "y행에서 gᵧ를 구한 뒤 x행에 넣으세요. | Solve row y for gᵧ, then use row x.",
    "gᵧ=−2×4/4=−2 K/m입니다. qₓ=−(5×4+2×(−2))=−16 W/m²입니다. | gᵧ=−2×4/4=−2 K/m. Then qₓ=−(5×4+2×(−2))=−16 W/m²."
   ]
  ],
  [
   "변형 시험으로 탄성 계수 분리하기 | Isolating stiffness coefficients",
   "선형 모형 σₓₓ=Aεₓₓ+Bεᵧᵧ에서 εₓₓ를 고정한 두 시험을 빼면 A항이 사라집니다. 따라서 B=Δσₓₓ/Δεᵧᵧ로 4차 텐서의 한 성분을 읽을 수 있습니다. | Subtract two tests at fixed εₓₓ in the linear model σₓₓ=Aεₓₓ+Bεᵧᵧ. The A term cancels, isolating one fourth-order tensor entry as B=Δσₓₓ/Δεᵧᵧ.",
   [
    "AI 탄성 모형에서 εₓₓ를 고정하고 εᵧᵧ를 0에서 0.002로 바꾸면 σₓₓ가 12에서 18 MPa로 변합니다. 선형 결합 계수 B는 몇 GPa인가요? | In an AI elasticity model at fixed εₓₓ, raising εᵧᵧ from 0 to 0.002 changes σₓₓ from 12 to 18 MPa. Find the linear coupling coefficient B in GPa.",
    3,
    "GPa",
    "1 GPa는 1000 MPa입니다. | Use 1000 MPa per GPa.",
    "B=(18−12)/0.002=3000 MPa=3 GPa입니다. | B=(18−12)/0.002=3000 MPa=3 GPa."
   ],
   [
    "전지 외피에 σₓₓ=Aεₓₓ+Bεᵧᵧ, B=20 GPa를 적용합니다. εₓₓ를 고정하고 εᵧᵧ를 0.0005만큼 줄이면 σₓₓ의 변화량은 몇 MPa인가요? | A battery case follows σₓₓ=Aεₓₓ+Bεᵧᵧ with B=20 GPa. If εᵧᵧ decreases by 0.0005 at fixed εₓₓ, what is the signed change in σₓₓ in MPa?",
    -10,
    "MPa",
    "B를 MPa로 바꾸고 감소량에 음수 부호를 붙이세요. | Convert B to MPa and give the strain change a negative sign.",
    "Δσₓₓ=20000×(−0.0005)=−10 MPa입니다. | Δσₓₓ=20000×(−0.0005)=−10 MPa."
   ]
  ]
 ]
};
