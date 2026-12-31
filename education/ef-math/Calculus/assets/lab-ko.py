"""미적분 실험
실행 방법   python3 lab-ko.py
각 실험의 결과를 먼저 예상하고 출력값과 비교하세요.
연습 문제를 푼 뒤 show_answers를 True로 바꾸면 풀이가 나옵니다.
"""

show_answers = False


# 1. 태양광 출력의 기울기 구하기
def power(t):
    """0시간부터 4시간까지의 모형 출력(kW)."""
    return t * (4 - t)


def slope(t):
    # P(t) = 4t − t²  →  P′(t) = 4 − 2t
    return 4 - 2 * t


t = 1
print("1. 시각과 출력")
print(f"P({t}) = {power(t)} kW")
print("시간 간격 h를 줄이며 두 점을 잇는 직선의 기울기를 계산합니다.")
for h in [1, 0.5, 0.1, 0.01]:
    change = power(t + h) - power(t)
    print(f"h = {h:4.2f} h    ΔP / h = {change / h:.3f} kW/h")
print(f"순간변화율   P′({t}) = {slope(t)} kW/h")
print(f"기울기가 0인 꼭대기   P(2) = {power(2)} kW")

# 2. 양수 발전소에서 일정한 유량을 시간에 따라 누적하기
def volume(minutes, flow, initial):
    # 유입량은 유량 그래프 아래 직사각형의 넓이입니다. 누수와 유출은 없습니다.
    return initial + flow * minutes


start = 1  # m³
rate = 2   # m³/min
print("\n2. 상부 저수지에 모인 물")
for minute in range(4):
    total = volume(minute, rate, start)
    print(f"{minute} min    V = {start} + {rate} × {minute} = {total} m³")

# 3. 전력과 에너지
def energy(t):
    # 전력 P를 0시간부터 t시간까지 적분한 값입니다.
    return 2 * t ** 2 - t ** 3 / 3


print("\n3. 태양광 출력과 누적 발전량")
for hour in [1, 2, 3]:
    print(f"{hour} h    P = {power(hour)} kW    E = {energy(hour):.3f} kWh")
stored = 0.9 * (energy(3) - energy(1))
print(f"1시간부터 3시간까지 충전 효율 90%로 저장한 양    {stored:.2f} kWh")


# 4. 울타리 20 m로 세 변을 둘러싼 부지
def plot_area(depth):
    width = 20 - 2 * depth
    return depth * width


print("\n4. 태양광 부지의 넓이와 정격출력")
for depth in [4, 5, 6, 6.25]:
    area = plot_area(depth)
    print(f"x = {depth} m    A = {area:g} m²    A′ = {20 - 4 * depth:g} m    P = {0.2 * area:g} kW")

print("\n연습 1. 3시간 뒤에 출력이 양수여도 기울기는 음수가 될까요?")
print("연습 2. 유량을 3 m³/min으로 높이면 3분 뒤 물의 부피는 얼마일까요?")
print("연습 3. 2시간일 때 누적 발전량의 순간변화율은 얼마일까요?")
print("연습 4. 깊이 4.5 m에서 정격출력이 9.6 kW 이상일까요?")
if show_answers:
    print(f"1. P(3) = {power(3)} kW, P′(3) = {slope(3)} kW/h")
    print("   출력은 양수이고 점점 줄고 있습니다.")
    print(f"2. V(3) = 1 + 3 × 3 = {volume(3, 3, 1)} m³")
    print(f"3. E′(2) = P(2) = {power(2)} kW    P′(2) = {slope(2)} kW/h")
    print(f"4. 0.2 × {plot_area(4.5)} = {0.2 * plot_area(4.5):g} kW ≥ 9.6 kW")
