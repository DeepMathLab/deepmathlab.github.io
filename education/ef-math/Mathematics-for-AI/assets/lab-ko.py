"""인공지능을 위한 수학 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
import math


# 입력과 가중치    P = 0.5x + 2y + 1
# x = 점등 구역 x   [0, 8]    간격 1
# y = 펌프 상태 y   [0, 1]    간격 1
# 반환값 순서  조명 kW, 펌프 kW, 예측 전력 kW
def lab1(x, y):
    lights = 0.5*x
    pump = 2*y
    return (lights, pump, 1 + lights + pump)


# 렐루와 전력 부족분    z = x − 4,   ReLU(z) = max(0, z)
# x = 전력 수요 x   [0, 8] kW   간격 0.25
# 반환값 순서  차이 z kW, 부족분 kW
def lab2(x):
    gap = x - 4
    return (gap, max(0, gap))


# 평균제곱오차    L(w) = [(w−2)² + (w−4)² + (w−6)²] / 3
# x = 예측 전력 w   [0, 8] kW   간격 0.25
# 반환값 순서  오차 평균 kW, 제곱오차 평균 kW²
def lab3(x):
    errors = [x - v for v in (2, 4, 6)]
    return (sum(errors)/3, sum(e**2 for e in errors)/3)


# 경사하강법    w(0) = 1,   w(n+1) = w(n) − 2η(w(n) − 4)
# x = 학습률 η   [0.05, 1]    간격 0.05
# 반환값 순서  첫 갱신 kW, 최종 예측 kW, 최종 손실 kW²
def lab4(x):
    w = 1
    for i in range(6):
        w -= 2*x*(w-4)
        if i == 0:
            first = w
    return (first, w, (w-4)**2 + 8/3)


# 특성의 표준화    z = (x − 5) / s
# x = 전력 x   [0, 10] kW   간격 0.5
# y = 표준편차 s   [0.5, 3] kW   간격 0.5
# 반환값 순서  표준점수, 평균과 거리 kW
def lab5(x, y):
    return (x-5)/y,abs(x-5)


# 소프트맥스 확률    p = exp(x/T) / (exp(x/T) + 2)
# x = 첫 점수 x   [-3, 4]    간격 0.25
# y = 온도 T   [0.5, 3]    간격 0.5
# 반환값 순서  첫 후보 %, 둘째 후보 %, 셋째 후보 %
def lab6(x, y):
    w=math.exp(x/y)
    return 100*w/(w+2),100/(w+2),100/(w+2)


# 연쇄법칙과 역전파    h = 2w,  p = 3h,  L = (p − 9)²/2
# x = 첫 가중치 w   [0, 3]    간격 0.1
# 반환값 순서  손실 L, 출력 p kW, 기울기
def lab7(x):
    return (6*x-9)**2/2,6*x,6*(6*x-9)


# 과적합과 검증 오차    Etrain = 8/(n+1),   Eval = Etrain + n/2
# x = 추가 학습 n   [0, 12]    간격 1
# 반환값 순서  검증 오차 kW, 훈련 오차 kW, 차이 kW
def lab8(x):
    return 8/(x+1)+x/2,8/(x+1),x/2


if __name__ == "__main__":
    print('1. 입력과 가중치')
    print('기본 부하 1 kW, 조명 구역당 0.5 kW, 펌프 2 kW로 계산합니다. 모두 일정하게 작동하며 펌프는 계속 켜 둡니다.')
    print('조명을 두 구역에서 여섯 구역으로 늘리면 5 kW 한도에 맞을까요? 켤 수 있는 최대 구역 수도 찾으세요.')
    for x, y in [(2, 1), (6, 1)]:
        print(f'  점등 구역 x = {x} · 펌프 상태 y = {y}')
        for name, value in zip(['조명 kW', '펌프 kW', '예측 전력 kW'], lab1(x, y)):
            print(f"    {name} = {value:.8g}")
    print('2. 렐루와 전력 부족분')
    print('두 시간 동안 발전은 4 kW, 수요는 각 경우에 일정합니다. 다른 전원은 없고 배터리 출력 한도는 3 kW, 쓸 수 있는 에너지는 5 kWh입니다. 손실은 무시합니다.')
    print('수요가 6 kW일 때와 7 kW일 때 모두 배터리로 두 시간을 버틸 수 있을까요?')
    for x in [6, 7]:
        print(f'  전력 수요 x = {x} kW')
        for name, value in zip(['차이 z kW', '부족분 kW'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 평균제곱오차')
    print('비슷한 날 정오에 측정한 태양광 출력은 2, 4, 6 kW입니다. 세 날을 똑같이 중요하게 봅니다.')
    print('매일 3 kW를 예보할 때와 4 kW를 예보할 때 어느 쪽이 평균제곱오차를 얼마나 줄이나요?')
    for x in [3, 4]:
        print(f'  예측 전력 w = {x} kW')
        for name, value in zip(['오차 평균 kW', '제곱오차 평균 kW²'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. 경사하강법')
    print('전력 수요 2, 4, 6 kW에 맞출 상수 예측값의 목표는 4 kW입니다. 매번 같은 세 측정치를 쓰며 시작값은 1 kW입니다.')
    print('여섯 번 갱신한 뒤 목표에서 0.05 kW 이내여야 합니다. 학습률 0.25와 1 중 어느 쪽이 맞을까요?')
    for x in [0.25, 1]:
        print(f'  학습률 η = {x}')
        for name, value in zip(['첫 갱신 kW', '최종 예측 kW', '최종 손실 kW²'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 특성의 표준화')
    print('같은 시각의 발전 출력이 평균에서 표준편차의 두 배 이상 벗어나면 기록을 검토합니다. 두 발전소 모두 평균 5 kW이고 오늘은 7 kW입니다.')
    print('표준편차가 2 kW인 곳과 1 kW인 곳 중 어디에 표시가 생길까요?')
    for x, y in [(7, 2), (7, 1)]:
        print(f'  전력 x = {x} kW · 표준편차 s = {y} kW')
        for name, value in zip(['표준점수', '평균과 거리 kW'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 소프트맥스 확률')
    print('정상, 과열, 센서 오류의 점수가 2, 0, 0입니다. 모형이 정상에 70% 미만을 주면 사람이 파형을 검토합니다.')
    print('T를 1에서 2로 올리면 검토 여부가 바뀔까요?')
    for x, y in [(2, 1), (2, 2)]:
        print(f'  첫 점수 x = {x} · 온도 T = {y}')
        for name, value in zip(['첫 후보 %', '둘째 후보 %', '셋째 후보 %'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. 연쇄법칙과 역전파')
    print('출력은 kW 단위 숫자로 계산하고 손실은 예측과 목표 차이의 제곱을 2로 나눈 값입니다. 이 시점의 목표는 9 kW입니다.')
    print('w가 1에서 1.5로 바뀔 때 기울기와 손실은 어떻게 될까요?')
    for x in [1, 1.5]:
        print(f'  첫 가중치 w = {x}')
        for name, value in zip(['손실 L', '출력 p kW', '기울기'], lab7(x)):
            print(f"    {name} = {value:.8g}")
    print('8. 과적합과 검증 오차')
    print('첫 달은 훈련, 둘째 달은 검증, 셋째 달은 최종 시험에 사용합니다. 검증 평균절대오차가 작은 모형을 먼저 고릅니다.')
    print('두 회와 일곱 회 중 어느 쪽을 선택할까요? 두 모형의 훈련 오차도 비교하세요.')
    for x in [2, 7]:
        print(f'  추가 학습 n = {x}')
        for name, value in zip(['검증 오차 kW', '훈련 오차 kW', '차이 kW'], lab8(x)):
            print(f"    {name} = {value:.8g}")
