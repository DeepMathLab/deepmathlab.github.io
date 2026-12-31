const course=courseList[id-1],lang=ko?'ko':'en';
const query=new URLSearchParams(location.search);
let unit=Number(query.get('unit'))-1;
if(!units[unit])unit=0;
const energy=energyCases[unit],local=pair=>pair[ko?0:1];
const defaults=()=>units[unit].params.map(p=>p[4]);
let settings=defaults();
const preset=(query.get('values')||'').split(',').map(Number);
if(query.get('values') && preset.length===settings.length && preset.every((v,i)=>{
 const [,min,max,step]=units[unit].params[i],n=(v-min)/step;
 return v>=min && v<=max && abs(n-Math.round(n))<1e-7;
}))settings=preset;

const current=units[unit];
const pathFor=(i,section='study')=>'?unit='+(i+1)+(catalogFilter?'&group='+groupNumber:'')+'#'+section;
const chapters=id===20?
 [[0,t('신경망 기초','Foundations')],[6,t('초기 합성곱과 잔차','Early vision and residuals')],[12,t('연결과 효율','Connectivity and efficiency')],[18,t('하이브리드와 검출','Hybrids and detection')],[24,t('순환과 시계열','Sequences')],[28,t('생성 모델','Generative models')],[32,t('그래프와 어텐션','Graphs and attention')],[36,t('Transformer와 언어','Transformers and language')]]:
 id===19?[[0,t('연립방정식','Linear systems')],[4,t('직교화와 근사','Orthogonality and approximation')],[8,t('반복과 분해','Iteration and factorization')]]:
 units.length>4?[[0,t('기초 원리','Foundations')],[4,t('심화 탐구','Further study')]]:[[0,t('주제별 실험','Experiments')]];
const active=chapters.findLastIndex(([start])=>unit>=start);
const block=i=>units.slice(chapters[i][0],chapters[i+1]?.[0]);
const jump=chapters.length>1?`<div class="chapters">
 <label for="jump">${icon('book',17)} ${t('강의 목차','Syllabus')} · ${unit+1} / ${units.length}</label>
 <select id="jump">${chapters.map(([start,label],i)=>`<optgroup label="${label}">${block(i).map((u,j)=>`<option value="${start+j}" ${unit===start+j?'selected':''}>${digits(start+j+1)}　${u.title}</option>`).join('')}</optgroup>`).join('')}</select>
</div>
<nav class="chapterBar" aria-label="${t('단원','Chapters')}">${chapters.map(([start,label],i)=>`<a href="${pathFor(start)}" ${active===i?'aria-current="true"':''}>${label}</a>`).join('')}</nav>`:'';
const tabs=block(active).map((u,j)=>{
 const i=chapters[active][0]+j;
 return `<a href="${pathFor(i)}" aria-current="${unit===i?'page':'false'}"><span>${digits(i+1)}</span> ${u.title}</a>`;
}).join('');
const proof=current.derive?`<details class="proof" ${query.has('proof')?'open':''}><summary>${t('식이 나오는 과정과 한계','Derivation and limits')}</summary>
 <div><div><h3>${t('직접 계산해 보기','Work it out')}</h3><p>${current.derive}</p></div><div><h3>${t('어디까지 성립할까?','When does this hold?')}</h3><p>${current.limit}</p></div></div>
</details>`:'';
const videos=`<nav class="playlist" aria-label="${t('영상 목차','Video list')}">
 ${chapters.map(([start,label],i)=>`<details ${i===active?'open':''}><summary>${label} · ${block(i).length}</summary>
 ${block(i).map((u,j)=>`<a href="${pathFor(start+j,'film'+(start+j))}" ${start+j===unit?'aria-current="true"':''}>${icon('play',14)} ${digits(start+j+1)} · ${u.title}</a>`).join('')}</details>`).join('')}
</nav>`;
heading();
document.documentElement.style.setProperty('--ink',course[7]);
get('main').innerHTML=`
 <section class="banner"><div class="wrap">
  <div><a href="../${file()}${catalogFilter}#courses" class="breadcrumb">${icon('back',16)} ${t('전체 과목','All courses')}　/　${digits(id)}</a>
   <h1>${nameOf(course)}</h1><p>${description(course)}</p><nav class="labRoutes" aria-label="${t('실험 바로 가기','Open a lab')}">
    ${id===20?`<a href="#architectureLab">${icon('lab',16)} ${t('모델별 계산','Model explorer')}</a>
    <a href="playground.html?lang=${lang}">${t('분류와 회귀','Classification & regression')} ${icon('go',16)}</a>
    <a href="transformer.html?lang=${lang}">Transformer ${icon('go',16)}</a>
    <a href="#training">${t('XOR 학습','Train on XOR')}</a>`:`<a href="../simulator.html?course=${id}&lang=${lang}">${icon('lab',16)} ${t('단계별 시뮬레이션','Step-by-step simulator')} ${icon('go',16)}</a>`}
    <a href="#compare">${t('조건 비교와 목표 찾기','Compare & solve')}</a>
   </nav>
  </div><img alt="" src="assets/cover.jpg">
 </div></section>
 <section class="wrap" id="study">
  ${jump}
  <nav class="tabs ${block(active).length===6?'six':''}" aria-label="${t('실험 선택','Select a lesson')}">${tabs}</nav>
  ${lessonOpening(unit,lang)}
  <div class="lab" id="experiment">
   <article class="explain">
    <div class="lessonNav">
     <span class="sectionLabel">${icon('lab')} ${t('주제','Topic')} ${digits(unit+1)}</span>
     <a class="link" href="#film${unit}">${icon('film',17)} ${t('강의 영상','Watch')}</a>
     <a class="link" href="#deepen">${t('심화 문제','Challenges')} ${icon('go',16)}</a>
     <a class="link" href="#energy">${t('에너지 응용','Energy lab')} ${icon('go',16)}</a>
    </div>
    <h2>${units[unit].title}</h2>
    <p>${units[unit].idea}</p>
    <div class="formula">${units[unit].formula}</div>
    <p>${units[unit].how}</p>
    <div class="sliders">${units[unit].params.map(([label,min,max,step],i)=>`<label for="p${i}">${label}<output id="v${i}" for="p${i}"></output></label><input id="p${i}" type="range" min="${min}" max="${max}" step="${step}" value="${settings[i]}">`).join('')}</div>
    <div id="presetTask" hidden></div>
    <div class="actions controls">
     <button id="animate" class="button solid"></button>
     <button id="step" class="button">${t('한 단계','Step')} ${icon('go',16)}</button>
     <button id="reset" class="button">${icon('reset',16)} ${t('초기화','Reset')}</button>
    </div>
   </article>
   <div class="results">
    <div id="figure"></div>
    <div id="key"></div>
    <dl id="readings" aria-live="polite"></dl>
    <p id="observation"></p>
   </div>
  </div>
  ${proof}
  ${id===20?'<section id="architectureLab"></section>':''}
  <div id="compare"></div>
  <section class="energy" id="energy" aria-labelledby="caseTitle">
   <div>
    <div class="sectionLabel">${t('에너지공학 응용','Energy engineering')}</div>
    <h3 id="caseTitle">${local(energy.title)}</h3>
    <p>${local(energy.context)}</p>
   </div>
   <div>
    <p class="question">${local(energy.task)}</p>
    <button class="button solid" id="preset">${icon('lab',18)} ${t('이 조건으로 실험하기','Try these settings')}</button>
   </div>
   <details class="solution"><summary>${t('단계별 풀이','Step-by-step solution')}</summary>
    <ol>${energy.steps.map(pair=>`<li>${local(pair)}</li>`).join('')}</ol>
   </details>
   <details class="deeper"><summary>${t('한 걸음 더','Go further')}</summary><p>${local(energy.deeper)}</p></details>
  </section>
  <div class="quiz">
   <div class="sectionLabel">${t('확인 문제','Knowledge check')}</div>
   <h3>${units[unit].quiz[0]}</h3>
   <div class="answers">${units[unit].quiz[1].map((a,i)=>`<button data-choice="${i}" aria-pressed="false"><span>${'ABC'[i]}</span> ${a}</button>`).join('')}</div>
   <p role="status" id="feedback"></p>
  </div>
  ${id>=8?'<div id="practice" class="quiz"></div>':''}
  <section id="deepen"></section>
  <div class="continue">
   <a href="#film${unit}" class="link">${icon('film')} ${t('이 실험의 영상 보기','Watch this lesson')}</a>
   ${unit<units.length-1?`<a href="${pathFor(unit+1)}" class="link">${t('다음 실험','Next lab')} · ${units[unit+1].title} ${icon('go')}</a>`:id===courseList.length?`<a href="../${file()}${catalogFilter}#courses" class="link">${t('전체 과목','All courses')} ${icon('go')}</a>`:`<a href="${linkTo(id)}" class="link">${t('다음 과목','Next course')} · ${nameOf(courseList[id])} ${icon('go')}</a>`}
  </div>
 </section>
 ${id===20?'<section id="training" class="wrap"></section>':''}
 <section class="tint" id="videos"><div class="wrap pad">
  <h2>${t('강의 영상','Video lessons')}</h2>
  <p class="lead">${t('한국어판에는 한국어, 영어판에는 영어 AI 합성 음성과 자막이 들어 있습니다. MP4를 내려받아도 들을 수 있어요.','Each MP4 includes AI-generated narration and captions in the selected language, even offline.')}</p>
  <div class="films">${videos}</div>
 </div></section>
 <section class="wrap pad" id="library">
  <h2>${t('학습 자료','Resources')}</h2>
  <p class="lead">${t(`${units.length}개 주제의 슬라이드와 실험 노트를 내려받으세요. 각 실험은 파이썬으로도 계산할 수 있어요.`,`Download slides and notes for all ${units.length} topics. Try each experiment in Python.`)}</p>
  <div class="downloads">${materials(id-1)}</div>
  <p class="fine">${t('예제는 수학을 배우기 위해 단순화한 가상 모형입니다.','Examples use simplified models and illustrative data.')}</p>
 </section>`;
if(get('jump'))get('jump').onchange=e=>location.href=pathFor(+e.target.value);
function draw(){
 units[unit].params.forEach((p,i)=>{
   const input=get('p'+i);
   input.value=settings[i];
   const value=fmt(settings[i])+(p[5]==='°'?'':' ')+p[5];
   get('v'+i).value=value;
   input.setAttribute('aria-valuetext',value.trim());
 });
 const {g,series,readings,observation}=current.preview?current.graph(settings[0],settings[1],control,direction):current.graph(...settings);
 get('figure').innerHTML=g.svg();
 get('key').innerHTML=series.map(([color,label])=>`<span><i style="background:${color}"></i>${label}</span>`).join('');
 get('readings').innerHTML=readings.map(([label,v])=>`<div><dt>${label}</dt><dd>${v}</dd></div>`).join('');
 get('observation').textContent=observation;
}
let timer,control=0,direction=1;
function showTask(){
 control=energy.control||0;direction=energy.direction||1;
 const label=units[unit].params[control][0];
 get('presetTask').innerHTML=`<strong>${label} ${direction>0?'↑':'↓'} · ${t('한 단계 / 자동 실행','Step / Animate')}</strong> ${local(energy.task)} <a href="#energy">${t('풀이로 돌아가기','Back to solution')}</a>`;
 if(energy.compare){
  const pair=document.createElement('div');
  pair.className='pair';
  for(const [label,values] of [[t('시작값','Start'),energy.values],[t('비교값','Compare'),energy.compare]]){
   const button=document.createElement('button');
   button.textContent=label+' · '+values.map((x,i)=>fmt(x)+' '+units[unit].params[i][5]).join(', ');
   button.onclick=()=>{animation(false);settings=values.slice();draw()};
   pair.append(button);
  }
  get('presetTask').append(pair);
 }
 get('presetTask').hidden=false;
}
if(query.has('case'))showTask();
for(const part of ['solution','deeper'])document.querySelector('.'+part).open=query.has(part);
function animation(on){
 const [,min,max,step]=units[unit].params[control];
 clearInterval(timer);
 timer=on?setInterval(advance,Math.max(55,Math.min(850,6800*step/(max-min)))):null;
 get('animate').innerHTML=on?icon('pause',16)+t('멈춤','Pause'):icon('play',15)+t('자동 실행','Animate');
 get('readings').setAttribute('aria-live',on?'off':'polite');
}
function advance(){
 const p=current.params[control];
 settings[control]=nextTick(settings[control],p,direction);
 if(settings[control]===(direction>0?p[2]:p[1]))animation(false);
 draw();
}
get('animate').onclick=()=>{animation(!timer);if(timer)advance()};
get('step').onclick=()=>{animation(false);advance()};
get('preset').onclick=()=>{
 animation(false);
 settings=energy.values.slice();
 showTask();draw();
 const slider=get('p'+control);
 slider.focus({preventScroll:true});
 slider.scrollIntoView({block:'start'});
};
get('reset').onclick=()=>{animation(false);settings=defaults();control=0;direction=1;get('presetTask').hidden=true;draw()};
units[unit].params.forEach((p,i)=>get('p'+i).oninput=e=>{
 animation(false);settings[i]=+e.target.value;draw();
});
animation(false);draw();
mountComparison(get('compare'),ko,()=>comparisonGrid(current,settings.slice(),id,unit+1),values=>{
 get('reset').click();settings=values;draw();
},query.get('cmp'));
document.querySelector('a[href="#compare"]').onclick=()=>get('compare').showGrid();

let attempts=0;
const answers=document.querySelectorAll('[data-choice]');
answers.forEach(b=>b.onclick=()=>{
 const correct=+b.dataset.choice===units[unit].quiz[2];
 answers.forEach(a=>{a.className='';a.setAttribute('aria-pressed',a===b)});
 b.className=correct?'right':'wrong';
 if(!correct && ++attempts===1 && units[unit].hint){
  get('feedback').textContent=t('힌트 · ','Hint · ')+units[unit].hint;
  return;
 }
 get('feedback').textContent=(correct?t('정답입니다. ','Correct. '):t('다시 확인해 보세요. ','Check your reasoning. '))+units[unit].quiz[3];
});

if(query.has('choice')){
 const choice=Number(query.get('choice'));
 attempts=Math.max(0,Number(query.get('attempts'))-(choice===current.quiz[2]?0:1));
 answers[choice]?.click();
}

function addFilm(key,i){
 const cues=clips[lang][i],base='assets/'+key+'-'+lang;
 const box=document.createElement('article');
 box.className=i===unit?'film current':'film';box.id='film'+i;
 box.innerHTML=`<div class="filmHead"><h3>${digits(i+1)} · ${units[i].title}</h3><a class="link" href="${i===unit?'':'?unit='+(i+1)}#study">${t('실험','Lab')} ${icon('go',17)}</a></div>
  ${scriptPassage(i,lang,'intro')}
  <video controls playsinline preload="metadata" aria-label="${units[i].title}" poster="${base}.jpg" src="${base}.mp4"></video>
  <div class="playingLine" hidden></div>
  <div class="filmTools"><label><input type="checkbox"> ${t('AI 합성 음성','AI narration')}</label>
   <a href="${base}.mp4" download>${icon('download',16)} MP4</a>
   <a href="${base}.vtt" download>${icon('download',16)} VTT</a></div>
  <details><summary>${t('해설 대본과 단계별 풀이','Annotated transcript and worked example')}</summary>
   ${scriptPassage(i,lang,'before')}
   ${cues.map(([s,,text])=>`<button data-time="${s}"><span>${Math.floor(s/60)}:${digits(s%60)}</span>${text}</button>`).join('')}
   ${scriptPassage(i,lang,'after')}
  </details>`;
 document.querySelector('.films').prepend(box);
 const video=box.querySelector('video'),voice=box.querySelector('input');
 // Sidecar VTT files are restricted on file URLs, so load the same cues locally.
 const track=video.addTextTrack('captions',t('한국어','English'),lang);
 cues.forEach(([s,e,text])=>track.addCue(new VTTCue(s,e,text)));
 track.mode='hidden';
 const resume=query.get('film')===box.id?Number(query.get('at')):0;
 voice.checked=!query.has('muted');
 if(query.get('film')===box.id){
  get('videos').dataset.current=box.id;
  box.querySelector('details').open=query.has('transcript');
 }
 video.addEventListener('loadedmetadata',()=>{
  if(resume>0 && resume<video.duration)video.currentTime=resume;
 });
 video.addEventListener('loadedmetadata',async()=>{
  if(location.protocol==='file:' || !video.seekable.length || video.seekable.end(0)>0)return;
  const data=await fetch(video.src).then(r=>r.ok?r.blob():null).catch(()=>null);
  if(!data)return;
  const playing=!video.paused,at=video.currentTime;
  video.src=URL.createObjectURL(data);video.currentTime=at;
  if(playing)video.play();
 },{once:true});
 const cueButtons=box.querySelectorAll('[data-time]');
 video.onplay=()=>{
  get('videos').dataset.current=box.id;
  document.querySelectorAll('video').forEach(v=>{if(v!==video)v.pause()});
  animation(false);
 };
 connectNarration(video,voice,cues,cueButtons);
 cueButtons.forEach(b=>b.onclick=()=>{
  video.currentTime=Number(b.dataset.time)+.01;
  video.scrollIntoView({block:'center'});
  video.focus({preventScroll:true});
  video.play();
 });
}
addFilm(['concept','motion','extension','application'][unit]||'topic'+digits(unit+1),unit);
document.querySelector('header nav a[href="#videos"]').href='#film'+unit;

mountDeepen(get('deepen'),unit,query.getAll('problem'));
if(id===20){
 const host=get('architectureLab');
 mountArchitecture(host,ko,unit);
 host.querySelector('.ax-heading span').append(' · '+current.title);
 host.insertAdjacentHTML('beforeend',`<div class="labRoutes">
  <a href="../${file()}?lab=0,${unit},0#labFinder">${icon('grid',16)} ${t('모델과 예제 선택','Choose a model & example')}</a>
  ${unit>0?`<a href="${pathFor(unit-1,'architectureLab')}">${icon('back',16)} ${t('이전 모형','Previous model')}</a>`:''}
  ${unit+1<units.length?`<a href="${pathFor(unit+1,'architectureLab')}">${t('다음 모형','Next model')} ${icon('go',16)}</a>`:''}
 </div>`);
}
if(get('practice')){
 const p=current.params;
 const steps=Math.round((p[0][2]-p[0][1])/p[0][3]);
 const grid=range(steps+1,i=>+(p[0][1]+i*p[0][3]).toFixed(8));
 const candidates=grid.filter(x=>![energy.values[0],energy.compare[0],p[0][4]].includes(x));
 const x=candidates[Math.floor(candidates.length/2)]??grid[0];
 const values=[x,...energy.values.slice(1)];
 const format=([a,lo,hi,by,v,u],i)=>a+' = '+fmt(values[i])+(u?' '+u:'');
 const [name,result]=current.graph(...values).readings[0];
 const digitsOnly=result.replace('−','-').replace(' × 10^','e').match(/^[-+]?\d+(?:\.\d+)?(?:e-?\d+)?/)[0];
 const target=Number(digitsOnly);
 const suffix=result.replace('−','-').replace(' × 10^','e').slice(digitsOnly.length).trim();
 const text=t('다른 조건으로 확인하기','Try another setting');
 get('practice').innerHTML=`<div class="sectionLabel">${icon('lab')} ${text}</div>
  <h3>${p.map(format).join(' · ')}</h3>
  <p>${t('위의 식이나 파이썬 실습으로 계산한 값을 넣어 보세요. 소수점 아래 셋째 자리까지 반올림해도 됩니다.','Use the formula or Python lab. You may round to three decimal places.')}</p>
  ${id===19 && unit===0?`<p>${t('구한 q로 p도 계산하세요. 두 전원이 모두 발전만 할 수 있다면 이 값이 가능할까요? 위의 ‘한 걸음 더’에서 부호를 확인하세요.','Use q to find p as well. Can both sources supply power at these readings? Check the signs in Go further above.')}</p>`:''}
  <form class="try"><label for="trial">${name} ${suffix}</label>
    <input id="trial" type="number" step="any" required autocomplete="off">
    <button class="button solid">${t('채점하기','Check')}</button>
    <button type="button" class="button" id="reproduce">${t('그래프에서 검산','Verify on graph')}</button>
  </form><p role="status" id="response"></p>`;
 get('practice').querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const delta=get('trial').valueAsNumber-target;
  get('response').textContent=Math.abs(delta)<=.00051?t('맞습니다. 표시값은 '+result+'입니다.','Correct. The display reads '+result+'.'):delta>0?t('입력값이 조금 큽니다. 단위와 계산 순서를 확인해 보세요.','Your answer is high. Check the units and operation order.'):t('입력값이 작습니다. 입력 조건과 부호를 확인해 보세요.','Your answer is low. Check the inputs and signs.');
 };
 get('reproduce').onclick=()=>{
  get('reset').click();settings=values.slice();draw();
  get('p0').focus({preventScroll:true});get('p0').scrollIntoView({block:'start'});
 };
}
