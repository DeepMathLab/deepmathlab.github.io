const enrichment={
 "paper": [
  "Rethinking the use of deep learning methods for photovoltaic power forecasting",
  "2026",
  "https://www.nature.com/articles/s41467-026-73817-3",
  "Cross-Unet은 과거 발전량과 미리 얻은 기상 예보를 서로 다른 시간 규모에서 결합합니다. 다섯 발전소에서 여러 예보 시간과 자료원을 비교해 대부분의 조건에서 기준 모형들을 앞섰습니다. 다른 발전소에도 같은 결과가 나오는지 시험할 때, 예측 당시 알 수 있었던 기상 예보와 나중에 관측된 날씨를 구분하세요.|Cross-Unet combines past power output with weather forecasts at several time scales. The study compared five plants and several forecast horizons and sources. It improved on baselines in most settings. When testing another plant, distinguish the forecasts available at prediction time from weather observed later."
 ],
 "topics": [
  [
   "판정 경계까지의 여유|Room before a decision changes",
   "입력의 가중합에서 문턱을 뺀 값을 여유라고 부릅시다. 양수면 켜지고 음수면 꺼집니다. 0에서는 규칙을 정해야 합니다.|Call the weighted sum minus the threshold the margin. Positive activates and negative deactivates. Specify how to handle zero.",
   [
    "2x + y ≥ 9이면 켜지는 뉴런에 x = 2를 넣습니다. 켜지는 가장 작은 정수 y는?|A neuron fires at 2x + y ≥ 9. With x = 2, what is the smallest integer y that activates it?",
    5,
    "",
    "등호를 포함합니다.|Equality is allowed.",
    "4+y ≥ 9에서 y ≥ 5입니다.|4+y ≥ 9 requires y ≥ 5."
   ],
   [
    "수요가 발전량보다 3 kW 이상 높으면 예비 전원을 쓰는 모형입니다. 수요 12 kW, 발전 7 kW에서 수요가 얼마까지 감소해도 예비 전원을 쓸까요? 감소량을 구하세요.|A backup starts when demand exceeds generation by at least 3 kW. With 12 kW demand and 7 kW generation, what is the largest demand drop that keeps it on?",
    2,
    "kW",
    "경계의 수요를 먼저 구하세요.|Find demand at the boundary.",
    "수요가 10 kW일 때도 켜지므로 12−10 = 2 kW입니다.|It remains on at 10 kW, so the drop is 12−10 = 2 kW."
   ]
  ],
  [
   "포화와 학습 신호|Saturation and learning",
   "시그모이드의 출력이 p이면 기울기는 p(1−p)입니다. 0이나 1에 가까울수록 작은 입력 변화가 잘 드러나지 않습니다.|A sigmoid with output p has slope p(1−p). Near zero or one, a small input change has little effect.",
   [
    "출력이 0.9일 때 시그모이드 기울기는?|What is the sigmoid slope at an output of 0.9?",
    0.09,
    "",
    "남은 비율은 0.1입니다.|The complement is 0.1.",
    "0.9 × (1−0.9) = 0.09입니다.|0.9 × (1−0.9) = 0.09."
   ],
   [
    "저장 전력이 max(0,발전−부하)입니다. 부하 6 kW가 일정하고 발전량이 4에서 9 kW로 변하면 저장 전력 증가량은?|Storage power equals max(0,generation−load). With load fixed at 6 kW, generation rises from 4 to 9 kW. Find the rise in storage power.",
    3,
    "kW",
    "음수는 0으로 바꿉니다.|Clip negative values to zero.",
    "max(0,−2) = 0, max(0,3) = 3이므로 3 kW입니다.|The two outputs are zero and three, a rise of 3 kW."
   ]
  ],
  [
   "XOR와 곱의 역할|The product term in XOR",
   "0과 1만 쓰면 XOR는 x+y−2xy로도 표현됩니다. 두 입력이 동시에 켜질 때에만 곱 항이 작동합니다.|For binary inputs XOR equals x+y−2xy. The product term acts only when both inputs are on.",
   [
    "x+y−cxy가 두 입력 모두 1일 때 0을 내도록 하는 c는?|What c makes x+y−cxy zero when both inputs are one?",
    2,
    "",
    "xy = 1입니다.|Use xy = 1.",
    "2−c = 0이므로 c = 2입니다.|2−c = 0 gives c = 2."
   ],
   [
    "전원 상태가 한 시간씩 01, 11, 10, 00입니다. 불일치할 때만 3 W 표시등이 켜집니다. 소비 에너지는?|Power feeds are 01, 11, 10 and 00 for one hour each. A 3 W light signals disagreement. Find its energy use.",
    6,
    "Wh",
    "두 입력이 다른 시간을 세세요.|Count hours with different inputs.",
    "01과 10에서만 켜집니다. 3 W × 2 h = 6 Wh입니다.|Only 01 and 10 activate it. 3 W × 2 h = 6 Wh."
   ]
  ],
  [
   "하나의 가중치를 여러 번 쓸 때|Reusing a weight",
   "같은 가중치를 여러 예에 사용하면 각 예의 기울기를 모읍니다. 손실을 평균으로 정의했다면 기울기도 평균입니다.|One weight can affect several examples. If the loss is their mean, its gradient is the mean of their gradients.",
   [
    "세 자료의 기울기는 −2, 1, 4입니다. w = 5에서 평균 손실의 기울기로 학습률 0.2를 한 번 적용하면?|Three examples have gradients −2, 1 and 4. Update w = 5 once using their mean and learning rate 0.2. What is w?",
    4.8,
    "",
    "평균 기울기에 학습률을 곱해 뺍니다.|Subtract the scaled mean.",
    "평균은 1입니다. 5−0.2 × 1 = 4.8입니다.|The mean is 1. Subtract 0.2 to get 4.8."
   ],
   [
    "전력 예측 P = 2w kW, 목표 5 kW, 손실은 수치상 (P−5)²/2입니다. w = 3일 때 w에 대한 손실 기울기는?|Power prediction is P = 2w in kW. Using the numerical loss (P−5)²/2, find its slope with respect to w at w = 3.",
    2,
    "",
    "전력 오차에 dP/dw를 곱하세요.|Multiply the power error by dP/dw.",
    "P = 6이고 (6−5) × 2 = 2입니다.|P = 6, so (6−5) × 2 = 2."
   ]
  ],
  [
   "모멘텀의 관성|Momentum after reversal",
   "v를 직전 값의 절반과 새 기울기의 합으로 두고 w에서 ηv를 뺍니다. 기울기의 부호가 바뀌어도 누적값의 부호는 늦게 바뀔 수 있어요.|Set v to half its old value plus the new gradient, then subtract ηv from w. The accumulated sign can lag a gradient reversal.",
   [
    "직전 v = 6, 새 기울기 −2, η = 0.1이면 w의 변화량은? 부호까지 쓰세요.|With old v = 6, gradient −2 and η = 0.1, what is the signed change in w?",
    -0.1,
    "",
    "갱신한 v를 사용합니다.|Use the updated v.",
    "v = 3−2 = 1이므로 변화량은 −0.1입니다.|v = 3−2 = 1. The change is −0.1."
   ],
   [
    "지수평활법으로 열 수요 예측을 갱신할 때 이전 예측 10 kW에 75%, 새 관측 18 kW에 25%를 둡니다. 갱신한 값은?|Apply exponential smoothing to a heat forecast using 75% of the previous 10 kW estimate and 25% of an 18 kW reading. What is the result?",
    12,
    "kW",
    "두 비중의 합은 1입니다.|The weights sum to one.",
    "7.5+4.5 = 12 kW입니다. 새 값까지 한꺼번에 이동하지 않습니다.|7.5+4.5 = 12 kW. The update covers only part of the gap."
   ]
  ],
  [
   "필터로 경계 찾기|Finding edges with a filter",
   "인접한 두 값을 뒤에서 앞을 빼는 필터 [−1,1]로 읽으면 전체가 똑같이 밝아져도 차이는 그대로예요.|A filter [−1,1] subtracts the left value from the right. Uniform brightening leaves the differences unchanged.",
   [
    "영상 한 줄 [2,7,4,8]에서 이 필터를 한 칸씩 적용합니다. 나온 값 중 최댓값은?|Slide this filter one cell at a time across [2,7,4,8]. What is the maximum response?",
    5,
    "",
    "절댓값을 씌우지 마세요.|Keep the signs.",
    "차이는 5, −3, 4이고 최대는 5입니다.|The responses are 5, −3 and 4. The maximum is 5."
   ],
   [
    "같은 간격의 판 온도가 22, 25, 33 °C입니다. 각 측정치에 공통으로 4 K를 더해도 가장 큰 인접 온도 상승은 몇 K인가요?|A plate has readings 22, 25 and 33 °C at equal spacing. Add 4 K to each. What is the largest rise between neighbors?",
    8,
    "K",
    "공통 이동은 차에서 사라집니다.|A common shift cancels.",
    "26, 29, 37 °C에서 가장 큰 차는 37−29 = 8 K입니다.|The shifted readings are 26, 29 and 37 °C. The largest rise is 8 K."
   ]
  ],
  [
   "평균에 숨은 봉우리|Peaks hidden by averaging",
   "평균 풀링은 구역의 대표값만 남깁니다. 평균이 같아도 최고점의 위치와 높이는 다를 수 있습니다.|Average pooling keeps a regional summary. Equal means need not imply equal peak values or locations.",
   [
    "[0,0,0,12]와 [3,3,3,3]을 각각 하나의 값으로 평균 풀링합니다. 두 원래 최댓값의 차는?|Pool [0,0,0,12] and [3,3,3,3] by averaging each block. How far apart were the original maxima?",
    9,
    "",
    "평균과 최댓값을 구별하세요.|Distinguish mean and maximum.",
    "두 평균은 3이지만 최댓값은 12와 3으로 차이는 9입니다.|Both averages equal 3, but their maxima differ by 12−3 = 9."
   ],
   [
    "동일 면적의 열화상 칸 네 개 중 세 칸은 25 °C이고 평균은 30 °C입니다. 나머지 한 칸의 온도는?|Four equal thermal pixels average 30 °C. Three are at 25 °C. What is the temperature of the last one?",
    45,
    "°C",
    "평균에 칸 수를 곱하세요.|Multiply the mean by four.",
    "4 × 30 − 3 × 25 = 45 °C입니다.|4 × 30 − 3 × 25 = 45 °C."
   ]
  ],
  [
   "겹친 창과 중복 검출|Overlapping windows",
   "최대 풀링의 창이 겹치면 하나의 봉우리가 여러 출력에 남을 수 있습니다. 검출 횟수를 물체 수로 바로 읽으면 안 됩니다.|With overlapping max pooling, one peak can affect several outputs. The output count need not equal the object count.",
   [
    "[0,0,9,0,0]에 폭 3, 보폭 1, 여백 없는 최대 풀링을 적용합니다. 값이 9인 출력은 몇 개인가요?|Apply width 3, stride 1 max pooling to [0,0,9,0,0] without padding. How many outputs equal 9?",
    3,
    "",
    "창의 시작점은 첫째부터 셋째입니다.|Start at positions one through three.",
    "세 창 모두 가운데 9를 포함합니다.|All three windows include the central 9."
   ],
   [
    "1분마다 기록한 2, 8, 1, 2, 9 kW를 겹치는 두 칸씩 봅니다. 각 창의 최댓값이 7 kW 이상인 창은 몇 개인가요?|For minute readings 2, 8, 1, 2 and 9 kW, inspect every adjacent pair. How many pairs have a maximum of at least 7 kW?",
    3,
    "",
    "쌍은 모두 네 개입니다.|There are four pairs.",
    "최대는 8, 8, 2, 9이므로 세 쌍입니다.|Maxima 8, 8, 2 and 9 give three qualifying pairs."
   ]
  ],
  [
   "보폭과 가장자리|Stride at an edge",
   "길이 N에 폭 k의 필터를 보폭 s로 적용하면 여백이 없을 때 출력 길이는 ⌊(N−k)/s⌋+1입니다. 마지막에 완전히 들어가는 창까지만 셉니다.|A width k filter at stride s produces ⌊(N−k)/s⌋+1 outputs on length N without padding. Count only complete windows.",
   [
    "입력 폭 32, 필터 폭 7, 보폭 2이면 여백 없는 출력 폭은?|What is the output width for input 32, kernel 7, stride 2 and no padding?",
    13,
    "",
    "12.5를 내림하세요.|Round 12.5 down.",
    "⌊25/2⌋+1 = 13입니다.|⌊25/2⌋+1 = 13."
   ],
   [
    "열 센서 21개에서 연속 5개를 묶어 4개씩 이동합니다. 양 끝 바깥을 사용하지 않을 때 얻는 묶음 수는?|On 21 thermal sensors, move a five-sensor window by four at a time. How many complete groups fit?",
    5,
    "",
    "처음 위치도 포함하세요.|Include the first position.",
    "시작 번호는 1, 5, 9, 13, 17이므로 다섯 묶음입니다.|Starting positions 1, 5, 9, 13 and 17 give five groups."
   ]
  ],
  [
   "작은 필터의 비용|The cost of smaller filters",
   "보폭 1에서 3×3을 두 번 쌓으면 영향 범위는 5×5입니다. 채널 수가 같아도 중간 활성화 때문에 한 층과 함수가 달라질 수 있습니다.|Two stride-one 3×3 layers see a 5×5 field. A nonlinear activation between layers can make the resulting function different from one large filter.",
   [
    "입출력과 중간 채널이 모두 1이고 편향이 없습니다. 5×5 한 층 대신 3×3 두 층을 쓰면 가중치 몇 개를 줄이나요?|All layers have one channel and no bias. How many weights are saved by replacing one 5×5 layer with two 3×3 layers?",
    7,
    "",
    "각 필터의 칸을 세세요.|Count filter entries.",
    "25−2 × 9 = 7개입니다.|25−2 × 9 = 7 weights."
   ],
   [
    "열화상 한 칸 폭이 3 mm이고 보폭 1인 3×3 필터 세 층이 있습니다. 한 출력이 보는 내부 영역의 한 변은 몇 mm인가요?|Thermal pixels are 3 mm wide. Three 3×3 layers use stride one. How wide is the interior receptive field in millimeters?",
    21,
    "mm",
    "층마다 폭이 두 칸씩 늘어요.|Each layer adds two pixels.",
    "1+3 × 2 = 7칸으로 폭은 21 mm입니다.|1+3 × 2 = 7 pixels covering 21 mm."
   ]
  ],
  [
   "나란한 경로 합치기|Merging parallel paths",
   "공간 크기를 맞춘 특징 지도를 채널 방향으로 붙이면 각 경로의 정보가 별도로 남습니다. 원소별 덧셈에는 같은 크기와 채널 수가 필요합니다.|Concatenation preserves separate channels when spatial sizes match. Elementwise addition also requires matching channel counts.",
   [
    "5×5 위치에 채널 2, 3, 5인 세 경로를 붙입니다. 전체 스칼라 수는?|Three 5×5 maps have 2, 3 and 5 channels. How many scalar values result after channel concatenation?",
    250,
    "",
    "위치 수는 변하지 않습니다.|The number of sites stays fixed.",
    "25 × (2+3+5) = 250입니다.|25 × (2+3+5) = 250."
   ],
   [
    "태양광 진단기에서 위치 100개마다 특징 8개를 2바이트씩 저장합니다. 위치별로 두 특징을 빼면 몇 바이트 절약하나요?|A solar monitor stores eight two-byte features per site at 100 sites. How many bytes are saved by dropping two features per site?",
    400,
    "B",
    "줄어드는 특징만 세세요.|Count only removed values.",
    "100 × 2 × 2 = 400바이트입니다.|100 × 2 × 2 = 400 bytes."
   ]
  ],
  [
   "잔차 경로의 미분|Differentiating a shortcut",
   "y = x + F(x)이면 기울기는 1 + F′(x)입니다. 우회 경로가 있어도 F′(x)가 −1에 가까우면 전체 기울기는 작아집니다.|For y = x + F(x) the slope is 1 + F′(x). A shortcut still gives a small total slope if F′ is near −1.",
   [
    "F의 기울기가 −0.8인 동일한 잔차 블록 두 개를 이었습니다. 전체 기울기는?|Chain two scalar residual blocks, each with branch slope −0.8. What is the total slope?",
    0.04,
    "",
    "각 블록에서 1을 더한 뒤 곱하세요.|Add one in each block, then multiply.",
    "각 기울기가 0.2여서 0.2² = 0.04입니다.|Each slope is 0.2, so their product is 0.04."
   ],
   [
    "발전 예보 120 kW에 신경망이 −9, +2 kW를 차례로 더합니다. 관측 110 kW에 대한 최종 절대오차는?|Two residual corrections of −9 and +2 kW update a 120 kW forecast. Find absolute error against 110 kW.",
    3,
    "kW",
    "먼저 두 보정을 합치세요.|Combine corrections first.",
    "최종 예보는 113 kW이므로 113−110 = 3 kW입니다.|The updated forecast is 113 kW, giving an absolute error of 3 kW."
   ]
  ],
  [
   "연결 수의 성장|Counting dense links",
   "새 층은 앞선 모든 층의 출력을 읽습니다. 처음 입력도 한 묶음으로 보면 i번째 층은 i개의 묶음을 받습니다.|Each new layer reads all earlier outputs. Counting the initial input as one bundle, layer i receives i bundles.",
   [
    "층이 4개인 밀집 블록에서 입력 묶음 연결 수의 합은?|How many incoming bundle links are there across four dense layers?",
    10,
    "",
    "각 층의 묶음 수를 더하세요.|Sum the counts over layers.",
    "1+2+3+4 = 10개입니다.|1+2+3+4 = 10 links."
   ],
   [
    "센서 특징이 처음 8채널이고 각 층이 4채널을 보탭니다. 3층 뒤 50개 위치의 값을 각 2바이트로 저장하면?|Sensor features start with eight channels. Each layer adds four. After three layers, how many bytes store 50 sites at two bytes per value?",
    2000,
    "B",
    "채널을 붙이면 기존 값도 남습니다.|Concatenation retains previous features.",
    "(8+3 × 4) × 50 × 2 = 2000바이트입니다.|(8+3 × 4) × 50 × 2 = 2000 bytes."
   ]
  ],
  [
   "섞기와 순서|When order matters",
   "같은 선형 필터를 모든 채널에 쓰면 채널의 합과 필터 적용 순서를 바꿀 수 있습니다. 그 사이에 음수 제거가 있으면 달라집니다.|Adding channels commutes with the same linear filter on each. Clipping negatives in between can change the result.",
   [
    "두 특징이 −3, 5입니다. 각각 음수를 0으로 만든 뒤 더한 값에서, 먼저 더하고 음수를 0으로 만든 값을 빼세요.|Features are −3 and 5. Subtract the result of summing then clipping at zero from that of clipping each then summing.",
    3,
    "",
    "5와 2를 비교하세요.|Compare 5 and 2.",
    "0+5−max(0,−3+5) = 3입니다.|0+5−max(0,−3+5) = 3."
   ],
   [
    "두 지점에서 측정값이 12, 17 K이고 배경값이 2, 5 K입니다. 배경을 뺀 뒤 오른쪽과 왼쪽의 차는?|Two sites show rises of 12 and 17 K with backgrounds 2 and 5 K. Find corrected right minus left.",
    2,
    "K",
    "배경은 지점별로 다릅니다.|Correct each site separately.",
    "오른쪽은 12 K, 왼쪽은 10 K라 차이는 2 K입니다.|Right is 12 K and left 10 K, a 2 K difference."
   ]
  ],
  [
   "가로와 세로를 함께 늘릴 때|Scaling both image dimensions",
   "표준 합성곱의 근사 연산량은 깊이 × 채널 폭² × 영상 한 변²에 비례합니다. 입력과 출력 채널이 함께 늘어난다고 둡니다.|A dense convolution model roughly scales as depth × width² × image side² when both input and output channels scale together.",
   [
    "깊이는 그대로, 채널 폭은 2배, 영상 한 변은 절반입니다. 근사 연산량은 원래의 몇 배인가요?|Keep depth fixed, double width and halve image side. What is the approximate cost ratio?",
    1,
    "×",
    "작아진 면적과 커진 채널 비용을 곱하세요.|Multiply area and channel factors.",
    "2² × (1/2)² = 1입니다. 실제 시간은 메모리에도 달려요.|2² × (1/2)² = 1. Actual time also depends on memory."
   ],
   [
    "열화상 장치가 원래 영상당 6 mJ를 씁니다. 연산당 에너지가 같고 연산량만 2.25배가 되면 영상당 에너지는?|A thermal device uses 6 mJ per frame. If operations rise by a factor of 2.25 at fixed energy per operation, what is the new frame energy?",
    13.5,
    "mJ",
    "연산량 배율을 쓰세요.|Use the operation ratio.",
    "6 × 2.25 = 13.5 mJ입니다.|6 × 2.25 = 13.5 mJ."
   ]
  ],
  [
   "두 단계 합성곱의 비율|Cost of two-stage convolution",
   "입력 채널 c개에 k×k 필터를 각각 한 번 적용하면 위치당 k²c번 곱합니다. 1×1 혼합으로 출력 채널 m개를 만들 때 cm번을 더해 M = k²c + cm입니다.|One k×k filter per input channel uses k²c multiplies per site for c channels. Mixing them into m output channels adds cm more, so M = k²c + cm.",
   [
    "k = 3, c = 4, m = 6이면 표준 합성곱 k²cm보다 위치당 몇 번 적게 곱하나요?|For k = 3, c = 4 and m = 6, how many multiplies per site are saved over k²cm?",
    156,
    "",
    "혼합 연산도 포함하세요.|Include mixing.",
    "216−(36+24) = 156회입니다.|216−(36+24) = 156 multiplies."
   ],
   [
    "상태 감시 칩이 영상당 10만 번 곱하고 곱셈당 2 pJ를 소비합니다. 1 nJ = 1000 pJ이면 곱셈 에너지는?|A monitor performs 100,000 multiplies per image at 2 pJ each. Given 1000 pJ per nJ, find energy for those multiplies.",
    200,
    "nJ",
    "메모리 에너지는 제외합니다.|Exclude memory energy.",
    "200000 pJ를 1000으로 나누면 200 nJ입니다.|Divide 200,000 pJ by 1000 to get 200 nJ."
   ]
  ],
  [
   "작은 결함과 다이스 점수|Dice score for tiny defects",
   "예측한 영역 P와 실제 영역 T의 다이스 점수는 교집합의 칸 수를 두 배로 해 두 영역 크기의 합으로 나눕니다. 둘 다 비었을 때는 별도 규칙이 필요합니다.|Dice doubles the overlap count and divides by the sum of predicted and true sizes. Two empty sets require a separate convention.",
   [
    "실제 결함 8칸, 예측 12칸, 겹침 6칸이면 다이스 점수는?|There are eight true defect cells, twelve predicted and six shared. What is Dice?",
    0.6,
    "",
    "교집합을 두 배로 하세요.|Double the intersection.",
    "2 × 6/(8+12) = 0.6입니다.|2 × 6/(8+12) = 0.6."
   ],
   [
    "태양광 열화상 1000칸 중 10칸이 결함입니다. 모두 정상이라 예측할 때 전체 정확도는 몇 퍼센트인가요?|Ten of 1000 solar thermal cells are faulty. What is accuracy in percent if every cell is labeled normal?",
    99,
    "%",
    "정상 990칸만 맞혔습니다.|Only 990 normal cells are correct.",
    "990/1000 = 99%이지만 결함은 한 칸도 못 찾았습니다.|990/1000 = 99%, although every fault is missed."
   ]
  ],
  [
   "분산을 0으로 만들면|When variance vanishes",
   "층 정규화는 평균을 빼고 √(분산+ε)로 나눕니다. ε가 양수이면 입력이 모두 같아도 0으로 나누지 않습니다.|Layer normalization subtracts the mean and divides by √(variance+ε). Positive ε avoids division by zero for identical inputs.",
   [
    "입력이 [5,5,5]이고 ε = 0.01입니다. 별도 확대와 이동 전 첫 정규값은?|For [5,5,5] and ε = 0.01, what is the first normalized value before scale and bias?",
    0,
    "",
    "분자는 평균과의 차입니다.|Subtract the mean first.",
    "분자가 0이고 분모가 0.1이므로 0입니다.|The numerator is 0 and denominator 0.1, yielding 0."
   ],
   [
    "세 온도가 20, 22, 24 °C에서 모두 5 K 오릅니다. 정규화가 숨길 수 있는 실제 평균 온도 상승은?|Temperatures of 20, 22 and 24 °C all rise by 5 K. What real rise in the mean could normalization hide?",
    5,
    "K",
    "두 평균을 비교하세요.|Compare the means.",
    "평균은 22에서 27 °C로 5 K 오르지만 편차는 같습니다.|The mean rises by 5 K from 22 to 27 °C. Deviations stay fixed."
   ]
  ],
  [
   "계산과 대기 시간|Computation and latency",
   "융합 연산은 중간값을 메모리에 쓰는 횟수를 줄일 수 있습니다. 속도는 산술 연산뿐 아니라 자료 이동과 장치에도 달려요.|Fusing operations may avoid intermediate writes. Speed also depends on memory transfers and hardware.",
   [
    "한 모듈에서 분리 실행은 계산 3 ms와 전송 5 ms, 융합은 계산 4 ms와 전송 1 ms입니다. 겹침이 없다면 절약한 시간은?|Separate execution takes 3 ms to compute and 5 ms to transfer. Fusion takes 4 ms and 1 ms. With no overlap how much time is saved?",
    3,
    "ms",
    "두 실행의 총시간을 비교하세요.|Compare total times.",
    "8−5 = 3 ms입니다.|8−5 = 3 ms."
   ],
   [
    "감시 장치가 동작할 때 10 W를 씁니다. 영상당 가동 시간을 3 ms 줄여 1000장을 처리하면 얼마나 절약하나요? 대기 전력은 무시합니다.|An active monitor uses 10 W. For 1000 images, save 3 ms of active time each. Ignore idle power. How much energy is saved?",
    30,
    "J",
    "1000 ms는 1초입니다.|1000 ms make one second.",
    "10 W × 3 s = 30 J입니다.|10 W × 3 s = 30 J."
   ]
  ],
  [
   "격자 사이에서 읽기|Sampling between grid points",
   "움직인 표본점이 격자 사이에 오면 가까운 양쪽에 가중치를 줍니다. 왼쪽에서 t만큼 이동한 비율이면 (1−t)L+tR입니다.|When a sample lies between cells, interpolate neighboring values L and R using (1−t)L+tR at fraction t from the left.",
   [
    "왼쪽 특징 4, 오른쪽 특징 12에서 오른쪽으로 25% 이동한 값은?|Interpolate between features 4 and 12 at 25% of the way from the left.",
    6,
    "",
    "차이의 1/4만 더합니다.|Add a quarter of the gap.",
    "4+0.25 × 8 = 6입니다.|4+0.25 × 8 = 6."
   ],
   [
    "2 m 간격인 배관 온도계가 각각 40, 52 °C입니다. 선형 모형에서 첫 센서에서 0.5 m 지난 지점의 온도는?|Pipe sensors 2 m apart read 40 and 52 °C. Under linear interpolation, what is the temperature 0.5 m past the first sensor?",
    43,
    "°C",
    "거리 비율은 0.5/2입니다.|Fractional distance is 0.5/2.",
    "40+0.25 × 12 = 43 °C이며 실제 분포가 선형이라는 보장은 없습니다.|40+0.25 × 12 = 43 °C. The real profile may be nonlinear."
   ]
  ],
  [
   "국소 정보와 전역 정보|Local and global information",
   "같은 단위의 두 특징을 αL+(1−α)G로 섞어 봅니다. 0 ≤ α ≤ 1이면 결과가 두 값 사이에 있습니다.|Mix comparable local and global features as αL+(1−α)G. For 0 ≤ α ≤ 1 the mixture lies between them.",
   [
    "L = 2, G = 10이고 결과가 4이면 국소 비중 α는?|For L = 2 and G = 10, what local weight α yields 4?",
    0.75,
    "",
    "α가 커지면 값은 내려갑니다.|Increasing α lowers the result.",
    "10−8α = 4이므로 α = 6/8입니다.|10−8α = 4 gives α = 6/8."
   ],
   [
    "단지 평균 출력 30 kW와 이웃 설비 평균 24 kW로 한 장치를 추정합니다. 이웃 비중이 2/3이면 추정값은?|A plant average is 30 kW and the nearby-unit average is 24 kW. Weight the nearby average by 2/3 and the plant average by the rest. Estimate one unit’s output.",
    26,
    "kW",
    "총출력을 묻는 문제가 아닙니다.|Estimate a single unit.",
    "24 × 2/3 + 30/3 = 26 kW입니다.|24 × 2/3 + 30/3 = 26 kW."
   ]
  ],
  [
   "위치 차이의 가짓수|Counting relative displacements",
   "한 줄에 N개 위치가 있으면 부호 있는 차이는 −(N−1)부터 N−1까지입니다. 같은 차이에 편향 하나를 공유할 수 있습니다.|For N sites on a line, signed offsets run from −(N−1) to N−1. Pairs with the same offset can share a bias.",
   [
    "위치가 6개일 때 자기 자신을 포함한 모든 순서쌍에 필요한 상대 위치 편향의 수는? 차이마다 하나씩 씁니다.|For six sites including self-pairs, how many biases are needed with one per signed offset?",
    11,
    "",
    "차이 0도 포함하세요.|Include zero.",
    "−5부터 5까지 11개입니다.|There are eleven integers from −5 to 5."
   ],
   [
    "풍력기 8대를 일렬로 놓았습니다. 번호 차이가 정확히 +2인 송신·수신 쌍은 몇 개인가요? 끝과 시작은 연결하지 않습니다.|Eight turbines form a line. How many directed pairs have receiver index minus sender index equal to +2 without wraparound?",
    6,
    "",
    "마지막 송신 가능 지점을 찾으세요.|Find the last valid sender.",
    "송신 번호 1부터 6까지 각각 한 쌍입니다.|Senders 1 through 6 give six pairs."
   ]
  ],
  [
   "패치를 펼쳤다가 접기|Unfold and refold patches",
   "작은 영역은 합성곱으로 읽고, 패치 안의 같은 위치끼리 모아 멀리 떨어진 정보도 섞습니다. 원래 순서를 기억해야 다시 공간으로 접을 수 있어요.|Convolution reads local features. MobileViT mixes distant information at matching offsets across patches. Keep track of the order to fold the result back into space.",
   [
    "8×8 특징 맵을 겹치지 않게 2×2씩 나눕니다. 각 패치 왼쪽 위에서 한 개씩 뽑는 수열의 길이는?|Split an 8×8 map into disjoint 2×2 patches. How long is the sequence of top-left entries?",
    16,
    "",
    "가로와 세로를 각각 나누세요.|Divide both dimensions.",
    "한 줄에 4개씩 4줄이므로 4×4 = 16입니다.|There are four rows of four patches, so 4×4 = 16."
   ],
   [
    "태양광 열영상 12×8칸을 겹치지 않는 3×2 패치로 나누면 패치 한 개당 몇 칸을 원래 자리에 돌려놓나요?|A 12×8 solar heat map is split into disjoint 3×2 patches. How many cells per patch go back to their original positions?",
    6,
    "",
    "패치 하나만 보세요.|Focus on one patch.",
    "3×2 = 6칸입니다. 16개 패치를 접으면 96칸이 모두 채워집니다.|3×2 = 6 cells. Refolding 16 patches restores all 96 cells."
   ]
  ],
  [
   "검출 상자의 겹침|Overlap of detection boxes",
   "IoU는 겹친 넓이를 두 상자가 덮은 전체 넓이로 나눈 값입니다. 두 넓이를 더할 때 겹친 부분이 두 번 들어갑니다.|IoU divides intersection area by union area. Adding the two box areas counts the intersection twice.",
   [
    "넓이 9와 6인 상자의 교집합 넓이가 5입니다. IoU는 몇 %인가요?|Two boxes of areas 9 and 6 overlap by 5. What is their IoU in percent?",
    50,
    "%",
    "합집합은 9+6−5입니다.|Union area is 9+6−5.",
    "5/(9+6−5) = 0.5이므로 50%입니다.|5/(9+6−5) = 0.5 or 50%."
   ],
   [
    "풍력 날개 균열을 표시한 두 상자가 각각 30 cm²입니다. 겹침이 20 cm²이면 두 상자가 덮은 넓이는?|Two boxes around a turbine blade crack each cover 30 cm². They overlap by 20 cm². What area does their union cover?",
    40,
    "cm²",
    "겹침을 한 번 빼세요.|Subtract the overlap once.",
    "30+30−20 = 40 cm²입니다. 실제 균열의 넓이와는 다를 수 있어요.|30+30−20 = 40 cm². The crack itself could be much smaller."
   ]
  ],
  [
   "시간이 지나도 남는 정보|How long a signal lasts",
   "단순화한 순환식 hₜ = a hₜ₋₁ + xₜ에서 새 입력이 끊기면 k단계 후 예전 상태의 계수는 aᵏ입니다. 실제 비선형망에서는 국소 기울기도 작용합니다.|In the recurrence hₜ = a hₜ₋₁ + xₜ with no further input, the old state is scaled by aᵏ after k steps. In a nonlinear network local slopes also matter.",
   [
    "초기 상태 8에서 매번 절반만 남습니다. 입력 없이 세 번 갱신한 값은?|An initial state of 8 halves at each step. What remains after three steps without input?",
    1,
    "",
    "절반으로 세 번 줄입니다.|Halve it three times.",
    "8 → 4 → 2 → 1입니다.|8 → 4 → 2 → 1."
   ],
   [
    "축열조의 주변 대비 온도 차가 20 °C입니다. 매시간 그 차이의 90%가 남으면 두 시간 뒤 차이는?|A heat store starts 20 °C above ambient. If 90% of the difference remains each hour, what is the difference after two hours?",
    16.2,
    "°C",
    "두 번째 손실은 첫 시간 뒤의 차이에 적용합니다.|Apply the second loss to the remaining gap.",
    "20×0.9² = 16.2 °C입니다. 주변 온도는 일정하다고 봅니다.|20×0.9² = 16.2 °C assuming constant ambient temperature."
   ]
  ],
  [
   "기억을 지우고 새로 쓰기|Forget and write",
   "LSTM의 셀은 이전 기억에 망각 게이트를 곱하고, 후보 기억에 입력 게이트를 곱해 더합니다. 두 게이트의 합이 1일 필요는 없습니다.|An LSTM cell adds gated old memory and gated candidate memory. The forget and input gates need not sum to one.",
   [
    "이전 기억 0.8, 망각 게이트 0.75, 입력 게이트 0.5, 후보 −0.4일 때 새 기억은?|Old memory is 0.8. Forget and input gates are 0.75 and 0.5. The candidate is −0.4. What is the new memory?",
    0.4,
    "",
    "0.75×0.8부터 계산하세요.|Start with 0.75×0.8.",
    "0.6 + 0.5×(−0.4) = 0.4입니다.|0.6 + 0.5×(−0.4) = 0.4."
   ],
   [
    "풍속 예측기의 셀 상태가 0.5입니다. 새 쓰기를 막고 망각 게이트를 두 번 모두 0.8로 두면 최종 상태는?|A wind predictor has cell state 0.5. Block new writes and set the forget gate to 0.8 twice. What is the final state?",
    0.32,
    "",
    "매 단계 80%가 남아요.|Keep 80% each step.",
    "0.5×0.8² = 0.32로, 풍속 자체가 아닌 내부 수치입니다.|0.5×0.8² = 0.32. This is an internal value, not a wind speed."
   ]
  ],
  [
   "두 상태 사이의 갱신|Interpolation between states",
   "실험에서 z는 과거 상태의 비중입니다. 여기서는 새 후보의 비중을 α=1−z라고 둡니다. h′=(1−α)h+αc입니다. 두 표기는 같은 갱신을 뜻합니다.|The experiment uses z for the old state’s weight. Write α=1−z for the candidate weight. The same update becomes h′=(1−α)h+αc.",
   [
    "과거 상태 −0.4, 후보 0.8, 후보 비중 0.25일 때 새 상태는?|With old state −0.4, candidate 0.8 and candidate weight 0.25, what is the new state?",
    -0.1,
    "",
    "과거 값에서 차이의 1/4만 이동해요.|Move a quarter of the gap.",
    "−0.4+0.25×1.2 = −0.1입니다.|−0.4+0.25×1.2 = −0.1."
   ],
   [
    "전력 수요 모형의 내부 상태가 0.2에서 0.5로 바뀝니다. 후보가 0.8이면 후보의 비중은 몇 %인가요?|A load model changes its state from 0.2 to 0.5 toward a candidate of 0.8. What percentage weight did the candidate receive?",
    50,
    "%",
    "움직인 거리와 전체 차이를 비교하세요.|Compare the move with the full gap.",
    "(0.5−0.2)/(0.8−0.2) = 0.5이므로 50%입니다.|(0.5−0.2)/(0.8−0.2) = 0.5 or 50%."
   ]
  ],
  [
   "시간의 경계와 정보 누출|Drawing a time boundary",
   "양방향망은 이미 모인 구간을 앞뒤로 읽습니다. 과거 구간 안에서 양방향으로 읽는 것은 가능하지만 예측 시점 이후의 실측값은 쓸 수 없습니다.|A bidirectional model reads a collected window both ways. Reading the past window backward is valid. Observations made after the forecast was issued are unavailable.",
   [
    "시각 12에 시각 9부터 15까지 매시 실측치를 입력했습니다. 아직 알 수 없는 값은 몇 개인가요?|At hour 12 a model uses hourly observations from hours 9 through 15. How many values are still unknown?",
    3,
    "",
    "12시 측정은 마쳤습니다.|Hour 12 has been measured.",
    "13, 14, 15의 실측치 3개를 빼야 합니다.|Remove the three observations from hours 13, 14 and 15."
   ],
   [
    "14시 정각 태양광 예측에 같은 날 10시부터 14시까지의 매시 실측치와 이미 발표된 15시 기온 예보 하나를 씁니다. 이용 가능한 입력은 몇 개인가요?|At 14:00 a solar forecast uses hourly readings from 10:00 through 14:00 and one already issued temperature forecast for 15:00. How many inputs are available?",
    6,
    "",
    "예보의 발표 시각이 중요합니다.|The forecast issue time matters.",
    "실측치 5개와 미리 발표된 예보 1개로 6개입니다.|There are five observations and one issued forecast, so six inputs."
   ]
  ],
  [
   "재구성 오차와 경보|Reconstruction error and alarms",
   "오토인코더는 입력을 좁은 표현으로 압축했다가 복원합니다. 복원 오차가 크면 낯선 입력일 수 있지만, 그것만으로 고장을 확정할 수는 없습니다.|An autoencoder compresses an input and reconstructs it. A large error can flag an unfamiliar input. Other evidence is needed to diagnose a fault.",
   [
    "입력 (1, 4)를 (2, 2)로 복원했습니다. 두 성분의 평균제곱오차는?|An autoencoder reconstructs (1, 4) as (2, 2). What is the mean squared error across both components?",
    2.5,
    "",
    "차이를 각각 제곱해서 평균을 냅니다.|Average the squared differences.",
    "(1²+2²)/2 = 2.5입니다.|(1²+2²)/2 = 2.5."
   ],
   [
    "발전 출력의 절대 복원 오차가 1, 3, 4, 2 kW입니다. 2 kW를 초과할 때만 경보가 울리면 몇 번인가요?|Absolute errors in reconstructed generation are 1, 3, 4 and 2 kW. How many alarms fire strictly above 2 kW?",
    2,
    "",
    "2와 같은 값은 세지 않습니다.|Exclude equality.",
    "3, 4만 초과하므로 두 번입니다. 날씨가 갑자기 바뀌었는지도 확인하세요.|Only 3 and 4 exceed 2. Check whether the weather changed abruptly."
   ]
  ],
  [
   "무작위 표본에도 기울기가 흐르게 하기|Gradients through a random sample",
   "VAE는 잠재값을 z=μ+σε로 씁니다. 난수 ε를 한 번 뽑아 고정하고 보면 평균 μ와 표준편차 σ가 z에 미치는 영향을 미분할 수 있습니다.|A VAE can sample a latent value using z=μ+σε. For a fixed draw of standard normal noise ε, we can differentiate z with respect to the mean μ and standard deviation σ.",
   [
    "평균이 2, 표준편차가 0.4, 뽑은 ε가 −1.5일 때 z는?|Find z for mean 2, standard deviation 0.4 and sampled ε of −1.5.",
    1.4,
    "",
    "표준편차에 난수를 곱합니다.|Scale the noise first.",
    "2+0.4×(−1.5) = 1.4입니다.|2+0.4×(−1.5) = 1.4."
   ],
   [
    "태양광 출력 시나리오를 만드는 간단한 복원식은 P=(30+4z) kW입니다. μ=0, σ=0.5, ε=2이면 P는?|A toy decoder for solar scenarios gives P=(30+4z) kW. Find P for μ=0, σ=0.5 and ε=2.",
    34,
    "kW",
    "먼저 z를 구하세요.|Find z first.",
    "z=1이므로 30+4×1 = 34 kW입니다. 가능한 시나리오 하나입니다.|z=1 gives 30+4×1 = 34 kW. This is one possible scenario."
   ]
  ],
  [
   "다양성을 따로 재기|Measuring diversity separately",
   "생성자가 판별기를 잘 속여도 비슷한 표본만 반복할 수 있습니다. 이를 모드 붕괴라고 하며 서로 다른 유형의 비중을 비교하면 단서를 얻습니다.|A generator can fool a discriminator while repeating similar outputs. This is called mode collapse. Comparing coverage across categories helps detect it.",
   [
    "훈련 자료의 여덟 유형 중 생성 결과에서는 다섯 유형만 나타났습니다. 유형 포함률은 몇 %인가요?|A generator covers five of eight training categories. What is the coverage percentage?",
    62.5,
    "%",
    "생성된 표본 수 대신 유형 수를 셉니다.|Count distinct categories.",
    "5/8×100 = 62.5%입니다.|5/8×100 = 62.5%."
   ],
   [
    "실제 부하 곡선의 15%가 한파형입니다. 생성한 200개 중 12개가 한파형이라면 실제 비율보다 몇 퍼센트포인트 낮나요?|Cold spells account for 15% of real load curves but just 12 of 200 generated curves. By how many percentage points is the generated share lower?",
    9,
    "%p",
    "생성된 비율부터 백분율로 바꿉니다.|Convert the generated fraction to a percent.",
    "12/200 = 6%입니다. 15−6 = 9퍼센트포인트입니다.|12/200 = 6%. The gap is 15−6 = 9 percentage points."
   ]
  ],
  [
   "잡음에서 원본 추정하기|Estimating the clean signal",
   "확산 모형의 한 시점에서 xₜ=a x₀+bε라 합시다. a가 양수일 때 잡음 추정값 ε̂으로 (xₜ−bε̂)/a를 계산하면 원본의 추정값입니다. a가 작을수록 잡음 추정 오차가 크게 전달될 수 있어요.|At a diffusion step xₜ=a x₀+bε. With a positive a and estimated noise ε̂, the clean estimate is (xₜ−bε̂)/a. Small a can amplify noise estimation errors.",
   [
    "a=0.8, b=0.6, xₜ=1.9, ε̂=0.5면 추정한 원본 값은?|Estimate the original value for a=0.8, b=0.6, xₜ=1.9 and ε̂=0.5.",
    2,
    "",
    "예측 잡음의 기여는 0.3입니다.|Predicted noise contributes 0.3.",
    "(1.9−0.3)/0.8 = 2입니다.|(1.9−0.3)/0.8 = 2."
   ],
   [
    "표준화한 전력 곡선에서 a=0.6, b=0.8입니다. 잡음 예측이 0.3만큼 크면 원본 추정의 절대 오차는? 표준화 단위 1은 10 kW입니다.|For standardized power, a=0.6 and b=0.8. The estimated noise is too high by 0.3. What is the absolute error in kW if one standardized unit represents 10 kW?",
    4,
    "kW",
    "오차의 크기는 b/a배가 됩니다.|The error magnitude scales by b/a.",
    "0.8×0.3/0.6 = 0.4이고, 0.4×10 = 4 kW입니다.|0.8×0.3/0.6 = 0.4, giving 0.4×10 = 4 kW."
   ]
  ],
  [
   "이웃이 보내는 정보|Messages from neighbors",
   "그래프 신경망은 연결선을 따라 이웃의 특징을 모읍니다. 한 층에서 바로 옆만 본다면 두 층을 거쳐 최대 두 변 떨어진 곳의 정보가 도착합니다.|A graph neural network collects features along edges. If each layer reads immediate neighbors, two layers can bring information from up to two edges away.",
   [
    "A–B–C–D 사슬에서 A의 정보가 D로 가려면 최소 몇 층이 필요한가요? 한 층에 한 변씩 이동합니다.|In the chain A–B–C–D, what is the fewest layers for information from A to reach D at one edge per layer?",
    3,
    "",
    "중간 점이 아니라 변을 셉니다.|Count edges.",
    "A→B→C→D이므로 세 층입니다.|A→B→C→D takes three layers."
   ],
   [
    "연결된 세 변전소의 수요 4, 6, 11 MW를 같은 비중으로 평균 내어 이웃 특징으로 씁니다. 그 값은?|Three neighboring substations report loads of 4, 6 and 11 MW. Find their equally weighted mean as a neighborhood feature.",
    7,
    "MW",
    "세 값을 더해 3으로 나눕니다.|Divide the sum by three.",
    "21/3 = 7 MW입니다. 합계 수요는 21 MW입니다.|21/3 = 7 MW. The total load is 21 MW."
   ]
  ],
  [
   "차수가 다른 점의 균형|Balancing degrees",
   "무방향 그래프의 GCN에서는 자기 연결을 추가한 차수 d로 양 끝을 함께 정규화할 수 있습니다. 가중치 1인 변의 계수는 1/√(dᵢdⱼ)입니다.|In an undirected GCN, count self-loops in the degrees d. Symmetric normalization scales a unit edge by 1/√(dᵢdⱼ).",
   [
    "양 끝의 자기 연결 포함 차수가 2와 8입니다. 정규화한 변의 계수는?|Endpoint degrees including self-loops are 2 and 8. What is the normalized coefficient?",
    0.25,
    "",
    "두 차수의 곱은 16입니다.|The product is 16.",
    "1/√16 = 1/4 = 0.25입니다.|1/√16 = 1/4 = 0.25."
   ],
   [
    "전력망 그래프의 두 점은 자기 연결 포함 차수가 각각 4, 9입니다. 이웃 특징 18을 보내면 정규화 후 이 변의 기여는? 학습 가중치는 1입니다.|Two grid nodes have degrees 4 and 9 including self-loops. With learned weight 1, how much does a neighbor feature of 18 contribute along this edge?",
    3,
    "",
    "√36으로 나눕니다.|Divide by √36.",
    "18/6 = 3입니다. 실제 송전량은 전기 법칙으로 따로 구합니다.|18/6 = 3. Physical power transfer requires a separate circuit model."
   ]
  ],
  [
   "이웃별 주목도|Attention over neighbors",
   "GAT는 이웃마다 점수를 매긴 뒤 지수로 바꾸고 합이 1이 되게 나눕니다. 이웃 하나의 점수가 바뀌면 나머지의 비중도 달라집니다.|GAT exponentiates neighbor scores and divides by their sum. Changing one score can shift the weight of every neighbor.",
   [
    "지수로 바꾼 점수가 1, 2, 5라면 세 번째 이웃의 비중은 몇 %인가요?|Exponentiated scores are 1, 2 and 5. What percent weight goes to the third neighbor?",
    62.5,
    "%",
    "합은 8입니다.|The total is 8.",
    "5/8×100 = 62.5%입니다.|5/8×100 = 62.5%."
   ],
   [
    "인근 풍력 단지 출력이 6, 14 MW이고 학습한 비중이 각각 0.75, 0.25입니다. 가중 평균은?|Nearby wind farms produce 6 and 14 MW with learned weights 0.75 and 0.25. What is the weighted mean?",
    8,
    "MW",
    "각 출력에 해당 비중을 곱해 더합니다.|Multiply each output by its weight and add.",
    "4.5+3.5 = 8 MW입니다. 비중은 인과관계의 증거가 아닙니다.|4.5+3.5 = 8 MW. Weights alone do not establish causation."
   ]
  ],
  [
   "서로 다른 관점 이어 붙이기|Concatenating attention heads",
   "각 헤드는 서로 다른 투영으로 질문과 열쇠, 값을 만듭니다. 헤드 결과를 나란히 이어 붙이고 출력 행렬을 곱해 정보를 섞습니다.|Each head learns projections for queries, keys and values. Concatenate head outputs side by side, then mix them with an output matrix.",
   [
    "헤드 6개가 각각 길이 16인 벡터를 냅니다. 출력 행렬을 적용하기 전 길이는?|Six heads each return a vector of length 16. What is the concatenated length before output projection?",
    96,
    "",
    "길이를 더합니다.|Add the lengths.",
    "6×16 = 96입니다.|6×16 = 96."
   ],
   [
    "부하 예측기의 두 헤드가 각각 특징 2와 5를 냅니다. 출력층이 P=(3h₁+4h₂) kW일 때 예측은?|Two load forecasting heads give features 2 and 5. What is the prediction for P=(3h₁+4h₂) kW?",
    26,
    "kW",
    "각 헤드에 다른 가중치를 씁니다.|Use different weights on the heads.",
    "3×2+4×5 = 26 kW입니다.|3×2+4×5 = 26 kW."
   ]
  ],
  [
   "패치 크기와 계산량|Patch size and computation",
   "ViT는 영상을 패치로 잘라 벡터로 바꿉니다. 패치 한 변을 절반으로 줄이면 패치가 네 배, 패치 쌍의 수는 열여섯 배입니다. 여기서는 특수 토큰을 뺍니다.|ViT converts image patches into vectors. Halving patch side length quadruples the patch count and multiplies ordered patch pairs by sixteen. Ignore special tokens here.",
   [
    "32×32 영상을 겹치지 않는 8×8 패치로 나누면 한 헤드의 패치 간 점수표에는 자신을 포함해 몇 칸이 생길까요?|Split a 32×32 image into disjoint 8×8 patches. How many entries are in one head’s patch score matrix, including the diagonal?",
    256,
    "",
    "토큰 수를 제곱합니다.|Square the token count.",
    "4×4 = 16개 토큰에서 16² = 256칸입니다.|4×4 = 16 tokens give 16² = 256 entries."
   ],
   [
    "64×32 태양광 패널 열영상을 8×8과 4×4 크기로 각각 겹치지 않게 나눕니다. 작은 패치를 쓰면 토큰이 몇 개 더 필요한가요?|Split a 64×32 thermal image of a solar panel into disjoint 8×8 or 4×4 patches. How many extra tokens do the smaller patches need?",
    96,
    "",
    "각 크기에서 가로와 세로 개수를 곱해요.|Multiply the counts along each axis.",
    "16×8−8×4 = 128−32 = 96개입니다.|16×8−8×4 = 128−32 = 96 tokens."
   ]
  ],
  [
   "순서 정보를 더하는 이유|Why encode position?",
   "위치 표시나 마스크가 없는 자기 주의에서는 입력 순서를 바꾸면 출력도 같은 방식으로 바뀝니다. 시간의 순서와 간격을 알려 주려면 시각을 벡터로 표현할 수 있습니다.|Self-attention without position information or a mask permutes its outputs when inputs are permuted. Time vectors can convey order and spacing.",
   [
    "위치 벡터 (0.5, −1)을 입력 (2, 3)에 더합니다. 바뀐 벡터의 두 성분 합은?|Add position vector (0.5, −1) to input (2, 3). What is the sum of the two resulting components?",
    4.5,
    "",
    "같은 자리끼리 더합니다.|Add matching entries.",
    "(2.5, 2)의 합은 4.5입니다.|The sum of (2.5, 2) is 4.5."
   ],
   [
    "하루 주기를 원 위 각도 360°로 나타냅니다. 23시에서 다음 날 2시까지 시간 진행 방향으로 몇 도 이동할까요?|Encode a 24-hour cycle as 360°. How many degrees forward from 23:00 to 02:00 the next day?",
    45,
    "°",
    "자정을 넘어 세 시간이 흐릅니다.|It is three hours across midnight.",
    "한 시간에 15°씩 3×15° = 45°입니다.|At 15° per hour the shift is 3×15° = 45°."
   ]
  ],
  [
   "가린 자리에서만 채점하기|Scoring masked positions",
   "BERT 방식의 학습에서는 양쪽 문맥을 읽어 선택된 토큰을 복원합니다. 이 예시는 선택한 자리를 모두 가리고 그 자리에서만 정확도를 잽니다.|BERT-style learning predicts selected tokens from both sides. Here we mask every selected position and score only those positions.",
   [
    "토큰 40개에서 8개를 가려 6개를 맞혔습니다. 가린 자리의 정확도는 몇 %인가요?|Six of eight masked tokens in a sequence of forty are correct. What percentage accuracy is obtained on the masked positions?",
    75,
    "%",
    "분모는 선택된 자리 수입니다.|Divide by the selected count.",
    "6/8×100 = 75%입니다.|6/8×100 = 75%."
   ],
   [
    "발전량을 구간 번호로 바꾼 48칸 기록에서 25%를 가립니다. 네 칸을 틀리면 맞힌 가림 토큰 수는?|A 48-slot generation log is encoded as bin labels. Mask 25% of the slots. If four predictions are wrong, how many masked tokens are correct?",
    8,
    "",
    "먼저 가린 칸 수를 구합니다.|Count the masks first.",
    "48×0.25−4 = 8개입니다. 양쪽을 보므로 미래 예측과는 조건이 다릅니다.|48×0.25−4 = 8. Both sides are available here, unlike in forecasting."
   ]
  ],
  [
   "다음 토큰의 후보 줄이기|Restricting the next token",
   "GPT 계열은 앞선 문맥으로 다음 토큰의 확률을 구합니다. 상위 k개만 남겨 뽑을 때는 남은 확률을 그 합으로 나누어 다시 1로 맞춥니다.|GPT models condition next-token probabilities on earlier context. Top-k sampling keeps k candidates and divides their probabilities by the retained sum.",
   [
    "확률이 0.5, 0.3, 0.2입니다. 상위 두 후보만 남길 때 가장 큰 후보의 새 확률은 몇 %인가요?|Probabilities are 0.5, 0.3 and 0.2. With top two sampling, what percentage probability does the leading token now have?",
    62.5,
    "%",
    "남은 확률의 합은 0.8입니다.|Retained mass is 0.8.",
    "0.5/0.8 = 0.625이므로 62.5%입니다.|0.5/0.8 = 0.625 or 62.5%."
   ],
   [
    "계량기 보고서에서 단위 토큰 kW, kWh, V의 확률은 0.45, 0.35, 0.20입니다. 상위 둘로 제한하면 kWh가 나올 확률은 몇 %인가요?|In a meter report the tokens kW, kWh and V have probabilities 0.45, 0.35 and 0.20. What percent probability does kWh get after top two filtering?",
    43.75,
    "%",
    "0.35를 두 확률의 합으로 나눕니다.|Divide 0.35 by the sum of the top two.",
    "0.35/0.8 = 43.75%입니다. 단위가 맞는지는 전력과 전력량 중 무엇을 썼는지 따져야 합니다.|0.35/0.8 = 43.75%. Check the physical quantity to decide whether power or energy units are correct."
   ]
  ]
 ]
};
