/* Dependency-free perspective globe. Data and semantic relation types are separate from rendering. */
(() => {
'use strict';
const D=window.DML_ATLAS, $=s=>document.querySelector(s);
const canvas=$('#atlas-canvas');if(!D||!canvas)return;
const lang=document.documentElement.lang,ko=lang==='ko',I=window.DML_ATLAS_I18N||{},li=(I.languages||[]).indexOf(lang);
const T=(e,k=e)=>ko?k:li>=0?(I.ui?.[e]?.[li]??e):e;
const localizedRegion=code=>{try{return new Intl.DisplayNames([lang],{type:'region'}).of(code)||code}catch{return code}};
const label=n=>{if(ko)return n.ko||n.en;if(li<0)return n.en;if(n.kind==='region'&&n.meta)return localizedRegion(n.meta);if(n.names){const item=n.names.find(x=>x.lang===lang||x.lang?.split('-')[0]===lang);if(item?.value)return item.value}return I.labels?.[n.id]?.[li]??(n.id==='sector-organizations'?T('Other research organizations'):n.en)};
const groupLabel=g=>label({...g,id:'sector-'+g.id,kind:'sector'});
function description(n){
 if(ko)return n.dk||n.de;if(li<0)return n.de;
 if(n.id.startsWith('ror-'))return T('Live ROR directory record; official organization information only. No specific program or partnership asserted.');
 if(n.kind==='university')return localizedRegion(n.meta||'')+' · '+T('Visit the official website to explore departments and programs; no affiliation with the lab is implied.');
 const direct=T(n.de);if(direct!==n.de)return direct;
 if(n.id.startsWith('msc-'))return T('MSC2020 primary area {0} · abbreviated label.').replace('{0}',n.id.slice(4));
 if(n.de.startsWith('Illustrative course topic in ')||n.de.startsWith('Illustrative research direction in ')){
   const parent=nodes.get('d-'+n.id.replace(/^(course|research)-/,'').replace(/-\d+$/,''));
   if(parent)return T(n.kind==='course'?'Illustrative course topic in {0}.':'Illustrative research direction in {0}.').replace('{0}',label(parent));
 }
 return T('Explore relevant mathematical foundations and applications.');
}
D.groups=[...D.groups,{id:'organizations',en:'Other research organizations',ko:'기타 연구기관',color:'#8fb8cd',de:'Public registry entries beyond educational institutions and companies.',dk:'교육기관·기업 이외의 공개 연구기관 등록 기록입니다.'}];
D.nodes=[...D.nodes,{id:'sector-organizations',kind:'sector',sector:'organizations',en:'Other research organizations',ko:'기타 연구기관',de:'Public registry entries beyond educational institutions and companies.',dk:'교육기관·기업 이외의 공개 연구기관 등록 기록입니다.'}];
D.edges=[...D.edges,{a:'root',b:'sector-organizations',rel:'domain'}];
const C=canvas.getContext('2d',{alpha:true});if(!C)return;
const groups=new Map(D.groups.map(g=>[g.id,g])),nodes=new Map(D.nodes.map(n=>[n.id,{...n}])),edges=D.edges.map(e=>({...e}));
const adj=new Map(), addAdj=e=>{if(!adj.has(e.a))adj.set(e.a,[]);if(!adj.has(e.b))adj.set(e.b,[]);adj.get(e.a).push([e.b,e.rel]);adj.get(e.b).push([e.a,e.rel]);};edges.forEach(addAdj);
const kinds={
root:T('Foundation','수학의 중심'),sector:T('Domain','영역'),method:T('Mathematical method','수학적 방법'),discipline:T('Discipline','학문'),course:T('Course topic','교과목'),research:T('Research topic','연구 분야'),region:T('Country / region','국가·지역'),university:T('University / institute','대학·기관'),pathway:T('Academic pathway','학문 경로'),industry:T('Industry','산업'),company:T('Company','기업'),registry:T('ROR record','ROR 기관'),organization:T('Research organization','연구기관')};
const rels={domain:T('Domains & fields','학문 영역'),method:T('Mathematical methods','수학적 방법'),course:T('Course topics','교과목'),research:T('Research directions','연구 방향'),taxonomy:T('MSC2020 research areas','MSC2020 연구 분류'),directory:T('Directory connections','기관 목록'),pathway:T('Explore academic pathways','학문 경로 탐색'),verified:T('Official academic records','공식 학과·연구 안내'),application:T('Industrial application examples','산업 응용 예시'),interdisciplinary:T('Interdisciplinary connections','학제간 연결')};
const rank={root:100,sector:90,method:65,discipline:60,industry:60,pathway:52,region:45,company:34,university:33,course:20,research:20,registry:80,organization:34};
const color=n=>n.id==='root'?'#f1d18d':groups.get(n.sector)?.color||'#b9cde1';
let yaw=.29,pitch=-.11,zoom=1,selected='root',filter='all',sector='all',spin=false,drag=false,hover=null,frame=0,points=[],w=0,h=0,dpr=1;
let pointers=new Map(),lastPinch=null,moved=false,startXY=null,raf=0,dirty=true,anim=null;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));const vec=(lat,lon)=>[Math.sin(lon)*Math.cos(lat),Math.sin(lat),Math.cos(lon)*Math.cos(lat)];
const norm=v=>{let s=Math.hypot(...v)||1;return v.map(x=>x/s)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const anchorAngles={math:[.12,.02],computing:[.6,.88],physical:[.69,-.89],engineering:[-.2,.90],energy:[-.67,.07],life:[-.2,-1.12],society:[.48,2.27],humanities:[.4,-2.25],university:[-.56,2.6],industry:[-.52,-2.6],organizations:[.85,2.7]};
const anchors=new Map(D.groups.map(g=>[g.id,vec(...anchorAngles[g.id])]));
// Phyllotaxis provides deterministic spacing within a surface patch; every point is a true 3-D unit vector.
function cap(base,i,total,radius=.44,offset=0.13){
 const u=norm(cross(Math.abs(base[1])>.92?[1,0,0]:[0,1,0],base)),v=norm(cross(base,u));
 const t=radius*Math.sqrt((i+.65)/(total+.4)),q=i*2.399963229728653+offset;
 return norm(base.map((x,k)=>x*Math.cos(t)+(u[k]*Math.cos(q)+v[k]*Math.sin(q))*Math.sin(t)));
}
function layout(){
 for(const [id,base] of anchors){
 const list=[...nodes.values()].filter(n=>n.sector===id&&n.kind!=='root'&&n.kind!=='sector');
 const important=list.filter(n=>['method','discipline','industry','region','pathway'].includes(n.kind));
 const small=list.filter(n=>!important.includes(n));
 for(const [i,n] of important.entries())n.pos=cap(base,i,important.length,.39,id.length);
 for(const [i,n] of small.entries()){const parent=(adj.get(n.id)||[]).map(([x])=>nodes.get(x)).find(x=>x&&x.sector===id&&important.includes(x));n.pos=parent?cap(parent.pos,i,small.length,.17+i%4*.021,id.length*.7):cap(base,i,small.length,.48,id.length*2)}
 nodes.get('sector-'+id).pos=base;
 }
 nodes.get('root').pos=[0,0,0];
}
layout();
function rot(v,ya=yaw,pi=pitch){const c=Math.cos(ya),s=Math.sin(ya),a=v[0]*c+v[2]*s,b=v[1],z=-v[0]*s+v[2]*c;let k=Math.cos(pi),l=Math.sin(pi);return [a,b*k-z*l,b*l+z*k]}
function proj(v){const [x,y,z]=rot(v);const scale=3.6/(3.6-z),rad=Math.min(w,h)*.375*zoom;return{x:w/2+x*rad*scale,y:h/2-y*rad*scale,z,scale}}
function allowed(n){if(n.kind==='root')return true;if(sector!=='all'&&n.sector!==sector)return false;if(filter==='all')return true;if(n.kind==='sector')return filter==='university'?n.sector==='university':filter==='company'?n.sector==='industry':filter==='organizations'?n.sector==='organizations':true;if(filter==='fields')return ['method','discipline','pathway','industry','region'].includes(n.kind);if(filter==='university')return ['university','region','pathway','registry'].includes(n.kind)&&n.sector==='university';if(filter==='company')return ['company','industry','registry'].includes(n.kind)&&n.sector==='industry';if(filter==='organizations')return n.sector==='organizations'&&['registry','organization'].includes(n.kind);return n.kind===filter||n.kind==='discipline'||n.kind==='method'}
function rgba(hex,a){let z=hex.slice(1);return 'rgba('+parseInt(z.slice(0,2),16)+','+parseInt(z.slice(2,4),16)+','+parseInt(z.slice(4,6),16)+','+a+')'}
function line(p,q,stroke,alpha=1,width=1){C.globalAlpha=alpha;C.strokeStyle=stroke;C.lineWidth=width;C.beginPath();C.moveTo(p.x,p.y);C.lineTo(q.x,q.y);C.stroke();C.globalAlpha=1;}
function curve(a,b,stroke,alpha,width,steps=10){
 // A straight 3D interpolation is normalized into a surface arc. Root-to-surface spokes remain radial.
 if(a.id==='root'||b.id==='root'){line(proj(a.pos),proj(b.pos),stroke,alpha,width);return;}
 let last=null;for(let k=0;k<=steps;k++){let t=k/steps,v=norm(a.pos.map((x,i)=>x*(1-t)+b.pos[i]*t)),p=proj(v);if(last){let dim=(p.z+last.z)<-.10?.22:1;line(last,p,stroke,alpha*dim,width);}last=p}
}
function grid(){
 const rad=Math.min(w,h)*.375*zoom,center=w/2,cy=h/2,edge=rad*Math.sqrt(3.6**2/(3.6**2-1));
 if(edge>0){
 const fill=C.createRadialGradient(center-rad*.32,cy-rad*.3,rad*.03,center,cy,edge);fill.addColorStop(0,'#506f8c25');fill.addColorStop(.65,'#708cab10');fill.addColorStop(1,'#6d90b335');C.fillStyle=fill;C.beginPath();C.arc(center,cy,edge,0,Math.PI*2);C.fill();
 C.strokeStyle='#a1c4df55';C.lineWidth=1;C.stroke();
 C.strokeStyle='#a1c4df1d';C.beginPath();C.arc(center,cy,edge+6,0,Math.PI*2);C.stroke();
 }
 function gline(seq){let q=null;for(const v of seq){const p=proj(v);if(q)line(q,p,'#8cacc8',p.z+q.z>0?.14:.045,.7);q=p;}}
 for(let deg=-60;deg<=60;deg+=30){let seq=[];for(let i=0;i<=96;i++)seq.push(vec(deg*Math.PI/180,i*Math.PI/48));gline(seq)}
 for(let deg=0;deg<360;deg+=30){let seq=[];for(let i=0;i<=60;i++)seq.push(vec(-Math.PI/2+i*Math.PI/60,deg*Math.PI/180));gline(seq)}
}
const rr=n=>({root:8,sector:5.8,method:3.7,discipline:3.5,industry:3.5,pathway:3,region:2.8,company:2.4,university:2.4,course:1.6,research:1.7,registry:4,organization:4}[n.kind]||2);
function render(){
 dirty=false;C.setTransform(dpr,0,0,dpr,0,0);C.clearRect(0,0,w,h);grid();
 const rel=new Set([selected,...(adj.get(selected)||[]).map(x=>x[0])]),active=selected!=='root';
 const shown=new Set([...nodes.values()].filter(n=>allowed(n)||rel.has(n.id)&&active).map(n=>n.id));
 points=[...nodes.values()].filter(n=>shown.has(n.id)).map(n=>({n,...proj(n.pos)})).sort((a,b)=>a.z-b.z);
 for(const e of edges){if(!shown.has(e.a)||!shown.has(e.b))continue;const a=nodes.get(e.a),b=nodes.get(e.b),sel=e.a===selected||e.b===selected;
 if(active&&!sel&&!(rel.has(e.a)&&rel.has(e.b)))continue;
 const primary=a.kind==='root'||b.kind==='root'||a.kind==='sector'||b.kind==='sector';
 if(!sel&&!active&&!primary&&zoom<1.25){const aa=rot(a.pos),bb=rot(b.pos);if(aa[2]+bb[2]<.35)continue;}
 let op=sel?(active?.76:.23):active?.14:(primary?.115:.043);
 curve(a,b,sel&&active?'#f3d59a':color(b),op,sel&&active?1.35:.65,sel?12:5);
 }
 for(const p of points){let n=p.n,sel=n.id===selected,em=active&&rel.has(n.id),back=p.z<-.05&&n.kind!=='root';let r=rr(n)*clamp(p.scale*.86+.18,.72,1.35)*clamp(zoom,.85,1.65);
 p.radius=Math.max(r,1.5);if(!sel&&active&&!em)p.radius*=.68;
 if(sel||em||n.kind==='sector'){C.beginPath();C.arc(p.x,p.y,p.radius+3,0,Math.PI*2);C.fillStyle=rgba(color(n),sel?.23:em?.16:.1);C.fill()}
 C.beginPath();C.arc(p.x,p.y,sel?p.radius+1:p.radius,0,Math.PI*2);C.fillStyle=rgba(sel?'#f6db9f':color(n),sel?1:active&&!em?.16:back?.28:.83);C.fill();
 if(sel){C.beginPath();C.arc(p.x,p.y,p.radius+7,0,Math.PI*2);C.lineWidth=1.2;C.strokeStyle='#f1d18dcc';C.stroke()}
 }
 // Geometry-based label decluttering: selected and high-level nodes win collision tests.
 const boxes=[];const candidates=points.filter(p=>p.n.id===selected||p.n.kind==='root'&&!active||(p.z>.05&&(p.n.kind==='sector'||(!active&&['method','discipline','industry'].includes(p.n.kind)&&zoom>=.9)||(active&&rel.has(p.n.id))||(zoom>1.85&&!active))));
 candidates.sort((a,b)=>(b.n.id===selected?1000:rank[b.n.kind])+b.z*7-((a.n.id===selected?1000:rank[a.n.kind])+a.z*7));
 let count=0;for(const p of candidates){let n=p.n,sel=n.id===selected,core=n.kind==='root',major=n.kind==='sector',fs=core?clamp(w*.024,15,25):sel?15:major?clamp(w*.017,11,17):rank[n.kind]>=60?12:10.5;
 if(!sel&&count>(zoom>1.8?40:24))break;if(active&&!rel.has(n.id)&&!major)continue;
 C.font=(core||sel||major?'700 ':'500 ')+fs+'px system-ui, sans-serif';C.direction='ltr';let txt=label(n),max=n.kind==='root'?30:sel?42:26;const chars=[...txt];if(chars.length>max)txt=chars.slice(0,max-1).join('')+'…';C.textAlign='left';C.direction=lang==='ar'?'rtl':'ltr';
 const tw=C.measureText(txt).width+10;let x=core?p.x-tw/2:p.x+p.radius+7,y=p.y-fs/2-4;
 if(x+tw>w-6)x=p.x-tw-p.radius-6;
 if(y<35||y+fs+8>h-30||x<3||x+tw>w-3)continue;
 let box={x,y,w:tw,h:fs+9};if(!sel&&boxes.some(b=>b.x<box.x+box.w&&b.x+b.w>box.x&&b.y<box.y+box.h&&b.y+b.h>box.y))continue;
 boxes.push(box);count++;C.textBaseline='middle';C.lineWidth=core?5:3;C.strokeStyle='#091322dd';C.strokeText(txt,x+4,y+fs/2+3);C.fillStyle=sel||core?'#f5da9a':major?color(n):'#d6e2ef';C.fillText(txt,x+4,y+fs/2+3);
 }
 $('#atlas-visible-count').textContent=shown.size+' '+T('nodes','노드');$('#atlas-zoom-label').textContent=Math.round(zoom*100)+'%';
}
function draw(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(now){raf=0;if(spin&&!drag&&!anim){yaw+=.0028;dirty=true}if(anim){let t=clamp((now-anim.start)/450,0,1),v=1-(1-t)**3;yaw=anim.y0+anim.dy*v;pitch=anim.p0+(anim.p1-anim.p0)*v;dirty=true;if(t===1)anim=null}if(dirty)render();if(spin||anim)draw()}
function redraw(){dirty=true;draw()}
const resize=()=>{let rect=canvas.getBoundingClientRect();w=Math.max(1,rect.width);h=Math.max(1,rect.height);dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);redraw()};
if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas);else window.addEventListener('resize',resize);resize();
function elem(tag,txt,cls){const el=document.createElement(tag);if(txt!==undefined)el.textContent=txt;if(cls)el.className=cls;return el;}
function pip(n){const i=elem('i',undefined,'atlas-pip');i.style.backgroundColor=color(n);return i;}
function safeURL(url){try{const u=new URL(url);return u.protocol==='https:'||u.protocol==='http:'?u.href:''}catch{return ''}}
function link(url,txt){let a=elem('a',txt);a.href=safeURL(url)||'#';a.target='_blank';a.rel='noopener noreferrer';return a}
function selectNode(id,focus=false){if(!nodes.has(id))return;selected=id;hover=null;$('#atlas-tooltip').hidden=true;
 if(focus&&id!=='root'){let v=nodes.get(id).pos,t=yaw+Math.atan2(Math.sin(-Math.atan2(v[0],v[2])-yaw),Math.cos(-Math.atan2(v[0],v[2])-yaw));let pi=Math.atan2(v[1],Math.hypot(v[0],v[2]));if(matchMedia('(prefers-reduced-motion: reduce)').matches){yaw=t;pitch=pi}else anim={start:performance.now(),y0:yaw,dy:t-yaw,p0:pitch,p1:pi};spin=false;$('#atlas-spin').setAttribute('aria-pressed','false')}
 updatePanel();redraw();}
function updatePanel(){const n=nodes.get(selected),box=$('#atlas-info'),list=$('#atlas-neighbors');box.replaceChildren();list.replaceChildren();
 let eyebrow=elem('div',undefined,'atlas-eyebrow');eyebrow.append(pip(n),elem('span',kinds[n.kind]||n.kind));box.append(eyebrow,elem('h2',label(n)),elem('p',description(n)));if(n.meta)box.append(elem('p',/^[A-Z]{2}$/.test(n.meta)?localizedRegion(n.meta):n.meta,'atlas-small'));
 if(n.url&&safeURL(n.url))box.append(link(n.url,T('Visit source / official site ↗','출처·공식 사이트 ↗')));
 let con=adj.get(n.id)||[];box.append(elem('div',con.length+' '+T('connected nodes','연결 노드'),'atlas-neighbor-count'));
 const grouped=new Map();for(const [id,rel] of con){if(!grouped.has(rel))grouped.set(rel,[]);grouped.get(rel).push(nodes.get(id))}
 for(const [key,vs] of grouped){list.append(elem('h3',rels[key]||key));for(const v of vs.sort((a,b)=>rank[b.kind]-rank[a.kind]||label(a).localeCompare(label(b),lang))){let btn=elem('button');btn.type='button';btn.dataset.node=v.id;btn.append(pip(v),elem('span',label(v)),elem('small','↗'));btn.addEventListener('click',()=>selectNode(v.id,true));list.append(btn)}}
 if(!con.length)list.append(elem('p',T('Choose a domain to explore more.','영역을 선택해 더 탐색하세요.')));
}
function getPoint(e){const rect=canvas.getBoundingClientRect();return{x:e.clientX-rect.left,y:e.clientY-rect.top}}
function findHit(pt){let best=null,score=Infinity;for(const p of points){let d=Math.hypot(pt.x-p.x,pt.y-p.y),hit=Math.max(7,p.radius+5);if(d<=hit){let s=d-(p.n.id===selected?3:0)-p.z*2;if(s<score){score=s;best=p}}}return best}
function zoomBy(f){zoom=clamp(zoom*f,.55,3.6);redraw()}
canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,getPoint(e));drag=true;moved=false;startXY=getPoint(e);anim=null;spin=false;$('#atlas-spin').setAttribute('aria-pressed','false');$('#atlas-tooltip').hidden=true});
canvas.addEventListener('pointermove',e=>{const pt=getPoint(e);if(pointers.has(e.pointerId)){let old=pointers.get(e.pointerId);pointers.set(e.pointerId,pt);if(pointers.size>1){const [a,b]=pointers.values(),dist=Math.hypot(a.x-b.x,a.y-b.y);if(lastPinch)zoomBy(dist/lastPinch);lastPinch=dist;moved=true;}else{let dx=pt.x-old.x,dy=pt.y-old.y;if(Math.hypot(pt.x-startXY.x,pt.y-startXY.y)>4)moved=true;yaw+=dx*.007/Math.sqrt(zoom);pitch=clamp(pitch+dy*.007/Math.sqrt(zoom),-Math.PI/2,Math.PI/2);redraw()}return}
 const hit=findHit(pt);hover=hit?.n||null;const tip=$('#atlas-tooltip');tip.hidden=!hit;if(hit){tip.textContent=label(hit.n);tip.style.left=clamp(pt.x+12,5,w-155)+'px';tip.style.top=clamp(pt.y-30,8,h-50)+'px'}});
function end(e){let pt=getPoint(e);if(pointers.has(e.pointerId))pointers.delete(e.pointerId);if(!pointers.size){if(!moved&&e.type==='pointerup'){const hit=findHit(pt);if(hit)selectNode(hit.n.id,false)}drag=false;lastPinch=null;}else moved=true;}
canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);canvas.addEventListener('pointerleave',()=>{$('#atlas-tooltip').hidden=true;hover=null});
canvas.addEventListener('dblclick',e=>{const hit=findHit(getPoint(e));if(hit){selectNode(hit.n.id,true);zoomBy(1.15)}});
canvas.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(-e.deltaY*.001))},{passive:false});
canvas.addEventListener('keydown',e=>{let k=e.key;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(k))e.preventDefault();else return;anim=null;if(k==='ArrowLeft')yaw-=.12;if(k==='ArrowRight')yaw+=.12;if(k==='ArrowUp')pitch=clamp(pitch-.12,-Math.PI/2,Math.PI/2);if(k==='ArrowDown')pitch=clamp(pitch+.12,-Math.PI/2,Math.PI/2);if(k==='+'||k==='=')zoomBy(1.2);if(k==='-')zoomBy(1/1.2);if(k==='Home')reset();redraw()});
function reset(){yaw=.29;pitch=-.11;zoom=1;filter='all';sector='all';spin=false;anim=null;$('#atlas-kind').value='all';$('#atlas-sector').value='all';$('#atlas-spin').setAttribute('aria-pressed','false');$('#atlas-search').value='';$('#atlas-results').hidden=true;selectNode('root');updateLegend();}
$('#atlas-zoom-in').addEventListener('click',()=>zoomBy(1.23));$('#atlas-zoom-out').addEventListener('click',()=>zoomBy(1/1.23));$('#atlas-reset').addEventListener('click',reset);$('#atlas-spin').addEventListener('click',()=>{spin=!spin;$('#atlas-spin').setAttribute('aria-pressed',String(spin));draw()});
function updateLegend(){const box=$('#atlas-legend');box.replaceChildren();for(const g of D.groups){const b=elem('button');b.type='button';b.setAttribute('aria-pressed',String(sector===g.id));b.append(pip(nodes.get('sector-'+g.id)),elem('span',groupLabel(g)));b.onclick=()=>{sector=sector===g.id?'all':g.id;$('#atlas-sector').value=sector;selectNode(sector==='all'?'root':'sector-'+g.id,sector!=='all');updateLegend()};box.append(b)}}
for(const g of D.groups){let opt=elem('option',groupLabel(g));opt.value=g.id;$('#atlas-sector').append(opt)}
$('#atlas-kind').addEventListener('change',e=>{filter=e.target.value;if(filter==='university')sector='university';if(filter==='company')sector='industry';if(filter==='organizations')sector='organizations';if(!['university','company','organizations'].includes(filter))sector='all';$('#atlas-sector').value=sector;selectNode(sector==='all'?'root':'sector-'+sector,true);updateLegend()});
$('#atlas-sector').addEventListener('change',e=>{sector=e.target.value;selectNode(sector==='all'?'root':'sector-'+sector,sector!=='all');updateLegend()});
const search=$('#atlas-search'),res=$('#atlas-results');
function match(q){const lower=s=>String(s??'').normalize('NFKC').toLocaleLowerCase(lang),q1=lower(q.trim()),terms=q1.split(/\s+/).filter(Boolean);if(!terms.length)return[];
 const names=n=>[label(n),n.en,n.ko,n.meta,kinds[n.kind],...(n.names||[]).map(x=>x.value)].map(lower);
 return [...nodes.values()].filter(n=>terms.every(t=>names(n).join(' ').includes(t))).sort((a,b)=>{let score=n=>(names(n).some(t=>t===q1)?500:0)+(names(n).some(t=>t.startsWith(q1))?100:0)+rank[n.kind];return score(b)-score(a)}).slice(0,35)}
function displayResults(){const q=search.value.trim();res.replaceChildren();if(!q){res.hidden=true;return}res.hidden=false;let found=match(q);if(!found.length){res.append(elem('p',T('No local match. Try the global registry below.','지도에 없습니다. 아래 세계 기관 검색을 이용해 보세요.'),'atlas-small'));return}for(const n of found){let b=elem('button');b.type='button';b.dataset.node=n.id;b.append(elem('span',label(n)),elem('small',kinds[n.kind]));b.onclick=()=>focusSearch(n);res.append(b)}}
function focusSearch(n){sector='all';filter='all';$('#atlas-sector').value='all';$('#atlas-kind').value='all';search.value=label(n);res.hidden=true;selectNode(n.id,true);updateLegend();}
search.addEventListener('input',displayResults);search.addEventListener('focus',displayResults);search.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();let m=match(search.value)[0];if(m)focusSearch(m)}if(e.key==='Escape')res.hidden=true});$('#atlas-search-go').onclick=()=>{let m=match(search.value)[0];if(m)focusSearch(m);else displayResults()};document.addEventListener('click',e=>{if(!e.target.closest('.atlas-search-wrap'))res.hidden=true});
function stats(){ $('#atlas-stat-nodes').textContent=nodes.size.toLocaleString(lang);$('#atlas-stat-edges').textContent=edges.length.toLocaleString(lang)}
function addRegistry(item){const id='ror-'+item.id.split('/').pop();let n=nodes.get(id);if(!n){const types=item.types||[],sec=types.includes('education')?'university':types.includes('company')?'industry':'organizations',names=item.names||[],display=names.find(x=>x.types?.includes('ror_display'))?.value||names[0]?.value||item.id,korean=names.find(x=>x.lang==='ko')?.value||display,loc=item.locations?.[0]?.geonames_details||{},country=loc.country_code||loc.country_name||'';
 n={id,en:display,ko:korean,names,kind:'registry',sector:sec,de:'Live ROR directory record; official organization information only. No specific program or partnership asserted.',dk:'공개 ROR 기관 기록입니다. 특정 학과 개설 또는 제휴를 의미하지 않습니다.',meta:country,url:safeURL(item.id)};nodes.set(id,n);let e={a:'sector-'+sec,b:id,rel:'directory'};edges.push(e);addAdj(e);layout();stats()}focusSearch(n);document.querySelector('.atlas-section').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});}
const rorResults=$('#atlas-ror-results'),rorForm=$('#atlas-ror-form');let request=0;
rorForm.addEventListener('submit',async e=>{e.preventDefault();const query=$('#atlas-ror-input').value.trim(),type=$('#atlas-ror-kind').value;if(query.length<2)return;const num=++request;rorResults.replaceChildren(elem('p',T('Searching the public registry…','공개 기관 등록부 검색 중…')));const u=new URL('https://api.ror.org/v2/organizations');u.searchParams.set('query',query);if(type!=='all')u.searchParams.set('filter','types:'+type);
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
 try{const response=await fetch(u,{signal:controller.signal,credentials:'omit'});if(!response.ok)throw Error('HTTP '+response.status);const j=await response.json();if(num!==request)return;rorResults.replaceChildren(elem('p',T('Matching records: ','검색 결과: ')+(j.number_of_results??j.items?.length??0)+' · '+T('First 20 shown','최대 20개 표시'),'atlas-small'));
 for(const item of (j.items||[]).slice(0,20)){let name=item.names?.find(x=>x.types?.includes('ror_display'))?.value||item.names?.[0]?.value||item.id,country=localizedRegion(item.locations?.[0]?.geonames_details?.country_code||item.locations?.[0]?.geonames_details?.country_name||''),wrap=elem('div',undefined,'atlas-ror-result'),left=elem('div');left.append(elem('h4',name),elem('small',country+' · '+(item.types||[]).map(type=>T(type)).join(', ')),elem('br'),link(item.id,'ROR ↗'));let b=elem('button',T('Add to sphere','구체에 추가'));b.type='button';b.onclick=()=>addRegistry(item);wrap.append(left,b);rorResults.append(wrap)}if(!(j.items||[]).length)rorResults.append(elem('p',T('No records found. Try a broader name.','검색 결과가 없습니다. 다른 이름을 사용해 보세요.')))}
 catch(err){if(num===request){rorResults.replaceChildren(elem('p',T('The live registry is unavailable or blocked by your browser. The curated map still works; search ROR directly.','실시간 등록부가 일시적으로 응답하지 않거나 브라우저에서 차단되었습니다. 지도는 계속 이용할 수 있으며 ROR에서 직접 검색할 수 있습니다.')),link('https://ror.org/search',T('Open official ROR search ↗','ROR 공식 검색 열기 ↗')))}}finally{clearTimeout(timer)}
});
stats();updateLegend();updatePanel();redraw();
})();
