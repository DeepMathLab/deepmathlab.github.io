'use strict';
(()=>{
window.mountPlayground=function(host,ko,saved){
 const t=(kr,en)=>ko?kr:en;
 const $=id=>host.querySelector('#pg-'+id);
 const sequence=n=>Array.from({length:n},(_,i)=>i);
 const clamp=v=>Math.max(-1,Math.min(1,v));
 const fmt=v=>Math.abs(v)>=100?Number(v.toPrecision(3)).toString():v.toFixed(3);
 const blue='#1555c4',orange='#b14d14',teal='#00786b',ink='#112948';
 const examples=[
  [t('원','Circle'),
   t('x² + y² < 0.5인 점이 파란색입니다. 은닉층을 모두 없애고 x², y²를 입력에 추가하면 경계가 어떻게 달라질까요?',
     'Blue points satisfy x² + y² < 0.5. Remove all hidden layers, then add x² and y² as inputs. What happens to the boundary?'),
   (x,y)=>+(x*x+y*y<.5)],
  ['XOR',
   t('x와 y의 부호가 서로 다르면 1입니다. 은닉층을 없애고 xy를 켜 보세요. 사분면 두 개를 한 번에 구별할 수 있나요?',
     'Opposite signs give label 1. With no hidden layers, switch on xy. Can one feature identify both opposite quadrants?'),
   (x,y)=>+(x*y<0)],
  [t('나선','Spiral'),
   t('두 갈래의 나선을 구별하세요. 은닉층의 뉴런 수를 늘려도 중심 부근이 어려운 이유를 점 사이의 거리로 설명해 보세요.',
     'Separate two spiral arms. Increase the width of each hidden layer. Why might points near the center still be difficult to separate?'),
   (x,y)=>+(Math.sin(Math.atan2(y,x)-8*Math.hypot(x,y))>0)],
  [t('두 무리','Two clusters'),
   t('서로 다른 두 중심 주변에 점을 뿌렸습니다. 은닉층이 없어도 어디까지 맞힐 수 있나요? 두 무리가 겹치는 곳을 찾아보세요.',
     'Each group gathers around its own center. How well can a straight line do? Look for points where the groups overlap.')],
  [t('발열체','Heater'),
   t('기준 전압과 저항의 배수를 v = 1 + x, r = 1 + 0.8y라 둡니다. 저항의 발열 전력이 기준보다 크면 v²/r > 1이므로 1입니다. x²를 추가하면 왜 도움이 될까요?',
     'Let v = 1 + x and r = 1 + 0.8y be voltage and resistance relative to reference values. A heating power ratio v²/r above 1 gives label 1. Why might x² help?'),
   (x,y)=>+((1+x)**2>1+.8*y)],
  [t('태양광 목표','Solar target'),
   t('햇빛의 세기 s = (x + 1)/2와 변환 효율 e = (y + 1)/2는 각각 기준값에 대한 비율입니다. 출력 비율 se가 0.25를 넘으면 1입니다. 두 값 중 하나가 0에 가까우면 어떻게 될까요?',
     'Sunlight s = (x + 1)/2 and efficiency e = (y + 1)/2 are fractions of reference levels. Label 1 means the power fraction se exceeds 0.25. What if either factor is nearly zero?'),
   (x,y)=>+((x+1)*(y+1)>1)],
  [t('평면','Plane'),
   t('목표값은 (x + y)/2입니다. 은닉층을 모두 없애고 가중치 두 개가 각각 0.5에 가까워지는지 살펴보세요.',
     'The target is (x + y)/2. Remove all hidden layers. Do the two input weights approach 0.5?'),
   (x,y)=>(x+y)/2],
  [t('안장면','Saddle'),
   t('목표값은 xy입니다. x가 양수일 때와 음수일 때 y를 늘리면 예측값은 각각 어떻게 달라지나요? xy를 입력에 추가해 보세요.',
     'The target is xy. How does increasing y change the prediction when x is positive or negative? Add xy as a feature.'),
   (x,y)=>x*y],
  [t('태양광 출력','Solar power'),
   t('햇빛의 세기 s = (x + 1)/2와 변환 효율 e = (y + 1)/2는 각각 기준값에 대한 비율입니다. 출력 비율 se를 2se − 1로 바꿔 학습합니다. 두 값이 모두 절반이면 목표값은 얼마인가요?',
     'Sunlight s = (x + 1)/2 and efficiency e = (y + 1)/2 are fractions of reference levels. We scale their product se to a target of 2se − 1. What is the target when both factors are half their reference values?'),
   (x,y)=>(1+x)*(1+y)/2-1],
  [t('저항 손실','Resistive loss'),
   t('전류와 저항의 기준값에 대한 비율을 i = (x + 1)/2, r = (y + 1)/2로 둡니다. 손실 전력 비율 i²r을 2i²r − 1로 바꿔 학습합니다. 전류를 두 배로 하면 손실 전력은 몇 배가 되나요?',
     'Current i = (x + 1)/2 and resistance r = (y + 1)/2 are fractions of reference values. The target is 2i²r − 1, a rescaled power loss. How does doubling the current affect the original loss of power?'),
   (x,y)=>(x+1)**2*(y+1)/4-1]
 ];
 const features=[
  ['x',x=>x],['y',(x,y)=>y],['x²',x=>x*x],['y²',(x,y)=>y*y],
  ['xy',(x,y)=>x*y],['sin(πx)',x=>Math.sin(Math.PI*x)],['sin(πy)',(x,y)=>Math.sin(Math.PI*y)]
 ];
 const activations={
  tanh:[Math.tanh,a=>1-a*a],
  ReLU:[z=>Math.max(0,z),a=>+(a>0)],
  sigmoid:[z=>1/(1+Math.exp(-z)),a=>a*(1-a)],
  linear:[z=>z,()=>1]
 };
 // This classroom example uses fixed streams for data, initial weights and shuffling.
 const seed=50106, count=400, limit=1000;
 const url=new URL(location.href);
 let example=Number(url.searchParams.get('example'))-1;
 if(!Number.isInteger(example)||!examples[example])example=0;
 const regression=()=>example>=6;
 let dataSeed=seed,inputs=[0,1],hidden=[4,2],probe=[0,0];
 let points,train,test,layers,activation,shuffleRandom,history,epoch,timer;
 let target,parameter,nodes,edges;
 function random(seed){
  return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 }
 function shuffle(array,rnd){
  for(let i=array.length-1;i>0;i--){
   const j=Math.floor(rnd()*(i+1));
   [array[i],array[j]]=[array[j],array[i]];
  }
 }
 function sample(id,n,seed,noise){
  const rnd=random(seed),jitter=random(seed+311);
  return sequence(n).map(i=>{
   let x=rnd()*2-1,y=rnd()*2-1,label;
   if(id===3){
    label=i%2;
    const center=label ? .42 : -.42;
    const spread=()=>.37*(rnd()+rnd()+rnd()+rnd()-2);
    x=clamp(center+spread());
    y=clamp(center*.7+spread());
   }else{
    if(id===2){
     const r=.05+.91*rnd(),a=8*r+(i%2+.36+.28*rnd())*Math.PI;
     x=r*Math.cos(a);y=r*Math.sin(a);
    }
    label=examples[id][2](x,y);
   }
   // Measurement noise perturbs coordinates while keeping the original target.
   return {x:clamp(x+noise*(jitter()*2-1)),y:clamp(y+noise*(jitter()*2-1)),label};
  });
 }
 function makeLayer(width,prev,rnd,fn){
  const scale=Math.sqrt(6/(prev+width));
  const w=sequence(width).map(()=>sequence(prev+1).map(j=>(2*rnd()-1)*(j===prev ? .1 : scale)));
  return {w,g:w.map(row=>row.map(()=>0)),a:sequence(width),z:sequence(width),delta:sequence(width),fn};
 }
 // Reuse the activation arrays in training, scoring and the response maps.
 function forward(x,y){
  let a=layers[0].a;
  for(let i=0;i<inputs.length;i++)a[i]=features[inputs[i]][1](x,y);
  for(let l=1;l<layers.length;l++){
   const layer=layers[l];
   for(let i=0;i<layer.a.length;i++){
    const w=layer.w[i];
    let z=w[a.length];
    for(let j=0;j<a.length;j++)z+=a[j]*w[j];
    layer.z[i]=z;
    layer.a[i]=layer.fn(z);
   }
   a=layer.a;
  }
  return a[0];
 }
 function accumulate({x,y,label}){
  const p=forward(x,y);
  layers.at(-1).delta[0]=(p-label)*(regression()?2:1);
  for(let l=layers.length-1;l>0;l--){
   const layer=layers[l],prev=layers[l-1];
   if(l>1)prev.delta.fill(0);
   for(let i=0;i<layer.a.length;i++){
    const d=layer.delta[i],g=layer.g[i];
    for(let j=0;j<prev.a.length;j++){
     g[j]+=d*prev.a[j];
     if(l>1)prev.delta[j]+=d*layer.w[i][j];
    }
    g[prev.a.length]+=d;
   }
   if(l>1)for(let j=0;j<prev.a.length;j++)prev.delta[j]*=activation[1](prev.a[j]);
  }
 }
 function trainEpoch(){
  const batch=+$('batch').value,rate=+$('rate').value,penalty=$('penalty').value,lambda=+$('strength').value;
  const before=layers.slice(1).map(layer=>layer.w.map(row=>row.slice()));
  shuffle(train,shuffleRandom);
  for(let start=0;start<train.length;start+=batch){
   const size=Math.min(batch,train.length-start);
   for(let i=0;i<size;i++)accumulate(train[start+i]);
   for(const layer of layers.slice(1)){
    for(let i=0;i<layer.w.length;i++){
     const row=layer.w[i],g=layer.g[i];
     for(let j=0;j<row.length;j++){
      const w=row[j],reg=penalty==='L1'?Math.sign(w):penalty==='L2'?w:0;
      row[j]-=rate*(g[j]/size+(j===row.length-1?0:lambda*reg));
      g[j]=0;
      if(!Number.isFinite(row[j])||Math.abs(row[j])>100){
       layers.slice(1).forEach((layer,k)=>{
        layer.w=before[k];
        layer.g.forEach(r=>r.fill(0));
       });
       return false;
      }
     }
    }
   }
  }
  return true;
 }
 function measure(set){
  let sum=0,score=0;
  for(const {x,y,label} of set){
   const p=forward(x,y),z=layers.at(-1).z[0];
   sum+=regression()?(p-label)**2:Math.log1p(Math.exp(-Math.abs(z)))+Math.max(0,z)-label*z;
   score+=regression()?Math.abs(p-label):+(+(p>=.5)===label);
  }
  return {loss:sum/set.length,score:score/set.length};
 }
 function record(){
  history.push([measure(train),measure(test)]);
  epoch=history.length-1;
 }
 const icon=d=>`<svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20"><path d="${d}" fill="currentColor"/></svg>`;
 const play=icon('M4 2L18 10L4 18Z'),pause=icon('M4 3H8V17H4ZM12 3H16V17H12Z');
 const options=(pairs,value)=>pairs.map(item=>{
  const [id,label]=Array.isArray(item)?item:[item,item];
  return `<option value="${id}" ${id===value?'selected':''}>${label}</option>`;
 }).join('');
 const select=(id,label,values,value)=>`<label>${label}<select id="pg-${id}">${options(values,value)}</select></label>`;
 const slider=(id,label,min,max,value,step)=>`<label for="pg-${id}">${label}<output id="pg-${id}-value"></output></label><input id="pg-${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}">`;
 host.innerHTML=`
  <div class="pg-head">
   <h1>${t('신경망 실험실','Neural network playground')}</h1>
   <div class="pg-actions">
    <button type="button" id="pg-run" class="pg-primary"></button>
    <button type="button" id="pg-step">${icon('M3 3L14 10L3 17ZM15 3H17V17H15Z')} ${t('한 번','Step')}</button>
    <button type="button" id="pg-reset">${icon('M2 2V9H9L6.1 6.1A5.5 5.5 0 1 1 4.5 11H2.3A7.7 7.7 0 1 0 4.5 4.5Z')} ${t('초기화','Reset')}</button>
    <strong>${t('학습 횟수','Epoch')} <span id="pg-epoch">0</span></strong>
   </div>
  </div>
  <p id="pg-intro"><strong id="pg-current"></strong> · <span id="pg-prompt"></span></p>
  <div class="pg-toolbar">
   ${select('task',t('문제 유형','Task'),[['class',t('분류','Classification')],['reg',t('회귀','Regression')]],regression()?'reg':'class')}
   ${select('rate',t('학습률','Learning rate'),[.001,.003,.01,.03,.1,.3],.03)}
   ${select('activation',t('활성화 함수','Activation'),['tanh','ReLU','sigmoid',['linear',t('선형','Linear')]],'tanh')}
   ${select('penalty',t('규제','Regularization'),[['none',t('없음','None')],'L1','L2'],'none')}
   ${select('strength',t('규제 강도','Strength'),[.0001,.001,.01,.1],.001)}
   ${select('batch',t('배치 크기','Batch size'),[1,5,10,20,40,100,[count,t('훈련 전체','Full train set')]],10)}
  </div>
  <div id="pg-message" role="status"></div>
  <div class="pg-work">
   <div class="pg-data pg-panel">
    <div class="pg-row">
     <h2>${t('데이터','Data')}</h2>
     <button type="button" id="pg-sample">${t('다시 뽑기','Resample')}</button>
    </div>
    <div id="pg-datasets"></div>
    <div class="pg-sliders">
     ${slider('split',t('훈련 비율','Training share'),10,90,50,10)}
     <p id="pg-split-info"></p>
     ${slider('noise',t('입력 잡음','Input noise'),0,50,0,5)}
    </div>
    <div>
     <h3>${t('입력 특성','Input features')}</h3>
     <div id="pg-features">${features.map(([name],i)=>`<button type="button" data-feature="${i}">${name}</button>`).join('')}</div>
    </div>
   </div>
   <div class="pg-net pg-panel">
    <div class="pg-row">
     <h2>${t('신경망','Network')}</h2>
     <div class="pg-depth">
      <button type="button" id="pg-less" aria-label="${t('은닉층 하나 빼기','Remove a hidden layer')}">−</button>
      <strong id="pg-depth"></strong>
      <button type="button" id="pg-more" aria-label="${t('은닉층 하나 더하기','Add a hidden layer')}">+</button>
     </div>
    </div>
    <div id="pg-headings"></div>
    <div id="pg-diagram"></div>
    <div class="pg-key">
     <span><i></i>${t('양의 가중치','Positive weight')}</span>
     <span><i></i>${t('음의 가중치','Negative weight')}</span>
    </div>
    <p>${t('작은 그림은 입력 위치별 뉴런의 출력입니다. 파란색일수록 값이 큽니다. 선이 굵을수록 가중치의 절댓값이 큽니다. 그림이나 선을 눌러 보세요.',
           'Each square maps one unit’s response. Bluer areas give higher values. Thicker lines mean larger absolute weights. Select a square or a line.')}</p>
    <div class="pg-inspector">
     <div class="pg-row"><strong id="pg-unit"></strong><span id="pg-value"></span></div>
     <form id="pg-editor">
      <select id="pg-parameter" aria-label="${t('가중치 또는 편향 선택','Choose weight or bias')}"></select>
      <input type="number" step="any" min="-100" max="100" required id="pg-weight" aria-label="${t('새 매개변수 값','New parameter value')}">
      <button type="submit">${t('적용','Apply')}</button>
     </form>
     <p id="pg-edit-tip">${t('적용하면 다른 가중치는 유지하고 횟수와 손실 기록을 새로 시작합니다.',
                             'Apply keeps the other parameters and restarts the epoch count and loss chart.')}</p>
    </div>
   </div>
   <div class="pg-out pg-panel">
    <div class="pg-row"><h2>${t('예측','Prediction')}</h2><strong id="pg-score"></strong></div>
    <canvas id="pg-map" width="640" height="640" tabindex="0" aria-label="${t('예측 지도. 위치를 누르거나 방향키로 탐색하세요.','Prediction map. Select a point or use the arrow keys.')}"></canvas>
    <div class="pg-scale"><span id="pg-low"></span><i></i><span id="pg-high"></span></div>
    <div class="pg-switches">
     <label><input type="checkbox" id="pg-show-test">${t('시험점 표시','Show test points')}</label>
     <label id="pg-hard-label"><input type="checkbox" id="pg-hard">${t('두 색만','Two colors')}</label>
    </div>
    <p id="pg-probe" aria-live="off"></p>
    <div class="pg-loss">
     <h3 id="pg-loss-name"></h3>
     <div class="pg-row">
      <span>${t('훈련','Train')} <b id="pg-train"></b></span>
      <span>${t('시험','Test')} <b id="pg-test"></b></span>
     </div>
     <svg id="pg-plot" role="img" viewBox="0 0 300 98" aria-label="${t('학습 횟수에 따른 훈련 및 시험 손실','Training and test loss by epoch')}"></svg>
    </div>
   </div>
  </div>
  <div class="pg-note">
   <div><h2 id="pg-experiment"></h2><p id="pg-try"></p>
    <p>${t('가로축 x와 세로축 y의 범위는 −1부터 1입니다. 400개 점 중 훈련점만 가중치를 바꿉니다. 한 번에 설정 하나만 바꾸고 같은 학습 횟수에서 시험 손실을 비교해 보세요.',
          'Both the horizontal x and vertical y axes span −1 to 1. Of the 400 points, only the training subset updates the weights. Change one setting at a time and compare test losses at the same epoch.')}</p>
   </div>
   <div>
    <h2>${t('그래프 읽기','Reading the plots')}</h2>
    <p id="pg-reading"></p>
    <p>${t('학습 횟수에 따라 두 손실이 모두 줄어드는지 비교하세요. 지도의 한 점을 누르거나 방향키로 움직여 그 위치에서 각 뉴런이 내는 값을 확인하세요. 흰 테두리의 점은 훈련에 쓰고 속이 빈 점은 시험에만 씁니다.',
          'Check whether both losses fall as training progresses. Click the map or use the arrow keys to inspect each unit at the same point. White-edged markers are training examples. Hollow markers are reserved for testing.')}</p>
   </div>
  </div>
  <details>
   <summary>${t('한 번의 학습에서 무엇이 바뀌나요?','What changes in one epoch?')}</summary>
   <p>${t('선택한 입력에 가중치를 곱해 더하고 편향 b를 더하면 z = Σwᵢaᵢ + b가 됩니다. 은닉층에서는 활성화 함수로 z를 변환합니다. 마지막 층은 분류에서 시그모이드, 회귀에서 항등함수를 씁니다.',
          'Each unit computes z = Σwᵢaᵢ + b, a weighted sum plus a bias. Hidden layers transform z with the selected activation. The output uses a sigmoid for classification and the identity for regression.')}</p>
   <p>${t('한 번의 학습은 훈련점을 섞어 모두 한 번씩 보는 과정입니다. 배치 크기는 한 번에 계산할 점의 수입니다. 예측에서 정답을 뺀 값(회귀에서는 그 두 배)을 마지막 층에서 시작해 뒤로 전달하는 역전파로 각 기울기를 구합니다. 매 배치마다 평균 기울기에 학습률을 곱해 가중치와 편향에서 뺍니다.',
          'An epoch visits every training point once in shuffled order. Batch size sets how many to process at a time. Backpropagation starts with prediction minus target, doubled for regression, and works backward to compute each gradient. For every batch, subtract the learning rate times the average gradient from each parameter.')}</p>
   <p>${t('규제는 가중치가 커지는 것을 억제합니다. 강도가 λ이면 가중치의 기울기에 L1은 λ sign(w), L2는 λw를 더합니다. 편향은 규제하지 않고, 그래프에는 규제항을 뺀 평균 손실을 표시합니다.',
          'Regularization discourages large weights. At strength λ, L1 adds λ sign(w) to the weight gradient and L2 adds λw. Biases are exempt. The chart shows mean loss without the penalty.')}</p>
   <p>${t('잡음이 20%이면 각 입력에 −0.2부터 +0.2까지의 균등한 난수를 더해 [−1, 1]로 제한하고 원래 정답은 유지합니다. 설정 변경과 초기화는 같은 초기값에서 학습을 다시 시작합니다. 다시 뽑기는 점을 바꿉니다. 자동 학습은 1,000회에서 멈춥니다.',
          'At 20% noise, add uniform noise from −0.2 to +0.2 to each input and clip it to [−1, 1], keeping the original target. Changing settings or pressing Reset restores the starting weights. Resample draws new points. Training stops at epoch 1,000.')}</p>
  </details>
  <p class="pg-limit">${t('모든 점은 수업용 합성 자료입니다. 공학 예제는 단순한 비율 모형을 사용합니다. 실제 장치 성능이나 안전을 판단할 수 없습니다. 시험 결과를 보고 설정을 골랐다면 새 자료로 다시 평가하세요.',
                        'All points are synthetic. The engineering examples use simplified ratios and cannot establish real equipment performance or safety. If you tune using test scores, evaluate again on fresh data.')}</p>`;
 function setExample(index,updateUrl=true){
  example=index;
  dataSeed=seed;
  if(updateUrl){
   url.searchParams.set('example',index+1);
   try{window.history.replaceState(null,'',url)}catch(e){if(e.name!=='SecurityError')throw e}
  }
  const reg=regression();
  $('task').value=reg?'reg':'class';
  $('datasets').innerHTML=examples.map(([name],i)=>(i>=6)===reg?
   `<button type="button" data-example="${i+1}" aria-pressed="${i===example}"><canvas aria-hidden="true" width="136" height="70"></canvas>${name}</button>`:'').join('');
  $('datasets').querySelectorAll('button').forEach(button=>{
   const id=+button.dataset.example-1;
   const ctx=button.querySelector('canvas').getContext('2d');
   for(const point of sample(id,140,seed,0)){
    const v=reg?point.label:2*point.label-1;
    ctx.fillStyle=v>0?blue:orange;
    ctx.globalAlpha=reg ? .25+Math.abs(v)*.75 : .85;
    ctx.beginPath();ctx.arc(68+point.x*63,35-point.y*30,3.1,0,2*Math.PI);ctx.fill();
   }
   button.onclick=()=>{if(id!==example){setExample(id);$('datasets').querySelector('[aria-pressed=true]').focus({preventScroll:true})}};
  });
  $('current').textContent=examples[example][0];
  $('prompt').textContent=reg?
   t('학습을 시작하고 점의 값과 배경의 예측값이 가까워지는지 살펴보세요. 한 번은 모든 훈련점을 한 차례 보는 과정입니다.',
     'Start training. Do the background predictions approach the values at the dots? One step visits every training point once.'):
   t('학습을 시작하고 배경색이 점의 색에 맞춰 어떻게 바뀌는지 살펴보세요. 한 번은 모든 훈련점을 한 차례 보는 과정입니다.',
     'Start training and watch how the background changes to match the dots. One step visits every training point once.');
  $('low').textContent=reg?'−1':'0';
  $('high').textContent='1';
  $('hard-label').hidden=reg;
  $('loss-name').textContent=reg?t('평균 제곱 오차','Mean squared error'):t('교차 엔트로피 손실','Cross-entropy loss');
  $('experiment').textContent=t('실험','Explore')+' '+(example+1)+' · '+examples[example][0];
  $('try').textContent=examples[example][1];
  $('reading').textContent=reg?
   t('배경은 예측값입니다. 색은 −1과 1에서 포화되지만 실제 출력에는 제한이 없습니다. 시험 MAE는 예측값과 정답의 차이에 절댓값을 취한 평균입니다. 작을수록 좋습니다.',
     'Color saturates at −1 and 1, though predictions can exceed these limits. Test MAE is the mean absolute gap between predictions and targets. Lower is better.'):
   t('주황색 삼각형은 0, 파란 원은 1입니다. 배경은 1로 예측한 확률이고 0.5 이상이면 1로 판정합니다. 검은 경계는 판정이 바뀌는 곳입니다. 시험 정확도는 0.5를 기준으로 분류해 맞힌 비율입니다. 손실은 정답에 준 확률까지 반영하므로 정확도와 다른 방향으로 바뀔 수 있습니다.',
     'Orange triangles mean 0 and blue circles mean 1. The background shows the predicted probability of 1. Predictions of at least 0.5 count as 1. The dark line marks the class boundary. Accuracy counts correct labels using a threshold of 0.5. Loss also considers the probability assigned to the correct class, so it can fall even when accuracy falls.');
  reset();
 }
 const outputName=()=>t('출력','Output');
 function name(l,i){
  return l===0?features[inputs[i]][0]:l===layers.length-1?outputName():`H${l}·${i+1}`;
 }
 function inspect(l,i,j){
  target=[l,i];
  parameter=j;
  $('unit').textContent=name(l,i);
  $('editor').hidden=$('edit-tip').hidden=l===0;
  if(l){
   const prev=layers[l-1].a;
   $('parameter').innerHTML=options([...prev.map((_,k)=>[k,t('가중치','Weight')+' · '+name(l-1,k)]),[prev.length,t('편향','Bias')]],j);
  }
  nodes.forEach(node=>node.button.setAttribute('aria-pressed',node.l===l&&node.i===i));
  edges.forEach(edge=>edge.line.classList.toggle('pg-picked',edge.l===l&&edge.i===i&&edge.j===j));
  readProbe();
 }
 function readProbe(){
  const [l,i]=target,unit=layers[l],p=forward(...probe);
  $('probe').textContent=`(${probe.map(v=>v.toFixed(2)).join(', ')})  →  ${regression()?t('예측','Prediction'):'p'} = ${fmt(p)}`;
  $('value').textContent=l?`z = ${fmt(unit.z[i])} → ${fmt(unit.a[i])}`:`= ${fmt(unit.a[i])}`;
  if(l&&document.activeElement!==$('weight'))$('weight').value=+unit.w[i][parameter].toFixed(5);
 }
 const mini=24,res=mini*4;
 function buildDiagram(){
  const n=layers.length;
  nodes=[];edges=[];
  $('less').disabled=hidden.length===0;
  $('more').disabled=hidden.length===4;
  $('depth').textContent=t(`은닉층 ${hidden.length}개`,`${hidden.length} hidden`);
  $('headings').innerHTML=layers.map((layer,l)=>{
   if(!l||l===n-1)return `<span>${l?outputName():t('입력','Input')}</span>`;
   return `<label>H${l}<select data-layer="${l}" aria-label="${t(`은닉층 ${l}의 뉴런 수`,`Units in hidden layer ${l}`)}">${options(sequence(8).map(i=>i+1),layer.a.length)}</select></label>`;
  }).join('');
  $('headings').querySelectorAll('select').forEach(el=>el.onchange=()=>{
   hidden[+el.dataset.layer-1]=+el.value;
   reset();$('headings').querySelector(`[data-layer="${el.dataset.layer}"]`).focus({preventScroll:true});
  });
  const diagram=$('diagram'),rows=Math.max(4,...layers.map(layer=>layer.a.length));
  diagram.style.setProperty('--pg-cols',n);
  diagram.style.height=`${rows*62}px`;
  diagram.innerHTML='<svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"></svg>';
  const svg=diagram.firstChild;
  const xpos=l=>1000*(l+.5)/n,ypos=(l,i)=>1000*(i+.5)/layers[l].a.length;
  layers.forEach((layer,l)=>layer.a.forEach((_,i)=>{
   const x=xpos(l),y=ypos(l,i);
   if(l)layers[l-1].a.forEach((_,j)=>{
    const sx=xpos(l-1),sy=ypos(l-1,j),mid=(sx+x)/2;
    const line=document.createElementNS(svg.namespaceURI,'path');
    line.setAttribute('d',`M${sx},${sy} C${mid},${sy} ${mid},${y} ${x},${y}`);
    const hit=line.cloneNode();
    hit.setAttribute('class','pg-hit');
    hit.onclick=()=>inspect(l,i,j);
    svg.append(line,hit);
    edges.push({l,i,j,line});
   });
   const button=document.createElement('button');
   button.type='button';
   const label=name(l,i);
   button.title=label;
   button.setAttribute('aria-label',t(`${label} 살펴보기`,`Inspect ${label}`));
   button.style.left=x/10+'%';button.style.top=y/10+'%';
   button.innerHTML=`<canvas width="${mini}" height="${mini}" aria-hidden="true"></canvas>${l?'':`<span>${label}</span>`}`;
   button.onclick=()=>inspect(l,i,l?layers[l-1].a.length:0);
   diagram.append(button);
   const ctx=button.firstChild.getContext('2d');
   nodes.push({l,i,button,ctx,img:ctx.createImageData(mini,mini)});
  }));
  inspect(n-1,0,0);
 }
 const field=document.createElement('canvas');
 field.width=field.height=res;
 const ctx=field.getContext('2d'),pixels=ctx.createImageData(res,res),margin=new Float32Array(res*res);
 function pixel(data,k,v){
  v=clamp(v);
  data[k]=250+(v>0?-165:11)*v;
  data[k+1]=252-Math.abs(v)*112;
  data[k+2]=255+(v>0?-27:165)*v;
  data[k+3]=255;
 }
 function drawNetwork(){
  edges.forEach(({l,i,j,line})=>{
   const w=layers[l].w[i][j],abs=Math.abs(w);
   line.setAttribute('stroke',abs<.001?'#a6b2c5':w>0?blue:orange);
   line.setAttribute('stroke-dasharray',w<0?'5 3':'none');
   line.setAttribute('stroke-width',.65+Math.min(4,abs*2));
   line.setAttribute('opacity',Math.min(.85,.28+abs*.48));
  });
  const sigmoid=$('activation').value==='sigmoid';
  const reg=regression(),hard=!reg&&$('hard').checked;
  for(let row=0,k=0;row<res;row++){
   for(let col=0;col<res;col++,k++){
    const p=forward((2*col+1)/res-1,1-(2*row+1)/res);
    margin[k]=p-.5;
    pixel(pixels.data,4*k,reg?p:hard?(p>=.5?1:-1):2*p-1);
    if(row%4===2&&col%4===2){
     const idx=4*((row>>2)*mini+(col>>2));
     for(const {l,i,img} of nodes){
      const a=layers[l].a[i],prob=l===layers.length-1?!reg:l&&sigmoid;
      pixel(img.data,idx,prob?2*a-1:a);
     }
    }
   }
  }
  for(const node of nodes)node.ctx.putImageData(node.img,0,0);
  ctx.putImageData(pixels,0,0);
  drawMap();
 }
 function drawMap(){
  const c=$('map').getContext('2d'),left=34,top=12,side=586;
  const xAt=x=>left+(x+1)*side/2,yAt=y=>top+(1-y)*side/2;
  c.clearRect(0,0,640,640);
  c.lineCap='butt';
  c.drawImage(field,left,top,side,side);
  c.strokeStyle='#37537b45';c.lineWidth=2;
  c.strokeRect(left,top,side,side);
  c.beginPath();c.moveTo(xAt(0),top);c.lineTo(xAt(0),top+side);
  c.moveTo(left,yAt(0));c.lineTo(left+side,yAt(0));c.stroke();
  c.fillStyle=ink;c.font='24px sans-serif';c.textAlign='center';
  c.fillText('−1',left,631);c.fillText('x',xAt(0),631);c.fillText('1',left+side,631);
  c.fillText('1',14,top+14);c.fillText('y',14,yAt(0));c.fillText('−1',14,top+side);
  if(!regression()){
   c.beginPath();
   const s=side/res;
   // Interpolate the 0.5 contour between adjacent pixel centers.
   for(let row=0;row<res-1;row++)for(let col=0;col<res-1;col++){
    const k=row*res+col,a=margin[k],b=margin[k+1],d=margin[k+res],e=margin[k+res+1];
    if((a<0)===(b<0)&&(a<0)===(d<0)&&(a<0)===(e<0))continue;
    const x=left+(col+.5)*s,y=top+(row+.5)*s,crossings=[];
    if((a<0)!==(b<0))crossings.push([x+s*a/(a-b),y]);
    if((b<0)!==(e<0))crossings.push([x+s,y+s*b/(b-e)]);
    if((d<0)!==(e<0))crossings.push([x+s*d/(d-e),y+s]);
    if((a<0)!==(d<0))crossings.push([x,y+s*a/(a-d)]);
    for(let j=0;j<crossings.length;j+=2){c.moveTo(...crossings[j]);c.lineTo(...crossings[j+1])}
   }
   c.strokeStyle=ink;c.lineCap='round';c.lineWidth=2.5;c.stroke();
  }
  function dot({x,y,label},hollow){
   const a=xAt(x),b=yAt(y),r=hollow?8:7;
   const color=regression()?`hsl(${label>0?217:21} 82% ${81-49*Math.abs(label)}%)`:label?blue:orange;
   c.beginPath();
   if(regression()||label)c.arc(a,b,r,0,Math.PI*2);
   else{c.moveTo(a,b-r-2);c.lineTo(a+r+1,b+r);c.lineTo(a-r-1,b+r);c.closePath()}
   c.strokeStyle='#fff';c.lineWidth=hollow?7:4;c.stroke();
   c.fillStyle=c.strokeStyle=color;
   if(hollow){c.lineWidth=4;c.stroke()}else c.fill();
  }
  points.slice(0,train.length).forEach(pt=>dot(pt,false));
  if($('show-test').checked)test.forEach(pt=>dot(pt,true));
  const a=xAt(probe[0]),b=yAt(probe[1]);
  c.beginPath();c.arc(a,b,12,0,Math.PI*2);
  c.moveTo(a-19,b);c.lineTo(a+19,b);c.moveTo(a,b-19);c.lineTo(a,b+19);
  c.strokeStyle='#fff';c.lineWidth=7;c.stroke();c.strokeStyle=ink;c.lineWidth=3;c.stroke();
  readProbe();
 }
 function drawLoss(){
  const [a,b]=history.at(-1);
  $('epoch').textContent=epoch;
  const error=v=>v>0&&v<.0005?v.toExponential(2):fmt(v);
  $('train').textContent=error(a.loss);
  $('test').textContent=error(b.loss);
  $('score').textContent=regression()?t('시험 MAE ','Test MAE ')+error(b.score):
   t('시험 정확도 ','Test accuracy ')+(100*b.score).toFixed(1)+'%';
  const max=1.08*Math.max(.001,...history.flat().map(point=>point.loss)),end=Math.max(10,epoch);
  const y=v=>73-61*v/max;
  let plot=`<path stroke="#c2cedf" fill="none" d="M44 12H294M44 42H294M44 73H294"/>
   <text x="0" y="16">${Number(max.toPrecision(2))}</text><text x="20" y="77">0</text>
   <text x="43" y="94">0</text><text x="165" y="94" text-anchor="middle">${t('학습 횟수','Epoch')}</text>
   <text x="295" y="94" text-anchor="end">${end}</text>`;
  [blue,teal].forEach((color,j)=>{
   const pts=history.map((pair,i)=>`${(44+250*i/end).toFixed(1)},${y(pair[j].loss).toFixed(1)}`);
   plot+=`<polyline fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-dasharray="${j?'5 3':'none'}" points="${pts.join(' ')}"/>
    <circle cx="${44+250*epoch/end}" cy="${y(history.at(-1)[j].loss)}" r="3" fill="${color}"/>`;
  });
  $('plot').innerHTML=plot;
 }
 function pauseRun(){
  clearInterval(timer);
  timer=null;
  $('run').setAttribute('aria-pressed','false');
  $('run').innerHTML=play+t('학습 시작','Start');
 }
 function startHistory(){
  pauseRun();
  $('message').textContent='';
  $('step').disabled=$('run').disabled=false;
  history=[];
  shuffleRandom=random(seed+17);
  record();drawNetwork();drawLoss();
 }
 function reset(){
  const split=+$('split').value,noise=+$('noise').value;
  $('split-value').value=split+'%';
  $('noise-value').value=noise+'%';
  points=sample(example,count,dataSeed,noise/100);
  shuffle(points,random(dataSeed+1));
  train=points.slice(0,count*split/100);
  test=points.slice(train.length);
  $('split-info').textContent=t(`훈련 ${train.length}개 · 시험 ${test.length}개`,`Train ${train.length} · Test ${test.length}`);
  $('strength').disabled=$('penalty').value==='none';
  $('activation').disabled=!hidden.length;
  $('features').querySelectorAll('button').forEach((button,i)=>{
   button.setAttribute('aria-pressed',inputs.includes(i));
   button.disabled=inputs.length===1&&inputs[0]===i;
  });
  const rnd=random(seed*10);
  activation=activations[$('activation').value];
  layers=[{a:sequence(inputs.length)}];
  for(const size of hidden)layers.push(makeLayer(size,layers.at(-1).a.length,rnd,activation[0]));
  layers.push(makeLayer(1,layers.at(-1).a.length,rnd,regression()?activations.linear[0]:activations.sigmoid[0]));
  buildDiagram();
  startHistory();
 }
 function step(){
  if(!host.isConnected||!$('run')){clearInterval(timer);return}
  if(!trainEpoch()){
   pauseRun();
   $('message').textContent=t('매개변수의 절댓값이 100을 넘어 직전 상태로 돌아갔습니다. 학습률을 낮춰 보세요.',
                              'A parameter exceeded the limit of 100 in magnitude. The previous model was restored. Try a smaller learning rate.');
   return;
  }
  record();drawNetwork();drawLoss();
  if(epoch>=limit){
   pauseRun();
   $('step').disabled=$('run').disabled=true;
   $('message').textContent=t('1,000회 학습을 마쳤습니다. 초기화하면 다시 시작할 수 있습니다.','Reached 1,000 epochs. Reset to train again.');
  }
 }
 $('run').onclick=()=>{
  if(timer){pauseRun();return}
  $('run').innerHTML=pause+t('일시 정지','Pause');
  $('run').setAttribute('aria-pressed','true');
  timer=setInterval(step,40);
  step();
 };
 $('step').onclick=()=>{pauseRun();step()};
 $('reset').onclick=reset;
 $('sample').onclick=()=>{dataSeed++;reset()};
 $('more').onclick=()=>{hidden.push(2);reset()};
 $('less').onclick=()=>{hidden.pop();reset()};
 $('features').querySelectorAll('button').forEach((button,i)=>button.onclick=()=>{
  inputs=inputs.includes(i)?inputs.filter(k=>k!==i):[...inputs,i].sort((a,b)=>a-b);
  reset();
 });
 $('task').onchange=()=>setExample($('task').value==='reg'?6:0);
 for(const id of ['rate','activation','penalty','strength','batch'])$(id).onchange=reset;
 for(const id of ['split','noise'])$(id).oninput=reset;
 $('show-test').onchange=drawMap;
 $('hard').onchange=drawNetwork;
 $('parameter').onchange=()=>inspect(...target,+$('parameter').value);
 $('weight').onfocus=pauseRun;
 $('editor').onsubmit=event=>{
  event.preventDefault();
  const [l,i]=target;
  layers[l].w[i][parameter]=+$('weight').value;
  $('weight').blur();
  startHistory();
 };
 $('map').onclick=event=>{
  const rect=$('map').getBoundingClientRect();
  const x=(event.clientX-rect.left)*640/rect.width,y=(event.clientY-rect.top)*640/rect.height;
  probe=[clamp((x-34)/293-1),clamp(1-(y-12)/293)];
  drawMap();
 };
 $('map').onkeydown=event=>{
  const move={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowDown:[0,-.05],ArrowUp:[0,.05]}[event.key];
  if(!move)return;
  event.preventDefault();
  probe=probe.map((v,i)=>clamp(v+move[i]));drawMap();
 };
 const controls=['rate','activation','penalty','strength','batch','split','noise'];
 host.snapshot=()=>{
  pauseRun();
  return {example,dataSeed,inputs,hidden,probe,train,test,points,layers,shuffleRandom,history,epoch,target,parameter,
   options:controls.map(id=>$(id).value),show:$('show-test').checked,hard:$('hard').checked};
 };
 if(saved){
  controls.forEach((id,i)=>$(id).value=saved.options[i]);
  $('show-test').checked=saved.show;$('hard').checked=saved.hard;
  ({inputs,hidden,probe}=saved);
  setExample(saved.example,false);
  ({dataSeed,train,test,points,layers,shuffleRandom,history,epoch}=saved);
  buildDiagram();inspect(...saved.target,saved.parameter);drawNetwork();drawLoss();
  $('step').disabled=$('run').disabled=epoch>=limit;
 }else setExample(example,false);
};
})();
