const $ = id => document.getElementById(id);
const requested = new URLSearchParams(location.search).get('lang');
let lang = ['ko','en'].includes(requested) ? requested : document.documentElement.lang;
const tr = (ko,en) => lang === 'ko' ? ko : en;
const local = value => Array.isArray(value) ? tr(...value) : value;
const logo = '<a class="brand" href="#top"><img width="36" height="36" src="assets/mark.svg" alt="">ODE Studio</a>';

function page() {
  document.documentElement.lang = lang;
  document.title = tr('ODE Studio · 한 걸음씩 배우는 ODE 수치해석','ODE Studio · Numerical methods for ODEs')+' · '+ 'Deep-Math Lab at KENTECH';
  const nav = {top:tr('홈','Home'),lessons:tr('강의 영상','Lessons'),lab:tr('실험실','Lab'),examples:tr('공학 응용','Applications'),resources:tr('학습 자료','Resources')};
  document.querySelector('header').innerHTML=`<div class="wrap bar">${logo}
    <nav id="navigation">${Object.keys(nav).map(key=>`<a href="#${key}">${nav[key]}</a>`).join('')}</nav>
    <div class="language">${icon('world',18)}<button lang="ko" data-lang="ko" aria-pressed="${lang==='ko'}">한국어</button><i></i><button lang="en" data-lang="en" aria-pressed="${lang==='en'}">EN</button></div>
    <button id="menu" aria-label="${tr('메뉴','Menu')}" aria-controls="navigation" aria-expanded="false">${icon('menu',26)}</button></div>`;
  const downloads = [
    ['slides','slides-'+lang+'.pdf',tr('강의 슬라이드','Lecture slides'),'Beamer PDF'],
    ['book','notes-'+lang+'.pdf',tr('개념 노트와 연습문제','Notes and practice'),'LaTeX PDF'],
    ['code','ode-'+lang+'.py',tr('수치해석 실습 코드','Numerical methods in Python'),'Python 3']
  ];
  $('top').innerHTML=`
    <section class="hero">
     <div class="landscape"></div>
     <div class="wrap">
       <a class="eyebrow" id="catalog" href="../../${tr('index','en')}.html${new URLSearchParams(location.search).get('group')==='4'?'?group=4':''}#courses">← Deep-Math Lab at KENTECH · ${tr('전체 과목','All courses')}</a>
       <h1>${tr('한 걸음씩 배우는<br><span>ODE 수치해석</span>','Solving ODEs<br><span>step by step</span>')}</h1>
       <p>${tr('상미분방정식(ODE)을 그래프로 이해하고,<br> 오일러법과 룽게–쿠타법으로 공학 문제를 풀어 보세요.','Explore ordinary differential equations with graphs.<br> Try Euler and Runge–Kutta on engineering problems.')}</p>
       <div class="hero-actions"><button class="btn primary" data-lesson="0">${icon('play',18)}${tr('첫 강의 시작하기','Start first lesson')}</button>
       <a class="btn outline" href="#lab">${icon('lab',20)}${tr('실험실 열기','Open lab')}</a></div>
     </div>
    </section>
    <section id="lessons" class="wrap section">
      <div class="title-row"><h2>${nav.lessons}</h2><a class="link" href="assets/slides-${lang}.pdf" target="_blank" rel="noopener">${icon('slides',19)}${tr('강의 슬라이드','Lecture slides')}${icon('arrow',17)}</a></div>
      <div class="lessons">${lessons.map((l,i)=>`
        <button class="lesson item-${i}" data-lesson="${i}">
          <span class="cover"><span class="tag">${tr('강의','Lesson')} 0${i+1}</span>${cover(i)}<span class="duration">${icon('play',12)} ${l.duration}</span></span>
          <strong>${local(l.title)}</strong><span class="intro">${local(l.intro)}</span>
        </button>`).join('')}</div>
    </section>
    <section id="lab" class="section tint">
      <div class="wrap"><div class="title-row"><h2>${tr('수치해석 실험실','Numerical methods lab')}</h2>
        <button class="link" id="defaults">${icon('restart',17)} ${tr('초기 설정','Reset settings')}</button></div>
        <p class="lead">${tr('마지막 점에서 ‘한 걸음’을 누르면 첫 계산으로 돌아갑니다. 간격 h를 바꾸면 가장 가까운 계산 시점으로 이동합니다.','At the last point, Step returns to the first calculation. Changing h moves you to the nearest available time.')}</p>
        <div class="labRoutes"><a href="../../simulator.html?course=7&lang=${lang}">${tr('단계별 시뮬레이션','Step-by-step simulator')} →</a><a id="compareLink" href="#compare">${tr('조건 비교와 목표 찾기','Compare & solve')}</a></div>
        <div id="experiment"></div>
        <div id="caseLab"></div>
        <div id="compare"></div>
      </div>
    </section>
    <section id="examples" class="section wrap">
      <h2>${nav.examples}</h2><p class="lead">${tr('관심 있는 주제를 고르면 실험실에 해당 모형이 열립니다. 모든 수치는 수업을 위해 설정한 예시입니다.','Choose a topic to try its model in the lab. The parameters are illustrative classroom values.')}</p>
      <div class="examples">${Object.keys(models).slice(1).map((key,i)=>`<button data-model="${key}"><span class="badge b${i}">${icon(models[key].icon,25)}</span><span><strong>${local(models[key].label)}</strong><small>${models[key].equation}</small></span>${icon('arrow')}</button>`).join('')}</div>
    </section>
    <section id="resources" class="section wrap"><h2>${nav.resources}</h2>
      <div class="resources">${downloads.map(([glyph,url,label,type])=>`<a href="assets/${url}" download>${icon(glyph,24)}<span>${label}<small>${type}</small></span>${icon('download')}</a>`).join('')}</div>
      <p class="caption">${tr('파이썬 파일은 추가 패키지 없이 실행됩니다. 파일을 저장한 폴더에서','No extra packages are needed. In the download folder, run')} <code>python3 ode-${lang}.py</code>${tr('를 실행하세요.','.')}</p>
    </section>`;
  document.querySelector('footer').innerHTML=`<div class="wrap bar">${logo}<a href="#top" class="link">${tr('맨 위로','Top')}${icon('up',16)}</a></div>`;
  function menu(expanded) {
    $('navigation').classList.toggle('open',expanded);
    $('menu').setAttribute('aria-expanded',expanded);
    $('menu').innerHTML = icon(expanded?'close':'menu',26);
    if(expanded) $('navigation').firstElementChild.focus({preventScroll:true});
  }
  $('menu').onclick=()=>menu(!$('navigation').classList.contains('open'));
  $('navigation').onfocusout=e=>{if(e.relatedTarget!==$('menu') && !$('navigation').contains(e.relatedTarget)) menu(false)};
  document.querySelectorAll('nav a,header .brand').forEach(a=>a.onclick=()=>menu(false));
  document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{
    if (lang === b.dataset.lang) return;
    const current = document.querySelector('nav [aria-current]').hash.slice(1);
    const delta = $(current).getBoundingClientRect().top;
    comparisonState=$('compare').firstChild.open?$('compare').dataset.state:null;
    lang=b.dataset.lang;
    const url=new URL(location.href);
    url.searchParams.set('lang',lang);
    history.replaceState(null,'',url);
    pauseLab();
    page();
    window.scrollBy(0,$(current).getBoundingClientRect().top-delta);
    document.querySelector('[data-lang="'+lang+'"]').focus({preventScroll:true});
  });
  document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>showLesson(+b.dataset.lesson));
  document.querySelectorAll('[data-model]').forEach(b=>b.onclick=()=>openLab(b.dataset.model));
  setupLab();refreshCase();
  markSection();
}

function markSection(){
  const links = [...document.querySelectorAll('nav a')];
  let active = links.filter(a=>$(a.hash.slice(1)).getBoundingClientRect().top < 132).pop() || links[0];
  if (window.innerHeight + scrollY >= document.documentElement.scrollHeight-3) {
    active=location.hash==='#examples' && $('examples').getBoundingClientRect().top>=-30?links.at(-2):links.at(-1);
  }
  links.forEach(a=>a === active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}

function openLab(key,method='both',step=0) {
  resetLab(key,method,step);
  location.hash='lab';
  $('lab').scrollIntoView();
  $('model').focus({preventScroll:true});
}

let openCase=null;
function casePanel(i,inLab=false){
 const c=energyCases[i];
 return `<section class="energyCase">
  <strong>${tr('에너지공학 응용','Energy engineering')} · 0${i+1}</strong>
  <h3>${local(c.title)}</h3>
  <p>${local(c.context)}</p><p><b>${local(c.task)}</b></p>
  ${inLab?'':`<button id="energyPreset" class="btn primary">${icon('lab',18)}${[tr('축전기 충전 응용 실험','Capacitor charging lab'),tr('풍력 터빈 응용 실험','Wind turbine lab'),tr('진자 발전기 응용 · 0.1 rad','Pendulum harvester · 0.1 rad')][i]}</button>`}
  <details><summary>${tr('단계별 풀이','Step-by-step solution')}</summary>
  <ol>${c.steps.map(pair=>`<li>${local(pair)}</li>`).join('')}</ol></details>
  <details><summary>${tr('한 걸음 더','Go further')}</summary><p>${local(c.deeper)}</p></details>
  ${inLab?`<button class="link" data-lesson="${i}">${tr('강의로 돌아가기','Return to lesson')}${icon('arrow',16)}</button>`:''}
 </section>`;
}
function refreshCase(){
 $('caseLab').innerHTML=openCase===null?'':casePanel(openCase,true);
 const back=$('caseLab').querySelector('button');
 if(back)back.onclick=()=>showLesson(openCase);
}
function startCase(i){
 const v=energyCases[i].values;
 dialog.close();
 pauseLab();
 openCase=i;chosen=v.model;method=v.method;parameter=v.parameter;
 count=v.intervals;step=i===2?count:1;field=false;
 setupLab();refreshCase();
 location.hash='lab';$('lab').scrollIntoView();$('model').focus({preventScroll:true});
}

const dialog = $('classroom');
const problemStates=[];
function showLesson(index) {
  pauseLab();
  const l=lessons[index], key=l.id+'-'+lang;
  const cues=transcripts[key];

  dialog.innerHTML=`<div class="modal-head"><span>${tr('강의','Lesson')} 0${index+1}</span><h2 id="lessonTitle">${local(l.title)}</h2><button id="dismiss" aria-label="${tr('닫기','Close')}">${icon('close',24)}</button></div>
    <div class="video-grid">
    <div class="watch">
      ${scriptPassage(index,lang,'intro')}
      <video id="video" controls playsinline preload="metadata" poster="assets/${l.id}.jpg" src="assets/${key}.mp4" aria-label="${local(l.title)}"></video>
      <div class="playingLine" hidden></div>
      <div class="controls"><label><input type="checkbox" id="voice" checked> ${tr('AI 합성 음성','AI narration')}</label>
      <a href="assets/${key}.mp4" download class="link">${icon('download',16)}MP4</a>
      <a href="assets/${key}.vtt" download class="link">VTT</a></div>
      <div class="caption" id="voiceNote">${tr('한국어판에는 한국어, 영어판에는 영어 AI 합성 음성과 자막이 들어 있습니다. MP4를 내려받아도 들을 수 있어요.','Each MP4 includes AI-generated narration and captions in the selected language, even offline.')}</div>
      <details><summary>${tr('해설 대본과 단계별 풀이','Annotated transcript and worked example')}</summary>${scriptPassage(index,lang,'before')}<div class="transcript">${cues.map(([s,,text])=>`<button data-time="${s}"><b>${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</b>${text}</button>`).join('')}</div>${scriptPassage(index,lang,'after')}</details>
    </div>
    <div class="reading">
    ${lessonOpening(index,lang,true)}
    <h3>${tr('개념 읽기','Key ideas')}</h3>${l.body.map(b=>Array.isArray(b)?`<p>${local(b)}</p>`:`<div class="math">${b}</div>`).join('')}
    <div class="quiz"><h3>${tr('직접 풀어 보기','Check your understanding')}</h3><p>${local(l.question)}</p>
      <div>${l.choices.map((q,j)=>`<button data-answer="${j}">${local(q)}</button>`).join('')}</div>
      <p id="feedback" role="status"></p></div>
    ${casePanel(index)}
    <section id="deepen"></section>
    <div class="lesson-end"><button id="practice" class="btn primary">${icon('lab')}${index===2?tr('영상 따라 하기 · 0.2 rad','Video example · 0.2 rad'):tr('지수 성장 기본 실험','Exponential growth lab')}</button>
    ${index<2?`<button class="link" id="next-lesson">${tr('다음 강의','Next lesson')} ${icon('arrow',17)}</button>`:''}</div>
    </div></div>`;
  mountDeepen($('deepen'),index,problemStates[index]);
  const video = $('video'), voice = $('voice');
  // Populate cues directly. Browsers restrict external VTT on file://.
  const track = video.addTextTrack('captions',tr('한국어','English'),lang);
  cues.forEach(([s,e,text])=>track.addCue(new VTTCue(s,e,text)));
  track.mode='hidden';
  // Some static servers deliver the whole MP4 without supporting seek requests.
  let objectURL;
  video.addEventListener('loadedmetadata',async()=>{
    if (location.protocol==='file:' || !video.seekable.length || video.seekable.end(0)>0) return;
    const file=await fetch(video.src).then(r=>r.ok?r.blob():null).catch(()=>null);
    if(!file || !dialog.open || !video.isConnected) return;
    const playing=!video.paused;
    video.src=objectURL=URL.createObjectURL(file);
    if(playing) video.play();
  },{once:true});
  const release=connectNarration(video,voice,cues,dialog.querySelectorAll('[data-time]'));
  $('energyPreset').onclick=()=>startCase(index);
  dialog.querySelectorAll('[data-time]').forEach(b=>b.onclick=()=>{
    // Seek within the first frame to avoid activating two cues at their shared boundary.
    video.currentTime=Number(b.dataset.time)+0.01;
    dialog.scrollTop=0;
    video.parentElement.scrollTop=0;
    video.focus({preventScroll:true});
    video.play();
  });
  dialog.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{
    dialog.querySelectorAll('[data-answer]').forEach(a=>a.removeAttribute('class'));
    const correct=+b.dataset.answer===l.correct;
    b.className=correct?'right':'wrong';
    $('feedback').textContent=correct?tr('정답입니다. ','Correct. ')+local(l.why):tr('다시 생각해 보세요. ','Try again. ')+local(l.hint);
  });
  $('dismiss').onclick=()=>dialog.close();
  dialog.onclick=e=>{
    const r=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) dialog.close();
  };
  const stop = ()=>{
    problemStates[index]=exerciseState($('deepen'));
    video.pause();release();voice.checked=false;
    if(objectURL) URL.revokeObjectURL(objectURL);
  };
  dialog.onclose=stop;
  $('practice').onclick=()=>{dialog.close();openLab(index===2?'pendulum':'growth',['euler','rk4','both'][index],1)};
  if($('next-lesson')) $('next-lesson').onclick=()=>{stop();showLesson(index+1)};
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  $('dismiss').focus({preventScroll:true});
}
const modelParam=new URLSearchParams(location.search).get('model');
if(location.hash==='#compare'&&Object.hasOwn(models,modelParam)){
 chosen=modelParam;parameter=models[chosen].range[3];count=step=models[chosen].count;
}
page();
const params=new URLSearchParams(location.search);
const lessonNumber=Number(params.get('lesson'))-1, caseNumber=Number(params.get('unit'))-1;
if(lessons[lessonNumber] && location.hash==='#lessons')showLesson(lessonNumber);
if(lessons[caseNumber] && location.hash==='#lab')startCase(caseNumber);
window.addEventListener('scroll',markSection,{passive:true});
window.addEventListener('hashchange',markSection);
window.addEventListener('resize',()=>{markSection();drawLab()});
window.addEventListener('keydown',e=>{if(e.key==='Escape' && $('navigation').classList.contains('open')) { $('menu').click(); $('menu').focus() }});
