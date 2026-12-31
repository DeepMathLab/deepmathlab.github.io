(()=>{
'use strict';
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const sum=a=>a.reduce((s,v)=>s+v,0);
const mean=a=>sum(a)/a.length;
const dot=(a,b)=>sum(a.map((v,i)=>v*b[i]));
const take=(a,indices)=>indices.map(i=>a[i]);
const logistic=x=>1/(1+Math.exp(-x));
function softmax(logits){
 const m=Math.max(...logits),e=logits.map(x=>Math.exp(x-m));
 return e.map(v=>v/sum(e));
}
const fmt=(v,d=3)=>typeof v==='number'?String(+v.toFixed(d)):v;
const vec=a=>'['+a.map(x=>fmt(x)).join(', ')+']';
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function square(w,k,stride,i){
 const n=Math.floor((w-k)/stride)+1;
 const start=(Math.floor(i/n)*w+i%n)*stride;
 return seq(k*k,j=>start+Math.floor(j/k)*w+j%k);
}
const pane=(name,body,caption)=>`<div class="ax-pane"><h3>${name}</h3><div class="ax-visual">${body}</div><p>${caption}</p></div>`;
const figure=(body,name)=>`<svg viewBox="0 0 264 168" role="img" aria-label="${name}">${body}</svg>`;
const card=(number,name)=>`<div class="ax-number"><strong>${fmt(number)}</strong>${name}</div>`;
const saved=new WeakMap();
window.mountArchitecture=(host,ko,index)=>{
 if(!host)return;
 const t=(k,e)=>ko?k:e,unit=index+1;
 const q=s=>host.querySelector(s);
 const presets=(k,e,values)=>values.map((v,j)=>[t(k[j],e[j]),v]);
 const parse=new URLSearchParams(location.search);
 const old=saved.get(host);
 if(old)old.stop();
 const trace=(old?.unit===unit?host.dataset.trace:parse.get('trace'))?.split(',').map(Number)||[];
 let preset=Number(parse.get('example'))-1,step=0,a,params,frames,timer;
 const axis=t('입력','Input'),edit=t('입력값 바꾸기','Change input'),go=t('계산 보기','Trace calculation');
 const choose=t('출력을 눌러 계산을 살펴보세요.','Select an output to inspect it.');
 const active=(mark,i)=>Array.isArray(mark)?mark.includes(i):mark===i;
 function item(i,selected,action,label,inside,style=''){
  const tag=action?'button':'div';
  const attr=action?`type="button" data-${action}="${i}" aria-label="${action==='edit'?edit:go} ${label}"`:'';
  return `<${tag} ${attr} class="ax-value${selected?' ax-on':''}" style="${style}">${inside}</${tag}>`;
 }
 function bars(v,labels=[],mark=-1,action='',scale=0){
  const max=scale||Math.max(...v.map(Math.abs),1e-9);
  return `<div class="ax-bars">${v.map((x,i)=>{
   const label=labels[i]??i+1;
   return item(i,active(mark,i),action,`${label} · ${fmt(x)}`,`<span>${label}</span><i><b style="width:${100*Math.abs(x)/max}%;background:${x<0?'#be6038':'#3172cf'}"></b></i><strong>${fmt(x)}</strong>`);
  }).join('')}</div>`;
 }
 function tiles(v,w,mark=-1,action='',cap=0){
  const max=cap||Math.max(...v.map(Math.abs),1e-9);
  return `<div class="ax-grid" style="--ax-cols:${w}">${v.map((x,i)=>{
   const label=`(${Math.floor(i/w)+1}, ${i%w+1}) · ${fmt(x)}`;
   const shade=`background:rgba(${x<0?'229,122,68':'72,130,226'},${.045+.34*Math.abs(x)/max})`;
   return item(i,active(mark,i),action,label,fmt(x,2),shade);
  }).join('')}</div>`;
 }
 const frame=(count,left,middle,right,math,note)=>({count,panes:left+middle+right,math,note});
 function lab(title,task,examples,controls,cycle,run){
  function reset(i){
   preset=i;step=0;
   a=examples[i][1].slice();
   params=controls.map(x=>x[4]);
  }
  reset([0,1,2,3].includes(preset)?preset:0);
  if(trace.length===2+a.length+controls.length && trace.every(Number.isFinite) &&
     [0,1,2,3].includes(trace[0]) && Number.isInteger(trace[1]) && trace[1]>=0 &&
     controls.every(([,lo,hi,inc],i)=>{
      const x=trace[2+i],grid=(x-lo)/inc;
      return x>=lo&&x<=hi&&Math.abs(Math.round(grid)-grid)<1e-6;
     })){
   reset(trace[0]);
   const cells=trace.slice(2+params.length);
   if(cells.every((v,i)=>v===a[i]||cycle.includes(v))){
    a=cells;params=trace.slice(2,2+params.length);step=trace[1];
   }
  }
  host.innerHTML=`<div class="ax-heading"><span>${t('구조 실험','Architecture lab')} · ${String(unit).padStart(2,'0')}</span>
   <h2>${title}</h2><p>${task}</p></div>
   <div class="ax-shell">
    <div class="ax-options" role="group" aria-label="${t('입력 예시','Input presets')}">${examples.map(([name],i)=>
     `<button type="button" data-preset="${i}">${name}</button>`).join('')}</div>
    <div class="ax-params">${controls.map(([name,lo,hi,by],j)=>`<label>${name} <strong></strong>
     <input aria-label="${name}" type="range" data-param="${j}" min="${lo}" max="${hi}" step="${by}"></label>`).join('')}</div>
    <div class="ax-flow"></div>
    <div class="ax-steps">
      <button type="button" data-play></button>
      <button type="button" data-next>${t('한 단계','Step')} →</button>
      <button type="button" data-reset>${t('초기화','Reset')}</button>
      <label><span></span><input type="range" min="1" aria-label="${t('계산 순서','Trace step')}" data-seek></label>
    </div>
    <div class="ax-detail" role="status" aria-atomic="true"></div>
   </div>
   <p class="ax-foot">${t('가상 자료로 핵심 연산만 재현합니다. 표시값은 반올림하며 실제 설비 판단에는 쓰지 않습니다.','These small examples isolate one operation using synthetic data. Displayed values are rounded. They cannot guide equipment decisions.')}</p>`;
  const play=q('[data-play]');
  function stop(){
   clearInterval(timer);timer=null;
   play.textContent=t('▶ 재생','▶ Play');
  }
  saved.set(host,{unit,stop});
  function paint(){
   const focus=document.activeElement;
   const key=['edit','go'].find(k=>host.contains(focus)&&focus.hasAttribute('data-'+k));
   const paneIndex=key?[...host.querySelectorAll('.ax-pane')].indexOf(focus.closest('.ax-pane')):-1;
   const request=step;
   step=0;
   // Some parameters change the number of valid output locations.
   frames=run().count;
   step=Math.min(request,frames-1);
   const f=run();
   host.dataset.trace=[preset,step,...params,...a].join(',');
   host.querySelectorAll('[data-preset]').forEach((b,j)=>b.setAttribute('aria-pressed',j===preset));
   host.querySelectorAll('[data-param]').forEach((el,j)=>{
    el.value=params[j];el.previousElementSibling.textContent=fmt(params[j]);
   });
   q('.ax-flow').innerHTML=f.panes;
   q('.ax-detail').innerHTML=`<strong>${f.math}</strong><p>${f.note}</p>`;
   const seek=q('[data-seek]');
   seek.max=frames;seek.value=step+1;
   seek.previousElementSibling.textContent=`${step+1} / ${frames}`;
   if(key)q(`.ax-pane:nth-child(${paneIndex+1}) [data-${key}="${focus.dataset[key]}"]`)?.focus({preventScroll:true});
  }
  function advance(){
   step=(step+1)%frames;
   paint();
   if(step===frames-1)stop();
  }
  host.oninput=e=>{
   const d=e.target.dataset;
   stop();
   if('param' in d)params[d.param]=+e.target.value;
   if('seek' in d)step=+e.target.value-1;
   paint();
  };
  host.onclick=e=>{
   const b=e.target.closest('button');
   if(!b)return;
   const d=b.dataset,playing=!!timer;
   stop();
   if('play' in d){
    if(!playing){
     if(step===frames-1){step=0;paint()}
     play.textContent=t('Ⅱ 일시 정지','Ⅱ Pause');
     timer=setInterval(()=>host.isConnected?advance():stop(),1450);
    }
    return;
   }
   if('next' in d)return advance();
   if('preset' in d)reset(+d.preset);
   if('reset' in d)reset(preset);
   if('go' in d)step=+d.go;
   if('edit' in d)a[d.edit]=cycle[(cycle.indexOf(a[d.edit])+1)%cycle.length];
   paint();
  };
  stop();paint();
 }
 const whole=seq(10),levels=seq(9,i=>i-4);
 const tap=t('눌러 값 변경','Tap to change a value');
 const plots=(name,v,mark,caption,scale)=>pane(name,bars(v,[],mark,'go',scale),caption);
 const gridIn=(w,mark,name=axis)=>pane(name,tiles(a,w,mark,'edit',9),tap);
 const gridOut=(name,v,w,caption=choose)=>pane(name,tiles(v,w,step,'go'),caption);
 const rowsIn=(mark,labels=[],name=axis)=>pane(name,bars(a,labels,mark,'edit'),tap);
 const loads=presets(['저녁 피크','한낮 발전','흐린 오후','야간 부하'],['Evening peak','Noon solar','Cloudy afternoon','Night load'],
 [[5,6,8,7],[1,3,2,0],[4,5,3,6],[2,2,1,1]]);
 const solar=presets(['맑은 날','구름 통과','일몰','완만한 상승'],['Clear sky','Cloud passage','Sunset','Slow rise'],
  [[5,6,8,7],[5,1,2,6],[6,4,2,0],[1,2,3,4]]);
 const gain=[t('가중치','Weight')+' w',-2,2,.1,1];
 const eta=[t('학습률','Learning rate')+' η',.05,1.5,.05,.3];
 if(unit===1)return lab(t('알림이 켜지는 순간','When does the alert turn on?'),
  t('수요와 발전을 한 쌍씩 읽으세요. 발전의 가중치를 0으로 두면 어떤 판정이 바뀔까요?','Read each demand–solar pair. Which decisions change if generation gets zero weight?'),
  presets(['출근 시간','태양광 피크','발전 정지','문턱 부근'],['Morning','Solar peak','No generation','Near threshold'],
  [[3,0,5,1,7,2,8,5],[5,2,6,5,7,6,8,4],[1,0,3,0,5,0,9,0],[5,2,6,2,7,2,6,3]]),
  [[t('발전 가중치','Solar weight')+' w',-2,1,.25,-1],[t('문턱','Threshold')+' θ',0,9,.5,4]],whole,()=>{
   const [w,h]=params,i=step*2,s=seq(4,j=>a[2*j]+w*a[2*j+1]-h),y=s.map(v=>+(v>=0));
   return frame(4,gridIn(2,[i,i+1],t('수요 · 발전 (kW)','Load · solar (kW)')),
    plots(t('문턱까지의 여유','Margin'),s,step,'s = x + wy − θ'),
    plots(t('알림','Alert'),y,step,t('1이면 알림이 켜집니다.','1 means on.'),1),
    `${a[i]} + (${w}) × ${a[i+1]} − ${h} = ${fmt(s[step])} → ${y[step]}`,
    t('문턱과 같아도 켜집니다. w = −1이면 두 계기의 오차가 같을 때 서로 지워집니다.','Equality triggers the alert. With w = −1, equal errors in both meters cancel.'));
  });
 if(unit===2)return lab(t('전압을 키우면 기울기도 커질까요?','Does a larger voltage make a steeper slope?'),
  t('셀을 눌러 편차를 바꾸고 시그모이드와 ReLU를 비교하세요.','Tap a cell to change its deviation. Compare sigmoid and ReLU.'),
  presets(['균형','전압 강하','과도 상승','교차'],['Balanced','Voltage dip','Surge','Alternating'],[[-2,-1,0,1,2],[1,0,-1,-3,-4],[0,1,2,3,4],[-4,4,-3,3,0]]),
  [gain,[t('편향','Bias')+' b',-2,2,.25,0]],levels,()=>{
   const [w,b]=params,z=a.map(x=>x*w+b),s=z.map(logistic),r=z.map(x=>Math.max(0,x)),v=s[step],sl=s.map(x=>x*(1-x));
   return frame(5,rowsIn(step,[],t('편차 (mV)','Deviation (mV)')),
    pane('Sigmoid · ReLU',tiles(s.flatMap((x,j)=>[x,r[j]]),2,[2*step,2*step+1]),`z = wx + b = ${fmt(z[step])}`),
    plots(t('시그모이드 기울기','Sigmoid slope'),sl,step,'dS/dz',.25),
    `${fmt(v)} × (1 − ${fmt(v)}) ≈ ${fmt(sl[step])}`,
    t('x는 mV 단위 수치입니다. z = 0에서 기울기는 최대 0.25입니다. 큰 양수에서 ReLU는 기울기 1을 유지합니다.','Use x in mV. Sigmoid slope peaks at 0.25 when z = 0. ReLU keeps slope 1 for large positive inputs.'));
  });
 if(unit===3)return lab(t('두 스위치와 두 문턱','Two switches, two thresholds'),
  t('두 전원 중 하나만 켜졌을 때 1을 내보내세요. 두 문턱 사이에 어떤 합이 들어갈까요?','Aim for 1 when exactly one feed is on. Which sums fit between the thresholds?'),
  presets(['모든 조합','처음엔 A만','동시 전환','교대 공급'],['Truth table','A only first','In sync','Alternating'],[[0,0,0,1,1,0,1,1],[1,0,1,0,1,1,0,0],[0,0,1,1,0,0,1,1],[1,0,0,1,1,0,0,1]]),
  [[t('첫 문턱','First threshold')+' u',0,1,.25,.5],[t('둘째 문턱','Second threshold')+' v',1,2.5,.25,1.5]],[0,1],()=>{
   const [u,v]=params,s=seq(4,j=>a[2*j]+a[2*j+1]),h=s.flatMap(x=>[+(x>=u),+(x>=v)]),y=s.map((_,j)=>h[2*j]-h[2*j+1]);
   const pair=[2*step,2*step+1];
   return frame(4,gridIn(2,pair,'A · B'),pane(t('은닉 뉴런','Hidden neurons'),tiles(h,2,pair),'s ≥ u　·　s ≥ v'),
    plots(t('판정','Decision'),y,step,`XOR · ${t("현재 입력","These rows")} ✓ ${y.filter((x,j)=>x===+(s[j]===1)).length}/4`),
    `s = ${s[step]}　→　${h[2*step]} − ${h[2*step+1]} = ${y[step]}`,
    t('왼쪽 뉴런만 1이면 출력은 1입니다. 모든 조합에서 맞는지 확인하세요.','Output is 1 when only the first hidden neuron fires. Test the full truth table.'));
  });
 if(unit===4)return lab(t('오차를 거꾸로 보내기','Send the error backward'),
  t('태양광 예측값을 목표 6에 맞춥니다. 음수 가중치에서 첫 층이 어떻게 바뀌는지 보세요.','Fit a solar estimate to a target of 6. Try a negative weight and inspect the first layer.'),
  solar,[gain,eta],whole,()=>{
   const [w,lr]=params,h=a.map(x=>Math.max(0,w*x)),p=h.map(x=>2*x),g=p.map((x,j)=>(x-6)*2*(h[j]>0?a[j]:0)),updated=w-lr*mean(g);
   return frame(4,rowsIn(step,[],t('발전 입력','Solar input')),
    pane(t('은닉값 · 예측','Hidden · prediction'),tiles(h.flatMap((x,j)=>[x,p[j]]),2,[2*step,2*step+1]),'h = ReLU(wx)　p = 2h'),
    plots(t('자료별 기울기','Gradient per case'),g,step,`w − η × ${fmt(mean(g))} ≈ ${fmt(updated)}`),
    `∂L/∂w = (${fmt(p[step])} − 6) × 2 × ${+(h[step]>0)} × ${a[step]} ≈ ${fmt(g[step])}`,
    t('손실은 (p−6)²/2입니다. 네 기울기의 평균으로 한 번 갱신합니다. ReLU의 0에서 미분값은 계산상 0으로 둡니다.','Loss is (p−6)²/2. Average all four gradients for one update. We choose a derivative of zero at the ReLU corner.'));
  });
 if(unit===5)return lab(t('목표를 지나친 뒤에는?','What happens after overshooting?'),
  t('펌프 부하 네 개의 평균을 맞춥니다. β를 낮추며 이전 움직임의 영향을 비교하세요.','Fit the mean of four pump loads. Reduce β to see the influence of earlier steps.'),
  presets(['부하 증가','정상 부하','간헐 운전','단계별 감속'],['Ramp up','Steady load','Intermittent','Slowdown'],
   [[5,6,8,7],[4,4,4,4],[0,8,0,8],[9,6,3,0]]),[eta,[t('관성','Momentum')+' β',0,.95,.05,.7]],whole,()=>{
   const [lr,b]=params,m=mean(a),weights=[0],v=[0];
   for(let j=0;j<6;j++){
    v.push(b*v[j]+weights[j]-m);
    weights.push(weights[j]-lr*v[j+1]);
   }
   const j=step+1;
   return frame(6,rowsIn(-1,[],t('부하 자료','Load samples')),
    plots(t('누적 기울기','Accumulated gradient'),v.slice(1),step,'v′ = βv + (w − μ)'),
    plots(t('갱신된 추정치','Updated estimate'),weights.slice(1),step,`μ = ${fmt(m)}`),
    `w${j} ≈ ${fmt(weights[step])} − ${lr} × (${fmt(v[j])}) ≈ ${fmt(weights[j])}`,
    t('0에서 시작합니다. 평균 제곱 오차의 절반을 줄이며, β = 0이면 현재 기울기만 씁니다.','Start at zero and minimize half the mean squared error. At β = 0 only the current gradient matters.'));
  });
 const images=w=>presets(['패널 열점','전극 줄무늬','날개 균열','열 경계'],['Panel hot spot','Electrode stripes','Blade crack','Thermal edge'],
  seq(4,p=>seq(w*w,i=>{
   const x=i%w,y=Math.floor(i/w),c=Math.floor(w/2);
   return [x===c&&y===c?9:(Math.abs(x-c)+Math.abs(y-c)===1?3:1),x%2?6:1,x===y?8:1,x+y>=w?7:2][p];
  })));
 const patch=(values,w,name)=>pane(name,tiles(values,w),`Σ = ${fmt(sum(values))}　·　${t('칸 수','Cells')} ${values.length}`);
 const filter=[t('필터 폭','Kernel width')+' k',2,3,1,2];
 const mix=[t('혼합 비율','Mix')+' α',0,1,.1,.5];
 const shift=[t('공통 이동','Common shift')+' b',-3,3,.5,0];
 const amp=[t('배율','Gain')+' g',.5,2,.25,1];
 if(unit===6)return lab(t('필터가 잡아낸 열 경계','Tracing thermal edges'),
  t('열화상 한 행씩 읽으며 필터 방향을 바꿔 보세요. 음수를 잘라내면 어느 경계가 남을까요?','Scan each thermal row and reverse the filter. Which edge survives clipping?'),
  images(4),[[t('방향','Direction')+' d',-1,1,2,1],amp],whole,()=>{
   const [d,g]=params;
   const diff=seq(4,j=>seq(3,k=>d*g*(a[4*j+k+1]-a[4*j+k]))),out=diff.map(r=>Math.max(0,...r));
   return frame(4,gridIn(4,seq(4,i=>step*4+i)),pane(t('차분 응답','Difference response'),tiles(diff.flat(),3,seq(3,i=>step*3+i)),`[${-d*g}, ${d*g}]`),
    plots(t('행별 최대 풀링','Row max pooling'),out,step,'ReLU → max'),
    `max(0, ${diff[step].join(', ')}) = ${out[step]}`,
    t('가로로 이웃한 두 값을 차례로 뺍니다. 필터를 뒤집지 않는 CNN의 관례를 따릅니다.','Take differences between horizontal neighbors. As in CNNs, slide the kernel without flipping it.'));
  });
 if(unit>=7&&unit<=9){
  const avg=unit===7,max=unit===8,w=avg?4:5;
  return lab([t('LeNet-5에서 열점이 흐려지는 이유','Why LeNet-5 smooths a hot spot'),t('AlexNet에서 한 점이 여러 번 보일 때','How AlexNet sees a peak more than once'),t('ZFNet의 필터가 건너뛴 칸','Which cells does ZFNet skip?')][unit-7],
   [t('열점 주변을 바꾸세요. 2×2 평균과 원래 최댓값은 얼마나 다를까요?','Edit the hot spot. Compare each 2×2 mean with the original peak.'),t('가운데 칸을 낮추세요. 겹치는 창 중 몇 개의 최댓값이 바뀔까요?','Lower the center cell. How many overlapping windows change their maximum?'),t('보폭과 필터 크기를 바꾸고 출력 칸으로 입력 창의 위치를 확인하세요.','Vary stride and width. Select an output to see where its filter landed.')][unit-7],
   images(w),avg?[amp,shift]:max?[[t('보폭','Stride')+' s',1,2,1,2],amp]:[filter,[t('보폭','Stride')+' s',1,2,1,2]],whole,()=>{
    const k=avg?2:max?3:params[0],s=avg?2:max?params[0]:params[1],n=Math.floor((w-k)/s)+1;
    const ids=seq(n*n,i=>square(w,k,s,i)),raw=ids.map(ix=>take(a,ix)),r=raw[step];
    const out=raw.map(x=>avg?mean(x)*params[0]+params[1]:max?Math.max(...x)*params[1]:mean(x));
    const peak=Math.max(...r),value=fmt(out[step]);
    return frame(out.length,gridIn(w,ids[step]),patch(r,k,`${k}×${k}　·　s = ${s}`),
     gridOut(`${max?'Max':t('평균','Mean')}　${n}×${n}`,out,n),
     avg?`${params[0]} × (${sum(r)} / 4) + (${params[1]}) ≈ ${value}　·　max = ${peak}`:max?
      `${params[1]} × max = ${value}　·　${t('중앙을 읽는 창','Windows reading center')} ${ids.filter(ix=>ix.includes(12)).length}`:
      `n = ⌊(${w} − ${k}) / ${s}⌋ + 1 = ${n}　·　${sum(r)} / ${k*k} ≈ ${value}`,
     avg?t('평균에 배율과 공통 이동을 적용합니다. 학습 과정과 후속 비선형 함수는 생략합니다.','Apply a common gain and shift to each mean. We omit training and the following nonlinearity.'):
      max?t('양수 배율을 적용한 뒤 최대 풀링합니다. 같은 봉우리를 여러 번 읽어도 결함 개수를 뜻하지는 않습니다.','Max pooling follows a positive gain. Repeated peaks can come from one defect.'):
      t('5×5 입력에 평균 필터를 적용합니다. 패딩 없이 완전히 들어가는 창만 사용합니다.','A mean filter scans a 5×5 input. With no padding, only complete windows count.'));
   });
 }
 if(unit===10)return lab(t('VGGNet의 시야 넓히기','Grow the field of view in VGGNet'),
  t('중앙 출력을 고르고 층 수를 늘리세요. 표시된 원본 영역이 얼마나 넓어지나요?','Choose the center output and add layers. How far does its input region extend?'),
  images(5),[[t('층 수','Layers')+' L',1,3,1,2],[t('중심 가중치','Center weight')+' c',0,4,.5,1]],whole,()=>{
   const [l,c]=params;
   function around(i,r){
    return seq(25).filter(j=>Math.abs(i%5-j%5)<=r&&Math.abs(Math.floor(i/5)-Math.floor(j/5))<=r);
   }
   let v=a,prev;
   for(let j=0;j<l;j++){
    prev=v;
    v=seq(25,i=>(sum(take(prev,around(i,1)))+(c-1)*prev[i])/(8+c));
   }
   return frame(25,gridIn(5,around(step,l)),pane(`L = ${l-1}`,tiles(prev,5,around(step,1)),'3×3　·　s = 1'),
    gridOut(`L = ${l}`,v,5),`1 + 2 × ${l} = ${1+2*l}　·　${t('출력','Output')} ≈ ${fmt(v[step])}`,
    t('바깥은 0으로 채웁니다. 중심 가중치 c와 주변 가중치 1을 합이 1이 되게 나눕니다. 테두리에서는 이론상 시야 일부가 영상 밖입니다.','Pad with zeros. Divide the center weight c and eight unit weights by 8+c. Near an edge, part of the theoretical field lies outside the image.'));
  });
 if(unit===11)return lab(t('Inception의 네 갈래 합치기','Merge four Inception branches'),
  t('같은 배관 영상의 가운데를 네 경로로 읽습니다. 한 칸만 바꾸면 어떤 채널이 가장 민감할까요?','Inspect a pipe image at four scales or operations. Which channel reacts most to one edit?'),
  images(5),[gain,shift],whole,()=>{
   const [w,b]=params,ids=[[12],square(5,3,1,4),seq(25),square(5,3,1,4)],v=ids.map(ix=>take(a,ix));
   const out=[a[12],mean(v[1])*w+b,mean(a),Math.max(...v[3])],names=['1×1','3×3','5×5','Max'];
   return frame(4,gridIn(5,ids[step]),patch(v[step],Math.sqrt(v[step].length),names[step]),
    pane(t('이어 붙인 채널','Concatenated channels'),bars(out,names,step,'go'),t('각 경로가 한 칸씩 차지합니다.','One slot per path.')),
    `${names[step]}　→　${fmt(out[step])}　·　${vec(out)}`,
    t('한 위치에서 원래 값, wx+b의 3×3 평균, 5×5 평균, 3×3 최댓값을 이어 붙입니다. 합산과 비교하세요.','At one site concatenate identity, the 3×3 mean of wx+b, a 5×5 mean and a 3×3 max. Compare with adding them.'));
  });
 if(unit===12)return lab(t('ResNet의 지름길과 보정값','The ResNet shortcut and its correction'),
  t('태양광 예측에 보정을 더하세요. 가중치가 −1인 지점에서 기울기와 결과를 확인하세요.','Add a correction to a solar estimate. Inspect the output and slope at weight −1.'),
  solar,[[t('잔차 가중치','Residual weight')+' w',-2,2,.1,-.4],shift],whole,()=>{
   const [w,b]=params,r=a.map(x=>w*x+b),out=a.map((x,i)=>x+r[i]);
   return frame(4,rowsIn(step,[],t('직접 경로','Shortcut')),plots(t('잔차 경로','Residual'),r,step,'F(x) = wx + b'),
    plots(t('더한 결과','Sum'),out,step,`dy/dx = ${fmt(1+w)}`),
    `${a[step]} + (${fmt(r[step])}) ≈ ${fmt(out[step])}`,
    t('선형 잔차의 기울기는 w입니다. 직접 경로에서 1이 더해져도 두 기울기가 상쇄될 수 있습니다.','The linear correction has slope w. Even with 1 from the shortcut, the two slopes can cancel.'));
  });
 if(unit===13)return lab(t('DenseNet에서 보존되는 채널','Which channels survive in DenseNet?'),
  t('패널 특징 네 개에서 시작합니다. 각 층이 볼 수 있는 채널과 새로 쓰는 값을 살펴보세요.','Start with four panel features. Inspect what each layer reads and adds.'),
  presets(['패널 모서리','국소 열점','중앙 띠','일정한 밝기'],['Panel corner','Hot spot','Center band','Uniform light'],
   [[5,6,8,7],[1,9,1,1],[1,6,6,1],[3,3,3,3]]),[gain,shift],whole,()=>{
   const [w,b]=params,v=a.slice();
   for(let j=0;j<4;j++)v.push(Math.max(0,w*mean(v)+b));
   const read=v.slice(0,4+step);
   return frame(4,rowsIn(-1),pane(t('이번 층의 입력','This layer reads'),tiles(read,4),`μ ≈ ${fmt(mean(read))}`),
    pane(t('추가된 채널','Appended channels'),bars(v.slice(4),['+1','+2','+3','+4'],step,'go'),`4 + ${step+1} = ${step+5}`),
    `ReLU(${w} × ${fmt(mean(read))} + (${b})) ≈ ${fmt(v[4+step])}`,
    t('성장률을 1로 두고 앞선 채널을 모두 다시 읽습니다. 새 특징은 평균을 변환해 한 칸 덧붙입니다.','With growth rate one, each layer rereads every earlier channel and appends a transformed mean.'));
  });
 const channels=presets(['관과 외기','패널 두 면','열점과 배경','공통 변화'],['Pipe and air','Panel faces','Hot spot','Shared rise'],
 [[2,1,5,2,7,4,6,5],[3,6,5,5,1,4,4,2],[1,1,9,2,2,2,1,1],[1,0,3,2,4,3,7,6]]);
 if(unit===14)return lab(t('Xception에서 섞고 빼는 순서','Mix then subtract in Xception'),
  t('각 행은 한 지점의 두 채널입니다. 주변 온도를 빼면 어떤 공간 변화가 사라질까요?','Each row is one location with two channels. What changes disappear after subtracting ambient temperature?'),
  channels,[[t('두 번째 채널','Second channel')+' w',-2,2,.25,-1],amp],whole,()=>{
   const [w,g]=params,v=seq(4,j=>a[2*j]+w*a[2*j+1]),y=seq(3,j=>g*(v[j+1]-v[j]));
   return frame(3,gridIn(2,seq(4,j=>2*step+j),'A · B'),pane(t('채널 혼합','Channel mix'),bars(v,[],[step,step+1]),'A + wB'),
    plots(t('공간 차분','Spatial difference'),y,step,`[${-g}, ${g}]`),
    `${g} × (${fmt(v[step+1])} − (${fmt(v[step])})) = ${fmt(y[step])}`,
    t('이 실험은 1×1 혼합 뒤에 공간 차분을 둡니다. 두 채널에 서로 다른 공간 필터를 쓰면 순서 교환에 주의하세요.','This variant mixes with 1×1 weights before differencing. Changing order matters if each channel has a different spatial filter.'));
  });
 const configs=presets(['점검 드론','풍력 단지','열화상 카메라','발전소 서버'],['Drone','Wind farm','Thermal camera','Plant server'],
  [[2,4,8],[3,6,12],[4,8,16],[6,12,24]]);
 const sizes=[2,3,4,6,8,12,16,24];
 if(unit===15)return lab(t('EfficientNet의 연산 예산','Budget the work in EfficientNet'),
  t('깊이는 매 단계 1.28배, 채널 수는 β배로 늘립니다. 영상 한 변을 키울 때 회당 곱셈 수가 얼마나 늘어날까요?','Multiply depth by 1.28 and channel count by β each round. How does increasing the image side change multiplication counts?'),
  configs,[[t('한 변 배율','Side factor')+' γ',1,1.3,.05,1.1],[t('채널 배율','Channel factor')+' β',1,1.5,.05,1.25]],sizes,()=>{
   const [g,b]=params,p=step+1,scale=[1.28,b,g],v=a.map((x,i)=>x*scale[i]**p),names=[t('깊이','Depth'),t('채널','Channels'),t('한 변','Side')];
   const base=9*a[0]*a[1]**2*a[2]**2,out=seq(4,i=>(1.28*b*b*g*g)**(i+1));
   return frame(4,rowsIn(-1,names,t('기본 모형','Baseline')),pane(t('설계치','Design values'),bars(v,names),`p = ${p}　·　α = 1.28`),
    plots(t('곱셈 배율','Multiplication ratio'),out,step,`× ${base.toLocaleString('en')}`),
    `(1.28 × ${b}² × ${g}²)^${p} ≈ ${fmt(out[step])}　→　≈ ${Math.round(base*out[step]).toLocaleString('en')}`,
    t('일반 3×3 합성곱을 가정합니다. 설계치를 정수로 맞추기 전의 근사치로, 실제 실행 시간과는 다릅니다.','Estimate ordinary 3×3 convolutions before rounding layer dimensions to integers. This estimates work, not runtime.'));
  });
 if(unit===16)return lab(t('MobileNet의 채널별 필터','Separate filters in MobileNet'),
  t('두 센서의 필터를 따로 적용한 뒤 각 지점에서 섞으세요. Xception 예제와 순서를 비교하세요.','Filter two sensors separately, then mix them at each location. Compare the order with the Xception example.'),
  channels,[[t('두 번째 채널','Second channel')+' w',-2,2,.25,1],mix],whole,()=>{
   const [w,m]=params,d=seq(3,j=>[a[2*j+2]-a[2*j],(1-m)*a[2*j+1]+m*a[2*j+3]]),y=d.map(([x,z])=>x+w*z);
   return frame(3,gridIn(2,seq(4,j=>2*step+j),'A · B'),
    pane(t('채널별 응답','Depthwise'),tiles(d.flat(),2,[2*step,2*step+1]),`[−1, 1]　·　${vec([1-m,m])}`),
    plots(t('한 지점에서 혼합','Pointwise'),y,step,'A′ + wB′'),
    `${fmt(d[step][0])} + (${w}) × ${fmt(d[step][1])} ≈ ${fmt(y[step])}`,
    t('두 칸씩 읽어 A의 차분과 B의 가중평균을 냅니다. 그 다음 1×1 필터 하나가 채널 둘을 하나로 줄입니다.','Use two-site kernels for an A difference and a B weighted mean. Then one 1×1 filter reduces two channels to one.'));
  });
 if(unit===17)return lab(t('U-Net으로 작은 열점 되찾기','Recover fine detail in U-Net'),
  t('건너뛰기 가중치를 0과 1로 바꿔 보세요. 한 칸짜리 열점이 분할 영역에 들어가나요?','Switch the skip weight between 0 and 1. Does the mask recover a single hot pixel?'),
  images(4),[[t('건너뛰기','Skip')+' α',0,1,.1,.8],[t('문턱','Threshold')+' θ',1,9,.5,5]],whole,()=>{
   const [m,h]=params,small=seq(4,i=>mean(take(a,square(4,2,2,i)))),idx=i=>Math.floor(i/8)*2+Math.floor(i%4/2);
   const coarse=a.map((x,i)=>small[idx(i)]),s=a.map((x,i)=>coarse[i]+m*(x-coarse[i])),y=s.map(x=>+(x+1e-12>=h));
   return frame(16,gridIn(4,step),pane(t('평균 후 확대','Pool and upsample'),tiles(coarse,4,step),`2×2 → 4×4`),
    gridOut(t('분할 마스크','Segmentation mask'),y,4,`${t('표시된 칸','Marked cells')} ${sum(y)}/16`),
    `(${fmt(1-m)}) × ${fmt(coarse[step])} + ${m} × ${a[step]} ≈ ${fmt(s[step])} → ${y[step]}`,
    t('2×2 평균을 복사해 확대하고 원본 특징과 함께 읽습니다. 두 채널을 가중합한 값이 θ 이상이면 1입니다.','Copy each pooled mean to four sites and pair it with the original feature. Mark 1 if their weighted sum reaches θ.'));
  });
 if(unit===18)return lab(t('ConvNeXt에서 공통 발열 지우기','Cancel shared heating in ConvNeXt'),
  t('한 위치의 채널 네 개에 같은 값을 더하세요. 정규화 결과가 달라질까요?','Add the same heat to all four channels at one site. Do the normalized values change?'),
  presets(['국소 발열','균일 발열','온도 경사','두 봉우리'],['Local heating','Uniform','Gradient','Twin peaks'],[[2,2,8,3],[5,5,5,5],[1,3,5,7],[8,2,8,2]]),
  [shift,amp],whole,()=>{
   const [b,g]=params,v=a.map(x=>x+b),m=mean(v),d=v.map(x=>x-m),s=mean(d.map(x=>x*x)),y=d.map(x=>g*x/Math.sqrt(s+1e-6));
   return frame(4,rowsIn(step,[],t('채널','Channels')),pane(t('공통 이동 후 중심화','Shift and center'),bars(d,[],step),`μ = ${fmt(m)}　v = ${fmt(s)}`),
    plots(t('층 정규화','Layer normalization'),y,step,'ε = 10⁻⁶'),
    `${g} × (${a[step]} + (${b}) − ${fmt(m)}) / √(${fmt(s)} + 10⁻⁶) ≈ ${fmt(y[step])}`,
    t('v는 편차 제곱의 평균입니다. 모든 채널이 같으면 작은 ε 덕분에 분모가 0이 되지 않고 출력은 모두 0입니다.','v is the mean squared deviation. With identical channels, ε keeps the denominator positive and every output is zero.'));
  });
 if(unit===19)return lab(t('EfficientNetV2에서 합칠 연산 고르기','Which operations does EfficientNetV2 fuse?'),
  t('한 지점의 채널 확장과 공간 필터 비용을 비교하세요. 마지막 투영 비용도 포함하세요.','Compare channel expansion and spatial filtering at one location. Include the final projection.'),
  presets(['드론 입력','카메라 입력','중간 특징','깊은 층'],['Drone input','Camera input','Middle features','Deep layer'],[[2,3,4,6],[3,4,6,8],[6,8,12,16],[8,12,16,24]]),
  [[t('확장 배율','Expansion')+' t',2,6,1,4],[t('필터 폭','Kernel width')+' k',3,5,2,3]],sizes,()=>{
   const [r,k]=params,c=a[step],tc=r*c,split=[c*tc,k*k*tc,c*tc],fused=[c*k*k*tc,c*tc];
   const ratio=a.map(x=>(k*k+1)*x/(2*x+k*k));
   return frame(4,rowsIn(step,[],t('입력 채널 수','Input channels')),
    pane(t('분리 · 융합','Separate · fused'),bars([...split,...fused],['1×1',`${k}×${k}`,'1×1',`${k}×${k}`,'1×1'],[3,4]),`${c} → ${tc} → ${c}`),
    plots(t('융합 / 분리','Fused / separate'),ratio,step,'F / M'),
    `F = ${fused.join(' + ')}　·　M = ${split.join(' + ')}　→　${sum(fused)} / ${sum(split)} ≈ ${fmt(ratio[step])}`,
    t('강조한 두 연산이 융합 경로입니다. 첫 연산은 채널을 늘리며 공간을 섞습니다. 메모리와 병렬 처리에 따라 실행 시간 순서는 달라집니다.','The two highlighted operations form the fused path. The first expands channels and mixes space. Memory traffic and parallelism also affect runtime.'));
  });
 if(unit===20)return lab(t('InternImage에서 격자 사이를 읽기','Sample between pixels in InternImage'),
  t('냉각관의 경계를 따라 표본점을 옮기세요. 이웃 네 칸이 얼마나 기여하는지 보세요.','Move the sampling point along a tube boundary. How much does each of its four neighbors contribute?'),
  images(4),[[t('가로 이동','Horizontal offset')+' u',0,1,.05,.25],[t('세로 이동','Vertical offset')+' v',0,1,.05,.6]],whole,()=>{
   const [u,v]=params,w=[(1-u)*(1-v),u*(1-v),(1-u)*v,u*v],ids=seq(9,i=>square(4,2,1,i)),y=ids.map(ix=>dot(w,take(a,ix)));
   const point=figure(`<rect x="58" y="13" width="148" height="140" stroke="#82a1c5" stroke-dasharray="5 4" fill="#f3f7ff"/>
    ${w.map((s,i)=>`<circle cx="${58+148*(i%2)}" cy="${13+140*Math.floor(i/2)}" r="${3+8*s}" fill="#1555c4"/>`).join('')}
    <circle cx="${58+148*u}" cy="${13+140*v}" r="7" fill="#b94f1a" stroke="white" stroke-width="2"/>`,t('주황색 표본점','Orange sample point'));
   return frame(9,gridIn(4,ids[step]),pane(t('표본 위치','Sample position'),point,`(u, v) = (${u}, ${v})`),
    gridOut(t('보간한 값','Interpolated values'),y,3),
    `${vec(w)} · ${vec(take(a,ids[step]))} ≈ ${fmt(y[step])}`,
    t('왼쪽 위부터 행 순서대로 가로·세로 가중치를 곱합니다. 여기서는 이동량을 직접 고르며 학습으로 예측하지 않습니다.','Read row by row from the top left and multiply horizontal and vertical weights. Here you supply offsets by hand.'));
  });
 if(unit===21)return lab(t('국소 필터와 먼 곳의 목소리','Combine a local filter with distant signals'),
  t('배터리 열화상에서 양 끝을 비교하세요. 왼쪽 출력에 오른쪽 끝이 영향을 줄까요?','Compare the ends of a battery scan. Can the last site change the first output?'),
  presets(['먼 열점','가운데 열점','점진적 상승','균일한 온도'],['Distant peak','Center peak','Rising','Uniform'],[[1,2,1,2,9],[1,2,9,2,1],[1,3,5,7,9],[3,3,3,3,3]]),
  [mix,[t('점수 배율','Score scale')+' g',0,2,.1,.8]],whole,()=>{
   const [m,g]=params,near=i=>[i-1,i,i+1].filter(j=>j>=0&&j<5);
   const local=a.map((_,i)=>sum(take(a,near(i)))/3),weights=a.map(x=>softmax(a.map(k=>g*x*k/25)));
   const global=weights.map(w=>dot(w,a)),y=local.map((x,i)=>(1-m)*x+m*global[i]);
   return frame(5,rowsIn(near(step)),pane(t('전역 주목도','Global attention'),bars(weights[step],[],step,'',1),'softmax(g xᵢ xⱼ / 25)'),
    plots(t('혼합 출력','Blended output'),y,step,'(1−α)L + αG'),
    `${fmt(1-m)} × ${fmt(local[step])} + ${m} × ${fmt(global[step])} ≈ ${fmt(y[step])}`,
    t('L은 바깥을 0으로 둔 세 칸 평균입니다. G는 모든 지점의 가중평균입니다. α = 0이면 먼 열점이 왼쪽 끝에 닿지 않습니다.','L averages three sites with zero padding. G weights all sites. At α = 0 the far peak cannot reach the first site.'));
  });
 if(unit===22)return lab(t('CoAtNet의 위치 편향 공유하기','Share a position bias in CoAtNet'),
  t('출력 칸을 옮기며 같은 거리의 이웃이 받는 점수를 살펴보세요.','Move the output site. Compare the scores given to neighbors at the same distance.'),
  images(4),[[t('거리 벌점','Distance cost')+' λ',0,2,.1,.8],[t('내용 배율','Content scale')+' g',0,2,.2,.4]],whole,()=>{
   const [l,g]=params;
   const cost=(i,j)=>-l*(Math.abs(i%4-j%4)+Math.abs(Math.floor(i/4)-Math.floor(j/4)));
   const b=a.map((x,j)=>cost(step,j)),y=a.map((x,i)=>dot(softmax(a.map((v,j)=>g*x*v/25+cost(i,j))),a));
   return frame(16,gridIn(4,step),pane(t('상대 위치 편향','Relative bias'),tiles(b,4,step),'−λ (|Δx| + |Δy|)'),
    gridOut(t('가중평균','Weighted mean'),y,4),`softmax(g xᵢ xⱼ / 25 + bᵢⱼ) · x ≈ ${fmt(y[step])}`,
    t('4×4에서 순서 있는 쌍 256개에 위치 차이는 49종입니다. 여기서는 학습한 표 대신 거리에 비례해 점수를 깎습니다.','A 4×4 map has 256 ordered pairs but 49 offsets. We tie biases by distance using a hand-set penalty.'));
  });
 if(unit===23)return lab(t('MobileViT의 펼친 주소 찾기','Find the unfolded address in MobileViT'),
  t('패치를 펼친 뒤 같은 위치끼리 섞고 되접으세요. g = 1, α = 0에서 원래 영상이 돌아오나요?','Unfold patches, mix matching positions, then refold. Do g = 1 and α = 0 recover the image?'),
  images(4),[mix,amp],whole,()=>{
   const [m,g]=params,idx=seq(4,j=>square(4,2,2,j)).flat(),v=take(a,idx),j=idx.indexOf(step),q=j%4,aligned=seq(4,i=>4*i+q);
   const y=a.map((x,i)=>g*((1-m)*x+m*mean(seq(4,k=>v[4*k+idx.indexOf(i)%4]))));
   return frame(16,gridIn(4,step),pane(t('패치 행 · 위치 열','Patch rows · position columns'),tiles(v,4,aligned),`p = ${Math.floor(j/4)}　q = ${q}`),
    gridOut(t('되접기','Refold'),y,4),`i = 4 × ${Math.floor(j/4)} + ${q} = ${j}　·　${g} × ((${fmt(1-m)}) × ${a[step]} + ${m} × ${fmt(mean(take(v,aligned)))}) ≈ ${fmt(y[step])}`,
    t('주소는 0부터 셉니다. 같은 열의 평균으로 패치 간 교환을 단순화했습니다. g = 1, α = 0이면 원본과 일치합니다.','Addresses start at zero. Column means stand in for exchange across patches. At g = 1 and α = 0 the input returns exactly.'));
  });
 if(unit===24)return lab(t('YOLO 상자 두 개 겹치기','Overlap two YOLO boxes'),
  t('애자 결함을 나타내는 기준 상자와 예측 상자의 위치를 바꾸며 IoU를 비교하세요.','Compare candidate detections with the reference box for an insulator defect.'),
  presets(['작은 오차','엇갈린 후보','멀리 이동','같은 가로 위치'],['Small offsets','Mixed offsets','Large offsets','Same horizontal offset'],
   [[1,2,0,3],[0,3,6,2],[4,5,6,7],[2,2,2,2]]),
  [[t('너비','Width')+' w',2,7,1,5],[t('세로 이동','Vertical offset')+' h',0,5,1,1]],seq(8),()=>{
   const [w,h]=params,dx=a[step],area=a.map(x=>Math.max(0,w-x)*Math.max(0,4-h)),y=area.map(i=>i/(8*w-i));
   const picture=figure(`<g stroke-width="2.5"><rect x="20" y="12" width="${16*w}" height="64" stroke="#1555c4" fill="#1555c424"/>
    <rect x="${20+16*dx}" y="${12+16*h}" width="${16*w}" height="64" stroke="#00786b" fill="#00786b38" stroke-dasharray="6 3"/></g>`,t('실선 기준과 점선 예측','Solid reference and dashed prediction'));
   return frame(4,rowsIn(step,[],t('가로 이동 (px)','Horizontal shift (px)')),pane(t('실선 기준 · 점선 예측','Solid target · dashed prediction'),picture,`Δ = (${dx}, ${h}) px`),
    plots('IoU',y,step,t('높이는 모두 4 px입니다.','Both heights are 4 px.'),1),
    `I = ${Math.max(0,w-dx)} × ${Math.max(0,4-h)} = ${area[step]} px²　·　IoU = ${area[step]} / ${8*w-area[step]} ≈ ${fmt(y[step])}`,
    t('겹친 넓이를 합집합 넓이로 나눕니다. 한 픽셀도 겹치지 않으면 0입니다. 분류 점수는 포함하지 않습니다.','Divide intersection area by union area. With no overlap IoU is zero. Class confidence is separate.'));
  });
 const pulses=presets(['풍력기 진동','저녁 피크','구름 통과','교차 신호'],['Turbine pulse','Evening peak','Cloud passage','Alternating'],
  [[1,0,0,0,0,0],[0,0,.5,1,.5,0],[1,1,-1,-.5,.5,1],[1,-1,1,-1,1,-1]]);
 const amplitudes=[-1,-.5,0,.5,1];
 const times=['t1','t2','t3','t4','t5','t6'];
 const recurrent=[t('기억 가중치','Memory weight')+' a',-1.5,1.5,.1,.8];
 const state=(v,desc='h')=>pane(desc,bars(v,times,step,'go'),choose);
 const series=()=>rowsIn(step,times,t('시간별 입력','Time series'));
 if(unit===25)return lab(t('RNN에서 진동이 얼마나 오래 남을까요?','How long does a pulse last in an RNN?'),
  t('첫 펄스를 따라가며 이전 상태가 새 입력에 얼마나 더해지는지 확인하세요.','Follow the first pulse. How much of the previous state reaches the next reading?'),
  pulses,[recurrent,[t('입력 가중치','Input weight')+' w',0,2,.1,1]],amplitudes,()=>{
   const [r,w]=params,h=[0],pre=[];
   a.forEach((x,j)=>{pre.push(r*h[j]+w*x);h.push(Math.tanh(pre[j]))});
   return frame(6,series(),state(pre,t('활성화 전','Before activation')),state(h.slice(1),t('기억 상태','Memory state')),
    `h${step+1} = tanh(${r} × (${fmt(h[step])}) + ${w} × (${a[step]})) ≈ ${fmt(h[step+1])}`,
    t('h₀ = 0에서 시작합니다. 음수 기억 가중치에서 후속 입력이 0이면 부호가 번갈아 바뀝니다.','Start at h₀ = 0. With negative memory weight and no further input, the sign alternates.'));
  });
 if(unit===26)return lab(t('LSTM의 저장과 읽기','Write and read an LSTM cell'),
  t('저녁 수요를 기억하는 셀입니다. 쓰기를 멈추고 망각 게이트만 조절해 보세요.','Store evening demand. Stop new writes and adjust the forget gate.'),
  pulses,[[t('망각 게이트','Forget gate')+' f',0,1,.05,.8],[t('입력 게이트','Input gate')+' i',0,1,.05,.5]],amplitudes,()=>{
   const [f,g]=params,c=[1];
   a.forEach((x,j)=>c.push(f*c[j]+g*Math.tanh(x)));
   const h=c.slice(1).map(x=>.8*Math.tanh(x));
   return frame(6,series(),state(c.slice(1),t('셀 상태','Cell state')+' c'),state(h,t('읽은 상태','Readout')+' h'),
    `c${step+1} ≈ ${f} × ${fmt(c[step])} + ${g} × tanh(${a[step]}) ≈ ${fmt(c[step+1])}　·　h ≈ ${fmt(h[step])}`,
    t('c₀ = 1입니다. 문을 고정해 h = 0.8 tanh(c)로 읽습니다. i = 0이면 매번 f배만 남습니다.','Start at c₀ = 1 with fixed gates and h = 0.8 tanh(c). Set i = 0 to retain only a fraction f each step.'));
  });
 if(unit===27)return lab(t('GRU가 새 신호를 받아들이는 속도','How quickly does a GRU absorb a change?'),
  t('구름이 지나가며 입력이 바뀝니다. 이전 상태와 새 후보 중 어디에 가까워지나요?','A cloud changes the signal. Does the state stay closer to the old reading or the new candidate?'),
  pulses,[[t('이전 상태 비중','Old-state share')+' z',0,1,.05,.6],[t('리셋 게이트','Reset gate')+' r',0,1,.05,.4]],amplitudes,()=>{
   const [z,r]=params,h=[.8],g=[];
   a.forEach((x,j)=>{g.push(Math.tanh(x+r*h[j]));h.push(z*h[j]+(1-z)*g[j])});
   return frame(6,series(),state(g,t('후보','Candidate')+' g'),state(h.slice(1),t('갱신된 상태','Updated state')),
    `h${step+1} ≈ ${z} × (${fmt(h[step])}) + ${fmt(1-z)} × (${fmt(g[step])}) ≈ ${fmt(h[step+1])}`,
    t('h₀ = 0.8입니다. g = tanh(x + r × 이전 상태)이고, z는 이전 상태의 비율로 고정합니다. z = 1이면 쓰지 않습니다.','Start at h₀ = 0.8. The candidate is tanh(x + r × previous state). The fixed z multiplies the old state, so z = 1 prevents new writes.'));
  });
 if(unit===28)return lab(t('계량기 빈칸을 양쪽에서 읽기','Read a meter gap from both directions'),
  t('출력으로 빈칸을 고르세요. 그 시점의 원래 입력을 바꿔도 추정값이 그대로인가요?','Select an output to hide its reading. Does editing the hidden value change its estimate?'),
  pulses,[recurrent,[t('미래 비중','Future share')+' α',0,1,.1,.5]],amplitudes,()=>{
   const [r,m]=params,f=[],b=[],y=[];
   a.forEach((_,i)=>{
    let l=0,u=0;
    for(let j=0;j<i;j++)l=Math.tanh(r*l+a[j]);
    for(let j=5;j>i;j--)u=Math.tanh(r*u+a[j]);
    f.push(Math.tanh(r*l));b.push(Math.tanh(r*u));y.push((1-m)*f[i]+m*b[i]);
   });
   return frame(6,rowsIn(step,times,t('강조한 값은 숨김','Highlighted value hidden')),
    pane(t('과거 → · ← 미래','Past → · ← future'),tiles(f.flatMap((x,i)=>[x,b[i]]),2,[step*2,step*2+1]),'tanh(a h + x)'),
    state(y,t('한 칸씩 가린 추정','Leave-one-out estimate')),
    `${fmt(1-m)} × (${fmt(f[step])}) + ${m} × (${fmt(b[step])}) ≈ ${fmt(y[step])}`,
    t('각 행마다 해당 입력만 0으로 가립니다. 양 끝 초기 상태는 0입니다. 미래를 참조한 결과는 실시간 예측에 쓸 수 없습니다.','Each row masks just that input with zero. Both boundary states start at zero. Estimates using future readings are for offline repair only.'));
  });
 if(unit===29)return lab(t('오토인코더가 버린 차이','What did the autoencoder discard?'),
  t('배터리 네 모듈의 온도 편차를 하나로 압축합니다. 어느 모듈의 오차가 가장 클까요?','Compress four battery temperature deviations to a single code. Which module loses the most detail?'),
  presets(['열점','균일 온도','쌍봉','경사'],['Hot module','Uniform','Twin peaks','Gradient'],[[1,1,8,1],[3,3,3,3],[2,5,5,2],[1,2,3,4]]),
  [amp,shift],whole,()=>{
   const [g,b]=params,z=mean(a),y=g*z+b,err=a.map(x=>(x-y)**2);
   return frame(4,rowsIn(step,letters,t('온도 편차 (K)','Deviation (K)')),
    pane(t('병목 하나','One bottleneck'),card(z,t('평균','Mean')),`g z + b = ${fmt(y)} K`),
    pane(t('제곱 오차 (K²)','Squared error (K²)'),bars(err,letters,step,'go'),`MSE = ${fmt(mean(err))} K²`),
    `(${a[step]} − (${fmt(y)}))² ≈ ${fmt(err[step])} K²`,
    t('같은 값을 네 곳에 복사합니다. 평균이 같으면 서로 다른 입력도 구별할 수 없습니다. 오차만으로 고장을 판단할 수 없습니다.','Copy one decoded value to all four sites. Inputs with equal means share the same code. Error alone cannot identify a fault.'));
  });
 if(unit===30)return lab(t('VAE로 발전 시나리오 바꾸기','Vary a VAE generation scenario'),
  t('같은 평균에서도 잠재 표본에 따라 출력이 달라집니다. 표준편차를 0으로 내리면 어떤가요?','Compare latent samples at the same mean. What happens as the spread reaches zero?'),
  presets(['중앙 부근','낮은 표본','높은 표본','넓은 범위'],['Near center','Lower draws','Higher draws','Wide range'],
   [[-.5,0,.5,1],[-2,-1.5,-1,-.5],[.5,1,1.5,2],[-2,-1,1,2]]),
  [[t('평균','Mean')+' μ',-2,2,.1,1],[t('표준편차','Spread')+' σ',0,2,.1,.7]],seq(9,j=>j*.5-2),()=>{
   const [m,s]=params,z=a.map(x=>m+s*x),y=z.map(x=>20+2*x);
   return frame(4,rowsIn(step,[],t('잡음 후보','Noise examples')+' ε'),plots(t('잠재 표본','Latent draws'),z,step,'z = μ + σε'),
    plots(t('가상 전력 (kW)','Synthetic power (kW)'),y,step,'P = 20 + 2z'),
    `${m} + ${s} × (${a[step]}) ≈ ${fmt(z[step])}　→　${fmt(y[step])} kW`,
    t('정규분포에서 나올 수 있는 값을 직접 고릅니다. σ = 0은 극한 비교용입니다. 인코더 학습과 실제 발생 확률 추정은 생략합니다.','Choose possible normal draws by hand. Zero spread is a limiting comparison. This omits encoder training and does not estimate event likelihood.'));
  });
 if(unit===31)return lab(t('GAN에서 두 손실이 갈리는 이유','How GAN losses pull in opposite directions'),
  t('잡음에서 가상 전력 신호를 만듭니다. 판별자가 진짜에 가까운 점수를 주면 누가 유리할까요?','Generate a synthetic power signal from noise. Who benefits from a high realness score?'),
  presets(['진동','반복 출력','상승 파형','하강 파형'],['Oscillation','Repeated input','Rising wave','Falling wave'],[[-1,1,-1,1],[.5,.5,.5,.5],[-1,-.5,0,1],[1,0,-.5,-1]]),
  [[t('생성 가중치','Generator weight')+' g',-2,2,.1,1],[t('판별 가중치','Discriminator weight')+' w',-2,2,.1,1.5]],amplitudes,()=>{
   const [g,w]=params,y=a.map(x=>g*x),d=y.map(x=>logistic(w*x)),v=d[step],lg=-Math.log(v),ld=-Math.log(1-v);
   return frame(4,rowsIn(step,[],t('잡음','Noise')+' z'),plots(t('가상 신호','Generated signal'),y,step,'G(z) = gz'),
    plots(t('진짜 점수','Realness score'),d,step,'D = sigmoid(wG)',1),
    `L(G) = −ln(${fmt(v)}) ≈ ${fmt(lg)}　·　L(D, fake) = −ln(1 − ${fmt(v)}) ≈ ${fmt(ld)}`,
    t('두 손실 모두 작을수록 해당 모형에 유리합니다. 가짜 자료 한 점의 손실만 계산합니다. 판별자의 실제 자료 항과 교대 학습은 생략합니다.','Each player seeks a smaller loss. This shows only a fake example, omitting the real-data term and alternating updates.'));
  });
 if(unit===32)return lab(t('확산 모델로 열화상 복원하기','Recover a noisy thermal image'),
  t('같은 잡음을 사용해 신호 비중만 바꾸세요. 잡음 예측 오차가 복원에 얼마나 크게 나타나나요?','Keep the noise fixed and change the signal fraction. How much does a noise prediction error grow?'),
  images(4),[[t('신호 계수','Signal coefficient')+' a',.1,1,.05,.65],[t('예측 오차','Prediction error')+' δ',-1,1,.1,.2]],whole,()=>{
   const [s,d]=params,b=Math.sqrt(1-s*s),noise=[1,-.5,.75,-1.5,-2,.2,1.4,-.6,.5,-1,1.2,.7,-.3,1,-.7,.4];
   const xt=a.map((x,i)=>s*x+b*noise[i]),y=xt.map((v,i)=>(v-b*(noise[i]+d))/s);
   return frame(16,gridIn(4,step,t('원본','Clean image')),pane(t('잡음 추가','Noisy input'),tiles(xt,4,step),'xₜ = ax₀ + bε'),
    gridOut(t('원본 추정','Clean estimate'),y,4),
    `(${fmt(xt[step])} − ${fmt(b)} × (${fmt(noise[step]+d)})) / ${s} ≈ ${fmt(y[step])}　·　Δ ≈ ${fmt(-b*d/s)}`,
    t('b = √(1−a²)입니다. 가상 예측값을 ε + δ로 놓고 한 시점만 역산합니다. 학습한 잡음 예측기는 사용하지 않습니다.','Use b = √(1−a²) and a mock noise prediction ε + δ. We invert one time point without a trained denoiser.'));
  });
 const network=presets(['마이크로그리드','배전 센서','풍력 단지','균일한 신호'],['Microgrid','Grid sensors','Wind farm','Uniform'],
  [[6,2,4,8,1],[1,3,8,2,6],[8,3,1,7,5],[4,4,4,4,4]]);
 if(unit>=33&&unit<=35){
  const gnn=unit===33,gcn=unit===34;
  const slider=gnn?[t('이웃 비중','Neighbor share')+' α',0,1,.1,.6]:gcn?gain:[t('이웃 점수 계수','Neighbor score weight')+' w',-2,2,.1,.6];
  return lab(gnn?t('GNN에서 이웃끼리 메시지 보내기','Send messages in a GNN'):gcn?t('GCN에서 차수가 큰 점의 영향','Balance high-degree nodes in a GCN'):t('GAT가 고른 이웃','Which neighbors does GAT favor?'),
   t('출력에서 수신점을 고르세요. A와 E 사이 선을 추가하면 누구의 값이 달라질까요?','Choose a receiver in the output. Whose value changes if you connect A and E?'),
   network,[slider,[t('A–E 연결','A–E link'),0,1,1,0]],whole,()=>{
    const [w,link]=params,edges=[[0,1],[0,2],[1,2],[2,3],[2,4],[3,4]];
    if(link)edges.push([0,4]);
    const neighbors=a.map((_,i)=>edges.filter(e=>e.includes(i)).map(e=>e[0]===i?e[1]:e[0]));
    const degree=neighbors.map(ns=>ns.length+1);
    const weights=a.map((x,i)=>{
     const ns=neighbors[i];
     if(gnn)return a.map((v,j)=>i===j?1-w:ns.includes(j)?w/ns.length:0);
     if(gcn)return a.map((v,j)=>i===j||ns.includes(j)?w/Math.sqrt(degree[i]*degree[j]):0);
     const scores=ns.map(j=>{const s=w*a[j]-.5*x;return Math.max(s,.2*s)});
     const alpha=softmax(scores);
     return a.map((_,j)=>alpha[ns.indexOf(j)]??0);
    });
    const y=weights.map(row=>dot(row,a)),row=weights[step],xy=[[38,34],[38,134],[132,84],[226,34],[226,134]];
    const diagram=figure(edges.map(([i,j])=>`<path d="M${xy[i]} ${i===0&&j===4?'Q210,-24':'L'}${xy[j]}" fill="none" stroke="${step===i||step===j?'#00786b':'#a3b5cc'}" stroke-width="${step===i||step===j?2+Math.abs(row[step===i?j:i])*3:1.5}"/>`).join('')+
     xy.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="27" fill="${step===i?'#1555c4':'#edf4fe'}" stroke="#1555c4"/>
      <text x="${x}" y="${y-4}" fill="${step===i?'white':'#112948'}" font-size="14" font-weight="700" text-anchor="middle">${letters[i]}<tspan x="${x}" dy="17">${fmt(row[i],2)}</tspan></text>`).join(''),
     t('수신점별 가중치','Weights for the selected receiver')+' '+vec(row));
    const formula=gnn?'(1−α)x + α mean(N)':gcn?'w / √(dᵢ dⱼ)':'softmax(LeakyReLU)';
    return frame(5,rowsIn(step,letters,t('노드 신호','Node features')),pane(t('전달 가중치','Message weights'),diagram,formula),
     pane(t('새 노드 값','Updated nodes'),bars(y,letters,step,'go'),choose),
     `${letters[step]}　←　${vec(row)} · ${vec(a)} ≈ ${fmt(y[step])}`,
     gnn?t('자기 값에 이웃의 평균을 섞습니다. 이웃 순서는 평균에 영향을 주지 않습니다.','Mix the current value with its neighbors’ mean. Their order does not affect the result.'):
      gcn?t(`자기 고리를 포함한 차수는 ${vec(degree)}입니다. 선은 이웃만 그렸으며 계수 합이 1일 필요는 없습니다.`,`Degrees including self-loops are ${vec(degree)}. Only neighbor edges are drawn. Coefficients need not sum to 1.`):
      t('이웃별 점수 wxⱼ − 0.5xᵢ가 음수면 0.2배 합니다. 자기 자신을 제외한 이웃끼리만 지수로 정규화합니다.','Multiply negative scores wxⱼ − 0.5xᵢ by 0.2. Softmax includes only the neighbors, excluding self.'));
   });
 }
 if(unit===36)return lab(t('두 헤드가 같은 수요를 다르게 읽는 법','Two heads read the same demand'),
  t('두 헤드가 보는 값은 같습니다. 질의의 부호를 바꿔 큰 값과 작은 값에 얼마나 집중하는지 보세요.','Both heads read the same values. Reverse the query sign and compare which readings they favor.'),
  loads,[[t('질의 배율','Query scale')+' g',-2,2,.1,1],[t('둘째 헤드 배율','Head 2 factor')+' b',-1,1,.1,-1]],whole,()=>{
   const [g,b]=params,k=a.map(x=>x/5),weights=k.map(x=>[1,b].map(r=>softmax(k.map(v=>g*r*x*v))));
   const out=weights.map(row=>row.map(v=>dot(v,a))),y=out[step];
   const pairs=out.map((v,j)=>item(j,j===step,'go',`${j+1} ${vec(v)}`,`${j+1}　${vec(v)}`)).join('');
   return frame(4,rowsIn(step),pane(t('주목도 · 두 행','Two attention rows'),tiles(weights[step].flat(),4),`q = ${vec([g*k[step],b*g*k[step]])}`),
    pane(t('헤드별 출력','Head outputs'),`<div class="ax-words">${pairs}</div>`,t('[첫째 헤드, 둘째 헤드]','[Head 1, Head 2]')),
    `k = ${vec(k)}　·　[softmax(q₁k) · x, softmax(q₂k) · x] ≈ ${vec(y)}`,
    t('키는 x/5입니다. 선택한 키에 g와 bg를 각각 곱해 두 질의를 만듭니다. 헤드 차원은 1이고 두 출력을 이어 붙입니다.','Keys equal x/5. Multiply the selected key by g and bg for the two queries. Each head has dimension one. Concatenate the results.'));
  });
 if(unit===37)return lab(t('ViT에서 패치를 토큰으로 바꾸기','Turn image patches into ViT tokens'),
  t('패치 한 변 P를 1로 설정한 뒤 2로 바꾸세요. 뜨거운 한 칸의 영향과 비교할 토큰 쌍의 수가 어떻게 달라지나요?','Compare patch widths P = 1 and P = 2. What changes for one hot pixel and for the number of token pairs?'),
  images(4),[[t('패치 한 변','Patch side')+' P',1,2,1,2],[t('점수 배율','Score scale')+' g',0,2,.1,.8]],whole,()=>{
   const [k,g]=params,n=4/k,ids=seq(n*n,j=>square(4,k,k,j)),v=ids.map(ix=>mean(take(a,ix)));
   const weights=v.map(x=>softmax(v.map(z=>g*x*z/25))),out=weights.map(w=>dot(w,v));
   return frame(n*n,gridIn(4,ids[step]),pane(t('패치 토큰','Patch tokens'),tiles(v,n,step),`N = ${n*n}　·　N² = ${n**4}`),
    gridOut(t('어텐션 출력','Attention output'),out,n),`softmax(g xᵢ xⱼ / 25) · x ≈ ${fmt(out[step])}　·　${t('선택 토큰','Token')} ${fmt(v[step])}`,
    t('각 패치 평균을 스칼라 토큰 x로 씁니다. 자기 자신도 비교하며 위치 벡터와 별도 분류 토큰은 생략합니다.','A mean projects each patch to one scalar token x. Include self-pairs and omit position vectors and the class token.'));
  });
 if(unit===38)return lab(t('Transformer의 시간 원 그리기','Place Transformer positions on a clock'),
  t('시간 간격과 주기를 조절하세요. 서로 다른 시각의 위치 벡터가 언제 겹치나요?','Change the time gap and period. When do distinct times get the same position vector?'),
  presets(['하루 부하','교대 근무','낮 시간','자정 부근'],['Daily load','Shift work','Daylight','Midnight'],
   [[0,6,12,18,24],[0,8,16,24,32],[6,9,12,15,18],[22,23,24,25,26]]),
  [[t('주기 (시간)','Period (h)')+' P',4,32,1,24],[t('기준 시각','Reference (h)')+' r',0,24,1,0]],seq(33),()=>{
   const [p,r]=params,angle=x=>2*Math.PI*x/p,d=a.map(x=>Math.cos(angle(x-r)));
   const radial=(x,c)=>`<path d="M132 84 L${132+67*Math.cos(angle(x))} ${84-67*Math.sin(angle(x))}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
   const wheel=figure(`<circle cx="132" cy="84" r="67" stroke="#a5b6d2" stroke-width="1.5" fill="#edf4ff"/>
    <path d="M48 84H216 M132 5V163" stroke="#9db1cd" stroke-dasharray="4 4"/>${radial(r,'#1555c4')}${radial(a[step],'#00786b')}`,t('파랑 기준, 초록 선택 시각','Blue reference and green selected time'));
   return frame(5,rowsIn(step,[],t('시각 (시간)','Times (h)')),
    pane(t('파랑 기준 · 초록 선택','Blue reference · green sample'),wheel,`(cos θ, sin θ)`),
    plots(t('위치 내적','Position dot product'),d,step,'cos Δθ',1),
    `cos(2π × (${a[step]} − ${r}) / ${p}) ≈ ${fmt(d[step])}`,
    t('한 주파수만 쓰면 한 주기 차이도 내적 1입니다. 원이 한 바퀴 돌아 두 벡터가 포개집니다.','With one frequency, times a full period apart also score 1. Their two vectors overlap exactly.'));
  });
 if(unit===39)return lab(t('BERT의 빈칸을 양쪽에서 추론하기','Infer a BERT mask from both sides'),
  t('충전과 방전으로 기록한 운전 일지에서 한 칸씩 숨기세요. 어느 쪽 단서를 더 믿으면 결과가 바뀔까요?','Hide one charge or discharge entry at a time. How does the balance of left and right clues change the result?'),
  presets(['충전 구간','방전 구간','모드 전환','교대 운전'],['Charging','Discharging','Mode switch','Alternating'],
   [[1,1,-1,1,1],[-1,-1,1,-1,-1],[1,1,1,-1,-1],[1,-1,1,-1,1]]),
  [[t('왼쪽 비중','Left weight')+' l',0,3,.25,1],[t('오른쪽 비중','Right weight')+' r',0,3,.25,1.5]],[-1,1],()=>{
   const [l,r]=params,word=x=>x===1?t('충전','Charge'):t('방전','Discharge');
   const side=(i,s)=>sum(a.map((v,j)=>(j-i)*s>0?v/Math.abs(j-i):0));
   const clues=a.map((_,i)=>[l*side(i,-1),r*side(i,1)]),p=clues.map(c=>logistic(sum(c))),v=p[step];
   const tokens=a.map((x,j)=>item(j,step===j,'edit',`${j+1} ${word(x)}`,`${j+1}　${word(x)}`)).join('');
   return frame(5,pane(t('운전 일지','Plant log'),`<div class="ax-words">${tokens}</div>`,tap),
    pane(t('가린 문맥','Masked context'),`<div class="ax-words">${a.map((x,j)=>item(j,j===step,'go',`${j+1}`,j===step?'[MASK]':word(x))).join('')}</div>`,
     `L = ${fmt(clues[step][0])}　R = ${fmt(clues[step][1])}`),
    plots(t('충전 확률','Charge probability'),p,step,`−ln p(${word(a[step])}) ≈ ${fmt(-Math.log(a[step]===1?v:1-v))}`,1),
    `sigmoid(${fmt(clues[step][0])} + (${fmt(clues[step][1])})) ≈ ${fmt(v,5)}`,
    t('충전은 +1, 방전은 −1입니다. 각 쪽의 값을 거리로 나눠 더하고 비중을 곱합니다. 가린 한 칸만 채점하는 수작업 예시입니다.','Charge is +1 and discharge −1. Sum each side divided by distance, then apply its weight. This hand-built rule scores only the masked token.'));
  });
 if(unit===40)return lab(t('GPT의 다음 토큰을 한 칸씩 뽑기','Draw GPT tokens one at a time'),
  t('운전 상태를 한 단어씩 이어 갑니다. 첫 난수만 바꾸고 그 뒤의 문장이 달라지는지 보세요.','Append one operating state at a time. Edit only the first draw and compare later tokens.'),
  presets(['작은 난수','큰 난수','교대 추출','경계 근처'],['Low draws','High draws','Alternating draws','Near ties'],
   [[.2,.1,.3,.2,.1],[.9,.8,.7,.9,.8],[.1,.9,.2,.8,.4],[.45,.55,.5,.45,.55]]),
  [[t('온도','Temperature')+' T',.2,2,.1,.8],[t('반복 성향','Repeat tendency')+' w',-2,2,.1,1]],seq(20,i=>i/20),()=>{
   const [temp,w]=params,history=[1],prob=[],gaps=[];
   const word=x=>x===1?t('운전','Run'):t('정지','Stop');
   a.forEach((u,i)=>{
    const gap=w*mean(history);
    gaps.push(gap);prob.push(logistic(gap/temp));history.push(u<prob[i]?1:-1);
   });
   return frame(5,rowsIn(step,[],t('난수 후보','Uniform draws')+' u'),
    pane(t('운전 확률','Run probability'),bars(prob,[],step,'go',1),`d = ${fmt(gaps[step])}　T = ${temp}`),
    pane(t('생성한 기록','Generated log'),`<div class="ax-words">${a.map((_,j)=>item(j,j===step,'go',`${j+1}`,`${j+1}　${j<=step?word(history[j+1]):'···'}`)).join('')}</div>`,t('시작은 운전입니다.','Start with Run.')),
    `p = sigmoid(${fmt(gaps[step])} / ${temp}) ≈ ${fmt(prob[step],5)}　·　u = ${a[step]} → ${word(history[step+1])}`,
    t('이미 쓴 운전(+1)·정지(−1)의 평균에 w를 곱해 점수 차 d를 만듭니다. u가 p보다 작으면 운전입니다. 두 단어만 쓰는 인과적 생성 규칙입니다.','Multiply the mean of the existing prefix (Run +1, Stop −1) by w for the score gap. Choose Run when u is below p. This causal rule uses only two words.'));
  });
};
})();
