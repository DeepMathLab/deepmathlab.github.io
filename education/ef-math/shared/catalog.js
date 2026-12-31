const courseList=[
 ['Calculus','미적분학','Calculus','태양광의 순간 출력과 네 시간 동안 모은 에너지는 어떻게 다를까요?','How does solar power at one instant relate to the energy collected over time?','미분, 적분, 최적화','Derivatives, integrals and optimization','#1758bd'],
 ['Vector-Calculus','벡터 미적분학','Vector calculus','같은 물살에서도 측정면의 방향에 따라 유량이 달라지는 이유를 살펴봅니다.','Turn an imaginary surface in a steady current and measure the flow through it.','내적, 유량, 기울기와 순환','Dot products, flux, gradients and circulation','#006f73'],
 ['Linear-Algebra','선형대수학','Linear algebra','로봇 팔을 회전시키고, 행렬로 두 기계의 운전 시간을 구합니다.','Rotate a robot arm and use a matrix to find the run times of two machines.','연립방정식, 회전, 고유벡터와 최소제곱','Systems, rotations, eigenvectors and least squares','#7040b1'],
 ['Engineering-Mathematics','공학수학','Engineering mathematics','전력 수요와 기계의 진동에서 반복되는 패턴을 찾아봅니다.','Look for repeating patterns in electrical demand and mechanical vibrations.','푸리에 성분, 진동, 방전과 공진','Fourier components, motion, discharge and resonance','#ae4718'],
 ['Probability-and-Statistics','확률과 통계학','Probability and statistics','풍력 터빈의 가동 확률을 구하고 전력 측정값의 산포를 비교합니다.','Find the probability of turbines operating together and compare the spread of meter readings.','확률분포, 평균, 분산과 표본','Distributions, means, variance and sampling','#006e55'],
 ['Numerical-Analysis','수치해석학','Numerical analysis','전류를 얼마나 정확히 구할 수 있을까요? 계산 횟수와 오차를 비교합니다.','How closely can we estimate a current? Compare the error with the number of calculations.','이분법, 사다리꼴 공식, 뉴턴법과 오일러법','Bisection, trapezoids, Newton and Euler methods','#9c432b'],
 ['ODE-Studio/docs','ODE 수치해석','Numerical methods for ODEs','현재 기울기로 다음 값을 예측하고 두 수치해를 정확해와 비교합니다.','Use a slope to predict the next value and compare two methods with an exact solution.','오일러법, RK4, 진자와 에너지 모형','Euler, RK4, pendulums and energy models','#1758bd'],
 ["Mathematics-for-AI","인공지능을 위한 수학","Mathematics for AI","전력 수요를 예측하는 작은 모형을 만들고, 예측 오차를 줄이는 과정을 따라갑니다.","Build a small model of electrical demand and watch how each learning step changes its error.","가중합, 활성화 함수, 손실과 경사하강법","Weighted sums, activation, loss and gradient descent","#2058b8",4,"학습률을 높이면 전력 예측이 항상 더 빨리 정확해질까요?","Does a higher learning rate always improve a demand forecast faster?"],
 ["Bayesian-Statistics","베이지안 통계학","Bayesian Statistics","새 관측이 들어올 때마다 처음의 추정이 얼마나 달라지는지 계산해 봅니다.","See how new observations change an initial estimate and the decisions based on it.","사전확률, 관측, 사후분포와 의사결정","Priors, observations, posteriors and decisions","#056755",1,"새로운 관측을 얻으면 처음에 추정한 확률은 어떻게 달라질까요?","How does a new observation change an initial probability?"],
 ["Tensor-Analysis","텐서해석학","Tensor Analysis","같은 재료라도 방향에 따라 달라지는 힘, 변형과 열의 흐름을 탐구합니다.","Investigate how force, deformation and heat flow depend on direction in the same material.","응력, 좌표 회전, 주응력과 열전도","Stress, rotating axes, principal stresses and heat flow","#5544a4",2,"측정하는 축을 돌리면 같은 재료의 변형률은 어떻게 보일까요?","What strain do we measure after rotating the axes?"],
 ["Topology","위상수학","Topology","전력망을 연결하고 고리를 변형하면서 어떤 성질이 그대로 남는지 찾아봅니다.","Connect sites and deform loops to see which features survive a change of shape.","연결 성분, 고리, 연속변형과 감김수","Components, loops, deformation and winding","#6842a5",1,"전선을 얼마나 길게 이어야 다섯 지점이 한 전력망이 될까요?","How long must each link reach for all five sites to share one network?"],
 ["Number-Theory","정수론","Number Theory","정수의 나눗셈과 나머지로 설비를 묶고 반복되는 일정을 비교해 봅니다.","Use divisibility and remainders to group equipment and compare repeating schedules.","약수, 배수, 나머지와 반복 주기","Divisors, multiples, remainders and cycles","#99451f",1,"부품을 5개씩 담을 때 몇 개면 남는 부품이 없을까요?","Which part counts fill boxes of five exactly?"],
 ["Complex-Analysis","복소해석학","Complex Analysis","평면의 두 좌표를 한 수로 표현하고, 회전과 복소함수의 변화를 연결해 봅니다.","Represent a point with one complex number and explore rotations and complex functions.","복소평면, 곱셈, 복소함수와 미분","The complex plane, multiplication, functions and derivatives","#164fa4",2,"복소수를 곱하면 평면의 방향은 어떻게 바뀔까요?","How does complex multiplication change direction in the plane?"],
 ["Abstract-Algebra","추상대수학","Abstract Algebra","대칭과 연산을 직접 합성하며 무엇을 되돌릴 수 있는지 살펴봅니다.","Compose symmetries and operations to discover when a transformation can be undone.","대칭, 합성, 역원과 연산 규칙","Symmetry, composition, inverses and operations","#a03d38",1,"회전한 물체를 처음의 배치로 되돌리려면 어떻게 할까요?","Which rotation restores the starting arrangement?"],
 ["Real-Analysis","실해석학","Real Analysis","‘가까워진다’는 말을 수치로 나타내고 허용 오차를 만족하는지 확인합니다.","Put a number on closeness and check when an approximation meets a target tolerance.","극한, 수렴, 연속성과 오차","Limits, convergence, continuity and error","#116b65",1,"몇 번째 항부터 목표 오차 안에 들어갈까요?","From which term onward is the error within tolerance?"],
 ["Computational-Geometry","계산기하학","Computational Geometry","점과 선의 좌표로 위치 관계를 판단하고 부지와 시설 배치 문제를 풀어 봅니다.","Use coordinates to reason about position, boundaries and the layout of engineering sites.","방향 판정, 경계, 거리와 넓이","Orientation, boundaries, distances and area","#3050a1",1,"한 점이 선의 왼쪽에 있는지 어떻게 판정할까요?","How can we tell which side of a directed line a point lies on?"],
 ["Dynamics-and-Kinetics","동역학과 힘의 작용","Dynamics and Kinetics","힘과 운동의 관계를 바탕으로 속도와 에너지, 충돌과 회전을 계산해 봅니다.","Link force and motion to speed, energy, impacts and rotation.","힘과 가속도, 일, 충격량과 회전","Force, acceleration, work, impulse and rotation","#9e4b11",1,"수레가 출발한 뒤 2초와 4초에 이동한 거리는 각각 얼마일까요?","How far has the cart travelled after two and four seconds?"],
 ["Computational-Fluid-Dynamics","전산유체역학","Computational Fluid Dynamics","흐름을 작은 칸으로 나누고 한 칸에서 다음 칸으로 옮겨 가는 양을 계산합니다.","Divide a flow into cells, then calculate how a quantity moves between neighbouring cells.","격자, 보존법칙, 이류와 확산","Grids, conservation, advection and diffusion","#006974",1,"작은 칸으로 들어오고 나가는 양이 다르면 무엇이 바뀔까요?","What changes when inflow and outflow through a cell differ?"],
 ["Numerical-Linear-Algebra","수치선형대수학","Numerical Linear Algebra","측정값에 작은 오차가 있을 때 연립방정식을 얼마나 정확하게 풀 수 있는지 실험합니다.","Solve linear systems and explore how measurement noise and rounding affect your answers.","소거법, 조건수, 반복법과 행렬 분해","Elimination, conditioning, iterations and matrix factors","#2556ad",1,"연립방정식에서 한 변수를 어떻게 없앨까요?","How can we eliminate a variable from a linear system?"],
 ["Neural-Networks","인공신경망","Neural Networks","센서 신호, 영상과 문장이 신경망을 통과하는 과정을 작은 계산으로 확인합니다.","Trace sensor signals, images and words through neural networks, one calculation at a time.","기초부터 CNN, 순환망, 생성 모델과 Transformer까지","From the first neuron to vision, sequences and generation","#6643a8",1,"발전량이 2 kW일 때 수요가 얼마면 퍼셉트론이 켜질까요?","At 2 kW of generation, what demand activates the perceptron?"]
];
const id=Number(document.body.dataset.course);
const groupNumber=Number(new URLSearchParams(location.search).get('group'));
const catalogFilter=[1,2,3,4].includes(groupNumber)?'?group='+groupNumber:'';
const topicCount=i=>i<6?4:i===6?3:i<18?8:i===18?12:40;
const home=id===0, root=home?'':'../';
let ko=document.documentElement.lang==='ko';
const t=(a,b)=>ko?a:b;
const get=s=>document.getElementById(s);
const nameOf=c=>t(c[1],c[2]);
// These controls reflect computed state. Do not restore stale form values over freshly rendered results.
window.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('input,select').forEach(el=>el.setAttribute('autocomplete','off'));
});
const description=c=>t(c[3],c[4]);
const file=()=>ko?'index.html':'en.html';
const linkTo=i=>root+courseList[i][0]+'/'+file();
const digits=i=>String(i).padStart(2,'0');
const paths={
  go:'M4 12h16m-7-7 7 7-7 7', back:'M20 12H4m7-7-7 7 7 7',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  play:'M6 4L20 12 6 20Z',pause:'M8 5v14M16 5v14',reset:'M3 10a9 9 0 1 1 2 8M3 4v7h7',
  lab:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
  book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
  film:'M3 5h18v14H3zM10 9l5 3-5 3z', download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-8 10 0 20 8-10 0-20',
  code:'M8 7l-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',up:'M12 20V4M5 11l7-7 7 7',
  slides:'M3 4h18M4 4v12h16V4M12 16v5M9 21l3-3 3 3M8 12l3-3 2 2 3-4'
};
function icon(key,size=19){
 return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${key==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
}
function heading(){
 document.documentElement.lang=ko?'ko':'en';
 document.title=home?t('Deep-Math Lab at KENTECH · 공학수학 실험실','Deep-Math Lab at KENTECH · Mathematics for engineering'):nameOf(courseList[id-1])+' · Deep-Math Lab at KENTECH';
 const brand=`<a class="brand" href="${home?'#top':root+file()+catalogFilter}"><img src="${root}shared/mark.svg" alt="" width="35" height="35"><span>Deep-Math Lab <small>at KENTECH</small></span></a>`;
 const nav=home?[
  ['#courses',t('전체 과목','Courses')],['#simulations',t('실험실','Labs')],['#library',t('학습 자료','Resources')]
 ]:[[root+file()+catalogFilter+'#courses',t('전체 과목','Courses')],['#study',t('개념과 실험','Lessons')],['#videos',t('강의 영상','Video')],['#energy',t('응용','Energy')],['#library',t('학습 자료','Resources')]];
 get('header').innerHTML=`<div class="wrap bar">${brand}<nav>${nav.map(([url,title])=>`<a href="${url}">${title}</a>`).join('')}</nav>
   <div class="languages">${icon('globe',18)}<button lang="ko" aria-pressed="${ko}">한국어</button><i></i><button lang="en" aria-pressed="${!ko}">EN</button></div></div>`;
 document.querySelectorAll('.languages button').forEach(b=>b.onclick=()=>{
  if((b.lang==='ko')===ko)return;
  const other=ko?'en.html':'index.html';
  const dest=new URL(other,location.href);
  dest.hash=location.hash;
  if(home) {
    const group=[...filters].findIndex(b=>b.getAttribute('aria-pressed')==='true');
    if(group>0)dest.searchParams.set('group',group);
    if(get('simulations')?.dataset.menu)dest.searchParams.set('lab',get('simulations').dataset.menu);
  } else {
    if(catalogFilter)dest.searchParams.set('group',groupNumber);
    const answer=document.querySelector('[data-choice][aria-pressed=true]');
    if(answer){
      dest.searchParams.set('choice',answer.dataset.choice);
      dest.searchParams.set('attempts',attempts);
    }
    if(document.querySelector('.film video')?.muted)dest.searchParams.set('muted','1');
    if(document.querySelector('#study .proof[open]'))dest.searchParams.set('proof','1');
    if(get('architectureLab')?.dataset.trace)dest.searchParams.set('trace',get('architectureLab').dataset.trace);
    if(get('compare').firstChild.open)dest.searchParams.set('cmp',get('compare').dataset.state||'');
    if(query.has('example'))dest.searchParams.set('example',query.get('example'));
    if(get('training')){
      dest.searchParams.set('model',get('architecture').value);
      dest.searchParams.set('epochs',get('training').dataset.epochs);
      if(get('fitProof').open)dest.searchParams.set('fitProof','1');
    }
    dest.searchParams.set('unit',unit+1);
    const saved=exerciseState(get('deepen'));
    if(saved.some(s=>s!==',0,0,0'))saved.forEach(s=>dest.searchParams.append('problem',s));
    dest.searchParams.set('values',settings.join(','));
    if(!get('presetTask').hidden){
      dest.searchParams.set('case','1');
      const slider=get('p'+control),rect=slider.getBoundingClientRect();
      if(rect.bottom>95 && rect.top<innerHeight)dest.hash=slider.id;
    }
    for(const part of ['solution','deeper']){
      if(document.querySelector('.'+part).open)dest.searchParams.set(part,'1');
    }
    const film=document.querySelector('.film.current');
    if(film){
      const video=film.querySelector('video');
      dest.searchParams.set('film',film.id);
      dest.searchParams.set('at',video.currentTime.toFixed(2));
      if(film.querySelector('details').open)dest.searchParams.set('transcript','1');
      const rect=film.getBoundingClientRect();
      if(rect.bottom>100 && rect.top<innerHeight)dest.hash=film.id;
    }
  }
  location.href=dest.href;
 });
 get('footer').innerHTML=`<div class="wrap bar">${brand} <a href="#top" class="link">${t('맨 위로','Back to top')} ${icon('up',16)}</a></div>`;
}
function materials(i){
 const prefix=home?courseList[i][0]+'/assets/':'assets/';
 const suffix=ko?'ko':'en';
 return [['slides','slides',t('강의 슬라이드','Lecture slides'),'pdf'],['book','notes',t('실험 노트와 풀이','Workbook with solutions'),'pdf'],['code',i===6?'ode':'lab',t('파이썬 실습','Python lab'),'py']].map(([ic,key,label,ext])=>`<a href="${prefix}${key}-${suffix}.${ext}" download aria-label="${nameOf(courseList[i])} · ${label}">${icon(ic)}<span>${label}</span>${icon('download',17)}</a>`).join('');
}
