"""선형대수학 실험
실행 방법   python3 lab-ko.py
각 실험의 결과를 먼저 예상하고 출력값과 비교하세요.
연습 문제를 푼 뒤 show_answers를 True로 바꾸면 풀이가 나옵니다.
"""

from math import hypot

show_answers = False


# 1. 두 기계의 가동 시간 구하기
# 행은 전원 1, 2를, 열은 기계 A, B를 나타냅니다.
power = ((2, 1), (1, 3))  # kW


def hours(a, b):
    # 2x + y = a, x + 3y = b
    # 둘째 식을 두 배 한 뒤 첫 식을 빼면 5y = 2b − a입니다.
    y = (2 * b - a) / 5
    x = b - 3 * y
    return x, y


a, b = 5, 5  # kWh
x, y = hours(a, b)
print("1. 기계 A와 B의 가동 시간")
print(f"5y = 2 × {b} − {a} = {2*b-a}")
print(f"y = {y:g} h, x = {b} − 3 × {y:g} = {x:g} h")
for index, (pa, pb) in enumerate(power, start=1):
    total = pa * x + pb * y
    print(f"전원 {index}   {pa} × {x:g} + {pb} × {y:g} = {total:g} kWh")

# 2. 로봇 팔 끝점을 원점 주위로 반시계 방향 90도 회전하기
def rotate(point):
    u, v = point
    # 회전행렬의 두 행은 (0, −1), (1, 0)입니다.
    return 0 * u - v, u + 0 * v


tip = (2, 1)  # m
turned = rotate(tip)
print("\n2. 회전 전후의 좌표와 원점에서의 거리")
print(f"{tip} m → {turned} m")
# hypot은 두 좌표의 제곱을 더한 뒤 제곱근을 구합니다.
print(f"{hypot(*tip):.3f} m → {hypot(*turned):.3f} m")

# 3. 열용량이 같은 두 축열조의 열 교환
def temperatures(rounds):
    hot, cold = 80, 20
    for _ in range(rounds):
        change = 0.2 * (hot - cold)
        hot -= change
        cold += change
    return hot, cold


print("\n3. 열 교환과 온도 차")
for rounds in [0, 1, 4, 5]:
    hot, cold = temperatures(rounds)
    print(f"n = {rounds}    A = {hot:.3f} °C    B = {cold:.3f} °C    ΔT = {hot-cold:.3f} °C")


# 4. 센서 전압(V)과 기준 전력(kW)
readings = [(1, 2), (2, 4), (3, 7)]


def squared_error(slope):
    return sum((y - slope * x) ** 2 for x, y in readings)


print("\n4. 기울기별 잔차 제곱합과 3 V 예측값")
for slope in [2, 2.21, 2.22, 31 / 14]:
    print(f"a = {slope:.6f} kW/V    S = {squared_error(slope):.6f} kW²    P = {3*slope:.4f} kW")

print("\n연습 1. 전원 사용량이 차례로 4 kWh와 5 kWh라면 두 기계의 가동 시간은?")
print("연습 2. 로봇 팔을 같은 방향으로 90도 더 돌리면 끝점이 어디에 올까요?")
print("연습 3. 5회 뒤 평균 온도는 처음과 어떻게 다른가요?")
print("연습 4. 기울기 2.21과 2.22의 잔차 제곱합은 얼마나 다른가요?")
if show_answers:
    new_x, new_y = hours(4, 5)
    print(f"1. 5y = 2 × 5 − 4, y = {new_y:g} h, x = 5 − 3y = {new_x:g} h")
    print(f"2. {tip} → {turned} → {rotate(turned)} m")
    print(f"3. 처음과 같은 평균 = {sum(temperatures(5)) / 2:g} °C")
    print(f"4. S(2.22) − S(2.21) = {squared_error(2.22) - squared_error(2.21):.4f} kW²")
