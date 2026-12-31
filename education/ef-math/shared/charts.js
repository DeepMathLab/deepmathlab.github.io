// Values for calculations never use the rounded display strings.
const {sin,cos,PI,exp,sqrt,abs,hypot}=Math;
const rad=a=>a*PI/180;
function fmt(x,k=3){
 if(x!==0 && abs(x)<10**-k && abs(x)>1e-12) return x.toExponential(2).replace('e-',' × 10^−');
 return String(+x.toFixed(k)).replace('-','−');
}
const blue='#1c57c6',orange='#d45918',green='#008572',slate='#5a6e8a',violet='#8845b2';
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
class Graph {
 constructor(x0,x1,y0,y1,xLabel,yLabel,nx=4,ny=4,equal=false){
   this.label=t('가로축 '+xLabel+' · 세로축 '+yLabel,'Horizontal axis '+xLabel+', vertical axis '+yLabel);
   this.x0=x0; this.x1=x1; this.y0=y0; this.y1=y1;
   const w=485,h=240;
   let sx=w/(x1-x0),sy=h/(y1-y0);
   if(equal) sx=sy=Math.min(sx,sy);
   this.X=x=>+(295+(x-(x0+x1)/2)*sx).toFixed(2);
   this.Y=y=>+(149-(y-(y0+y1)/2)*sy).toFixed(2);
   const left=this.X(x0),right=this.X(x1),top=this.Y(y1),bottom=this.Y(y0);
   this.grid=`<defs><clipPath id="frame"><rect x="${left-3}" y="${top-3}" width="${right-left+6}" height="${bottom-top+6}"/></clipPath></defs>
    <text x="${left}" y="18">${yLabel}</text><text x="${right}" y="318" text-anchor="end">${xLabel}</text>`;
   const ticks=Array.isArray(nx)?nx:range(nx+1,i=>x0+(x1-x0)*i/nx);
   for(const v of ticks){
    const x=this.X(v);
    this.grid+=`<path d="M${x} ${top}V${bottom}" stroke="${abs(v)<1e-9?'#91a6bd':'#dfe7ef'}"/>
      <text x="${x}" y="${bottom+23}" text-anchor="middle">${fmt(v,2)}</text>`;
   }
   for(let i=0;i<=ny;i++){
    const v=y0+(y1-y0)*i/ny,y=this.Y(v);
    this.grid+=`<path d="M${left} ${y}H${right}" stroke="${abs(v)<1e-9?'#91a6bd':'#dfe7ef'}"/>
      <text x="${left-9}" y="${i===0?y-2:y+5}" text-anchor="end">${fmt(v,2)}</text>`;
   }
   this.content='';
 }
 line(points,color=blue,width=3,dash=''){
   const coords=points.map(([x,y])=>this.X(x)+','+this.Y(y)).join(' ');
   this.content+=`<polyline points="${coords}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash}"/>`;
 }
 area(points,color=blue,opacity=.16){
   const coords=points.map(([x,y])=>this.X(x)+','+this.Y(y)).join(' ');
   this.content+=`<polygon points="${coords}" fill="${color}" opacity="${opacity}"/>`;
 }
 bar(x,width,end,color=blue,start=0){
   this.area([[x-width/2,start],[x-width/2,end],[x+width/2,end],[x+width/2,start]],color,.84);
 }
 dot(x,y,color=orange,r=5){
   this.content+=`<circle cx="${this.X(x)}" cy="${this.Y(y)}" r="${r}" fill="${color}" stroke="white" stroke-width="1.8"/>`;
 }
 curve(fn,color=blue,a=this.x0,b=this.x1,dash=''){
   this.line(range(181,i=>{const x=a+(b-a)*i/180;return [x,fn(x)]}),color,3,dash);
 }
 arrow(x0,y0,x,y,color=blue){
   const d=Math.atan2(this.Y(y)-this.Y(y0),this.X(x)-this.X(x0))*180/PI;
   this.line([[x0,y0],[x,y]],color,3);
   this.content+=`<path d="M0 0L-13 -6L-11 0L-13 6Z" fill="${color}" transform="translate(${this.X(x)} ${this.Y(y)}) rotate(${d})"/>`;
 }
 svg(){
   return `<svg viewBox="0 0 566 324" role="img" aria-label="${this.label}">${this.grid}<g clip-path="url(#frame)">${this.content}</g></svg>`;
 }
}
function chart(g,series,readings,observation,raw){
 return {g,series,readings,observation,raw};
}

function nextTick(value,[,min,max,step],direction){
 if(value===(direction>0?max:min))return direction>0?min:max;
 return +(value+direction*step).toFixed(8);
}

// New chapters sample every legal slider setting with the companion Python model.
function experiment(d){
 const params=d.params.map(([name,...p])=>[t(...name),...p]);
 const [,x0,x1,h]=params[0],n=Math.round((x1-x0)/h)+1,m=d.rows.length/n;
 const names=d.outputs.map(([a,u])=>t(...a)+(u?' ('+u+')':''));
 const [question,options,answer,why]=d.quiz;
 return {title:t(...d.title),idea:t(...d.idea),formula:d.formula,how:t(...d.how),params,
  derive:t(...d.derive),limit:t(...d.limit),hint:t(...d.hint),
  quiz:[t(...question),options.map(a=>t(...a)),answer,t(...why)],
  preview:true, grid:{names,rows:d.rows,units:d.outputs.map(d=>d[1])},
  graph(x,y,axis=0,direction=1){
   const ix=Math.round((x-x0)/h),iy=m===1?0:Math.round((y-params[1][1])/params[1][3]);
   const vs=range(n,i=>d.rows[i*m+iy][0]),values=d.rows[ix*m+iy],bars=d.mode==='bar';
   let lo=Math.min(...vs),hi=Math.max(...vs);
   if(bars){lo=Math.min(lo,0);hi=Math.max(hi,0)}
   const probability=['Softmax probabilities','Posterior credible intervals','BERT and masked tokens','GPT and next-token generation'].includes(d.title[1]);
   const overlap=d.title[1]==='YOLO detection boxes and IoU';
   if(probability||overlap){lo=0;hi=overlap?1:100}
   const pad=probability||overlap?0:hi===lo?Math.max(1,Math.abs(lo)*.1):.1*(hi-lo);
   const points=vs.map((v,i)=>[x0+h*i,v]);
   const xlabel=params[0][0]+(params[0][5]?' ('+params[0][5]+')':'');
   const ticks=range(5,i=>points[Math.round((n-1)*i/4)][0]);
   const g=new Graph(x0-(bars ? .55*h : 0),x1+(bars ? .55*h : 0),lo-pad,hi+pad,xlabel,names[0],[...new Set(ticks)]);
   if(bars)points.forEach(([a,b],i)=>g.bar(a,h*.7,b,i===ix?orange:blue));
   else g.line(points,blue);
   g.line([[x,lo-pad],[x,values[0]]],orange,2,'4 5');
   g.dot(x,values[0],orange,7);
   // The long memory tail is exponential decay, not floating-point cancellation.
   const show=v=>d.title[0].includes('LSTM')&&v!==0&&abs(v)<=1e-12?v.toExponential(2).replace('e-',' × 10^−'):fmt(v,4);
   const units=d.outputs.map((v,i)=>[t(...v[0]),(show(values[i])+' '+v[1]).trim()]);
   const p=params[axis],at=axis?y:x,next=nextTick(at,p,direction);
   const i=Math.round((next-p[1])/p[3]),v=d.rows[axis?ix*m+i:i*m+iy][0];
   const title=(next-at)*direction<0?t('다음 한 단계에서 반대쪽 끝으로 이동','Next step wraps to the other end'):t('다음 한 단계','Next step');
   const value=(n,u)=>(show(n)+' '+u).trim();
   const observation=`${title} · ${p[0]} = ${value(next,p[5])} → ${units[0][0]} = ${value(v,d.outputs[0][1])} (${t('변화량','change')} ${value(v-values[0],d.outputs[0][1])})`;
   if(d.mode==='segments'){
    const axes=new Graph(-3,9,-3,3,'x (m)','y (m)',6,3,true);
    axes.line([[0,0],[6,0]],blue,6);
    axes.line([[x-1,-y],[x+1,y]],orange,4);
    if(values[1]>0)axes.line([[Math.max(0,x-1),0],[Math.min(6,x+1),0]],green,7);
    else if(values[0])axes.dot(Math.max(0,Math.min(6,x)),0,green,7);
    return chart(axes,[[blue,t('배관 A','Pipe A')],[orange,t('배관 B','Pipe B')],[green,t('교집합','Intersection')]],units,observation);
   }
   if(d.mode==='polygon'){
    const axes=new Graph(-1,7,-1,7,'x (m)','y (m)',4,4,true);
    const border=[[0,0],[6,0],[6,6],[4,6],[4,2],[2,2],[2,6],[0,6],[0,0]];
    axes.area(border);axes.line(border);
    if(x<7)axes.line([[x,y],[7,y]],orange,2,'4 4');
    for(const [a,low] of [[0,0],[2,2],[4,2],[6,0]]){
     if(a>x && low<=y && y<6)axes.dot(a,y,green,6);
    }
    axes.dot(x,y,orange,7);
    return chart(axes,[[blue,t('덮개','Cover')],[orange,t('센서','Sensor')],[green,t('교차점','Counted crossings')]],units,observation);
   }
   return chart(g,[[blue,t(...d.outputs[0][0])],[orange,t('현재 값','Current value')]],units,observation);
  }};
}
