function exerciseState(host){
 return Array.from(host.querySelectorAll('form'),form=>[
  form.querySelector('input').value.replaceAll('−','-').trim(),
  form.querySelector('[role=status]').textContent?'1':'0',
  ...Array.from(form.querySelectorAll('details'),d=>d.open?'1':'0')
 ].join(','));
}
function mountDeepen(host,index,state=[]){
 const ko=document.documentElement.lang==='ko';
 const text=s=>s.split('|')[ko?0:1].trim().replaceAll('&','&amp;').replaceAll('<','&lt;');
 const [title,idea,...problems]=enrichment.topics[index];
 const [paper,year,url,result]=enrichment.paper;
 host.innerHTML=`
  <div class="dx-intro">
   <span class="dx-label">${ko?'심화 개념과 응용':'Concepts and applications'}</span>
   <h3>${text(title)}</h3><p>${text(idea)}</p>
  </div>
  <div class="dx-pair">${problems.map(([question,,unit,hint,solution],j)=>`
   <form>
    <h4>${j?(ko?'에너지 공학':'Energy engineering'):(ko?'인공지능':'Artificial intelligence')}</h4>
    <label for="dx-${j}">${text(question)}</label>
    <div class="dx-row">
     <input id="dx-${j}" type="text" required autocomplete="off" spellcheck="false" placeholder="${ko?'숫자 입력':'Your answer'}" aria-describedby="dx-unit-${j}">
     <span id="dx-unit-${j}">${unit}</span>
     <button type="submit">${ko?'채점':'Check'}</button>
    </div>
    <p role="status"></p>
    <details><summary>${ko?'힌트':'Hint'}</summary><p>${text(hint)}</p></details>
    <details><summary>${ko?'풀이 보기':'Worked solution'}</summary><p>${text(solution)}</p></details>
   </form>`).join('')}
  </div>
  <aside>
   <span class="dx-label">${ko?'과목별 연구 읽기':'Research in this course'} · ${year}</span>
   <p>${text(result)}</p>
   <a href="${url}" target="_blank" rel="noopener noreferrer">${paper} ↗</a>
  </aside>`;
 host.querySelectorAll('form').forEach((form,j)=>{
  const input=form.querySelector('input'),status=form.querySelector('[role=status]');
  const [,answer,unit]=problems[j];
  input.oninput=()=>{status.textContent=''};
  form.onsubmit=event=>{
   event.preventDefault();
   const raw=input.value.trim().replaceAll('−','-');
   const value=Number(raw);
   if(!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(raw) || !Number.isFinite(value)){
    status.dataset.correct=false;
    status.textContent=ko?'단위를 빼고 숫자로 입력하세요. 예를 들어 −2.5처럼 쓰세요.':'Enter a number without units, such as −2.5.';
    return;
   }
   // The four rounded answers ask for three decimals. Accept higher precision too.
   const rounded=Number(answer.toFixed(2))!==answer;
   const ok=rounded?Math.round(value*1000)===Math.round(answer*1000):Math.abs(value-answer)<1e-7;
   status.dataset.correct=ok;
   status.textContent=ok?(ko?'맞았어요! ':'Correct! ')+answer+' '+unit:
     value<answer?(ko?'입력한 값이 작아요. 힌트를 확인해 보세요.':'Too low. Try the hint.'):
     (ko?'입력한 값이 커요. 힌트를 확인해 보세요.':'Too high. Try the hint.');
  };
  if(state[j]){
   const [value,graded,...panels]=state[j].split(',');
   if(value && Number.isFinite(Number(value))){
    input.value=value;
    if(graded==='1' && input.validity.valid)form.requestSubmit();
   }
   form.querySelectorAll('details').forEach((d,i)=>d.open=panels[i]==='1');
  }
 });
}
