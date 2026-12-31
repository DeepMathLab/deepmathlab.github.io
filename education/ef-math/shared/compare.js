// Rows are ordered by the first parameter, then the second. Never read numbers back from the DOM.
function comparisonGrid(lesson,start,course,topic){
 const axes=lesson.params.map(([name,low,high,h,,unit])=>({
  label:name+(unit?' ('+unit+')':''),values:Array.from({length:1+Math.round((high-low)/h)},(_,i)=>+(low+h*i).toFixed(8))
 }));
 // These angle grids include mathematical zeros such as cos(π/2). Keep small residuals in other lessons.
 const trig={2:[1,2,3],4:[1],10:[7],13:[2,5],20:[38]};
 const clean=rows=>trig[course]?.includes(topic)?rows.map(r=>r.map(v=>Math.abs(v)<1e-14?0:v)):rows;
 if(lesson.grid){
  const notice=course===19&&topic===10?t('이 예에서 두 번 반복한 공액기울기법의 잔차는 정확한 산술로 0입니다. 약 10⁻¹⁴%의 차이는 반올림의 영향입니다.','After two conjugate gradient steps this example has zero residual in exact arithmetic. Differences near 10⁻¹⁴% reflect roundoff.'):'';
  return {...lesson.grid,rows:clean(lesson.grid.rows),axes,start,notice};
 }
 const {raw,readings}=lesson.graph(...start);
 const names=[],units=[];
 readings.forEach(([name,text],i)=>{
  const u=(String(text).match(/[a-zA-ZµΩ°%가-힣][a-zA-Z0-9µΩ°⁻¹²³/%·가-힣ε]*$/u)||[''])[0];
  for(const axis of Array.isArray(raw[i])?[' x',' y']:['']){
   names.push(name+axis+(u?' ('+u+')':''));
   units.push(u);
  }
 });
 const rows=[];
 for(const x of axes[0].values)for(const y of axes[1]?.values||[null])rows.push(lesson.graph(x,y).raw.flat());
 return {axes,rows:clean(rows),names,units,start};
}

function mountComparison(host,ko,source,apply,restore){
 const t=(a,b)=>ko?a:b;
 host.innerHTML=`<details><summary>${t('조건 비교와 목표 찾기','Compare conditions & find a target')} <small>${t('열어 보기','Explore')} ↗</small></summary><div class="cmp"></div></details>`;
 const fold=host.firstChild,body=fold.lastChild;
 const open=()=>{
  fold.open=true;
  if(!body.childElementCount)build();
 };
 host.showGrid=open;
 fold.ontoggle=()=>{if(fold.open)open();else host.halt?.()};
 if(location.hash==='#compare'||restore)open();
 function build(){
  const {axes,names,rows,units,start,title,notice}=source(),q=s=>body.querySelector(s);
  const [X,Y]=axes,n=X.values.length,m=Y?Y.values.length:1;
  const startAt=axes.map((a,i)=>a.values.indexOf(start[i]));
  const enabled=names.map((_,i)=>i).filter(i=>rows.some(row=>+row[i].toPrecision(7)!==+rows[0][i].toPrecision(7)));
  const saved=(restore||'').split(',').map(Number);
  const valid=p=>p.length===axes.length&&p.every((v,i)=>Number.isInteger(v)&&v>=0&&v<axes[i].values.length);
  const pick=saved.slice(3,3+axes.length),pin=saved.slice(3+axes.length);
  let b=valid(pick)?pick:startAt.slice(),a=valid(pin)?pin:startAt.slice();
  let col=enabled.includes(saved[0])?saved[0]:enabled[0],mode=[0,1,2].includes(saved[1])?saved[1]:0;
  let serial=Number.isSafeInteger(saved[2])&&saved[2]>=0?saved[2]:0,values,unique,min,max,target,timer;
  const format=x=>String(+x.toPrecision(7)).replace(/-/g,'−');
  const at=p=>p[0]*m+(p[1]||0);
  const point=i=>Y?[Math.floor(i/m),i%m]:[i];
  const settings=p=>p.map((k,i)=>axes[i].values[k]);
  const options=items=>items.map((s,i)=>`<option value="${i}">${s}</option>`).join('');
  body.innerHTML=`<div class="cmpPlot">
   <strong>${title||t('가능한 입력 조합','Input combinations')} · ${rows.length}</strong>
   <p>${notice||''} ${t('점이나 칸을 선택하거나 입력 슬라이더를 움직여 B를 바꾸세요. A는 비교 기준입니다.','Pick a point or cell, or adjust the inputs to move B. A is your reference.')}</p>
   <label>${t('관찰할 값','Measure')}<select class="cmpMetric">${enabled.map(i=>`<option value="${i}">${names[i]}</option>`).join('')}</select></label>
   <div class="cmpScale"><span></span><i></i><span></span></div>
   ${Y?`<div>↑ ${Y.label} · ${Y.values[0]} → ${Y.values.at(-1)}</div>`:''}
   <canvas width="1080" height="410" tabindex="0" role="img"></canvas>
   <div class="cmpScale"><span>${X.values[0]}</span><b>${X.label} →</b><span>${X.values.at(-1)}</span></div>
   <p>${t('표시한 입력에서만 비교합니다. 결과는 유효 숫자 최대 7자리로 표시하고 같은 표시값은 모두 인정합니다.','Only the listed settings are compared. Equal readings at up to seven significant figures count as a match.')}</p>
  </div><div class="cmpSteps">
   <div class="cmpRead"><div></div><div></div></div>
   <p class="cmpChange"></p>
   ${axes.map(({label,values},i)=>`<label>${label}<output></output><input aria-label="${label}" type="range" min="0" max="${values.length-1}" step="1"></label>`).join('')}
   <div class="cmpTools"><button class="cmpPin">${t('B를 A로 저장','Pin B as A')}</button><button class="cmpApply">${t('B로 본 실험 열기','Apply B to lesson')} ↑</button><button class="cmpReset">${t('초기화','Reset')}</button></div>
   <div class="cmpTools">${axes.map((axis,i)=>`<button data-axis="${i}">▶ ${axis.label}</button>`).join('')}</div>
   <div class="cmpGoal"><label>${t('도전','Challenge')}<select>${options([t('목표 맞히기','Match a value'),t('최댓값 찾기','Maximize'),t('최솟값 찾기','Minimize')])}</select></label>
    <strong></strong><div role="status"></div>
    <div class="cmpTools"><button class="cmpNext">${t('다른 목표','New target')}</button><button class="cmpHint">${t('답 하나 보기','Show a solution')}</button></div>
   </div>
  </div>`;
  const canvas=q('canvas'),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  const sliders=[...body.querySelectorAll('input')],play=[...body.querySelectorAll('[data-axis]')];
  const toX=i=>(i+.5)*w/n;
  const toY=j=>h-(j+.5)*h/m;
  const yVal=z=>h-26-(z-min)/(max-min)*(h-52);
  const base=document.createElement('canvas');
  base.width=w;base.height=h;
  const bg=base.getContext('2d');
  function paint(){
   bg.fillStyle='#eff4fb';bg.fillRect(0,0,w,h);
   values.forEach((v,i)=>{
    const [x,y]=point(i),k=(v-min)/(max-min);
    if(Y){
     bg.fillStyle=`rgb(${228-213*k},${243-142*k},${254-114*k})`;
     bg.fillRect(Math.floor(x*w/n),Math.floor(h-(y+1)*h/m),Math.ceil(w/n)+1,Math.ceil(h/m)+1);
    }else{
     const u=toX(x),p=yVal(v);
     bg.fillStyle='#82b9d4';bg.fillRect(u-1,p,2,h-p);
     bg.fillStyle='#1555b4';bg.beginPath();bg.arc(u,p,n<90?7:3,0,Math.PI*2);bg.fill();
    }
   });
  }
  function draw(){
   ctx.drawImage(base,0,0);
   [a,b].forEach((p,i)=>{
    const x=Math.max(15,Math.min(w-15,toX(p[0]))),y=Y?toY(p[1]):yVal(values[at(p)]);
    const color=i?'#b54510':'#112948';
    ctx.fillStyle=color;ctx.strokeStyle='white';ctx.lineWidth=5;
    ctx.beginPath();ctx.arc(x,y,i?11:18,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.font='bold 28px sans-serif';ctx.textAlign='center';ctx.fillStyle=color;
    const tx=Math.max(18,Math.min(w-18,x+(i?24:-24))),ty=y<52?y+43:y-21;
    ctx.strokeText(i?'B':'A',tx,ty);ctx.fillText(i?'B':'A',tx,ty);
    q('.cmpRead').children[i].innerHTML=`<b>${i?'B':'A'} · ${format(values[at(p)])} ${units[col]}</b><br>${settings(p).map((v,j)=>axes[j].label+' = '+v).join('<br>')}`;
   });
   sliders.forEach((s,i)=>{
    s.value=b[i];s.previousElementSibling.value=settings(b)[i];s.setAttribute('aria-valuetext',settings(b)[i]);
   });
   const delta=values[at(b)]-values[at(a)],unit=units[col]==='%'?t('%p','pp'):units[col];
   q('.cmpChange').textContent=`B − A ≈ ${format(delta)} ${unit}`;
   canvas.setAttribute('aria-label',names[col]+' · A '+format(values[at(a)])+' · B '+format(values[at(b)])+' · '+t('방향키로 이동','Use arrows to move'));
   q('.cmpGoal [role=status]').textContent=values[at(b)]===target?t('맞았습니다. 이 조건을 A로 저장해 보세요.','Match! Try pinning this as A.'):values[at(b)]<target?t('B의 결과를 더 키워 보세요.','Look for a higher B value.'):t('B의 결과를 더 줄여 보세요.','Look for a lower B value.');
   host.dataset.state=[col,mode,serial,...b,...a].join(',');
  }
  function challenge(){
   q('.cmpGoal select').value=mode;
   q('.cmpNext').hidden=!!mode;
   target=mode===1?max:mode===2?min:unique[(Math.floor(unique.length*.67)+serial)%unique.length];
   q('.cmpGoal strong').textContent=names[col]+' '+(mode===0?'= '+format(target):mode===1?'↑':'↓');
   draw();
  }
  function measure(){
   q('.cmpMetric').value=col;
   values=rows.map(r=>+r[col].toPrecision(7));
   unique=Array.from(new Set(values)).sort((x,y)=>x-y);
   min=unique[0];max=unique.at(-1);
   q('.cmpScale span').textContent=format(min);
   q('.cmpScale span:last-child').textContent=format(max);
   q('.cmpScale i').hidden=!Y;
   paint();challenge();
  }
  function stop(){
   clearInterval(timer);timer=null;
   play.forEach((el,i)=>el.textContent='▶ '+axes[i].label);
  }
  host.halt=stop;
  q('.cmpMetric').onchange=e=>{stop();col=+e.target.value;serial=0;measure()};
  q('.cmpGoal select').onchange=e=>{stop();mode=+e.target.value;challenge()};
  q('.cmpPin').onclick=()=>{stop();a=b.slice();draw()};
  q('.cmpReset').onclick=()=>{stop();a=startAt.slice();b=startAt.slice();serial=mode=0;col=enabled[0];measure()};
  q('.cmpHint').onclick=()=>{stop();b=point(values.indexOf(target));draw()};
  q('.cmpNext').onclick=()=>{stop();serial++;challenge()};
  q('.cmpApply').onclick=()=>{
   stop();apply(settings(b));
   const lesson=document.getElementById('experiment');
   lesson.tabIndex=-1;lesson.focus({preventScroll:true});lesson.scrollIntoView();
  };
  sliders.forEach((s,i)=>s.oninput=()=>{stop();b[i]=+s.value;draw()});
  play.forEach((el,i)=>el.onclick=()=>{
   const running=timer;stop();
   if(running&&running===el._timer)return;
   const length=axes[i].values.length;
   b[i]=0;draw();
   el.textContent=t('Ⅱ 일시정지','Ⅱ Pause');
   el._timer=timer=setInterval(()=>{
    if(!host.isConnected)return stop();
    b[i]++;draw();if(b[i]===length-1)stop();
   },Math.min(850,Math.max(35,5500/length)));
  });
  canvas.onpointerdown=e=>{
   stop();const rect=canvas.getBoundingClientRect();
   const index=(v,n)=>Math.max(0,Math.min(n-1,Math.floor(n*v)));
   b[0]=index((e.clientX-rect.left)/rect.width,n);
   if(Y)b[1]=index((rect.bottom-e.clientY)/rect.height,m);
   draw();
  };
  canvas.onkeydown=e=>{
   const k=['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].indexOf(e.key);
   if(k<0||k>1&&!Y)return;
   stop();e.preventDefault();
   const i=k>1?1:0;
   b[i]=Math.min(axes[i].values.length-1,Math.max(0,b[i]+(k%2?1:-1)));draw();
  };
  measure();
 }
}
