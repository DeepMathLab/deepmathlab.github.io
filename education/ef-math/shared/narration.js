function channelText(s){
 return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}
function channelClock(seconds){
 const n=Math.floor(seconds);
 return Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
}
function channelBanner(lang,n,home=false){
 const ko=lang==='ko';
 const count=ko?`기초 ${n}강 · 심화 응용 ${n}강`:`${n} foundations · ${n} applications`;
 return `<div class="channelBanner">
  <div><strong>${home?(ko?'20개 과목 · 167개 주제':'20 courses · 167 topics'):(ko?'한국어·영어 강의':'Korean and English lessons')}</strong>
   <p>${count}</p>
   <p>${channelNotice(lang)}</p></div></div>`;
}
function channelNotice(lang){
 return lang==='ko'?'내레이션을 다듬고 있습니다. 지금은 장면별 대본으로 학습할 수 있습니다.':
  'We are refining the narration. You can study each scene using the transcript in the meantime.';
}
function mountChannel(host,lang,index,part=0){
 const t=(a,b)=>lang==='ko'?a:b;
 const pair=channelLessons[lang][index];
 const labels=[t('기초 원리','Foundations'),t('심화 응용','Applications')];
 host.classList.add('channel');
 host.innerHTML=`<div class="channelTabs" role="tablist" aria-label="${t('강의 선택','Select lesson')}">
  ${labels.map((label,i)=>`<button type="button" id="track${i}" role="tab" aria-controls="lecturePanel">${label} <small>${channelClock(pair[i].seconds)}</small></button>`).join('')}
 </div><div id="lecturePanel" role="tabpanel" tabindex="0"></div>`;
 const buttons=[...host.querySelectorAll('[role=tab]')],panel=host.lastElementChild;
 function render(i){
  const film=pair[i];
  const title=channelText(film.title);
  host.dataset.track=i;
  buttons.forEach((b,j)=>{
   b.setAttribute('aria-selected',String(i===j));
   b.tabIndex=i===j?0:-1;
  });
  panel.setAttribute('aria-labelledby',buttons[i].id);
  panel.innerHTML=`<h3>${title}</h3>
   <p class="channelNote">${channelNotice(lang)}</p>
   <div class="channelTools"><strong>${t('장면별 대본','Scene transcript')}</strong><button type="button"></button></div>
   ${film.sections.map(([time,name,body,tag],k)=>`<details ${k===0?'open':''}>
    <summary><time>${channelClock(time)}</time>${channelText(name)}</summary>
    <div class="sceneBody"><p>${channelText(body)}</p>
    ${tag?`<p class="sceneTag">${channelText(tag)}</p>`:''}
</div>
   </details>`).join('')}`;
  const all=panel.querySelector('button'),scenes=[...panel.querySelectorAll('details')];
  const update=()=>all.textContent=scenes.every(s=>s.open)?t('모두 접기','Collapse all'):t('모두 펼치기','Expand all');
  scenes.forEach(s=>s.ontoggle=update);
  all.onclick=()=>{
   const open=scenes.some(s=>!s.open);
   scenes.forEach(s=>s.open=open);
   update();
  };
  update();
  document.querySelectorAll('.playlist [data-part]').forEach(link=>{
   if(+link.dataset.part===i)link.setAttribute('aria-current','true');
   else link.removeAttribute('aria-current');
  });
 }
 buttons.forEach((b,i)=>{
  b.onclick=()=>{if(+host.dataset.track!==i)render(i)};
  b.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();
   const next=e.key==='Home'?0:e.key==='End'?1:1-i;
   buttons[next].click();
   buttons[next].focus();
  };
 });
 render(part);
}
