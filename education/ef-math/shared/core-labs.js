// Each frame contains the physical state and the readings used by the history plot.
function coreLabs(t){
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const {abs,sin,cos,PI,exp,min,max}=Math;
 const blue='#175dc4',mint='#007e71',red='#ba491b',ink='#193d66',grid='#ccdbed';
 const f=x=>String(+x.toFixed(4)).replace('-','−');
 const text=(x,y,s,c=ink,anchor='middle')=>`<text x="${x}" y="${y}" font-size="18" font-weight="600" fill="${c}" text-anchor="${anchor}">${s}</text>`;
 const dot=(x,y,c,r=6)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="3"/>`;
 const path=(pts,c=blue,w=3)=>`<polyline fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" points="${pts.join(' ')}"/>`;
 const line=(x,y,a,b,c=ink,w=2)=>path([[x,y],[a,b]],c,w);
 const arrow=(x,y,a,b,c)=>{
  const angle=Math.atan2(b-y,a-x);
  return line(x,y,a,b,c,4)+path([-.5,0,.5].map(d=>[a-(d?12:0)*cos(angle+d),b-(d?12:0)*sin(angle+d)]),c,4);
 };
 const curve=(fun,n=100,c=blue,w)=>path(seq(n+1,i=>fun(i/n)),c,w);
 const stream=seed=>()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 const example=(a,b,...v)=>[t(a,b),...v];
 const frame=(values,svg,description)=>({values,svg,description});
 return {
  1:{
   title:t('태양광과 인버터의 한계','Solar power and inverter clipping'),
   question:t('한낮의 출력을 제한하면 하루에 버리는 에너지는 얼마나 될까요?','How much energy is lost when midday generation exceeds the inverter limit?'),
   params:[[t('최대 발전 출력','Peak power'),1,10,.5,'kW'],[t('인버터 한도','Inverter limit'),1,10,.5,'kW']],
   examples:[example('맑은 날','Clear day',7,5),example('흐린 날','Cloudy day',3,5),example('용량 부족','Small inverter',9,3),example('정격 일치','Matched ratings',6,6)],
   formula:'P(t) = P₀ sin(πt/12)　·　E ≈ Σ min(P(tᵢ), L) Δt',
   note:t('일출과 일몰에 출력은 0입니다. 일출부터 12시간, 변환 효율 100%를 가정합니다. 15분 간격의 중점에서 출력을 읽습니다. 파란 곡선은 가능한 출력, 초록과 주황 막대는 사용분과 초과분입니다.','Output is zero at sunrise and sunset. Assume 12 hours of daylight and perfect conversion. Sample the blue power curve at the midpoint of each 15-minute interval. Teal bars show usable power and orange shows the excess.'),
   metrics:[t('사용 에너지','Delivered')+' (kWh)',t('초과 에너지','Clipped')+' (kWh)',t('순간 출력 제한 전','Available power')+' (kW)'],
   run(peak,cap){
    const p=u=>u===1?0:peak*sin(PI*u),y=v=>229-18*v;
    const guide=line(48,229,482,229)+line(48,35,48,229)+text(47,25,'kW')+text(48,253,'0')+text(264,253,'6 h')+text(480,253,'12 h');
    let used=0,lost=0,bars='';
    return seq(49,i=>{
     if(i){
      const v=p((i-.5)/48),u=min(cap,v),x=48+9*(i-1);
      used+=u/4;lost+=(v-u)/4;
      bars+=rect(x,y(u),8,u*18,'#68c5b2')+rect(x,y(v),8,(v-u)*18,'#f7a575');
     }
     return frame([used,lost,p(i/48)],guide+bars+curve(u=>[48+432*u,y(p(u))])+line(48,y(cap),480,y(cap),red)+text(472,y(cap)-7,'L = '+cap,red,'end')+dot(48+9*i,y(p(i/48)),blue),
      t('일출 후 ','Elapsed ')+f(i/4)+' h　·　'+t('전체 발전량 ≈ ','Total ≈ ')+f(used)+' + '+f(lost)+' ≈ '+f(used+lost)+' kWh');
    });
   }
  },
  2:{
   title:t('소용돌이 속에서 한 바퀴','Work around a vortex'),
   question:t('일정한 힘과 회전하는 힘 중 원을 한 바퀴 돌아도 일이 남는 힘은 무엇일까요?','Which force does net work around a closed circle, a constant force or a swirling one?'),
   params:[[t('반지름 R','Radius R'),1,3,.5,'m'],[t('회전 세기 k','Swirl k'),-2,2,.25,'N/m']],
   examples:[example('반시계 회전','Counterclockwise',2,1),example('일정한 힘만','Constant only',2,0),example('역방향 힘','Opposing swirl',2,-1),example('큰 궤도','Wide loop',3,.5)],
   formula:'F = (2 − ky, kx)　·　W(θ) = 2R(cos θ − 1) + kR²θ',
   note:t('원점 오른쪽에서 출발해 반시계 방향으로 움직입니다. 주황 화살표는 오른쪽으로 2 N, 파랑은 회전력입니다. 각도는 계산에서 라디안을 씁니다.','Move counterclockwise from the right edge. Orange shows a constant 2 N to the right and blue shows the swirl. Integrate the tangential force using angles in radians.'),
   metrics:[t('전체 일','Total work')+' (J)',t('일정한 힘의 일','Constant force work')+' (J)',t('회전력의 일','Swirl work')+' (J)'],
   run(r,k){
    const cx=252,cy=135,xy=a=>[cx+25*r*cos(a),cy-25*r*sin(a)];
    return seq(49,i=>{
     const a=i/24*PI,[x,y]=xy(a),w=2*r*(cos(a)-1),v=k*r*r*a;
     return frame([w+v,w,v],line(80,cy,442,cy,grid)+line(cx,25,cx,248,grid)+curve(u=>xy(2*PI*u),100,grid)+curve(u=>xy(u*a),80,mint,5)+dot(...xy(0),mint)+arrow(x,y,x+20,y,red)+(k?arrow(x,y,x-10*k*r*sin(a),y-10*k*r*cos(a),blue):'')+dot(x,y,ink,5)+text(79,32,f(i*7.5)+'°')+text(80,251,'R = '+r+' m',mint)+text(448,250,'k = '+k,blue),
      'θ = '+f(a)+' rad　·　W ≈ '+f(w)+' + ('+f(v)+') ≈ '+f(w+v)+' J');
    });
   }
  },
  3:{
   title:t('공유 자전거가 모이는 곳','Where shared bikes collect'),
   question:t('두 충전소에서 서로 다른 비율로 자전거가 이동하면 어디에 더 많이 남을까요?','If trips between two charging stations have different rates, where will more bikes end up?'),
   params:[[t('A에서 B로','A to B'),0,100,5,'%'],[t('B에서 A로','B to A'),0,100,5,'%']],
   examples:[example('출근길','Commuters',40,10),example('같은 비율','Balanced',25,25),example('한쪽 이동','One way',25,0),example('모두 교대','Full swap',100,100)],
   formula:'A′ = (1 − p)A + qB　·　B′ = pA + (1 − q)B',
   note:t('100대 중 A에서 80대로 시작합니다. 매시간 시작할 때 두 방향의 이동을 동시에 계산합니다. 소수는 기대 대수입니다.','Start with 80 of 100 bikes at A. Apply both transfers at once to the start-of-hour counts. Fractions describe expected bike counts.'),
   metrics:[t('A 기대 대수','Expected at A'),t('B 기대 대수','Expected at B'),t('다음 한 시간 A 순증가','Next net change at A')],
   run(p,q){
    let a=80;
    return seq(21,i=>{
     const b=100-a,ab=p*a/100,ba=q*b/100;
     const s=[a,b].map((v,j)=>{
      const x=86+j*350,c=j?mint:blue;
      return rect(x-51,50,102,168,'#dce9f5')+rect(x-51,218-v*1.68,102,v*1.68,c)+text(x,37,f(v),c)+text(x,247,j?'B':'A',c);
     }).join('');
     a=a-ab+ba;
     return frame([100-b,b,ba-ab],s+arrow(158,106,362,106,blue)+arrow(362,168,158,168,mint)+text(260,90,p+'% · '+f(ab),blue)+text(260,201,q+'% · '+f(ba),mint),
      i+' h　·　A′ ≈ '+f(100-b)+' − '+f(ab)+' + '+f(ba)+' ≈ '+f(a));
    });
   }
  },
  4:{
   title:t('두 모터와 맥놀이','Two motors and beats'),
   question:t('주파수가 조금 다른 두 진동은 얼마마다 함께 커질까요?','How often do two vibrations with slightly different frequencies reinforce each other?'),
   params:[[t('첫 주파수','First frequency'),1,4,.25,'Hz'],[t('둘째 주파수','Second frequency'),1,4,.25,'Hz']],
   examples:[example('느린 맥놀이','Slow beats',2,2.25),example('빠른 맥놀이','Fast beats',2,3),example('같은 진동','Same frequency',2,2),example('두 배 주파수','Double frequency',1.5,3)],
   formula:'x = cos(2πf₁t) + cos(2πf₂t) = 2 cos(πΔft) cos(π(f₁+f₂)t)',
   note:t('각 진폭은 1 mm이고 선형으로 더해진다고 둡니다. 두 주파수가 가까울 때 맥놀이가 뚜렷합니다. 초록선은 진폭의 양쪽 경계입니다.','Two displacements of amplitude 1 mm add linearly. Beats are clearest for nearby frequencies. Teal curves bound the sum.'),
   metrics:[t('합성 진동','Sum')+' (mm)',t('진폭 경계','Envelope')+' (mm)',t('첫 진동','First wave')+' (mm)'],
   run(a,b){
    const zero=x=>abs(x)<1e-12?0:x;
    const v=(u,k)=>zero(cos(2*PI*k*u)),sum=u=>zero(v(u,a)+v(u,b)),amp=u=>zero(2*abs(cos(PI*(b-a)*u)));
    const track=(fn,c,w=3)=>curve(s=>[40+s*450,135-47*fn(s*4)],320,c,w);
    const s=line(40,135,490,135,grid)+track(amp,mint,2)+track(u=>-amp(u),mint,2)+track(sum,blue)+text(45,25,'mm')+text(16,47,'2')+text(16,233,'−2')+seq(5,i=>text(40+112.5*i,261,i+' s')).join('');
    return seq(97,i=>{
     const u=i/24,x=40+450*i/96;
     return frame([sum(u),amp(u),v(u,a)],s+line(x,31,x,237,red)+dot(x,135-47*sum(u),red),
      't = '+f(u)+' s　·　x ≈ '+f(v(u,a))+' + ('+f(v(u,b))+') mm　·　'+(a===b?t('맥놀이 없음','No beats'):t('경계의 주기 ','Envelope period ')+f(1/abs(a-b))+' s'));
    });
   }
  },
  5:{
   title:t('비상 펌프와 확률 실험','A backup pump trial'),
   question:t('두 펌프가 동시에 멈추는 날은 며칠일까요? 실험 비율과 이론 확률을 비교하세요.','How often do both pumps fail? Compare the observed rate with its theoretical probability.'),
   params:[[t('A 고장 확률','A failure'),0,100,5,'%'],[t('B 고장 확률','B failure'),0,100,5,'%'],[t('난수 시작 번호','Random seed'),1,50,1,'']],
   examples:[example('예비 펌프','Backup pump',25,10,7),example('다른 난수','New sample',25,10,23),example('같은 확률','Equal risk',40,40,7),example('A 사용 불가','A offline',100,10,7)],
   formula:'P(A ∩ B) = P(A) P(B)　·　p̂ = N(A ∩ B) / n',
   note:t('펌프 사이와 날짜 사이의 고장이 모두 독립이라고 가정합니다. 한 칸이 하루이고 주황색은 동시 고장입니다. 공통 정전은 고려하지 않습니다.','Assume independent failures across pumps and days. Each cell is one day. Orange marks simultaneous failure. A shared power outage would break the model.'),
   metrics:[t('관측 비율','Observed rate')+' (%)',t('이론 확률','Theoretical rate')+' (%)',t('동시 고장 일수','Days both fail')],
   run(a,b,seed){
    const rnd=stream(seed);
    let hits=0,s='';
    return seq(40,i=>{
     for(let j=0;j<5;j++){
      const d=i*5+j,u=rnd(),v=rnd(),hit=u<a/100&&v<b/100;
      if(hit)hits++;
      s+=rect(41+22*(d%20),48+19*Math.floor(d/20),19,16,hit?red:'#88c5c4');
     }
     const n=5*(i+1);
     return frame([100*hits/n,a*b/100,hits],s+text(42,31,t('한 대 이상 가동','At least one runs'),mint,'start')+text(476,31,t('동시 고장','Both fail'),red,'end')+text(260,260,'n = '+n+' / 200'),
      'p̂ = '+hits+' / '+n+' ≈ '+f(100*hits/n)+'%　·　P = '+a+'% × '+b+'% = '+f(a*b/100)+'%');
    });
   }
  },
  6:{
   title:t('풍력 목표를 만족하는 풍속','Finding a target wind speed'),
   question:t('목표 출력에 필요한 풍속을 이분법과 뉴턴법 중 어느 쪽이 더 빨리 찾을까요?','Which method reaches the required wind speed sooner, bisection or Newton’s method?'),
   params:[[t('목표 출력','Power target'),1,15,.5,'kW'],[t('뉴턴 시작점','Newton start'),4,12,1,'m/s']],
   examples:[example('중간 출력','Mid range',5,10),example('시작점이 작을 때','Low start',15,4),example('작은 부하','Light load',1,12),example('정확한 중점','Exact midpoint',2,7)],
   formula:'F(v) = 0.016 v³ − P　·　v′ = v − F(v)/(0.048 v²)',
   note:t('정격 제한을 생략한 가상 풍력 곡선입니다. 파랑은 0~10 m/s 구간의 이분법, 주황은 뉴턴법입니다. 두 점이 겹치면 두 번째 자리 이후의 오차도 확인하세요.','Use an ideal cubic curve with no rating limit. Blue halves the interval [0, 10] m/s. Orange uses Newton updates. Compare the errors even when markers overlap.'),
   metrics:[t('이분법 오차','Bisection error')+' (m/s)',t('뉴턴 오차','Newton error')+' (m/s)',t('뉴턴 풍속','Newton speed')+' (m/s)'],
   run(P,x){
    const F=v=>.016*v**3-P,root=Math.cbrt(P/.016),hi=max(11,x,x-F(x)/(.048*x*x))*1.07;
    const X=v=>36+448*v/hi;
    let a=0,b=10;
    return seq(16,i=>{
     const mid=(a+b)/2,s=line(36,140,484,140,ink)+line(X(root),46,X(root),228,mint,3)+line(X(a),104,X(b),104,blue,6)+dot(X(mid),104,blue,8)+dot(X(x),177,red,8)
      +text(37,35,t('이분법','Bisection')+' · '+f(mid),blue,'start')+text(37,255,t('뉴턴법','Newton')+' · '+f(x),red,'start')+text(482,255,'m/s',ink,'end')+text(480,35,'v* ≈ '+f(root),mint,'end');
     const out=frame([abs(mid-root),abs(x-root),x],s,'F('+f(x)+') ≈ '+f(F(x))+' kW　·　[a,b] ≈ ['+f(a)+', '+f(b)+']');
     if(F(mid)===0)a=b=mid;else if(F(mid)>0)b=mid;else a=mid;
     x-=F(x)/(.048*x*x);
     return out;
    });
   }
  },
  7:{
   title:t('히터를 끈 뒤의 온도','After the heater switches off'),
   question:t('히터를 끄는 순간 기울기는 어떻게 바뀔까요? 오일러법과 구간별 정확해를 함께 따라가세요.','What happens to the slope when the heater stops? Compare Euler steps with the exact solution on each interval.'),
   params:[[t('가열 시간','Heating duration'),2,20,2,'min'],[t('열 시정수 τ','Time constant τ'),2,12,1,'min'],[t('시간 간격 h','Time step h'),.5,2,.5,'min']],
   examples:[example('빠른 가열','Fast heating',8,3,1),example('오래 가는 열','Slow cooling',10,12,1),example('거친 간격','Coarse steps',4,2,2),example('작은 간격','Fine steps',4,2,.5)],
   formula:'T′ = (S − T)/τ　·　Tₙ₊₁ = Tₙ + h(S − Tₙ)/τ',
   note:t('처음 20 °C에서 평형 온도 S를 80 °C로 두었다가 끄는 순간 20 °C로 바꿉니다. 전환 시점과 24분에 맞춰 해당 걸음만 줄입니다. h가 다르면 같은 시각 t에서 비교하세요. 각 구간의 정확해는 S + (T₀ − S) exp(−Δt/τ)입니다.','Start at 20 °C. The equilibrium S switches from 80 to 20 °C at shutoff. Shorten steps to land on the switch and on minute 24. Compare different h at the same time t. Each exact segment follows S + (T₀ − S) exp(−Δt/τ).'),
   metrics:[t('오일러 온도','Euler')+' (°C)',t('정확해','Exact')+' (°C)',t('절대오차','Absolute error')+' (°C)'],
   run(off,tau,h){
    const X=u=>50+18*u,Y=v=>230-(v-20)*3;
    const on=u=>80-60*exp(-u/tau),exact=u=>u<off?on(u):20+(on(off)-20)*exp(-(u-off)/tau);
    const s=rect(50,50,18*off,180,'#ffeade')+line(50,230,482,230)+line(X(off),45,X(off),230,red)+curve(u=>[X(24*u),Y(exact(24*u))],240,mint)+text(25,58,'80')+text(25,235,'20')+text(X(off),53,'OFF',red)+text(50,256,'0')+text(451,256,'24 min');
    const result=[],points=[];
    let u=0,v=20;
    while(u<=24){
     const S=u<off?80:20;
     points.push([X(u),Y(v)]);
     result.push(frame([v,exact(u),abs(v-exact(u))],s+path(points,blue)+dot(X(u),Y(v),blue)+dot(X(u),Y(exact(u)),mint,4)+text(52,26,t('오일러','Euler'),blue,'start')+text(484,26,t('정확해','Exact'),mint,'end'),
      't = '+u+' min　·　S = '+S+' °C　·　'+t('근사점 기울기','Slope at estimate')+' ≈ '+f((S-v)/tau)+' °C/min'));
     if(u===24)break;
     const dt=min(h,(u<off?off:24)-u);
     v+=dt*(S-v)/tau;u+=dt;
    }
    return result;
   }
  },
  8:{
   title:t('이상치가 있는 전력 예측','Fitting power with an outlier'),
   question:t('한 계측기가 너무 큰 값을 보내면 손실함수에 따라 예측선은 얼마나 달라질까요?','If one meter reads too high, how much does the choice of loss move the fitted line?'),
   params:[[t('마지막 측정 오차','Last reading error'),0,6,.5,'kW'],[t('학습률 η','Learning rate η'),.05,.55,.05,'kW⁻²'],[t('잔차 기준 δ','Residual cutoff δ'),.25,3,.25,'kW']],
   examples:[example('계측 오류','Bad reading',5,.2,1),example('정상 기록','Clean data',0,.2,1),example('작은 제한값','Tight cutoff',5,.2,.25),example('큰 학습률','Large step',4,.55,1)],
   formula:'ŷ = wx　·　r = wx − y　·　w′ = w − η mean[x ψ(r)]',
   note:t('x = 0.5, 1, 1.5, 2일 때 기준은 y = 2x입니다. 단위는 입력과 출력 모두 kW입니다. 파랑은 손실 r²/2로 ψ = r, 초록은 후버 손실로 ψ를 ±δ 사이로 제한합니다. δ는 kW 단위입니다. 30회 후에도 최적점에 도달하지 않을 수 있습니다.','Use y = 2x at x = 0.5, 1, 1.5 and 2, both measured in kW. Blue uses half squared error with ψ = r. Teal uses Huber loss with ψ clipped to ±δ, where δ is in kW. Thirty updates may fall short of the optimum.'),
   metrics:[t('제곱 손실로 학습한 w','Squared-loss fit w'),t('후버 손실로 학습한 w','Huber fit w'),t('후버 모형의 마지막 잔차','Last Huber residual')+' (kW)'],
   run(err,lr,d){
    const x=[.5,1,1.5,2],y=x.map((u,i)=>2*u+(i===3?err:0));
    const G=(w,limit)=>x.reduce((s,u,i)=>s+u*max(-limit,min(limit,u*w-y[i])),0)/4;
    const X=u=>50+195*u,Y=v=>230-19*v;
    let a=0,b=0;
    return seq(31,i=>{
     const ga=G(a,Infinity),gb=G(b,d);
     const s=line(50,22,50,230)+line(50,230,480,230)+text(20,47,10)+text(50,255,'0')+text(440,255,'2 kW')+text(74,25,'kW')+text(128,63,t('제곱','Square'),blue)+text(128,94,t('후버','Huber'),mint)+line(50,230,440,Y(a*2),blue,5)+line(50,230,440,Y(b*2),mint,3)+x.map((u,j)=>dot(X(u),Y(y[j]),j===3?red:ink,7)).join('');
     const result=frame([a,b,2*b-y[3]],s,t('다음 w의 변화량','Next change in w')+'　·　'+t('제곱','Square')+' ≈ '+f(-lr*ga)+'　·　'+t('후버','Huber')+' ≈ '+f(-lr*gb));
     a-=lr*ga;b-=lr*gb;
     return result;
    });
   }
  },
  9:{
   title:t('새 관측으로 고장률 추정하기','Updating a failure-rate estimate'),
   question:t('같은 점검 기록을 보더라도 처음의 믿음이 강하면 결론이 달라질까요?','Given the same inspection record, does a stronger prior change the estimate?'),
   params:[[t('사전 평균','Prior mean'),10,90,10,'%'],[t('사전 강도 κ','Prior strength κ'),10,60,10,''],[t('모의 고장률','Simulated rate'),0,100,5,'%']],
   examples:[example('초기 점검','Early inspections',20,10,30),example('강한 사전 믿음','Strong prior',20,60,30),example('평균이 큰 사전분포','High prior mean',70,10,30),example('고장 없는 기록','No failures',20,10,0)],
   formula:'α = κm + F　·　β = κ(1 − m) + n − F　·　E[p | F] = α/(α+β)',
   note:t('독립적인 점검에서 고장률 p가 일정하다고 봅니다. 사전 평균 m은 비율입니다. F는 n회 중 고장 횟수입니다. 매 단계 베타 사후밀도를 자체 최댓값으로 나눠 최고점을 1로 맞춥니다. 넓이는 확률이 아닙니다.','Use independent inspections with constant failure probability p. Prior mean m is a fraction. F counts failures in n trials. The beta posterior density is scaled to a peak of 1 at each step. Its plotted area is not a probability.'),
   metrics:[t('사후 평균','Posterior mean')+' (%)',t('사후 표준편차','Posterior SD')+' (%p)',t('고장 횟수 F','Failures F')],
   run(mean,k,rate){
    const rnd=stream(71),X=p=>48+424*p;
    let F=0,s='';
    return seq(41,n=>{
     if(n){
      const fail=rnd()<rate/100;
      F+=Number(fail);
      s+=rect(43+10.9*(n-1),22,9,16,fail?red:'#6ec9b8');
     }
     const a=k*mean/100+F,b=k+n-a,p=a/(a+b);
     const dens=u=>u**(a-1)*(1-u)**(b-1),peak=dens((a-1)/(a+b-2));
     const plot=curve(u=>[X(u),220-140*dens(u)/peak],180,blue);
     return frame([p*100,100*Math.sqrt(p*(1-p)/(a+b+1)),F],s+line(48,220,472,220)+plot+line(X(p),70,X(p),220,mint,3)+line(X(rate/100),70,X(rate/100),220,red,2)
      +text(48,248,'0%')+text(260,248,'50%')+text(472,248,'100%')+text(48,63,t('사후 평균','Posterior mean'),mint,'start')+text(472,63,t('모의 고장률','Simulated rate'),red,'end'),
      'F = '+F+'　·　'+t('주황은 고장','Orange marks failure')+'　·　Beta('+a+', '+b+')　·　'+a+' / '+(a+b)+' ≈ '+f(p));
    });
   }
  }
 };
}
