const clips = {
 "ko": [
  [
   [
    0.0,
    8.0,
    "한 시점에 각 발전기가 가동 가능할 확률은 80퍼센트입니다. 세 발전기의 상태는 서로 독립이라고 가정해요."
   ],
   [
    8.0,
    16.0,
    "가동 가능한 발전기 수를 엑스라고 합시다. 먼저 A와 B만 가동 가능한 경우를 볼까요?"
   ],
   [
    16.0,
    24.0,
    "서로 독립이므로 세 상태의 확률을 곱합니다. A와 B만 가동 가능할 확률은 12.8퍼센트입니다."
   ],
   [
    24.0,
    32.0,
    "가동 불가인 한 대가 A나 B일 수도 있어요. 정확히 두 대가 가동 가능한 배치는 모두 세 가지입니다."
   ],
   [
    32.0,
    40.0,
    "세 배치는 한꺼번에 일어날 수 없어서 확률을 더합니다. 같은 확률을 세 번 더하면 38.4퍼센트예요."
   ],
   [
    40.0,
    48.0,
    "이번에는 세 대가 모두 가동 가능할 확률을 구합니다. 0.8을 세 번 곱하면 51.2퍼센트입니다."
   ],
   [
    48.0,
    56.0,
    "적어도 두 대라면 두 대와 세 대가 모두 포함됩니다. 두 확률을 더하면 89.6퍼센트입니다."
   ]
  ],
  [
   [
    0.0,
    6.0,
    "전력계로 측정한 네 값을 막대 높이로 나타냈습니다. 평균을 예상해 보세요."
   ],
   [
    6.0,
    12.0,
    "가장 큰 막대에서 가장 작은 막대로 두 칸을 옮겨 높이를 맞춰 봅니다."
   ],
   [
    12.0,
    18.0,
    "네 값의 합은 십육 킬로와트입니다. 이를 넷으로 나누면 평균은 사 킬로와트예요."
   ],
   [
    18.0,
    24.0,
    "원래 측정값에서 평균을 뺍니다. 양수와 음수가 서로 상쇄돼요."
   ],
   [
    24.0,
    30.0,
    "평균에서 두 칸 떨어진 두 막대가 각각 제곱 편차 사를 만듭니다."
   ],
   [
    30.0,
    36.0,
    "네 값을 모집단 전체로 봅니다. 제곱 편차의 합인 팔을 넷으로 나누면 분산은 이입니다."
   ],
   [
    36.0,
    42.0,
    "표준편차는 분산의 음이 아닌 제곱근입니다. 단위가 다시 킬로와트가 돼요."
   ],
   [
    42.0,
    48.0,
    "모든 측정값이 사 킬로와트라면 평균은 그대로이고 분산은 영입니다."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "발전 설비 만 대를 점검해요. 고장률이 일 퍼센트라면 고장 설비는 평균 백 대예요."
   ],
   [
    8.0,
    16.0,
    "나머지 구천구백 대는 정상이에요. 두 집단에서 경보가 몇 번씩 울릴까요?"
   ],
   [
    16.0,
    24.0,
    "고장 설비 열 대 중 아홉 대에서 경보가 울려요. 진짜 경보는 평균 아흔 건입니다."
   ],
   [
    24.0,
    32.0,
    "정상 설비에서도 오 퍼센트는 경보가 울려요. 오경보가 평균 사백아흔다섯 건이나 됩니다."
   ],
   [
    32.0,
    40.0,
    "이제 경보가 울린 설비만 모아 봅시다. 예상 경보는 모두 오백여든다섯 건이에요."
   ],
   [
    40.0,
    48.0,
    "실제 고장 경보 수를 전체 경보 수로 나눕니다. 약 십오 점 사 퍼센트예요."
   ],
   [
    48.0,
    56.0,
    "감지율은 그대로, 오경보율은 일 퍼센트로 낮춰요. 이제 경보의 절반 가까이가 진짜예요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "발전기의 가동 확률은 팔십 퍼센트예요. 서로 독립인 관찰을 스물다섯 번 해 볼까요?"
   ],
   [
    8.0,
    16.0,
    "첫째 팀은 스무 번 가동 가능하다고 기록했어요. 전체 관찰 횟수로 나누면 팔십 퍼센트예요."
   ],
   [
    16.0,
    24.0,
    "둘째 팀에서는 열여덟 번이라서 칠십이 퍼센트예요. 조건이 같아도 결과는 달라질 수 있어요."
   ],
   [
    24.0,
    32.0,
    "각 막대의 높이는 그 비율이 나올 확률이에요. 주황색 선은 실제 가동 확률을 나타내요."
   ],
   [
    32.0,
    40.0,
    "표본 비율의 표준편차를 표준오차라고 해요. 여기서는 팔 퍼센트포인트입니다."
   ],
   [
    40.0,
    48.0,
    "백 번씩 관찰하면 비율들이 가운데로 더 모여요. 표준오차는 사 퍼센트포인트로 줄어요."
   ],
   [
    48.0,
    56.0,
    "같은 조건에서 관찰 횟수를 네 배로 늘리면 표준오차는 절반이 됩니다."
   ]
  ]
 ],
 "en": [
  [
   [
    0.0,
    8.0,
    "Each turbine has an eighty percent chance of being available. Assume their states are independent."
   ],
   [
    8.0,
    16.0,
    "Let X count the available turbines. Start with the case where only A and B are available."
   ],
   [
    16.0,
    24.0,
    "Independence lets us multiply the three probabilities. This outcome has a chance of twelve point eight percent."
   ],
   [
    24.0,
    32.0,
    "The unavailable unit could also be A or B. There are three ways for exactly two to be available."
   ],
   [
    32.0,
    40.0,
    "The three outcomes cannot happen together, so add their chances. Three equal terms give thirty-eight point four percent."
   ],
   [
    40.0,
    48.0,
    "Now consider all three turbines being available. The product is fifty-one point two percent."
   ],
   [
    48.0,
    56.0,
    "At least two means either two or three. Adding their probabilities gives eighty-nine point six percent."
   ]
  ],
  [
   [
    0.0,
    6.0,
    "The bars show four power readings. What do you expect the mean to be?"
   ],
   [
    6.0,
    12.0,
    "Move two units from the tallest bar to the shortest. This levels all four bars."
   ],
   [
    12.0,
    18.0,
    "The sum is sixteen kilowatts. Divide by four for a mean of four kilowatts."
   ],
   [
    18.0,
    24.0,
    "Subtract the mean from each original reading. The positive and negative differences cancel."
   ],
   [
    24.0,
    30.0,
    "The two bars that differ by two units each contribute a squared deviation of four."
   ],
   [
    30.0,
    36.0,
    "Treat all four readings as the population. Divide eight by four to get a variance of two."
   ],
   [
    36.0,
    42.0,
    "The standard deviation is the square root of variance. Its unit is kilowatts again."
   ],
   [
    42.0,
    48.0,
    "If all four readings were four, the mean would stay the same but the variance would be zero."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Inspect ten thousand generators. At a one percent fault rate, expect a hundred faulty units."
   ],
   [
    8.0,
    16.0,
    "Expect nine thousand nine hundred healthy units. How many alarms come from each group?"
   ],
   [
    16.0,
    24.0,
    "The sensor detects nine faults in ten. That gives ninety true alarms on average."
   ],
   [
    24.0,
    32.0,
    "Five percent of healthy units trigger alarms. Expect four hundred and ninety-five false alarms."
   ],
   [
    32.0,
    40.0,
    "Focus on units that triggered an alarm. Together we expect five hundred and eighty-five alarms."
   ],
   [
    40.0,
    48.0,
    "Divide true alarms by all alarms. About fifteen point four percent of alarms indicate a fault."
   ],
   [
    48.0,
    56.0,
    "Reduce the false alarm rate to one percent. Now nearly half the alarms are genuine."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "A generator is available with probability eighty percent. Imagine twenty-five independent checks."
   ],
   [
    8.0,
    16.0,
    "Team A sees twenty successes. Divide by twenty-five checks to get eighty percent."
   ],
   [
    16.0,
    24.0,
    "Team B sees eighteen successes, or seventy-two percent. Samples can differ under identical conditions."
   ],
   [
    24.0,
    32.0,
    "Each bar gives the probability of one sample proportion. Orange marks the true availability."
   ],
   [
    32.0,
    40.0,
    "The standard deviation of the sample proportion is its standard error. Here it is eight percentage points."
   ],
   [
    40.0,
    48.0,
    "With a hundred checks, the proportions cluster more tightly. The standard error falls to four percentage points."
   ],
   [
    48.0,
    56.0,
    "Keep the conditions fixed and quadruple the number of independent checks. The standard error halves."
   ]
  ]
 ]
};
