const clips = {
 "ko": [
  [
   [
    0.0,
    8.0,
    "1옴 저항에서 2와트를 쓰려면 전류는 몇 암페어일까요? 전력에서 목표값을 뺀 차이가 0이 되는 양의 전류를 찾습니다."
   ],
   [
    8.0,
    16.0,
    "1암페어일 때는 전력이 부족하고 2암페어일 때는 넘칩니다. 그래프가 이어져 있으니 그 사이에 해가 있어요."
   ],
   [
    16.0,
    24.0,
    "양 끝의 평균인 1.5암페어를 시험해요. 전력이 목표보다 크므로 왼쪽 절반을 남깁니다."
   ],
   [
    24.0,
    32.0,
    "새 구간의 가운데는 1.25암페어입니다. 이번에는 전력이 부족해서 오른쪽 절반을 남겨요."
   ],
   [
    32.0,
    40.0,
    "세 번째 중점에서도 차이가 음수입니다. 왼쪽 끝을 중점으로 바꾸면 구간의 폭은 처음의 8분의 1이 돼요."
   ],
   [
    40.0,
    48.0,
    "네 번째 중점에서는 차이가 양수로 바뀝니다. 오른쪽 끝을 중점으로 바꾸면 폭이 다시 반으로 줄어요."
   ],
   [
    48.0,
    56.0,
    "남은 구간의 중점을 답으로 택해요. 실제 해까지의 거리는 이 구간의 폭의 절반을 넘지 않습니다."
   ]
  ],
  [
   [
    0.0,
    6.0,
    "전력이 시간의 제곱에 따라 늘어납니다. 두 시간 동안 생산한 전력량을 구해 봅시다."
   ],
   [
    6.0,
    12.0,
    "한 시간 간격으로 전력을 읽으면 차례로 영, 일, 사 킬로와트입니다."
   ],
   [
    12.0,
    18.0,
    "처음 두 값을 평균하고 한 시간을 곱하면 영 점 오 킬로와트시입니다."
   ],
   [
    18.0,
    24.0,
    "일과 사의 평균은 이 점 오입니다. 한 시간을 곱하면 이 점 오 킬로와트시예요."
   ],
   [
    24.0,
    30.0,
    "두 구간의 넓이를 더하면 전력량은 약 삼 킬로와트시입니다."
   ],
   [
    30.0,
    36.0,
    "두 점을 잇는 직선이 곡선 위에 놓입니다. 그래서 실제 넓이보다 크게 나옵니다."
   ],
   [
    36.0,
    42.0,
    "삼십 분마다 측정하면 네 구간의 합은 이 점 칠오 킬로와트시입니다."
   ],
   [
    42.0,
    48.0,
    "이 예에서는 구간 수를 두 배로 늘리면 오차가 처음의 사분의 일로 줄어듭니다."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "저항은 일 옴이에요. 이 와트를 쓰려면 전류는 몇 암페어일까요? 양수만 찾아요."
   ],
   [
    8.0,
    16.0,
    "이 암페어에서 시작할게요. 전력이 사 와트라서 목표보다 이 와트 높아요."
   ],
   [
    16.0,
    24.0,
    "이 점에서 기울기는 암페어당 사 와트예요. 이 점을 지나는 접선은 가로축을 어디서 만날까요?"
   ],
   [
    24.0,
    32.0,
    "현재 전류에서 전력 차이를 기울기로 나눈 값을 빼요. 다음 전류는 일 점 오 암페어예요."
   ],
   [
    32.0,
    40.0,
    "일 암페어에서 시작하면 전력이 부족해요. 오른쪽으로 이동해 같은 값에 도착합니다."
   ],
   [
    40.0,
    48.0,
    "교점 근처를 확대해 볼까요? 다시 곡선으로 올라가 새 접선을 그립니다."
   ],
   [
    48.0,
    56.0,
    "한 번 더 갱신한 전류로 전력을 구해 보세요. 목표인 이 와트에 아주 가까워집니다."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "육십 도인 전력 변환기 부품을 이십 도 공기 중에 둡니다. 십 분 뒤에는 몇 도일까요?"
   ],
   [
    8.0,
    16.0,
    "분당 온도 감소율은 온도 차의 십 분의 일이에요. 처음에는 분당 사 도씩 식습니다."
   ],
   [
    16.0,
    24.0,
    "이 분 동안 처음 기울기를 써요. 팔 도가 내려가서 오십이 도예요."
   ],
   [
    24.0,
    32.0,
    "이제 공기와의 온도 차이는 삼십이 도예요. 기울기를 다시 구하니 냉각이 느려졌어요."
   ],
   [
    32.0,
    40.0,
    "매번 남은 온도 차이의 이십 퍼센트만큼 식어요. 다섯 걸음 뒤 예측값은 약 삼십삼 도예요."
   ],
   [
    40.0,
    48.0,
    "이 모형의 정확한 온도는 약 삼십오 도예요. 가파른 기울기를 오래 써서 예측값이 낮아요."
   ],
   [
    48.0,
    56.0,
    "일 분마다 기울기를 바꿔 볼까요? 더 자주 갱신하니 예측값이 정확한 해에 가까워져요."
   ]
  ]
 ],
 "en": [
  [
   [
    0.0,
    8.0,
    "What positive current gives two watts in a one-ohm resistor? Subtract the target power and look for a zero."
   ],
   [
    8.0,
    16.0,
    "One ampere gives too little power and two give too much. A continuous curve must cross zero in between."
   ],
   [
    16.0,
    24.0,
    "Test the midpoint, one and a half amperes. Power is too high, so keep the left half."
   ],
   [
    24.0,
    32.0,
    "The next midpoint is one and a quarter amperes. This gives too little power, so keep the right half."
   ],
   [
    32.0,
    40.0,
    "The third midpoint still gives a negative difference. Move the left endpoint up. One eighth of the width remains."
   ],
   [
    40.0,
    48.0,
    "The fourth midpoint gives a positive difference. Move the right endpoint down to halve the width again."
   ],
   [
    48.0,
    56.0,
    "Take the center of the remaining interval as the estimate. Its error is at most half the width of that interval."
   ]
  ],
  [
   [
    0.0,
    6.0,
    "Power rises with the square of time. How much energy does the generator produce in two hours?"
   ],
   [
    6.0,
    12.0,
    "At hourly intervals we read zero, one and four kilowatts."
   ],
   [
    12.0,
    18.0,
    "Average the first two powers and multiply by one hour. We get half a kilowatt hour."
   ],
   [
    18.0,
    24.0,
    "One and four average to two point five. This gives two point five kilowatt hours."
   ],
   [
    24.0,
    30.0,
    "Adding the two areas gives an estimate of three kilowatt hours."
   ],
   [
    30.0,
    36.0,
    "The straight segments lie above the curve, so the estimate is too large."
   ],
   [
    36.0,
    42.0,
    "With half-hour intervals, the four areas add up to two point seven five kilowatt hours."
   ],
   [
    42.0,
    48.0,
    "In this example, doubling the interval count cuts the error to one quarter."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "We want two watts in a one-ohm resistor. Plot power minus two watts against positive current."
   ],
   [
    8.0,
    16.0,
    "Start at two amperes. Four watts is two watts above our target."
   ],
   [
    16.0,
    24.0,
    "The slope here is four watts per ampere. Where does the tangent at this point cross the horizontal axis?"
   ],
   [
    24.0,
    32.0,
    "Subtract the power difference divided by the slope. Our next estimate is one and a half amperes."
   ],
   [
    32.0,
    40.0,
    "Start at one ampere instead. Power is low, so we move right to the same estimate."
   ],
   [
    40.0,
    48.0,
    "Zoom in around the crossing. Go back up to the curve and draw a new tangent."
   ],
   [
    48.0,
    56.0,
    "Update once more and calculate the power. It is now very close to two watts."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "A converter part at sixty degrees Celsius cools in air at twenty. How warm is it after ten minutes?"
   ],
   [
    8.0,
    16.0,
    "Cooling starts at one tenth of the temperature gap per minute. That is four degrees per minute."
   ],
   [
    16.0,
    24.0,
    "Use the starting slope for two minutes. Subtract eight degrees to reach fifty-two."
   ],
   [
    24.0,
    32.0,
    "The temperature gap is now thirty-two degrees. Recompute the slope and see how cooling slows."
   ],
   [
    32.0,
    40.0,
    "Each step removes twenty percent of the remaining gap. Five steps predict about thirty-three degrees."
   ],
   [
    40.0,
    48.0,
    "The exact model gives about thirty-five degrees. Holding each steep slope too long makes our estimate low."
   ],
   [
    48.0,
    56.0,
    "Recompute the slope every minute. More frequent updates bring the estimate closer to the exact solution."
   ]
  ]
 ]
};
