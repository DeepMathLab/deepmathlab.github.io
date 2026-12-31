const energyCases=[
 {
  title:['교류 부하의 전류','Current in an AC load'],
  context:['사인파 전원의 실효 전압은 12 V이고 직렬 부하의 저항은 3 Ω입니다. 이 모형에서 전류의 실효값은 12/|Z|입니다.','A sinusoidal source supplies 12 V effective voltage to a series load with 3 Ω resistance. The effective current in this model is 12/|Z|.'],
  task:['리액턴스를 −4 Ω에서 0 Ω으로 바꾸면 전류와 저항에서의 열 발생률은 어떻게 변할까요?','Change reactance from −4 Ω to 0 Ω. How do current and the rate of heating in the resistor change?'],
  steps:[
   ['처음 크기는 √(9 + 16) = 5 Ω입니다. 전류는 12/5 = 2.4 A입니다.','The initial magnitude is √(9 + 16) = 5 Ω. Current is 12/5 = 2.4 A.'],
   ['X가 0이면 크기는 3 Ω, 전류는 12/3 = 4 A입니다.','At zero reactance the magnitude is 3 Ω and the current is 12/3 = 4 A.'],
   ['저항의 발열률은 전류의 제곱에 저항을 곱합니다. 2.4² × 3 = 17.28 W에서 4² × 3 = 48 W로 커져요.','Multiply squared current by resistance. Heating rises from 2.4² × 3 = 17.28 W to 4² × 3 = 48 W.']
  ],
  deeper:['X를 +4 Ω으로 옮겨 보세요. 전류의 크기와 저항 발열률은 −4 Ω일 때와 같지만 전압과 전류 사이 위상 차이의 부호가 바뀝니다.','At +4 Ω the current magnitude and resistor heating match the −4 Ω case. The phase difference between voltage and current changes sign.'],
  values:[-4],compare:[0]
 },
 {
  title:['두 유도 전압의 합','Adding induced voltages'],
  context:['한 발전기 모형에서 두 코일이 각각 같은 주파수로 실효 전압 4 V를 만듭니다. 직렬로 더한 전압을 4 Ω 저항에 걸고 내부 손실은 무시합니다.','Two coils in a generator model each produce 4 V effective voltage at the same frequency. Apply their series sum across 4 Ω and ignore internal losses.'],
  task:['위상 차가 0°에서 120°로 커지면 저항의 소비 전력은 처음의 몇 배가 될까요?','As phase separation grows from 0° to 120°, what fraction of the initial resistor power remains?'],
  steps:[
   ['0°에서는 합의 크기가 8 V라서 전력은 8²/4 = 16 W입니다.','At 0° the sum has magnitude 8 V, so power is 8²/4 = 16 W.'],
   ['120°에서 실수부는 2 V, 허수부는 2√3 V입니다. 합의 크기는 √(4 + 12) = 4 V입니다.','At 120° the real part is 2 V and the imaginary part is 2√3 V. The magnitude is √(4 + 12) = 4 V.'],
   ['전력은 4²/4 = 4 W입니다. 전압의 크기는 절반이 되고 전력은 1/4이 남아요.','Power is 4²/4 = 4 W. Halving voltage magnitude leaves one quarter of the power.']
  ],
  deeper:['90°에서 두 화살표는 직각입니다. 합의 크기는 4√2 V이고 전력은 8 W입니다.','At 90° the arrows are perpendicular. The magnitude is 4√2 V and the power is 8 W.'],
  values:[0],compare:[120]
 },
 {
  title:['발전기 센서의 작은 변화','Small changes in a generator sensor'],
  context:['발전기 진동 센서의 두 신호를 단위 없는 복소수 z로 묶고 제곱하는 신호 처리 모형입니다. z = 1 + i에서 입력 변화 h에 대한 출력 변화의 근삿값은 2zh입니다.','A generator monitor combines two vibration signals into a dimensionless complex input z and squares it. At z = 1 + i, approximate the output change for step h by 2zh.'],
  task:['걸음 방향을 0°에 두세요. 걸음 크기를 0.2에서 0.1로 줄이면 출력 변화의 절대오차가 0.015 이하가 될까요?','Keep the direction at 0°. If the step shrinks from 0.2 to 0.1, does the absolute error in the output change fall to 0.015 or less?'],
  steps:[
   ['정확한 변화는 2zh + h²입니다. 화면의 거리는 차분몫의 오차 |h|이고 출력 변화의 오차는 여기에 |h|를 곱합니다.','The exact change is 2zh + h². The plotted distance is quotient error |h|. Multiply by |h| for error in the output change.'],
   ['처음 출력 오차는 0.2 × 0.2 = 0.04라서 기준을 넘습니다.','The initial output error is 0.2 × 0.2 = 0.04, over the limit.'],
   ['걸음을 절반으로 줄이면 0.1 × 0.1 = 0.01입니다. 오차는 1/4로 줄어 기준에 맞아요.','Halving the step gives 0.1 × 0.1 = 0.01. The error falls to one quarter and meets the limit.']
  ],
  deeper:['걸음 방향을 90°로 바꾸면 h²의 부호는 바뀌지만 |h²|은 그대로입니다. 이 오차는 센서 자체의 측정 오차와 구분합니다.','A turn to 90° reverses the sign of h² but preserves |h²|. This approximation error is separate from any sensor measurement error.'],
  values:[.2,0],compare:[0.1,0],direction:-1
 },
 {
  title:['원형 판을 통과하는 열','Heat across a circular arc'],
  context:['얇은 원판 중심에서 120 W의 열이 모든 방향으로 균일하게 퍼지는 정상 상태입니다. 표면 손실은 없습니다. 반지름 1 m의 원호를 통해 바깥으로 나가는 열의 비율은 원주 비율입니다.','Heat flows steadily and uniformly in all directions from a 120 W source at the center of a thin plate. With no surface losses, the heat fraction crossing a radius 1 m arc equals its fraction of the circle.'],
  task:['원호가 90°와 180°일 때 각각 50 W 이상이 통과할까요? 적분의 허수부로 확인하세요.','Does at least 50 W cross the arc at 90° and at 180°? Use the imaginary part of the integral.'],
  steps:[
   ['허수부는 회전 각도 θ입니다. 한 바퀴의 2π로 나누면 전체 열에 대한 비율입니다.','The imaginary part equals the sweep θ. Dividing by 2π for a full turn gives the heat fraction.'],
   ['90°면 θ = π/2입니다. 120 × 1/4 = 30 W라서 기준에 못 미칩니다.','At 90°, θ = π/2. This gives 120 × 1/4 = 30 W, below the target.'],
   ['180°면 θ = π입니다. 120 × 1/2 = 60 W로 기준을 넘어요.','At 180°, θ = π. This gives 120 × 1/2 = 60 W, above the target.']
  ],
  deeper:['목표 비율은 50/120입니다. 이 비율에 360°를 곱하면 150°가 나옵니다. 방향마다 열 흐름이 다르면 이 단순 비례식은 성립하지 않을 수 있어요.','The target fraction is 50/120. Multiply by 360° to get 150°. This simple proportion may fail for uneven heat flow.'],
  values:[90],compare:[180]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["두 단계의 위상 보정","Two stages of phase correction"],"context":["전력 계측기의 같은 주파수에서 동일한 선형 증폭기 두 개를 직렬로 연결합니다. 전체 복소 이득은 각 단계 이득의 곱이고 크기는 4입니다.","Cascade two identical linear amplifiers in a power meter at one fixed frequency. Their complex gains multiply to an overall magnitude of 4."],"task":["전체 목표 위상을 120°에서 240°로 바꾸면 첫 근을 따르는 각 단계의 위상과 실수부는 어떻게 될까요?","When the target moves from 120° to 240°, how do the phase and real part of each stage change along the first root?"],"steps":[["단계마다 크기는 √4 = 2로 고정됩니다.","Each stage keeps magnitude √4 = 2."],["처음 위상은 60°이고 실수부는 2 cos 60° = 1입니다.","Initially the phase is 60° and the real part is 2 cos 60° = 1."],["나중 위상은 120°이고 실수부는 2 cos 120° = −1입니다.","Finally the phase is 120° and the real part is 2 cos 120° = −1."]],"deeper":["한 단계만 반대 근을 쓰면? 곱에 −1이 한 번 붙어 전체 위상이 목표에서 180° 벗어납니다.","If only one stage uses the other root, the product gains a factor of −1 and the overall phase shifts by 180° from target."],"values":[120],"compare":[240],"control":0,"direction":1},
{"title":["계측기의 두 채널 보정","Balancing meter channels"],"context":["교류 계측기의 직교하는 두 전압 채널에 실축과 허축 방향으로 각각 5 V 변화를 따로 가합니다. 두 채널의 무차원 이득은 위 차분몫과 같습니다.","Apply separate 5 V changes along the real and imaginary axes of an AC meter. The two perpendicular channels have dimensionless gains equal to the two quotients."],"task":["a를 0.2에서 0으로 보정하면 두 출력 변화량의 크기 차이는 얼마나 줄어들까요?","How much does the gap in output change magnitudes shrink when a is corrected from 0.2 to zero?"],"steps":[["실축 입력의 출력 변화는 1.2 × 5 = 6 V입니다.","The real input produces a change of 1.2 × 5 = 6 V."],["허축에서는 0.8 × 5 = 4 V라서 차이는 2 V입니다.","The imaginary input gives 0.8 × 5 = 4 V, a 2 V gap."],["보정 후 둘 다 5 V가 되어 차이가 2 V 줄어듭니다.","After correction both changes are 5 V, closing the 2 V gap."]],"deeper":["a = −0.2로 바꾸면? 두 채널의 이득만 맞바뀌어 크기 차이는 여전히 2 V입니다.","At a = −0.2 the channel gains exchange places, leaving the same 2 V gap."],"values":[0.2],"compare":[0],"control":0,"direction":-1},
{"title":["전력 계측 필터의 근사","Approximating a power meter filter"],"context":["기준 주파수 100 Hz인 필터를 50 Hz에서 사용합니다. 복소 전압 응답의 상대오차를 10% 이하로 맞추려 합니다. 입력 전압은 0이 아닙니다.","A filter with a 100 Hz reference operates at 50 Hz. We want relative error in the complex voltage response at or below 10%. The input voltage is nonzero."],"task":["일차식과 삼차식 중 어느 쪽이 기준을 충족할까요?","Which meets the requirement, a linear or cubic approximation?"],"steps":[["두 식 모두 주파수비는 50 Hz ÷ 100 Hz = 0.5입니다.","Both use the ratio 50 Hz ÷ 100 Hz = 0.5."],["일차식의 오차는 0.5² = 25%로 10%를 넘습니다.","The linear error of 0.5² = 25% exceeds 10%."],["삼차식은 0.5⁴ = 6.25%로 기준에 맞습니다.","The cubic gives 0.5⁴ = 6.25%, meeting the limit."]],"deeper":["100 Hz에서도 효과가 있을까요? t = 1이라 어느 차수에서나 상대오차가 100%입니다. 필터의 정확한 응답은 이때도 유한합니다.","Does this help at 100 Hz? With t = 1 the relative error is 100% at every degree, even though the exact filter response stays finite."],"values":[1,0.5],"compare":[3,0.5],"control":0,"direction":1},
{"title":["점열원을 둘러싼 검사선","A contour around a point heat source"],"context":["얇은 판에서 60 W 점열원의 열이 방사형으로 퍼집니다. 두께를 포함한 열류 성분을 f = qₓ − iqᵧ로 쓰면 c = 60/(2π) W입니다. 다른 열원과 손실은 없습니다.","A 60 W point source spreads heat radially in a thin plate. For thickness integrated flow f = qₓ − iqᵧ, set c = 60/(2π) W. There are no other sources or losses."],"task":["반지름 2.5 m인 원에서 열원의 중심 거리가 2 m에서 4 m로 바뀌면 순 열유출률은 어떻게 될까요?","For a circle of radius 2.5 m, how does net outward heat flow change as the source moves from 2 m to 4 m from the center?"],"steps":[["적분의 허수부는 qₓ dy − qᵧ dx를 더한 값으로 바깥을 향한 순 열유출률입니다.","The imaginary part adds qₓ dy − qᵧ dx around the circle, giving net outward heat flow in watts."],["2 m에서는 N = 1이므로 2π × 60/(2π) = 60 W입니다.","At 2 m, N = 1 gives 2π × 60/(2π) = 60 W."],["4 m에서는 N = 0이므로 들어오고 나가는 양이 상쇄되어 0 W입니다.","At 4 m, N = 0 and incoming and outgoing flow cancel to give 0 W."]],"deeper":["검사선을 시계 방향으로 따라가면? 적분 부호가 뒤집혀 허수부는 안쪽을 향한 순 열류를 나타냅니다.","What if the contour runs clockwise? The integral changes sign and the imaginary part now measures net inward flow."],"values":[2,2.5],"compare":[4,2.5],"control":0,"direction":1}
);
