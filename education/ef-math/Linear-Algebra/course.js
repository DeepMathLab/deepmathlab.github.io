const units=[
 {
  title:t('기계의 운전 시간','Machine run times'),
  idea:t('기계 A와 B가 전원 1에서 각각 2, 1 kW를, 전원 2에서 각각 1, 3 kW를 씁니다. 두 전원의 사용량 a, b를 알면 운전 시간 x, y를 구할 수 있을까요?','Machines A and B draw 2 and 1 kW from source 1, and 1 and 3 kW from source 2. Can energy totals a and b reveal the run times x and y?'),
  formula:'2x + y = a,　x + 3y = b',
  how:t('전력에 시간을 곱하면 에너지입니다. 두 식의 계수를 행으로 나란히 적은 표가 행렬입니다. 둘째 식을 두 배 한 뒤 첫째 식을 빼면 x가 사라지고 5y = 2b − a가 남아요.','Power times time gives energy. The coefficients in these two rows form a matrix. Double the second equation and subtract the first to eliminate x. That leaves 5y = 2b − a.'),
  params:[[t('전원 1의 에너지 a','Energy a'),3,6,.1,5,'kWh'],[t('전원 2의 에너지 b','Energy b'),3,6,.1,5,'kWh']],
  graph(a,b){
   const x=(3*a-b)/5,y=(2*b-a)/5,g=new Graph(0,4,0,4,'x (h)','y (h)');
   g.curve(u=>a-2*u);g.curve(u=>(b-u)/3,green);g.dot(x,y);
   return chart(g,[[blue,'2x + y = '+a],[green,'x + 3y = '+b],[orange,t('교점','Solution')]],[[t('기계 A','Machine A'),fmt(x)+' h'],[t('기계 B','Machine B'),fmt(y)+' h']],t(`두 직선이 만나는 점에서 두 식이 모두 맞습니다. y = ${fmt(y)}를 둘째 식에 넣으면 x = ${b} − 3 × ${fmt(y)}입니다.`,`Both equations hold at the intersection. Substitute y = ${fmt(y)} in the second equation to get x = ${b} − 3 × ${fmt(y)}.`),[x,y]);
  },
  hint:t('각 후보의 첫 시간을 x, 둘째 시간을 y에 넣으세요. 두 전원의 사용량을 모두 만족하나요?','Substitute the first time for x and the second for y. Does each candidate match both energy readings?'),
  quiz:[t('두 전원에서 각각 5 kWh를 썼다면 A와 B의 운전 시간은?','If each source delivered 5 kWh, how long did A and B run, in order?'),['1 h, 2 h','2 h, 1 h','1 h, 1 h'],1,t('5y = 2 × 5 − 5 = 5이므로 y = 1이고 x = 5 − 3 = 2입니다.','From 5y = 2 × 5 − 5 = 5 we get y = 1. Then x = 5 − 3 = 2.')]
 },
 {
  title:t('로봇 팔 회전','Robot arm rotation'),
  idea:t('원점에 고정된 로봇 팔의 끝점이 (2, 1) m에 있습니다. 반시계 방향으로 θ만큼 돌리면 새 끝점 (X, Y)는 어디에 있을까요?','A robot arm pivots at the origin. Its tip starts at (2, 1) m. Where does the tip (X, Y) land after turning counterclockwise by θ?'),
  formula:'X = 2 cos θ − sin θ,　Y = 2 sin θ + cos θ',
  how:t('오른쪽 한 칸은 (cos θ, sin θ)로, 위쪽 한 칸은 (−sin θ, cos θ)로 돌아갑니다. 이 두 열을 모으면 회전 행렬입니다. 첫 열을 두 배 한 뒤 둘째 열을 더하세요.','The rightward unit step becomes (cos θ, sin θ). The upward step becomes (−sin θ, cos θ). These are the columns of a rotation matrix. Add twice the first column to the second.'),
  params:[[t('회전각 θ','Angle θ'),0,360,5,90,'°']],
  graph(a){
   const c=cos(rad(a)),s=sin(rad(a)),x=2*c-s,y=2*s+c,g=new Graph(-3,3,-3,3,'x (m)','y (m)',6,6,true);
   g.line(range(121,i=>[sqrt(5)*cos(i*PI/60),sqrt(5)*sin(i*PI/60)]),slate,2,'4 6');
   g.arrow(0,0,2,1);g.arrow(0,0,x,y,orange);g.dot(0,0,slate);
   return chart(g,[[blue,t('처음','Start')],[orange,t('회전 후','Rotated')]],[[t('끝점','Tip'),`(${fmt(x,2)}, ${fmt(y,2)}) m`],[t('회전축에서 끝점까지','Pivot-to-tip distance'),fmt(hypot(x,y))+' m']],t('회전해도 X² + Y² = 5가 유지됩니다. 끝점은 반지름이 √5 m인 원을 따라가요.','Rotation preserves X² + Y² = 5, so the tip traces a circle of radius √5 m.'),[[x,y],hypot(x,y)]);
  },
  hint:t('오른쪽으로 뻗은 성분과 위로 뻗은 성분이 반시계 방향으로 한 직각씩 돌면 각각 어디를 향할까요?','Turn the rightward and upward components a quarter turn counterclockwise. Where does each one point?'),
  quiz:[t('처음 위치에서 90°만큼 반시계 방향으로 돌린 끝점은?','Where is the tip after a 90° counterclockwise turn from the start?'),['(1, −2) m','(−2, −1) m','(−1, 2) m'],2,t('cos 90° = 0, sin 90° = 1입니다. (x, y)가 (−y, x)가 됩니다.','At 90°, cosine is 0 and sine is 1. The rule is (x, y) → (−y, x).')]
 },
 {
  title:t('열 교환과 고유벡터','Heat and eigenvectors'),
  idea:t('열용량이 같은 두 물통의 처음 온도는 80°C와 20°C입니다. 외부로 열을 잃지 않고 매번 온도 차의 20%만큼 양쪽 온도가 반대 방향으로 바뀝니다.','Two tanks with equal heat capacity start at 80°C and 20°C. With no outside heat loss, each temperature moves toward the other by 20% of their previous gap each round.'),
  formula:'A′ = 0.8A + 0.2B,　B′ = 0.2A + 0.8B',
  how:t('A′와 B′는 한 번 교환한 뒤의 온도입니다. 행렬을 곱한 결과가 자기 자신의 상수배인 영벡터가 아닌 벡터를 고유벡터라고 합니다. 처음 온도를 (50, 50) + (30, −30)으로 나누면 첫 벡터는 그대로, 둘째는 0.6배가 돼요.','A′ and B′ are the next temperatures. A nonzero vector is an eigenvector if a matrix turns it into a multiple of itself. Split the initial temperatures into two eigenvectors. The pair (50, 50) stays fixed and (30, −30) shrinks by a factor of 0.6.'),
  params:[[t('교환 횟수 n','Rounds n'),0,10,1,1,'']],
  graph(n){
   const d=i=>30*.6**i,g=new Graph(0,10,10,90,'n','T (°C)',5,4);
   for(const sign of [1,-1]){
    const color=sign===1?orange:blue;
    g.line(range(11,i=>[i,50+sign*d(i)]),color);
    for(let i=0;i<=10;i++)g.dot(i,50+sign*d(i),color,i===n?7:3);
   }
   return chart(g,[[orange,'A'],[blue,'B']],[[t('온도 A','Temperature A'),fmt(50+d(n))+' °C'],[t('온도 B','Temperature B'),fmt(50-d(n))+' °C']],t(`평균은 50°C이고 온도 차는 60 × 0.6ⁿ ≈ ${fmt(2*d(n))}°C입니다. 점을 잇는 선은 변화를 보기 위한 안내선입니다.`,`The mean stays at 50°C. The gap is 60 × 0.6ⁿ ≈ ${fmt(2*d(n))}°C. Lines between rounds guide the eye.`),[50+d(n),50-d(n)]);
  },
  hint:t('처음 온도 차의 20%만큼 양쪽 온도가 각각 움직입니다. 두 변화가 온도 차에 어떻게 더해질까요?','Each temperature moves by 20% of the initial gap. How do both changes affect that gap?'),
  quiz:[t('한 번 교환한 뒤 온도 차는?','What is the gap after one round?'),['36 °C','48 °C','60 °C'],0,t('양쪽이 각각 12°C씩 변해 68°C와 32°C가 됩니다.','Each changes by 12°C, leaving 68°C and 32°C.')]
 },
 {
  title:t('센서 보정과 최소제곱','Fitting a sensor'),
  idea:t('센서 입력 x가 1, 2, 3 V일 때 기준 전력 y는 각각 2, 4, 7 kW입니다. 영점이 맞는 센서라면 원점을 지나는 어떤 직선이 좋을까요?','Sensor signals x of 1, 2 and 3 V correspond to reference powers y of 2, 4 and 7 kW. The zero is calibrated. Which straight line through the origin fits best?'),
  formula:'ŷ = ax,　S = (2 − a)² + (4 − 2a)² + (7 − 3a)²',
  how:t('측정값과 예측값 사이 세로 거리를 잔차의 크기라고 합니다. 양수와 음수가 서로 지워지지 않도록 잔차를 제곱해 더해요. 제곱합 S를 최소로 하는 기울기 31/14에서 3 V의 예측값은 약 6.64 kW입니다. 슬라이더는 0.01 간격이라 2.21에 놓으면 3 × 2.21 = 6.63 kW가 됩니다.','The vertical distance is the size of a residual. Squaring the residuals prevents positive and negative differences from cancelling. The best slope 31/14 predicts about 6.64 kW at 3 V. The slider moves in steps of 0.01, so its rounded setting gives 3 × 2.21 = 6.63 kW.'),
  params:[[t('기울기 a','Slope a'),1,3,.01,2,'kW/V']],
  graph(a){
   const g=new Graph(0,4,0,10,'x (V)','y (kW)',4,5);
   g.curve(x=>a*x);
   let s=0;
   [2,4,7].forEach((y,i)=>{const x=i+1;s+=(y-a*x)**2;g.line([[x,y],[x,a*x]],orange,4);g.dot(x,y,green)});
   return chart(g,[[blue,t('예측','Fit')],[green,t('기준값','Reference')],[orange,t('잔차','Residual')]],[[t('제곱합 S','Squared error S'),fmt(s,4)+' kW²'],[t('3 V 예측값','At 3 V'),fmt(3*a)+' kW']],t('식을 정리하면 S = 14a² − 62a + 69입니다. 기울기를 0.01씩 바꿔 보세요. 어느 값에서 양옆의 제곱합이 모두 더 커지나요?','Expand to get S = 14a² − 62a + 69. Change the slope in steps of 0.01. At which setting do both adjacent settings give a larger sum of squares?'),[s,3*a]);
  },
  hint:t('전압 세 개에 기울기를 곱한 뒤 각 기준 전력에서 예측값을 빼세요. 어느 잔차가 남나요?','Multiply each voltage by the slope and subtract each prediction from its reference. Which residuals remain?'),
  quiz:[t('기울기가 2일 때 잔차 제곱합은?','What is the sum of squared residuals at slope 2?'),['0 kW²','1 kW²','3 kW²'],1,t('세 점에서 잔차는 0, 0, 1 kW이므로 제곱합은 1 kW²입니다.','Residuals are 0, 0 and 1 kW. Their squared sum is 1 kW².')]
 }
];
