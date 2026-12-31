const f=x=>x*x-2;
const units=[
 {
  title:t('이분법과 전류','Bisection for current'),
  idea:t('저항 1 Ω에서 소비 전력이 2 W가 되도록 양의 전류 I를 구합니다. 전력 P = I²R에서 I² = 2를 얻습니다. 1 A에서는 전력이 부족하고 2 A에서는 넘칩니다.','Find the positive current I that produces 2 W in a 1 Ω resistor. The rule P = I²R gives I² = 2. At 1 A power is too low and at 2 A it is too high.'),
  formula:'f(I) = I² − 2,　m = (a + b) / 2',
  how:t('연속인 함수의 양 끝 부호가 다르면 사이에 0이 있습니다. 중점에서 함숫값이 0이면 답을 찾은 거예요. 아니면 중점의 함숫값과 부호가 같은 쪽 끝을 중점으로 바꿔요. 남은 구간의 중점이 추정값입니다.','A continuous function with opposite signs at the endpoints has a zero in between. If the midpoint gives zero, stop. Otherwise replace the endpoint whose function value has the same sign as the midpoint value. Estimate with the midpoint of the remaining interval.'),
  params:[[t('반으로 나눈 횟수','Halvings'),0,12,1,1,'']],
  graph(n){
   let a=1,b=2;
   for(let i=0;i<n;i++){const m=(a+b)/2;if(f(m)>0)b=m;else a=m}
   const m=(a+b)/2,g=new Graph(1,2,-1,2,'I (A)','f (W)',4,3);
   g.bar(m,b-a,2,'#c5e8e0',-1);g.curve(f);g.line([[a,0],[b,0]],green,6);g.dot(m,f(m));
   return chart(g,[[blue,'f(I)'],[green,t('남은 구간','Bracket')],[orange,t('중점에서의 값','At midpoint')]],[[t('추정값','Estimate'),fmt(m,13)+' A'],[t('오차 상한','Error bound'),'≤ '+fmt((b-a)/2,13)+' A']],t(`현재 구간은 [${fmt(a,12)}, ${fmt(b,12)}] A입니다. 이 안에 답이 있으므로 중점과 답 사이의 거리는 구간 길이의 절반 이하여야 합니다.`,`The interval is [${fmt(a,12)}, ${fmt(b,12)}] A. It contains the root, so the midpoint error is no greater than half the width.`),[m,(b-a)/2]);
  },
  hint:t('중점과 양 끝에서 함수의 부호를 확인하세요. 어느 쪽 절반의 양 끝에서 부호가 달라지나요?','Check signs at the midpoint and both ends. Which half has opposite signs at its endpoints?'),
  quiz:[t('처음 [1, 2]를 한 번 나누어 남긴 구간은?','Which interval survives the first halving of [1, 2]?'),['[1, 1.5]','[1.5, 2]','[1.25, 1.75]'],0,t('f(1.5) = 0.25로 양수입니다. f(1)이 음수이므로 왼쪽 절반을 남겨요.','Since f(1.5) = 0.25 is positive and f(1) is negative, keep the left half.')]
 },
 {
  title:t('사다리꼴과 에너지','Trapezoids and energy'),
  idea:t('두 시간 동안 출력이 P(t) = t² kW로 늘어나는 발전기를 생각해 보세요. 일정 간격으로 측정한 출력만으로 발전량을 어떻게 추정할까요?','Model a generator with power P(t) = t² kW over two hours. How could we estimate energy using only evenly spaced readings?'),
  formula:'h = 2/n,　ΔE ≈ h × (P₁ + P₂) / 2',
  how:t('한 구간 양 끝의 전력 P₁, P₂를 평균한 뒤 시간 폭 h를 곱합니다. 이 사다리꼴 넓이를 n개 더한 값과 정확한 적분 2³/3 = 8/3 kWh를 비교해 보세요.','Average the two endpoint powers P₁ and P₂ and multiply by interval width h. Sum these n trapezoid areas and compare with the exact integral, 2³/3 = 8/3 kWh.'),
  params:[[t('구간 수 n','Intervals n'),1,32,1,2,'']],
  graph(n){
   const h=2/n,g=new Graph(0,2,0,4,'t (h)','P (kW)');
   let e=0;
   for(let i=0;i<n;i++){
    const a=i*h,b=(i+1)*h;e+=h*(a*a+b*b)/2;
    const ps=[[a,0],[a,a*a],[b,b*b],[b,0]];
    g.area(ps,orange,.14);g.line(ps,orange,1.8);
   }
   g.curve(x=>x*x);
   return chart(g,[[blue,t('실제 곡선','Power curve')],[orange,t('사다리꼴','Trapezoids')]],[[t('시간 폭','Width'),fmt(h)+' h'],[t('추정 발전량','Estimate'),fmt(e,5)+' kWh'],[t('절대오차','Absolute error'),fmt(abs(e-8/3),6)+' kWh']],t('이 곡선은 두 끝을 이은 직선 아래에 있어 추정값이 큽니다. 구간 수를 두 배로 늘리면 이 문제의 오차는 1/4이 됩니다.','Here the curve lies below the straight chords, so the estimate is high. For this curve, doubling the interval count quarters the error.'),[h,e,abs(e-8/3)]);
  },
  hint:t('각 구간에서 양 끝의 출력을 평균한 뒤 시간 폭을 곱하세요. 가운데 측정값은 어느 구간에 쓰이나요?','Average the endpoint powers in each interval and multiply by its duration. Which intervals use the middle reading?'),
  quiz:[t('두 구간의 시간 폭이 각각 1시간이라면 추정 에너지는?','What is the estimate with two one-hour intervals?'),['8/3 kWh','3 kWh','4 kWh'],1,t('측정값 0, 1, 4를 이용하면 (0 + 1)/2 + (1 + 4)/2 = 3입니다.','The powers are 0, 1 and 4. The sum is (0 + 1)/2 + (1 + 4)/2 = 3.')]
 },
 {
  title:t('접선으로 찾는 뉴턴법','Newton’s method'),
  idea:t('첫 실험과 같은 1 Ω 저항에서 f(I) = I² − 2가 0이 되는 양의 전류를 구합니다. 곡선을 가까이에서 보면 거의 직선인 점을 이용해 보세요.','Again seek the positive current that makes f(I) = I² − 2 zero for a 1 Ω resistor. Zoom in mentally on the curve. Near a point, it is almost straight.'),
  formula:'Iₙ₊₁ = Iₙ − f(Iₙ) / (2Iₙ)',
  how:t('현재 점에서 기울기가 2I인 접선을 긋고 가로축과 만나는 전류를 다음 값으로 씁니다. 이 문제에서는 양수에서 시작합니다. 일반적인 함수에서는 기울기가 0이면 이 식을 쓸 수 없어요.','Draw the tangent of slope 2I at the current point. Its horizontal-axis intercept becomes the next estimate. Start positive here. For other functions, a zero slope makes the update undefined.'),
  params:[[t('갱신 횟수 n','Updates n'),0,5,1,1,''],[t('시작 전류','Starting current'),1,2,.1,2,'A']],
  graph(n,x){
   const start=x;
   const g=new Graph(.8,2.2,-1.5,3,'I (A)','f (W)',4,3);g.curve(f);
   for(let i=0;i<n;i++){
    const y=x-f(x)/(2*x);
    g.line([[x,0],[x,f(x)],[y,0]],orange,2.5);g.dot(x,f(x),orange,4);x=y;
   }
   g.dot(x,0,green,6);
   const error=abs(x-sqrt(2));
   return chart(g,[[blue,'f(I)'],[orange,t('갱신 경로','Updates')],[green,t('추정값','Estimate')]],[[t('추정값','Current'),fmt(x,10)+' A'],[t('전류 절대오차','Current error'),(error<1e-12?'< 10⁻¹²':fmt(error,8))+' A']],t(`시작 전류 ${fmt(start)} A에서 ${n}회 갱신했습니다. 전류 오차는 √2 A까지의 거리예요. 전력 오차 |I² − 2|는 약 ${fmt(1000*abs(f(x)),6)} mW입니다.`,`After ${n} ${n===1?'update':'updates'} from ${fmt(start)} A, current error is the distance to √2 A. The power error |I² − 2| is about ${fmt(1000*abs(f(x)),6)} mW.`),[x,error]);
  },
  hint:t('시작점에서 함수값과 접선의 기울기를 각각 구하세요. 접선은 시작점의 어느 쪽에서 가로축과 만날까요?','Evaluate the function and tangent slope at the starting point. On which side does the tangent cross the horizontal axis?'),
  quiz:[t('1 A에서 시작하면 한 번 갱신한 전류는?','Start at 1 A. What is the first update?'),['0.5 A','1 A','1.5 A'],2,t('f(1) = −1, 기울기는 2이므로 1 − (−1)/2 = 1.5입니다.','With f(1) = −1 and slope 2, we get 1 − (−1)/2 = 1.5.')]
 },
 {
  title:t('오일러법과 냉각','Euler cooling'),
  idea:t('60°C인 부품을 20°C의 공기 중에 둡니다. 매 순간 온도 차의 0.1배가 분당 온도 감소율이라고 가정합니다. 10분 후 온도를 예측해 봅시다.','A component at 60°C cools in air at 20°C. Assume that the instantaneous rate of temperature loss in degrees per minute is 0.1 times the temperature gap. Predict the temperature after 10 minutes.'),
  formula:'T′ = −0.1(T − 20),　Tₙ₊₁ = Tₙ + hT′ₙ',
  how:t('현재 기울기를 h분 동안 그대로 쓴 뒤 새 기울기를 구합니다. 이 과정을 n번 반복하는 것이 오일러법입니다. 정확한 해 20 + 40e^(−0.1t)와 비교하세요.','Use the current slope for h minutes, then compute a new slope. Repeat n times. This is Euler’s method. Compare with the exact solution 20 + 40e^(−0.1t).'),
  params:[[t('시간 구간 수 n','Steps in 10 min'),1,40,1,5,'']],
  graph(n){
   const h=10/n,exact=x=>20+40*exp(-.1*x),g=new Graph(0,10,20,60,'t (min)','T (°C)',5,4),points=[[0,60]];
   let v=60;
   for(let i=1;i<=n;i++){v-=.1*h*(v-20);points.push([i*h,v])}
   g.curve(exact);g.line(points,orange);points.forEach(([x,y])=>g.dot(x,y,orange,n<=15?4:2.5));
   return chart(g,[[blue,t('정확해','Exact')],[orange,t('오일러법','Euler')]],[[t('한 걸음 h','Step h'),fmt(h)+' min'],[t('10분 후 예측','Estimate'),fmt(v)+' °C'],[t('절대오차','Absolute error'),fmt(abs(v-exact(10)))+' °C']],t(`정확한 온도는 약 ${fmt(exact(10))}°C입니다. 실제 모형에서는 식을수록 냉각이 느려져요. 처음의 가파른 기울기를 오래 쓰면 너무 낮게 예측합니다.`,`The exact temperature is about ${fmt(exact(10))}°C. Cooling slows as the part cools. Holding the steeper starting slope for too long gives an underestimate.`),[h,v,abs(v-exact(10))]);
  },
  hint:t('처음의 온도 차에서 분당 변화율을 구하세요. 이 기울기를 몇 분 동안 적용해야 하나요?','Use the initial temperature gap to find the change per minute. For how many minutes do you apply that slope?'),
  quiz:[t('h = 2분일 때 첫 걸음에서 예측한 온도는?','For h = 2 min, what temperature does the first step predict?'),['52 °C','56 °C','58 °C'],0,t('처음 기울기는 −4°C/min입니다. 60 + 2 × (−4) = 52입니다.','The initial slope is −4°C/min. Thus 60 + 2 × (−4) = 52.')]
 }
];
