"""인공신경망 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
import math


# 퍼셉트론의 가중치와 문턱    s = x − y − 4,  a = 1 if s ≥ 0 else 0
# x = 수요 x   [0, 12] kW   간격 0.5
# y = 발전 y   [0, 6] kW   간격 1
# 반환값 순서  여유값 s kW, 판정 a, 순수요 kW
def lab1(x, y):
    s=x-y-4
    return s,int(s>=0),x-y


# 활성화 함수와 포화    S = 1/(1 + exp(−z)),  R = max(0,z)
# x = 전압 편차 x   [-8, 8] mV   간격 0.5
# y = 기준 눈금 b   [1, 4] mV   간격 1
# 반환값 순서  시그모이드 S, 렐루 R, 기울기 dS/dz
def lab2(x, y):
    z=x/y
    s=1/(1+math.exp(-z))
    return s,max(0,z),s*(1-s)


# MLP와 XOR의 두 경계    s = x + y,  a = H(s − 0.5) − H(s − 1.5)
# x = 첫 신호 x   [0, 1]    간격 0.1
# y = 둘째 신호 y   [0, 1]    간격 1
# 반환값 순서  불일치 a, 아래 문턱, 위 문턱
def lab3(x, y):
    a=int(x+y>=0.5)
    b=int(x+y>=1.5)
    return a-b,a,b


# 역전파와 연쇄법칙    h = max(0, wx),  p = 2h,  L = (p−6)²/2
# x = 첫 가중치 w   [-1, 3]    간격 0.25
# y = 입력 x   [1, 4]    간격 1
# 반환값 순서  손실 기울기, 예측 p, 손실 L
def lab4(x, y):
    w,signal=x,y
    p=2*max(0,w*signal)
    g=(p-6)*2*signal if w*signal>0 else 0
    return g,p,(p-6)**2/2


# 경사하강법과 모멘텀    v′ = βv + (w−4),  w′ = w − ηv′
# x = 학습률 η   [0, 2]    간격 0.1
# y = 기억 비율 β   [0, 0.9]    간격 0.1
# 반환값 순서  두 번째 가중치, 첫 가중치, 두 번째 손실
def lab5(x, y):
    w=4*x
    v=-4*y+w-4
    u=w-x*v
    return u,w,(u-4)**2/2


# CNN의 필터와 최대 풀링    a = x − 2,  b = y − x,  m = max(0,a,b)
# x = 가운데 상승 x   [0, 10] K   간격 1
# y = 오른쪽 상승 y   [2, 10] K   간격 1
# 반환값 순서  최대 반응 m K, 첫 차이 a K, 둘째 차이 b K
def lab6(x, y):
    a=x-2
    b=y-x
    return max(0,a,b),a,b


# LeNet-5의 평균 풀링    m = kΔ / 4
# x = 온도 상승 Δ   [0, 16] K   간격 1
# y = 고온 칸 k   [1, 4]    간격 1
# 반환값 순서  평균 상승 K, 최대 상승 K
def lab7(x, y):
    return x*y/4,x


# AlexNet의 겹치는 최대 풀링    S = max(2, x) + max(x, y)
# x = 공유 반응 x   [0, 8]    간격 1
# y = 오른쪽 반응 y   [0, 6]    간격 1
# 반환값 순서  출력의 합 S, 왼쪽 최대, 오른쪽 최대
def lab8(x, y):
    a=max(2,x)
    b=max(x,y)
    return a+b,a,b


# ZFNet의 첫 필터와 보폭    n = ⌊(31 − k)/s⌋ + 1
# x = 필터 폭 k   [3, 11] px   간격 2
# y = 보폭 s   [1, 4] px   간격 1
# 반환값 순서  한 변 n, 전체 위치, 끝의 여백 px
def lab9(x, y):
    n=(31-x)//y+1
    return n,n*n,31-x-(n-1)*y


# VGGNet의 작은 필터 쌓기    r = 1 + 2L,  W = 9LC²
# x = 층 수 L   [1, 5]    간격 1
# y = 채널 C   [1, 6]    간격 1
# 반환값 순서  쌓은 가중치, 수용 폭 r px, 단일층 가중치
def lab10(x, y):
    r=1+2*x
    return 9*x*y*y,r,r*r*y*y


# GoogLeNet과 Inception의 병렬 경로    W = 8d + 9dm,  C = m + 6
# x = 중간 채널 d   [1, 8]    간격 1
# y = 경로 출력 m   [1, 6]    간격 1
# 반환값 순서  경로 가중치 W, 직결 대비 가중치 절감, 결합 채널 C
def lab11(x, y):
    w=x*(8+9*y)
    return w,72*y-w,y+6


# ResNet의 잔차와 기울기    z = x + ax,  dz/dx = 1 + a
# x = 기준 출력 x   [0, 8] kW   간격 1
# y = 보정 계수 a   [-1, 1]    간격 0.25
# 반환값 순서  보정 후 z kW, 보정량 kW, 기울기
def lab12(x, y):
    return x+x*y,x*y,1+y


# DenseNet의 특징 재사용    Cₗ = 8 + ℓk
# x = 층 수 ℓ   [1, 8]    간격 1
# y = 성장률 k   [1, 8]    간격 1
# 반환값 순서  출력 채널, 저장할 값, 출력 크기 B
def lab13(x, y):
    c=8+x*y
    return c,64*c,128*c


# Xception의 채널 혼합과 공간 차분    u = 2 − x,  v = 5 − y,  z = v − u
# x = 왼쪽 주변 x   [0, 6] K   간격 1
# y = 오른쪽 주변 y   [0, 6] K   간격 1
# 반환값 순서  보정된 차 z K, 왼쪽 혼합 u K, 오른쪽 혼합 v K
def lab14(x, y):
    u=2-x
    v=5-y
    return v-u,u,v


# EfficientNet의 복합 확장    R = (1.28 × 1.25² × γ²)ᵖ = (2γ²)ᵖ
# x = 단계 p   [0, 4]    간격 1
# y = 한 변 배율 γ   [1, 1.3]    간격 0.05
# 반환값 순서  연산량 배율 R, 면적 배율, 깊이 배율
def lab15(x, y):
    area=y**(2*x)
    return 2**x*area,area,1.28**x


# MobileNet의 채널별 합성곱    M = 9c + cm,  D = 9cm
# x = 출력 채널 m   [1, 12]    간격 1
# y = 입력 채널 c   [1, 8]    간격 1
# 반환값 순서  분리형 M, 일반형 D, 절약한 곱셈
def lab16(x, y):
    m=9*y+x*y
    d=9*x*y
    return m,d,d-m


# U-Net의 건너뛰기 연결과 분할    s₂ = 1 + x,  s₃ = 3 − y,  g = s₂ − s₃
# x = 둘째 보강 x   [0, 4]    간격 1
# y = 셋째 억제 y   [0, 4]    간격 1
# 반환값 순서  중앙 점수 차 g, 둘째 점수, 셋째 점수
def lab17(x, y):
    a=1+x
    b=3-y
    return a-b,a,b


# ConvNeXt의 층 정규화    z = (x − μ) / √(v + 10⁻⁶)
# x = 첫 반응 x   [0, 10]    간격 1
# y = 둘째 반응 y   [0, 6]    간격 1
# 반환값 순서  첫 정규값 z, 평균 μ, 분산 v
def lab18(x, y):
    m=(x+2*y+2)/3
    v=((x-m)**2+(y-m)**2+(y+2-m)**2)/3
    return (x-m)/math.sqrt(v+1e-6),m,v


# EfficientNetV2의 Fused-MBConv    F = 10tc²,  M = tc(2c + 9)
# x = 입력 채널 c   [1, 10]    간격 1
# y = 확장 배율 t   [2, 4]    간격 1
# 반환값 순서  결합형 F, 분리형 M, 곱셈 수 비
def lab19(x, y):
    f=10*y*x*x
    m=y*x*(2*x+9)
    return f,m,f/m


# InternImage의 움직이는 표본점    T(δ) = (1 − δ)·2 + δb
# x = 이동량 δ   [0, 1] px   간격 0.05
# y = 오른쪽 상승 b   [2, 14] K   간격 1
# 반환값 순서  표본 T K, 왼쪽 기여 K, 오른쪽 기여 K
def lab20(x, y):
    a=2*(1-x)
    b=x*y
    return a+b,a,b


# Hybrid Models의 합성곱과 셀프 어텐션    w = 2ˣ/(1 + 2ˣ),  z = (1 − w)y + 8w
# x = 점수 배수 x   [-3, 3]    간격 0.5
# y = 가까운 상승 y   [0, 6] K   간격 1
# 반환값 순서  혼합값 z K, 먼 쪽 비중, 가까운 비중
def lab21(x, y):
    w=2**x/(1+2**x)
    return (1-w)*y+8*w,w,1-w


# CoAtNet의 상대 위치 공유    B = (2w − 1)(2h − 1),  P = (wh)²
# x = 가로 w   [2, 8]    간격 1
# y = 세로 h   [2, 8]    간격 1
# 반환값 순서  보정 표 B, 점수 수 P, 위치 수
def lab22(x, y):
    n=x*y
    return (2*x-1)*(2*y-1),n*n,n


# MobileViT의 패치 펼치기와 복원    i = 4p + q
# x = 열 x   [0, 7]    간격 1
# y = 행 y   [0, 7]    간격 1
# 반환값 순서  펼친 번호 i, 패치 번호 p, 내부 번호 q
def lab23(x, y):
    p=4*(y//2)+x//2
    q=2*(y%2)+x%2
    return 4*p+q,p,q


# YOLO의 검출 상자와 IoU    I = 4 max(0, w − d),  IoU = I/(8w − I)
# x = 가로 이동 d   [0, 10] px   간격 1
# y = 상자 폭 w   [2, 8] px   간격 1
# 반환값 순서  겹침 비율, 교집합 px², 합집합 px²
def lab24(x, y):
    i=4*max(0,y-x)
    u=8*y-i
    return i/u,i,u


# RNN의 기억    h(t) = tanh(a h(t−1) + x(t))
# x = 경과 단계   [0, 12]    간격 1
# y = 기억 가중치 a   [0.25, 1.25]    간격 0.25
# 반환값 순서  은닉 상태, 선형 비교
def lab25(x, y):
    h=1
    for _ in range(x):
        h=math.tanh(y*h)
    return h,y**x


# LSTM의 망각 게이트    c(t) = f c(t−1),  h(t) = 0.8 tanh(c(t))
# x = 경과 단계   [0, 16]    간격 1
# y = 보존율 f   [0.1, 1]    간격 0.1
# 반환값 순서  셀 기억, 은닉 상태
def lab26(x, y):
    return y**x,.8*math.tanh(y**x)


# GRU의 상태 혼합    h = z h₀ + (1 − z) g
# x = 이전 비중 z   [0, 1]    간격 0.1
# y = 후보 g   [-1, 1]    간격 0.2
# 반환값 순서  다음 상태, 이전 기여, 후보 기여
def lab27(x, y):
    return .8*x+(1-x)*y,.8*x,(1-x)*y


# 양방향 순환망    f = tanh(0.5a),   b = tanh(0.5x)
# x = 미래 상태 x   [-1, 1]    간격 0.1
# y = 과거 상태 a   [-1, 1]    간격 0.1
# 반환값 순서  양방향 평균, 정방향, 역방향
def lab28(x, y):
    f=math.tanh(.5*y)
    b=math.tanh(.5*x)
    return (f+b)/2,f,b


# 오토인코더의 병목    z = (x + y)/2,   MSE = (x − y)²/4
# x = 센서 x   [15, 45] °C   간격 1
# y = 센서 y   [20, 40] °C   간격 2
# 반환값 순서  평균제곱오차 K², 복원 온도 °C
def lab29(x, y):
    return (x-y)**2/4,(x+y)/2


# VAE와 잠재 표본    z = 1 + sε,   P = 20 + 2z
# x = 잡음 ε   [-3, 3]    간격 0.25
# y = 표준편차 s   [0.25, 2]    간격 0.25
# 반환값 순서  생성 출력 kW, 코드 z, 출력 표준편차 kW
def lab30(x, y):
    return 22+2*y*x,1+y*x,2*y


# GAN의 생성자와 판별자    L(G) = −ln d,   L(D,fake) = −ln(1 − d)
# x = 진짜 점수 d   [0.05, 0.95]    간격 0.05
# 반환값 순서  생성자 손실, 가짜 판별 손실
def lab31(x):
    return -math.log(x),-math.log(1-x)


# 확산 모델의 잡음 예측    x(t) = a x₀ + bε,   b = √(1 − a²)
# x = 잡음 예측 e   [0, 2]    간격 0.1
# y = 신호 계수 a   [0.2, 1]    간격 0.1
# 반환값 순서  복원값, 관측값, 절대오차
def lab32(x, y):
    b=math.sqrt(1-y*y)
    z=2+b*(1-x)/y
    return z,2*y+b,abs(z-2)


# GNN의 이웃 메시지    h = (1 − a)6 + a(x + 4)/2
# x = 이웃 수요 x   [0, 16] kW   간격 1
# y = 이웃 비중 a   [0, 1]    간격 0.1
# 반환값 순서  새 특성 kW, 이웃 평균 kW
def lab33(x, y):
    return (1-y)*6+y*(x+4)/2,(x+4)/2


# GCN과 연결 수 보정    m = x / √(4d)
# x = 송신 차수 d   [2, 16]    간격 1
# y = 센서 특성 x   [2, 16]    간격 2
# 반환값 순서  받은 메시지, 연결 계수
def lab34(x, y):
    return y/math.sqrt(4*x),1/math.sqrt(4*x)


# GAT와 이웃 선택    a = 1/(1 + exp(−x)),   h = 8a + 2(1−a)
# x = 점수 차 x   [-4, 4]    간격 0.25
# 반환값 순서  혼합 특성, 첫 비중 %
def lab35(x):
    a=1/(1+math.exp(-x))
    return 2+6*a,100*a


# 자기어텐션과 두 헤드    w = exp(qk₁) / (exp(qk₁) + exp(qk₂))
# x = 질의 q   [-3, 3]    간격 0.25
# 반환값 순서  첫 헤드, 둘째 헤드, 첫 비중 %
def lab36(x):
    w=1/(1+math.exp(-2*x))
    return 6-4*w,2+4*w,100*w


# ViT와 영상 패치    N = (S / 2ᵏ)²,   pairs = N²
# x = 패치 지수 k   [1, 5]    간격 1
# y = 영상 크기 S   [32, 96] px   간격 32
# 반환값 순서  패치 수, 패치 한 변 px, 비교 쌍
def lab37(x, y):
    n=(y//(2**x))**2
    return n,2**x,n*n


# Transformer와 위치    Δθ = 2π Δt/P,   score = cos Δθ
# x = 시간차   [0, 48] h   간격 1
# y = 주기   [6, 24] h   간격 6
# 반환값 순서  위치 내적, 각도차 °
def lab38(x, y):
    return math.cos(2*math.pi*x/y),360*x/y


# BERT의 가려진 토큰    p = 1 / (1 + exp(−(l + r)))
# x = 오른쪽 단서 r   [-4, 4]    간격 0.25
# y = 왼쪽 단서 l   [-3, 3]    간격 1
# 반환값 순서  충전 %, 방전 %
def lab39(x, y):
    p=100/(1+math.exp(-x-y))
    return p,100-p


# LLM과 GPT의 다음 토큰    p = 1/(1 + exp(−d/T))
# x = 온도 T   [0.25, 3]    간격 0.25
# y = 점수 차 d   [-3, 3]    간격 0.5
# 반환값 순서  첫 후보 확률 %, 둘째 후보 %
def lab40(x, y):
    p=100/(1+math.exp(-y/x))
    return p,100-p


if __name__ == "__main__":
    print('1. 퍼셉트론의 가중치와 문턱')
    print('같은 시각의 건물 수요에서 지붕 태양광 발전을 뺀다. 순수요가 4 kW 이상이면 관리 화면에 알림을 띄운다.')
    print('발전이 2 kW일 때 수요가 5 kW에서 6 kW로 오르면 판정은 어떻게 달라지는가?')
    for x, y in [(5, 2), (6, 2)]:
        print(f'  수요 x = {x} kW · 발전 y = {y} kW')
        for name, value in zip(['여유값 s kW', '판정 a', '순수요 kW'], lab1(x, y)):
            print(f"    {name} = {value:.8g}")
    print('2. 활성화 함수와 포화')
    print('전지 전압에서 기준 전압을 뺀 편차를 점수로 표시한다. 눈금은 2 mV이고 시그모이드 점수가 0.95 이상이면 살펴본다.')
    print('편차가 0 mV에서 8 mV로 커지면 검토 여부와 두 함수의 출력은 어떻게 바뀌는가?')
    for x, y in [(0, 2), (8, 2)]:
        print(f'  전압 편차 x = {x} mV · 기준 눈금 b = {y} mV')
        for name, value in zip(['시그모이드 S', '렐루 R', '기울기 dS/dz'], lab2(x, y)):
            print(f"    {name} = {value:.8g}")
    print('3. MLP와 XOR의 두 경계')
    print('두 상태 표시기가 운전 중이면 1, 정지 상태면 0을 보낸다. 둘의 불일치를 찾아 기록한다. 중간 입력은 문턱을 살피기 위한 시험값이다.')
    print('첫 표시기가 1일 때 둘째가 0에서 1이 되면 어떤 은닉값 때문에 기록이 달라지는가?')
    for x, y in [(1, 0), (1, 1)]:
        print(f'  첫 신호 x = {x} · 둘째 신호 y = {y}')
        for name, value in zip(['불일치 a', '아래 문턱', '위 문턱'], lab3(x, y)):
            print(f"    {name} = {value:.8g}")
    print('4. 역전파와 연쇄법칙')
    print('입력은 기준 전력 2 kW에서 얻은 수치 2다. 별도로 측정한 목표 전력은 6 kW다. 예측값에 1 kW를 곱해 전력으로 읽는다.')
    print('가중치 1과 2에서 손실이 같아도 보정 방향은 왜 다른가?')
    for x, y in [(1, 2), (2, 2)]:
        print(f'  첫 가중치 w = {x} · 입력 x = {y}')
        for name, value in zip(['손실 기울기', '예측 p', '손실 L'], lab4(x, y)):
            print(f"    {name} = {value:.8g}")
    print('5. 경사하강법과 모멘텀')
    print('한 운전 조건에서 펌프 전력은 4 kW다. 가중치에 1 kW를 곱한 상수 예측을 이 표본으로 두 번 갱신한다.')
    print('학습률 0.5에서 기억 비율을 0에서 0.5로 바꾸면 두 번째 예측은 어떻게 달라지는가?')
    for x, y in [(0.5, 0), (0.5, 0.5)]:
        print(f'  학습률 η = {x} · 기억 비율 β = {y}')
        for name, value in zip(['두 번째 가중치', '첫 가중치', '두 번째 손실'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. CNN의 필터와 최대 풀링')
    print('일정 간격의 세 화소를 읽는다. 기준보다 왼쪽은 2 K, 오른쪽은 8 K 높다. 이웃한 상승 차가 오른쪽으로 5 K 이상이면 경계를 표시한다.')
    print('가운데 상승을 2 K에서 5 K로 올리면 양 끝의 차와 최대 반응은 어떻게 달라지는가?')
    for x, y in [(2, 8), (5, 8)]:
        print(f'  가운데 상승 x = {x} K · 오른쪽 상승 y = {y} K')
        for name, value in zip(['최대 반응 m K', '첫 차이 a K', '둘째 차이 b K'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. LeNet-5의 평균 풀링')
    print('열화상 네 칸은 같은 면적이다. 평균 상승이 5 K 이상인 창을 검사 후보로 삼는다고 가정한다.')
    print('8 K 상승한 칸이 하나에서 셋으로 늘면 검사 대상과 최대 상승은 어떻게 바뀌는가?')
    for x, y in [(8, 1), (8, 3)]:
        print(f'  온도 상승 Δ = {x} K · 고온 칸 k = {y}')
        for name, value in zip(['평균 상승 K', '최대 상승 K'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. AlexNet의 겹치는 최대 풀링')
    print('날개 사진에서 얻은 가상의 무차원 균열 반응이다. 출력이 5 이상인 창마다 표시를 하나 찍는다.')
    print('y를 4로 두고 x를 3에서 6으로 올리면 표시 수와 S는 어떻게 달라지는가?')
    for x, y in [(3, 4), (6, 4)]:
        print(f'  공유 반응 x = {x} · 오른쪽 반응 y = {y}')
        for name, value in zip(['출력의 합 S', '왼쪽 최대', '오른쪽 최대'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
    print('9. ZFNet의 첫 필터와 보폭')
    print('표면 영상 한 화소가 1 mm에 해당한다. 작은 흠집을 찾기 전에 두 가지 첫 층의 표본 간격을 비교한다.')
    print('폭과 보폭을 (11, 4)에서 (7, 2)로 바꾸면 중심 간 거리와 위치 수는 어떻게 변하는가?')
    for x, y in [(11, 4), (7, 2)]:
        print(f'  필터 폭 k = {x} px · 보폭 s = {y} px')
        for name, value in zip(['한 변 n', '전체 위치', '끝의 여백 px'], lab9(x, y)):
            print(f"    {name} = {value:.8g}")
    print('10. VGGNet의 작은 필터 쌓기')
    print('한 화소의 폭이 2 mm인 전극 영상에서 폭 14 mm의 무늬가 한 출력의 수용 영역에 들어가는지 본다. 중심은 정렬되어 있다.')
    print('채널 넷에서 두 층을 세 층으로 늘리면 폭이 충분한가? 가중치는 몇 개 더 드는가?')
    for x, y in [(2, 4), (3, 4)]:
        print(f'  층 수 L = {x} · 채널 C = {y}')
        for name, value in zip(['쌓은 가중치', '수용 폭 r px', '단일층 가중치'], lab10(x, y)):
            print(f"    {name} = {value:.8g}")
    print('11. GoogLeNet과 Inception의 병렬 경로')
    print('열배관 영상에서 국소 누설과 넓은 단열 손상을 함께 살핀다. 해당 경로의 가중치 하나를 2바이트로 저장한다.')
    print('m을 4로 고정하고 d를 6에서 2로 줄이면 몇 바이트를 아끼고 결합 채널은 몇 개인가?')
    for x, y in [(6, 4), (2, 4)]:
        print(f'  중간 채널 d = {x} · 경로 출력 m = {y}')
        for name, value in zip(['경로 가중치 W', '직결 대비 가중치 절감', '결합 채널 C'], lab11(x, y)):
            print(f"    {name} = {value:.8g}")
    print('12. ResNet의 잔차와 기울기')
    print('기준 예측에 비례 보정을 더한다. 별도로 측정한 실제 출력은 6 kW다. 한 시점의 절대 오차로 두 후보를 비교한다.')
    print('예측 4 kW에서 계수 0과 0.5의 오차와 입력 민감도는 각각 얼마인가?')
    for x, y in [(4, 0), (4, 0.5)]:
        print(f'  기준 출력 x = {x} kW · 보정 계수 a = {y}')
        for name, value in zip(['보정 후 z kW', '보정량 kW', '기울기'], lab12(x, y)):
            print(f"    {name} = {value:.8g}")
    print('13. DenseNet의 특징 재사용')
    print('미세 균열을 찾는 카메라에서 마지막 블록 출력을 담을 공간이 3072바이트다. 숫자 하나는 2바이트다.')
    print('성장률이 4일 때 세 층과 다섯 층의 출력은 각각 버퍼에 들어갈까?')
    for x, y in [(3, 4), (5, 4)]:
        print(f'  층 수 ℓ = {x} · 성장률 k = {y}')
        for name, value in zip(['출력 채널', '저장할 값', '출력 크기 B'], lab13(x, y)):
            print(f"    {name} = {value:.8g}")
    print('14. Xception의 채널 혼합과 공간 차분')
    print('공통 기준에 대한 배관 표면 상승은 왼쪽 2 K, 오른쪽 5 K다. 두 번째 채널에는 주변 온도 상승을 쓴다.')
    print('왼쪽 주변 상승이 1 K일 때 오른쪽 주변 상승을 2 K에서 4 K로 높이면 보정 차는?')
    for x, y in [(1, 2), (1, 4)]:
        print(f'  왼쪽 주변 x = {x} K · 오른쪽 주변 y = {y} K')
        for name, value in zip(['보정된 차 z K', '왼쪽 혼합 u K', '오른쪽 혼합 v K'], lab14(x, y)):
            print(f"    {name} = {value:.8g}")
    print('15. EfficientNet의 복합 확장')
    print('기준 설계는 영상 한 장에 곱셈과 누산을 1억 번 수행한다. 장당 예산을 3억 번으로 둔다. 출력은 영상마다 결함 점수 하나다.')
    print('한 단계 확장에서 한 변 배율 1.1과 1.25 중 어떤 설계가 예산 안에 드는가?')
    for x, y in [(1, 1.1), (1, 1.25)]:
        print(f'  단계 p = {x} · 한 변 배율 γ = {y}')
        for name, value in zip(['연산량 배율 R', '면적 배율', '깊이 배율'], lab15(x, y)):
            print(f"    {name} = {value:.8g}")
    print('16. MobileNet의 채널별 합성곱')
    print('드론의 10×10×4 특징 맵을 같은 공간 크기의 m채널로 바꾼다. 가장자리는 영으로 채우며 채운 곳의 곱셈도 센다.')
    print('출력을 4채널에서 8채널로 늘릴 때 분리형의 전체 곱셈 수와 일반형 대비 절감량은?')
    for x, y in [(4, 4), (8, 4)]:
        print(f'  출력 채널 m = {x} · 입력 채널 c = {y}')
        for name, value in zip(['분리형 M', '일반형 D', '절약한 곱셈'], lab16(x, y)):
            print(f"    {name} = {value:.8g}")
    print('17. U-Net의 건너뛰기 연결과 분할')
    print('같은 면적의 네 화소 중 둘째와 넷째만 오염되었다. 양성은 오염을 뜻한다. 정답과 어긋난 화소 수로 분할을 평가한다.')
    print('보강과 억제를 모두 0에서 2로 바꾸면 양성 수와 틀린 화소 수는 어떻게 되는가?')
    for x, y in [(0, 0), (2, 2)]:
        print(f'  둘째 보강 x = {x} · 셋째 억제 y = {y}')
        for name, value in zip(['중앙 점수 차 g', '둘째 점수', '셋째 점수'], lab17(x, y)):
            print(f"    {name} = {value:.8g}")
    print('18. ConvNeXt의 층 정규화')
    print('가상 열화상 채널은 온도 상승을 1 K로 나눈 무차원 값이다. 세 반응에 같은 값이 더해질 때 첫 정규값을 살핀다.')
    print('세 채널이 함께 2 K 더 오르면 [6, 2, 4]와 [8, 4, 6]의 평균과 첫 정규값은?')
    for x, y in [(6, 2), (8, 4)]:
        print(f'  첫 반응 x = {x} · 둘째 반응 y = {y}')
        for name, value in zip(['첫 정규값 z', '평균 μ', '분산 v'], lab18(x, y)):
            print(f"    {name} = {value:.8g}")
    print('19. EfficientNetV2의 Fused-MBConv')
    print('가상 장치의 유효 처리율은 결합형이 마이크로초당 곱셈 8회, 분리형은 4회다. 추가 대기 시간은 없다고 둔다.')
    print('확장 배율 2에서 채널을 2개에서 4개로 늘리면 어느 쪽이 한 위치를 더 빨리 계산하는가?')
    for x, y in [(2, 2), (4, 2)]:
        print(f'  입력 채널 c = {x} · 확장 배율 t = {y}')
        for name, value in zip(['결합형 F', '분리형 M', '곱셈 수 비'], lab19(x, y)):
            print(f"    {name} = {value:.8g}")
    print('20. InternImage의 움직이는 표본점')
    print('냉각관 열화상에서 인접한 두 화소의 상승은 2 K와 10 K다. 보간값이 6 K 이상이면 따뜻한 영역으로 표시한다.')
    print('이동량을 0.25 px에서 0.75 px로 바꾸면 표본값과 영역 표시는 어떻게 바뀌는가?')
    for x, y in [(0.25, 10), (0.75, 10)]:
        print(f'  이동량 δ = {x} px · 오른쪽 상승 b = {y} K')
        for name, value in zip(['표본 T K', '왼쪽 기여 K', '오른쪽 기여 K'], lab20(x, y)):
            print(f"    {name} = {value:.8g}")
    print('21. Hybrid Models의 합성곱과 셀프 어텐션')
    print('가까운 구역은 2 K, 먼 구역은 8 K 올랐다. 혼합 특징이 6 K 이상이면 가까운 구역을 재검사하는 가상 규칙을 쓴다.')
    print('x를 0에서 1로 바꾸면 가까운 구역의 재검사 여부가 바뀌는 이유는?')
    for x, y in [(0, 2), (1, 2)]:
        print(f'  점수 배수 x = {x} · 가까운 상승 y = {y} K')
        for name, value in zip(['혼합값 z K', '먼 쪽 비중', '가까운 비중'], lab21(x, y)):
            print(f"    {name} = {value:.8g}")
    print('22. CoAtNet의 상대 위치 공유')
    print('패널 묶음마다 특징 하나를 얻는다. 변위별 보정값은 2바이트로 저장한다. 비교할 두 지도의 세로는 세 줄로 같다.')
    print('가로를 네 칸에서 여섯 칸으로 늘리면 보정 표와 비교 점수는 각각 얼마나 늘어나는가?')
    for x, y in [(4, 3), (6, 3)]:
        print(f'  가로 w = {x} · 세로 h = {y}')
        for name, value in zip(['보정 표 B', '점수 수 P', '위치 수'], lab22(x, y)):
            print(f"    {name} = {value:.8g}")
    print('23. MobileViT의 패치 펼치기와 복원')
    print('전지 64개가 정사각형으로 놓여 있다. 각 칸이 전지 하나다. 장치에 보내는 번호는 패치 순서이고 정비 화면은 원래 좌표를 쓴다.')
    print('열점이 (1, 1)에서 (3, 1)로 옮겨 가면 번호는 어떻게 바뀌는가? 번호를 원래 행 순서로 읽으면 어디가 표시되는가?')
    for x, y in [(1, 1), (3, 1)]:
        print(f'  열 x = {x} · 행 y = {y}')
        for name, value in zip(['펼친 번호 i', '패치 번호 p', '내부 번호 q'], lab23(x, y)):
            print(f"    {name} = {value:.8g}")
    print('24. YOLO의 검출 상자와 IoU')
    print('폭 6 px인 손상 영역을 같은 크기의 상자로 찾는다. 종류는 맞고 후보도 하나다. 겹침 비율이 0.5 이상이면 위치가 맞는 것으로 센다.')
    print('가로 오차가 1 px에서 3 px로 커지면 두 상자의 일치 판정은 어떻게 달라지는가?')
    for x, y in [(1, 6), (3, 6)]:
        print(f'  가로 이동 d = {x} px · 상자 폭 w = {y} px')
        for name, value in zip(['겹침 비율', '교집합 px²', '합집합 px²'], lab24(x, y)):
            print(f"    {name} = {value:.8g}")
    print('25. RNN의 기억')
    print('진동이 한 번 감지된 뒤 새 신호가 없습니다. 한 단계는 1초입니다. 은닉 상태가 0.1 이상이면 사건을 화면에 남겨 둡니다.')
    print('a = 0.5에서 2초와 4초 뒤 표시를 비교하세요.')
    for x, y in [(2, 0.5), (4, 0.5)]:
        print(f'  경과 단계 = {x} · 기억 가중치 a = {y}')
        for name, value in zip(['은닉 상태', '선형 비교'], lab25(x, y)):
            print(f"    {name} = {value:.8g}")
    print('26. LSTM의 망각 게이트')
    print('저녁 피크를 셀에 1로 기록했습니다. 매시간 한 번 갱신하고 추가 쓰기는 없습니다.')
    print('세 시간 뒤 f = 0.5와 0.9에서 어느 셀이 절반 이상을 기억하나요?')
    for x, y in [(3, 0.5), (3, 0.9)]:
        print(f'  경과 단계 = {x} · 보존율 f = {y}')
        for name, value in zip(['셀 기억', '은닉 상태'], lab26(x, y)):
            print(f"    {name} = {value:.8g}")
    print('27. GRU의 상태 혼합')
    print('태양광 출력 추세를 양수면 증가, 음수면 감소라고 해석하는 모형입니다. 상승을 나타내던 0.8에 새 후보 −0.4가 들어옵니다.')
    print('z = 0.2와 0.8 중 어느 쪽에서 감소로 바뀌나요?')
    for x, y in [(0.2, -0.4), (0.8, -0.4)]:
        print(f'  이전 비중 z = {x} · 후보 g = {y}')
        for name, value in zip(['다음 상태', '이전 기여', '후보 기여'], lab27(x, y)):
            print(f"    {name} = {value:.8g}")
    print('28. 양방향 순환망')
    print('어제의 완성된 전력 기록에 한 칸이 비었습니다. 앞뒤 문맥을 사용한 무차원 출력의 부호와 크기를 비교합니다.')
    print('과거 상태 0.8에서 미래가 −0.8과 0.8일 때 평균은?')
    for x, y in [(-0.8, 0.8), (0.8, 0.8)]:
        print(f'  미래 상태 x = {x} · 과거 상태 a = {y}')
        for name, value in zip(['양방향 평균', '정방향', '역방향'], lab28(x, y)):
            print(f"    {name} = {value:.8g}")
    print('29. 오토인코더의 병목')
    print('센서 한 쌍의 복원 오차가 9 K²를 넘을 때 불균형을 표시하는 예시입니다.')
    print('y가 20 °C일 때 x를 24에서 28 °C로 바꾸면 표시가 켜지나요?')
    for x, y in [(24, 20), (28, 20)]:
        print(f'  센서 x = {x} °C · 센서 y = {y} °C')
        for name, value in zip(['평균제곱오차 K²', '복원 온도 °C'], lab29(x, y)):
            print(f"    {name} = {value:.8g}")
    print('30. VAE와 잠재 표본')
    print('같은 날씨 요약에서 가능한 출력을 만드는 모형입니다. 비교할 때 잡음은 1로 고정합니다.')
    print('s를 0.5에서 1.5로 바꾸면 표본과 평균은 어떻게 달라질까요?')
    for x, y in [(1, 0.5), (1, 1.5)]:
        print(f'  잡음 ε = {x} · 표준편차 s = {y}')
        for name, value in zip(['생성 출력 kW', '코드 z', '출력 표준편차 kW'], lab30(x, y)):
            print(f"    {name} = {value:.8g}")
    print('31. GAN의 생성자와 판별자')
    print('수요 파형 생성기가 만든 두 파형에 같은 판별기를 적용합니다. 손실이 작은 쪽이 각자의 목표에 가깝습니다.')
    print('점수가 0.2에서 0.8로 바뀌면 어느 쪽 손실이 감소하나요?')
    for x in [0.2, 0.8]:
        print(f'  진짜 점수 d = {x}')
        for name, value in zip(['생성자 손실', '가짜 판별 손실'], lab31(x)):
            print(f"    {name} = {value:.8g}")
    print('32. 확산 모델의 잡음 예측')
    print('열화상 한 칸의 정규화한 밝기는 2입니다. 신호 계수는 0.6, 잡음 계수는 0.8이며 실제로 더할 잡음 표본은 1입니다.')
    print('잡음을 0.7과 1로 예측하면 복원 오차는 얼마인가요?')
    for x, y in [(0.7, 0.6), (1, 0.6)]:
        print(f'  잡음 예측 e = {x} · 신호 계수 a = {y}')
        for name, value in zip(['복원값', '관측값', '절대오차'], lab32(x, y)):
            print(f"    {name} = {value:.8g}")
    print('33. GNN의 이웃 메시지')
    print('세 건물의 연결망에서 이웃 비중은 0.5입니다. 새 특성이 6.5 kW 이상인 건물은 다음 예측에서 따로 살핍니다.')
    print('x를 8에서 12 kW로 올리면 가운데 건물의 분류가 바뀔까요?')
    for x, y in [(8, 0.5), (12, 0.5)]:
        print(f'  이웃 수요 x = {x} kW · 이웃 비중 a = {y}')
        for name, value in zip(['새 특성 kW', '이웃 평균 kW'], lab33(x, y)):
            print(f"    {name} = {value:.8g}")
    print('34. GCN과 연결 수 보정')
    print('한 센서의 과부하 특성 점수를 8로 둡니다. 가까운 지점에 보내는 단일 메시지를 비교합니다.')
    print('송신 차수가 4와 16일 때 기여도는 몇 배 차이인가요?')
    for x, y in [(4, 8), (16, 8)]:
        print(f'  송신 차수 d = {x} · 센서 특성 x = {y}')
        for name, value in zip(['받은 메시지', '연결 계수'], lab34(x, y)):
            print(f"    {name} = {value:.8g}")
    print('35. GAT와 이웃 선택')
    print('인접한 두 풍력기의 진동 특성은 각각 8과 2입니다. 혼합 특성이 7을 넘으면 파형을 살펴봅니다.')
    print('점수 차를 0에서 2로 바꾸면 어떤 판단을 하나요?')
    for x in [0, 2]:
        print(f'  점수 차 x = {x}')
        for name, value in zip(['혼합 특성', '첫 비중 %'], lab35(x)):
            print(f"    {name} = {value:.8g}")
    print('36. 자기어텐션과 두 헤드')
    print('두 시간대의 전력 자료를 2와 6이라는 특성으로 변환했습니다. 같은 두 값을 다른 방식으로 읽는 헤드를 비교합니다.')
    print('q가 0일 때와 1일 때 두 출력의 차이의 절댓값을 각각 구하세요.')
    for x in [0, 1]:
        print(f'  질의 q = {x}')
        for name, value in zip(['첫 헤드', '둘째 헤드', '첫 비중 %'], lab36(x)):
            print(f"    {name} = {value:.8g}")
    print('37. ViT와 영상 패치')
    print('64 × 64픽셀 열화상 한 장에서 각 패치가 자기 자신까지 포함해 모든 패치와 비교됩니다.')
    print('패치 한 변이 4픽셀에서 8픽셀로 바뀌면 점수 개수는 얼마가 되나요?')
    for x, y in [(2, 64), (3, 64)]:
        print(f'  패치 지수 k = {x} · 영상 크기 S = {y} px')
        for name, value in zip(['패치 수', '패치 한 변 px', '비교 쌍'], lab37(x, y)):
            print(f"    {name} = {value:.8g}")
    print('38. Transformer와 위치')
    print('한 주기를 24시간으로 둡니다. 각도차는 시간차를 주기로 나눈 뒤 한 바퀴를 곱합니다.')
    print('6시간 전과 24시간 전의 위치 내적을 비교하세요.')
    for x, y in [(6, 24), (24, 24)]:
        print(f'  시간차 = {x} h · 주기 = {y} h')
        for name, value in zip(['위치 내적', '각도차 °'], lab38(x, y)):
            print(f"    {name} = {value:.8g}")
    print('39. BERT의 가려진 토큰')
    print('태양광 잉여 전력 뒤의 누락된 동작을 추정합니다. 왼쪽 단서는 +1이고 이후 저장량에 따라 오른쪽 단서가 바뀝니다.')
    print('오른쪽 단서를 −1에서 +1로 바꾸면 충전 확률은?')
    for x, y in [(-1, 1), (1, 1)]:
        print(f'  오른쪽 단서 r = {x} · 왼쪽 단서 l = {y}')
        for name, value in zip(['충전 %', '방전 %'], lab39(x, y)):
            print(f"    {name} = {value:.8g}")
    print('40. LLM과 GPT의 다음 토큰')
    print('출력 추세 뒤에 올 후보는 상승과 하락입니다. 첫 후보의 점수가 1 높습니다. 같은 문맥에서 난수를 0.70으로 고정합니다.')
    print('온도가 1과 2일 때 각각 어떤 토큰을 뽑을까요?')
    for x, y in [(1, 1), (2, 1)]:
        print(f'  온도 T = {x} · 점수 차 d = {y}')
        for name, value in zip(['첫 후보 확률 %', '둘째 후보 %'], lab40(x, y)):
            print(f"    {name} = {value:.8g}")
