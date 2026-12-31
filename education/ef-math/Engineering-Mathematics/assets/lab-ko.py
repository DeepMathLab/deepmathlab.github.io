"""공학수학 실험
실행 방법   python3 lab-ko.py
각 실험의 결과를 먼저 예상하고 출력값과 비교하세요.
연습 문제를 푼 뒤 show_answers를 True로 바꾸면 풀이가 나옵니다.
"""

from math import cos, exp, pi, sqrt

show_answers = False


# 1. 전력 수요에 하루 두 번 반복되는 파동 더하기
def demand(hour, amplitude):
    u = pi * (hour - 12) / 12
    # 하루에 한 번 변하는 파동과 두 번 변하는 파동을 더합니다.
    return 4 + 2 * cos(u) + amplitude * cos(2 * u)


print("1. 두 번째 파동을 더하기 전과 후의 전력 수요")
print("t (h)     a = 0 kW     a = 1 kW")
for hour in [0, 6, 12, 18, 24]:
    print(f"{hour:5}     {demand(hour, 0):.2f} kW      {demand(hour, 1):.2f} kW")
# 두 파동 모두 하루 동안 평균이 0이므로 평균 전력은 4 kW입니다.
print(f"하루 에너지   4 kW × 24 h = {4 * 24} kWh")

# 2. 수평 용수철 진동 계산하기
# 마찰과 외력이 없고 오른쪽 끝에서 정지 상태로 놓습니다.
mass = 1          # kg
stiffness = 4     # N/m
initial = 0.2     # m
omega = sqrt(stiffness / mass)  # rad/s
period = 2 * pi / omega         # s


def position(seconds):
    return initial * cos(omega * seconds)


print("\n2. 평형점에서 잰 변위")
print(f"ω = √(k/m) = {omega:g} rad/s, T = 2π/ω ≈ {period:.4f} s")
for step in range(5):
    t = step * period / 4
    # 반올림하면 아주 작은 수를 0으로 표시할 수 있습니다.
    x = round(position(t), 8) + 0.0
    print(f"t = {step}T/4 ≈ {t:.3f} s    x = {x:.2f} m")

# 3. 5 V에서 시작하는 축전기 방전
def voltage(t, tau):
    return 5 * exp(-t / tau)


print("\n3. 3초 뒤의 전압과 에너지 비율")
for tau in [1.5, 3]:
    v = voltage(3, tau)
    fraction = (v / 5) ** 2
    print(f"τ = {tau} s    V = {v:.3f} V    V′ = {-v/tau:.3f} V/s")
    print(f"V/V₀ = {v/5:.2%}    E/E₀ = {fraction:.2%}")


# 4. 질량 1 kg, 강성 4 N/m, 가진력 진폭 1 N
def amplitude(omega, damping):
    return 1 / sqrt((4 - omega ** 2) ** 2 + (damping * omega) ** 2)


print("\n4. 강제 진동의 진폭과 평균 발열률")
drive = 2  # rad/s
for damping in [0.8, 1.6]:
    a = amplitude(drive, damping)
    heat = damping * (drive * a) ** 2 / 2
    peak = sqrt(4 - damping ** 2 / 2)
    print(f"c = {damping} N·s/m    A = {a:.4f} m    P = {heat:.4f} W")
    print(f"변위 진폭이 최대인 각진동수 = {peak:.3f} rad/s")

print("\n연습 1. 두 번째 파동의 크기를 2 kW로 바꾸면 정오의 수요는 얼마일까요?")
print("연습 2. 용수철은 그대로 두고 질량을 4 kg으로 늘리면 주기는 얼마일까요?")
print("연습 3. τ = 2 s에서 2초 뒤 전압은 얼마일까요?")
print("연습 4. ω = 2 rad/s에서 감쇠 계수만 두 배로 하면 진폭은 몇 배인가요?")
if show_answers:
    print(f"1. P(12) = 4 + 2 + 2 = {demand(12, 2):g} kW")
    print(f"2. T = 2π √(m/k) ≈ {2 * pi * sqrt(4 / stiffness):.4f} s")
    print(f"3. V(2) = {voltage(2, 2):.3f} V")
    print(f"4. A(2, 1.6) / A(2, 0.8) = {amplitude(2, 1.6) / amplitude(2, 0.8):g}")
