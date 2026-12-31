const clips = {
 "ko": [
  [
   [
    0.0,
    8.0,
    "퍼셉트론은 두 입력을 받아 한 가지 결정을 내릴 수 있어요."
   ],
   [
    8.0,
    16.0,
    "건물의 전력 수요에서 같은 시각의 발전 전력을 빼요."
   ],
   [
    16.0,
    24.0,
    "수요가 오 킬로와트라면 지금 순수요는 삼 킬로와트예요."
   ],
   [
    24.0,
    32.0,
    "수요를 조금 늘려도 아직 알림 문턱에는 못 미쳐요."
   ],
   [
    32.0,
    40.0,
    "순수요가 사 킬로와트에 닿는 순간 알림이 켜져요."
   ],
   [
    40.0,
    48.0,
    "발전만 일 킬로와트 늘어나면 알림은 어떻게 될까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "활성화 함수 두 가지에 같은 전압 편차를 넣어 봐요."
   ],
   [
    8.0,
    16.0,
    "렐루 함수는 음수를 모두 영으로 바꿔서 다음 층에 보냅니다."
   ],
   [
    16.0,
    24.0,
    "편차가 영이면 시그모이드의 출력은 영 점 오예요."
   ],
   [
    24.0,
    32.0,
    "사 밀리볼트 오르면 시그모이드가 벌써 일에 가까워져요."
   ],
   [
    32.0,
    40.0,
    "팔 밀리볼트에서 점수가 검토 기준인 영 점 구오를 넘어요."
   ],
   [
    40.0,
    48.0,
    "같은 전압이라도 기준 눈금을 두 배로 바꾸면 어떨까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "두 신호 가운데 하나만 켜진 경우를 골라 볼게요."
   ],
   [
    8.0,
    16.0,
    "은닉층에서 낮은 문턱과 높은 문턱을 따로 확인해요."
   ],
   [
    16.0,
    24.0,
    "첫 신호만 켜지면 낮은 문턱만 넘어 출력이 일이에요."
   ],
   [
    24.0,
    32.0,
    "두 신호를 맞바꿔도 합이 같으니 판정도 그대로예요."
   ],
   [
    32.0,
    40.0,
    "둘 다 켜지면 서로 일치하니까 불일치 기록은 멈춰요."
   ],
   [
    40.0,
    48.0,
    "시험값이 높은 문턱에 딱 닿으면 어떤 결과가 나올까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "역전파로 첫 가중치가 손실에 미치는 영향을 찾아봐요."
   ],
   [
    8.0,
    16.0,
    "끝에서부터 각 층의 기울기를 거꾸로 곱해 나가요."
   ],
   [
    16.0,
    24.0,
    "예측이 사 킬로와트면 손실 기울기는 마이너스 팔이에요."
   ],
   [
    24.0,
    32.0,
    "목표인 육 킬로와트에 정확히 닿으면 손실은 영이 돼요."
   ],
   [
    32.0,
    40.0,
    "팔 킬로와트를 예측하니 이제 가중치를 줄여야 해요."
   ],
   [
    40.0,
    48.0,
    "기울기가 영인데도 손실이 여전히 큰 까닭을 찾아보세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "가중치를 두 번 옮겨 가며 목표에 다가가 볼게요."
   ],
   [
    8.0,
    16.0,
    "모멘텀은 지금의 기울기에 앞선 기울기도 일부 더해요."
   ],
   [
    16.0,
    24.0,
    "기억이 전혀 없으면 두 번째 예측은 삼 킬로와트예요."
   ],
   [
    24.0,
    32.0,
    "앞선 기울기를 조금 남기면 목표 쪽으로 더 움직여요."
   ],
   [
    32.0,
    40.0,
    "절반을 기억하니 펌프 부하인 사 킬로와트를 맞혔어요."
   ],
   [
    40.0,
    48.0,
    "기억을 끄고 보폭을 크게 하면 손실이 줄어들까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "합성곱 신경망은 같은 필터를 한 칸씩 옮겨 적용해요."
   ],
   [
    8.0,
    16.0,
    "오른쪽 값에서 왼쪽 값을 빼고 큰 반응을 남겨요."
   ],
   [
    16.0,
    24.0,
    "둘째 구간에서 육 켈빈 뛰니 뚜렷한 경계가 보여요."
   ],
   [
    24.0,
    32.0,
    "가운데를 조금 높이니 가장 큰 변화가 오 켈빈이에요."
   ],
   [
    32.0,
    40.0,
    "두 구간 모두 삼 켈빈씩 오르면 오 켈빈 기준에 못 미쳐요."
   ],
   [
    40.0,
    48.0,
    "가장 큰 값만 남기면 어느 쪽에서 뛰었는지 알 수 있을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "르넷은 이웃한 네 칸의 반응을 한 칸에 모을 수 있어요."
   ],
   [
    8.0,
    16.0,
    "두 칸만 뜨거워도 네 칸을 모두 세어 평균을 내요."
   ],
   [
    16.0,
    24.0,
    "한 칸이 팔 켈빈 오르면 평균은 이 켈빈만 올라요."
   ],
   [
    24.0,
    32.0,
    "뜨거운 칸을 둘로 늘리니 평균 상승은 사 켈빈이죠."
   ],
   [
    32.0,
    40.0,
    "세 칸이 뜨거우면 평균 육 켈빈이 검사 기준 오 켈빈을 넘어요."
   ],
   [
    40.0,
    48.0,
    "네 칸이 고르게 오르면 방금 전과 최대도 같을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "알렉스넷에서 쓰는 겹친 창을 한 줄로 줄여 볼게요."
   ],
   [
    8.0,
    16.0,
    "세 칸짜리 창을 두 칸 옮기면 가운데 칸을 같이 써요."
   ],
   [
    16.0,
    24.0,
    "가운데 반응이 삼이면 왼쪽은 삼이고 오른쪽은 사예요."
   ],
   [
    24.0,
    32.0,
    "가운데를 사로 높이니 이제 두 창의 최댓값이 같아요."
   ],
   [
    32.0,
    40.0,
    "오 이상을 표시하면 높이가 육인 봉우리 하나로 두 창에 표시돼요."
   ],
   [
    40.0,
    48.0,
    "오른쪽도 육이 되면 두 출력만 보고 구별할 수 있을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "제트에프넷의 첫 필터가 움직이는 간격을 살펴봐요."
   ],
   [
    8.0,
    16.0,
    "끝을 벗어나는 창은 빼고 처음 놓은 창도 세어 주세요."
   ],
   [
    16.0,
    24.0,
    "열한 칸을 네 칸씩 옮기면 한 줄에 여섯 곳을 봐요."
   ],
   [
    24.0,
    32.0,
    "폭만 일곱 칸으로 줄이면 한 줄에 한 곳이 더 생겨요."
   ],
   [
    32.0,
    40.0,
    "한 화소가 일 밀리미터면 두 칸 보폭에서 백육십구 곳을 봐요."
   ],
   [
    40.0,
    48.0,
    "폭 아홉 칸에 보폭이 네 칸이면 오른쪽 끝에 몇 칸이 남을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "브이지지넷처럼 작은 필터를 여러 층으로 쌓아 볼게요."
   ],
   [
    8.0,
    16.0,
    "층마다 양쪽으로 한 칸씩 더 넓은 범위를 살펴봐요."
   ],
   [
    16.0,
    24.0,
    "두 층에 채널이 네 개면 가중치가 이백팔십팔 개예요."
   ],
   [
    24.0,
    32.0,
    "세 층이면 채널을 줄여도 일곱 칸을 볼 수 있어요."
   ],
   [
    32.0,
    40.0,
    "한 화소가 이 밀리미터라 일곱 칸은 십사 밀리미터예요."
   ],
   [
    40.0,
    48.0,
    "다섯 층이 보는 폭을 필터 하나로 얻으려면 얼마나 클까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "구글넷의 인셉션은 같은 영상을 여러 갈래로 살펴봐요."
   ],
   [
    8.0,
    16.0,
    "한 갈래에서 이웃을 보기 전에 채널부터 섞어 줘요."
   ],
   [
    16.0,
    24.0,
    "중간 채널이 여섯이면 가중치가 이백육십사 개예요."
   ],
   [
    24.0,
    32.0,
    "중간을 넷으로 좁혀도 합친 뒤에는 열 채널이 남아요."
   ],
   [
    32.0,
    40.0,
    "가중치마다 두 바이트면, 여섯 채널을 둘로 줄여 삼백오십이 바이트를 아껴요."
   ],
   [
    40.0,
    48.0,
    "여덟 채널을 그대로 두면 오히려 비용이 드는 까닭은 뭘까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "레즈넷에서는 입력을 그대로 보내는 지름길을 둬요."
   ],
   [
    8.0,
    16.0,
    "지름길로 들어온 값에 다른 경로의 보정량을 더해요."
   ],
   [
    16.0,
    24.0,
    "보정이 없으면 사 킬로와트가 그대로 출력에 남아요."
   ],
   [
    24.0,
    32.0,
    "여기서 입력의 사분의 일을 더하면 오 킬로와트가 되죠."
   ],
   [
    32.0,
    40.0,
    "절반을 더하면 관측값인 육 킬로와트와 딱 맞아요."
   ],
   [
    40.0,
    48.0,
    "두 경로가 서로 지우면 기울기도 사라지는지 살펴보세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "덴스넷은 앞에서 얻은 특징을 뒤에서도 다시 사용해요."
   ],
   [
    8.0,
    16.0,
    "한 층에서 둘씩 더하면 두 층 뒤에는 열두 채널이에요."
   ],
   [
    16.0,
    24.0,
    "한 층에 넷씩 더하면 세 층 뒤에 스무 채널이 돼요."
   ],
   [
    24.0,
    32.0,
    "채널마다 백이십팔 바이트씩, 스물네 채널이 삼천칠십이 바이트를 꽉 채워요."
   ],
   [
    32.0,
    40.0,
    "다섯 층이면 검사기에 오백십이 바이트가 더 필요해요."
   ],
   [
    40.0,
    48.0,
    "층마다 둘씩만 늘린다면 이제 저장 공간이 충분할까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "엑셉션 실습에서는 먼저 같은 위치의 두 신호를 섞어요."
   ],
   [
    8.0,
    16.0,
    "각 지점에서 주변 값을 뺀 뒤 양쪽의 차를 구해요."
   ],
   [
    16.0,
    24.0,
    "왼쪽이 일 켈빈이고 오른쪽이 삼 켈빈이면 차는 이 켈빈이죠."
   ],
   [
    24.0,
    32.0,
    "오른쪽 주변만 더 따뜻해지니 차가 일 켈빈으로 줄어요."
   ],
   [
    32.0,
    40.0,
    "오른쪽 주변의 온도 상승이 사 켈빈이면 두 보정값이 같아요."
   ],
   [
    40.0,
    48.0,
    "양쪽 주변 온도를 똑같이 일 켈빈 올려도 차이가 생길까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "이피션트넷의 깊이와 폭과 해상도를 함께 키워 봐요."
   ],
   [
    8.0,
    16.0,
    "입출력 채널과 층만 늘려도 여기서는 연산량이 두 배가 돼요."
   ],
   [
    16.0,
    24.0,
    "가로와 세로를 각각 십 퍼센트 늘리면 연산량은 이 점 사 이 배예요."
   ],
   [
    24.0,
    32.0,
    "한 변을 이십 퍼센트 늘리면 연산량은 세 배에 가까워요."
   ],
   [
    32.0,
    40.0,
    "한 변을 이십오 퍼센트 늘리면 기준 연산량의 세 배인 예산을 넘어요."
   ],
   [
    40.0,
    48.0,
    "한 단계 더 가면 비용을 더할까요 아니면 곱할까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "모바일넷은 먼저 각 채널 안에서 이웃을 살펴봐요."
   ],
   [
    8.0,
    16.0,
    "그다음 같은 위치의 값들을 섞어 출력 채널을 만들어요."
   ],
   [
    16.0,
    24.0,
    "네 채널을 넷으로 바꾸면 한 위치에서 쉰두 번 곱해요."
   ],
   [
    24.0,
    32.0,
    "출력이 여섯이어도 이웃을 읽는 비용은 그대로예요."
   ],
   [
    32.0,
    40.0,
    "백 곳에서 각각 예순여덟 번, 모두 육천팔백 번 곱해요."
   ],
   [
    40.0,
    48.0,
    "출력을 하나로 줄이면 어느 쪽이 곱셈을 덜 할까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "유넷은 영상의 각 칸이 어디에 속하는지 가려낼 수 있어요."
   ],
   [
    8.0,
    16.0,
    "작은 지도를 키우고 앞에서 건너온 특징을 나란히 붙여요."
   ],
   [
    16.0,
    24.0,
    "실제 오염은 둘째와 넷째 칸인데, 보정 전에는 셋째와 넷째를 표시해요."
   ],
   [
    24.0,
    32.0,
    "셋째가 두 점이면 아직 문턱에 걸려 표시가 남아요."
   ],
   [
    32.0,
    40.0,
    "셋째를 한 점 더 낮추니 이제 두 곳을 정확히 찾았어요."
   ],
   [
    40.0,
    48.0,
    "가운데 점수 차가 같아도 표시한 곳이 달라질까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "컨브넥스트에서 한 위치의 세 채널을 함께 비교해요."
   ],
   [
    8.0,
    16.0,
    "각 값에서 평균을 뺀 다음 퍼진 정도로 나눠 주세요."
   ],
   [
    16.0,
    24.0,
    "기준값은 육, 이, 사예요. 첫 값 육에서 평균 사를 빼면 이가 남아요."
   ],
   [
    24.0,
    32.0,
    "모두 하나씩 커지니 평균도 하나만큼 따라 올라가요."
   ],
   [
    32.0,
    40.0,
    "기준보다 모두 이 켈빈 올라도 첫 정규값은 그대로예요."
   ],
   [
    40.0,
    48.0,
    "기준으로 돌아가 첫 채널만 이 켈빈 올리면 어떻게 달라질까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "이피션트넷 브이투는 앞에서 두 계산을 한데 묶어요."
   ],
   [
    8.0,
    16.0,
    "채널을 넓히면서 이웃까지 한꺼번에 읽는 방식이에요."
   ],
   [
    16.0,
    24.0,
    "두 채널일 때 한데 묶어 계산하면 팔십 번을 곱해요."
   ],
   [
    24.0,
    32.0,
    "결합형의 곱셈은 분리형의 두 배예요. 마이크로초당 여덟 번과 네 번이라 시간은 같아요."
   ],
   [
    32.0,
    40.0,
    "네 채널에서는 따로 계산해야 육 마이크로초 더 빨라요."
   ],
   [
    40.0,
    48.0,
    "확장 배율만 두 배로 하면 시간의 순서도 달라질까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "인턴 이미지의 표본점을 한 줄 위에서 움직여 볼게요."
   ],
   [
    8.0,
    16.0,
    "오른쪽으로 갈수록 오른쪽 값에 무게를 더 실어요."
   ],
   [
    16.0,
    24.0,
    "한 칸의 사분의 일만 가면 사 켈빈을 읽게 돼요."
   ],
   [
    24.0,
    32.0,
    "한가운데서는 평균인 육 켈빈이라 이때부터 따뜻한 곳으로 표시해요."
   ],
   [
    32.0,
    40.0,
    "사분의 삼을 가면 팔 켈빈이라 따뜻한 곳으로 표시해요."
   ],
   [
    40.0,
    48.0,
    "두 끝보다 뜨거운 곳도 이렇게 찾아낼 수 있을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "혼합 모형은 가까운 특징과 먼 특징을 함께 읽어요."
   ],
   [
    8.0,
    16.0,
    "두 구역의 점수를 비중으로 바꿔 온도 상승을 섞어요."
   ],
   [
    16.0,
    24.0,
    "두 구역의 비중이 서로 같으면 평균인 오 켈빈이 나와요."
   ],
   [
    24.0,
    32.0,
    "먼 곳에 조금 더 무게를 두니 오 켈빈을 넘었어요."
   ],
   [
    32.0,
    40.0,
    "먼 쪽에 가중치의 삼분의 이를 주면 육 켈빈이라 다시 살펴봐요."
   ],
   [
    40.0,
    48.0,
    "섞은 값이 커지면 가까운 곳도 실제로 뜨거워졌을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "코앳넷은 가까운 이웃을 먼저 읽고 먼 곳까지 비교해요."
   ],
   [
    8.0,
    16.0,
    "방향과 거리가 같으면 같은 보정값을 꺼내 쓸 수 있어요."
   ],
   [
    16.0,
    24.0,
    "가로 넷에 세로 셋이면 보정값은 서른다섯 개예요."
   ],
   [
    24.0,
    32.0,
    "가로 차이 두 가지를 세로 다섯 가지와 짝지으니 열 가지가 늘어요."
   ],
   [
    32.0,
    40.0,
    "보정값 한 개에 두 바이트씩, 쉰다섯 개에 백십 바이트예요."
   ],
   [
    40.0,
    48.0,
    "세로도 한 줄 늘리면 비교할 점수는 몇 개가 될까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "모바일 브이아이티에서 가로세로 여덟 칸인 지도를 두 칸씩 정사각형으로 나눠요."
   ],
   [
    8.0,
    16.0,
    "각 조각 안에서도 왼쪽 위를 영으로 놓고 세어 가요."
   ],
   [
    16.0,
    24.0,
    "첫 조각의 오른쪽 아래는 펼쳤을 때 번호가 삼이에요."
   ],
   [
    24.0,
    32.0,
    "옆 조각의 왼쪽 아래로 옮기면 번호가 육이 돼요."
   ],
   [
    32.0,
    40.0,
    "전지의 열점이 오른쪽 한 칸으로 가면 번호는 칠이에요."
   ],
   [
    40.0,
    48.0,
    "한 줄 아래로 내려가면 어떤 조각에 들어가는지 찾아보세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "욜로가 찾은 상자와 정답 상자를 포개어 살펴봐요."
   ],
   [
    8.0,
    16.0,
    "가로 육 화소, 세로 사 화소인 두 상자의 넓이를 더하고 겹친 부분을 한 번 빼요."
   ],
   [
    16.0,
    24.0,
    "한 화소 어긋나면 겹친 넓이는 이십 제곱 화소예요."
   ],
   [
    24.0,
    32.0,
    "두 화소 옮기면 겹친 넓이가 합집합의 절반이라 기준에 딱 맞아요."
   ],
   [
    32.0,
    40.0,
    "세 화소 어긋나면 손상 위치를 맞혔다고 보기 어려워요."
   ],
   [
    40.0,
    48.0,
    "두 상자의 변만 맞닿으면 겹친 넓이는 얼마나 될까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "한 번 들어온 진동 신호를 순환망은 얼마나 오래 기억할까요?"
   ],
   [
    8.0,
    16.0,
    "이전 상태에 가중치를 곱하고 큰 값을 부드럽게 눌러요."
   ],
   [
    16.0,
    24.0,
    "두 걸음 뒤에도 상태가 기준인 영 점 일보다 큽니다."
   ],
   [
    24.0,
    32.0,
    "같은 계산을 반복하니 처음 진동의 흔적이 작아져요."
   ],
   [
    32.0,
    40.0,
    "네 걸음 뒤에는 기준 아래로 내려가서 표시가 사라집니다."
   ],
   [
    40.0,
    48.0,
    "가중치를 일로 바꿔도 기억이 조금씩 줄어드는 이유를 찾아보세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "오래 기억할 정보와 지금 보여 줄 정보를 구별해 볼까요?"
   ],
   [
    8.0,
    16.0,
    "셀에 남아 있는 값에 보존율을 곱합니다."
   ],
   [
    16.0,
    24.0,
    "절반씩 세 번 남기면 처음 기억의 팔분의 일이 돼요."
   ],
   [
    24.0,
    32.0,
    "같은 세 시간 동안 보존율만 높여 보세요."
   ],
   [
    32.0,
    40.0,
    "구십 퍼센트씩 남기면 처음의 절반보다 많이 남습니다."
   ],
   [
    40.0,
    48.0,
    "열 시간이 지나도 절반 이상이 남는지 셀 값을 읽어 보세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "구름이 지나간 뒤 새 관측에 얼마나 빨리 반응할까요?"
   ],
   [
    8.0,
    16.0,
    "이전 상태와 새 후보에 서로 다른 비중을 줍니다."
   ],
   [
    16.0,
    24.0,
    "이전 상태를 이십 퍼센트만 반영하면 양수였던 값이 음수가 돼요."
   ],
   [
    24.0,
    32.0,
    "두 값에 같은 비중을 주면 양수로 돌아옵니다."
   ],
   [
    32.0,
    40.0,
    "이전 비중이 팔십 퍼센트면 상승 추세를 유지합니다."
   ],
   [
    40.0,
    48.0,
    "이전 상태만 남기면 새 정보는 얼마나 반영될까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "지난 기록의 빈칸을 앞뒤에서 동시에 읽어 볼까요?"
   ],
   [
    8.0,
    16.0,
    "과거에서 온 값과 미래에서 온 값을 따로 구합니다."
   ],
   [
    16.0,
    24.0,
    "두 신호의 크기가 같고 부호가 반대여서 평균이 영이에요."
   ],
   [
    24.0,
    32.0,
    "미래 신호만 바꾸면 정방향 값은 그대로입니다."
   ],
   [
    32.0,
    40.0,
    "양쪽 입력이 영 점 팔이면, 갱신한 두 값과 평균은 모두 약 영 점 삼팔이에요."
   ],
   [
    40.0,
    48.0,
    "실시간 예측에서는 어느 쪽 정보가 아직 없을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "두 온도를 숫자 하나로 줄여도 원래대로 돌릴 수 있을까요?"
   ],
   [
    8.0,
    16.0,
    "평균 하나를 구한 뒤 두 칸에 같은 값을 복사합니다."
   ],
   [
    16.0,
    24.0,
    "온도 차가 사 켈빈이면, 평균 제곱 오차는 사 제곱켈빈이에요."
   ],
   [
    24.0,
    32.0,
    "두 온도의 차이가 커지면 평균 제곱 복원 오차도 커져요."
   ],
   [
    32.0,
    40.0,
    "온도 차가 사 켈빈에서 팔 켈빈으로 커지면 평균 제곱 오차는 네 배예요."
   ],
   [
    40.0,
    48.0,
    "두 곳이 함께 뜨거워지면 이 지표만으로 알아낼 수 있을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "같은 날씨 조건에서 서로 다른 발전 출력을 어떻게 만들까요?"
   ],
   [
    8.0,
    16.0,
    "평균에 잡음과 표준편차의 곱을 더해 코드를 만듭니다."
   ],
   [
    16.0,
    24.0,
    "이 코드를 풀면 이십삼 킬로와트가 나옵니다."
   ],
   [
    24.0,
    32.0,
    "잡음을 고정하고 분포의 폭만 바꿔 보세요."
   ],
   [
    32.0,
    40.0,
    "출력은 이십오 킬로와트가 됐지만 분포의 평균은 같습니다."
   ],
   [
    40.0,
    48.0,
    "음의 잡음을 넣으면 출력이 평균에서 어느 쪽으로 갈까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "가상 파형 하나를 두 신경망이 왜 다르게 평가할까요?"
   ],
   [
    8.0,
    16.0,
    "판별자는 가짜를 잘 찾으려고 하고 생성자는 반대로 학습해요."
   ],
   [
    16.0,
    24.0,
    "진짜 점수가 낮아서 생성자의 손실이 큽니다."
   ],
   [
    24.0,
    32.0,
    "점수가 절반이면 화면의 두 손실이 같아집니다."
   ],
   [
    32.0,
    40.0,
    "점수가 오르면 생성자의 손실은 줄고, 이 가짜 표본에 대한 판별자의 손실은 커져요."
   ],
   [
    40.0,
    48.0,
    "점수만으로 다양한 파형을 만들었다고 판단할 수 있을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "잡음이 섞인 열화상에서 원래 밝기를 어떻게 찾을까요?"
   ],
   [
    8.0,
    16.0,
    "관측값에서 예측한 잡음 성분을 빼고 신호 계수로 나눕니다."
   ],
   [
    16.0,
    24.0,
    "잡음을 작게 잡으니 원래보다 밝게 복원됐어요."
   ],
   [
    24.0,
    32.0,
    "잡음 예측을 조금씩 고치면 복원 오차가 줄어듭니다."
   ],
   [
    32.0,
    40.0,
    "잡음을 정확히 맞히면 밝기가 다시 이가 됩니다."
   ],
   [
    40.0,
    48.0,
    "신호가 약할 때 작은 예측 오차가 얼마나 커지는지 보세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "건물 사이의 연결을 수요 예측에 어떻게 쓸까요?"
   ],
   [
    8.0,
    16.0,
    "연결선을 따라 이웃의 수요를 모아 평균을 구합니다."
   ],
   [
    16.0,
    24.0,
    "현재는 이웃 평균과 가운데 값이 모두 육 킬로와트예요."
   ],
   [
    24.0,
    32.0,
    "한 이웃의 수요만 올려도 가운데 특성이 달라집니다."
   ],
   [
    32.0,
    40.0,
    "육 점 오 킬로와트부터 검토 대상이에요. 이제 칠 킬로와트예요."
   ],
   [
    40.0,
    48.0,
    "이웃 정보만 사용하면 가운데 값은 어떻게 될까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "연결이 많은 센서의 영향은 어떻게 조절할까요?"
   ],
   [
    8.0,
    16.0,
    "보내는 쪽과 받는 쪽의 연결 수를 함께 씁니다."
   ],
   [
    16.0,
    24.0,
    "양쪽 연결이 네 개씩이면, 팔 점을 넷으로 나눠서 이 점을 얻어요."
   ],
   [
    24.0,
    32.0,
    "연결 수가 커지면 한 연결의 가중치는 작아집니다."
   ],
   [
    32.0,
    40.0,
    "송신 쪽 연결이 네 개일 때와 비교해요. 열여섯 개면 기여가 절반이에요."
   ],
   [
    40.0,
    48.0,
    "신호를 두 배로 키우면 원래 기여를 되찾을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "같은 이웃이라도 상황에 따라 다른 비중을 줄 수 있을까요?"
   ],
   [
    8.0,
    16.0,
    "점수의 차이를 첫 이웃의 비중으로 바꿉니다."
   ],
   [
    16.0,
    24.0,
    "점수가 같으면 팔과 이의 평균인 오를 얻습니다."
   ],
   [
    24.0,
    32.0,
    "첫 점수를 올리면 큰 진동 특성에 더 주목합니다."
   ],
   [
    32.0,
    40.0,
    "첫 점수가 두 점 더 높으면 결과가 검토 기준인 칠을 넘습니다."
   ],
   [
    40.0,
    48.0,
    "더 키우면 결과가 팔보다 커질 수 있을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "같은 전력 기록을 두 가지 시선으로 읽어 볼까요?"
   ],
   [
    8.0,
    16.0,
    "첫 헤드는 질의와 열쇠를 곱하고, 둘째 헤드는 질의의 부호를 바꿔서 곱해요."
   ],
   [
    16.0,
    24.0,
    "질의가 영이면 두 헤드가 모두 평균인 사를 내요."
   ],
   [
    24.0,
    32.0,
    "양수로 바꾸면 두 헤드가 서로 다른 시간대를 강조해요."
   ],
   [
    32.0,
    40.0,
    "첫 헤드는 작은 값에 둘째는 큰 값에 가까워집니다."
   ],
   [
    40.0,
    48.0,
    "질의가 마이너스 이였던 첫 장면과 비교하면 두 출력이 어떻게 바뀌었나요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "열화상 한 장을 작은 조각으로 나눠서 읽어 볼까요?"
   ],
   [
    8.0,
    16.0,
    "한 줄의 조각 수를 제곱하면 전체 개수입니다."
   ],
   [
    16.0,
    24.0,
    "가로세로 육십사 픽셀인 영상을 네 픽셀씩 정사각형으로 나누면 조각이 이백쉰여섯 개예요."
   ],
   [
    24.0,
    32.0,
    "영상이 커지면 조각끼리 비교할 쌍도 빠르게 늘어납니다."
   ],
   [
    32.0,
    40.0,
    "다시 육십사 픽셀 영상에서 한 변이 여덟 픽셀인 조각을 쓰면 비교할 쌍이 크게 줄어요."
   ],
   [
    40.0,
    48.0,
    "조각을 계속 키우면 작은 결함을 놓치지 않을까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "입력 순서를 바꾸면 왜 시간의 의미까지 달라질까요?"
   ],
   [
    8.0,
    16.0,
    "하루를 한 바퀴로 잡고 각 시각을 원 위의 점으로 표시해요."
   ],
   [
    16.0,
    24.0,
    "여섯 시간 차이는 직각이라 내적이 영입니다."
   ],
   [
    24.0,
    32.0,
    "열두 시간이 지나면 두 벡터는 서로 반대를 향해요."
   ],
   [
    32.0,
    40.0,
    "하루 전 같은 시각은 원에서 같은 위치입니다."
   ],
   [
    40.0,
    48.0,
    "주기를 바꾸면 어제와 오늘이 여전히 겹칠까요?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "운전 기록에서 가려진 낱말을 어떻게 찾을까요?"
   ],
   [
    8.0,
    16.0,
    "빈칸 앞과 뒤의 단서를 함께 사용합니다."
   ],
   [
    16.0,
    24.0,
    "두 단서가 상쇄되면 충전과 방전이 똑같이 유력해요."
   ],
   [
    24.0,
    32.0,
    "오른쪽 단서는 영, 왼쪽은 일이에요. 충전이 더 유력해요."
   ],
   [
    32.0,
    40.0,
    "두 단서가 충전을 가리키니 확률이 크게 올라갑니다."
   ],
   [
    40.0,
    48.0,
    "단서가 충돌하면 어느 쪽이 더 강한지 살펴보세요."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "문장을 이어 쓸 때 다음 낱말은 어떻게 정해질까요?"
   ],
   [
    8.0,
    16.0,
    "이전 기록만 보고 첫 후보인 상승과 둘째 후보인 하락에 점수를 매겨요."
   ],
   [
    16.0,
    24.0,
    "뽑은 난수 영 점 칠보다 첫 확률이 커서 상승을 골라요."
   ],
   [
    24.0,
    32.0,
    "온도를 높이면 두 확률의 차이가 줄어듭니다."
   ],
   [
    32.0,
    40.0,
    "같은 난수를 써도 이번에는 하락을 뽑습니다."
   ],
   [
    40.0,
    48.0,
    "점수가 높은 후보와 실제로 뽑는 후보는 항상 같을까요?"
   ]
  ]
 ],
 "en": [
  [
   [
    0.0,
    8.0,
    "A perceptron can take two inputs and make one decision."
   ],
   [
    8.0,
    16.0,
    "Subtract power generated at that moment from the building’s power demand."
   ],
   [
    16.0,
    24.0,
    "At five kilowatts of demand the net is now three kilowatts."
   ],
   [
    24.0,
    32.0,
    "A small rise in demand still leaves us below the alert threshold."
   ],
   [
    32.0,
    40.0,
    "The alert turns on as net demand reaches four kilowatts."
   ],
   [
    40.0,
    48.0,
    "What happens to the alert if generation alone increases by one kilowatt?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Let’s feed the same scaled voltage deviation into two activation functions."
   ],
   [
    8.0,
    16.0,
    "When its input is negative, ReLU passes zero to the next layer."
   ],
   [
    16.0,
    24.0,
    "With zero deviation the sigmoid output is zero point five."
   ],
   [
    24.0,
    32.0,
    "After four millivolts the sigmoid response is already close to one."
   ],
   [
    32.0,
    40.0,
    "At eight millivolts, the score exceeds our review threshold of zero point nine five."
   ],
   [
    40.0,
    48.0,
    "What happens at the same voltage if we double the scale?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Let’s pick out cases where exactly one signal is on."
   ],
   [
    8.0,
    16.0,
    "The hidden layer checks a lower and a higher threshold separately."
   ],
   [
    16.0,
    24.0,
    "Only the first signal is on, so just the lower test fires."
   ],
   [
    24.0,
    32.0,
    "Swapping the two signals preserves their sum and the decision."
   ],
   [
    32.0,
    40.0,
    "With both indicators on they agree and the mismatch log stops."
   ],
   [
    40.0,
    48.0,
    "What happens if the test sum reaches the upper threshold exactly?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Let’s trace how the first weight affects loss using backpropagation."
   ],
   [
    8.0,
    16.0,
    "Start at the end and multiply the slopes backward through each layer."
   ],
   [
    16.0,
    24.0,
    "At a four kilowatt prediction the loss gradient is minus eight."
   ],
   [
    24.0,
    32.0,
    "At our target of six kilowatts the loss drops to zero."
   ],
   [
    32.0,
    40.0,
    "Predicting eight kilowatts now means we should decrease the weight."
   ],
   [
    40.0,
    48.0,
    "Can you explain why loss stays high despite a zero gradient?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Let’s update the weight twice to move toward our target."
   ],
   [
    8.0,
    16.0,
    "Momentum adds part of the earlier gradient to the current one."
   ],
   [
    16.0,
    24.0,
    "Without memory the second prediction comes to three kilowatts here."
   ],
   [
    24.0,
    32.0,
    "Keeping some of the previous gradient moves us farther toward the target."
   ],
   [
    32.0,
    40.0,
    "Keeping half gives us the pump load of four kilowatts."
   ],
   [
    40.0,
    48.0,
    "Without memory will a very large step still reduce the loss?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "A convolutional network reuses the same filter at the next position."
   ],
   [
    8.0,
    16.0,
    "Subtract left from right in each pair and keep the larger response."
   ],
   [
    16.0,
    24.0,
    "A jump of six kelvins in the second interval marks a clear edge."
   ],
   [
    24.0,
    32.0,
    "Raise the middle slightly and the largest change becomes five kelvins."
   ],
   [
    32.0,
    40.0,
    "Two jumps of three kelvins each fall below our five kelvin threshold."
   ],
   [
    40.0,
    48.0,
    "Can we locate the jump if we keep only the largest response?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "In LeNet we can pool four neighboring responses into one cell."
   ],
   [
    8.0,
    16.0,
    "Even with two hot cells, all four count toward the average."
   ],
   [
    16.0,
    24.0,
    "One rise of eight kelvins gives a mean rise of two kelvins."
   ],
   [
    24.0,
    32.0,
    "With two hot cells the mean rise reaches four kelvins."
   ],
   [
    32.0,
    40.0,
    "With three hot cells, the six kelvin mean exceeds our five kelvin inspection threshold."
   ],
   [
    40.0,
    48.0,
    "With uniform heating, do we still have the same peak as before?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Let’s explore overlapping windows from AlexNet on a single row."
   ],
   [
    8.0,
    16.0,
    "Slide a three cell window by two and one cell overlaps."
   ],
   [
    16.0,
    24.0,
    "With three in the middle, the outputs are three and four."
   ],
   [
    24.0,
    32.0,
    "Raise the middle to four and both windows share the same maximum."
   ],
   [
    32.0,
    40.0,
    "Mark windows scoring five or more. One peak of six triggers two marks."
   ],
   [
    40.0,
    48.0,
    "If the right peak reaches six too, can these outputs tell us?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "In ZFNet, how far does the first filter move?"
   ],
   [
    8.0,
    16.0,
    "Skip windows that cross the edge and count the starting window too."
   ],
   [
    16.0,
    24.0,
    "With width eleven and stride four we get six positions per row."
   ],
   [
    24.0,
    32.0,
    "Shrinking the width to seven adds one position to each row."
   ],
   [
    32.0,
    40.0,
    "At one millimeter per pixel, a stride of two pixels gives a hundred and sixty nine sites."
   ],
   [
    40.0,
    48.0,
    "At width nine and stride four, how many columns on the right stay unused?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Let’s stack small filters in sequence as V G G Net does."
   ],
   [
    8.0,
    16.0,
    "Each layer reaches one pixel farther out on either side."
   ],
   [
    16.0,
    24.0,
    "With two layers and four channels we need two hundred and eighty eight weights."
   ],
   [
    24.0,
    32.0,
    "Three layers still cover seven pixels with fewer channels here."
   ],
   [
    32.0,
    40.0,
    "At two millimeters per pixel, seven pixels cover the full fourteen millimeters."
   ],
   [
    40.0,
    48.0,
    "How wide must one filter be to match the reach of five layers?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "In GoogLeNet, the Inception module examines one image through several parallel branches."
   ],
   [
    8.0,
    16.0,
    "One branch mixes channels at each point before looking at neighbors."
   ],
   [
    16.0,
    24.0,
    "Six intermediate channels here require two hundred and sixty four weights."
   ],
   [
    24.0,
    32.0,
    "Narrowing the middle to four still leaves ten channels after merging."
   ],
   [
    32.0,
    40.0,
    "At two bytes per weight, going from six channels to two saves three hundred and fifty two bytes."
   ],
   [
    40.0,
    48.0,
    "Why might keeping all eight channels actually cost extra weights?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "In ResNet a shortcut can carry the input straight through."
   ],
   [
    8.0,
    16.0,
    "Add the correction from the other branch to the shortcut value."
   ],
   [
    16.0,
    24.0,
    "Without any correction the output stays at four kilowatts here."
   ],
   [
    24.0,
    32.0,
    "Adding a quarter of the input brings us to five kilowatts."
   ],
   [
    32.0,
    40.0,
    "Adding half the baseline gives exactly the observed six kilowatts."
   ],
   [
    40.0,
    48.0,
    "When both paths cancel, check what happens to the slope too."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "DenseNet keeps earlier features available for later layers to use."
   ],
   [
    8.0,
    16.0,
    "Adding two channels per layer leaves twelve channels after two layers."
   ],
   [
    16.0,
    24.0,
    "Adding four per layer gives us twenty channels after three layers."
   ],
   [
    24.0,
    32.0,
    "At a hundred and twenty eight bytes each, twenty four channels fill our three thousand and seventy two byte buffer."
   ],
   [
    32.0,
    40.0,
    "At five layers the camera needs five hundred and twelve more bytes."
   ],
   [
    40.0,
    48.0,
    "If we add just two per layer, will the output fit now?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "In this Xception example we first mix two signals at each site."
   ],
   [
    8.0,
    16.0,
    "Subtract the ambient reading at each site and then compare the sides."
   ],
   [
    16.0,
    24.0,
    "One kelvin on the left and three on the right differ by two kelvins."
   ],
   [
    24.0,
    32.0,
    "Only the air on the right warms by one kelvin. The difference drops to one kelvin."
   ],
   [
    32.0,
    40.0,
    "A right ambient rise of four kelvins makes the adjusted readings equal."
   ],
   [
    40.0,
    48.0,
    "Raise both ambient temperatures by one kelvin. Does a difference appear?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "In EfficientNet we can grow depth, width and resolution together."
   ],
   [
    8.0,
    16.0,
    "Here increasing just channels and depth already doubles the work."
   ],
   [
    16.0,
    24.0,
    "Growing each side by ten percent brings us to two point four two times."
   ],
   [
    24.0,
    32.0,
    "With twenty percent longer sides the work has almost tripled."
   ],
   [
    32.0,
    40.0,
    "Adding a quarter to each side exceeds our budget of three times the original cost."
   ],
   [
    40.0,
    48.0,
    "For another step, should we add the cost factor or multiply again?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "MobileNet first examines nearby pixels within each separate input channel."
   ],
   [
    8.0,
    16.0,
    "Then it mixes values at each location to form new channels."
   ],
   [
    16.0,
    24.0,
    "With four inputs and four outputs each site needs fifty two multiplications."
   ],
   [
    24.0,
    32.0,
    "Even with six outputs the spatial filtering cost stays the same."
   ],
   [
    32.0,
    40.0,
    "Across a hundred sites, sixty eight each gives six thousand eight hundred multiplications."
   ],
   [
    40.0,
    48.0,
    "Which operation costs less if we keep just one output channel?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "U Net can assign a separate label to each image pixel."
   ],
   [
    8.0,
    16.0,
    "Enlarge the coarse map and append features from an earlier layer."
   ],
   [
    16.0,
    24.0,
    "Pixels two and four are dirty, but without corrections we mark pixels three and four."
   ],
   [
    24.0,
    32.0,
    "The third pixel still counts because it reaches our threshold of two."
   ],
   [
    32.0,
    40.0,
    "Lowering the third score one more point locates both dirty pixels correctly."
   ],
   [
    40.0,
    48.0,
    "Can the same middle score gap lead to different marked pixels?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "In ConvNeXt, compare three channels at the same location."
   ],
   [
    8.0,
    16.0,
    "Subtract the mean from each value and divide by the spread."
   ],
   [
    16.0,
    24.0,
    "Our baseline is six, two and four. Six minus the mean of four gives two."
   ],
   [
    24.0,
    32.0,
    "Increase every value by one and the mean also increases by one."
   ],
   [
    32.0,
    40.0,
    "Raise all three baseline values by two kelvins. The first normalized value stays fixed."
   ],
   [
    40.0,
    48.0,
    "Return to the baseline. What if only the first channel rises by two kelvins?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "EfficientNet version two combines two operations in its early blocks."
   ],
   [
    8.0,
    16.0,
    "The fused filter reads neighbors while expanding the number of channels."
   ],
   [
    16.0,
    24.0,
    "At two channels the fused design uses eighty multiplications per site."
   ],
   [
    24.0,
    32.0,
    "At three channels, fused uses double the work. Rates are eight fused or four separate multiplies per microsecond."
   ],
   [
    32.0,
    40.0,
    "At four channels separate operations finish six microseconds sooner here."
   ],
   [
    40.0,
    48.0,
    "If only expansion doubles, will the faster design change too?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Let’s move one sampling point along a row in InternImage."
   ],
   [
    8.0,
    16.0,
    "As we move right we give the right reading more weight."
   ],
   [
    16.0,
    24.0,
    "Moving one quarter of a pixel gives a reading of four kelvins."
   ],
   [
    24.0,
    32.0,
    "Halfway across, the average reaches six kelvins. That already counts as warm."
   ],
   [
    32.0,
    40.0,
    "Three quarters across we read eight kelvins and mark the spot warm."
   ],
   [
    40.0,
    48.0,
    "Could interpolation find a point warmer than both of our endpoints?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "A hybrid model can read nearby features and distant ones together."
   ],
   [
    8.0,
    16.0,
    "Turn the two scores into weights and mix the temperature rises."
   ],
   [
    16.0,
    24.0,
    "Equal weights give the midpoint of five kelvins in our example."
   ],
   [
    24.0,
    32.0,
    "A little more weight on the distant region brings us above five kelvins."
   ],
   [
    32.0,
    40.0,
    "With two thirds on the distant region, six kelvins triggers a recheck."
   ],
   [
    40.0,
    48.0,
    "Does a larger mixture mean the nearby region actually got warmer?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "CoAtNet reads neighbors first and then compares distant sites too."
   ],
   [
    8.0,
    16.0,
    "Equal direction and distance let different pairs share a bias."
   ],
   [
    16.0,
    24.0,
    "Four columns and three rows require thirty five distinct bias entries."
   ],
   [
    24.0,
    32.0,
    "One extra column introduces ten more possible displacements on this grid."
   ],
   [
    32.0,
    40.0,
    "Fifty five biases at two bytes each use a hundred and ten bytes."
   ],
   [
    40.0,
    48.0,
    "With an extra row too, how many scores must we compute?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "In Mobile V I T, split an eight by eight grid into two by two patches."
   ],
   [
    8.0,
    16.0,
    "Inside each patch we start counting from zero at the top left."
   ],
   [
    16.0,
    24.0,
    "The bottom right of our first patch gets index three when unfolded."
   ],
   [
    24.0,
    32.0,
    "Move to the next patch’s bottom left and the index becomes six."
   ],
   [
    32.0,
    40.0,
    "One more cell to the right gives the hot spot index seven."
   ],
   [
    40.0,
    48.0,
    "Move one row down and identify which patch now contains the spot."
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Let’s overlay a box from YOLO on its matching reference box."
   ],
   [
    8.0,
    16.0,
    "Both boxes are six pixels wide and four high. Add their areas and subtract the overlap once."
   ],
   [
    16.0,
    24.0,
    "A shift of one pixel leaves twenty square pixels in common."
   ],
   [
    24.0,
    32.0,
    "At a two pixel shift, half the union overlaps, exactly meeting our threshold."
   ],
   [
    32.0,
    40.0,
    "A three pixel shift fails our test for locating the damage."
   ],
   [
    40.0,
    48.0,
    "How much area overlaps when the boxes only touch along an edge?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How long can a recurrent network remember a single pulse of vibration?"
   ],
   [
    8.0,
    16.0,
    "Multiply the previous state by a weight and gently compress large values."
   ],
   [
    16.0,
    24.0,
    "After two steps the state is still above our threshold of zero point one."
   ],
   [
    24.0,
    32.0,
    "Repeating the calculation leaves a smaller trace of the original vibration."
   ],
   [
    32.0,
    40.0,
    "After four steps the trace falls below the display threshold."
   ],
   [
    40.0,
    48.0,
    "Why does the trace still shrink with a weight of one?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How does the stored value differ from the output?"
   ],
   [
    8.0,
    16.0,
    "Multiply the stored cell by the fraction that should survive."
   ],
   [
    16.0,
    24.0,
    "Keeping half three times leaves one eighth of the original memory."
   ],
   [
    24.0,
    32.0,
    "Raise only the retention fraction for the same three hours."
   ],
   [
    32.0,
    40.0,
    "Keeping ninety percent each time preserves more than half the original peak."
   ],
   [
    40.0,
    48.0,
    "Read the cell after ten hours. Does at least half remain?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How fast should the model respond to a passing cloud?"
   ],
   [
    8.0,
    16.0,
    "Give the previous state and the new candidate different weights."
   ],
   [
    16.0,
    24.0,
    "Keeping twenty percent of the old state turns a positive value into a negative one."
   ],
   [
    24.0,
    32.0,
    "Equal weights put the result back above zero."
   ],
   [
    32.0,
    40.0,
    "With eighty percent retention the model keeps its rising trend."
   ],
   [
    40.0,
    48.0,
    "If only the old state remains, how much new information enters?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Can we read a gap in a completed record from both sides?"
   ],
   [
    8.0,
    16.0,
    "Calculate one state from the past and one from the future."
   ],
   [
    16.0,
    24.0,
    "Equal magnitudes with opposite signs give an average of zero."
   ],
   [
    24.0,
    32.0,
    "Changing only the future leaves the forward state untouched."
   ],
   [
    32.0,
    40.0,
    "Both incoming states are zero point eight. The updated values and their mean are about zero point three eight."
   ],
   [
    40.0,
    48.0,
    "Which side of the record is missing in a live forecast?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Can one number preserve two different temperature readings?"
   ],
   [
    8.0,
    16.0,
    "Take the mean and copy it into both reconstructed cells."
   ],
   [
    16.0,
    24.0,
    "A gap of four kelvins gives a mean squared error of four square kelvins."
   ],
   [
    24.0,
    32.0,
    "A larger temperature gap increases the mean squared reconstruction error."
   ],
   [
    32.0,
    40.0,
    "Doubling the gap from four to eight kelvins quadruples the mean squared error."
   ],
   [
    40.0,
    48.0,
    "Can this error alone detect two cells heating up together?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How can the same weather produce different simulated power readings?"
   ],
   [
    8.0,
    16.0,
    "Add noise times the spread to the mean to make a code."
   ],
   [
    16.0,
    24.0,
    "This sample gives an output of twenty three kilowatts."
   ],
   [
    24.0,
    32.0,
    "Keep the noise fixed and change only the spread."
   ],
   [
    32.0,
    40.0,
    "The sample rises to twenty five kilowatts but the mean stays fixed."
   ],
   [
    40.0,
    48.0,
    "With negative noise, which way does the sample move from the mean?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Why do two networks judge the same generated signal differently?"
   ],
   [
    8.0,
    16.0,
    "The discriminator learns to spot generated samples. The generator tries to fool it."
   ],
   [
    16.0,
    24.0,
    "The low realness score gives the generator a large loss."
   ],
   [
    24.0,
    32.0,
    "At a score of one half these two losses coincide."
   ],
   [
    32.0,
    40.0,
    "A higher score lowers generator loss and raises the fake detection loss."
   ],
   [
    40.0,
    48.0,
    "Can one high score tell us whether the waveforms are diverse?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How can we recover brightness from a noisy thermal image?"
   ],
   [
    8.0,
    16.0,
    "Subtract the predicted noise component from the observation, then divide by the signal coefficient."
   ],
   [
    16.0,
    24.0,
    "Underestimating noise makes the restored pixel brighter than the original."
   ],
   [
    24.0,
    32.0,
    "Improve the noise prediction gradually and watch the restoration error fall."
   ],
   [
    32.0,
    40.0,
    "Predicting the exact noise restores the original brightness of two."
   ],
   [
    40.0,
    48.0,
    "Weaken the signal. How much can a small noise error grow?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How can connections between buildings help us predict demand?"
   ],
   [
    8.0,
    16.0,
    "Collect demand along each edge and average the neighboring readings."
   ],
   [
    16.0,
    24.0,
    "The local value and the neighbor mean both equal six kilowatts."
   ],
   [
    24.0,
    32.0,
    "Changing just one neighbor also changes the feature at the center."
   ],
   [
    32.0,
    40.0,
    "Review starts at six point five kilowatts. Now the feature is seven kilowatts."
   ],
   [
    40.0,
    48.0,
    "What does the center report if we use only its neighbors?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How can we scale a message from a highly connected sensor?"
   ],
   [
    8.0,
    16.0,
    "Use connection counts from both ends of the edge."
   ],
   [
    16.0,
    24.0,
    "With both degrees equal to four, a score of eight becomes two."
   ],
   [
    24.0,
    32.0,
    "As the degree grows, the weight on one edge decreases."
   ],
   [
    32.0,
    40.0,
    "Increasing sender connections from four to sixteen reduces the contribution from two to one."
   ],
   [
    40.0,
    48.0,
    "Can doubling the signal restore the original contribution?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Can the same neighbors receive different weights as conditions change?"
   ],
   [
    8.0,
    16.0,
    "Convert the score gap into the first neighbor’s share."
   ],
   [
    16.0,
    24.0,
    "Equal scores give five, the average of eight and two."
   ],
   [
    24.0,
    32.0,
    "Raising the first score favors the larger vibration feature."
   ],
   [
    32.0,
    40.0,
    "A score gap of two pushes the result above seven."
   ],
   [
    40.0,
    48.0,
    "Can raising this score ever move the mixture above eight?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Can two attention heads interpret the same power log differently?"
   ],
   [
    8.0,
    16.0,
    "The first head multiplies the query by each key. The second uses the opposite query."
   ],
   [
    16.0,
    24.0,
    "A zero query makes both heads return the mean of four."
   ],
   [
    24.0,
    32.0,
    "A positive query makes the heads favor different intervals."
   ],
   [
    32.0,
    40.0,
    "The first head favors the smaller value and the second favors the larger."
   ],
   [
    40.0,
    48.0,
    "Compare this with the first scene, where the query was minus two. What happened to the outputs?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Can a model read a thermal picture as a sequence of patches?"
   ],
   [
    8.0,
    16.0,
    "Square the number of patches in one row to count them all."
   ],
   [
    16.0,
    24.0,
    "In a sixty four by sixty four image, four by four patches give two hundred fifty six tokens."
   ],
   [
    24.0,
    32.0,
    "A larger image rapidly increases the number of pair comparisons."
   ],
   [
    32.0,
    40.0,
    "On a sixty four by sixty four image, eight by eight patches greatly reduce comparisons."
   ],
   [
    40.0,
    48.0,
    "What might happen to a tiny defect inside a very large patch?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "Why does rearranging observations change their meaning in time?"
   ],
   [
    8.0,
    16.0,
    "Start with a twenty four hour cycle. Mark each time by a point on the circle."
   ],
   [
    16.0,
    24.0,
    "Six hours gives a right angle and a dot product of zero."
   ],
   [
    24.0,
    32.0,
    "After twelve hours the two vectors point in opposite directions."
   ],
   [
    32.0,
    40.0,
    "The same hour yesterday occupies the same place on our circle."
   ],
   [
    40.0,
    48.0,
    "Change the period. Do yesterday and today still coincide?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How can we infer a hidden word in an operating log?"
   ],
   [
    8.0,
    16.0,
    "Use clues from both sides of the missing word."
   ],
   [
    16.0,
    24.0,
    "When clues cancel, charging and discharging are equally likely."
   ],
   [
    24.0,
    32.0,
    "The right clue is zero. The left clue is one, so charging is more likely."
   ],
   [
    32.0,
    40.0,
    "Both clues now favor charging so its probability rises."
   ],
   [
    40.0,
    48.0,
    "When clues disagree, which one has the stronger influence?"
   ]
  ],
  [
   [
    0.0,
    8.0,
    "How does a language model choose the next part of a sentence?"
   ],
   [
    8.0,
    16.0,
    "Use only previous words to score two choices. The first is rise and the second is fall."
   ],
   [
    16.0,
    24.0,
    "The first probability exceeds our fixed draw of seventy percent, selecting rise."
   ],
   [
    24.0,
    32.0,
    "Raise the temperature and the two probabilities move closer."
   ],
   [
    32.0,
    40.0,
    "Using the same random draw now selects the word fall."
   ],
   [
    40.0,
    48.0,
    "Must the sampled token always be the one with the highest score?"
   ]
  ]
 ]
};
