const clips = {
 "ko": [
  [
   [
    0.0,
    8.0,
    "정사각형 틀을 돌린 뒤 표시한 센서를 제자리로 돌려 볼까요?"
   ],
   [
    8.0,
    16.0,
    "반시계로 구십 도 돌리면 센서가 왼쪽 위로 옮겨 갑니다."
   ],
   [
    16.0,
    24.0,
    "세 번 더 돌리면 원래 위치예요. 처음에 한 회전을 되돌린 거예요."
   ],
   [
    24.0,
    32.0,
    "처음부터 두 번 돌린 상태에서는 복귀에도 두 번이 필요해요."
   ],
   [
    32.0,
    40.0,
    "세 번 돌리면 한 번만 더 돌려야 해요. 필요한 에너지는 이 줄입니다."
   ],
   [
    40.0,
    48.0,
    "네 번 돌아 처음과 같아졌어요. 이렇게 그대로 두는 동작이 항등원입니다."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "설비 사진의 점을 돌리고 뒤집을 때 순서가 중요할까요?"
   ],
   [
    8.0,
    16.0,
    "파란 점은 먼저 구십 도 돌린 다음 가로축에 비춘 결과예요."
   ],
   [
    16.0,
    24.0,
    "주황 점은 먼저 비춘 결과예요. 두 점 사이 거리가 사 미터를 넘습니다."
   ],
   [
    24.0,
    32.0,
    "반 바퀴를 돌리는 경우에는 순서를 바꿔도 두 점이 겹칩니다."
   ],
   [
    32.0,
    40.0,
    "세 번 돌리면 다시 벌어져요. 열화상에서 찾은 위치가 달라질 수 있어요."
   ],
   [
    40.0,
    48.0,
    "한 바퀴 돌면 다시 겹칩니다. 다른 시작점에서도 같을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "세 충전기에 일을 번갈아 맡기면 사용량이 언제 같아질까요?"
   ],
   [
    8.0,
    16.0,
    "첫 시간의 사용량은 차례로 육, 삼, 영 킬로와트시입니다."
   ],
   [
    16.0,
    24.0,
    "작업을 한 칸씩 옮겨요. 두 시간이 지나면 둘째 충전기의 누적 사용량이 가장 커요."
   ],
   [
    24.0,
    32.0,
    "세 시간이 지나면 충전기마다 구 킬로와트시를 썼어요."
   ],
   [
    32.0,
    40.0,
    "넷째 시간에는 첫 시간과 같은 순서로 일을 맡았어요."
   ],
   [
    40.0,
    48.0,
    "여섯 시간 뒤에도 같아요. 아홉 시간 뒤의 값을 예측해 보세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "두 단계를 거쳐 작업 시간을 나누면 어느 시간에 일이 몰릴까요?"
   ],
   [
    8.0,
    16.0,
    "각 단계에서 한 시간씩 늦추면 모두 두 시간 늦게 시작합니다."
   ],
   [
    16.0,
    24.0,
    "한 번만 늦추는 길은 두 가지예요. 가운데 막대에 두 색이 쌓여요."
   ],
   [
    24.0,
    32.0,
    "둘째 가중치를 이로 바꾸면 세 막대의 높이는 일, 삼, 이가 됩니다."
   ],
   [
    32.0,
    40.0,
    "십이 킬로와트시를 여섯 몫으로 나눠요. 마지막 두 몫은 사 킬로와트시예요."
   ],
   [
    40.0,
    48.0,
    "가중치를 다시 바꿔 보세요. 가운데 막대는 여전히 전체의 절반인가요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "두 충전 요청을 각각 팔 킬로와트 이내로 골라 봐요."
   ],
   [
    8.0,
    16.0,
    "먼저 보통 합을 구하고 상한을 넘는 부분만 잘라 내요."
   ],
   [
    16.0,
    24.0,
    "삼 킬로와트와 사 킬로와트는 합쳐도 상한 안에 있어요."
   ],
   [
    24.0,
    32.0,
    "사 킬로와트씩 요청하면 정확히 상한에 이르게 돼요."
   ],
   [
    32.0,
    40.0,
    "십 킬로와트를 한 시간 요청하면 이 킬로와트시가 부족해요."
   ],
   [
    40.0,
    48.0,
    "상한에 걸린 값만 보고 두 요청의 합을 알아낼 수 있을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "열두 자리 중 영 번에서 출발해 같은 칸 수만큼 움직여요."
   ],
   [
    8.0,
    16.0,
    "두 칸씩 가면 짝수 번호만 지나 출발점으로 돌아와요."
   ],
   [
    16.0,
    24.0,
    "네 칸씩 가면 세 번 만에 돌아와서 위수는 삼이에요."
   ],
   [
    24.0,
    32.0,
    "여섯 칸은 반 바퀴라 두 번이면 제자리로 돌아와요."
   ],
   [
    32.0,
    40.0,
    "다섯 칸씩 가면 열두 곳을 검사해요. 한 곳에 이 줄씩 총 이십사 줄이에요."
   ],
   [
    40.0,
    48.0,
    "한 칸도 움직이지 않는 회전의 위수는 얼마일까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "가로로 놓인 축에 양의 일이라는 표시를 붙여 봐요."
   ],
   [
    8.0,
    16.0,
    "직각으로 한 번 돌리면 세로가 되어 표시가 바뀌어요."
   ],
   [
    16.0,
    24.0,
    "직각으로 두 번 돌면 반 바퀴라 축이 다시 가로로 놓여요."
   ],
   [
    24.0,
    32.0,
    "구십 도와 이백칠십 도의 표시를 곱하면 한 바퀴의 표시가 나와요."
   ],
   [
    32.0,
    40.0,
    "세 번 돌면 이상적인 편광판의 축이 세로라 수평 편광을 막아요."
   ],
   [
    40.0,
    48.0,
    "표시만 보고 제자리와 반 바퀴를 구별할 수 있을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "같은 전압을 쓰는 두 부하의 전력을 따로 계산해 봐요."
   ],
   [
    8.0,
    16.0,
    "공통인 전압을 밖으로 꺼내고 두 전류를 먼저 더해요."
   ],
   [
    16.0,
    24.0,
    "설정이 일이면 삼 볼트에 사 암페어라서 십이 와트예요."
   ],
   [
    24.0,
    32.0,
    "한 전류가 줄어든 만큼 다른 전류가 늘어 전류 합은 사 암페어예요."
   ],
   [
    32.0,
    40.0,
    "설정을 이로 높이면 전압이 올라서 십육 와트가 돼요."
   ],
   [
    40.0,
    48.0,
    "기울기를 두 배로 바꿔도 이차 항이 서로 지워질까요?"
   ]
  ]
 ],
 "en": [
  [
   [
    0.0,
    8.0,
    "After turning the square frame, can we bring the marked sensor back home?"
   ],
   [
    8.0,
    16.0,
    "A counterclockwise quarter turn moves our sensor to the upper left corner."
   ],
   [
    16.0,
    24.0,
    "Three further quarter turns in the same direction undo the first turn, giving its inverse."
   ],
   [
    24.0,
    32.0,
    "Starting from the position after two turns, we need two further turns to return."
   ],
   [
    32.0,
    40.0,
    "After three turns, only one remains. This reset costs two joules in our model."
   ],
   [
    40.0,
    48.0,
    "Four turns restore the starting configuration. An operation leaving everything unchanged is the identity."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "When we rotate a point and reflect it, does the order of operations matter?"
   ],
   [
    8.0,
    16.0,
    "The blue point comes from turning a quarter turn first, then reflecting across the horizontal axis."
   ],
   [
    16.0,
    24.0,
    "Orange shows reflection first. The two mapped points are more than four meters apart."
   ],
   [
    24.0,
    32.0,
    "For a half turn, both orders place the point in exactly the same spot."
   ],
   [
    32.0,
    40.0,
    "Three quarter turns separate the points again. Order can change where we locate a hot spot."
   ],
   [
    40.0,
    48.0,
    "A full turn brings both results together. Would that work for another starting point?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Rotate three tasks among three chargers. When will their energy totals be equal?"
   ],
   [
    8.0,
    16.0,
    "In the first hour the chargers use six, three and zero kilowatt hours respectively."
   ],
   [
    16.0,
    24.0,
    "Move each task one place. After two hours the second charger has used the most energy."
   ],
   [
    24.0,
    32.0,
    "After three hours each charger has used exactly nine kilowatt hours of energy."
   ],
   [
    32.0,
    40.0,
    "During hour four the chargers took the same loads as in hour one."
   ],
   [
    40.0,
    48.0,
    "The totals match again after six hours. Predict how much each uses after nine hours."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "We schedule a task in two stages. Which hour gets the most work?"
   ],
   [
    8.0,
    16.0,
    "A delay of one hour at each stage adds up to two hours altogether."
   ],
   [
    16.0,
    24.0,
    "There are two ways to delay once. Both colors contribute to the middle bar."
   ],
   [
    24.0,
    32.0,
    "Change the second weight to two. The three bars now measure one, three and two."
   ],
   [
    32.0,
    40.0,
    "The last hour gets two sixths of twelve kilowatt hours. That gives four kilowatt hours."
   ],
   [
    40.0,
    48.0,
    "Try another weight. Does the middle bar still account for half the total?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Choose two charging requests, each at most eight kilowatts in size."
   ],
   [
    8.0,
    16.0,
    "First add the requests, then trim any excess above the cap."
   ],
   [
    16.0,
    24.0,
    "Three kilowatts plus four kilowatts still fits under the cap."
   ],
   [
    24.0,
    32.0,
    "Two requests of four kilowatts each reach the cap exactly."
   ],
   [
    32.0,
    40.0,
    "Demanding ten kilowatts for one hour leaves two kilowatt hours unmet."
   ],
   [
    40.0,
    48.0,
    "Can the capped output alone tell us the original total request?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Start at slot zero and use equal steps around twelve slots."
   ],
   [
    8.0,
    16.0,
    "Steps of two visit only even slots before we return."
   ],
   [
    16.0,
    24.0,
    "Steps of four return after three moves, giving order three."
   ],
   [
    24.0,
    32.0,
    "Six slots make half a turn, so two moves restore the start."
   ],
   [
    32.0,
    40.0,
    "Steps of five test all twelve cells. At two joules each, that takes twenty four joules."
   ],
   [
    40.0,
    48.0,
    "What is the order of a rotation that moves no slots?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Give the horizontal axis a label of positive one to start."
   ],
   [
    8.0,
    16.0,
    "One quarter turn makes the axis vertical and switches the sign."
   ],
   [
    16.0,
    24.0,
    "Two quarter turns make a half turn. The axis is horizontal again."
   ],
   [
    24.0,
    32.0,
    "Multiply the labels for ninety and two hundred seventy degrees to get the label for a full turn."
   ],
   [
    32.0,
    40.0,
    "After three quarter turns, an ideal vertical polarizer blocks horizontally polarized light."
   ],
   [
    40.0,
    48.0,
    "Can the label distinguish the starting position from a half turn?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Compute the powers of two loads sharing the same voltage."
   ],
   [
    8.0,
    16.0,
    "Factor out the common voltage and add the two currents first."
   ],
   [
    16.0,
    24.0,
    "At setting one, three volts times four amperes gives twelve watts."
   ],
   [
    24.0,
    32.0,
    "One current rises as the other falls. Total current stays at four amperes."
   ],
   [
    32.0,
    40.0,
    "At setting two, the higher voltage brings power to sixteen watts."
   ],
   [
    40.0,
    48.0,
    "If we double the slope, will the quadratic terms still cancel?"
   ]
  ]
 ]
};
