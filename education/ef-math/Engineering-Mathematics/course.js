const units=[
 {
  title:t('하루 전력 수요','Daily power demand'),
  idea:t('하루 전력 수요를 평균 4 kW에 여러 파동을 더해 나타냅니다. 하루에 한 번 반복되는 파동에 두 번 반복되는 파동을 더하면 모양이 어떻게 달라질까요?','Start with average demand of 4 kW and add a wave that repeats once per day. What changes when we add a wave that repeats twice per day?'),
  formula:'u = π(t − 12)/12,　P = 4 + 2 cos u + a cos(2u)',
  how:t('사인과 코사인처럼 단순한 파동을 더해 복잡한 주기를 표현하는 것이 푸리에 급수의 아이디어입니다. t는 자정부터 센 시간입니다. 두 번째 파동의 크기 a를 바꿔 보세요.','Fourier series combine simple sine and cosine waves to describe repeating patterns. Here t counts hours from midnight. Change the amplitude a of the second wave.'),
  params:[[t('시각 t','Time t'),0,24,.25,12,'h'],[t('두 번째 파동 a','Second amplitude a'),0,2,.1,1,'kW']],
  graph(x,a){
    const u=h=>PI*(h-12)/12,first=h=>4+2*cos(u(h)),p=h=>first(h)+a*cos(2*u(h)),g=new Graph(0,24,0,8,'t (h)','P (kW)',6,4);
    g.curve(first,slate,0,24,'6 6');g.curve(p);g.dot(x,p(x));
    return chart(g,[[slate,t('첫 파동까지','Base + first wave')],[blue,t('합성 수요','Total demand')]],[[t('두 번째 파동','Second wave'),fmt(a*cos(2*u(x)))+' kW'],[t('전체 수요','Demand'),fmt(p(x))+' kW']],t(`이 시각의 수요는 ${fmt(first(x))} kW에 두 번째 파동 값을 더한 결과예요. 두 파동 모두 하루 평균이 0이므로 하루 에너지는 4 × 24 = 96 kWh입니다.`,`Add the second wave to ${fmt(first(x))} kW at this time. Both waves average to zero over a day, so total energy is 4 × 24 = 96 kWh.`),[a*cos(2*u(x)),p(x)]);
  },
  hint:t('정오의 시각을 넣어 u를 먼저 구하세요. 두 코사인 항이 그때 각각 어떤 값을 갖나요?','Find u at noon first. What value does each cosine take at that time?'),
  quiz:[t('a = 1 kW일 때 정오의 전체 수요는?','At a = 1 kW, what is total demand at noon?'),['4 kW','6 kW','7 kW'],2,t('정오에는 u = 0이고 cos 0 = 1이므로 4 + 2 + 1 = 7입니다.','At noon u = 0 and cos 0 = 1, so the sum is 4 + 2 + 1 = 7.')]
 },
 {
  title:t('용수철 진동','Spring motion'),
  idea:t('수평 용수철에 붙인 1 kg 물체를 오른쪽으로 0.2 m 당겼다가 가만히 놓습니다. 용수철 상수는 4 N/m이고 마찰과 외부에서 미는 힘은 없습니다.','Pull a 1 kg mass 0.2 m to the right on a horizontal spring and release it from rest. The stiffness is 4 N/m. Assume no friction or driving force.'),
  formula:'x″ = −4x,　x(t) = 0.2 cos(2t)',
  how:t('두 번 미분한 x″은 가속도입니다. 물체가 한쪽으로 멀어질수록 용수철은 더 세게 반대로 당겨요. 오른쪽 끝에서 출발한 물체가 같은 상태로 처음 돌아올 때까지 걸린 시간이 주기입니다.','The second derivative x″ means acceleration. The farther the mass moves to one side, the harder the spring pulls it back. The period is the time to first return to the same position and velocity.'),
  params:[[t('경과 시간','Elapsed time'),0,6.5,.05,0,'s']],
  graph(x){
   const f=u=>.2*cos(2*u),g=new Graph(0,6.5,-.25,.25,'t (s)','x (m)',5,4);
   g.curve(f);g.line([[x,0],[x,f(x)]],orange);g.dot(x,f(x));
   return chart(g,[[blue,t('변위','Displacement')],[orange,t('현재 위치','Current position')]],[[t('변위 x','Position x'),fmt(f(x))+' m'],[t('속도 v','Velocity v'),fmt(-.4*sin(2*x))+' m/s']],t('코사인의 각도가 2π만큼 증가하면 같은 상태로 돌아옵니다. 2t = 2π에서 주기는 π초입니다. 양 끝에서는 속도가 0입니다.','The cosine repeats when its angle advances by 2π. Solve 2t = 2π for a period of π seconds. Velocity is zero at each end.'),[f(x),-.4*sin(2*x)]);
  },
  hint:t('코사인 안에 들어가는 각은 시간의 두 배입니다. π/2초 동안 얼마만큼 회전하나요?','The angle inside the cosine is twice the time. What angle does the motion cover in π/2 seconds?'),
  quiz:[t('출발 후 π/2초일 때 변위는?','Where is the mass at t = π/2 seconds?'),['−0.2 m','0 m','0.2 m'],0,t('반 주기 후에는 cos π = −1이므로 왼쪽 끝에 있습니다.','After half a period cos π = −1. The mass is at the left end.')]
 },
 {
  title:t('축전기 방전','Capacitor discharge'),
  idea:t('5 V로 충전한 축전기를 저항에 연결하면 전압이 떨어집니다. 같은 시간 동안 전압이 높은 쪽과 낮은 쪽 중 어디에서 더 많이 떨어질까요?','Connect a capacitor charged to 5 V across a resistor. Over equal time intervals, does voltage drop more when it starts high or low?'),
  formula:'τ = RC,　V′ = −V/τ,　V(t) = 5e^(−t/τ)',
  how:t('저항 R과 전기 용량 C의 곱이 시간 상수 τ입니다. 현재 전압이 클수록 초당 감소량이 큽니다. e는 약 2.718인 수이며, τ초가 지날 때마다 전압이 이전의 약 37%가 돼요.','Resistance R times capacitance C gives the time constant τ. Higher voltage means faster decay. The number e is about 2.718. After each interval τ, about 37% of the previous voltage remains.'),
  params:[[t('시간 t','Time t'),0,12,.1,2,'s'],[t('시간 상수 τ','Time constant τ'),1,4,.5,2,'s']],
  graph(x,tau){
   const v=u=>5*exp(-u/tau),g=new Graph(0,12,0,5,'t (s)','V (V)',6,5);
   g.curve(v);g.line([[tau,0],[tau,v(tau)],[0,v(tau)]],green,2,'5 5');g.dot(x,v(x));
   return chart(g,[[blue,t('전압','Voltage')],[green,'t = τ']],[[t('전압 V','Voltage V'),fmt(v(x))+' V'],[t('변화율','Rate of change'),fmt(-v(x)/tau)+' V/s']],t(`현재 전압은 처음의 약 ${fmt(v(x)*20,2)}%입니다. 같은 시각에서 τ를 키우면 어떻게 달라지는지 살펴보세요.`,`About ${fmt(v(x)*20,2)}% of the original voltage remains. Increase τ while holding the time fixed.`),[v(x),-v(x)/tau]);
  },
  hint:t('지수의 단위가 사라지도록 경과 시간을 시간 상수로 나누세요. 지수 앞의 음수도 확인하세요.','Divide elapsed time by the time constant to get a dimensionless ratio. Check the negative sign in the exponent.'),
  quiz:[t('τ = 2 s일 때 방전 시작 2초 후 전압은 약 얼마인가요?','For τ = 2 s, what is the voltage after 2 s?'),['0 V','1.84 V','2.5 V'],1,t('5e⁻¹ = 5/e ≈ 1.84 V입니다.','The voltage is 5e⁻¹ = 5/e ≈ 1.84 V.')]
 },
 {
  title:t('강제 진동과 공진','Driven vibration'),
  idea:t('모터가 1 kg 물체에 크기 1 N의 주기적인 힘을 가합니다. 용수철 상수는 4 N/m입니다. 각진동수 ω는 매초 힘의 위상각이 변하는 양이에요.','A motor drives a 1 kg mass with a sinusoidal force of amplitude 1 N. Spring stiffness is 4 N/m. Angular frequency ω tells us how much the angle in the sinusoid advances each second.'),
  formula:'A(ω) = 1 / √[(4 − ω²)² + (cω)²]',
  how:t('실험 2에 감쇠와 외력 cos(ωt) N을 더하면 x″ + cx′ + 4x = cos(ωt)입니다. 처음의 흔들림이 가라앉은 뒤 최대 변위가 진폭 A예요. 감쇠 계수 c가 클수록 속도에 비례한 저항이 큽니다. 그래프가 가장 높은 공진점을 찾아보세요.','Add damping and a force cos(ωt) N to Lab 2 to get x″ + cx′ + 4x = cos(ωt). Amplitude A is the maximum displacement once the initial motion dies away. A larger damping coefficient c means stronger resistance to motion. Look for the resonant peak.'),
  params:[[t('각진동수 ω','Angular frequency ω'),.1,4,.05,2,'rad/s'],[t('감쇠 계수 c','Damping c'),.2,2,.1,1,'N·s/m']],
  graph(x,c){
   const a=w=>1/hypot(4-w*w,c*w),p=sqrt(4-c*c/2),g=new Graph(0,4,0,Math.ceil(a(p)*5)/5,'ω (rad/s)','A (m)');
   g.curve(a);g.dot(p,a(p),green,6);g.dot(x,a(x),orange);
   return chart(g,[[blue,t('진폭','Amplitude')],[green,t('최고점','Peak')],[orange,t('선택한 진동','Selected')]],[[t('진폭','Amplitude'),fmt(a(x))+' m'],[t('최대 진폭의 ω','Peak ω'),fmt(p)+' rad/s']],t('감쇠가 없는 계의 고유 각진동수는 √(4/1) = 2 rad/s입니다. 이 실험에서 진폭의 최고점은 그보다 작은 √(4 − c²/2)에 있습니다.','The undamped natural angular frequency is √(4/1) = 2 rad/s. For this range of damping the amplitude peaks at the lower value √(4 − c²/2).'),[a(x),p]);
  },
  hint:t('주어진 각진동수에서 4 − ω²를 먼저 계산하세요. 감쇠 계수는 남은 분모에 어떻게 들어가나요?','Evaluate 4 − ω² at the given frequency first. How does damping enter the remaining denominator?'),
  quiz:[t('ω = 2 rad/s에서 c를 0.5에서 1로 바꾸면 진폭은?','At ω = 2 rad/s, what happens to the amplitude as c goes from 0.5 to 1?'),['×2','×1','×0.5'],2,t('4 − ω² = 0이므로 A = 1/(2c)입니다. 1 m에서 0.5 m로 줄어요.','Here 4 − ω² = 0, so A = 1/(2c). Amplitude falls from 1 m to 0.5 m.')]
 }
];
