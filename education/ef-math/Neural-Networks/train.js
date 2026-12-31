// Train on four labelled states of two power feeds.
(()=>{
 const host=get('training');
 const states=[[0,0,0],[0,1,1],[1,0,1],[1,1,0]];
 host.innerHTML=`<div class="sectionLabel">${icon('lab')} ${t('학습 실험','Training lab')} · XOR</div>
 <h2>${t('두 전원의 불일치를 학습시키기','Train a network to spot mismatched feeds')}</h2>
 <p class="lead">${t('두 전원 중 하나만 켜졌을 때 표시등을 켜려면 어떻게 할까요? 0은 꺼짐, 1은 켜짐입니다. 각 모형을 100회씩 학습시키고 맞힌 개수와 손실을 비교하세요. 손실이 작을수록 정답에 가까워집니다. 모형을 바꾸면 처음부터 시작합니다.','Light the indicator only when exactly one feed is on. Zero means off and one means on. Train each model for 100 epochs. Compare correct counts and losses. A smaller loss means a closer fit. Changing the model resets training.')}</p>
 <div class="trainer">
 <div>
  <label for="architecture">${t('모형 선택','Model')}</label>
  <select id="architecture"><option value="mlp">${t('다층 퍼셉트론','Multilayer perceptron')} · 2 → 3 → 1</option><option value="one">${t('단일 뉴런','Single neuron')} · 2 → 1</option></select>
  <div class="actions"><button class="button solid" id="fit">${t('100회 학습','Train 100 epochs')}</button><button id="onePass" class="button">${t('1회 학습','One epoch')}</button><button id="restart" class="button">${t('처음부터','Restart')}</button></div>
  <p id="fitStatus" role="status"></p>
  <table><thead><tr><th>A</th><th>B</th><th>${t('정답','Target')}</th><th>${t('출력','Output')}</th><th>${t('판정','Label')}</th></tr></thead><tbody id="fitRows"></tbody></table>
 </div>
 <div><div id="lossPlot"></div>
 <p>${t('가로축은 학습 횟수, 세로축은 평균 교차 엔트로피입니다. 반올림 전 출력이 0.5 이상이면 1로 판정합니다.','The graph tracks mean cross-entropy over epochs. A prediction of at least 0.5 counts as one. Labels use the unrounded output.')}</p></div></div>
 <p>${t('단일 뉴런을 100회, 이어서 100회 더 학습하세요. 표시된 손실이 같아도 정답 수가 달라질까요? 입력 (0, 1)의 출력과 0.5를 비교해 보세요.','Train a single neuron for 100 epochs, then 100 more. Can the correct count change while the displayed loss stays the same? Compare the output for (0, 1) with 0.5.')}</p>
 <p><a href="${pathFor(2)}" class="link">${t('03강의 XOR 회로','The XOR circuit in lesson 03')}</a>${t('와 Python lab3에서는 문턱 두 개를 직접 정합니다. 여기서는 같은 네 사례로 은닉 뉴런 세 개의 가중치를 학습합니다.',' and Python lab3 use two hand-set thresholds. Here you learn weights for three hidden neurons from the same four examples.')}</p>
 <details class="proof" id="fitProof" ${query.has('fitProof')?'open':''}><summary>${t('가중치는 어떻게 달라질까요?','How do the weights change?')}</summary><div>
 <div><h3>${t('한 번의 학습','One epoch')}</h3><p>${t('은닉 뉴런은 입력의 가중합에 편향을 더한 뒤 tanh를 적용합니다. 출력층은 시그모이드를 씁니다. 예측 p와 정답 y의 차이 p − y를 뒤로 전달해 네 자료의 평균 기울기를 얻습니다. 각 가중치에서 기울기의 0.7배를 뺍니다.','Hidden units apply tanh to weighted inputs plus a bias. The output uses a sigmoid. Backpropagate prediction minus target, average gradients over all four cases, and subtract 0.7 times each gradient.')}</p></div>
 <div><h3>${t('한 직선의 한계','The limit of a line')}</h3><p>${t('정답이 1인 두 점과 0인 두 점은 각각 정사각형의 반대편에 있습니다. 한 직선으로 두 쌍을 분리할 수 없습니다. 세 은닉 뉴런은 비선형 특징을 만듭니다. 표의 점수는 훈련 자료에 대한 결과입니다.','Each label occupies a different diagonal of a square. One straight line cannot separate them. Three hidden neurons supply nonlinear features. These scores describe the training set alone.')}</p></div></div></details>`;
 let w,loss,hidden;
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function predict([a,b]){
  const x=[a,b,1],h=hidden?[...w.slice(0,3).map(r=>Math.tanh(dot(r,x))),1]:x;
  return {x,h,p:1/(1+Math.exp(-dot(w.at(-1),h)))};
 }
 function step(){
  const gradients=w.map(r=>r.map(()=>0));
  for(const row of states){
   const {x,h,p}=predict(row),err=p-row[2];
   h.forEach((v,j)=>gradients.at(-1)[j]+=err*v);
   if(hidden)for(let j=0;j<3;j++){
    const delta=err*w[3][j]*(1-h[j]*h[j]);
    x.forEach((v,k)=>gradients[j][k]+=delta*v);
   }
  }
  w.forEach((r,j)=>r.forEach((v,k)=>r[k]-=.7*gradients[j][k]/4));
 }
 function measure(){
  loss.push(states.reduce((s,row)=>{
   const p=predict(row).p;
   return s-Math.log(row[2]?p:1-p);
  },0)/4);
 }
 function paint(){
  const n=loss.length-1;
  host.dataset.epochs=n;
  let correct=0;
  get('fitRows').innerHTML=states.map(row=>{
   const p=predict(row).p,label=Number(p>=.5),ok=label===row[2];
   if(ok)correct++;
   const rounded=fmt(p,5);
   const display=rounded==='0.5' && p!==.5 ? (p<.5?'&lt;':'&gt;')+'0.5' : rounded;
   return `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td><td>${display}</td><td>${label} ${ok?'✓':'×'}</td></tr>`;
  }).join('');
  get('fitStatus').textContent=t(`${n}회 · 손실 ${fmt(loss[n],5)} · 정답 ${correct}/4`,`Epoch ${n} · Loss ${fmt(loss[n],5)} · Correct ${correct}/4`);
  const g=new Graph(0,Math.max(100,n),0,1,t('학습 횟수','Epoch'),t('손실','Loss'));
  g.line(loss.map((v,i)=>[i,v]),violet);
  g.dot(n,loss[n]);
  get('lossPlot').innerHTML=g.svg().replaceAll('frame','lossFrame');
  get('fit').disabled=get('onePass').disabled=n>=1000;
 }
 function start(){
  hidden=get('architecture').value==='mlp';
  w=hidden?[[.8,-.6,.1],[-.4,.7,.2],[.5,.8,-.25],[.4,.5,-.3,.05]]:[[.3,-.4,.2]];
  loss=[];measure();paint();
 }
 function train(n){
  while(n-->0&&loss.length<=1000){step();measure()}
  paint();
 }
 get('fit').onclick=()=>train(100);
 get('onePass').onclick=()=>train(1);
 get('restart').onclick=get('architecture').onchange=start;
 if(query.get('model')==='one')get('architecture').value='one';
 start();
 train(Math.trunc(Number(query.get('epochs'))));
})();
