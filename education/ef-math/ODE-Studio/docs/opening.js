function lessonOpening(index,language,ode=false){
 const t=(a,b)=>language==='ko'?a:b;
 const [scene,reason,...steps]=lessonGuides[index].map(pair=>t(...pair));
 const page=1+3*index+(ode && index===2?1:0);
 const chapterPage=3*(lessonGuides.length+index)+1+(ode?1:0);
 const [intro,english,limit,limitEn,method,methodEn]=topicDepth[index];
 const example=energyCases[index],pick=pair=>t(...pair);
 const [concept,principle,...problems]=enrichment.topics[index];
 const translated=value=>pick(value.split('|')).trim();
 const applications=[pick(example.context),pick(example.task),t(method,methodEn),...example.steps.map(pick),pick(example.deeper)];
 const applicationLabels=[t('상황','Context'),t('풀어 볼 문제','Question'),t('접근법','Strategy'),...example.steps.map((_,k)=>t('풀이 ','Step ')+(k+1)),t('조건을 바꾸면','Changing the assumptions')];
 const transfer=[translated(principle),t(limit,limitEn)];
 const transferLabels=[translated(concept),t('한 걸음 더','Beyond the example')];
 problems.forEach(([question,,,hint,solution],k)=>{
  transfer.push(...[question,hint,solution].map(translated));
  transferLabels.push(k?t('에너지공학 문제','Energy engineering problem'):t('인공지능 문제','AI problem'),t('실마리','Hint'),t('풀이와 해석','Solution and interpretation'));
 });
 const [title,question,...solution]=courseCase.map(pair=>t(...pair));
 const [read,compute,verify]=topicDepth[index].slice(6).filter((_,k)=>k%2===Number(language==="en"));
 const [prompt,koHint,enHint,math,answer]=quickChecks[index];
 const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
 const walk=(lines,labels)=>`<div class="walk">
  <div class="walkTrack">${lines.map((_,i)=>`<i class="${i?'':'done'}"></i>`).join('')}</div>
  <ol aria-live="polite" aria-relevant="additions text">${lines.map((line,i)=>`<li ${i?'hidden':''}><strong>${safe(labels[i])}</strong>${safe(line)}</li>`).join('')}</ol>
  <div class="walkNav">
   <button type="button" data-move="-1" disabled>${t('이전','Back')}</button>
   <span role="status">1 / ${lines.length}</span>
   <button type="button" data-move="1">${t('다음 단계','Next step')} →</button>
   <button type="button" data-move="all">${t('전체 풀이','Show all')}</button>
   <button type="button" data-move="reset" hidden>${t('처음부터','Restart')}</button>
  </div></div>`;
 return `<section class="opening" id="opening">
  <div><h3>${t('무엇을 알아낼까요?','What are we trying to find?')}</h3><p>${scene}</p></div>
  <div><h3>${t('왜 이 방법을 쓸까요?','Why use this method?')}</h3><p>${reason}</p></div>
  ${walk([t(intro,english),...steps],[t('핵심 직관','Intuition'),t('조건 정리','Set up'),t('계산 과정','Work it out'),t('결과 해석','Interpret')])}
  <details class="quick"><summary>${t('숫자를 바꿔 직접 풀기','Try fresh numbers')}</summary>
   <form><p>${safe(read)}</p><label for="quickValue">${safe(prompt)}</label>
    <p>${safe(t(koHint,enHint))}</p>
    <div class="walkNav"><input type="text" autocomplete="off" required id="quickValue" aria-describedby="quickUnit">
     <button type="submit">${t('답 확인','Check')}</button>
     <button type="button" class="reveal">${t('풀이 보기','Solution')}</button></div>
    <small id="quickUnit">${t('단위 없이 숫자만 입력하세요. 순환소수는 소수점 아래 셋째 자리까지 반올림하세요.','Enter a number without units. Round repeating decimals to three decimal places.')}</small>
    <p role="status"></p><div hidden class="quickMath"><p>${safe(compute)}</p><strong>${safe(math)} → ${t('답','Answer')} ${!Number.isInteger(Number(answer.replace("−","-"))*1000)?'≈ ':''}${answer}</strong><p>${safe(verify)}</p></div>
   </form></details>
  <details class="caseStudy applicationSteps"><summary>${t('주제별 공학 응용','Engineering walkthrough')} · ${safe(pick(example.title))}</summary>
   ${walk(applications,applicationLabels)}
  </details>
  <details class="caseStudy transferSteps"><summary>${t('심화 원리와 두 가지 응용','Advanced reasoning and two applications')} · ${safe(translated(concept))}</summary>
   ${walk(transfer,transferLabels)}
  </details>
  <details class="caseStudy"><summary>${t('과목 대표 예제','Course example')} · ${safe(title)}</summary>
   <p>${safe(question)}</p>
   ${walk(solution,t(['원리','식 세우기','값 대입','계산','검산과 해석'],['Principle','Model','Substitute','Calculate','Check and interpret']))}
  </details>
  <a href="assets/notes-${language}.pdf#page=${chapterPage}" target="_blank" rel="noopener">${t('주제별 상세 풀이 '+chapterPage+'–'+(chapterPage+2)+'쪽','Step-by-step notes, pages '+chapterPage+'–'+(chapterPage+2))} ↗</a>
  <a href="assets/notes-${language}.pdf#page=${page}" target="_blank" rel="noopener">${t('강의노트 '+page+'쪽 열기','Open notes on page '+page)} ↗</a>
 </section>`;
}

function bindOpening(index){
 const root=document.getElementById('opening');
 const ko=document.documentElement.lang==='ko';
 root.querySelectorAll('.walk').forEach(box=>{
  const lines=box.querySelectorAll('li'),bars=box.querySelectorAll('i');
  let count=1;
  box.querySelectorAll('button').forEach(button=>button.onclick=()=>{
   const action=button.dataset.move;
   count=action==='all'?lines.length:action==='reset'?1:count+Number(action);
   lines.forEach((line,i)=>{line.hidden=i>=count;bars[i].classList.toggle('done',i<count)});
   box.querySelector('[role=status]').textContent=count+' / '+lines.length;
   const end=count===lines.length;
   box.querySelector('[data-move="-1"]').disabled=count===1;
   box.querySelector('[data-move="1"]').disabled=end;
   box.querySelector('[data-move=all]').hidden=end;
   box.querySelector('[data-move=reset]').hidden=!end;
   if(button.hidden||button.disabled)box.querySelector(end?'[data-move=reset]':'[data-move="1"]').focus({preventScroll:true});
  });
 });
 const form=root.querySelector('form'),field=form.querySelector('input');
 const status=form.querySelector('[role=status]'),solution=form.querySelector('.quickMath');
 const answer=Number(quickChecks[index][4].replace('−','-'));
 form.oninput=()=>{status.textContent='';solution.hidden=true};
 form.querySelector('.reveal').onclick=()=>{solution.hidden=false};
 form.onsubmit=e=>{
  e.preventDefault();
  const s=field.value.trim().replace('−','-');
  if(!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(s)){
   status.textContent=ko?'숫자로 입력하세요.':'Enter a decimal number.';return;
  }
  const ok=Math.abs(Number(s)-answer)<(Number.isInteger(answer*1000)?1e-8:0.0005);
  status.textContent=ok?(ko?'맞았어요! 계산 과정을 비교해 보세요.':'Correct! Compare the steps.'):
   Number(s)<answer?(ko?'입력한 값이 작아요.':'Your value is too low.'):(ko?'입력한 값이 커요.':'Your value is too high.');
  solution.hidden=!ok;
 };
}

function scriptPassage(index,language,part){
 const ko=language==='ko', t=(a,b)=>ko?a:b;
 const [scene,why,...steps]=lessonGuides[index].map(pair=>t(...pair));
 if(part==='intro')return `<p class="filmIntro">${scene}</p>`;
 if(part==='before')return `<div class="notesLine"><b>${t('시청 전 · 수업 해설','Before watching · Teaching notes')}</b><p>${why}</p><b>${t('영상 대사 · 시각을 누르면 해당 장면으로 이동합니다','Spoken lines · Select a time to replay')}</b></div>`;
 const [problem,,,math,answer]=quickChecks[index];
 const details=topicDepth[index].slice(6).filter((_,k)=>k%2===Number(!ko));
 const clean=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
 return `<div class="notesLine"><b>${t('시청 후 · 풀이와 검산','After watching · Reasoning and checks')}</b><ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol>
 <b>${t('영상 후반의 계산 문제','Calculation in the second half')}</b><p>${clean(problem)}</p>
 <ol>${details.map(s=>`<li>${clean(s)}</li>`).join('')}</ol><p>${clean(math)} → ${answer}</p></div>`;
}
