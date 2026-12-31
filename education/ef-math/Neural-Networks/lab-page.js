(function showLab(saved){
 const mlp=!!get('playground');
 ko=new URLSearchParams(location.search).get('lang')!=='en';
 const lang=ko?'ko':'en';
 document.documentElement.lang=lang;
 document.title=(mlp?t('신경망 학습 실험실','Network playground'):t('트랜스포머 실험실','Transformer lab'))+' · Deep-Math Lab at KENTECH';
 const path=file()+'?unit='+(mlp?3:40)+'#architectureLab';
 const partner=(mlp?'transformer':'playground')+'.html?lang='+lang;
 const homePage='../'+file()+'#simulations';
 get('header').innerHTML=`<div class="wrap bar">
   <a class="brand" href="${homePage}"><img src="../shared/mark.svg" alt="" width="35" height="35"><span>Deep-Math Lab <small>at KENTECH</small></span></a>
   <nav><a href="${homePage}">${t('전체 실험','All labs')}</a><a href="${path}">${t('신경망 강의','Lessons')}</a>
   <a href="${partner}">${mlp?t('트랜스포머','Transformer'):t('신경망 학습','Network training')} ${icon('go',15)}</a></nav>
   <div class="languages">${icon('globe',17)}<a href="?lang=ko" lang="ko">한국어</a><i></i><a href="?lang=en" lang="en">EN</a></div></div>`;
 document.querySelectorAll('.languages a').forEach(a=>{
  if(a.lang===lang)a.setAttribute('aria-current','page');
  a.onclick=e=>{
   e.preventDefault();
   if(a.lang===lang)return;
   const next=new URL(location.href);
   next.searchParams.set('lang',a.lang);
   if(!mlp)return location.assign(next);
   const snapshot=get('playground').snapshot();
   history.replaceState(null,'',next);
   showLab(snapshot);
  };
 });
 get('footer').innerHTML=`<div class="wrap bar"><a class="link" href="${path}">${icon('back')} ${t('수업에서 원리 살펴보기','Explore the lesson')}</a><a class="link" href="#top">${t('맨 위로','Back to top')} ${icon('up')}</a></div>`;
 if(mlp)mountPlayground(get('playground'),ko,saved);
 else mountTransformer(get('transformer'),ko);
})();
