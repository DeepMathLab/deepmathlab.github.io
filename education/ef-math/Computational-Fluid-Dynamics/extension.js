const enrichment={
 "paper": [
  "Riemann Tensor Neural Networks: Learning Conservative Systems with Physics-Constrained Networks",
  "2025",
  "https://proceedings.mlr.press/v267/jnini25a.html",
  "Jnini 연구진은 제어체적에서 점검하는 질량과 운동량 보존을 신경망 구조에 반영해 관련 발산 조건을 기계 정밀도 수준에서 만족시켰습니다. 근사 정리는 충분히 매끄러운 텐서장에 적용됩니다. 보존식만으로 국소 속도 오차까지 정해지지는 않습니다. | Jnini and colleagues built mass and momentum conservation, as checked in a control volume, into a network satisfying the associated divergence constraint to machine precision. Their approximation theorem covers sufficiently smooth tensor fields. Conservation alone does not bound local velocity errors."
 ],
 "topics": [
  [
   "발열이 있는 칸의 에너지 수지 | Energy balance with a heat source",
   "한 칸의 온도 변화는 저장 에너지 변화량을 열용량 C로 나눈 값입니다. 들어오는 열률에서 나가는 열률을 빼고 내부 발열률을 더한 뒤 시간 간격을 곱합니다. 한 걸음 동안 각 열률은 일정하다고 둡니다. | Divide stored energy change by heat capacity C to get the cell temperature change. Add internal heating to incoming heat rate, subtract outgoing rate and multiply by elapsed time. Treat rates as constant over one step.",
   [
    "AI가 열용량 10 kJ/K인 칸의 온도가 4초 동안 2 K 오른다고 예측합니다. 유입 6 kW, 유출 4 kW가 일정하고 다른 손실이 없으면 필요한 내부 발열률은 몇 kW인가요? | AI predicts a 2 K rise in 4 s for a cell of heat capacity 10 kJ/K. Given steady incoming 6 kW and outgoing 4 kW with no other losses, what internal heating rate in kW is required?",
    3,
    "kW",
    "먼저 저장 에너지의 증가율을 구하세요. | Find the rate of energy storage first.",
    "저장률은 10×2/4=5 kW입니다. 유입 순효과를 빼면 5−(6−4)=3 kW입니다. | Storage rate is 10×2/4=5 kW. Subtract net inflow to get 5−(6−4)=3 kW."
   ],
   [
    "열용량 8 kJ/K인 냉각 칸에 열이 2 kW 들어오고 7 kW 나갑니다. 내부 발열 1 kW를 포함해 모든 열률이 6초간 일정할 때 온도 변화는 부호를 포함해 몇 K인가요? | A cooling cell of heat capacity 8 kJ/K receives 2 kW, releases 7 kW and generates 1 kW internally. For constant rates over 6 s, what is the signed temperature change in K?",
    -3,
    "K",
    "1 kW는 1 kJ/s입니다. | One kW equals one kJ/s.",
    "순열률은 2−7+1=−4 kW입니다. 온도 변화는 −4×6/8=−3 K입니다. | Net rate is 2−7+1=−4 kW. The temperature change is −4×6/8=−3 K."
   ]
  ],
  [
   "흐름이 반대로 바뀌면 | When the flow reverses",
   "일차원 상류 차분에서는 유속이 음수일 때 오른쪽 이웃에서 값이 들어옵니다. 속력×시간 간격/칸 길이를 C로 두고, 0≤C≤1이면 현재 값과 상류 값에 각각 1−C와 C를 곱해 더합니다. | For one-dimensional upwinding, negative velocity brings information from the right. Set C to speed times time step divided by cell length. For 0≤C≤1, weight the current and upstream values by 1−C and C.",
   [
    "AI 유동 모델이 속도 −2 m/s를 예측합니다. 길이 1 m 칸의 왼쪽·현재·오른쪽 농도가 2, 6, 10 g/L입니다. 순수 이류에서 0.2초 후 한 번의 상류 차분값은 몇 g/L인가요? | An AI flow model predicts −2 m/s. Left, current and right concentrations are 2, 6, 10 g/L in 1 m cells. For pure advection, what is the one-step upwind value in g/L after 0.2 s?",
    7.6,
    "g/L",
    "오른쪽 값 10을 씁니다. | Use the right-hand value 10.",
    "C=2×0.2/1=0.4입니다. 새 값은 0.6×6+0.4×10=7.6 g/L입니다. | C=2×0.2/1=0.4. The update is 0.6×6+0.4×10=7.6 g/L."
   ],
   [
    "열수송관 물이 왼쪽으로 1.5 m/s로 흐릅니다. 3 m 칸의 현재 온도는 60 °C, 오른쪽은 30 °C입니다. 순수 이류에서 한 번의 상류 차분으로 45 °C가 되려면 시간 간격은 몇 초인가요? | Water flows left at 1.5 m/s in a hot-water pipe. A 3 m cell is at 60 °C and its right neighbor at 30 °C. What time step in seconds gives 45 °C in one pure-advection upwind update?",
    1,
    "s",
    "45 °C는 두 온도의 중간입니다. | 45 °C lies halfway between the temperatures.",
    "C=(60−45)/(60−30)=0.5입니다. 시간 간격은 0.5×3/1.5=1 s입니다. | C=(60−45)/(60−30)=0.5. The step is 0.5×3/1.5=1 s."
   ]
  ],
  [
   "평면 격자의 확산 한계 | Diffusion limit on a planar grid",
   "정사각 격자의 명시적 열확산 계산에서는 네 이웃에 각각 r=αΔt/h²를 배정합니다. 중심 가중치 1−4r이 음수가 되지 않으려면 r≤1/4입니다. α는 열확산계수, h는 격자 간격입니다. | Explicit diffusion on a square grid gives each of four neighbors weight r=αΔt/h². A nonnegative central weight 1−4r requires r≤1/4. Here α is thermal diffusivity and h is grid spacing.",
   [
    "AI가 고른 시간 간격 3 s로 정사각 격자에서 명시적 확산을 계산합니다. α=0.4 mm²/s, h=2 mm일 때 중심 가중치는? | AI selects a 3 s step for explicit diffusion on a square grid. With α=0.4 mm²/s and h=2 mm, what is the center weight?",
    -0.2,
    "",
    "이웃 네 칸의 가중치 합을 1에서 뺍니다. | Subtract all four neighbor weights from one.",
    "r=0.4×3/4=0.3, 중심은 1−4×0.3=−0.2입니다. 음수라 이 한계를 넘습니다. | r=0.4×3/4=0.3, so 1−4×0.3=−0.2. The negative weight violates this limit."
   ],
   [
    "배터리 냉각판의 정사각 격자 간격 3 mm, 열확산계수 0.75 mm²/s입니다. 명시적 4이웃 확산에서 모든 가중치가 음수가 되지 않는 최대 시간 간격은 몇 초인가요? | A battery cooling plate has square grid spacing 3 mm and diffusivity 0.75 mm²/s. What is the largest time step in seconds keeping all explicit four-neighbor weights nonnegative?",
    3,
    "s",
    "r을 1/4로 두세요. | Set r to 1/4.",
    "최대 간격은 h²/(4α)=3²/(4×0.75)=3 s입니다. | Maximum step is h²/(4α)=3²/(4×0.75)=3 s."
   ]
  ],
  [
   "평판 간격과 유량의 세제곱 관계 | Cubic flow scaling with plate spacing",
   "넓은 평행 평판 사이의 완전 발달 정상 층류에서 점도와 폭, 길이가 일정하면 유량 Q는 압력 차 Δp와 간격 h의 세제곱에 비례합니다. 같은 압력 차에서 평균 속력이 h²에, 유로 단면적이 h에 비례하기 때문입니다. | For steady, fully developed laminar flow between wide parallel plates at fixed viscosity, width and length, Q scales as Δp times gap h cubed. At fixed pressure drop, mean speed scales as h² and area as h.",
   [
    "AI가 평판 간격을 2배로 늘리고 압력 차를 절반으로 줄인 설계를 냈습니다. 같은 점도·폭·길이에서 넓은 평판 사이 완전 발달 정상 층류의 유량은 원래의 몇 배인가요? | AI doubles a wide parallel-plate gap and halves the pressure drop. For steady fully developed laminar flow at fixed viscosity, width and length, what is the new-to-old flow rate ratio?",
    4,
    "",
    "간격 비만 세제곱합니다. | Cube only the gap ratio.",
    "유량 비는 0.5×2³=4입니다. | Flow rate ratio is 0.5×2³=4."
   ],
   [
    "넓은 평판 냉각 유로의 간격을 3 mm에서 2 mm로 줄입니다. 점도·길이·폭이 같고 완전 발달 정상 층류에서 유량을 유지하려면 기존 8 kPa 압력 차를 몇 kPa로 바꿔야 하나요? | A wide parallel-plate cooling gap narrows from 3 to 2 mm. With unchanged viscosity, length and width under steady fully developed laminar flow, what pressure drop in kPa replaces 8 kPa to maintain flow?",
    27,
    "kPa",
    "유량이 고정이면 압력 차는 간격의 세제곱에 반비례합니다. | At fixed flow, pressure drop scales inversely with gap cubed.",
    "필요한 압력 차는 8×(3/2)³=27 kPa입니다. | Required pressure drop is 8×(3/2)³=27 kPa."
   ]
  ],
  [
   "축소 모형의 레이놀즈 수 맞추기 | Matching Reynolds numbers across scales",
   "원관의 평균 속력 U, 지름 D, 동점도 ν로 Re=UD/ν를 계산합니다. 같은 Re로 모형 실험을 비교하려면 세 양의 비를 함께 맞춥니다. 다른 현상이 있으면 추가 조건이 필요할 수 있습니다. | For a circular pipe, Re=UD/ν uses mean speed U, diameter D and kinematic viscosity ν. Match their combined ratio to compare models at equal Re. Other physical effects may require further conditions.",
   [
    "AI 유동 학습 자료의 기준 속력은 3 m/s입니다. 지름을 절반, 동점도를 원래의 1.5배로 바꿀 때 같은 레이놀즈 수를 만들 속력은 몇 m/s인가요? | A flow training example for AI uses speed 3 m/s. If diameter halves and kinematic viscosity rises to 1.5 times its value, what speed in m/s keeps the same Reynolds number?",
    9,
    "m/s",
    "속력은 동점도에 비례하고 지름에 반비례합니다. | Speed scales with viscosity and inversely with diameter.",
    "새 속력은 3×1.5/0.5=9 m/s입니다. | New speed is 3×1.5/0.5=9 m/s."
   ],
   [
    "냉각 원관 모형의 지름이 원래의 1/3입니다. 동점도와 레이놀즈 수를 같게 유지할 때 원래 유량이 12 L/s이면 모형 유량은 몇 L/s인가요? | A model cooling pipe has one third the original diameter. At equal kinematic viscosity and Reynolds number, what model flow in L/s corresponds to 12 L/s in the original?",
    4,
    "L/s",
    "속력 비에 단면적 비를 곱합니다. | Multiply speed ratio by area ratio.",
    "속력은 3배, 면적은 1/9배입니다. 모형 유량은 12×3/9=4 L/s입니다. | Speed triples and area falls to 1/9. Model flow is 12×3/9=4 L/s."
   ]
  ],
  [
   "열량이 같아도 퍼짐은 다르다 | Same total heat, different spread",
   "열용량이 같은 칸에서 온도 합이 유지되어도 열점은 퍼질 수 있습니다. 각 온도에서 평균을 빼고 제곱한 값의 평균인 분산으로 온도 차이가 얼마나 줄었는지 비교합니다. | In cells of equal heat capacity, a hot spot can spread even when the temperature sum stays fixed. Measure the contrast with variance, the mean squared deviation from the mean temperature.",
   [
    "AI가 열용량이 같은 세 칸의 온도를 (20,50,20)에서 (25,40,25) °C로 예측합니다. 세 칸 전체의 온도 분산은 몇 K² 감소했나요? | AI predicts temperatures in three equal-capacity cells change from (20,50,20) to (25,40,25) °C. By how many K² does the population variance decrease?",
    150,
    "K²",
    "두 평균은 30 °C입니다. 모두 3으로 나눕니다. | Both means are 30 °C. Divide each sum by 3.",
    "처음은 (100+400+100)/3=200, 나중은 (25+100+25)/3=50입니다. 감소량은 200−50=150 K²입니다. | Initially (100+400+100)/3=200, then (25+100+25)/3=50. The drop is 200−50=150 K²."
   ],
   [
    "같은 열용량의 축열 고리 네 칸이 (10,30,10,30)에서 수치확산 뒤 (15,25,15,25) °C가 됩니다. 처음 온도 분산의 몇 %가 남았나요? | Four equal-capacity cells in a storage loop change from (10,30,10,30) to (15,25,15,25) °C through numerical diffusion. What percentage of the original temperature variance remains?",
    25,
    "%",
    "평균 20 °C에 대한 편차의 제곱을 비교하세요. | Compare squared deviations from the 20 °C mean.",
    "편차 크기가 10에서 5로 줄어 분산 비율은 100×5²/10²=25%입니다. | Deviation magnitudes fall from 10 to 5. Variance retained is 100×5²/10²=25%."
   ]
  ],
  [
   "두 격자로 오차 외삽하기 | Extrapolation from two grids",
   "격자 간격 h에서 반복 오차가 무시되고 결과가 Q(h)=Q₀+ch²라면 간격을 반으로 줄일 때 오차가 1/4이 됩니다. 두 결과로 c를 없애면 Q₀≈Q(h/2)+(Q(h/2)−Q(h))/3입니다. | With negligible iteration error and Q(h)=Q₀+ch², halving grid spacing quarters the error. Eliminate c using both results to estimate Q₀≈Q(h/2)+(Q(h/2)−Q(h))/3.",
   [
    "AI 학습용 유량을 두 격자로 계산하니 간격 h에서 8.8, h/2에서 9.1 L/s입니다. 반복 오차를 무시하고 h² 오차 모형으로 외삽한 유량은 몇 L/s인가요? | Flow labels for AI training are 8.8 L/s at spacing h and 9.1 L/s at h/2. With negligible iteration error and an h² error model, what extrapolated flow in L/s follows?",
    9.2,
    "L/s",
    "더 촘촘한 격자값에 차이의 1/3을 더합니다. | Add a third of the signed difference to the finer result.",
    "9.1+(9.1−8.8)/3=9.2 L/s입니다. | The estimate is 9.1+(9.1−8.8)/3=9.2 L/s."
   ],
   [
    "열교환기 열률이 격자 간격 h에서 53 kW, h/2에서 50 kW입니다. 반복 오차가 무시되고 오차가 h²에 비례할 때 촘촘한 격자값에서 빼야 할 보정량은 몇 kW인가요? | Heat exchanger rates are 53 kW at h and 50 kW at h/2. With negligible iteration error and error proportional to h², how many kW should be subtracted from the finer result?",
    1,
    "kW",
    "두 결과 차이는 작은 오차의 3배입니다. | The gap is three times the finer error.",
    "오차가 4배에서 1배로 줄었으므로 (53−50)/(4−1)=1 kW를 뺍니다. | Error falls from four parts to one. Subtract (53−50)/(4−1)=1 kW."
   ]
  ],
  [
   "보정이 너무 클 때의 부호 반전 | Sign reversal under overcorrection",
   "선형 유량 모형에서 불균형을 없앨 압력 변화의 α배를 적용하면 남은 유입−유출 차이는 이전의 1−α배입니다. 1보다 크고 2보다 작은 α는 차이의 부호를 바꾸면서 크기를 줄입니다. | In a linear flow model, applying α times the exact balancing pressure change leaves 1−α times the previous inflow minus outflow. For α between 1 and 2 the mismatch reverses sign and shrinks.",
   [
    "AI가 선형 모형의 정확한 압력 보정량에 1.4를 곱합니다. 처음 유입−유출이 +5 L/s라면 한 번 보정한 뒤 차이는 부호를 포함해 몇 L/s인가요? | AI scales the exact pressure correction in a linear model by 1.4. If inflow minus outflow starts at +5 L/s, what signed difference in L/s remains after one correction?",
    -2,
    "L/s",
    "남는 비율은 1−1.4입니다. | The remaining factor is 1−1.4.",
    "5×(1−1.4)=−2 L/s입니다. 이제 유출이 더 큽니다. | 5×(1−1.4)=−2 L/s. Outflow is now larger."
   ],
   [
    "냉각수 분배실의 초기 유입−유출은 −8 L/s입니다. 선형 모형에서 매번 현재 차이를 없앨 압력 보정량의 1.5배를 적용하면 두 번 뒤 차이는 몇 L/s인가요? | A cooling manifold starts with inflow minus outflow of −8 L/s. In a linear model, apply 1.5 times the current balancing correction each time. What signed difference in L/s remains after two steps?",
    -2,
    "L/s",
    "매번 −0.5를 곱합니다. | Multiply by −0.5 each time.",
    "첫 번째는 −8×(−0.5)=4, 두 번째는 4×(−0.5)=−2 L/s입니다. | First −8×(−0.5)=4, then 4×(−0.5)=−2 L/s."
   ]
  ]
 ]
};
