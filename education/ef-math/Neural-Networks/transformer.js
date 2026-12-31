// One causal decoder block. Two 4-dimensional heads share an 8-dimensional residual stream.
(()=>{
 const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0);
 const add=(a,b)=>a.map((v,i)=>v+b[i]);
 const mul=(x,W)=>W[0].map((_,j)=>x.reduce((s,v,i)=>s+v*W[i][j],0));
 const sum=x=>x.reduce((s,v)=>s+v,0);
 function norm(x){
  const mean=sum(x)/x.length,centered=x.map(v=>v-mean);
  const sigma=Math.sqrt(dot(centered,centered)/x.length+1e-5);
  return centered.map(v=>v/sigma);
 }
 function softmax(x){
  const m=Math.max(...x),e=x.map(v=>Math.exp(v-m)),s=sum(e);
  return e.map(v=>v/s);
 }
 // Signed int8 row-major matrices, one symmetric scale per tensor. No network calls.
 function unpack([scale,code],width){
  const values=Array.from(atob(code),c=>((c.charCodeAt(0)<<24)>>24)*scale);
  return Array.from({length:values.length/width},(_,i)=>values.slice(i*width,(i+1)*width));
 }
 function forward(ids,[E,P,QKV,O,A,B,U]){
  const x=ids.map((id,i)=>add(E[id]||Array(8).fill(0),P[i]));
  const projected=x.map(v=>mul(v,QKV));
  const heads=[0,1].map(h=>{
   const [q,k,v]=[0,8,16].map(start=>projected.map(row=>row.slice(start+4*h,start+4*h+4)));
   const score=q.map(query=>k.map(key=>dot(query,key)/2));
   const a=score.map((row,i)=>softmax(row.map((s,j)=>j>i?-Infinity:s)));
   return {q,k,v,score,a,context:a.map(row=>mul(row,v))};
  });
  const rows=x.map((input,i)=>{
   const mix=mul([...heads[0].context[i],...heads[1].context[i]],O);
   const n=norm(add(input,mix)),hidden=mul(n,A).map(v=>Math.max(v,0));
   const ff=mul(hidden,B),z=norm(add(n,ff));
   return {input,mix,n,hidden,ff,z,logits:mul(z,U)};
  });
  return {heads,rows};
 }
 function distribution(logits,T,method,k,p){
  const probs=softmax(logits.map(x=>x/T));
  const sorted=probs.map((raw,id)=>({id,raw})).sort((a,b)=>b.raw-a.raw);
  let mass=0,count=0;
  for(const item of sorted){
   if(method==='k'?count>=k:p<1&&mass>=p)break;
   mass+=item.raw;
   count++;
  }
  sorted.forEach((item,i)=>item.prob=i<count?item.raw/mass:0);
  return {sorted,count,mass};
 }
 const pct=p=>p>0&&p<.0005?'&lt;0.1%':(100*p).toFixed(1)+'%';
 const num=v=>v.toFixed(2).replace('-','−');
 const vec=v=>'['+v.map(num).join(', ')+']';
 const word=s=>s==='ac'?'AC':s;
 const tokenize=s=>s.normalize('NFC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+|[^\s]/gu)||[];
 const strip=v=>'<span class="tf-strip" aria-hidden="true">'+v.map(x=>`<i style="background:${x<0?'#7656b8':'#00786b'};opacity:${Math.min(1,.11+.63*Math.abs(x))}" title="${num(x)}"></i>`).join('')+'</span>';
 window.mountTransformer=(host,ko)=>{
  const t=(a,b)=>ko?a:b,el=id=>host.querySelector('#tf-'+id);
  const {examples,weights}=ko?KO:EN;
  const sentences=examples.flatMap(([,q,answers])=>answers.split('|').map(a=>q+' '+a+'.'));
  const vocab=[...new Set(sentences.flatMap(tokenize))];
  const W=weights.map((w,i)=>unpack(w,[8,8,24,8,16,8,vocab.length][i]));
  const params=new URL(location.href).searchParams;
  const choice=examples[+params.get('example')-1]?+params.get('example')-1:0;
  let head=params.get('head')==='2'?1:0,model,tokens,ids,i,j,dist;
  const stage=(n,title)=>`<h2><b>0${n}</b>${title}</h2>`;
  const control=(name,label,min,max,step,initial)=>`<label for="tf-${name}">${label}<output id="tf-${name}-val"></output></label><input type="range" id="tf-${name}" min="${min}" max="${max}" step="${step}" value="${initial}">`;
  host.innerHTML=`
   <div class="tf-title"><div><div class="tf-over">TRANSFORMER · ${t('언어 모델 실험실','LANGUAGE MODEL LAB')}</div>
   <h1>${t('다음 토큰은 어떻게 정해질까?','How does a Transformer predict the next token?')}</h1></div>
   <a href="#tf-about">${t('모형과 학습 자료','Model & training data')} ↓</a></div>
   <p class="tf-intro">${t('이 작은 모델은 공학 문장 49개를 학습했습니다. 단어와 문장 부호를 토큰으로 읽습니다. 예문 1과 2에서 ‘빛을 받아’ 뒤의 후보가 어떻게 달라질까요?','This tiny model learned from 49 engineering sentences. It reads words and punctuation as tokens. Compare examples 1 and 2. Which token follows “convert sunlight into” each time?')}</p>
   <div class="tf-prompt">
    <select id="tf-example" aria-label="${t('예문 선택','Choose a prompt')}">${examples.map(([name],n)=>`<option value="${n+1}">${String(n+1).padStart(2,'0')} · ${name}</option>`).join('')}<option value="0" disabled>${t('직접 입력','Custom text')}</option></select>
    <input id="tf-input" aria-label="${t('문장 입력','Edit input text')}" placeholder="${t('문장을 입력하세요','Enter a prompt')}" autocomplete="off" spellcheck="false">
    <button class="tf-go" id="tf-generate">${t('한 토큰 생성','Generate a token')} <span aria-hidden="true">→</span></button>
    <button class="tf-back" id="tf-reset">↺ ${t('초기화','Reset')}</button>
   </div>
   <p class="tf-switch">${t('언어를 바꾸면 같은 번호의 새 예문을 엽니다. 직접 입력하거나 생성한 문장은 초기화됩니다.','Switching languages opens the matching preset and clears typed or generated text.')}</p>
   <p id="tf-notice" role="status"></p>
   <div id="tf-dashboard">
    <div id="tf-tokens"></div>
    <div class="tf-lab">
     <div class="tf-block">
      <div class="tf-upper">
       <div class="tf-source">${stage(1,t('단어와 위치','Word & position'))}
        <p>${t('단어를 나타내는 숫자 8개에 위치의 숫자 8개를 각각 더합니다. 토큰을 눌러 연결을 확인하세요.','Add eight position numbers to the eight numbers for each word. Pick a token to trace what it reads.')}</p>
        <div id="tf-wires"></div>
        <div class="tf-legend"><span><i></i>${t('음수','Negative')}</span><span><i></i>${t('양수','Positive')}</span><span>${t('선 굵기 = 주의 가중치','Thicker line = more weight')}</span></div>
       </div>
       <div class="tf-attention">
        <div class="tf-head">${stage(2,t('어텐션','Attention'))}
         <div class="tf-toggle" id="tf-heads"><button data-head="0">${t('헤드','Head')} 1</button><button data-head="1">${t('헤드','Head')} 2</button></div>
        </div>
        <p>${t('행은 질문하는 위치, 열은 참조할 위치입니다. 한 칸을 누르면 아래에서 계산을 볼 수 있습니다.','Each row asks a question. Each column offers information. Pick a cell to see the calculation below.')}</p>
        <div id="tf-map"></div>
        <div class="tf-legend"><span>0% <em></em> 100%</span><span>× ${t('미래 차단','Future masked')}</span><span>${t('반올림 전 합 100%','100% before rounding')}</span></div>
       </div>
      </div>
      <div id="tf-detail" aria-live="polite"></div>
      <div class="tf-flow">${stage(3,t('두 헤드의 결과 합치기','Combining both heads'))}
       <div id="tf-stages"></div>
       <p>${t('두 결과를 이어 붙여 변환합니다. 각 단계에서 이전 벡터를 다시 더하고 값의 크기를 조정합니다. FFN은 각 위치를 따로 처리하는 작은 신경망입니다.','Join and project the two results. Each stage adds back its input and normalizes the sum. The feedforward network (FFN) processes each position separately.')}</p>
      </div>
     </div>
     <aside class="tf-predict">${stage(4,t('다음 토큰','Next token'))}
      <p id="tf-context"></p>
      <div id="tf-bars"></div>
      <div id="tf-count"></div>
      <div class="tf-settings">
       ${control('temp',t('온도','Temperature'),'0.2',2,.1,1)}
       <p>${t('낮추면 상위 후보에 확률이 더 모입니다.','Lower values favor the leading candidates.')}</p>
       <div class="tf-toggle" id="tf-modes"><button data-mode="k">Top-k</button><button data-mode="p">Top-p</button></div>
       <div id="tf-k-box">${control('k',t('남길 후보 수','Candidates to keep'),1,vocab.length,1,5)}
        <p>${t('확률이 높은 순으로 k개만 남깁니다. 1이면 항상 첫 후보를 뽑습니다.','Keep the first k candidates. Set k to 1 to always pick the leader.')}</p></div>
       <div id="tf-p-box">${control('p',t('누적 확률 기준','Cumulative cutoff'),.05,1,.01,.9)}
        <p>${t('상위 후보부터 확률을 더해 p 이상이 되는 순간까지 남깁니다.','Keep the shortest leading list whose probabilities add up to at least p.')}</p></div>
      </div>
     </aside>
    </div>
    <details id="tf-math"><summary>${t('계산 따라가기 · 임베딩에서 출력 확률까지','Follow the math from embedding to probability')}</summary><div id="tf-formulas"></div></details>
   </div>
   <details id="tf-about"><summary>${t('모형의 범위와 학습 문장 49개','Model limits and all 49 training sentences')}</summary>
    <div class="tf-copy">
     <p>${t(`이 실습은 대규모 사전 학습 모델과 달리 언어별로 공학 문장 49개만 학습했습니다. 어휘는 ${vocab.length}개이고 한 번에 최근 9개 토큰을 봅니다. 소문자로 바꾼 뒤 글자·숫자가 이어지는 부분과 문장 부호를 분리합니다. 모르는 토큰은 ?로 표시하고 단어 벡터를 0으로 둡니다. 학습 예문에서도 틀릴 수 있습니다. 생성 확률로 공학적 사실을 판단하지 마세요.`,`This teaching model trained on just 49 engineering sentences per language. It is much smaller than a pretrained LLM. It knows ${vocab.length} tokens and sees the last nine. It lowercases the text and separates runs of letters and digits from punctuation. Unknown tokens appear as ? with zero word vectors. Even familiar prompts can produce errors. Generation probabilities do not verify engineering facts.`)}</p>
     <p>${t('위치별 다음 토큰의 평균 교차 엔트로피를 줄이도록 Adam으로 전체 문장을 150회 학습했습니다. 반복 문장도 빈도에 포함합니다. 저장된 8비트 가중치를 복원해 브라우저에서 계산합니다. 헤드 선택은 관찰할 부분만 바꾸며 최종 예측은 두 헤드를 모두 씁니다.','Training used 150 full-batch Adam updates on mean next-token cross-entropy. Repeated sentences count toward frequency. The browser decodes the stored 8-bit weights and runs the model locally. Choosing a head changes the view. Both heads always contribute to prediction.')}</p>
     <ol>${sentences.map(s=>`<li>${s.replace(/\bac\b/g,'AC')}</li>`).join('')}</ol>
    </div>
   </details>`;
  const input=el('input'),preset=el('example');
  let method=params.get('sample')==='p'?'p':'k',example=choice;
  for(const k of ['temp','k','p'])if(params.has(k))el(k).value=params.get(k);
  function sync(){
   const url=new URL(location.href);
   const values={example:example+1,head:head+1,sample:method,temp:el('temp').value,k:el('k').value,p:el('p').value};
   for(const [key,v] of Object.entries(values))url.searchParams.set(key,v);
   if(url.href!==location.href)history.replaceState(history.state,'',url);
  }
  function read(note=''){
   const all=tokenize(input.value);
   const end=all.at(-1)==='.';
   if(end)all.pop();
   tokens=all.slice(-9);
   ids=tokens.map(s=>vocab.indexOf(s));
   preset.value=examples.findIndex(([,q])=>q===input.value)+1;
   el('notice').textContent=[
    note,!tokens.length?t('문장을 입력하거나 예문을 선택하세요.','Enter text or choose an example.'):'',
    all.length>9?t('최근 9개 토큰만 사용합니다.','Only the last nine tokens are used.'):'',
    ids.includes(-1)?t('?는 학습 어휘에 없는 토큰입니다. 위치 정보만 사용합니다.','? marks unknown tokens. Only their position is used.'):'',
    end&&tokens.length?t('마침표에서 생성을 마칩니다. 마침표 직전의 예측을 표시합니다.','Generation stops at a period. The display shows the prediction just before it.'):''
   ].filter(Boolean).join(' ');
   el('generate').disabled=end||!tokens.length;
   el('dashboard').hidden=!tokens.length;
   if(!tokens.length)return;
   model=forward(ids,W);
   i=ids.length-1;
   j=strongest();
   inspect();
   predict();
  }
  function strongest(){
   const a=model.heads[head].a[i];
   return a.indexOf(Math.max(...a));
  }
  const label=n=>word(vocab[ids[n]]||'?');
  function inspect(){
   const h=model.heads[head],a=h.a[i],r=model.rows[i],N=ids.length,masked=j>i;
   el('heads').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.head===head));
   el('tokens').innerHTML=ids.map((_,n)=>`<button data-pos="${n}" aria-pressed="${n===i}"><small>${n+1}</small> ${label(n)}</button>`).join('')+'<span id="tf-leading"></span>';
   const height=Math.max(155,29*N),y=n=>height*(n+.5)/N;
   el('wires').innerHTML=`<div class="tf-lines" style="height:${height}px">
    <div>${model.rows.map(({input},n)=>`<button data-pos="${n}" aria-pressed="${n===i}"><small>${n+1}</small><span>${label(n)}</span>${strip(input)}</button>`).join('')}</div>
    <svg viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true">
     ${a.map((v,n)=>v?`<path d="M0 ${y(n)} C55 ${y(n)},45 ${height/2},100 ${height/2}" fill="none" stroke="${n===j?'#00786b':'#1555c4'}" stroke-opacity="${.38+v*.62}" stroke-width="${.85+13*v}"/>`:'').join('')}
    </svg><strong>Q${i+1}</strong></div>`;
   el('map').style.setProperty('--n',N);
   el('map').innerHTML='<b>%</b>'+ids.map((_,n)=>`<b class="${n===j?'tf-mark':''}">${n+1}</b>`).join('')+h.a.map((row,q)=>`<b class="${q===i?'tf-mark':''}">${q+1}</b>`+row.map((v,k)=>{
    const desc=`Q${q+1} ${label(q)} · K${k+1} ${label(k)} · ${k>q?t('차단','Masked'):(100*v).toFixed(3)+'%'}`;
    return `<button data-row="${q}" data-col="${k}" data-weight="${v}" aria-pressed="${q===i&&k===j}" aria-label="${desc}" title="${desc}" style="--shade:${Math.sqrt(v)*100}%;color:${v>.49?'white':'#00132d'}" class="${k>q?'tf-mask':''}">${k>q?'×':v<.005?'&lt;1':v>.995&&v<1?'&gt;99':Math.round(v*100)}</button>`;
   }).join('')).join('');
   el('detail').innerHTML=`<div class="tf-qkv">${[
    ['Q',t('질문','Query'),i,h.q[i]],['K',t('단서','Key'),j,h.k[j]],['V',t('내용','Value'),j,h.v[j]]
   ].map(([tag,name,n,v])=>`<div><b>${tag}${n+1}</b> ${name} · ${label(n)}<div>${v.map(x=>`<span>${num(x)}</span>`).join('')}</div></div>`).join('')}</div>
    <p>${masked?t('아직 읽지 않은 위치입니다. 이 칸의 가중치는 0이어서 V도 전달되지 않습니다.','That position is in the future. Its weight is zero, so none of its value passes through.'):t(`Q와 K를 비교해 얻은 점수 ${num(h.score[i][j])}를 같은 행의 점수들과 함께 가중치로 바꿉니다. 이 칸에서는 V의 <strong>${pct(a[j])}</strong>를 가져옵니다.`,`Compare Q with K to get a score of ${num(h.score[i][j])}. Convert the row of scores to weights. This cell contributes <strong>${pct(a[j])}</strong> of its V vector.`)}</p>`;
   const stageRow=(name,v)=>`<div>${strip(v)}<span>${name}</span></div>`;
   el('stages').innerHTML=[stageRow(t('헤드 1과 2','Heads 1 & 2'),model.heads.flatMap(x=>x.context[i])),stageRow(t('투영','Project'),r.mix),stageRow(t('더하기 · 정규화','Add & norm'),r.n),stageRow('FFN',r.ff),stageRow(t('더하기 · 정규화','Add & norm'),r.z)].join('<small>→</small>');
  }
  function leading(){
   const first=dist.sorted[0];
   el('leading').innerHTML=`→ <b>${word(vocab[first.id])}</b> ${pct(first.prob)}`;
  }
  function predict(){
   const T=+el('temp').value,k=+el('k').value,p=+el('p').value;
   dist=distribution(model.rows.at(-1).logits,T,method,k,p);
   el('modes').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===method));
   el('k-box').hidden=method!=='k';el('p-box').hidden=method!=='p';
   el('temp-val').textContent=T.toFixed(1);
   el('k-val').textContent=k;
   el('p-val').textContent=p.toFixed(2);
   el('context').textContent=t(`마지막 토큰(${ids.length}번) 뒤에 올 후보입니다. 상위 5개 후보의 확률을 필터 적용 전 → 후로 표시합니다.`,`The last position (${ids.length}) predicts the next token. Top five probabilities before → after filtering.`);
   el('bars').innerHTML=dist.sorted.slice(0,5).map(({id,raw,prob})=>`<div class="${prob?'':'tf-cut'}" data-id="${id}" data-prob="${prob}" data-raw="${raw}"><div><b>${word(vocab[id])}</b><span>${pct(raw)} → <strong>${pct(prob)}</strong></span></div><div class="tf-bar"><i style="width:${100*prob}%"></i></div></div>`).join('');
   el('count').innerHTML=t(`후보 <b>${dist.count} / ${vocab.length}</b>개 · 남긴 확률 ${pct(dist.mass)}`,`Kept <b>${dist.count} of ${vocab.length}</b> · mass ${pct(dist.mass)}`);
   leading();formulas();
  }
  function formulas(){
   const h=model.heads[head],r=model.rows[i],first=dist.sorted[0],last=model.rows.at(-1);
   const eq=(s,v)=>`<div class="tf-eq">${s} ${v?vec(v):''}</div>`;
   el('formulas').innerHTML=`<div>
    <h3>1 · ${label(i)} (${i+1})</h3>
    <p>${t('입력의 각 행은 학습된 단어 벡터와 위치 벡터의 합입니다. 표시값은 반올림했습니다.','Each input row adds learned word and position vectors. Displayed values are rounded.')}</p>
    ${eq('E =',W[0][ids[i]]||Array(8).fill(0))}${eq('P =',W[1][i])}${eq('X = E + P =',r.input)}
    <h3>2 · ${t('헤드','Head')} ${head+1}</h3>
    <p>${t('각 헤드의 8×4 행렬 세 개로 Q, K, V를 구합니다. 내적을 차원 4의 제곱근으로 나눕니다. 미래 점수는 −∞로 바꾼 뒤 행별 소프트맥스를 적용합니다.','Three 8×4 matrices per head produce Q, K and V. Divide the dot product by the square root of dimension four. Replace future scores with −∞ before applying softmax to each row.')}</p>
    ${eq('Q = XW_Q, K = XW_K, V = XW_V')}
    ${eq(`s = Q${i+1} · K${j+1} / √4 = ${num(dot(h.q[i],h.k[j]))} / 2 ≈ ${num(h.score[i][j])}${j>i?' → −∞':''}`)}
    ${eq('a = softmax(s) =',h.a[i])}
    ${eq(`a${i+1},${j+1} × V${j+1} =`,h.v[j].map(v=>v*h.a[i][j]))}
    ${eq('H = Σⱼ aⱼ Vⱼ =',h.context[i])}
    </div><div>
    <h3>3 · ${t('잔차 연결과 층 정규화','Residuals and layer normalization')}</h3>
    <p>${t('두 헤드의 출력을 이어 붙여 투영합니다. LN은 한 행의 8개 성분에서 평균을 뺀 뒤 √(분산 + 10⁻⁵)로 나눕니다. ReLU는 음수를 0으로 바꿉니다.','Concatenate and project the two heads. LN subtracts the mean of eight features in a row and divides by √(variance + 10⁻⁵). ReLU replaces negative entries with zero.')}</p>
    ${eq('M = concat(H₁, H₂) Wᴼ =',r.mix)}
    ${eq('N = LN(X + M) =',r.n)}
    ${eq('R = ReLU(N W₁) =',r.hidden)}
    ${eq('F = R W₂ =',r.ff)}
    ${eq('Z = LN(N + F) =',r.z)}
    <h3>4 · ${t('마지막 위치','Last position')} ${ids.length} → ${word(vocab[first.id])}</h3>
    <p>${t('마지막 Z에 출력 행렬을 곱한 점수가 로짓입니다. 온도 T로 나눈 뒤 전체 어휘에 소프트맥스를 적용합니다. 필터에서 살아남은 각 확률을 남은 확률의 합으로 나눕니다.','Multiply the final Z by the output matrix to get logits. Divide by temperature T, then apply softmax over the vocabulary. Divide each retained probability by the total retained mass.')}</p>
    ${eq(`ℓ = Z${ids.length} Wᵁ, ℓ[${word(vocab[first.id])}] ≈ ${num(last.logits[first.id])}`)}
    ${eq(`pᵢ = exp(ℓᵢ/T) / Σⱼ exp(ℓⱼ/T)`)}
    ${eq(`${first.raw.toFixed(4)} / ${dist.mass.toFixed(4)} ≈ ${first.prob.toFixed(4)}`)}
   </div>`;
  }
  input.oninput=()=>read();
  preset.onchange=()=>{
   example=+preset.value-1;input.value=examples[example][1];read();sync();
  };
  el('generate').onclick=()=>{
   let draw=Math.random();
   const next=dist.sorted.slice(0,dist.count).find(({prob})=>(draw-=prob)<0)||dist.sorted[dist.count-1];
   const w=word(vocab[next.id]);
   input.value=input.value.trimEnd()+(w==='.'?'':' ')+w;
   input.scrollLeft=input.scrollWidth;
   const chance=pct(next.prob).replace('&lt;','<');
   read(t(`생성한 토큰 ‘${w}’ · 선택 확률 ${chance}.`,`Generated “${w}” with probability ${chance}.`));
  };
  el('reset').onclick=()=>{
   input.value=examples[example][1];head=0;method='k';
   for(const k of ['temp','k','p'])el(k).value=el(k).defaultValue;
   read();sync();
  };
  host.addEventListener('click',event=>{
   const button=event.target.closest('button');
   if(!button)return;
   const d=button.dataset;
   if(d.mode){method=d.mode;predict();sync();return}
   if(d.head){head=+d.head;j=strongest();sync()}
   else if(d.pos){i=+d.pos;j=strongest()}
   else if(d.row){i=+d.row;j=+d.col}
   else return;
   const parent=button.parentElement.closest('[id]').id;
   inspect();leading();formulas();
   const selector=d.row?`[data-row="${i}"][data-col="${j}"]`:d.pos?`[data-pos="${i}"]`:'';
   if(selector)host.querySelector('#'+parent+' '+selector).focus({preventScroll:true});
  });
  for(const id of ['temp','k','p']){
   el(id).oninput=()=>predict();
   el(id).onchange=sync;
  }
  input.value=examples[example][1];
  read();
  if(location.hash==='#tf-about')el('about').open=true;
  host.querySelector('a[href="#tf-about"]').onclick=()=>el('about').open=true;
 };
 // Learned from the listed continuations, including repetitions. No biases or affine LN.
 // Adam, 150 full-batch steps, lr .027, β=(.9,.999), ε=1e−8, NumPy default_rng(9).
 // E, P, QKV, O, W1, W2, U initialized with σ=(.47,.17,.35,.33,.34,.26,.36).
 const KO={
 examples:[
  ["태양 전지", "태양 전지는 빛을 받아", "전기를 만든다|전력을 생산한다|전기 에너지를 만든다|전기를 생산한다|전기를 공급한다"],
  ["태양열 집열기", "태양열 집열기는 빛을 받아", "열을 모은다|물을 데운다|열에너지를 얻는다|열을 공급한다"],
  ["풍력 터빈", "풍력 터빈은 바람의 힘으로", "회전한다|발전기를 돌린다|축을 돌린다|회전한다"],
  ["수력 터빈", "수력 터빈은 물의 힘으로", "발전기를 돌린다|회전한다|축을 돌린다|발전기를 구동한다"],
  ["배터리", "충전식 배터리는 충전할 때", "에너지를 저장한다|전기 에너지를 화학 에너지로 바꾼다|화학 에너지를 저장한다|에너지를 축적한다"],
  ["발전기", "발전기는 회전 운동으로", "전기를 만든다|전기 에너지를 만든다|전력을 생산한다|전기를 생산한다"],
  ["전동기", "전동기는 전기 에너지를", "운동 에너지로 바꾼다|기계 에너지로 바꾼다|회전 운동으로 바꾼다|기계 에너지로 변환한다"],
  ["변압기", "변압기는 교류 전압을", "높인다|낮춘다|바꾼다|변환한다"],
  ["열펌프", "열펌프는 전기를 사용해", "열을 옮긴다|물을 데운다|실내를 냉난방한다|열을 전달한다"],
  ["단열재", "벽의 단열재는 겨울에", "열손실을 줄인다|열의 이동을 늦춘다|난방 수요를 줄인다|열손실을 억제한다"],
  ["연료 전지", "수소 연료 전지는", "전기를 생산한다|물을 만든다|열을 발생시킨다|전기를 만든다"],
  ["인버터", "인버터는 직류 전력을", "교류로 변환한다|교류 전력으로 바꾼다|교류로 바꾼다|교류 전력으로 변환한다"]
 ],
 weights:[
  [0.015913475, "A+XSEj75K/vH4/YyClQvwcQ/5C7bCO8++fIJ6xb+Fdnp+dLhIgTdCST44QzNDd1I3eD3E/jk6PYM2ue4NTDhRx/T6CjpBekdruD7GRqWCPvy/gTp7Vy5zSzq9EsGG/sozFcBYOHa0BTkBv8OATMiMk0KCLD9ui0RH9735eII2ScMSdsG8RMMwjbKxRLwC+Tv4BkUu0X6Ay0S5f5T/RPkMPMZAUfbKzzx4uUbCefLRCP4GAjAhs0D/tQa/Ru8KebtHfP+LgwY3jLMH+b8CvAX2jP2BCUEAcYh1SMMFhcVMAD0BNoboygM4Pz2D/TN8dMLEOH2Kf352CoVMLoC1Znx5CQqwPr3NyIzGS1DNOoU6zze0UITI8X19RHrrBrrC8cg6wsuEkHFDiMW4zfb7hMD7ivD5i7f8Nzy5eHhLRII+j/hPgotSxPbC+j9PKe9LH8iKuoezwQd77f64kcJF83z4QBN/MgD9LP5EDUa8hgB1Q8ZydAZ3+7YHP37KcYfHxsRzkk9CjfhHgNBAf320dQL6TzcxzII8fsVGdbidRH+FBgX8R8oAvbe3dUxvUM21T3sGcrFENX66v3kMOwA0eNHyTG3rV/a2QHiSxD6N+om+FAB4v7+3dW5Et4r3xwXDNrB7AjH+PjwJhPvFzj/2NS3wCDV4nb7J/r+tC/H9ho69/v8Q/3R0rlI6T/r9e7KNhc5yOkXDzPm2T8NVRECQvHdyBnJyBXPB/Aj5RRUIuEF+xQa0OvlXCQxJTv3+x3hIPdJHRDi4vsm18H+FB7k0gkJ3eveJNn+3uvtF/ASzMj4At4="],
  [0.008041855, "DQY0HiX4QPnH8/r98Aw61QUhCbr1+VXC7vMYBuAT5vEEGQ4b/Mn4/Syw9EP0M+AqfyvSwKtPi9JRFC8NUd6smTwBt0IPObdn"],
  [0.013302695, "+fsDCMDg9Q5/HjntJdtKDvwL2dP+2AwCHSTqMwQMDxj1NPBJ1Q0B/e3rFBq81/YLD/IT7+Ap8AUjFu2vDwTuuRfvDggO2v0Xsqa/xjjiOBM3NR0nJL/9FfjeENjk8BUXGgTsu0m09/4l/ErxPoQ01OUd2/3w8xfKx5MO3AXDHw3m2eMPIwbzBBD7/OwP2CYaSQ4z5QNF/wEbBNvB4rMMLOzrHOgQGwMe3iK//yJK0U1OPBYeMPbuDBPh39/wBx/1"],
  [0.007161595, "If0fCNfkWyA13B4ZL+7p9uQ2zDRA/fo7IiewCRy+9vQs/gu6/kXyFRwlTB/fMGF2RbeB/gX25/AnmQcBhB9Nuw=="],
  [0.010792167, "DwcG6iee9ef09AvP3r5/IuQXMRno5OzR7PvsEQKl0BAK8+H7nw/3GCswufn2AL+xftg51GdN9gj2vRflIfoE+iDX1xX3Gkz5J1re7OQF+daiYq7w9tIpyOIQAbsIFPj2/ia6+NYDJCA1i9YNRSoQ/eITPsDsJUUjHDh5R/i7C+A="],
  [0.011601218, "7gTq0FA97B/Q+yXZPgjwISTq21f8+PzPCuP/Mwv4Au8T/f+3gQn+HejWVwH99gAP/RP8/hLWBjYVFCcz2QfL9CPV0ircIEj2GT8cxOTQGfIx59QYD0fX5OkS/eYF9PhJMivx+hQaE/Mh7s0jDPPu9gio72H72szwBwEC9hvaDfQ="],
  [0.022744062, "8iW/wg5YRiVP4qlB8cToIPMx9MbqG8+4zKeKs/v9sQjd98od0SoqEPvW+fvmwjn+TLgtJ+/tN+TZOu0dsOUC6K8C5xYB/Os59WIrqQ6t0j2oVb3oHaXCIwz52/DpY94wBNjTNj0jP0EWwEsbIT8+LsBvGE8aMeIaUkvmEuPgBQYGQx8JXScL3k4xRyxvNSszKRy/wRMA7i/8wryr+8a2RMRTULD6FKi4wcLLEvinNEft5yrrBvfxCeGsYFJoBWE2BjEwAzg7VAInLQwJ9M0qkRguAD3t2wzg6v7ZRDQFMB0GAUVP+xotSci/QNPB1Eko+k0WRBkxU/vw9PiT8OE+3wlAQg5xwyzU5vSp/QSZkP6opNP/pWT59u/Uxfr7zwQzK70gy/kewuxB/lcEBRey3/ZEF7M/yrceIzwy5vPSRNlXyhD/7LKm1bfH8rz9gRYEQSuWqubRwMD+RgH7Gg6T90FG1djud6srzLb1tjj6WvkmjfUWHv29yPwMRRnlyU4JSy0sVvLO1p3sPx6RLAQHltxNDxdybO9a8vi4/K9Z0TxKiqog9f1u8BII2/HR47i03sa5xgyw+r9D3snWCJ3ZsdnwJrLx+uSHCic2/L28tkO20/XwDqxKIEoTIwoERTohEOFs9hNWPiDVE/Orwr79wg6iPw746ysTX05KRQUJGSxfHgug5Gy9ZMxBXLPFGBovFNEQ6O5KVDfFHgqWV6hMQPZHsQS/rZpz58F/VfTuHez6GuUCI00h5xbTlqv8DA35xK+99hLKqJ3oOlfArlf3KbEwqztACDdgqPioUvmNY+Y="]
 ]
 };
 const EN={
 examples:[
  ["Solar cells", "solar cells convert sunlight into", "electricity|electrical energy|electric energy|electricity|electricity"],
  ["Solar collectors", "solar collectors convert sunlight into", "heat|thermal energy|heat|heat"],
  ["Wind turbines", "wind turbines use wind to", "spin a shaft|drive a generator|generate electricity|drive generators"],
  ["Water turbines", "water turbines use water to", "drive a generator|spin a shaft|generate electricity|spin generators"],
  ["Batteries", "rechargeable batteries can store", "energy|electrical energy in chemical form|chemical energy|energy for later use"],
  ["Generators", "generators convert mechanical energy into", "electricity|electrical energy|electricity|electric energy"],
  ["Motors", "motors convert electrical energy into", "motion|mechanical energy|rotation|mechanical energy"],
  ["Transformers", "transformers can change the", "voltage of an ac supply|ac voltage|voltage in ac circuits|voltage level"],
  ["Heat pumps", "heat pumps use electricity to", "move heat|heat water|cool buildings|move thermal energy"],
  ["Insulation", "insulation in walls reduces", "heat transfer|heat loss|energy loss|heating demand"],
  ["Fuel cells", "hydrogen fuel cells produce", "electricity|water|heat|electricity and water"],
  ["Inverters", "inverters convert direct current into", "alternating current|ac|alternating current|ac"]
 ],
 weights:[
  [0.018384162, "9/z+ISjjCA8H37gV70sFGvQk5iP8BeEu7tL91/T7KAKt5esJ7xcF+xL5/xHy++kF4uT4Efno6/cb/Rf+4vzPfwTc/AQBAjICA/v27ffV0D8n7NoM/CC+9xUREyUBDRH8Aw75IgBDzFj+JxT97xT5GiLDFb5H1+YbIL8G3937Bf4ZIBYTFf8A5ycXx9QQGjDVxCz/BRYn8CoY3zQi0/go7RQf7/D8AUfxCtsgB8/6GvTjDiDHmgHw8Qjx6yADEtICBQ4h/AQM6hIHFcAg7N8A7wU2DijT5gLm9wXy7OInKigmqywFBfzSEs8fMy38tgTlv97zCDIJ4Cc09Qn/uNPZ1BHwujECV/9GS+0OtTZc7fvzAg4b9/m/MeMN5wQJBdzoHt0fC8rfJvII2Rci6+kYAATwIgrv4iDYtOkHHQXvAiRTNUT2H94IDAXvFSG9GirVEhCvEhf95ibQFhMPOcXtCgbtE+zd2v4VNd4o/OwAE9kl7QgkxhEK0xHfEiYSDiPXHfwb/E4A8RDjTfX/2t7/9vDOwRUx61z5KtYvVPMU69wiEgHuxhLcCcIUEdgZMiCc4hM9/tr07/7x6P0Y8/z1zBPaAg7k8yKhP2Eq3RUW0Nb1zhkr3O0S0Pnqn0Al8xHh6h3EMCvS8hQg5h/p1RjJyynp/O8MZwiQ1+rU4gBL/vgwy/kADureBhbtDgDrJ1MYBdsEByUhzxA="],
  [0.007707628, "JUCVQQYtEtgWtLwOQvkb/h0o7R7W1rEB4i8PqiE8NC3j6DX6ArPXGTPzDwDCLhHmNI5bO53GHJYkjy9xHtogmX+YOzyQA22G"],
  [0.013335423, "KTo/fzpD7AzZ67/IsOgjw+vW3/EOGz3P/+AcGvEfGOAe9v772tzI3hMK+FQa4BXrLN825LIiKd3vENEg2z9O0+r5IA0YCPYo2PfLNfrYE8xUwTLHFfDyIyMT8d4w9e/9+TPTNgn6Qu/5yxMxACrQCwst8R6/vBX309oLExrj5j4IA/IAI9rr8OYC3Sfn+gUjLb4TJEMkViMeNzo07o8SFOb2Lc8n/hQaJ/Qd//z98iIC7Sr6CPsQ2vAD2Bf1QB/8"],
  [0.006969595, "5YH29g4DC9zGqi/+Jk3h/h7K880hqNwYJvTv3PxulSMXCiOrp+ALW2b6zr46/jf9uETngXxS6wJXzQg1RtjrGA=="],
  [0.013482009, "V+7Z7R4gLfYVCC8g6xM3IfLlI/kd9tLD3AixDxgdMB07B801ANos6DYQ5eczIRjtHSMKNvMiKPQqgdsi7Nj8/gDbAPa96SgGDugqv/MNvdwLufvnAwYoIRcb2xz8F9Lc+xYrLiO3HRf5L+z+29rvSP005+HJ0dULVOD3zitH7sE="],
  [0.008374051, "AfbtPmbOrKcSPJFYCSTkK19E1wI236fqDykYusm1Tfjx7VXB/DED4h8P8Zj+0SZNO74D5x336LLdyyEy2ghNHDPyRO/L0+grzBXI/EHsDFO4HDE8SD6k3yW36S0q1DPIM8wIJ+Ib6ckk7TD5reTS+pa7OmoC+y28GwsGzIEIGnk="],
  [0.025198119, "+8ZDJ7bbPM84vcK0u0ZIzM4kNbwq0zk1HgFCAsIIM8cDHMj/x9L76RLD0GbD8uy4IM/QMPflzAsg6hH5PAc7+R5HzQg70kbNwcSc3bpEA0W3HbhQOTFqQ01XMtIRSTgdCOb41Qn6Dg4KCzE1ERIESj7yAEwsH+4Nf0Tu7/gcCi/fHQq4wyjw2rSzzkdFET0l61wmGOT00xO2Gg5UJbYi9L0N5ApY4RXLou7p6u+i1jEmxQAEOyTOSD267/wDGRJIYPDM4B/ttfvLBGAtQuT9PTY6OEksG7zN89q8uwHE+93KsgnjHvqbrEZVGkL7Jx/860jHyunaBASo9QgDAwLCqzlaLAn6NFow+x/y+vwlR9wz5fzZpPYuwsUT1VVCQEnsKtJIQSz6qJauz84rJZcH8ubp9v3HMgbiawgE8fISEPD37xz9BbMC6wm31esdRmD8wCD9OV/FHwkoCeoKKU8WPfoGF/ssExEp/+HLMRbAwdw6SvlISPjiqM3g47CIit1JwsHw/84zyr3zDfrCH5n48cvG+B4jrDsdQOO68QNBRPHJuM3JI8Cr3dUoTfcmYxBiFcFOB+PyzLz1Gu/cWfz4MPguEOndZfQiLpOrE6PyVzf9682zJAvQxesw2sBVRfzBz9QtL7g61/jd/ED3BcIF4SZjQS4iNhYFBuvfBWlNTSA5EUMsFa/AvyQIOMznEQwA/MrUAP5J9Ao="]
 ]
 };
})();
