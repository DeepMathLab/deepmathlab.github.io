function odeLessonCard(lesson,index){
 const pair=channelLessons[lang][index];
 return `<div>
   <button class="lesson item-${index}" data-lesson="${index}">
    <span class="cover"><span class="tag">${tr('주제','Topic')} 0${index+1}</span>${cover(index)}
     <span class="duration">${icon('play',12)} ${tr('기초 · 응용','Foundations · Applications')}</span>
    </span><strong>${local(lesson.title)}</strong><span class="intro">${local(lesson.intro)}</span>
   </button>
   <div class="odeTracks">${pair.map((film,part)=>`<button data-lesson="${index}" data-part="${part}">
    <b>${part?tr('심화 응용','Applications'):tr('기초 원리','Foundations')} · ${channelClock(film.seconds)}</b>${channelText(film.title)}
   </button>`).join('')}</div>
 </div>`;
}
