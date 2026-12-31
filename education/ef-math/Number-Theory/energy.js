const energyCases=[
 {
  title:['태양광 모듈 묶음','Grouping solar modules'],
  context:['모듈 한 장은 일정한 조건에서 300 W를 냅니다. 이 모형에서는 다섯 장을 한 조로 완성해야만 그 조의 전력을 사용합니다. 손실은 무시합니다.','Each module supplies 300 W under fixed conditions. In this model only complete groups of five deliver power. Ignore losses.'],
  task:['모듈 수가 14장에서 15장으로 늘면 사용 가능한 출력은 얼마나 증가할까요?','How much usable power is gained when the module count rises from fourteen to fifteen?'],
  steps:[
   ['14 = 5 × 2 + 4입니다. 두 조의 출력은 10 × 300 = 3000 W입니다.','Since 14 = 5 × 2 + 4, two complete groups supply 10 × 300 = 3000 W.'],
   ['15장은 세 조를 완성하므로 15 × 300 = 4500 W를 냅니다.','Fifteen modules form three groups and deliver 15 × 300 = 4500 W.'],
   ['처음에 남아 있던 네 장도 함께 쓰게 됩니다. 출력 차이는 1500 W입니다.','The four unused modules also start contributing. The power gain is 1500 W.']
  ],
  deeper:['16장이 되면 한 장이 남습니다. 다음으로 출력이 늘어나는 모듈 수는 몇 장일까요?','With sixteen modules one stays unused. At what count does power next increase?'],
  values:[14],compare:[15]
 },
 {
  title:['정사각형 집열판 배열','Arranging square collectors'],
  context:['한 변이 1 m인 정사각형 태양열 집열판을 모두 써서 빈틈없는 직사각형을 만듭니다. 바깥 테두리에만 단열재를 붙입니다.','Use every square solar collector of side 1 m to fill a rectangle without gaps. Insulation runs along the outer perimeter only.'],
  task:['집열판이 13개와 14개일 때 가장 짧은 테두리는 각각 몇 미터일까요?','What is the shortest perimeter using thirteen collectors, and using fourteen?'],
  steps:[
   ['13은 소수이므로 배열은 1 × 13뿐입니다. 테두리는 2 × (1 + 13) = 28 m입니다.','Thirteen is prime, so only 1 × 13 works up to rotation. Its perimeter is 2 × (1 + 13) = 28 m.'],
   ['14에는 1 × 14와 2 × 7이 가능합니다. 두 테두리 길이는 30 m와 18 m입니다.','Fourteen allows 1 × 14 or 2 × 7. Their perimeters are 30 m and 18 m.'],
   ['집열판을 하나 늘리고 재배치하면 최소 테두리는 28 m에서 18 m로 10 m 줄어듭니다.','Adding one collector and rearranging reduces the shortest perimeter from 28 m to 18 m, saving 10 m.']
  ],
  deeper:['면적 dh가 일정하면 (h + d)² = (h − d)² + 4dh입니다. 두 변의 차이가 작을수록 둘레도 짧습니다.','At fixed area dh, use (h + d)² = (h − d)² + 4dh. A smaller side difference gives a shorter perimeter.'],
  values:[13],compare:[14]
 },
 {
  title:['발전소 배선 자재','Cable stock at a power plant'],
  context:['발전소 모형의 배선 두 묶음을 자투리 없이 똑같은 길이로 자릅니다. 가장 긴 길이를 쓰고 각 조각 양 끝에 단자를 하나씩 붙입니다.','Cut two cable runs for a model plant into the longest possible equal pieces with no waste. Each piece needs one connector at each end.'],
  task:['18 m와 함께 쓰는 둘째 길이를 12 m에서 13 m로 바꾸면 단자는 몇 개 더 필요할까요?','Keep the first run at 18 m. How many extra connectors are needed if the second changes from 12 m to 13 m?'],
  steps:[
   ['18과 12의 최대공약수는 6입니다. 6 m씩 자르면 3 + 2 = 5조각입니다.','The greatest common divisor of 18 and 12 is 6. Cutting at 6 m gives 3 + 2 = 5 pieces.'],
   ['18과 13의 최대공약수는 1입니다. 1 m씩 자르면 18 + 13 = 31조각입니다.','The greatest common divisor of 18 and 13 is 1. Cutting at 1 m gives 18 + 13 = 31 pieces.'],
   ['한 조각에 단자가 두 개이므로 2 × (31 − 5) = 52개가 더 필요합니다.','Two connectors per piece means 2 × (31 − 5) = 52 additional connectors.']
  ],
  deeper:['둘째 길이가 15 m이면 최대공약수는 3이고 총 11조각입니다. 13 m일 때보다 단자가 40개 적게 듭니다.','At 15 m the greatest common divisor is 3. Eleven pieces use forty fewer connectors than in the 13 m case.'],
  values:[12],compare:[13]
 },
 {
  title:['동시에 켜지는 펌프','Pumps starting together'],
  context:['두 펌프는 함께 출발한 뒤 4분과 b분 간격으로 각각 켜지며 매번 10초간 2 kW씩 씁니다. 시각은 정확하고 다른 부하는 없습니다.','Two pumps start together and repeat every 4 and b minutes respectively. Each draws 2 kW for ten seconds at a time. Assume exact timing and no other loads.'],
  task:['첫 가동이 끝난 뒤 15분 시점까지 두 펌프가 동시에 다시 켜져 4 kW가 필요한지 b가 6분과 7분일 때 비교하세요.','Compare periods b of 6 and 7 minutes. Will another 4 kW start occur in the first 15 minutes after the initial start?'],
  steps:[
   ['4와 6의 최소공배수는 12입니다. 12분에 두 펌프가 다시 켜집니다.','The least common multiple of 4 and 6 is 12. Both pumps start again at minute twelve.'],
   ['4와 7의 최소공배수는 28입니다. 첫 재회는 15분 뒤의 관찰 범위를 벗어납니다.','Four and seven first coincide at minute 28, beyond the 15 minute window.'],
   ['따라서 두 번째 4 kW 가동은 6분 주기일 때만 관찰됩니다. 시작이 다르면 적어도 1분 차이가 납니다.','Only the six minute setting shows a second 4 kW event in the window. Distinct starts are at least one minute apart.']
  ],
  deeper:['최고 출력은 두 경우 모두 4 kW입니다. 관찰 시간을 30분으로 늘려 겹치는 횟수를 세어 보세요.','Both cases can peak at 4 kW. Extend the window to thirty minutes and count the overlaps.'],
  values:[6],compare:[7]
 }
];

// Units built by production/chapters/build.py
energyCases.push(
{"title":["발전 센서 시험 묶음","Test batches for generator sensors"],"context":["발전기용 센서를 매번 같은 수만큼 시험합니다. 한 번에 1개도 가능하고 전부를 동시에 시험해도 됩니다. 남는 센서는 없어야 합니다.","Test generator sensors in equal batches without leftovers. The bench can handle anything from a single sensor to the entire lot."],"task":["센서가 12개에서 72개로 늘면 가능한 시험 묶음 크기는 몇 가지 늘까요?","How many more batch sizes are possible when the lot grows from 12 to 72 sensors?"],"steps":[["12개에서는 지수 선택이 3 × 2라 6가지 크기입니다.","For 12 sensors there are 3 × 2 = 6 batch sizes."],["72개는 2³ × 3²이므로 4 × 3 = 12가지입니다.","For 72 = 2³ × 3² sensors, there are 4 × 3 = 12 choices."],["가능한 묶음 크기가 12 − 6 = 6가지 늘어납니다.","The number of sizes increases by 12 − 6 = 6."]],"deeper":["한 번에 최대 8개만 시험한다면? 72의 약수 중 1, 2, 3, 4, 6, 8만 남아 6가지입니다.","If capacity is eight sensors, only 1, 2, 3, 4, 6 and 8 divide 72 within that limit, leaving six choices."],"values":[2,1],"compare":[3,2],"control":0,"direction":1},
{"title":["사각 발열판의 증설","Expanding a square heater"],"context":["모든 칸에 정격 2 W인 발열 소자가 하나씩 있습니다. 전원은 각 소자를 정격으로 동시에 구동한다고 가정합니다.","Each cell holds a 2 W heater element. Assume the supply runs every element at its rated power simultaneously."],"task":["한 변을 4칸에서 6칸으로 늘리면 전력이 얼마나 더 필요할까요?","How much extra power is needed to grow from four to six cells per side?"],"steps":[["처음에는 16칸이라 16 × 2 = 32 W입니다.","Initially 16 cells draw 16 × 2 = 32 W."],["추가한 두 층의 칸 수는 9 + 11 = 20개입니다.","The two layers add 9 + 11 = 20 cells."],["20 × 2 = 40 W가 더 들어 총 72 W입니다.","An extra 20 × 2 = 40 W brings the total to 72 W."]],"deeper":["한 변이 6칸인 상태에서 가로줄 하나만 늘리면? 직사각형이 되어 6칸에 해당하는 12 W만 추가됩니다.","Add just a single row to the six by six grid. The new rectangle gains six cells, adding only 12 W."],"values":[4],"compare":[6],"control":0,"direction":1},
{"title":["풍력 단지의 계측 신호","Monitoring signals at a wind farm"],"context":["두 풍력 계측기가 매 신호에 자료 한 건씩을 보냅니다. 동시 전송 때마다 별도 중계기가 한 번 작동해 3 J를 씁니다. 신호 길이는 무시합니다.","Two wind monitors each send one record per signal. Each coincidence triggers a relay that uses 3 J. Treat signals as instantaneous."],"task":["관측 시작부터 24분 직전까지 d가 1분일 때와 2분일 때 중계기 에너지를 비교하세요.","Compare relay energy for offsets of one and two minutes from the start up to but excluding minute 24."],"steps":[["1분 차이면 짝수와 홀수가 갈려 동시 신호가 0회입니다.","A one minute offset gives opposite parities and zero coincidences."],["2분 차이면 8분과 20분에 두 번 겹칩니다.","With a two minute offset, matches occur at minutes 8 and 20."],["중계기 에너지는 0 J에서 2 × 3 = 6 J로 늘어납니다.","Relay energy rises from 0 J to 2 × 3 = 6 J."]],"deeper":["6분 늦게 시작해도 두 번 만날까요? 0분에는 아직 둘째가 시작하지 않았고 24분은 제외하므로 12분만 남습니다.","Does a six minute delay also give two matches? The second device has not started at zero and minute 24 is excluded, leaving minute 12 alone."],"values":[1],"compare":[2],"control":0,"direction":1},
{"title":["시험용 부하 조합","Choosing test loads"],"context":["부하 시험대에는 3 kW와 5 kW 저항기가 충분합니다. 각 저항기는 끄거나 정격으로 켜며 전체 전력은 각 정격의 합으로 봅니다.","A load bank has ample 3 kW and 5 kW resistors. Each resistor is off or at rated power. Add the active ratings to obtain the total."],"task":["15 kW에서 30 kW로 목표를 높이면 조합 수와 필요한 최소 대수는 어떻게 바뀔까요?","How do the number of combinations and minimum unit count change from 15 kW to 30 kW?"],"steps":[["15 kW는 두 조합 중 5 kW 세 대가 최소입니다.","Of two combinations for 15 kW, three 5 kW units use the fewest devices."],["30 kW는 (10,0), (5,3), (0,6) 세 조합입니다.","For 30 kW the three pairs are (10,0), (5,3) and (0,6)."],["최소는 5 kW 여섯 대입니다. 조합은 하나, 최소 대수는 세 대 늘어요.","Six 5 kW units are minimal. There is one more combination and the minimum rises by three units."]],"deeper":["5 kW 저항기가 네 대뿐이라면? 30 kW에서 (0,6)이 빠져 최소는 (5,3)의 여덟 대입니다.","With only four 5 kW units available, (0,6) drops out at 30 kW, leaving eight devices in (5,3) as the minimum."],"values":[15],"compare":[30],"control":0,"direction":1}
);
