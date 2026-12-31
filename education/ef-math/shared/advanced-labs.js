// The player supplies the language selector and the shared playback controls.
function advancedLabs(t){
 const blue='#1555c4',teal='#00786b',gold='#b34b12',ink='#112948',slate='#49617d',grid='#cbd9e9',violet='#7447ab';
 const {PI,sin,cos,hypot,abs,max,min,sqrt}=Math;
 const fmt=(x,d=2)=>String(+x.toFixed(d));
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i));
 const join=(n,f)=>seq(n,f).join('');
 const line=(a,b,c,d,color=grid,width=2,dash='')=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash||'none'}" stroke-linecap="round"/>`;
 const dot=(x,y,r,color,stroke='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="${stroke}" stroke-width="${w}"/>`;
 const box=(x,y,w,h,color,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}"/>`;
 const text=(x,y,s,c=ink,anchor='middle')=>`<text x="${x}" y="${y}" font-size="18" font-weight="600" fill="${c}" text-anchor="${anchor}">${s}</text>`;
 const path=(pts,color,width=3,dash='')=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash||'none'}" stroke-linejoin="round" stroke-linecap="round"/>`;
 function arrow(x,y,X,Y,color){
  const theta=Math.atan2(Y-y,X-x),l=min(11,hypot(X-x,Y-y)*.45);
  const wing=d=>[X-l*cos(theta+d),Y-l*sin(theta+d)];
  return line(x,y,X,Y,color,3.5)+path([wing(.46),[X,Y],wing(-.46)],color,3.5);
 }
 // Use the exact axis directions at quarter turns, including cancellation of opposite phasors.
 const direction=degrees=>degrees%90===0?[[1,0],[0,1],[-1,0],[0,-1]][degrees/90%4]:[cos(degrees*PI/180),sin(degrees*PI/180)];
 const plane=(x,y,r)=>line(x-r,y,x+r,y)+line(x,y-r,x,y+r);
 return {
  10:{
   title:t('방향에 따른 열유속','Heat flux by direction'),
   question:t('온도가 가장 빠르게 내려가는 방향과 열이 흐르는 방향은 언제 같을까요?','When does heat flow in the direction of steepest cooling?'),
   formula:'g = −∇T = G(cos θ, sin θ)  ·  q = diag(kₓ, kᵧ) g',
   note:t('재료의 두 주축을 고정하고 온도가 내려가는 방향 g를 5°씩 돌립니다. 가로축에서 반시계 방향으로 잰 각도가 θ입니다. 옆 성분은 g의 왼쪽을 양수로 둡니다. 점선 타원은 q 끝점의 궤적입니다. 두 화살표는 단위가 달라 방향을 비교합니다.','Keep the material axes fixed and turn the downhill direction g by 5° each step. Measure θ counterclockwise from the horizontal. The transverse component is positive to the left of g. The dashed ellipse traces the tip of q. Compare arrow directions since their units differ.'),
   params:[[t('가로 열전도율','Horizontal conductivity'),1,8,.5,'W/(m·K)'],[t('세로 열전도율','Vertical conductivity'),1,8,.5,'W/(m·K)'],[t('온도 기울기 크기 G','Gradient magnitude G'),1,5,.5,'K/m']],
   examples:[[t('적층 셀','Layered cell'),6,2,3],[t('등방성 유리','Isotropic glass'),1,1,4],[t('세로 섬유판','Vertical fibers'),2,7,2],[t('방열 시트','Heat spreader'),8,3,5]],
   metrics:[t('열유속 크기 (W/m²)','Flux magnitude (W/m²)'),t('나란한 성분 (W/m²)','Along g (W/m²)'),t('옆 성분 (W/m²)','Across g (W/m²)')],
   run:(kx,ky,G)=>seq(37,n=>{
    const deg=n*5,[c,s]=direction(deg),qx=kx*G*c,qy=ky*G*s;
    const along=kx===ky?kx*G:qx*c+qy*s,cross=G*(ky-kx)*s*c,scale=95/(G*max(kx,ky));
    const x=134,y=135,X=x+scale*qx,Y=y-scale*qy;
    const svg=plane(x,y,109)+`<ellipse cx="134" cy="135" rx="${scale*kx*G}" ry="${scale*ky*G}" fill="#dcefed" fill-opacity=".58" stroke="${teal}" stroke-width="2" stroke-dasharray="5 5"/>`+
     line(X,Y,x+scale*along*c,y-scale*along*s,gold,3,'4 4')+arrow(x,y,X,Y,teal)+arrow(x,y,x+71*c,y-71*s,blue)+dot(x,y,4,ink)+text(x,265,`θ = ${deg}°`)+
     text(384,39,t('주축 열전도율','Axis conductivities'))+text(384,76,`kₓ = ${kx}    kᵧ = ${ky}`,slate)+
     arrow(284,107,316,107,blue)+text(328,113,t('온도 내리막 g','Downhill g'),blue,'start')+
     arrow(284,144,316,144,teal)+text(328,150,t('열유속 q','Heat flux q'),teal,'start')+
     box(269,177,230,73,'white',10)+text(384,204,`qₓ = ${fmt(qx)} W/m²`,teal)+text(384,234,`qᵧ = ${fmt(qy)} W/m²`,teal);
    return {values:[kx===ky?kx*G:hypot(qx,qy),along,cross],svg,description:t(`${deg}°에서 옆 성분은 G(kᵧ − kₓ) sin θ cos θ ≈ ${fmt(cross)} W/m²입니다. ${cross===0?'두 방향이 일치합니다.':'열유속이 전도율이 큰 축 쪽으로 기웁니다.'}`,`At ${deg}°, the transverse flux is G(kᵧ − kₓ) sin θ cos θ ≈ ${fmt(cross)} W/m². ${cross===0?'The directions coincide.':'Flux tilts toward the more conductive axis.'}`)};
   })
  },
  11:{
   title:t('센서망의 연결과 고리','Sensor links and loops'),
   question:t('새 선 하나가 두 무리를 이을까요, 같은 무리 안에 우회로를 만들까요?','Will a new link join two groups or create a detour inside one group?'),
   formula:'β₀ = C   ·   β₁ = E − V + C   ·   V = 6',
   note:t('점선으로 표시된 아홉 경로만 허용합니다. 길이가 연결 한도 이하인 선을 모두 켭니다. 면을 채우지 않은 그래프에서 C는 연결 성분 수, E는 켜진 선 수, β₁은 독립적인 고리 수입니다.','Only the nine dotted routes are available. Activate every edge no longer than the reach. The graph has no filled faces. C counts connected components, E counts active edges and β₁ counts independent loops.'),
   params:[[t('중앙 간격','Center gap'),.5,4,.5,'km'],[t('위아래 기지 간격','Vertical spacing'),1,3,.5,'km']],
   examples:[[t('해안 풍력단지','Coastal wind farm'),3,1.5],[t('인접한 두 공장','Adjacent plants'),.5,2],[t('산지 중계망','Hill relays'),4,3],[t('분산형 발전소','Distributed generators'),2,2]],
   metrics:[t('연결 성분 수','Components'),t('독립 고리 수','Independent loops'),t('활성 연결 수','Active edges')],
   run:(gap,h)=>{
    const points=[[0,0],[0,h],[1,h/2],[1+gap,h/2],[2+gap,0],[2+gap,h]];
    const scale=min(405/(2+gap),146/h);
    const xy=points.map(([a,b])=>[260+(a-1-gap/2)*scale,132+(b-h/2)*scale]);
    const edges=[[0,1],[0,2],[1,2],[2,3],[3,4],[3,5],[4,5],[0,4],[1,5]].map(([a,b])=>[a,b,hypot(points[a][0]-points[b][0],points[a][1]-points[b][1])]);
    return seq(31,n=>{
     const r=n/5;
     let group=[0,1,2,3,4,5],e=0;
     const links=edges.map(([a,b,d])=>{
      if(d>r)return line(...xy[a],...xy[b],'#9bafc6',2,'6 6');
      e++;
      group=group.map(x=>x===group[b]?group[a]:x);
      return line(...xy[a],...xy[b],blue,5);
     }).join('');
     const c=new Set(group).size,loops=e-6+c;
     const nodes=xy.map(([x,y],i)=>dot(x,y,min(16,gap*scale/2-1),[blue,teal,violet,gold,'#34687c','#955486'][group[i]],'white')+text(x,y+6,'ABCDEF'[i],'white')).join('');
     const svg=text(260,27,t(`연결 한도 ${fmt(r)} km`,`Link reach ${fmt(r)} km`))+links+nodes+
      line(37,250,77,250,blue,5)+text(88,256,t('연결됨','Linked'),blue,'start')+line(255,250,295,250,slate,2,'5 5')+text(306,256,t('거리 초과','Out of reach'),slate,'start');
     return {values:[c,loops,e],svg,description:t(`선 ${e}개가 켜져 있고 ${c}개 무리가 있습니다. 독립 고리는 ${e} − 6 + ${c} = ${loops}개입니다.`,`${e} ${e===1?'link is':'links are'} active across ${c} ${c===1?'group':'groups'}. Independent loops number ${e} − 6 + ${c} = ${loops}.`)};
    });
   }
  },
  12:{
   title:t('회전 센서의 표본 위치','Sampling a rotating wheel'),
   question:t('센서가 일정한 칸 수만큼 건너뛰며 읽을 때 모든 위치를 볼 수 있을까요?','Can a sensor visit every position when it advances by a fixed number of slots?'),
   formula:'rₙ = (s + nd) mod m   ·   0 ≤ rₙ < m',
   note:t('한 바퀴를 m칸으로 나누고 0번에서 시계 방향으로 번호를 붙입니다. 처음 위치 s에서 출발해 측정할 때마다 d칸을 갑니다. 처음 위치에 돌아오면 같은 순서가 반복됩니다.','Number m slots clockwise from zero. Start at s and advance d slots per reading. The sequence repeats once the pointer returns to the start.'),
   params:[[t('한 바퀴의 칸 수 m','Slots per turn m'),5,12,1,''],[t('측정 간격 d','Stride d'),1,12,1,''],[t('시작 위치 s','Start slot s'),0,4,1,'']],
   examples:[[t('발전기 엔코더','Generator encoder'),12,5,0],[t('회전판 검사','Turntable inspection'),12,4,1],[t('필터 휠','Filter wheel'),8,2,3],[t('광학 스캐너','Optical scanner'),7,9,2]],
   metrics:[t('현재 칸 번호','Current slot'),t('방문한 칸 수','Distinct slots'),t('시작점 복귀 횟수','Returns to start')],
   run:(m,d,s)=>{
    const visited=new Set();
    let returns=0;
    const at=i=>[138+96*sin(2*PI*i/m),137-96*cos(2*PI*i/m)];
    return seq(25,n=>{
     const total=s+n*d,r=total%m;
     visited.add(r);if(n&&r===s)returns++;
     const svg=dot(138,137,96,'white',grid,3)+arrow(138,137,...at(r),blue)+dot(138,137,7,ink)+
      join(m,k=>{const [x,y]=at(k);return dot(x,y,18,k===r?blue:visited.has(k)?teal:'#e2eaf5')+text(x,y+6,k,visited.has(k)?'white':ink)})+
      text(390,48,`n = ${n}`)+text(390,88,`${total} = ${m} × ${Math.floor(total/m)} + ${r}`,blue)+
      text(390,132,t('방문한 칸','Visited slots'),teal)+
      join(m,k=>box(390-9*m+18*k,149,15,26,visited.has(k)?teal:'#d9e4ef',3))+text(390,208,`${visited.size} / ${m}`,teal)+
      text(390,247,t(`시작점 ${s}번`,`Start at slot ${s}`),slate);
     return {values:[r,visited.size,returns],svg,description:t(`${s} + ${n} × ${d} = ${total}입니다. 나눗셈 ${total} ÷ ${m}의 나머지가 ${r}이므로 센서는 ${r}번 칸을 읽습니다.`,`${s} + ${n} × ${d} = ${total}. Dividing by ${m} leaves remainder ${r}, so the sensor reads slot ${r}.`)};
    });
   }
  },
  13:{
   title:t('교류 전류의 벡터 합','Adding AC currents'),
   question:t('크기가 같은 두 교류 전류가 합쳐져 0이 될 수 있을까요?','Can two alternating currents of equal magnitude add to zero?'),
   formula:'I = A + B exp(iφ)   ·   |I|² = A² + B² + 2AB cos φ',
   note:t('주파수가 같은 정현파 두 개의 실효값을 A와 B로 둡니다. 첫 전류를 기준으로 위상차 φ를 10°씩 바꿉니다. 오른쪽 한 주기의 합성 파형은 √2 Re(I exp(iωt))입니다.','A and B are RMS values of two sinusoids at the same frequency. Advance phase difference φ by 10° per step. The right plot shows one cycle of the combined waveform √2 Re(I exp(iωt)).'),
   params:[[t('첫 전류 A','First current A'),1,6,.5,'A'],[t('둘째 전류 B','Second current B'),1,6,.5,'A']],
   examples:[[t('같은 두 전원','Matched sources'),4,4],[t('작은 보조 전원','Small auxiliary supply'),6,2],[t('병렬 인버터','Parallel inverters'),2,5],[t('교류 센서 모형','AC sensor model'),1.5,1]],
   metrics:[t('합성 실효값 (A)','Combined RMS (A)'),t('실수부 (A)','Real part (A)'),t('허수부 (A)','Imaginary part (A)')],
   run:(A,B)=>seq(37,n=>{
    const [c,s]=direction(10*n),re=A+B*c,im=B*s,r=hypot(re,im),scale=91/(A+B);
    const x=119,y=130,u=x+scale*A,v=x+scale*re,w=y-scale*im;
    const svg=text(119,28,`φ = ${10*n}°`)+plane(x,y,97)+dot(u,y,B*scale,'none',grid)+
     arrow(x,y,u,y,blue)+arrow(u,y,v,w,gold)+line(x,y,v,w,teal,3,'5 5')+dot(v,w,5,teal)+
     text(48,258,'A',blue)+text(112,258,'B∠φ',gold)+text(199,258,t('합','Sum'),teal)+
     text(387,27,t('합성 전류 (A)','Total current (A)'))+
     join(5,k=>line(281+k*53,50,281+k*53,210,grid,1))+line(281,130,493,130,slate)+
     join(3,k=>text(271,56+80*k,18-18*k,slate,'end'))+
     path(seq(81,k=>[281+k*2.65,130-(80*sqrt(2)/18)*(re*cos(k*PI/40)-im*sin(k*PI/40))]),teal,3.5)+
     text(281,238,'0',slate)+text(387,238,'π',slate)+text(493,238,'2π',slate)+text(387,264,'ωt',slate);
    return {values:[r,re,im],svg,description:t(`실수부는 ${A} + ${B} cos(${10*n}°) ≈ ${fmt(re)} A, 허수부는 ${fmt(im)} A입니다. 합성 실효값은 ${fmt(r)} A입니다.`,`The real part is ${A} + ${B} cos(${10*n}°) ≈ ${fmt(re)} A and the imaginary part is ${fmt(im)} A. Combined RMS is ${fmt(r)} A.`)};
   })
  },
  14:{
   title:t('정사각형의 회전과 반사','Square rotations and reflections'),
   question:t('카메라 영상에 회전과 반사를 적용할 때 순서를 바꿔도 같은 배치가 될까요?','Does changing the order of a turn and a reflection preserve the image layout?'),
   formula:'R = 90°   ·   M² = I   ·   M Rᵏ = R⁻ᵏ M',
   note:t('꼭짓점은 왼쪽 위부터 시계 방향으로 1~4번입니다. R은 반시계 방향 회전, M은 가로축에서 반시계로 각도를 잰 점선에 대한 반사입니다. 왼쪽은 회전부터, 오른쪽은 반사부터 번갈아 시행합니다. 짝수 단계에서 두 연산의 합성을 비교하세요.','Number the corners 1–4 clockwise from the upper left. R turns counterclockwise and M reflects across the dashed line whose angle is measured counterclockwise from horizontal. Alternate operations, starting with rotation on the left and reflection on the right. Compare completed pairs at even steps.'),
   params:[[t('90° 회전 횟수 k','Quarter turns k'),1,3,1,''],[t('반사축 각도','Mirror axis angle'),0,135,45,'°']],
   examples:[[t('카메라 방향 보정','Camera orientation'),1,90],[t('태양전지 사진','Solar cell image'),2,0],[t('로봇 시야','Robot vision'),3,45],[t('표식 인식','Marker detection'),1,135]],
   metrics:[t('왼쪽 A의 위치','Left A position'),t('오른쪽 A의 위치','Right A position'),t('서로 다른 위치 수','Mismatched positions')],
   run:(k,angle)=>{
    const pos=[[-1,-1],[1,-1],[1,1],[-1,1]];
    const reflect=([x,y])=>[[x,-y],[-y,-x],[-x,y],[y,x]][angle/45];
    const turn=([x,y])=>[[y,-x],[-x,-y],[-y,x]][k-1];
    const colors=[blue,teal,gold,violet],a=angle*PI/180;
    const apply=(order,isTurn)=>order.map(p=>{
     const [x,y]=(isTurn?turn:reflect)(pos[p]);
     return pos.findIndex(q=>q[0]===x&&q[1]===y);
    });
    function panel(cx,order,first){
     return text(cx,28,first?t('회전 먼저','Turn first'):t('반사 먼저','Reflect first'))+
      box(cx-71,63,142,142,'white',10)+line(cx-94*cos(a),134+94*sin(a),cx+94*cos(a),134-94*sin(a),slate,2,'6 4')+
      join(4,j=>{
       const [dx,dy]=pos[j],mark=order.indexOf(j);
       return dot(cx+49*dx,134+49*dy,22,colors[mark])+text(cx+49*dx,140+49*dy,'ABCD'[mark],'white')+text(cx+86*dx,140+76*dy,j+1,slate);
      });
    }
    let left=[0,1,2,3],right=[0,1,2,3];
    return seq(13,n=>{
     if(n){left=apply(left,n%2===1);right=apply(right,n%2===0)}
     const diff=left.filter((p,j)=>p!==right[j]).length;
     const motion=first=>!n?t('시작','Start'):(n%2===1)===first?`R^${k}`:'M';
     const svg=panel(128,left,true)+panel(392,right,false)+line(260,44,260,225)+text(128,254,motion(true),blue)+text(392,254,motion(false),blue);
     return {values:[left[0]+1,right[0]+1,diff],svg,description:t(`${n}단계에서 A는 왼쪽 ${left[0]+1}번, 오른쪽 ${right[0]+1}번에 있습니다. ${n%2?'다음 단계에서 한 쌍의 연산이 완성됩니다.':diff?'두 배치가 다릅니다.':'두 배치가 같습니다.'}`,`At step ${n}, A occupies corner ${left[0]+1} on the left and ${right[0]+1} on the right. ${n%2?'The next step completes the pair.':diff?'The layouts differ.':'The layouts match.'}`)};
    });
   }
  },
  15:{
   title:t('센서 잔류값의 균등수렴','Uniform decay of sensor readings'),
   question:t('각 센서의 잔류값이 수렴하면 모든 센서가 같은 단계부터 허용 오차 안에 들어올까요?','If each sensor reading converges, must they all meet a tolerance from one common step onward?'),
   formula:'fₙ(x) = xⁿ   ·   x ∈ [0, b]   ·   Eₙ = sup |fₙ − f|',
   note:t('구간 [0,b]의 모든 실수 x에 센서가 하나씩 있다고 가정합니다. 초깃값은 모두 1입니다. 매 단계마다 x배가 남습니다. x가 1보다 작으면 극한 f는 0, x가 1이면 1입니다. b = 1일 때 n ≥ 1에서 오차의 상한 1은 실제로 달성되지 않습니다. 파란 곡선은 오차, 주황 점은 끝점 오차입니다. 초록 점선은 ε를 표시합니다.','Imagine a sensor for every real x in [0,b]. Start every reading at 1 and retain fraction x each step. The limit f is 0 for x below 1 and 1 at x = 1. When b = 1 and n ≥ 1 the supremum error 1 is never attained. Blue shows the error, orange the endpoint error, and the dashed line marks ε.'),
   params:[[t('최대 잔류 비율 b','Largest retention b'),.5,1,.01,''],[t('허용 오차 ε','Tolerance ε'),.05,.4,.05,'']],
   examples:[[t('빠른 습도 센서','Fast humidity sensors'),.6,.1],[t('온도 센서 배열','Temperature array'),.86,.05],[t('느린 광센서','Slow light sensors'),.98,.2],[t('보존 채널 포함','One channel holds its value'),1,.15]],
   metrics:[t('오차의 상한','Supremum error'),t('중간점 오차','Midpoint error'),t('오른쪽 끝 오차','Right endpoint error')],
   run:(b,eps)=>seq(41,n=>{
    const sup=b**n,right=b===1?0:sup,X=x=>57+432*x,Y=y=>220-174*y;
    const curve=m=>seq(121,k=>[X(b*k/120),Y((b*k/120)**m)]);
    const svg=box(57,Y(eps),432*b,174*eps,'#d9f2e9',0)+
     join(5,j=>line(X(j/4),46,X(j/4),220,grid,1)+text(X(j/4),246,j/4,slate))+
     line(57,46,57,220,slate)+line(57,220,489,220,slate)+line(57,Y(eps),X(b),Y(eps),teal,2,'6 4')+
     text(39,52,'1',slate)+text(39,Y(eps)+6,'ε',teal)+text(258,268,t('잔류 비율 x','Retention x'),slate)+
     text(58,26,`n = ${n}`,ink,'start')+text(487,26,`b = ${b}    ε = ${eps}`,teal,'end')+
     path(curve(n),blue,3)+
     dot(X(b/2),Y((b/2)**n),5,blue)+
     (b===1?dot(X(1),46,6,'white',blue,3):'')+dot(X(b),Y(right),5,gold);
    const first=b<1?Math.floor(Math.log(eps)/Math.log(b))+1:null;
    const shown=sup<.0001?sup.toExponential(3):fmt(sup,5);
    return {values:[sup,(b/2)**n,right],svg,description:b===1?t(`x = 1의 오차는 0입니다. ${n?'1 바로 왼쪽에서는 오차가 1에 한없이 가까워집니다.':'다른 모든 위치의 초기 오차는 1입니다.'} 따라서 Eₙ = 1입니다.`,`Error at x = 1 is zero. ${n?'Just to its left the error approaches 1.':'At all other points the initial error is 1.'} Thus Eₙ = 1.`):t(`오차는 x = ${b}에서 가장 큽니다. ${b}의 ${n}제곱은 약 ${shown}입니다. ${sup<eps?'이제 모든 x가 허용 범위 안에 있습니다.':'아직 Eₙ < ε를 만족하지 않습니다.'} 처음 Eₙ < ε가 되는 단계는 n = ${first}입니다.`,`The largest error is at x = ${b}. Its value is ${b} raised to ${n}, about ${shown}. ${sup<eps?'All x now meet the tolerance.':'The strict test Eₙ < ε is not yet met.'} The first step with Eₙ < ε is n = ${first}.`)};
   })
  },
  16:{
   title:t('이동 로봇과 선분의 거리','Robot-to-segment distance'),
   question:t('로봇에 가장 가까운 지점이 언제 선분 끝으로 바뀔까요?','When does the closest point to the robot move to an endpoint?'),
   formula:'u = (P − A)·(B − A) / ‖B − A‖²   ·   λ = min(1, max(0, u))',
   note:t('A = (2, 1), B = (8, 5)인 선분과 원형 로봇을 위에서 봅니다. 중심 P가 오른쪽으로 0.25 m씩 이동합니다. 선분 위 최근접점은 Q = A + λ(B − A)입니다. 중심 거리에서 로봇 반지름을 뺀 값이 음수면 원판이 선분과 겹칩니다.','View a circular robot and a segment from A = (2, 1) to B = (8, 5) from above. The center P advances 0.25 m per step. Its closest point on the segment is Q = A + λ(B − A). Negative clearance means the disk overlaps the segment.'),
   params:[[t('주행선 높이','Route height'),.5,5.5,.25,'m'],[t('로봇 반지름','Robot radius'),.25,1,.05,'m']],
   examples:[[t('태양광 청소 로봇','Solar cleaner'),1,.35],[t('창고 운반차','Warehouse cart'),3,.8],[t('배관 검사 로봇','Pipe inspector'),5,.45],[t('배터리 이송차','Battery carrier'),4,.65]],
   metrics:[t('중심 거리 (m)','Center distance (m)'),t('선분 위치 λ','Segment fraction λ'),t('여유 거리 (m)','Clearance (m)')],
   run:(h,r)=>seq(41,n=>{
    const x=.25*n,u=((x-2)*6+(h-1)*4)/52,l=min(1,max(0,u)),qx=2+6*l,qy=1+4*l,d=hypot(x-qx,h-qy);
    const X=v=>104+31*v,Y=v=>230-31*v,color=d<r?gold:blue;
    const svg=join(11,k=>line(X(k),Y(6),X(k),Y(0),grid,1))+join(7,k=>line(X(0),Y(k),X(10),Y(k),grid,1))+
     line(X(0),Y(h),X(10),Y(h),blue,2,'5 5')+line(X(2),Y(1),X(8),Y(5),teal,6)+
     dot(X(2),Y(1),6,teal)+dot(X(8),Y(5),6,teal)+text(X(2)-18,Y(1)+6,'A',teal)+text(X(8)+17,Y(5)+6,'B',teal)+
     dot(X(x),Y(h),31*r,d<r?'#ffdfcdbb':'#c9ddffbb',color,2.5)+line(X(x),Y(h),X(qx),Y(qy),gold,3,'5 4')+
     dot(X(qx),Y(qy),6,gold)+dot(X(x),Y(h),4,color)+
     text(260,24,`P = (${fmt(x)}, ${h}) m`,color)+text(260,264,`Q ≈ (${fmt(qx)}, ${fmt(qy)}) m`,gold)+
     text(54,135,'0 m',slate)+text(467,135,'10 m',slate);
    return {values:[d,l,d-r],svg,description:t(`직선 위 투영값 u ≈ ${fmt(u,3)}입니다. ${l===0?'최근접점은 A입니다.':l===1?'최근접점은 B입니다.':'수선의 발이 선분 안에 있습니다.'} 여유 거리는 ${fmt(d,4)} − ${r} ≈ ${fmt(d-r,4)} m입니다.`,`Projection parameter u ≈ ${fmt(u,3)}. ${l===0?'A is closest.':l===1?'B is closest.':'The perpendicular foot lies inside the segment.'} Clearance is ${fmt(d,4)} − ${r} ≈ ${fmt(d-r,4)} m.`)};
   })
  },
  17:{
   title:t('용수철 수레의 에너지','Spring-cart energy'),
   question:t('수레가 가장 빠를 때 용수철이 저장한 에너지는 얼마일까요?','How much energy does the spring store when the cart is fastest?'),
   formula:'ω = √(k/m)   ·   x = A cos(ωt)   ·   v = −Aω sin(ωt)',
   note:t('수평면에서 수레를 A만큼 당겨 정지 상태에서 놓습니다. 마찰과 용수철 질량을 무시하고 해석해를 1/16초 간격으로 표시합니다. 위치에너지 U = kx²/2와 운동에너지 K = mv²/2의 합을 비교하세요.','Release the cart from rest at displacement A on a horizontal track. Ignore friction and spring mass. Sample the exact solution every 1/16 s. Compare the sum of potential energy U = kx²/2 and kinetic energy K = mv²/2 across steps.'),
   params:[[t('수레 질량 m','Cart mass m'),1,5,.5,'kg'],[t('용수철 상수 k','Stiffness k'),10,60,5,'N/m'],[t('진폭 A','Amplitude A'),.1,.6,.05,'m']],
   examples:[[t('가벼운 계측 수레','Light instrument cart'),1,20,.4],[t('무거운 운반대','Heavy carrier'),5,20,.4],[t('단단한 지지대','Stiff mount'),2,60,.25],[t('긴 왕복 운동','Long travel'),3,15,.6]],
   metrics:[t('변위 (m)','Displacement (m)'),t('위치에너지 (J)','Potential energy (J)'),t('운동에너지 (J)','Kinetic energy (J)')],
   run:(m,k,A)=>seq(49,n=>{
    const time=n/16,w=sqrt(k/m),x=A*cos(w*time),v=-A*w*sin(w*time),U=k*x*x/2,K=m*v*v/2,X=270+238*x;
    const spring=[[46,103],[60,103],...seq(13,j=>[60+(X-106)*(j+1)/14,103+(j%2?13:-13)]),[X-46,103],[X-38,103]];
    const svg=text(35,27,`t = ${fmt(time,4)} s`,slate,'start')+text(487,27,`v = ${fmt(v)} m/s`,blue,'end')+
     box(31,56,15,98,slate)+line(40,154,488,154,slate,4)+line(270,45,270,160,teal,2,'6 5')+
     path(spring,teal,3)+box(X-38,77,76,57,blue,8)+text(X,112,m+' kg','white')+
     [-22,22].map(dx=>dot(X+dx,143,10,ink)+dot(X+dx,143,4,'white')).join('')+
     text(270,178,t('평형점','Equilibrium'),teal)+
     box(39,199,442,22,gold,0)+box(39,199,442*U/(U+K),22,teal,0)+
     text(40,252,`U = ${fmt(U)} J`,teal,'start')+text(480,252,`K = ${fmt(K)} J`,gold,'end');
    return {values:[x,U,K],svg,description:t(`각진동수는 ${fmt(w)} rad/s입니다. U와 K의 비율은 바뀌지만 합은 처음의 kA²/2 = ${fmt(k*A*A/2,5)} J입니다.`,`Angular frequency is ${fmt(w)} rad/s. The energy split changes while U + K stays at its initial kA²/2 = ${fmt(k*A*A/2,5)} J.`)};
   })
  },
  18:{
   title:t('순환 수로의 이류와 확산','Advection and diffusion in a loop'),
   question:t('물감이 이동하면서 퍼져도 수로 전체에 든 양은 그대로일까요?','As a dye pulse moves and spreads, does its total amount change?'),
   formula:'cᵢ⁺ = (C + D)cᵢ₋₁ + (1 − C − 2D)cᵢ + Dcᵢ₊₁',
   note:t('같은 부피의 16칸이 고리로 연결됩니다. C = uΔt/Δx는 오른쪽 이류, D = κΔt/Δx²는 확산을 나타냅니다. C + 2D ≤ 1이라 세 가중치는 음수가 아니며 합은 1입니다. 0 < C < 1이면 상류 차분만으로도 수치확산이 생깁니다.','Sixteen equal-volume cells form a loop. C = uΔt/Δx controls rightward advection and D = κΔt/Δx² controls diffusion. C + 2D ≤ 1 makes the three weights nonnegative with unit sum. For 0 < C < 1, upwinding alone introduces numerical diffusion.'),
   params:[[t('이류수 C','Courant number C'),0,.7,.05,''],[t('확산수 D','Diffusion number D'),0,.15,.01,''],[t('처음 물감이 든 칸','Initially filled cells'),1,5,1,'']],
   examples:[[t('순환 냉각수','Coolant loop'),.6,.04,3],[t('정지한 물','Still water'),0,.15,1],[t('상류 차분만 적용','Upwind only'),.5,0,2],[t('넓은 물감 띠','Broad dye pulse'),.4,.1,5]],
   metrics:[t('최고 농도 (%)','Peak concentration (%)'),t('초기 대비 총량 (%)','Amount retained (%)'),t('농도 표준편차 (%p)','Concentration SD (pp)')],
   run:(C,D,width)=>{
    let a=seq(16,k=>k>=2&&k<2+width?1:0);
    return seq(33,n=>{
     const peak=100*max(...a),total=a.reduce((s,c)=>s+c,0),sd=100*sqrt(a.reduce((s,c)=>s+(c-total/16)**2,0)/16);
     const svg=text(260,27,t('오른쪽 끝에서 왼쪽 끝으로','Right edge returns to the left'),slate)+
      `<path d="M482 74 V54 H52 V74" fill="none" stroke="${blue}" stroke-width="2.5" stroke-linejoin="round"/>`+arrow(52,55,52,78,blue)+
      line(45,92,490,92,grid,1,'5 5')+text(38,98,'1',slate,'end')+text(38,213,'0',slate,'end')+
      join(16,i=>box(45+i*28,207-115*a[i],24,115*a[i],teal,2)+box(45+i*28,213,24,16,`rgb(${Math.round(222-222*a[i])},${Math.round(235-115*a[i])},${Math.round(246-139*a[i])})`,2))+
      line(45,207,490,207,slate)+text(57,253,'1',slate)+text(477,253,'16',slate)+text(267,256,t('격자 번호','Cell index'),slate);
     const frame={values:[peak,+(100*total/width).toPrecision(12),sd],svg,description:t(`${n}단계에서 최고 농도는 ${fmt(peak)}%입니다. 다음 단계는 왼쪽 ${fmt(C+D)}, 현재 ${fmt(1-C-2*D)}, 오른쪽 ${D}의 가중치로 세 농도를 섞습니다.`,`At step ${n}, peak concentration is ${fmt(peak)}%. The next step combines the left, current and right cells with weights ${fmt(C+D)}, ${fmt(1-C-2*D)} and ${D}.`)};
     a=a.map((v,i)=>(C+D)*a[(i+15)%16]+(1-C-2*D)*v+D*a[(i+1)%16]);
     return frame;
    });
   }
  },
  19:{
   title:t('막대 온도의 반복 계산','Iterating a rod temperature profile'),
   question:t('이웃의 온도를 평균 내면 막대 전체의 정상 온도에 얼마나 빨리 가까워질까요?','How fast do neighboring averages approach the steady temperature of a rod?'),
   formula:'Tᵢ⁺ = (1 − ω)Tᵢ + ω(Tᵢ₋₁ + Tᵢ₊₁)/2',
   note:t('균일한 막대에 내부 발열과 옆면 열손실이 없습니다. 양 끝을 고정하고 내부 7점은 20 °C에서 시작합니다. 가중 야코비법은 이전 단계 값만 읽어 모든 내부 온도를 동시에 갱신합니다. 그림의 가로축은 막대 위의 위치입니다. 반복 횟수는 계산의 진행 정도를 나타냅니다.','A uniform rod has no internal heating or lateral heat loss. Hold the ends fixed and start seven interior points at 20 °C. Weighted Jacobi updates all points simultaneously using the previous iterate. The diagram spans the rod. Iteration count measures computation, independent of physical time.'),
   params:[[t('왼쪽 경계','Left boundary'),40,100,5,'°C'],[t('오른쪽 경계','Right boundary'),10,50,5,'°C'],[t('갱신 가중치 ω','Update weight ω'),.3,1,.05,'']],
   examples:[[t('열 확산판','Heat spreader'),90,20,1],[t('약한 갱신','Under-relaxed update'),90,20,.4],[t('양끝 가열','Both ends heated'),50,50,.8],[t('온도 구배 반전','Reversed gradient'),40,50,.95]],
   metrics:[t('최대 절대 오차 (°C)','Maximum error (°C)'),t('중앙 온도 (°C)','Center temperature (°C)'),t('최대 절대 잔차 (°C)','Maximum residual (°C)')],
   run:(L,R,w)=>{
    const target=seq(9,i=>L+(R-L)*i/8);
    let a=[L,...Array(7).fill(20),R];
    return seq(49,n=>{
     const error=max(...a.map((v,i)=>abs(v-target[i]))),residual=max(...seq(7,i=>abs(a[i]-2*a[i+1]+a[i+2])));
     const X=i=>68+52*i,Y=v=>217-1.56*v;
     const svg=join(3,i=>line(X(0),Y(50*i),X(8),Y(50*i),grid,1)+text(57,Y(50*i)+6,50*i,slate,'end'))+
      line(68,26,96,26,blue,3)+text(107,32,t('반복값','Iterate'),blue,'start')+line(256,26,288,26,teal,3,'6 4')+text(298,32,t('정확해 (°C)','Exact (°C)'),teal,'start')+
      line(X(0),Y(L),X(8),Y(R),teal,3,'6 4')+path(a.map((v,i)=>[X(i),Y(v)]),blue,3)+
      a.map((v,i)=>dot(X(i),Y(v),i===4?7:5,i===4?gold:blue,'white')+box(X(i)-21,231,42,17,`hsl(${220-2.1*v},65%,49%)`)).join('')+
      text(68,268,L+'°',slate)+text(276,268,t('중앙','Center'),gold)+text(484,268,R+'°',slate);
     const frame={values:[error,a[4],residual],svg,description:t(`${n}회 반복한 중앙 온도는 ${fmt(a[4])} °C입니다. 정확한 중앙 온도는 (${L} + ${R})/2 = ${(L+R)/2} °C입니다. 잔차는 각 내부 점에서 |Tᵢ₋₁ − 2Tᵢ + Tᵢ₊₁|로 구합니다.`,`After ${n} updates the center is ${fmt(a[4])} °C. Its exact value is (${L} + ${R})/2 = ${(L+R)/2} °C. Measure residual at each interior point using |Tᵢ₋₁ − 2Tᵢ + Tᵢ₊₁|.`)};
     a=a.map((v,i)=>i===0||i===8?v:(1-w)*v+w*(a[i-1]+a[i+1])/2);
     return frame;
    });
   }
  }
 };
}
