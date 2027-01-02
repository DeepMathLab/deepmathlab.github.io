heading();
const topics=[
  [0,1,'태양광 출력이 가장 높을 때 접선의 기울기는 얼마일까요?','What is the slope when solar power peaks?'],
  [1,2,'물살과 측정면의 법선이 60°를 이루면 유량은 정면일 때의 몇 배일까요?','How does flow change at 60° to the surface normal?'],
  [2,2,'로봇 팔을 90° 돌리면 끝점은 어디에 있을까요?','Where does the robot tip land after a 90° turn?'],
  [3,4,'모터의 진동이 커지는 주파수를 찾을 수 있을까요?','Which driving frequencies amplify vibration?'],
  [4,1,'터빈 세 대 중 두 대 이상이 돌아갈 확률은?','What is the chance that at least two turbines run?'],
  [5,2,'전력 측정 간격을 줄이면 에너지 오차가 어떻게 달라질까요?','How does the sampling interval affect the energy estimate?'],
  [6,3,'아무도 밀지 않는데 계산 속 진자는 왜 점점 크게 흔들릴까요?','Why does a simulated pendulum swing higher with no extra push?'],
  ...courseList.slice(7).map((c,i)=>[i+7,c[8],c[9],c[10]])
];
get('main').innerHTML=`
<section class="bay"><div class="wrap">
  <p class="kicker">${icon('book')} ${t('수학과 에너지 공학','Mathematics and energy engineering')}</p>
  <h1>${t('직접 실험하는<br><em>공학수학</em>','Engineering math<br><em>in motion</em>')}</h1>
  <p class="tagline">${t('태양광 발전부터 로봇 팔의 회전까지, <br>그래프를 움직이며 수학이 쓰이는 순간을 만나 보세요.','Track solar power or rotate a robot arm. <br>Change the numbers and watch the graphs respond.')}</p>
  <div class="actions"><a class="button solid" href="#courses">${t('과목 둘러보기','Browse courses')} ${icon('go')}</a><a class="button" href="#simulations">${icon('lab')} ${t('실험으로 시작','Explore the labs')}</a></div>
</div></section>
<div class="wrap">${channelBanner(ko?'ko':'en',167,true)}</div>
<section id="simulations"></section>
<section class="wrap pad" id="courses">
 <div class="hgroup"><h2>${t('전체 과목','All courses')}</h2><span>${t('20개 과목 · 167개 주제','20 courses · 167 topics')}</span></div>
 <p class="lead">${t('주제마다 AI와 에너지 문제를 하나씩 풀고, 과목별 최신 연구를 읽어 보세요. 기초 원리와 심화 응용의 장면별 대본은 각 주제에서 볼 수 있습니다.','Try an AI problem and an energy problem per topic, then explore recent research. Each topic includes scene transcripts for the foundations and applications lessons.')}</p>
 <nav class="filters" aria-label="${t('과목 분류','Filter courses')}">
  ${[t('모두','All'),t('기초 수학','Core mathematics'),t('AI와 통계','AI and statistics'),t('수학의 구조','Mathematical structures'),t('공학과 계산','Engineering and computation')].map((label,i)=>`<button type="button" aria-pressed="${!i}">${label}</button>`).join('')}
 </nav>
 <div class="tiles">${courseList.map((c,i)=>`<a class="tile" style="--ink:${c[7]}" href="${linkTo(i)}">
    <div class="art"><img alt="" src="${c[0]}/assets/${i===6?'coast':'cover'}.jpg"><b>${digits(i+1)}</b></div>
    <div class="tileTitle"><h3>${nameOf(c)}</h3>${icon('go',21)}</div><p>${t(c[5],c[6])}</p><small>${topicCount(i)}${t("개 주제"," topics")} · ${t("언어별 ","")}${2*topicCount(i)}${t("강"," lessons per language")}</small>
 </a>`).join('')}</div>
</section>
<section class="tint" id="experiments"><div class="wrap pad">
 <h2>${t('공학 실험','Engineering experiments')}</h2>
 <p class="lead">${t('궁금한 질문을 고르면 바로 실험을 시작할 수 있어요.','Choose a question to open its interactive experiment.')}</p>
 <div class="topics">${topics.map(([i,n,k,e])=>`<a href="${linkTo(i)}?unit=${n}#${i===6?'lab':'study'}"><img loading="lazy" alt="" src="${courseList[i][0]}/assets/${i===6?'pendulum':'cover'}.jpg"><span><small>${nameOf(courseList[i])}</small>${t(k,e)}</span>${icon('go')}</a>`).join('')}</div>
</div></section>
<section class="wrap pad" id="library"><h2>${t('학습 자료','Resources')}</h2>
 <p class="lead">${t('슬라이드와 실험 노트는 PDF로, 실습 코드는 파이썬 파일로 내려받을 수 있습니다.','Download the slides and workbooks as PDFs and the exercises as Python files.')}</p>
 ${courseList.map((c,i)=>`<div class="shelf"><strong>${nameOf(c)}</strong><div class="downloads">${materials(i)}</div></div>`).join('')}
 <div class="shelf"><strong>${t('실험 기록과 수업 평가','Lab record and feedback')}</strong>
  <div class="downloads">
   <a href="review/feedback.html?lang=${ko?'ko':'en'}" target="_blank" rel="noopener">${icon('book')} <span>${t('웹에서 작성하기','Fill in the form')}</span> ${icon('go',16)}</a>
   <a href="review/feedback-${ko?'ko':'en'}.pdf" download>${icon('slides')} <span>${t('인쇄용 평가지','Print version')} PDF</span> ${icon('download',17)}</a>
  </div>
 </div>
</section>`;
const groups=[1,1,1,4,2,4,4,2,2,3,3,3,3,3,3,4,4,4,1,2];
const filters=document.querySelectorAll('.filters button');
filters.forEach((button,i)=>button.onclick=()=>{
 filters.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 let count=0,lessons=0;
 document.querySelectorAll('.tile').forEach((el,j)=>{
  el.hidden=Boolean(i&&groups[j]!==i);
  el.href=linkTo(j)+(i?'?group='+i:'');
  if(!el.hidden){count++;lessons+=topicCount(j)}
 });
 document.querySelector('.hgroup span').textContent=t(`${count}개 과목 · ${lessons}개 주제`,`${count} courses · ${lessons} topics`);
});
if(catalogFilter)filters[groupNumber].click();
