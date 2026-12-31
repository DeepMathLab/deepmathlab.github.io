const power=x=>x*(4-x);
const units=[
 {
  title:t('순간변화율','Instantaneous rate'),
  idea:t('햇빛이 변하면 태양광의 출력도 달라집니다. 네 시간 동안의 출력을 아래처럼 단순화해 볼까요? t는 경과 시간이고 P는 지금 생산하는 전력입니다.','Sunlight changes throughout the day. Model four hours of solar power with the curve below. Here t is elapsed time and P is power right now.'),
  formula:'P(t) = t(4 − t),　P′(t) = 4 − 2t',
  how:t('가까운 두 점의 높이 차를 시간 차로 나누면 평균변화율입니다. 두 점을 한없이 가깝게 할 때 얻는 기울기를 미분계수라고 해요. 시각을 옮겨 접선이 수평인 곳을 찾아보세요.','Divide the change in power by the time between two readings. As those times approach each other the slope approaches the derivative. Move the time until the tangent is horizontal.'),
  params:[[t('시각 t','Time t'),0,4,.1,1,'h']],
  graph(x){
   const slope=4-2*x,g=new Graph(0,4,0,5,'t (h)','P (kW)',4,5);
   g.curve(power);g.line([[0,power(x)-x*slope],[4,power(x)+(4-x)*slope]],orange,2.8);
   g.dot(x,power(x));
   return chart(g,[[blue,t('출력','Power')],[orange,t('접선','Tangent')]],[[t('현재 출력','Current power'),fmt(power(x))+' kW'],[t('기울기','Slope'),fmt(slope)+' kW/h']],
    t(`4 − 2 × ${x} = ${fmt(slope)}입니다. `,`4 − 2 × ${x} = ${fmt(slope)}. `)+(slope>0?t('출력이 증가하고 있어요.','Power is increasing.'):slope<0?t('출력이 감소하고 있어요.','Power is decreasing.'):t('기울기가 양수에서 음수로 바뀌는 꼭대기입니다.','The slope changes from positive to negative here, so power peaks.')),[power(x),slope]);
  },
  hint:t('3시간에서 그래프의 높이와 접선의 기울기를 구별하세요. 접선은 오른쪽으로 갈수록 어느 쪽으로 기울까요?','Distinguish height from slope at hour three. Which way does the tangent tilt as you move right?'),
  quiz:[t('3시간 뒤의 기울기는 얼마일까요?','What is the slope after three hours?'),['−2 kW/h','0 kW/h','3 kW/h'],0,t('4 − 2 × 3 = −2입니다. 그때의 출력은 3 kW로 여전히 양수예요.','4 − 2 × 3 = −2. Power itself is still positive at 3 kW.')]
 },
 {
  title:t('유량과 누적량','Accumulation'),
  idea:t('펌프를 켤 때 탱크에 물이 1 m³ 있습니다. 유량 Q는 일정합니다. 탱크 용량은 21 m³ 이상이고 새거나 나가는 물은 없다고 가정합니다.','A tank holds 1 m³ when a pump starts. Assume a constant inflow Q, at least 21 m³ of capacity and no outflow.'),
  formula:'V(t) = 1 + ∫₀ᵗ Q ds = 1 + Qt',
  how:t('가로축은 시간, 세로축은 분당 들어오는 물의 양입니다. 직사각형의 넓이가 새로 들어온 물의 부피예요. 이처럼 작은 변화량을 쌓아 합하는 계산을 적분이라고 합니다.','The rectangle has width in minutes and height in cubic metres per minute. Its area gives the added volume. Adding up small changes like this is integration.'),
  params:[[t('펌프 작동 시간','Pumping time'),0,5,.1,3,'min'],[t('유량 Q','Inflow Q'),.5,4,.5,2,'m³/min']],
  graph(x,q){
    const g=new Graph(0,5,0,5,'t (min)','Q (m³/min)',5,5);
    g.bar(x/2,x,q,'#9bd5ee');g.line([[0,q],[5,q]]);g.line([[x,0],[x,q]],orange);g.dot(x,q);
    return chart(g,[[blue,t('유량','Flow rate')],['#65b4dc',t('들어온 부피','Added volume')]],[[t('유입 부피','Volume added'),fmt(q*x)+' m³'],[t('탱크 속 물','In tank'),fmt(1+q*x)+' m³']],t(`처음 부피까지 더하면 1 + ${q} × ${x} = ${fmt(1+q*x)} m³입니다.`,`Include the starting volume to get 1 + ${q} × ${x} = ${fmt(1+q*x)} m³.`),[q*x,1+q*x]);
  },
  hint:t('유량에 시간을 곱한 값은 새로 들어온 양입니다. 펌프를 켜기 전에 탱크에 무엇이 있었나요?','Flow times duration gives the added volume. What was already in the tank when the pump started?'),
  quiz:[t('분당 3 m³씩 2분 동안 물을 넣으면 전체 부피는?','What is the total volume after 2 minutes at 3 m³/min?'),['5 m³','6 m³','7 m³'],2,t('처음 1 m³에 새로 들어온 6 m³를 더합니다.','Add the new 6 m³ to the initial 1 m³.')]
 },
 {
  title:t('전력과 에너지','Power and energy'),
  idea:t('발전량을 구하려면 출력이 얼마 동안 지속됐는지 살펴봐야 합니다. 출력이 계속 달라질 때는 곡선 아래의 넓이로 에너지를 구합니다.','Energy depends on how long each power level lasts. For continuously changing power, integrate the area beneath the curve.'),
  formula:'E(t) = ∫₀ᵗ (4s − s²) ds = 2t² − t³/3',
  how:t('작은 시간 동안의 발전량은 대략 출력과 시간 폭의 곱입니다. 폭을 줄여 이 넓이들을 합하면 정확한 적분에 다가갑니다. E를 미분하면 다시 P가 돼요.','Over a short interval the energy is approximately power times its duration. Summing thinner slices approaches the integral. Differentiating E gives P again.'),
  params:[[t('누적 시간','Elapsed time'),0,4,.1,4,'h']],
  graph(x){
   const e=2*x*x-x**3/3,g=new Graph(0,4,0,5,'t (h)','P (kW)',4,5);
   g.area([[0,0],...range(101,i=>[i*x/100,power(i*x/100)]),[x,0]],green,.29);
   g.curve(power);g.line([[x,0],[x,power(x)]],orange);g.dot(x,power(x));
   return chart(g,[[blue,t('출력','Power')],[green,t('누적 에너지','Energy to date')]],[[t('현재 출력','Power now'),fmt(power(x))+' kW'],[t('발전량','Energy'),fmt(e)+' kWh']],t(`0부터 ${x}시간까지의 넓이는 약 ${fmt(e)} kWh입니다. 출력이 양수이면 발전량은 계속 늘어납니다.`,`The area up to ${x} h is about ${fmt(e)} kWh. Energy keeps increasing whenever power is positive.`),[power(x),e]);
  },
  hint:t('네 시간 내내 꼭대기 높이가 유지됐을까요? 누적식 E에 마지막 시각을 넣어 보세요.','Was power at its peak for all four hours? Substitute the final time into the cumulative energy formula E.'),
  quiz:[t('4시간 동안 생산한 총에너지는?','What is the total energy in four hours?'),['4 kWh','32/3 kWh','16 kWh'],1,t('2 × 4² − 4³/3 = 32/3입니다. 16 kWh는 최대 출력이 계속 유지될 때의 값이에요.','2 × 4² − 4³/3 = 32/3. A total of 16 kWh would require peak power for all four hours.')]
 },
 {
  title:t('최대 넓이 설계','Design for maximum area'),
  idea:t('한쪽에 벽이 있는 직사각형 발전 설비 부지의 나머지 세 변에 울타리 20 m를 씁니다. 벽에 수직인 두 변의 길이를 각각 x라고 합시다.','A wall provides one side of a rectangular solar equipment yard. Use 20 m of fence on the other three sides. Each side perpendicular to the wall has length x.'),
  formula:'A(x) = x(20 − 2x),　A′(x) = 20 − 4x',
  how:t('벽과 나란한 변에는 20 − 2x만큼의 울타리가 남습니다. x가 0이나 10이면 넓이가 0이 됩니다. 중간에서 기울기가 양수에서 음수로 바뀌는 곳을 찾으세요.','The remaining side measures 20 − 2x. At either endpoint, 0 or 10, the area vanishes. Find where the slope changes from positive to negative.'),
  params:[[t('깊이 x','Depth x'),0,10,.25,5,'m']],
  graph(x){
   const a=x*(20-2*x),g=new Graph(0,10,0,60,'x (m)','A (m²)',5,6);
   g.curve(u=>u*(20-2*u));g.line([[x,0],[x,a]],orange,2,'5 5');g.dot(x,a);
   return chart(g,[[blue,t('넓이','Area')],[orange,t('현재 설계','Selected design')]],[[t('남는 한 변','Third side'),fmt(20-2*x)+' m'],[t('넓이','Area'),fmt(a)+' m²'],[t('기울기','Slope'),fmt(20-4*x)+' m']],t(`최대 넓이 50 m²와의 차는 2(x − 5)² = ${fmt(50-a)} m²입니다.`,`The shortfall from 50 m² is 2(x − 5)² = ${fmt(50-a)} m².`),[20-2*x,a,20-4*x]);
  },
  hint:t('깊이 한 단위를 늘리면 나머지 한 변은 얼마나 짧아질까요? 넓이의 기울기가 부호를 바꾸는 곳을 찾으세요.','How much shorter does the remaining side get for each extra unit of depth? Look for a sign change in the area slope.'),
  quiz:[t('부지가 가장 넓을 때 깊이와 나머지 한 변의 길이는?','Which dimensions maximize area?'),['4 m × 12 m','5 m × 10 m','6 m × 8 m'],1,t('20 − 4x = 0을 풀면 x = 5입니다. 남은 한 변은 10 m가 됩니다.','Solving 20 − 4x = 0 gives x = 5. The remaining side is 10 m.')]
 }
];
