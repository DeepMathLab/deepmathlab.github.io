const energyCases=[
 {
  title:['태양광을 나누는 마을','Sharing solar power'],
  context:['왼쪽 전원이 8 kW를 공급할 수 있고 나머지 네 지점은 각각 2 kW가 필요합니다. 연결된 선의 용량은 충분하며 손실은 무시합니다.','A solar source on the left can supply 8 kW. Each of the four other sites needs 2 kW. Assume ample line capacity and no losses.'],
  task:['설치 한도를 2 km에서 3 km로 늘리면 총 몇 킬로와트의 수요를 더 충족할까요?','How much additional demand can be met by raising the span from 2 km to 3 km?'],
  steps:[
   ['2 km에서는 전원과 2 km 지점만 한 묶음입니다. 충족한 수요는 2 kW입니다.','At a span of 2 km, only the site at 2 km joins the source. It receives 2 kW.'],
   ['한 단계를 누르면 5 km 지점도 연결됩니다. 두 부하가 받는 전력은 2 × 2 = 4 kW입니다.','Press Step. The site at 5 km joins the source. Two loads draw 2 × 2 = 4 kW.'],
   ['4 − 2 = 2 kW를 더 공급합니다. 9 km와 10 km 지점은 서로 연결돼도 전원이 없습니다.','An extra 4 − 2 = 2 kW is delivered. The sites at 9 and 10 km are linked to each other but lack a source.']
  ],
  deeper:['한도를 4 km로 늘리면 네 곳 모두 연결됩니다. 8 kW를 3시간 동안 공급하면 전력량은 24 kWh입니다.','A span of 4 km reaches all four sites. Supplying 8 kW for three hours delivers 24 kWh.'],
  values:[2],compare:[3]
 },
 {
  title:['열수송관의 우회로','A bypass in a heat network'],
  context:['처음 다섯 선은 길이가 각각 2 km인 열수송관입니다. 주황색 첫째 선은 왼쪽 양 끝을 잇고 둘째 선은 가운데를 잇습니다. 관의 통과 가능 여부만 살핍니다.','Five pipes each measure 2 km. The first orange pipe joins the left endpoints. The second links the middle junctions. Consider only whether a route exists.'],
  task:['추가 관이 0개와 1개일 때 관 하나가 막혀도 모든 지점을 오갈 수 있는지 비교하세요. 추가 길이도 구하세요.','Compare zero and one extra pipe. Can all sites still reach one another if any single pipe closes? How much length is added?'],
  steps:[
   ['기본 선은 길이 5 × 2 = 10 km입니다. 처음 모양에서 선 하나를 지우면 두 묶음으로 갈라집니다.','The original length is 5 × 2 = 10 km. Removing any one edge from this tree splits it into two groups.'],
   ['왼쪽에 2 km를 더하면 외곽 전체가 한 고리입니다. 6 − 6 + 1 = 1로 확인하세요.','Add 2 km at the left to close the perimeter. The loop count is 6 − 6 + 1 = 1.'],
   ['이제 한 곳이 막혀도 고리 반대편을 이용할 수 있어요. 총길이는 12 km입니다.','Now the opposite route remains after any one closure. Total length is 12 km.']
  ],
  deeper:['다른 망에서 고리가 하나 있어도 가지 끝은 끊어질 수 있습니다. 여기서는 모든 선이 고리에 속하는지 확인하는 것이 핵심입니다.','A different network with one loop could have a vulnerable branch. Here every edge belongs to a loop.'],
  values:[0],compare:[1]
 },
 {
  title:['열교환기 유로의 단면','A heat exchanger passage'],
  context:['열교환기의 타원형 통로에 물이 흐릅니다. 평균 유속이 10 cm/s로 일정할 때 초당 통과 부피는 단면적과 평균 유속의 곱입니다.','Water flows through an elliptical channel. Hold the mean speed at 10 cm/s. The volume per second equals the area times the mean speed.'],
  task:['가로 반지름을 2 cm에서 3 cm로 늘리면 유량이 몇 퍼센트 증가할까요?','What percentage increase in flow results when the horizontal radius grows from 2 to 3 cm?'],
  steps:[
   ['처음에는 단면적이 4π cm²입니다. 유량은 40π cm³/s입니다.','The initial area is 4π cm², giving 40π cm³/s.'],
   ['3 cm에서는 넓이가 6π cm²로 커져 유량이 60π cm³/s가 됩니다.','At 3 cm the area reaches 6π cm² and the flow is 60π cm³/s.'],
   ['증가율은 (60π − 40π) ÷ 40π = 0.5이므로 50%입니다. 두 테두리는 위상동형입니다.','The relative increase is (60π − 40π) ÷ 40π = 0.5, or 50%. The boundaries remain homeomorphic.']
  ],
  deeper:['유량을 일정하게 유지하면 면적이 1.5배가 될 때 평균 유속은 원래의 2/3가 됩니다.','At fixed flow, multiplying the area by 1.5 reduces mean speed to two thirds of its starting value.'],
  values:[2],compare:[3]
 },
 {
  title:['전류를 감지하는 고리','A current sensing loop'],
  context:['원점을 지나는 전선 한 가닥에 종이 밖을 향해 6 A가 흐릅니다. 이상적인 고리 센서가 감김수에 전류를 곱한 값을 표시한다고 가정합니다.','A single wire through the origin carries 6 A out of the page. Model an ideal loop sensor that reads the winding number times the current.'],
  task:['중심을 2 cm에서 3 cm로 옮기면 최단 거리와 센서 표시가 각각 어떻게 바뀔까요?','Move the center from 2 to 3 cm. What changes in clearance and indicated current?'],
  steps:[
   ['두 위치에서 원점과 원 둘레의 최단 거리는 모두 0.5 cm입니다.','The wire is 0.5 cm from the nearest part of the circle in both positions.'],
   ['2 cm에서는 전선이 안쪽이므로 1 × 6 = 6 A를 표시합니다.','At 2 cm the wire lies inside. The reading is 1 × 6 = 6 A.'],
   ['3 cm에서는 전선이 바깥쪽으로 나가 0 × 6 = 0 A입니다. 실제 전류는 그대로입니다.','At 3 cm the wire lies outside. The reading falls to 0 × 6 = 0 A while the current stays unchanged.']
  ],
  deeper:['두 그림은 서로 다른 배치입니다. 고리를 열지 않고 같은 평면에서 옮기려면 전선 위치를 지나야 해요.','The drawings are separate arrangements. A closed loop sliding between them in the plane must pass through the wire position.'],
  values:[2],compare:[3]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["유도 충전 코일의 위치","Positioning a charging coil"],"context":["충전 시험에서 두 코일 중심의 수평 거리가 5 cm 미만일 때만 측정값을 채택합니다. 원형 영역의 크기는 시험자가 정합니다.","A charging test accepts a reading only if the horizontal separation of two coil centers is below 5 cm. The experimenter sets this circular acceptance region."],"task":["중심 거리가 3 cm에서 5 cm로 늘면 두 측정값 중 어느 것을 채택할까요?","Which readings qualify as the separation grows from 3 cm to 5 cm?"],"steps":[["처음에는 5 − 3 = 2 cm가 남아 채택합니다.","Initially 5 − 3 = 2 cm remains, so accept the reading."],["거리를 2 cm 늘리면 여유는 5 − 5 = 0 cm입니다.","Moving 2 cm farther leaves a margin of 5 − 5 = 0 cm."],["5 cm 지점은 경계입니다. 두 번째 값은 제외합니다.","The 5 cm point is on the boundary. Exclude the second reading."]],"deeper":["첫 측정의 위치 오차가 최대 2 cm여도 될까요? 바깥 방향으로 정확히 2 cm 빗나가면 경계에 닿으므로 채택을 보장할 수 없습니다.","Does an error of at most 2 cm preserve acceptance for the first reading? An outward error of exactly 2 cm reaches the boundary, so acceptance is uncertain."],"values":[3,5],"compare":[5,5],"control":0,"direction":1},
{"title":["전류 센서의 유효 구간","Valid currents for a sensor"],"context":["입력 전류 t에 대해 센서 전압은 1 V에 전류와 기울기 a의 곱을 더한 값입니다. 전압이 두 한계 사이에 있을 때만 기록합니다.","For current t, the sensor adds the product of t and gain a to a 1 V offset. Record only voltages strictly between the limits."],"task":["상한과 기울기를 각각 7 V, 2 V/A에서 9 V, 4 V/A로 바꾸면 2 A를 계속 기록할까요?","Can we still record 2 A when the upper limit and gain change from 7 V and 2 V/A to 9 V and 4 V/A?"],"steps":[["처음 입력 구간은 (0,3) A입니다. 2 A에서 5 V가 나옵니다.","Initially the input interval is (0,3) A. A current of 2 A gives 5 V."],["변경 후 끝점은 (9 − 1)/4 = 2 A입니다.","The new endpoint is (9 − 1)/4 = 2 A."],["2 A의 출력은 9 V로 상한과 같아 기록에서 빠집니다.","At 2 A the output equals the 9 V limit, so omit this reading."]],"deeper":["기울기가 0이면 어떻게 될까요? 출력은 늘 1 V라서 열린구간 (1,9) V의 역상은 공집합입니다. 공집합도 열린집합입니다.","What if gain is zero? The output stays at 1 V, so the preimage of (1,9) V is empty. The empty set is open too."],"values":[7,2],"compare":[9,4],"control":0,"direction":1},
{"title":["축열조 외피의 이음매","Seams on a heat storage tank"],"context":["닫힌 각기둥 모양의 축열조 외피를 면마다 한 장씩 조립합니다. 모서리 한 곳당 이음매 검사에 전력량 2 Wh가 든다고 가정합니다.","Assemble a closed thermal storage tank casing with one panel per face. Assume inspection consumes 2 Wh per edge."],"task":["사각기둥에서 팔각기둥으로 바꾸면 검사 전력량과 오일러 지표는 어떻게 달라질까요?","How do inspection energy and Euler characteristic change from a square to an octagonal prism?"],"steps":[["사각기둥의 모서리는 12개라서 12 × 2 = 24 Wh입니다.","The square prism has 12 edges, requiring 12 × 2 = 24 Wh."],["팔각기둥의 모서리는 24개라서 24 × 2 = 48 Wh입니다.","The octagonal prism has 24 edges, requiring 24 × 2 = 48 Wh."],["검사에 24 Wh가 더 들지만 지표는 16 − 24 + 10 = 2로 같습니다.","Inspection takes 24 Wh more, while 16 − 24 + 10 = 2 gives the same characteristic."]],"deeper":["팔각기둥 윗면만 떼고 테두리를 남기면? 면만 하나 줄어 지표는 1이 됩니다. 모서리 검사는 여전히 48 Wh입니다.","Remove the top panel but leave its rim. Losing one face lowers the characteristic to 1. Edge inspections still require 48 Wh."],"values":[4],"compare":[8],"control":0,"direction":1},
{"title":["띠 가장자리의 가열선","A heater along a strip edge"],"context":["늘어나지 않는 절연 띠의 한 경계 성분 전체에 길이 1 m당 4 W를 내는 가열선을 놓습니다. 이음부 길이와 겹침은 무시합니다.","Fit a heater rated at 4 W per meter along one complete boundary component of an unstretched insulating strip. Ignore seam length and overlaps."],"task":["긴 변 3 m인 띠에서 반 바퀴 수를 1에서 4로 늘리면 가열 전력은 어떻게 될까요?","For a strip with 3 m long edges, how does heater power change from one to four half turns?"],"steps":[["한 번 비틀면 유일한 경계 길이는 6 m입니다.","One half turn gives a single boundary of length 6 m."],["이때 전력은 6 × 4 = 24 W입니다.","This requires 6 × 4 = 24 W."],["네 번이면 한 경계에 3 m만 필요해 12 W로 줄어듭니다.","Four half turns need just 3 m per circuit, reducing power to 12 W."]],"deeper":["모든 경계를 가열한다면? 두 경우 모두 전체 길이가 6 m이므로 24 W입니다.","What if every boundary is heated? Both cases total 6 m and require 24 W."],"values":[1,3],"compare":[4,3],"control":0,"direction":1}
);
