"""수치해석학 실험
실행 방법   python3 lab-ko.py
각 실험의 결과를 먼저 예상하고 출력값과 비교하세요.
연습 문제를 푼 뒤 show_answers를 True로 바꾸면 풀이가 나옵니다.
"""

from math import exp, sqrt

show_answers = False


# 1. 이분법으로 1 Ω 저항에서 2 W를 소비하는 양의 전류 찾기
def difference(current):
    return current ** 2 - 2  # W


def bisect(steps):
    low, high = 1, 2  # A
    # 연속인 함수의 양 끝 부호가 다릅니다. 음수 쪽을 왼쪽에 둡니다.
    for step in range(1, steps + 1):
        middle = (low + high) / 2
        gap = difference(middle)
        if gap < 0:
            low = middle
        elif gap > 0:
            high = middle
        else:
            return middle, 0
        print(f"{step}. I = {middle:g} A    f(I) = {gap:+.8f} W    [{low:g}, {high:g}] A")
    return (low + high) / 2, (high - low) / 2


print("1. 목표 전력과의 차이   f(I) = I² − 2")
print(f"f(1) = {difference(1)} W, f(2) = {difference(2)} W")
estimate, bound = bisect(4)
print(f"마지막 구간의 중점   {estimate:g} A")
print(f"오차의 상한   {bound:g} A")
print(f"실제 절대 오차   |{estimate:g} − √2| ≈ {abs(estimate-sqrt(2)):.6f} A")

# 2. 시간에 따라 달라지는 전력을 사다리꼴로 적분하기
def power(t):
    return t ** 2  # kW


def trapezoids(count):
    width = 2 / count  # h
    energy = 0
    for i in range(count):
        left = i * width
        right = left + width
        # 양 끝의 평균 높이에 폭을 곱합니다.
        part = (power(left) + power(right)) / 2 * width
        print(f"[{left:g}, {right:g}] h    ({power(left):g} + {power(right):g}) / 2 × {width:g} = {part:g} kWh")
        energy += part
    return energy


print("\n2. P(t) = t², 0 ≤ t ≤ 2 h")
approx = trapezoids(2)
# t²의 부정적분 중 하나가 t³/3입니다.
exact = 2 ** 3 / 3
print(f"근삿값   {approx:g} kWh")
print(f"정확한 값   8/3 kWh ≈ {exact:.6f} kWh")

# 3. 접선으로 전류 보정하기
def newton(current, updates):
    for _ in range(updates):
        current -= difference(current) / (2 * current)
    return current


print("\n3. 뉴턴법의 전류 오차와 전력 오차")
for updates in [0, 1, 2]:
    current = newton(1.4, updates)
    current_error = abs(current - sqrt(2))
    power_error = 1000 * abs(difference(current))
    print(f"n = {updates}    I = {current:.10f} A    |ΔI| = {current_error:.8g} A    |ΔP| = {power_error:.6g} mW")


# 4. 같은 10분을 더 작은 걸음으로 나눠 냉각 계산하기
def cooling(steps):
    temperature = 60
    h = 10 / steps
    for _ in range(steps):
        rate = -0.1 * (temperature - 20)  # °C/min
        temperature += h * rate
    return temperature


print("\n4. 오일러법의 10분 뒤 온도와 절대오차")
exact_temperature = 20 + 40 * exp(-1)
for steps in [7, 8, 10]:
    temperature = cooling(steps)
    error = abs(temperature - exact_temperature)
    print(f"n = {steps}    h = {10/steps:.3f} min    T = {temperature:.3f} °C    |ΔT| = {error:.3f} °C")

print("\n연습 1. 이분법을 한 번 더 반복하면 오차의 상한이 어떻게 달라질까요?")
print("연습 2. 사다리꼴 네 개를 쓰면 근삿값은 얼마나 달라질까요?")
print("연습 3. 초기 전류가 1 A이면 첫 뉴턴 갱신값은 얼마인가요?")
print("연습 4. 10분을 5걸음으로 나누면 최종 온도는 얼마인가요?")
if show_answers:
    new_estimate, new_bound = bisect(5)
    print(f"1. I ≈ {new_estimate:.8f} A, |ΔI| ≤ {new_bound:g} A")
    improved = trapezoids(4)
    print(f"2. {approx:g} kWh → {improved:g} kWh")
    print("   이 곡선은 두 끝을 잇는 직선 아래에 있으므로 두 근삿값 모두 실제보다 큽니다.")
    print(f"3. I₁ = {newton(1, 1):g} A")
    print(f"4. h = 2 min    T = {cooling(5):.3f} °C")
