const clips = {
 "ko": [
  [
   [
    0.0,
    8.0,
    "네 시간 동안 태양광 출력이 이렇게 변한다고 해 봅시다. 한 시간 뒤에는 얼마나 빠르게 늘고 있을까요?"
   ],
   [
    8.0,
    16.0,
    "한 시간 뒤 출력은 3킬로와트입니다. 두 시간 뒤에는 4킬로와트가 됩니다."
   ],
   [
    16.0,
    24.0,
    "출력의 차이를 시간 차이로 나눠요. 이 한 시간 동안 평균적으로 시간당 1킬로와트 늘었습니다."
   ],
   [
    24.0,
    32.0,
    "두 번째 점을 가까이 옮겨 볼까요? 시간 간격을 줄일수록 기울기가 2에 가까워집니다."
   ],
   [
    32.0,
    40.0,
    "시간 간격이 0에 가까워질 때의 기울기를 미분계수라고 해요. 한 시간 뒤에는 시간당 2킬로와트씩 늘고 있습니다."
   ],
   [
    40.0,
    48.0,
    "두 시간 뒤에는 접선이 수평입니다. 이때 출력이 4킬로와트로 가장 높습니다."
   ],
   [
    48.0,
    56.0,
    "세 시간 뒤에는 기울기가 음수입니다. 출력은 여전히 양수지만 점점 줄어들고 있어요."
   ]
  ],
  [
   [
    0.0,
    6.0,
    "펌프가 저수조로 물을 올립니다. 삼 분 뒤 물의 양을 예측해 볼까요?"
   ],
   [
    6.0,
    12.0,
    "눈금 하나는 일 세제곱미터입니다. 처음에는 물이 한 눈금만큼 들어 있어요."
   ],
   [
    12.0,
    18.0,
    "분당 이 세제곱미터가 들어오고 물은 빠져나가지 않습니다."
   ],
   [
    18.0,
    24.0,
    "유량 그래프에서 가로는 시간이고 세로는 분당 들어오는 물의 양입니다."
   ],
   [
    24.0,
    30.0,
    "삼 분에 분당 이 세제곱미터를 곱하면 새로 들어온 물은 육 세제곱미터입니다."
   ],
   [
    30.0,
    36.0,
    "처음 들어 있던 양까지 더하면 물은 모두 칠 세제곱미터입니다."
   ],
   [
    36.0,
    42.0,
    "같은 출발점에서 펌프를 이 분만 돌리면 물은 몇 눈금까지 찰까요?"
   ],
   [
    42.0,
    48.0,
    "물은 네 눈금만큼 늘어납니다. 처음 한 눈금을 더하면 모두 다섯 눈금이에요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "태양광 출력은 두 시간 뒤 가장 높습니다. 네 시간 동안 생산한 에너지는 얼마일까요?"
   ],
   [
    8.0,
    16.0,
    "첫 한 시간의 출력을 중간 시각의 값으로 잡아 봅시다. 직사각형의 넓이가 예상 발전량입니다."
   ],
   [
    16.0,
    24.0,
    "나머지 세 시간도 같은 방법으로 계산해요. 네 넓이를 더하면 십일 킬로와트시입니다."
   ],
   [
    24.0,
    32.0,
    "시간 간격을 반씩 줄여 보세요. 직사각형의 윗변이 점점 곡선에 가까워집니다."
   ],
   [
    32.0,
    40.0,
    "간격을 한없이 줄인 합이 정적분이에요. 두 시간까지의 넓이부터 채워 볼까요?"
   ],
   [
    40.0,
    48.0,
    "뒤의 두 시간에도 같은 넓이가 더해집니다. 총발전량은 약 십 점 육칠 킬로와트시예요."
   ],
   [
    48.0,
    56.0,
    "발전량을 미분하면 출력이 됩니다. 네 시간 뒤 출력은 영이지만 누적 발전량은 그대로예요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "태양광 설비 부지 한쪽에 벽이 있어요. 나머지 세 변에 울타리 이십 미터를 나눠 씁니다."
   ],
   [
    8.0,
    16.0,
    "깊이를 사 미터로 잡으면 폭은 십이 미터예요. 둘을 곱한 넓이는 사십팔 제곱미터입니다."
   ],
   [
    16.0,
    24.0,
    "깊이를 육 미터로 늘리면 폭은 팔 미터로 줄어요. 넓이가 그대로네요. 더 넓힐 수 있을까요?"
   ],
   [
    24.0,
    32.0,
    "깊이가 영이면 넓이도 영입니다. 깊이가 십 미터이면 폭이 사라져서 넓이가 다시 영이 돼요."
   ],
   [
    32.0,
    40.0,
    "깊이 사 미터에서 기울기는 양수이고 육 미터에서는 음수예요. 그 사이에서 접선이 수평이 됩니다."
   ],
   [
    40.0,
    48.0,
    "기울기가 영이 되는 깊이는 오 미터입니다. 앞에서는 넓이가 늘고 뒤에서는 줄어 여기가 최대예요."
   ],
   [
    48.0,
    56.0,
    "두 변은 각각 오 미터, 남은 변은 십 미터입니다. 울타리를 모두 써서 오십 제곱미터를 확보해요."
   ]
  ]
 ],
 "en": [
  [
   [
    0.0,
    8.0,
    "Imagine this four-hour solar power curve. How fast is the output rising at the first hour?"
   ],
   [
    8.0,
    16.0,
    "The output is three kilowatts after one hour. After two hours it reaches four kilowatts."
   ],
   [
    16.0,
    24.0,
    "Divide the rise in power by the elapsed time. Here the average increase is one kilowatt per hour."
   ],
   [
    24.0,
    32.0,
    "Move the second point closer to the first. The slope approaches two as the time gap shrinks."
   ],
   [
    32.0,
    40.0,
    "The limiting slope is the derivative. Here the power is rising at two kilowatts per hour."
   ],
   [
    40.0,
    48.0,
    "At two hours the tangent is horizontal. Output peaks at four kilowatts."
   ],
   [
    48.0,
    56.0,
    "At three hours the slope is negative. Output is still positive, but it is falling."
   ]
  ],
  [
   [
    0.0,
    6.0,
    "A pump lifts water into a tank. How much water will it hold after three minutes?"
   ],
   [
    6.0,
    12.0,
    "Each mark is one cubic meter. The water starts at the first mark."
   ],
   [
    12.0,
    18.0,
    "Two cubic meters enter every minute. No water leaves the tank."
   ],
   [
    18.0,
    24.0,
    "Width represents time. Height shows the volume entering each minute."
   ],
   [
    24.0,
    30.0,
    "Three minutes times two cubic meters per minute gives six cubic meters of new water."
   ],
   [
    30.0,
    36.0,
    "Add the water that was already there. The tank now holds seven cubic meters."
   ],
   [
    36.0,
    42.0,
    "Start again and pump for just two minutes. Which mark will the water reach?"
   ],
   [
    42.0,
    48.0,
    "The pump adds four marks. Add the first mark to get a total of five."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Solar power peaks after two hours. How much energy do we collect in four hours?"
   ],
   [
    8.0,
    16.0,
    "Use the power halfway through the first hour. The rectangle's area estimates that hour's energy."
   ],
   [
    16.0,
    24.0,
    "Repeat this for the next three hours. The four areas add up to eleven kilowatt-hours."
   ],
   [
    24.0,
    32.0,
    "Keep halving the width. The tops of the rectangles follow the curve more closely."
   ],
   [
    32.0,
    40.0,
    "The limit of these sums is the integral. Shade the area up to two hours first."
   ],
   [
    40.0,
    48.0,
    "The next two hours add the same area. The total is about ten point six seven kilowatt-hours."
   ],
   [
    48.0,
    56.0,
    "The derivative of energy is power. At four hours power reaches zero. The shaded energy remains."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "One side of a solar yard runs along a wall. We have twenty meters of fence for the other three sides."
   ],
   [
    8.0,
    16.0,
    "At four meters deep, the yard is twelve meters wide. Multiply them to get forty-eight square meters."
   ],
   [
    16.0,
    24.0,
    "At six meters deep, the width falls to eight. The area is unchanged. Can we do better?"
   ],
   [
    24.0,
    32.0,
    "Zero depth gives zero area. At ten meters deep, the width vanishes and the area is zero again."
   ],
   [
    32.0,
    40.0,
    "The slope is positive at four meters and negative at six. Somewhere between them the tangent is level."
   ],
   [
    40.0,
    48.0,
    "Set the slope to zero to find a depth of five meters. Area increases before this point and decreases after it."
   ],
   [
    48.0,
    56.0,
    "Two five-meter sides and one ten-meter side use all the fence. The yard covers fifty square meters."
   ]
  ]
 ]
};
