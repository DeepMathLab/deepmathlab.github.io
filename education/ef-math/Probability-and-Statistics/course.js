function binomial(n,p){
 const probs=[(1-p)**n];
 for(let k=1;k<=n;k++)probs.push(probs[k-1]*(n-k+1)/k*p/(1-p));
 return probs;
}
const pct=x=>fmt(x*100,2)+'%';
const units=[
 {
  title:t('풍력 터빈의 가동 확률','Turbine availability'),
  idea:t('어느 한 시각에 터빈 세 대가 각각 확률 p로 가동 가능한 상태입니다. 가동 가능한 터빈은 모두 돌린다고 가정합니다. 이 모형에서는 각 터빈의 가동 여부가 서로 독립입니다. 실제로는 공통된 바람 때문에 함께 멈출 수도 있어요.','Each of three turbines is available with probability p at a given instant. Assume every available turbine runs. This model assumes independent operation. Real turbines can stop together because they share the same wind.'),
  formula:'P(X = 2) = 3p²(1 − p)',
  how:t('X는 가동 중인 대수입니다. 두 대만 돌면 멈춘 한 대를 고르는 방법이 세 가지죠. 한 조합의 확률은 p × p × (1 − p)입니다. 독립이고 확률이 같은 시행에서 성공 횟수는 이항분포를 따릅니다.','X counts running turbines. For exactly two running, there are three choices for the stopped turbine. Each arrangement has probability p × p × (1 − p). Independent trials with equal probability give a binomial count.'),
  params:[[t('한 대의 가동 확률 p','Availability p'),5,95,1,80,'%']],
  graph(v){
   const p=v/100,b=binomial(3,p),g=new Graph(-.5,3.5,0,1,'k','P(X = k)',[0,1,2,3],5);
   b.forEach((h,k)=>g.bar(k,.65,h,k===2?orange:k===3?green:blue));
   return chart(g,[[blue,t('0 또는 1대','0 or 1')],[orange,t('2대','2 running')],[green,t('3대','3 running')]],[[t('정확히 2대','Exactly 2'),pct(b[2])],[t('2대 이상','At least 2'),pct(b[2]+b[3])]],t(`2대 이상에는 세 대가 모두 도는 경우도 포함됩니다. ${pct(b[2])}와 ${pct(b[3])}를 더해 보세요. 반올림으로 끝자리가 조금 다를 수 있습니다.`,`At least two includes all three running. Add ${pct(b[2])} and ${pct(b[3])}. Rounding may affect the last digit.`),[b[2]*100,(b[2]+b[3])*100]);
  },
  hint:t('두 대 이상이라는 조건에서 정확히 두 대가 도는 경우 외에 어느 막대까지 더해야 할까요?','For at least two running, which bar should you add to the bar for exactly two turbines?'),
  quiz:[t('p = 0.8일 때 두 대 이상 돌아갈 확률은?','If p = 0.8, what is the chance at least two run?'),['38.4%','51.2%','89.6%'],2,t('3 × 0.8² × 0.2 + 0.8³ = 0.896입니다.','Add 3 × 0.8² × 0.2 and 0.8³ to get 0.896.')]
 },
 {
  title:t('평균과 분산','Mean and variance'),
  idea:t('전력계의 네 기록을 전체 자료로 봅니다. 가운데 두 값은 4 kW로 고정하고, 양 끝 값은 4에서 같은 거리 d만큼 벌려 보세요.','Treat four meter readings as the entire population. Keep two readings at 4 kW. Move the outer pair equally far from 4 by a distance d.'),
  formula:'μ = (Σ xᵢ)/4,　σ² = Σ (xᵢ − μ)² / 4',
  how:t('Σ는 모두 더하라는 뜻입니다. 평균 μ에서 얼마나 흩어져 있는지 보려면 각 차이를 제곱해 평균을 내세요. 전체 자료 네 개로 계산한 이 값이 모분산 σ²입니다.','Σ means to sum. To measure spread about the mean μ, square the differences and take their average. Using all four values gives the population variance σ².'),
  params:[[t('평균에서의 거리 d','Distance d'),0,4,.1,2,'kW']],
  graph(d){
   const g=new Graph(0,5,0,8,t('기록 번호','Reading'),'P (kW)',5,4),a=[4-d,4,4,4+d];
   a.forEach((v,i)=>g.bar(i+1,.6,v));g.line([[0,4],[5,4]],orange,3,'6 4');
   return chart(g,[[blue,t('측정값','Readings')],[orange,t('평균','Mean')]],[[t('평균','Mean'),'4 kW'],[t('모분산','Population variance'),fmt(d*d/2)+' kW²'],[t('표준편차','Standard deviation'),fmt(d/sqrt(2))+' kW']],t(`[${a.map(v=>fmt(v)).join(', ')}]의 양 끝에서 d²씩 더해져 분산은 2d²/4입니다. 표준편차는 분산의 제곱근이므로 단위가 kW로 돌아옵니다.`,`For [${a.map(v=>fmt(v)).join(', ')}], each outer value contributes d². Variance is 2d²/4. Its square root, the standard deviation, has units of kW again.`),[4,d*d/2,d/sqrt(2)]);
  },
  hint:t('평균에서 떨어진 거리를 각각 제곱하세요. 네 값 전체를 모집단으로 볼 때 무엇으로 나눌까요?','Square each deviation from the mean. What divisor applies when the four values form the entire population?'),
  quiz:[t('자료가 2, 4, 4, 6 kW일 때 모분산은?','For 2, 4, 4 and 6 kW, what is the population variance?'),['2 kW²','8/3 kW²','4 kW²'],0,t('제곱한 차이 4, 0, 0, 4를 모두 더하고 자료 수 4로 나눕니다.','Sum the squared differences 4, 0, 0 and 4. Divide by the population size of 4.')]
 },
 {
  title:t('경보와 조건부확률','Alarm reliability'),
  idea:t('설비에 고장이 있으면 90%의 확률로 경보가 울립니다. 정상일 때도 가끔 잘못 울려요. 경보가 울린 설비 중 실제 고장이 차지하는 비율은 얼마일까요?','A sensor raises an alarm for 90% of faults. Healthy units sometimes trigger false alarms too. Among alarms, what fraction actually correspond to faults?'),
  formula:'P(F | A) = P(F ∩ A) / P(A)',
  how:t('F는 고장, A는 경보입니다. 조건부확률은 살펴볼 대상을 경보가 울린 경우로 좁혀요. 설비 10,000대에서 예상되는 진짜 경보 수를 모든 경보 수로 나눕니다.','F means a fault and A an alarm. Conditional probability narrows the group to cases with an alarm. For 10,000 units, divide the expected number of true alarms by all expected alarms.'),
  params:[[t('고장 확률','Fault rate'),1,20,1,1,'%'],[t('정상일 때 경보 확률','False alarm rate if healthy'),1,10,1,5,'%']],
  graph(r,q){
   const a=90*r,b=(100-r)*q,g=new Graph(0,3,0,2000,t('1 실제 고장  ·  2 정상','1 Fault  ·  2 Healthy'),t('예상 경보 수','Expected alarms'),3,4);
   g.bar(1,.7,a,orange);g.bar(2,.7,b,blue);
   return chart(g,[[orange,t('정확한 경보','True alarms')],[blue,t('오경보','False alarms')]],[[t('정확한 경보','True alarms'),a],[t('오경보','False alarms'),b],['P(F | A)',pct(a/(a+b))]],t(`경보 ${a+b}건 중 ${a}건이 실제 고장으로 예상됩니다. 정상 설비가 많으면 적은 오경보율로도 수많은 경보가 생길 수 있어요.`,`Expect ${a} real faults among ${a+b} alarms. When most units are healthy, even a small false alarm rate can generate many alarms.`),[a,b,100*a/(a+b)]);
  },
  hint:t('분모에는 고장 난 기기를 넣을까요, 경보가 울린 모든 기기를 넣을까요?','Which group belongs in the denominator, all faulty units or all units with an alarm?'),
  quiz:[t('고장률 1%, 정상일 때 경보 확률 5%이면 경보 중 실제 고장 비율은 약 얼마인가요?','With a 1% fault rate and a 5% false alarm rate among healthy units, what fraction of alarms are true?'),['5%','15.4%','90%'],1,t('고장 100대 중 90대, 정상 9,900대 중 495대에서 경보가 예상됩니다. 90/585 ≈ 0.154입니다.','Expect alarms for 90 of 100 faulty units and 495 of 9,900 healthy units. Divide 90 by 585 to get about 0.154.')]
 },
 {
  title:t('표본 비율의 흔들림','Sampling variation'),
  idea:t('가동 확률이 80%인 장비를 독립적으로 n번 관찰합니다. 여러 팀이 같은 조건에서 조사한다면 각 팀의 가동 비율은 얼마나 달라질까요?','Observe equipment with an 80% availability probability over n independent trials. If many teams repeat the study, how much do their observed proportions vary?'),
  formula:'p̂ = X/n,　SE = √[p(1 − p) / n]',
  how:t('각 팀이 센 가동 횟수 X를 관찰 횟수 n으로 나누면 표본 비율입니다. 막대는 각 비율이 나올 확률이에요. 표본 비율의 표준편차를 표준오차 SE라고 합니다.','Divide the count X of successful runs by n to obtain each team’s sample proportion. Bars show how likely each proportion is. The standard deviation of this proportion is the standard error SE.'),
  params:[[t('관찰 횟수 n','Trials n'),5,100,5,20,'']],
  graph(n){
   const probs=binomial(n,.8),g=new Graph(-.08,1.08,0,.5,t('표본 비율','Sample proportion'),t('확률','Probability'),[0,.2,.4,.6,.8,1],5);
   probs.forEach((v,k)=>g.bar(k/n,.78/n,v));g.line([[.8,0],[.8,.5]],orange,2,'5 5');
   return chart(g,[[blue,t('표본 비율의 분포','Sampling distribution')],[orange,'p = 0.8']],[[t('평균 비율','Mean proportion'),'80%'],[t('표준오차','Standard error'),fmt(40/sqrt(n),2)+t('%p',' pp')]],t('관찰 횟수를 네 배로 늘리면 표준오차는 절반이 됩니다. %p는 비율 사이의 차이를 나타내는 퍼센트포인트입니다.','Quadruple the observations to halve the standard error. Here pp means percentage points, a difference between percentages.'),[80,40/sqrt(n)]);
  },
  hint:t('관찰 횟수는 제곱근 안의 분모에 있습니다. 두 횟수의 제곱근부터 비교해 보세요.','The trial count appears beneath a square root in the denominator. Compare the square roots of the two counts first.'),
  quiz:[t('관찰 횟수를 25번에서 100번으로 늘리면 표준오차는?','What happens to SE when n rises from 25 to 100?'),['×0.25','×2','×0.5'],2,t('0.4/√25 = 0.08이고 0.4/√100 = 0.04입니다.','It drops from 0.4/√25 = 0.08 to 0.4/√100 = 0.04.')]
 }
];
