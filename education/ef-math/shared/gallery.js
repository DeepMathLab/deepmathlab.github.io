(()=>{
 const lang=ko?'ko':'en',menu=directory[lang],host=get('simulations');
 const samples=(n,make)=>Array.from({length:n},(_,i)=>make(i)).join('');
 const dot=(x,y,color,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
 const x=[44,124,210,291],nodes=[[42,96],[19,52,85,118],[34,69,104],[69]];
 const network=nodes.map((a,j)=>j?a.map((y,k)=>nodes[j-1].map((v,l)=>`<path d="M${x[j-1]} ${v}L${x[j]} ${y}" stroke="${(j+l+k)%3?'#75c4f5':'#ffb589'}" stroke-width="${1+(j+k+l)%3}"/>`).join('')).join(''):'').join('')+
  nodes.map((a,j)=>a.map((y,i)=>dot(x[j],y,'#e9f7ff',13)+dot(x[j],y,(j+i)%3?'#316bc2':'#e68a4a',9)).join('')).join('');
 const attention=samples(5,i=>samples(i+1,j=>`<rect x="${25+23*j}" y="${15+23*i}" width="19" height="19" rx="4" fill="#a0ffec" opacity="${i===j?.96:.25+.12*((i*j)%5)}"/>`))+
  samples(4,i=>`<path d="M142 117 Q182 117 187 ${30+26*i}" fill="none" stroke="#6fdbcb" stroke-width="1.7"/><rect x="192" y="${21+i*26}" width="${[109,67,34,16][i]}" height="17" rx="5" fill="${i?'#65cabb':'#effffd'}"/>`);
 const solar=samples(25,i=>{const y=116-89*Math.sin(i*Math.PI/24);return `<rect x="${29+i*11.5}" y="${y}" width="8" height="${116-y}" rx="2" fill="#ffb476"/><rect x="${29+i*11.5}" y="${Math.max(54,y)}" width="8" height="${116-Math.max(54,y)}" rx="2" fill="#83c5fe"/>`})+'<path d="M19 54H325" stroke="white" stroke-dasharray="6 5" stroke-width="2"/>';
 const features=[
  ['#204583',network,t('신경망을 직접 학습시키기','Train a neural network'),t('분류·회귀 10종','10 datasets'),t('층과 뉴런을 더하고, 가중치를 바꿔 결정 경계와 시험 손실을 확인하세요.','Edit weights and add layers. Watch the decision boundary and test loss change.'),'Neural-Networks/playground.html?lang='+lang],
  ['#075953',attention,t('다음 토큰 예측하기','Predict the next token'),t('공학 예문 12개','12 prompts'),t('태양 전지와 집열기 문장을 비교하고, 두 어텐션 헤드가 어떤 단어에 집중하는지 보세요.','Compare solar cells and collectors. Inspect how two attention heads weight earlier words.'),'Neural-Networks/transformer.html?lang='+lang],
  ['#243357',solar,t('단계별로 현상 추적하기','Follow a model in time'),t('19과목 · 76가지 조건','19 courses · 76 presets'),t('인버터 한도를 낮추면 하루 발전량이 얼마나 줄까요? 한 시점을 저장해 바뀐 결과와 비교하세요.','How much solar energy does an inverter clip? Save a reading and test a lower limit.'),'simulator.html?course=1&lang='+lang]
 ];
 host.innerHTML=`<div class="wrap pad">
 <div class="labIntro"><h2>${t('시뮬레이션 실험실','Simulation labs')}</h2><a class="link" id="labShortcut" href="#labFinder">${t('신경망 모델 40주제','40 neural network topics')} ↓</a><a class="link" href="#experiments">${t('과목별 질문 보기','Browse questions')} ${icon('go',16)}</a></div>
 <div class="labPicks">${features.map(([bg,picture,title,count,idea,path])=>`<a href="${path}"><div style="background:${bg}"><svg viewBox="0 0 338 138" aria-hidden="true">${picture}</svg></div>
 <section><strong>${count}</strong><h3>${title} ${icon('go',18)}</h3><p>${idea}</p></section></a>`).join('')}</div>
 <div class="labFind" id="labFinder">
 <h3>${t('실험 찾아보기','Find an experiment')}</h3>
 <div id="labTypes">${[t('신경망 40주제 · 160예제','40 neural topics · 160 cases'),t('과목별 시뮬레이션','Course simulations'),t('조건 비교와 목표 찾기','Compare & solve'),t('분류와 회귀','Classification & regression'),t('트랜스포머','Transformer')].map((name,i)=>`<button type="button" data-kind="${i}">${name}</button>`).join('')}</div>
 <div class="labLine">
 <label id="labGroup"><span></span><select id="labList"></select></label>
 <label><span id="labItem"></span><select id="labExample"></select></label>
 <a id="labOpen" class="button solid">${t('실험 열기','Open lab')} ${icon('go',17)}</a>
 </div>
 <p id="labNote"></p>
 </div></div>`;
 const types=[...get('labTypes').children],list=get('labList'),item=get('labExample');
 let restoring=false;
 const fill=(el,items,requested)=>{
  el.replaceChildren(...items.map((s,i)=>new Option(s,i)));
  el.selectedIndex=items[requested]?requested:0;
 };
 let kind=0;
 function change(){
  const i=list.selectedIndex,n=item.selectedIndex;
  const where=kind===0?linkTo(19)+'?unit='+(i+1)+'&example='+(n+1)+'#architectureLab':
   kind===1?'simulator.html?lang='+lang+'&course='+(i+1)+'&example='+(n+1):
   kind===2?linkTo(i)+'?'+(i===6?'model':'unit')+'='+menu.compare[i][n][1]+'#compare':
   'Neural-Networks/'+(kind===3?'playground':'transformer')+'.html?lang='+lang+'&example='+(n+1);
  get('labOpen').href=where;
  get('labNote').textContent=[
   menu.models[i][0]+' · '+t('입력이나 출력을 눌러 각 단계의 계산을 확인하세요.','Pick an input or output to trace its calculation.'),
   menu.science[i]?.[0],
   t('조건 A와 B를 비교하고, 값을 가장 크게 또는 작게 만드는 입력과 목표값의 해를 찾아보세요.','Compare A and B, find an extreme, then try to reach a target value.'),
   n<6?t('분류 · 결정 경계와 정확도','Classification · decision boundary and accuracy'):t('회귀 · 연속값 예측과 평균 절대오차','Regression · continuous predictions and mean absolute error'),
   t('온도와 후보 제한을 바꾸며 다음 토큰의 확률을 확인하세요.','Change temperature and candidate filters to explore next-token probabilities.')
  ][kind];
  host.dataset.menu=[kind,i,n].join(',');
  if(!restoring){
   const dest=new URL(location.href);
   dest.searchParams.set('lab',host.dataset.menu);
   try{history.replaceState(history.state,'',dest)}catch(e){if(e.name!=='SecurityError')throw e}
  }
 }
 function group(n){
  const i=list.selectedIndex;
  const items=kind===0?menu.models[i].slice(1):kind===1?menu.science[i].slice(1):kind===2?menu.compare[i].map(([name])=>name):kind===3?menu.datasets:menu.prompts;
  fill(item,items,n);change();
 }
 function show(k,i,n){
  kind=k;
  types.forEach((b,j)=>b.setAttribute('aria-pressed',k===j));
  get('labGroup').hidden=k>2;
  get('labGroup').firstChild.textContent=k===0?t('모델과 연산','Model and operation'):t('과목','Course');
  get('labItem').textContent=k===2?t('비교 주제','Topic'):t('예제','Example');
  fill(list,k===0?menu.compare[19].map(([name],j)=>digits(j+1)+' · '+name):courseList.slice(0,k===1?19:20).map(nameOf),i);
  group(n);
 }
 get('labShortcut').onclick=()=>{if(kind!==0)show(0,0,0);list.focus({preventScroll:true})};
 list.onchange=()=>group(0);item.onchange=change;
 types.forEach((b,j)=>b.onclick=()=>show(j,0,0));
 function restore(){
  restoring=true;
  const [k,i,n]=(new URLSearchParams(location.search).get('lab')||'').split(',').map(Number);
  show(types[k]?k:0,i,n);
  restoring=false;
 }
 restore();
 window.addEventListener('pageshow',()=>setTimeout(restore,0));
})();
