let chosen='growth', method='both', parameter=1, count=4, step=4, field=false, timer;
const number=(x,places=5)=>String(+x.toFixed(places)).replace('-','−');
const errorText=x=>x>0 && x<0.00001?x.toExponential(2).replace(/e-(\d+)/,' × 10<sup>−$1</sup>'):number(x,7);
function pauseLab(){
  clearInterval(timer);timer=null;
  if($('run')) $('run').innerHTML=icon('play',15)+tr('재생','Play');
}
function resetLab(key,mode='both',start=models[key].count) {
  pauseLab();
  if(openCase!==null){openCase=null;refreshCase()}
  chosen=key;method=mode;parameter=models[key].range[3];
  count=models[key].count;step=start;field=false;
  setupLab();
}
let comparisonState;
function compareErrors(m){
 const [lo,hi,h]=m.range,params=Array.from({length:Math.round((hi-lo)/h)+1},(_,i)=>+(lo+i*h).toFixed(8));
 const axes=[{label:local(m.parameter)+(m.punit?' ('+m.punit+')':''),values:params},{label:tr('구간 수 n','Intervals n'),values:m.intervals}];
 const names=[tr('오일러 절대오차','Euler absolute error'),tr('RK4 절대오차','RK4 absolute error'),tr('오일러 근삿값','Euler estimate'),tr('RK4 근삿값','RK4 estimate')].map(s=>s+(m.unit?' ('+m.unit+')':''));
 const rows=[];
 for(const p of params)for(const n of m.intervals){
  const exact=m.exact(m.end,p),e=solve(m,p,n,false).y[n][0],r=solve(m,p,n,true).y[n][0];
  rows.push([Math.abs(e-exact),Math.abs(r-exact),e,r]);
 }
 const title=local(m.label)+' · '+(m.clock||'t')+' = '+m.end+' '+m.time;
 const notice=tr('마지막 시점에서 비교합니다. 간격이 너무 크면 근삿값이 물리적으로 가능한 범위를 벗어날 수 있습니다.','Compare the final time. Large steps can produce physically impossible estimates.');
 return {title,axes,names,units:names.map(()=>m.unit),rows,start:[parameter,count],notice};
}
function setupLab() {
  const m=models[chosen], [min,max,by]=m.range;
  const modes={both:tr('비교','Both'),euler:tr('오일러법','Euler'),rk4:'RK4'};
  $('experiment').innerHTML=`<div class="lab-card">
    <div class="settings">
      <label for="model">${tr('실험 주제','Model')}</label>
      <select id="model">${Object.entries(models).map(([k,v])=>`<option value="${k}" ${k===chosen?'selected':''}>${local(v.label)}</option>`).join('')}</select>
      <div class="equation">${m.equation}<br><span id="initial"></span></div>
      <p>${local(m.text)}</p>
      <div class="param"><label for="parameter">${local(m.parameter)}</label><output id="pval" for="parameter"></output></div>
      <input type="range" id="parameter" min="${min}" max="${max}" step="${by}" value="${parameter}">
      <div class="param"><label for="spacing">${tr('간격 h','Step size h')}</label><output for="spacing" id="hval"></output></div>
      <input type="range" id="spacing" min="0" max="${m.intervals.length-1}" value="${m.intervals.length-1-m.intervals.indexOf(count)}">
      <div class="intervals"><small>${tr('촘촘하게','Finer')}</small><small>${tr('넓게','Coarser')}</small></div>
      ${chosen==='pendulum'?'':`<label class="field"><input type="checkbox" id="field" ${field?'checked':''}>${tr('각 점의 기울기 표시 (방향장)','Show local slopes (slope field)')}</label>`}
    </div>
    <div class="graph">
      <div class="graph-header"><strong id="time"></strong>
        <div class="tabs">${Object.entries(modes).map(([k,name])=>`<button data-method="${k}">${name}</button>`).join('')}</div>
      </div>
      <svg role="img" id="plot" aria-label="${tr('시간에 따른 정확해와 수치해의 그래프','Graph of exact and numerical solutions')}" aria-describedby="results"></svg>
      <div class="playhead">
        <button id="zero" title="${tr('처음으로','Rewind')}" aria-label="${tr('처음으로','Rewind')}">${icon('restart',19)}</button>
        <button id="run">${icon('play',15)}${tr('재생','Play')}</button>
        <button id="advance">${icon('next',17)}${tr('한 걸음','Step')}</button>
        <input type="range" min="0" id="progress" aria-label="${tr('걸음 번호','Step number')}">
        <output id="counter" for="progress"></output>
      </div>
      <div id="results"></div>
      <div id="energyMeter" ${openCase===null?'hidden':''}></div>
      <p class="caption">${tr('계산점을 잇는 선은 모양을 보기 위한 것입니다. 오차는 같은 시각의 점에서 비교하세요.','Straight segments connect the computed points. Compare errors at the points for the same time.')}</p>
      <p id="warning" role="status" hidden></p>
    </div></div>
    <div class="below-graph">
    <details id="calculation"><summary>${tr('이 걸음은 어떻게 계산했나요?','How was this step calculated?')}</summary><div id="arithmetic"></div></details>
    <details id="accuracy"><summary>${tr('간격을 반으로 줄이면? · 마지막 시각 기준','Halve the step · Compare at the final time')}</summary><div id="comparison"></div></details>
    </div>
    <div class="challenge" ${openCase===null?'':'hidden'}><strong>${tr('탐구 질문','Investigate')}</strong><div>${local(m.task)}<details><summary>${tr('해설 보기','See explanation')}</summary>${local(m.answer)}</details></div></div>`;
  const cmp=$('compare');
  cmp.halt?.();
  delete cmp.dataset.state;
  mountComparison(cmp,lang==='ko',()=>compareErrors(m),([p,n])=>{
   comparisonState=cmp.dataset.state;
   pauseLab();parameter=p;step=count=n;method='both';
   if(openCase!==null){openCase=null;refreshCase()}
   setupLab();
  },comparisonState);
  comparisonState=null;
  $('compareLink').onclick=()=>cmp.showGrid();
  $('defaults').onclick=()=>resetLab(chosen);
  $('model').onchange=e=>{resetLab(e.target.value);$('model').focus({preventScroll:true})};
  $('parameter').oninput=e=>{pauseLab();parameter=+e.target.value;drawLab()};
  $('spacing').oninput=e=>{
    pauseLab();
    const n=m.intervals.at(-1-e.target.value);
    step=Math.round(step*n/count);count=n;drawLab();
  };
  if($('field')) $('field').onchange=e=>{field=e.target.checked;drawLab()};
  document.querySelectorAll('[data-method]').forEach(b=>b.onclick=()=>{method=b.dataset.method;drawLab()});
  const seek=s=>{pauseLab();step=s;drawLab()};
  $('zero').onclick=()=>seek(0);
  $('advance').onclick=()=>seek(step===count?1:step+1);
  $('progress').oninput=e=>seek(+e.target.value);
  $('plot').onclick=e=>{
    const rect=$('plot').getBoundingClientRect();
    seek(Math.max(0,Math.min(count,Math.round((e.clientX-rect.left-49)/(rect.width-22-49)*count))));
  };
  $('run').onclick=()=>{
    if(timer) return pauseLab();
    if(step===count) step=0;
    $('run').innerHTML=icon('pause',15)+tr('정지','Pause');
    drawLab();
    timer=setInterval(()=>{step++;if(step>=count)pauseLab();drawLab()},Math.min(960,Math.max(48,8000/count)));
  };
  drawLab();
}

function drawLab(){
  const m=models[chosen], h=m.end/count, t=step*h, u=m.unit?' '+m.unit:'', clock=m.clock||'t';
  const init=chosen==='pendulum'?parameter:m.initial[0];
  $('initial').textContent=`${m.v}(0) = ${init}${u}${chosen==='pendulum'?', ω(0) = 0':''}`;
  $('pval').textContent=parameter+' '+(m.punit||'');
  $('hval').textContent=number(h)+' '+m.time;
  $('spacing').setAttribute('aria-valuetext',$('hval').textContent);
  $('time').textContent=clock+' = '+number(t)+' '+m.time+(chosen==='sei'?'  (t = '+number(t*t)+')':'');
  $('progress').max=count;$('progress').value=step;$('counter').textContent=step+' / '+count;
  document.querySelectorAll('[data-method]').forEach(b=>b.setAttribute('aria-pressed',method===b.dataset.method));
  const exact=m.exact(t,parameter);
  const series=[
    {id:'euler',label:tr('오일러법','Euler'),color:'#df671e'},
    {id:'rk4',label:'RK4',color:'#008776'}
  ].filter(s=>method==='both'||method===s.id);
  for (const s of series) s.data=solve(m,parameter,count,s.id==='rk4');
  const sample=Array.from({length:321},(_,i)=>m.exact(m.end*i/320,parameter));
  const all=[...sample,...series.flatMap(s=>s.data.y.map(y=>y[0]))];
  const lo=Math.min(...all),hi=Math.max(...all), pad=(hi-lo)*.085;
  const w=$('plot').clientWidth,H=$('plot').clientHeight, left=49, right=w-22;
  const x=time=>left+(right-left)*time/m.end;
  const y=value=>H-35-(value-lo+pad)/(hi-lo+2*pad)*(H-60);
  const path=(values,dt)=>values.map((v,i)=>`${i?'L':'M'}${x(i*dt).toFixed(2)} ${y(v).toFixed(2)}`).join('');
  let svg=`<text x="6" y="15">${m.v}${m.unit?' ('+m.unit+')':''}</text><text x="${right+1}" y="${H-1}" text-anchor="end">${clock}${m.time?' ('+m.time+')':''}</text>`;
  for(let i=0;i<=4;i++){
    const tx=x(i*m.end/4),v=lo+(hi-lo)*i/4,vy=y(v);
    svg+=`<path d="M${tx} 25V${H-35}M${left} ${vy}H${right}" stroke="#dfe7f0" fill="none"/>
    <text x="${tx}" y="${H-16}" text-anchor="middle">${number(m.end*i/4)}</text>
    <text x="${left-7}" y="${vy+4}" text-anchor="end">${number(v,hi-lo<1?3:2)}</text>`;
  }
  if(field){
    for(let a=0;a<=12;a++)for(let b=0;b<=8;b++){
      const time=a*m.end/12, v=lo+(hi-lo)*b/8;
      const angle=Math.atan2(y(v+m.rate(time,[v],parameter)[0])-y(v),x(1)-x(0));
      const dx=7*Math.cos(angle),dy=7*Math.sin(angle);
      svg+=`<path d="M${x(time)-dx} ${y(v)-dy}l${2*dx} ${2*dy}" stroke="#8fa7c4" stroke-width="1.4"/>`;
    }
  }
  svg+=`<path d="M${left} 22V${H-35}H${right}" stroke="#a8b8cb" fill="none"/>
    <path d="${path(sample,m.end/320)}" fill="none" stroke="#2558d6" stroke-width="2.6"/>
    <path d="M${x(t)} 25V${H-35}" stroke="#657b97" stroke-width="1.4" stroke-dasharray="4 4"/>
    <circle cx="${x(t)}" cy="${y(exact)}" r="6" fill="white" stroke="#2558d6" stroke-width="2.5"/>`;
  for(const {id,color,data} of series){
    const values=data.y.slice(0,step+1).map(z=>z[0]);
    svg+=`<path d="${path(values,h)}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round" stroke-dasharray="${id==='rk4'?'6 5':'none'}"/>`;
    values.forEach((v,i)=>{
      if(i!==step && count>48) return;
      const radius=i===step?4.8:3.6;
      svg+=id==='rk4'?`<rect x="${x(i*h)-radius+1}" y="${y(v)-radius+1}" width="${2*radius-2}" height="${2*radius-2}" fill="${color}"/>`:
        `<circle cx="${x(i*h)}" cy="${y(v)}" r="${radius}" fill="white" stroke="${color}" stroke-width="2.4"/>`;
    });
  }
  $('plot').setAttribute('viewBox',`0 0 ${w} ${H}`);
  $('plot').innerHTML=svg;
  $('results').innerHTML=`<div><span class="legend exact">${tr('정확해','Exact')}</span><b>${number(exact,7)}${u}</b><small>${tr('모형의 기준값','Model reference')}</small></div>`+
    series.map(({label,id,data})=>`<div><span class="legend ${id}">${label}</span><b>${number(data.y[step][0],7)}${u}</b>
    <small>${tr('절대오차','Abs. error')} ${errorText(Math.abs(data.y[step][0]-exact))}${u}</small></div>`).join('');
  if(openCase!==null){
    const reference=chosen==='pendulum'?[exact,-2*parameter*Math.sin(2*t)]:[exact];
    const samples=[[tr('정확해','Exact'),reference],...series.map(s=>[s.label,s.data.y[step]])];
    $('energyMeter').innerHTML=samples.map(([label,[value,w]])=>{
      let result;
      if(chosen==='rc')result=value>=4?tr('4 V 이상','At least 4 V'):tr('4 V 미만','Below 4 V');
      if(chosen==='wind')result='E = '+number(25*value**2,4)+' J';
      if(chosen==='pendulum'){
        const energy=(w*w+4*value*value)/2;
        result=`ω = ${number(w,6)} rad/s · E = ${number(energy)} J · E/E₀ ≈ ${number(energy/(2*parameter**2),3)}`;
      }
      return `<div><b>${label}</b>　${result}</div>`;
    }).join('');
  }
  const bounds={rc:[0,5,'0–5 V'],cooling:[20,60,'20–60 °C'],sei:[0,1,'0–1'],building:[16,32,'16–32 °C'],pendulum:[-parameter,parameter,'±'+parameter+' rad']};
  const range=bounds[chosen];
  const warning=$('warning');
  warning.hidden=true;
  if(range){
    const [min,max,limit]=range;
    const outside=series.find(s=>s.data.y.slice(0,step+1).some(([v])=>v<min-1e-10 || v>max+1e-10));
    if(outside){
      warning.textContent=tr(`${outside.label} 계산값이 모형의 범위(${limit})를 벗어났어요. 수치 오차가 원인입니다. h를 줄이거나 방법을 바꿔 보세요.`,`${outside.label} has gone outside the model range (${limit}) because of numerical error. Reduce h or change the method.`);
      warning.hidden=false;
    }
  }
  const fmt=v=>v.length===1?number(v[0],7):'('+v.map(x=>number(x,6)).join(', ')+')';
  $('arithmetic').innerHTML=(chosen==='pendulum'?tr('<p>괄호 안의 상태는 (각도 θ, 각속도 ω), 기울기는 (각속도, 각가속도) 순서입니다.</p>','<p>The state is (angle θ, angular velocity ω). Its slope is (angular velocity, angular acceleration).</p>'):'')+(step?series.map(({label,data,id})=>{
    const {stages,slope}=data.steps[step-1];
    return `<b>${label} · ${clock} = ${number(t-h)} → ${number(t)}</b>
      <p>${stages.map((v,i)=>'k'+(i+1)+' = '+fmt(v)).join(', &nbsp; ')}</p>
      ${id==='rk4'?`<p>(k1 + 2k2 + 2k3 + k4) / 6 ≈ ${fmt(slope)}</p>`:''}
      <p>${fmt(data.y[step-1])} + ${number(h)} × ${slope.length===1 && slope[0]<0?'('+fmt(slope)+')':fmt(slope)} ≈ ${fmt(data.y[step])}</p>`;
  }).join(''):tr('한 걸음 버튼을 눌러 보세요.','Press Step to see the calculation.'))+
    `<p>${tr('모형의 정확해','Exact solution')}<br>${m.solution}</p>`;
  const last=m.exact(m.end,parameter);
  $('comparison').innerHTML=`<p>${tr('마지막 시각','Endpoint')} ${clock} = ${m.end} ${m.time} · ${tr('절대오차 = |수치해 − 정확해|','Absolute error = |estimate − exact|')}${u?' ('+m.unit+')':''}</p>
    <table><thead><tr><th>h</th><th>${tr('오일러법','Euler')}</th><th>RK4</th></tr></thead>
    <tbody>${[count,count*2,count*4].map(n=>`<tr><td>${number(m.end/n,7)}</td>${[false,true].map(rk=>`<td>${errorText(Math.abs(solve(m,parameter,n,rk).y[n][0]-last))}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <p>${tr('한 걸음에서 기울기를 오일러법은 한 번, RK4는 네 번 구합니다. 간격을 반으로 줄이면 같은 시간까지 걸음 수가 두 배가 됩니다.','Euler evaluates one slope per step and RK4 evaluates four. Halving h doubles the steps to the same endpoint.')}</p>
    <p>${tr('매끄러운 해에서 h가 충분히 작으면 보통 h를 반으로 줄일 때 오일러법의 오차는 약 1/2, RK4의 오차는 약 1/16이 됩니다. 간격이 크거나 반올림 오차가 두드러지면 이 비율이 달라집니다.','For smooth solutions and small enough h, halving h typically reduces Euler error to about 1/2 and RK4 error to about 1/16. Large steps or rounding effects can change these ratios.')}</p>`;
}
