"""실해석학 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""


# 수열과 극한    a(n) = 5 + 2/n,   |a(n) − 5| = 2/n
# x = 항 번호 n   [1, 16]    간격 1
# 반환값 순서  항의 값, 거리
def lab1(x):
    return (5 + 2/x, 2/x)


# 연속성과 허용 오차    |P − 6| = 3|I − 2|,   δ = ε/3
# x = 출력 허용 오차 ε   [0.3, 3] W   간격 0.3
# 반환값 순서  반폭 δ A, 하한 A, 상한 A
def lab2(x):
    d = x / 3
    return (d, 2 - d, 2 + d)


# 중간값 정리    f(t) = t² − 5,   f(a) < 0 < f(b)
# x = 구간을 나눈 횟수   [0, 5]    간격 1
# 반환값 순서  왼쪽 a h, 오른쪽 b h, 폭 h
def lab3(x):
    left, right = 2.0, 3.0
    for _ in range(x):
        mid = (left + right) / 2
        if mid**2 < 5:
            left = mid
        else:
            right = mid
    return (left, right, right - left)


# 급수와 남은 오차    S = 8(1 − 1/2ⁿ),   8 − S = 8/2ⁿ
# x = 더한 항의 수 n   [1, 8]    간격 1
# 반환값 순서  부분합 S, 남은 오차
def lab4(x):
    gap = 8 / 2**x
    return (8 - gap, gap)


# 코시 수열과 상한    uₙ = 10 − 8/n,   sup{uₙ ∶ n ≥ 1} = 10
# x = 시작 번호 n   [1, 32]    간격 1
# y = 추가 횟수 h   [1, 12]    간격 1
# 반환값 순서  두 항의 차 kW, 변화의 상한 kW, 시작 출력 kW
def lab5(x, y):
    return 8/x-8/(x+y),8/x,10-8/x


# 평균값 정리와 순간 출력    E(t) = t + at²,   E′(c) = (E(T) − E(0))/T
# x = 종료 시각 T   [1, 8] h   간격 0.5
# y = 계수 a   [0.5, 3] kW/h   간격 0.5
# 반환값 순서  평균 전력 kW, 일치 시각 c h, 종료 전력 kW
def lab6(x, y):
    return 1+y*x,x/2,1+2*y*x


# 리만 적분의 상합과 하합    P(t) = at,   Δt = 2/n,   U − L = 4a/n
# x = 분할 수 n   [1, 24]    간격 1
# y = 증가율 a   [0.5, 4] kW/h   간격 0.5
# 반환값 순서  상합과 하합 차 kWh, 하합 L kWh, 상합 U kWh
def lab7(x, y):
    d=2*y/x
    return 2*d,2*y-d,2*y+d


# 점별수렴과 균등수렴    fₙ(t) = tⁿ,   Eₙ = sup ∣tⁿ − f(t)∣
# x = 지수 n   [1, 24]    간격 1
# y = 구간 끝 b   [0.5, 1]    간격 0.05
# 반환값 순서  오차 상한, 끝점 오차
def lab8(x, y):
    e=y**x
    return e,0 if y==1 else e


if __name__ == "__main__":
    print('1. 수열과 극한')
    print('설비가 시작할 때 한 번 2 kWh를 쓰고 이후 5 kW로 일정하게 운전합니다. 시동 에너지를 첫 기록에 포함하면 n시간 평균 전력은 (2 + 5n)/n kW입니다.')
    print('녹색 띠는 ±0.5입니다. 이번에는 거리 < 0.25를 확인하세요. 운전 전력과 평균 전력의 차이가 처음으로 0.25 kW보다 작아지는 정수 시간을 찾으세요.')
    for x in [8, 9]:
        print(f'  항 번호 n = {x}')
        for name, value in zip(['항의 값', '거리'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. 연속성과 허용 오차')
    print('3 V 전원에서 목표 전류는 2 A입니다. 전류가 정확히 2.2 A로 바뀌었을 때 목표 전력 6 W에서 얼마나 벗어나는지 확인합니다.')
    print('출력 차이가 허용 오차보다 작아야 할 때 0.6 W와 0.9 W 중 어느 조건을 만족할까요?')
    for x in [0.6, 0.9]:
        print(f'  출력 허용 오차 ε = {x} W')
        for name, value in zip(['반폭 δ A', '하한 A', '상한 A'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 중간값 정리')
    print('발전기의 순간 출력이 t시간에 t² kW이고 수요는 5 kW입니다. 두 값이 같아지는 시각을 남은 구간의 중점으로 추정합니다.')
    print('구간을 4번과 5번 나눈 뒤 구간 폭만으로 시간 오차가 1분 이내임을 보장할 수 있을까요?')
    for x in [4, 5]:
        print(f'  구간을 나눈 횟수 = {x}')
        for name, value in zip(['왼쪽 a h', '오른쪽 b h', '폭 h'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. 급수와 남은 오차')
    print('처음 남은 열은 8 kWh입니다. 매 단계 남은 열의 절반을 회수하며 다른 손실이나 추가 열 공급은 없는 모형을 가정합니다.')
    print('총회수율이 처음으로 95% 이상이 되려면 4단계와 5단계 중 어느 쪽이 필요할까요?')
    for x in [4, 5]:
        print(f'  더한 항의 수 n = {x}')
        for name, value in zip(['부분합 S', '남은 오차'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 코시 수열과 상한')
    print('발전 출력 추정기가 n번째에 uₙ kW를 표시합니다. 식이 계속 성립한다고 가정하고 이후 어느 두 표시값의 차이도 1 kW 미만이어야 판독을 끝냅니다.')
    print('네 번째와 여덟 번째 중 언제부터 판독을 끝내도 될까요? 네 번 뒤의 차이와 전체 상한을 함께 보세요.')
    for x, y in [(4, 4), (8, 4)]:
        print(f'  시작 번호 n = {x} · 추가 횟수 h = {y}')
        for name, value in zip(['두 항의 차 kW', '변화의 상한 kW', '시작 출력 kW'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 평균값 정리와 순간 출력')
    print('발전기가 시동 후 누적 에너지 E(t)를 위 식대로 생산합니다. 초기 전력은 1 kW이고 전력 증가율은 시간당 4 kW로 일정합니다.')
    print('관측을 4시간에서 6시간으로 늘리면 평균 전력과 같은 순간은 언제로 옮겨갈까요?')
    for x, y in [(4, 2), (6, 2)]:
        print(f'  종료 시각 T = {x} h · 계수 a = {y} kW/h')
        for name, value in zip(['평균 전력 kW', '일치 시각 c h', '종료 전력 kW'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. 리만 적분의 상합과 하합')
    print('태양광 모의 전원이 0 kW에서 시작해 두 시간 동안 시간당 2 kW씩 출력을 높입니다. 양 끝값으로 구한 전력량 범위의 폭을 1 kWh 이하로 만들려고 합니다.')
    print('네 구간과 열 구간 중 어느 분할이 목표에 맞을까요?')
    for x, y in [(4, 2), (10, 2)]:
        print(f'  분할 수 n = {x} · 증가율 a = {y} kW/h')
        for name, value in zip(['상합과 하합 차 kWh', '하합 L kWh', '상합 U kWh'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. 점별수렴과 균등수렴')
    print('입력 비율 t에 대해 출력이 10tⁿ kW인 제어기 모형입니다. 목표는 t가 1 미만이면 0 kW, 정확히 1이면 10 kW입니다. 허용 오차는 1.2 kW입니다.')
    print('입력을 0부터 0.8까지 허용할 때 이차와 십차 중 어느 모형이 모든 점에서 기준을 지킬까요?')
    for x, y in [(2, 0.8), (10, 0.8)]:
        print(f'  지수 n = {x} · 구간 끝 b = {y}')
        for name, value in zip(['오차 상한', '끝점 오차'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
