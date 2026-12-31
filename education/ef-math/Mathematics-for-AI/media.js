const clips = {
 "ko": [
  [
   [
    0.0,
    8.0,
    "온실의 전력 한도는 오 킬로와트예요. 물을 주면서 조명을 몇 구역까지 켤 수 있을까요?"
   ],
   [
    8.0,
    16.0,
    "조명과 펌프를 꺼도 제어 장치가 일 킬로와트를 써요. 이 기본값이 편향입니다."
   ],
   [
    16.0,
    24.0,
    "조명 한 구역에 영 점 오 킬로와트, 두 구역이면 일 킬로와트가 더 필요해요."
   ],
   [
    24.0,
    32.0,
    "펌프를 켜면 이 킬로와트가 더해져 총 사 킬로와트예요."
   ],
   [
    32.0,
    40.0,
    "여섯 구역을 밝히면 총 육 킬로와트예요. 한도를 일 킬로와트 넘습니다."
   ],
   [
    40.0,
    48.0,
    "조명에 남은 이 킬로와트를 구역당 영 점 오로 나누면 최대 네 구역입니다."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "태양광이 수요를 채우면 배터리에서 얼마나 꺼내야 할까요?"
   ],
   [
    8.0,
    16.0,
    "렐루 함수는 차이가 음수이면 영을 내보내 부족분만 남겨요."
   ],
   [
    16.0,
    24.0,
    "수요와 발전이 사 킬로와트로 같아지는 점에서 그래프가 꺾여요."
   ],
   [
    24.0,
    32.0,
    "수요가 오 킬로와트가 되면 부족분은 일 킬로와트예요."
   ],
   [
    32.0,
    40.0,
    "부족분이 이 킬로와트면 두 시간에 사 킬로와트시가 필요해요."
   ],
   [
    40.0,
    48.0,
    "수요를 높였어요. 저장한 오 킬로와트시로 두 시간 동안 충분할까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "사흘 동안의 태양광 출력을 하나의 값으로 예측하면 어떨까요?"
   ],
   [
    8.0,
    16.0,
    "예측에서 측정값을 빼요. 세 오차를 제곱하고 평균을 구합니다."
   ],
   [
    16.0,
    24.0,
    "사 킬로와트에서는 오차의 평균이 영이어도 손실이 남아요."
   ],
   [
    24.0,
    32.0,
    "오 킬로와트로 예측한 손실은 삼 킬로와트로 예측한 손실과 같아요."
   ],
   [
    32.0,
    40.0,
    "여섯을 고르면 하루는 정확하지만 다른 날의 큰 오차가 문제예요."
   ],
   [
    40.0,
    48.0,
    "이 자료에서는 세 측정값의 평균이 손실을 가장 작게 해요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "전력 예측값을 고칠 때 한 번에 얼마나 움직이면 좋을까요?"
   ],
   [
    8.0,
    16.0,
    "학습률을 영 점 이오로 두면 매번 목표까지 거리가 절반이 돼요."
   ],
   [
    16.0,
    24.0,
    "영 점 오에서는 한 번에 목표인 사 킬로와트에 닿아요."
   ],
   [
    24.0,
    32.0,
    "더 크게 움직여 보세요. 목표를 번갈아 지나치면서 가까워집니다."
   ],
   [
    32.0,
    40.0,
    "학습률이 일이 되면 양쪽을 오갈 뿐 거리는 줄지 않아요."
   ],
   [
    40.0,
    48.0,
    "학습률을 영 점 이오로 되돌려요. 여섯 번 계산하고 오차를 확인하세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "같은 발전 출력이라도 평소와 얼마나 다른지 비교해 볼까요?"
   ],
   [
    8.0,
    16.0,
    "평균을 뺀 뒤에 평소 변동 폭인 표준편차로 나눠요."
   ],
   [
    16.0,
    24.0,
    "칠 킬로와트는 평균보다 표준편차 한 개만큼 높아요."
   ],
   [
    24.0,
    32.0,
    "출력은 그대로인데 평소 변동 폭이 작아지니 점수가 커집니다."
   ],
   [
    32.0,
    40.0,
    "둘째 발전소는 평균보다 표준편차의 두 배만큼 높아 검토 대상입니다."
   ],
   [
    40.0,
    48.0,
    "평균보다 낮을 때도 점수의 크기와 부호를 확인해 보세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "세 가지 설비 상태의 점수가 모두 같다면 확률은 어떨까요?"
   ],
   [
    8.0,
    16.0,
    "지수함수로 양의 가중치를 만든 뒤 전체로 나눕니다."
   ],
   [
    16.0,
    24.0,
    "정상 상태에 이 점을 주면 정상 확률은 약 칠십구 퍼센트예요."
   ],
   [
    24.0,
    32.0,
    "온도를 높이면 가장 앞선 후보의 확률이 작아집니다."
   ],
   [
    32.0,
    40.0,
    "온도를 처음의 두 배로 높이면 정상 확률이 검토 기준인 칠십 퍼센트보다 낮아집니다."
   ],
   [
    40.0,
    48.0,
    "첫 점수가 음수가 되면 어느 두 후보가 공동 선두일까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "가중치 하나를 바꾸면 두 단계를 지나 손실이 얼마나 변할까요?"
   ],
   [
    8.0,
    16.0,
    "뒤에서부터 각 단계의 변화율을 차례로 곱합니다."
   ],
   [
    16.0,
    24.0,
    "예측이 목표보다 삼 킬로와트 낮아 기울기가 음수예요."
   ],
   [
    24.0,
    32.0,
    "가중치를 조금 올리면 손실과 기울기의 크기가 함께 줄어요."
   ],
   [
    32.0,
    40.0,
    "목표인 구 킬로와트에 닿으면 손실도 기울기도 영이에요."
   ],
   [
    40.0,
    48.0,
    "목표를 지나쳤어요. 이번에는 가중치를 어느 쪽으로 바꾸면 좋을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "연습에서 잘 맞히면 새로운 날에도 잘 맞힐까요?"
   ],
   [
    8.0,
    16.0,
    "훈련과 검증에 서로 다른 달의 자료를 씁니다."
   ],
   [
    16.0,
    24.0,
    "두 번 더 학습한 뒤 검증 오차는 약 삼 점 칠 킬로와트예요."
   ],
   [
    24.0,
    32.0,
    "세 번째에는 검증 오차가 그래프에서 가장 낮습니다."
   ],
   [
    32.0,
    40.0,
    "일곱 번째에는 훈련 오차만 줄고 검증 오차는 커졌어요."
   ],
   [
    40.0,
    48.0,
    "마지막 기록만 보고 모형을 골랐다면 어떤 실수를 했을까요?"
   ]
  ]
 ],
 "en": [
  [
   [
    0.0,
    8.0,
    "Our greenhouse has a five kilowatt limit. How many zones can we light while watering?"
   ],
   [
    8.0,
    16.0,
    "With lights and pump off, the controller still draws one kilowatt. This baseline is the bias."
   ],
   [
    16.0,
    24.0,
    "Lighting two zones adds one kilowatt. Each zone contributes half a kilowatt."
   ],
   [
    24.0,
    32.0,
    "Turning the pump on adds two kilowatts, bringing the total to four."
   ],
   [
    32.0,
    40.0,
    "Six lit zones bring demand to six kilowatts. That is one kilowatt over budget."
   ],
   [
    40.0,
    48.0,
    "Two kilowatts remain for lights. Divide by half a kilowatt per zone to get four zones."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "When sunlight covers the whole demand, how much power must the battery supply?"
   ],
   [
    8.0,
    16.0,
    "The function returns zero for negative differences. This leaves just the shortfall."
   ],
   [
    16.0,
    24.0,
    "The graph bends where demand matches generation at four kilowatts of power."
   ],
   [
    24.0,
    32.0,
    "Raise demand to five kilowatts. The battery must now supply one kilowatt."
   ],
   [
    32.0,
    40.0,
    "A gap of two kilowatts needs four kilowatt hours over two hours."
   ],
   [
    40.0,
    48.0,
    "Now demand is higher. Will five kilowatt hours last for two hours?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How well can a single number predict solar power on three different days?"
   ],
   [
    8.0,
    16.0,
    "Subtract each measurement from the prediction. Square all three errors and take their mean."
   ],
   [
    16.0,
    24.0,
    "At four kilowatts, the average error is zero but the loss remains positive."
   ],
   [
    24.0,
    32.0,
    "A prediction of five gives the same loss as a prediction of three."
   ],
   [
    32.0,
    40.0,
    "Choosing six fits one day exactly but gives a large error on another."
   ],
   [
    40.0,
    48.0,
    "For these data, the average measurement gives the smallest mean squared error."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How far should we move on each step when improving a power prediction?"
   ],
   [
    8.0,
    16.0,
    "Set the learning rate to zero point two five. Each update cuts the distance in half."
   ],
   [
    16.0,
    24.0,
    "At zero point five, one step reaches the target of four kilowatts."
   ],
   [
    24.0,
    32.0,
    "Take larger steps. The prediction crosses the target repeatedly as it moves closer."
   ],
   [
    32.0,
    40.0,
    "At a rate of one, the prediction switches sides without getting any closer."
   ],
   [
    40.0,
    48.0,
    "Set the rate back to zero point two five. Check the error after six steps."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How unusual is the same power reading at two different solar sites?"
   ],
   [
    8.0,
    16.0,
    "Subtract the mean, then divide by the usual spread, the standard deviation."
   ],
   [
    16.0,
    24.0,
    "Seven kilowatts puts the first site one standard deviation above the mean."
   ],
   [
    24.0,
    32.0,
    "The reading stays fixed. A smaller spread makes the score larger."
   ],
   [
    32.0,
    40.0,
    "At the second site the score reaches two and triggers a review."
   ],
   [
    40.0,
    48.0,
    "Try a reading below the mean. Check both magnitude and sign."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "What probabilities should three equipment states receive when their scores match?"
   ],
   [
    8.0,
    16.0,
    "Exponentiate each score for a positive weight, then divide by the total."
   ],
   [
    16.0,
    24.0,
    "A normal score of two gives a probability near seventy nine percent."
   ],
   [
    24.0,
    32.0,
    "Raise the temperature and watch the leading probability fall."
   ],
   [
    32.0,
    40.0,
    "At temperature two the normal probability falls below our seventy percent review threshold."
   ],
   [
    40.0,
    48.0,
    "Make the first score negative. Which two states now share the lead?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How much does changing one weight affect loss through two stages?"
   ],
   [
    8.0,
    16.0,
    "Work backward, multiplying the local slope at each stage."
   ],
   [
    16.0,
    24.0,
    "The prediction is three kilowatts below target, giving a negative gradient."
   ],
   [
    24.0,
    32.0,
    "Increasing the weight slightly lowers both loss and the gradient magnitude."
   ],
   [
    32.0,
    40.0,
    "At the nine kilowatt target, both loss and gradient reach zero."
   ],
   [
    40.0,
    48.0,
    "We overshot the target. Which way should the weight move now?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Does a good fit during practice guarantee accurate forecasts on a new day?"
   ],
   [
    8.0,
    16.0,
    "Use different months for training and for checking new predictions."
   ],
   [
    16.0,
    24.0,
    "After two rounds validation error is about three point seven kilowatts."
   ],
   [
    24.0,
    32.0,
    "Round three gives the lowest validation error on this curve."
   ],
   [
    32.0,
    40.0,
    "By round seven training error has fallen but validation error has grown."
   ],
   [
    40.0,
    48.0,
    "What mistake could we make by keeping only the final model?"
   ]
  ]
 ]
};
