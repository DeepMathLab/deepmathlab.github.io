"use strict";
const ko=document.documentElement.lang==="ko";
const menu=document.querySelector(".menu-toggle"),nav=document.querySelector("#navigation");
if(menu&&nav){
 const close=(focus=false)=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("open");if(focus)menu.focus()};
 document.documentElement.classList.add("nav-ready");
 menu.addEventListener("click",()=>{const on=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(on));nav.classList.toggle("open",on);if(on)nav.querySelector("a")?.focus()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true")close(true)});
 document.addEventListener("pointerdown",e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))close()});
 nav.querySelectorAll("a").forEach(el=>el.addEventListener("click",()=>close()));
}
const search=document.querySelector("#publication-search"),year=document.querySelector("#publication-year"),topic=document.querySelector("#publication-topic");
if(search&&year&&topic){
 const papers=[...document.querySelectorAll(".publication")], status=document.querySelector("#result-status"), reset=document.querySelector("#clear-search");
 const apply=()=>{let n=0;const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);for(const p of papers){const ok=terms.every(t=>p.dataset.search.includes(t))&&(year.value==="all"||year.value===p.dataset.year)&&(topic.value==="all"||topic.value===p.dataset.topic);p.hidden=!ok;if(ok)n++}status.textContent=ko?n+"편의 논문이 검색되었습니다.":n+" publication"+(n===1?"":"s")+" shown."};
 const params=new URLSearchParams(location.search);search.value=params.get("q")||"";if([...year.options].some(x=>x.value===params.get("year")))year.value=params.get("year");if([...topic.options].some(x=>x.value===params.get("topic")))topic.value=params.get("topic");apply();
 [search,year,topic].forEach(el=>el.addEventListener(el===search?"input":"change",apply));reset.addEventListener("click",()=>{search.value="";year.value=topic.value="all";apply();search.focus()});
}
document.querySelectorAll(".copy-citation").forEach(button=>button.addEventListener("click",async()=>{const block=button.closest("details"),status=block.querySelector(".copy-status"),code=block.querySelector("code");try{await navigator.clipboard.writeText(code.textContent);status.textContent=ko?" 복사했습니다.":" Copied."}catch{const range=document.createRange();range.selectNodeContents(code);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent=ko?" 인용 정보를 선택하여 복사해 주세요.":" Select and copy the citation."}}));
