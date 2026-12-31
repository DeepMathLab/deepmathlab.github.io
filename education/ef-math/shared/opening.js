// The print edition and web lesson share the opening question and worked example.
function lessonOpening(index,language,ode=false){
 const korean=language==='ko', t=(a,b)=>korean?a:b;
 const [scene,reason,...steps]=lessonGuides[index].map(pair=>t(...pair));
 const page=1+3*index+(ode && index===2?1:0);
 const labels=[t('조건을 정리해요','Set up'),t('계산해 봐요','Work it out'),t('결과를 해석해요','Interpret')];
 return `<section class="opening" id="opening">
  <div><h3>${t('무엇을 알아낼까요?','What are we trying to find?')}</h3><p>${scene}</p></div>
  <div><h3>${t('왜 이 방법을 쓸까요?','Why use this method?')}</h3><p>${reason}</p></div>
  <details><summary>${t('예제 한 문제를 세 단계로 풀어 보기','Work through one example in three steps')}</summary>
   <ol>${steps.map((line,i)=>`<li><strong>${labels[i]}</strong> ${line}</li>`).join('')}</ol>
  </details>
  <a href="assets/notes-${language}.pdf#page=${page}" target="_blank" rel="noopener">${t('강의노트 '+page+'쪽 열기','Open notes on page '+page)} ↗</a>
 </section>`;
}

function scriptPassage(index,language,part){
 const ko=language==='ko', t=(a,b)=>ko?a:b;
 const [scene,why,...steps]=lessonGuides[index].map(pair=>t(...pair));
 if(part==='intro')return `<p class="filmIntro">${scene}</p>`;
 if(part==='before')return `<div class="notesLine"><b>${t('시청 전 · 수업 해설','Before watching · Teaching notes')}</b><p>${why}</p><b>${t('영상 대사 · 시각을 누르면 해당 장면으로 이동합니다','Spoken lines · Select a time to replay')}</b></div>`;
 return `<div class="notesLine"><b>${t('시청 후 · 풀이와 검산','After watching · Reasoning and checks')}</b><ol>${steps.map(s=>`<li>${s}</li>`).join('')}</ol></div>`;
}
