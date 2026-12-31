"""전산유체역학 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
import math


# 한 칸의 보존 법칙    T′ = T + 0.2(20 − T)
# x = 계산 횟수 n   [0, 12]    간격 1
# 반환값 순서  계산 온도 °C, 연속 혼합 °C, 절대오차 °C
def lab1(x):
    temp = 20+40*0.8**int(x)
    exact = 20+40*math.exp(-0.2*x)
    return (temp, exact, abs(temp-exact))


# 상류에서 오는 열    C = 4/n,   Tᵢ′ = (1 − C)Tᵢ + C Tᵢ₋₁
# x = 4초 동안의 걸음 수 n   [4, 12]    간격 1
# 반환값 순서  쿠랑수, 5번 온도 °C, 5번 열 비율 %
def lab2(x):
    n = int(x)
    c = 4/n
    fraction = math.comb(n, 4)*c**4*(1-c)**(n-4)
    return (c, 20+40*fraction, 100*fraction)


# 열확산과 안정성    T′ = (1 − 2r)T + rL + rR,   r = 0.1 Δt
# x = 한 걸음 Δt   [0.5, 8] s   간격 0.5
# 반환값 순서  r, 가운데 °C, 바로 옆 °C
def lab3(x):
    r = 0.1*x
    return (r, 60-80*r, 20+40*r)


# 압력으로 흐르는 액체    uᵢ′ = (uᵢ₋₁ + uᵢ₊₁)/2 + 2.5   (cm/s)
# x = 반복 횟수 n   [0, 20]    간격 1
# 반환값 순서  중앙 속력 cm/s, 중앙 오차 cm/s, 유량 L/s
def lab4(x):
    edge, centre = 0, 0
    for _ in range(int(x)):
        edge, centre = centre/2+2.5, edge+2.5
    flow = 0.05*(2*edge+centre)
    return (centre, 10-centre, flow)


# 연속식과 레이놀즈 수    Q = πD²U/4,   Re = UD/ν
# x = 지름 D   [4, 20] mm   간격 0.5
# y = 유량 Q   [2, 16] mL/s   간격 1
# 반환값 순서  레이놀즈 수, 평균 속력 m/s, 단면적 mm²
def lab5(x, y):
    area=math.pi*x*x/4
    u=y/area
    return 1000*u*x,u,area


# 수치확산과 열의 총량    Tᵢ(new) = (1−C)Tᵢ + CTᵢ₋₁
# x = 미터당 칸 수 n   [1, 12]    간격 1
# y = 칸당 걸음 m   [1, 6]    간격 1
# 반환값 순서  최고 온도 °C, 초과 열량 kJ, 최고 온도 손실 K
def lab6(x, y):
    n=int(x)
    t=[60.0]*n+[20.0]*(3*n)
    for _ in range(n*int(y)):
        t=[v+(t[i-1]-v)/y for i,v in enumerate(t)]
    return max(t),sum(v-20 for v in t)/n,60-max(t)


# 격자 오차와 반복 오차    Qₙ = (4/3)(1−1/n²),   Q = 4/3
# x = 반복 횟수 k   [0, 96]    간격 2
# y = 분할 수 n   [2, 16]    간격 2
# 반환값 순서  반복 오차 %, 격자 오차 %, 계산 유량 L/s
def lab7(x, y):
    n=int(y)
    u=[0.0]*(n+1)
    for _ in range(int(x)):
        u=[0]+[(u[i-1]+u[i+1])/2+40/n**2 for i in range(1,n)]+[0]
    q=0.2*sum(u)/n
    return abs(100*(1-1/n**2)-75*q),100/n**2,q


# 압력 보정으로 유량 맞추기    δp = α(Qᵢₙ − Qₒᵤₜ)/(g₁ + g₂)
# x = 보정 비율 α   [0, 2]    간격 0.1
# y = 예측 유입   [3, 10] L/s   간격 1
# 반환값 순서  유입과 유출 차 L/s, 압력 보정 kPa, 보정 후 유출 L/s
def lab8(x, y):
    dp=2*x*(y-2)
    return (1-x)*(y-2),dp,2+0.2*dp


if __name__ == "__main__":
    print('1. 한 칸의 보존 법칙')
    print('연속적으로 저온수를 공급하는 혼합 탱크가 있습니다. 처음 60 °C인 물이 45 °C 이하가 되는지 매초 확인합니다. 기준은 강의의 연속 혼합 식입니다.')
    print('목표는 45 °C 이하입니다. 2초와 3초에 단순 계산과 연속 혼합 식이 같은 판단을 내릴까요? 온도 차가 어느 쪽으로 생기는지 설명하세요.')
    for x in [2, 3]:
        print(f'  계산 횟수 n = {x}')
        for name, value in zip(['계산 온도 °C', '연속 혼합 °C', '절대오차 °C'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. 상류에서 오는 열')
    print('모든 칸의 물은 질량과 비열이 같습니다. 20 °C를 기준으로 처음 물에 저장된 추가 열에너지는 320 kJ입니다. 4초 후 5번 칸에 얼마가 남는지 두 계산을 비교합니다.')
    print('4걸음과 8걸음으로 계산할 때 5번 칸에 들어 있는 추가 열에너지는 각각 몇 kJ일까요? 다른 칸까지 합하면 어떻게 될까요?')
    for x in [4, 8]:
        print(f'  4초 동안의 걸음 수 n = {x}')
        for name, value in zip(['쿠랑수', '5번 온도 °C', '5번 열 비율 %'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 열확산과 안정성')
    print('열을 저장한 액체가 외부와 열을 주고받지 않습니다. 실제로 열이 퍼지기만 한다면 가장 차가운 부분의 초기 온도 20 °C보다 낮아질 수 없습니다.')
    print('시간 간격 2초와 6초로 각각 한 번 계산합니다. 어느 쪽에서 불가능한 온도가 생길까요? 두 계산은 도착 시각이 다릅니다.')
    for x in [2, 6]:
        print(f'  한 걸음 Δt = {x} s')
        for name, value in zip(['r', '가운데 °C', '바로 옆 °C'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. 압력으로 흐르는 액체')
    print('길이와 폭이 각각 1 m인 평판 유로에서 압력 강하는 2000 Pa입니다. 액체에 전달되는 동력은 압력 강하와 유량의 곱입니다. 유량은 m³/s로 바꾸어 씁니다. 반복 횟수는 계산을 고친 횟수이며 경과 시간과 다릅니다.')
    print('4회와 8회 반복한 유량으로 동력을 추정하세요. 반복을 늘리면 유량 추정에서 생기는 모든 오차가 사라질까요?')
    for x in [4, 8]:
        print(f'  반복 횟수 n = {x}')
        for name, value in zip(['중앙 속력 cm/s', '중앙 오차 cm/s', '유량 L/s'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 연속식과 레이놀즈 수')
    print('열교환기 시험에서 펌프가 8 mL/s를 유지합니다. 두 후보 원관은 충분히 길고 물의 동점도는 같아요.')
    print('지름을 8 mm에서 4 mm로 줄이면 속력과 레이놀즈 수가 각각 몇 배가 될까요?')
    for x, y in [(8, 8), (4, 8)]:
        print(f'  지름 D = {x} mm · 유량 Q = {y} mL/s')
        for name, value in zip(['레이놀즈 수', '평균 속력 m/s', '단면적 mm²'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 수치확산과 열의 총량')
    print('관 속 물의 길이당 열용량은 1 kJ/(m·K)입니다. 벽은 단열이고 20 °C를 기준으로 초과 열량을 계산해요. 한 칸을 두 걸음에 지납니다.')
    print('1초 뒤 미터당 1칸과 4칸에서 최고 온도와 초과 열량을 비교하세요.')
    for x, y in [(1, 2), (4, 2)]:
        print(f'  미터당 칸 수 n = {x} · 칸당 걸음 m = {y}')
        for name, value in zip(['최고 온도 °C', '초과 열량 kJ', '최고 온도 손실 K'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. 격자 오차와 반복 오차')
    print('같은 압력 구동 조건에서 두 격자에 각각 32회의 반복을 허용합니다. 벽의 속도는 0이고 유량은 사다리꼴로 계산해요.')
    print('4등분에서 8등분으로 바꾸면 같은 반복 횟수에서 유량이 정확해질까요?')
    for x, y in [(32, 4), (32, 8)]:
        print(f'  반복 횟수 k = {x} · 분할 수 n = {y}')
        for name, value in zip(['반복 오차 %', '격자 오차 %', '계산 유량 L/s'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. 압력 보정으로 유량 맞추기')
    print('부피가 일정한 냉각실의 계산 중간값은 유입 6 L/s, 유출 2 L/s입니다. 한 번의 선형 압력 보정으로 질량 보존을 확인합니다.')
    print('절반 보정과 전부 보정에서 남는 유량 차를 비교하세요.')
    for x, y in [(0.5, 6), (1, 6)]:
        print(f'  보정 비율 α = {x} · 예측 유입 = {y} L/s')
        for name, value in zip(['유입과 유출 차 L/s', '압력 보정 kPa', '보정 후 유출 L/s'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
