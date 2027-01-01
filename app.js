"use strict";
const siteLang=document.documentElement.lang,ko=siteLang==="ko";
const siteText=(key,fallback=key)=>window.DML_SITE_UI?.[siteLang]?.[key]??fallback;
const localePicker=document.querySelector(".locale-picker");
if(localePicker){document.addEventListener("pointerdown",e=>{if(!localePicker.contains(e.target))localePicker.open=false});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&localePicker.open){localePicker.open=false;localePicker.querySelector("summary").focus()}});localePicker.querySelectorAll("a").forEach(a=>{const u=new URL(a.href); if(location.search)u.search=location.search;if(location.hash)u.hash=location.hash;a.href=u.href;});}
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
 const apply=()=>{let n=0;const terms=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);for(const p of papers){const ok=terms.every(t=>p.dataset.search.includes(t))&&(year.value==="all"||year.value===p.dataset.year)&&(topic.value==="all"||topic.value===p.dataset.topic);p.hidden=!ok;if(ok)n++}status.textContent=ko?n+"편의 논문이 검색되었습니다.":siteText("{0} publications shown.",n+" publication"+(n===1?"":"s")+" shown.").replace("{0}",n.toLocaleString(siteLang))};
 const params=new URLSearchParams(location.search);search.value=params.get("q")||"";if([...year.options].some(x=>x.value===params.get("year")))year.value=params.get("year");if([...topic.options].some(x=>x.value===params.get("topic")))topic.value=params.get("topic");apply();
 [search,year,topic].forEach(el=>el.addEventListener(el===search?"input":"change",apply));reset.addEventListener("click",()=>{search.value="";year.value=topic.value="all";apply();search.focus()});
}
document.querySelectorAll(".copy-citation").forEach(button=>button.addEventListener("click",async()=>{const block=button.closest("details"),status=block.querySelector(".copy-status"),code=block.querySelector("code");try{await navigator.clipboard.writeText(code.textContent);status.textContent=ko?" 복사했습니다.":" "+siteText("Copied.")}catch{const range=document.createRange();range.selectNodeContents(code);const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);status.textContent=ko?" 인용 정보를 선택하여 복사해 주세요.":" "+siteText("Select and copy the citation.")}}));

// Research transformation map: select any node to expose its public research
// summary and illuminate its connections. Anchor fallbacks work without JS.
const researchMap=document.querySelector("#research-map");
if(researchMap){
 const canvas=researchMap.querySelector(".map-canvas"),nodes=[...researchMap.querySelectorAll(".map-node")],edges=[...researchMap.querySelectorAll(".map-edge")],panels=[...researchMap.querySelectorAll(".map-panel")];
 function selectMap(id){
   if(!panels.some(p=>p.dataset.mapPanel===id))return;
   const related=new Set();
   for(const edge of edges){const hit=edge.dataset.from===id||edge.dataset.to===id;edge.classList.toggle("is-related",hit);if(hit)related.add(edge.dataset.from===id?edge.dataset.to:edge.dataset.from)}
   const secondary=new Set();
   if(id.startsWith("t-")||id.startsWith("c-")){
      for(const edge of edges){
        const a=edge.dataset.from,b=edge.dataset.to;
        if(a.startsWith("p-")&&related.has(b)){edge.classList.add("is-secondary");secondary.add(a)}
        else edge.classList.remove("is-secondary");
      }
   }else for(const edge of edges)edge.classList.remove("is-secondary");
   canvas.classList.toggle("has-selection",id!=="mission");
   for(const item of researchMap.querySelectorAll("[data-map-select]")){
     const active=item.dataset.mapSelect===id;
     item.classList.toggle("is-active",active);
     if(item.matches(".map-node,.map-mobile-node")){item.classList.toggle("is-related",(related.has(item.dataset.mapSelect)||secondary.has(item.dataset.mapSelect)));if(active)item.setAttribute("aria-current","true");else item.removeAttribute("aria-current")}
   }
   for(const p of panels)p.hidden=p.dataset.mapPanel!==id;
 }
 researchMap.addEventListener("click",event=>{const link=event.target.closest("[data-map-select]");if(!link||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();selectMap(link.dataset.mapSelect);if(matchMedia("(max-width:1330px)").matches&&link.dataset.mapSelect!=="mission")researchMap.querySelector(".map-information").scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})});
 let graphZoom=1;
 researchMap.querySelectorAll("[data-map-zoom]").forEach(button=>button.addEventListener("click",()=>{
   graphZoom=button.dataset.mapZoom==="fit"?1:Math.min(1.8,Math.max(1,graphZoom+(button.dataset.mapZoom==="in"?.2:-.2)));
   canvas.style.width=(graphZoom*100)+"%";
   canvas.style.minWidth=(graphZoom*1100)+"px";
   const scroll=researchMap.querySelector(".map-scroll");
   if(graphZoom===1){scroll.scrollLeft=0;scroll.scrollTop=0}
   researchMap.querySelector('[data-map-zoom="out"]').disabled=graphZoom<=1;
   researchMap.querySelector('[data-map-zoom="in"]').disabled=graphZoom>=1.8;
 }));
 researchMap.querySelector('[data-map-zoom="out"]').disabled=true;
 const requestedNode=new URLSearchParams(location.search).get("node");
 selectMap(panels.some(p=>p.dataset.mapPanel===requestedNode)?requestedNode:"mission");
}
function expandResearchAnchor(){
 if(!location.hash)return;
 let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return}
 if(!target)return;
 let parent=target.closest("details.research-group");
 if(parent&&!parent.open){parent.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:"start"}))}
}
if(document.querySelector(".research-groups")){
 addEventListener("hashchange",expandResearchAnchor);
 expandResearchAnchor();
 document.addEventListener("click",event=>{const link=event.target.closest('a[href^="#"]');if(!link)return;let target;try{target=document.getElementById(decodeURIComponent(link.hash.slice(1)))}catch{return}const group=target?.closest("details.research-group");if(group)group.open=true});
}
