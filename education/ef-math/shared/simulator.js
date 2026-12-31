(()=>{
 const search=new URLSearchParams(location.search);
 ko=search.get('lang')!=='en';
 document.documentElement.lang=ko?'ko':'en';
 const lang=ko?'ko':'en',labs={...coreLabs(t),...advancedLabs(t)};
 const courseId=Object.hasOwn(labs,+search.get('course'))?+search.get('course'):1;
 const lab=labs[courseId],course=courseList[courseId-1];
 const link=file()+'#simulations',lesson=linkTo(courseId-1);
 const [startStep,startMetric,instruction]=[
  [48,1,t('하루가 끝난 48단계의 초과 에너지를 A로 저장합니다. 인버터 한도만 5에서 3 kW로 낮추면 몇 kWh가 더 남을까요?','Save the clipped energy at sunset, step 48. Lower only the inverter limit from 5 to 3 kW. How many more kWh are clipped?')],
  [48,0,t('한 바퀴의 일을 저장하고 회전 세기를 0으로 바꿔 보세요. 오른쪽으로 미는 힘만으로는 왜 일이 남지 않을까요?','Save the work over a full turn. Set the swirl to zero. Why does a constant push do no net work?')],
  [20,0,t('20시간 뒤의 A 충전소를 기준으로 잡고 두 방향 모두 40%로 맞추세요. 50대에 가까워질까요?','Save the expected count at station A after 20 hours. Set both rates to 40%. Does it approach 50 bikes?')],
  [48,1,t('2초 시점에서 진폭 경계를 저장하세요. 두 주파수를 모두 2 Hz로 맞추면 이 시점에서 어떤 변화가 생길까요?','Save the envelope at 2 s. Set both frequencies to 2 Hz. What changes at this instant?')],
  [8,0,t('45일의 관측 비율을 저장하고 난수 시작 번호를 7에서 23으로 바꾸세요. 두 예제를 200일까지 진행해도 차이가 남을까요?','Save the observed rate after 45 days. Change the seed from 7 to 23. Does the difference persist after 200 days?')],
  [3,1,t('세 번 갱신한 뉴턴 오차를 저장한 뒤 시작점을 4 m/s로 옮기세요. 이분법의 같은 단계도 바뀌나요?','Save the Newton error after three updates. Move the starting point to 4 m/s. Is bisection affected?')],
  [24,2,t('24분의 절대오차를 저장하고 h를 1분에서 0.5분으로 줄이세요. 같은 24분에서 몇 도 차이가 날까요?','Save the absolute error at 24 min. Halve h from 1 to 0.5 min and compare errors at minute 24.')],
  [30,1,t('30회 학습한 후버 모형의 w를 저장하세요. 마지막 측정 오차를 0으로 만들면 두 방법 중 어느 w가 더 크게 바뀔까요?','Save the Huber fit after 30 updates. Remove the last reading error. Which fit moves more?')],
  [11,0,t('11회 점검 후 사후 평균을 저장하고 사전 강도만 60으로 바꾸세요. 처음 믿었던 20% 쪽으로 얼마나 이동하나요?','Save the posterior mean after eleven trials. Increase prior strength to 60. How far does the estimate move toward 20%?')],
  [9,2,t('45°에서 옆 성분을 저장하고 두 열전도율을 모두 6으로 맞추세요. 두 화살표가 나란해지나요?','Save the transverse component at 45°. Set both conductivities to 6. Do the arrows align?')],
  [14,0,t('연결 거리 2.8 km를 기준으로 한 단계 더 가세요. 가운데가 이어질 때 연결 성분과 고리 중 무엇이 변하나요?','Save the graph at 2.8 km. Move one step forward to connect the center. Does the component count or the loop count change?')],
  [12,1,t('12번 이동한 뒤 방문한 칸 수를 저장하세요. 측정 간격 d를 5에서 4로 바꾸면 몇 칸을 놓칠까요?','Save the number of slots seen after 12 moves. Change stride d from 5 to 4. How many slots are missed?')],
  [18,0,t('180°의 합성 실효값을 저장하세요. 두 번째 전류만 3 A로 낮춰도 서로 완전히 상쇄될까요?','Save the resultant at 180°. Change only the second current to 3 A. Does cancellation remain complete?')],
  [2,2,t('두 연산을 마친 뒤 배치를 저장하고 90° 회전 횟수를 2로 바꾸세요. 두 배치가 일치하나요?','Save the arrangements after two operations. Set the number of quarter turns to two. Do the arrangements now agree?')],
  [40,0,t('40단계의 오차 상한을 저장하고 b를 1로 바꾸세요. 끝점에서 오차가 0이어도 상한은 왜 1일까요?','Save the supremum at step 40. Set b to 1. Why is the supremum 1 even though endpoint error is zero?')],
  [8,2,t('로봇 중심이 A에 있을 때의 여유 거리를 저장하고 주행선 높이를 2 m로 옮기세요. 여유 거리의 부호가 바뀌나요?','Save the clearance when the center reaches A. Raise the route to 2 m. Does the sign change?')],
  [6,2,t('6단계의 운동에너지를 저장하고 질량만 5 kg으로 늘리세요. 에너지의 합도 바뀌었나요?','Save kinetic energy at step 6. Increase only the mass to 5 kg. Does total energy change too?')],
  [32,1,t('32단계 총량을 저장한 뒤 확산수만 0.15로 바꾸세요. 총량과 최고 농도를 각각 비교하세요.','Save the total at step 32. Increase diffusion to 0.15. Compare both total dye and peak concentration.')],
  [20,0,t('20회 갱신한 최대 오차를 저장하고 가중치를 0.4로 줄이세요. 같은 반복 횟수에서 어느 쪽 오차가 더 작나요?','Save the maximum error after 20 updates. Reduce the weight to 0.4. Which error is smaller for the same iteration count?')]
 ][courseId-1];
 const related=[3,4,3,1,4,3,'cooling',4,6,7,1,1,2,2,8,3,2,6,8][courseId-1];
 const comparison=lesson+'?'+(courseId===7?'model=':'unit=')+related+'#compare';
 const label=t('단계별 실험','Interactive simulations');
 document.title=lab.title+' · Deep-Math Lab at KENTECH';
 const fmt=x=>String(+x.toPrecision(6)).replace(/-/g,'−');
 const exampleId=Number(search.get('example'))-1;
 let example=lab.examples[exampleId]?exampleId:0;
 const valid=a=>a.length===lab.params.length&&a.every((v,i)=>{
  const [,lo,hi,h]=lab.params[i],k=(v-lo)/h;
  return v>=lo&&v<=hi&&Math.abs(k-Math.round(k))<1e-7;
 });
 const read=key=>(search.get(key)||'').split(',').map(Number);
 let args=valid(read('v'))?read('v'):lab.examples[example].slice(1);
 let frames=lab.run(...args),frame=frames[+search.get('step')]?+search.get('step'):0;
 let metric=lab.metrics[+search.get('measure')]?+search.get('measure'):0,timer,pin;
 const saved=read('pin'),values=saved.slice(1);
 if(valid(values)){
  const point=lab.run(...values)[saved[0]];
  if(point)pin={step:saved[0],args:values,values:point.values};
 }
 get('header').innerHTML=`<div class="wrap bar"><a class="brand" href="${link}"><img src="shared/mark.svg" width="35" height="35" alt=""><span>Deep-Math Lab <small>at KENTECH</small></span></a>
  <nav><a href="${link}">${t('전체 실험','All labs')}</a><a href="${lesson}">${t('과목 강의','Course')} ${icon('go',16)}</a><a href="Neural-Networks/playground.html?lang=${lang}">${t('신경망 학습','Network training')}</a></nav>
  <div class="languages">${icon('globe',16)}<a lang="ko">한국어</a><i></i><a lang="en">EN</a></div></div>`;
 get('bench').innerHTML=`<div class="simTop">
  <a class="link" href="${link}">${icon('back',17)} ${label}</a>
  <select aria-label="${t('과목 선택','Choose course')}" id="simSubject">${Object.keys(labs).map(k=>`<option value="${k}">${digits(k)} · ${nameOf(courseList[k-1])}</option>`).join('')}</select>
 </div>
 <h1>${lab.title}</h1><p class="lead">${lab.question}</p>
 <div class="simPresets">${lab.examples.map(([name],i)=>`<button data-preset="${i}"><b>${digits(i+1)}</b> ${name}</button>`).join('')}</div>
 <div class="simMission"><button id="simStart">${t('예제 1 기준 저장','Pin example 1')} ${icon('go',16)}</button><span>${instruction}</span></div>
 <div class="simLayout">
  <section class="simStage">
   <div class="simTop"><h2>${t('모형 관찰','Watch the model')}</h2><output id="simIndex"></output></div>
   <svg id="simScene" viewBox="0 0 520 275" role="img" aria-label="${lab.title}" aria-describedby="simCaption"></svg>
   <div class="simTransport">
    <button id="simPlay"></button><button id="simBack" aria-label="${t('한 단계 뒤로','Previous step')}">−1</button><button id="simNext" aria-label="${t('한 단계 앞으로','Next step')}">+1</button>
    <input type="range" id="simScrub" min="0" step="1" aria-label="${t('계산 단계','Step')}">
    <select id="simSpeed" aria-label="${t('재생 속도','Playback speed')}"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option></select>
   </div>
   <div id="simCaption"></div>
   <div class="simFormula">${lab.formula}</div><p>${lab.note}</p>
  </section>
  <section class="simPanel">
   <div class="simTop"><h2>${t('조건 바꾸기','Adjust conditions')}</h2><button id="simReset">${icon('reset',16)} ${t('초기화','Reset')}</button></div>
   ${lab.params.map(([name,min,max,h],i)=>`<label for="arg${i}">${name} <output id="argRead${i}"></output></label><input id="arg${i}" type="range" min="${min}" max="${max}" step="${h}">`).join('')}
   <p class="simGuide">${t('측정값을 누르면 아래 그래프가 바뀝니다.','Pick a reading to plot its history.')}</p>
   <div class="simReadings">${lab.metrics.map((name,i)=>`<button data-metric="${i}"><span>${name}</span><b></b></button>`).join('')}</div>
   <svg id="simPlot" role="img" viewBox="0 0 400 142"></svg>
   <div class="simTop"><button id="simPin">${t('현재값을 A로 저장','Save current point as A')}</button><button id="simClear">${t('비교 끝내기','Clear A')}</button></div>
   <div id="simCompare"></div>
  </section>
 </div>
 <div class="simTop simEnd"><a class="link" href="${lesson}">${nameOf(course)} · ${t('강의와 문제','Lessons & exercises')} ${icon('go',16)}</a>
 <a class="link" href="${comparison}">${t('관련 수업에서 목표값 찾기','Find a target in a related lesson')} ${icon('go',16)}</a></div>`;
 const presets=[...document.querySelectorAll('[data-preset]')],buttons=[...document.querySelectorAll('[data-metric]')];
 const switchers=[...document.querySelectorAll('.languages a')];
 get('simSubject').value=courseId;
 get('simSubject').onchange=e=>location.assign('?course='+e.target.value+'&lang='+lang);
 function links(){
  const qs=new URLSearchParams({course:courseId,example:example+1,v:args.join(','),step:frame,measure:metric});
  if(pin)qs.set('pin',[pin.step,...pin.args].join(','));
  switchers.forEach(a=>{
   if(a.lang===lang)a.setAttribute('aria-current','page');
   qs.set('lang',a.lang);
   a.href='?'+qs;
  });
  qs.set('lang',lang);
  if(!timer)try{history.replaceState(null,'','?'+qs)}catch(e){if(e.name!=='SecurityError')throw e}
 }
 function plot(){
  const data=frames.map(r=>r.values[metric]),a=pin?.values[metric];
  const lo=Math.min(...data,a??Infinity),hi=Math.max(...data,a??-Infinity);
  const X=i=>86+295*i/(data.length-1),Y=v=>hi===lo?60:106-90*(v-lo)/(hi-lo);
  const line=end=>data.slice(0,end+1).map((z,i)=>X(i)+','+Y(z)).join(' ');
  const s=get('simPlot');
  s.setAttribute('aria-label',lab.metrics[metric]+' · '+fmt(data[frame]));
  s.innerHTML=`<g fill="#48607c" font-size="14"><text x="80" y="${Y(hi)+5}" text-anchor="end">${fmt(hi)}</text>
   ${hi===lo?'':`<text x="80" y="111" text-anchor="end">${fmt(lo)}</text>`}
   <text x="86" y="134" text-anchor="middle">0</text><text x="233" y="134" text-anchor="middle">${t('단계','Step')}</text><text x="381" y="134" text-anchor="middle">${data.length-1}</text></g>
   <path d="M86 16H381 M86 61H381 M86 106H381" stroke="#dae4f0"/>
   ${pin?`<path d="M86 ${Y(a)}H381" stroke="#b54d1e" stroke-width="2" stroke-dasharray="5 4"/>`:''}
   <polyline points="${line(data.length-1)}" fill="none" stroke="#aec6e6" stroke-width="2"/>
   <polyline points="${line(frame)}" fill="none" stroke="#1757be" stroke-width="3"/>
   <circle cx="${X(frame)}" cy="${Y(data[frame])}" fill="#1459c9" stroke="white" stroke-width="2" r="6"/>`;
 }
 function draw(){
  const row=frames[frame],last=frames.length-1;
  get('simIndex').textContent=frame+' / '+last;
  get('simScrub').max=last;get('simScrub').value=frame;
  get('simBack').disabled=!frame;get('simNext').disabled=frame===last;
  get('simScene').innerHTML=row.svg;
  get('simCaption').textContent=row.description;
  presets.forEach((b,i)=>b.setAttribute('aria-pressed',args.every((v,j)=>v===lab.examples[i][j+1])&&example===i));
  args.forEach((v,i)=>{
   const text=v+' '+lab.params[i][4];
   get('arg'+i).value=v;get('arg'+i).setAttribute('aria-valuetext',text);
   get('argRead'+i).value=text;
  });
  buttons.forEach((el,i)=>{
   el.setAttribute('aria-pressed',metric===i);
   el.lastChild.textContent=fmt(row.values[i]);
  });
  get('simClear').hidden=!pin;
  get('simCompare').textContent=pin?`A · ${t('단계','Step')} ${pin.step} · ${pin.args.map((v,i)=>lab.params[i][0]+' '+v+' '+lab.params[i][4]).join(' / ')}\n${lab.metrics[metric]}　A ≈ ${fmt(pin.values[metric])}　·　${t('현재','Now')} (${t('단계','step')} ${frame}) − A ≈ ${fmt(row.values[metric]-pin.values[metric])} ${lab.metrics[metric].endsWith('(%)')?t('%p','pp'):''}`:t('A를 저장한 뒤 조건을 바꾸세요. 주황 점선이 비교 기준입니다.','Save A, then change the conditions. The dashed orange line marks the reference.');
  plot();links();
 }
 function stop(){
  clearInterval(timer);timer=null;
  get('simPlay').innerHTML=icon('play',15)+t('재생','Play');
 }
 function play(){
  if(frame===frames.length-1)frame=0;
  get('simPlay').innerHTML=icon('pause',15)+t('정지','Pause');
  timer=setInterval(()=>{
   frame++;
   if(frame===frames.length-1)stop();
   draw();
  },Math.max(86,Math.min(700,10000/(frames.length-1)))/+get('simSpeed').value);
  draw();
 }
 function choose(i){
  stop();example=i;args=lab.examples[i].slice(1);
  const atEnd=frame===frames.length-1;
  frames=lab.run(...args);frame=pin?(atEnd?frames.length-1:Math.min(frame,frames.length-1)):0;draw();
 }
 presets.forEach((b,i)=>b.onclick=()=>choose(i));
 buttons.forEach((b,i)=>b.onclick=()=>{metric=i;draw()});
 args.forEach((_,i)=>get('arg'+i).oninput=e=>{
  const end=frame===frames.length-1;
  stop();args[i]=+e.target.value;frames=lab.run(...args);
  frame=end?frames.length-1:Math.min(frame,frames.length-1);draw();
 });
 get('simReset').onclick=()=>{pin=null;metric=0;choose(example)};
 get('simScrub').oninput=e=>{stop();frame=+e.target.value;draw()};
 get('simBack').onclick=()=>{stop();frame--;draw()};
 get('simNext').onclick=()=>{stop();frame++;draw()};
 get('simPlay').onclick=()=>{if(timer){stop();links()}else play()};
 get('simSpeed').onchange=()=>{if(timer){stop();play()}};
 get('simPin').onclick=()=>{stop();pin={step:frame,args:args.slice(),values:frames[frame].values};draw()};
 get('simStart').onclick=()=>{
  choose(0);metric=startMetric;frame=startStep;
  get('simPin').click();get('simScene').scrollIntoView({block:'center'});
 };
 get('simClear').onclick=()=>{pin=null;draw()};
 stop();draw();
})();
