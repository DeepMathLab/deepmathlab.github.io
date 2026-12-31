"""벡터 미적분 실험
실행 방법   python3 lab-ko.py
각 실험의 결과를 먼저 예상하고 출력값과 비교하세요.
연습 문제를 푼 뒤 show_answers를 True로 바꾸면 풀이가 나옵니다.
"""

from math import cos, pi, radians, sin

show_answers = False


# 1. 일정한 힘과 이동 벡터의 내적
def work(force, displacement):
    fx, fy = force
    dx, dy = displacement
    return fx * dx + fy * dy


force = (3, 4)     # N
distance = (2, 0)  # m
fx, fy = force
dx, dy = distance
print("1. 카트를 당기는 힘이 한 일")
print(f"F = {force} N, d = {distance} m")
print(f"가로 성분   {fx} × {dx} = {fx * dx} J")
print(f"세로 성분     {fy} × {dy} = {fy * dy} J")
print(f"W = F · d = {work(force, distance)} J")

# 2. 평평한 단면을 통과하는 체적 유량
def flow(speed, area, angle):
    # 각도는 흐름과 면에 수직인 방향 사이에서 잽니다.
    return speed * cos(radians(angle)) * area


speed = 3   # m/s
area = 2    # m²
angle = 60  # °
print("\n2. 균일한 흐름에서 면을 통과하는 양")
normal_speed = speed * cos(radians(angle))
print(f"vₙ = {speed} × cos({angle}°) = {normal_speed:.2f} m/s")
print(f"Q = vₙ × {area} = {flow(speed, area, angle):.2f} m³/s")

# 3. 점 (1, 1)에서 온도 기울기는 (2, 2) °C/m입니다.
def directional_rate(degrees):
    theta = radians(degrees)
    return 2 * cos(theta) + 2 * sin(theta)


print("\n3. 방향에 따른 온도 변화율과 열유속")
for degrees in [45, 225]:
    rate = directional_rate(degrees)
    flux = -10 * rate  # 열전도율 10 W/(m·K)
    print(f"{degrees}°    DᵤT = {rate:.3f} °C/m    qᵤ = {flux:.2f} W/m²")


# 4. 각속도 1 rad/s인 흐름을 반시계 방향으로 따라갑니다.
def circulation(radius):
    tangential_speed = 1 * radius
    return 2 * pi * radius * tangential_speed


print("\n4. 원둘레와 순환, 단위 질량당 운동에너지")
for radius in [1.2, 1.8]:
    print(f"R = {radius} m    2πR = {2*pi*radius:.3f} m    Γ = {circulation(radius):.3f} m²/s    Eₖ/m = {radius**2/2:.2f} J/kg")

print("\n연습 1. 같은 힘으로 왼쪽 2 m 이동할 때 이 힘이 한 일은 얼마일까요?")
print("연습 2. 물이 면과 나란히 흐르면 면을 통과하는 유량은 얼마일까요?")
print("연습 3. 오른쪽으로 갈 때 열유속 성분의 부호는 무엇인가요?")
print("연습 4. 반지름을 1.2 m에서 1.8 m로 늘리면 순환은 몇 배일까요?")
if show_answers:
    print(f"1. W = 3 × (−2) + 4 × 0 = {work(force, (-2, 0))} J")
    print("   힘의 가로 성분이 이동을 방해합니다.")
    print(f"2. Q = {speed} × {area} × cos(90°) ≈ {flow(speed, area, 90):.2f} m³/s")
    print("   수직 성분이 0이므로 정확한 유량은 0입니다.")
    print(f"3. qᵤ = −10 × {directional_rate(0):g} = {-10 * directional_rate(0):g} W/m²")
    print(f"4. Γ(1.8) / Γ(1.2) = {circulation(1.8) / circulation(1.2):.2f}")
