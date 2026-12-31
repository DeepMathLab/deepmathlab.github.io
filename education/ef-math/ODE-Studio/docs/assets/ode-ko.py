"""터미널에서 python3 ode-ko.py로 실행하세요. 추가 설치는 필요 없습니다."""
from math import atan, cos, exp, hypot, pi


# 처음 세 모형에서는 현재 상태만 알면 기울기를 구할 수 있습니다.
# 높이와 온도는 값 하나, 진자는 각도와 각속도 두 개를 목록에 담습니다.
def growth(state):
    return [state[0]]


def cooling(state):
    return [-0.1 * (state[0] - 20)]


def pendulum(state):
    theta, omega = state
    return [omega, -4 * theta]


def rc(state):
    voltage = state[0]
    return [(5 - voltage) / 2]


wind_torque = 20  # N·m


def wind(state):
    omega = state[0]
    return [(wind_torque - 10 * omega) / 50]


thermal_tau = 3  # h


def building(state):
    # 두 번째 값인 시각의 기울기는 1입니다. RK4의 각 단계에서 그 시각의 바깥 기온을 씁니다.
    temperature, t = state
    outside = 24 + 8 * cos(pi * (t - 14) / 12)
    return [(outside - temperature) / thermal_tau, 1]


def room_exact(t):
    r = pi * thermal_tau / 12

    def wave(s):
        return 8 * cos(pi * (s - 14) / 12 - atan(r)) / hypot(1, r)

    # 처음 실내 온도가 24 °C가 되도록 초기 차이가 지수적으로 줄어드는 항을 뺍니다.
    return 24 + wave(t) - wave(0) * exp(-t / thermal_tau)


def sei(state):
    # s = √t에 대한 기울기를 구합니다.
    x = state[0]
    return [2 * 0.3 * (1 - x)]


def move(state, slope, h):
    # 각 값에 '시간 간격 × 기울기'를 더합니다. 모든 값은 함께 갱신합니다.
    return [y + h * k for y, k in zip(state, slope)]


def rk4(f, state, h):
    # 중간의 두 기울기는 같은 시각에 서로 다른 예상값으로 구합니다.
    k1 = f(state)
    k2 = f(move(state, k1, h / 2))
    k3 = f(move(state, k2, h / 2))
    k4 = f(move(state, k3, h))
    average = [(a + 2*b + 2*c + d) / 6 for a, b, c, d in zip(k1, k2, k3, k4)]
    return move(state, average, h)


def compare(f, start, end, h, exact, unit, clock="t"):
    # 목표 시각까지 같은 크기의 걸음으로 갑니다.
    steps = round(end / h)
    if abs(steps * h - end) > 1e-10:
        raise ValueError("정수 번의 걸음으로 목표 시각에 도달할 수 있도록 h를 골라 주세요.")
    euler = runge = start
    for _ in range(steps):
        euler = move(euler, f(euler), h)  # 처음 기울기만 사용합니다.
        runge = rk4(f, runge, h)

    print(f"  {clock} = {end:g}, h = {h:g} ({steps}걸음)    정확해 ≈ {exact:.8f}{unit}")
    # 진자에서는 첫 번째 값인 각도만 비교합니다.
    for method, value in [("오일러", euler[0]), ("RK4   ", runge[0])]:
        print(f"    {method}  {value:12.8f}{unit}    절대오차 {abs(value - exact):.10f}{unit}")


print("기울기로 다음 값을 예측해 봅시다. t는 시각, h는 한 걸음의 시간 간격입니다.")
print("오일러법은 한 걸음에 기울기 하나를, 4차 룽게–쿠타법(RK4)은 기울기 네 개를 씁니다.")
print("절대오차는 계산값과 모형의 정확한 값이 얼마나 떨어져 있는지 나타냅니다.")

print("\n1. 지수 성장   y′ = y, y(0) = 1")
print("높이가 곧 기울기입니다. h = 0.5일 때 오일러법의 첫 값은 1 + 0.5 × 1입니다.")
growth_h = 0.5
for t in [0.5, 2]:
    compare(growth, [1], t, growth_h, exp(t), "")
print("연습  growth_h를 0.25로 바꾸면 t = 2에서 오일러법의 오차는 얼마나 줄까요?")

print("\n2. 배터리 냉각   T′ = −0.1(T − 20), T(0) = 60 °C")
print("시간 단위는 분입니다. 공기는 20 °C이고 배터리의 온도는 균일하며 내부 발열이 없습니다.")
for h in [2, 1]:
    compare(cooling, [60], 20, h, 20 + 40 * exp(-0.1 * 20), " °C")
print("연습  시간 간격을 반으로 줄이면 어느 방법의 오차가 더 큰 비율로 줄어드나요?")

print("\n3. 단진자   θ′ = ω, ω′ = −4θ")
print("마찰 없이 작은 각도에서 출발합니다. 각도는 0.2 rad, 처음 각속도는 0 rad/s입니다.")
print("시간 단위는 초입니다. 선형 모형의 정확한 각도는 0.2 cos(2t)입니다.")
swing_h = 0.1
compare(pendulum, [0.2, 0], 6, swing_h, 0.2 * cos(2 * 6), " rad")
print("연습  swing_h를 0.05로 바꿔 보세요. 오일러법으로 구한 각도가 0.2 rad보다 큰가요?")

print("\n4. 축전기 충전   V′ = (5 − V)/2, V(0) = 0 V")
print("5 V 전원에 저항과 축전기를 직렬로 연결합니다. 시정수 RC는 2초이고 시간 단위는 초입니다.")
for t in [1, 2, 10]:
    compare(rc, [0], t, 1, 5 * (1 - exp(-t / 2)), " V")
print("연습  오일러법에서 첫 1초와 그다음 1초 동안 전압은 각각 얼마나 오르나요?")

print("\n5. 풍력 터빈의 회전   ω′ = (M − 10ω)/50, ω(0) = 0 rad/s")
print(f"시간 단위는 초입니다. 회전 관성은 50 kg·m²이고 구동 토크 M은 {wind_torque} N·m로 일정합니다.")
print("회전을 방해하는 토크는 10ω N·m입니다. 두 토크가 균형을 이루는 각속도는 얼마인가요?")
compare(wind, [0], 20, 2, wind_torque / 10 * (1 - exp(-20 / 5)), " rad/s")
print("연습  wind_torque를 40으로 바꾸면 각속도가 다가가는 값은 어떻게 바뀌나요?")

print("\n6. 건물 단열   T′ = (A(t) − T)/τ, T(0) = 24 °C")
print(f"자정부터 시간을 셉니다. 냉난방을 끈 건물의 열 시정수 τ는 {thermal_tau}시간입니다.")
print("바깥 기온 A(t) = 24 + 8 cos(π(t − 14)/12)는 오후 2시에 가장 높습니다.")
for t in [14, 16, 24]:
    compare(building, [24, 0], t, 1, room_exact(t), " °C")
print("연습  오후 2시와 4시의 실내 온도를 비교하세요. thermal_tau를 1과 5로 바꿔서도 비교해 보세요.")

print("\n7. 배터리 보호막 성장(SEI)   dx/ds = 2k(1 − x), k = 0.3, x(0) = 0")
print("보호막의 양 x와 시간 t는 단위가 없습니다. s = √t로 바꾸면 t = 0에서 √t로 나누는 일을 피할 수 있습니다.")
print("여기서 h는 s의 간격입니다. 마지막 s = 4는 원래 시간 t = 16에 해당합니다.")
compare(sei, [0], 4, 0.5, 1 - exp(-2 * 0.3 * 4), "", clock="s")
print("연습  t = s²입니다. s가 0, 1, 2, 3으로 늘어날 때 t의 간격은 각각 얼마인가요?")
