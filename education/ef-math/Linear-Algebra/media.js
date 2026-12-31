const clips = {
 "ko": [
  [
   [
    0.0,
    8.0,
    "두 기계가 두 전원을 함께 씁니다. 전원마다 5킬로와트시를 쓰려면 몇 시간씩 돌릴까요?"
   ],
   [
    8.0,
    16.0,
    "첫 전원에서 기계 A는 2킬로와트, B는 1킬로와트를 씁니다. 가동 시간을 곱해 더하면 이 직선의 식이 나와요."
   ],
   [
    16.0,
    24.0,
    "두 번째 전원에서는 A가 1킬로와트, B가 3킬로와트를 씁니다. 두 조건을 모두 만족하는 점을 찾아보세요."
   ],
   [
    24.0,
    32.0,
    "행렬에서 각 행은 전원 하나에 대응합니다. 첫 열은 A의 소비 전력, 둘째 열은 B의 소비 전력이에요."
   ],
   [
    32.0,
    40.0,
    "두 번째 식을 두 배 한 뒤 첫 번째 식을 빼세요. 가로축의 미지수가 사라져 B의 시간이 한 시간으로 정해집니다."
   ],
   [
    40.0,
    48.0,
    "B를 한 시간 돌린다고 첫 번째 식에 넣습니다. 그러면 A의 시간은 두 시간이 됩니다."
   ],
   [
    48.0,
    56.0,
    "교점의 두 값을 원래 식에 각각 넣어 봅시다. 두 전원 모두 정확히 5킬로와트시씩 공급합니다."
   ]
  ],
  [
   [
    0.0,
    6.0,
    "로봇 팔의 모양을 고정하고 받침만 반시계 방향으로 돌립니다."
   ],
   [
    6.0,
    12.0,
    "한 칸은 일 미터입니다. 끝점은 중심에서 오른쪽 두 칸, 위로 한 칸에 있어요."
   ],
   [
    12.0,
    18.0,
    "오른쪽으로 향하던 두 칸이 구십 도를 돌면 위로 두 칸이 됩니다."
   ],
   [
    18.0,
    24.0,
    "처음 위를 향하던 한 칸은 왼쪽을 향합니다. 가로 좌표는 음수가 돼요."
   ],
   [
    24.0,
    30.0,
    "두 방향을 합치면 왼쪽으로 한 칸, 위로 두 칸에 끝점이 놓여요."
   ],
   [
    30.0,
    36.0,
    "첫째 행은 세로 좌표의 부호를 바꿉니다. 둘째 행은 원래 가로 좌표를 가져와요."
   ],
   [
    36.0,
    42.0,
    "이제 시계 방향으로 구십 도를 돌려 처음 위치로 돌아갑니다."
   ],
   [
    42.0,
    48.0,
    "중심에서 끝점까지의 거리는 회전 전에도, 회전 후에도 루트 오 미터입니다."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "열용량이 같은 두 물통이 외부와 열을 주고받지 않아요. 처음 온도는 팔십 도와 이십 도입니다."
   ],
   [
    8.0,
    16.0,
    "처음 온도 차는 육십 도예요. 두 온도가 이 차이의 이십 퍼센트씩 서로 가까워진다고 합시다."
   ],
   [
    16.0,
    24.0,
    "뜨거운 쪽은 십이 도 내려가고 찬 쪽은 십이 도 올라갑니다. 온도 차는 삼십육 도가 돼요."
   ],
   [
    24.0,
    32.0,
    "두 온도의 평균은 오십 도로 그대로예요. 처음 온도를 평균과 평균에서 벗어난 양으로 나눠 봅시다."
   ],
   [
    32.0,
    40.0,
    "고유벡터는 행렬을 곱하면 자기 자신의 배수가 돼요. 평균 벡터는 그대로입니다."
   ],
   [
    40.0,
    48.0,
    "평균에서 벗어난 양도 고유벡터를 이룹니다. 한 번 교환하면 방향은 같고 길이는 영 점 육 배가 돼요."
   ],
   [
    48.0,
    56.0,
    "교환할 때마다 온도 차가 영 점 육 배가 됩니다. 두 물통은 모두 오십 도에 가까워져요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "센서 신호가 일, 이, 삼 볼트일 때 기준 전력은 각각 이, 사, 칠 킬로와트입니다."
   ],
   [
    8.0,
    16.0,
    "영점은 이미 맞췄으니 원점을 지나는 직선을 써요. 기울기를 이로 잡으면 두 점에 꼭 맞습니다."
   ],
   [
    16.0,
    24.0,
    "삼 볼트에서는 예측값이 일 킬로와트 낮아요. 기준값에서 예측값을 뺀 차이를 잔차라고 합니다."
   ],
   [
    24.0,
    32.0,
    "직선을 조금 더 세워 볼까요? 양수와 음수가 서로 지워지지 않도록 잔차를 제곱해 더해요."
   ],
   [
    32.0,
    40.0,
    "가로축을 기울기로 바꿔 봅시다. 세 잔차의 제곱합이 가장 작은 곳을 찾는 방법이 최소제곱법입니다."
   ],
   [
    40.0,
    48.0,
    "포물선의 꼭짓점에서 접선이 수평입니다. 미분한 식을 영으로 놓으면 최적 기울기는 십사 분의 삼십일이에요."
   ],
   [
    48.0,
    56.0,
    "삼 볼트에서 약 육 점 육사 킬로와트로 예측해요. 실습에서는 기울기를 이 점 이일로 맞춰 보세요."
   ]
  ]
 ],
 "en": [
  [
   [
    0.0,
    8.0,
    "Each supply must deliver five kilowatt-hours. How long should each machine run?"
   ],
   [
    8.0,
    16.0,
    "From supply one, machine A draws two kilowatts and B draws one. Multiply each by its running time and add."
   ],
   [
    16.0,
    24.0,
    "From supply two, A draws one kilowatt and B draws three. Which point lies on both lines?"
   ],
   [
    24.0,
    32.0,
    "Each matrix row describes one supply. The two columns list the power drawn by A and B."
   ],
   [
    32.0,
    40.0,
    "Double the second equation and subtract the first. The x terms cancel, leaving one hour for B."
   ],
   [
    40.0,
    48.0,
    "Put one hour for B into the first equation. Machine A must run for two hours."
   ],
   [
    48.0,
    56.0,
    "Check the times at the intersection in both equations. Each supply delivers exactly five kilowatt-hours."
   ]
  ],
  [
   [
    0.0,
    6.0,
    "Lock the arm joints and rotate the base counterclockwise. Watch the tip."
   ],
   [
    6.0,
    12.0,
    "Each grid unit is one meter. Start two units to the right and one unit up."
   ],
   [
    12.0,
    18.0,
    "After a quarter turn, the two units pointing right now point up."
   ],
   [
    18.0,
    24.0,
    "The unit that pointed up now points left. The new horizontal coordinate is negative."
   ],
   [
    24.0,
    30.0,
    "Combining the links puts the tip one unit left and two units up."
   ],
   [
    30.0,
    36.0,
    "The first row negates the old vertical coordinate. The second takes the old horizontal one."
   ],
   [
    36.0,
    42.0,
    "Turn clockwise by ninety degrees. The tip returns to its starting point."
   ],
   [
    42.0,
    48.0,
    "Before and after the rotation, the tip stays the square root of five meters from the center."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Two insulated tanks of equal heat capacity exchange heat. They start at eighty and twenty degrees Celsius."
   ],
   [
    8.0,
    16.0,
    "The initial gap is sixty degrees. Each temperature moves toward the other by twenty percent of that gap."
   ],
   [
    16.0,
    24.0,
    "One tank cools by twelve degrees while the other warms by twelve. The gap falls to thirty-six degrees."
   ],
   [
    24.0,
    32.0,
    "The mean stays at fifty degrees. Split the initial temperatures into this mean and their deviations from it."
   ],
   [
    32.0,
    40.0,
    "A matrix scales a nonzero eigenvector by a single number. Here the mean vector stays fixed."
   ],
   [
    40.0,
    48.0,
    "The deviations form another eigenvector. After one round its direction stays the same and its length drops to sixty percent."
   ],
   [
    48.0,
    56.0,
    "The gap shrinks to sixty percent of its previous value each round. Both temperatures approach fifty degrees."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "At one, two and three volts, the reference powers are two, four and seven kilowatts."
   ],
   [
    8.0,
    16.0,
    "The zero is calibrated, so the line goes through the origin. A slope of two fits the first two points."
   ],
   [
    16.0,
    24.0,
    "At three volts we predict one kilowatt too little. The reference minus the prediction is the residual."
   ],
   [
    24.0,
    32.0,
    "Make the line a little steeper. Square the residuals before adding so opposite signs cannot cancel."
   ],
   [
    32.0,
    40.0,
    "Now put slope on the horizontal axis. Least squares finds the lowest point of this squared error curve."
   ],
   [
    40.0,
    48.0,
    "At the lowest point the tangent is level. Set the derivative to zero to get thirty-one over fourteen."
   ],
   [
    48.0,
    56.0,
    "Three volts gives about six point six four kilowatts. Try two point two one on the slider."
   ]
  ]
 ]
};
