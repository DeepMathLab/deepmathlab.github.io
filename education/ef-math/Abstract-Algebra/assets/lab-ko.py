"""추상대수학 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
from math import hypot


# 회전과 역원    R⁴ = I,   R · R³ = I
# x = 회전 수 n   [0, 4]    간격 1
# 반환값 순서  가로 위치 m, 세로 위치 m, 추가 회전 수
def lab1(x):
    points = [(1, 1), (-1, 1), (-1, -1), (1, -1)]
    a, b = points[x % 4]
    return (a, b, (-x) % 4)


# 합성의 순서    R(x, y) = (−y, x),   F(x, y) = (x, −y)
# x = 회전 수 n   [0, 4]    간격 1
# 반환값 순서  파란 점 x m, 주황 점 x m, 두 점 거리 m
def lab2(x):
    a, b = 2, 1
    u, v = 2, -1
    for _ in range(x):
        a, b = -b, a
        u, v = -v, u
    return (a, u, hypot(a - u, -b - v))


# 순열과 순환    1 → 2 → 3 → 1,   (a, b, c) → (c, a, b)
# x = 경과 시간   [0, 9] h   간격 1
# 반환값 순서  장치 1 kWh, 장치 2 kWh, 장치 3 kWh
def lab3(x):
    totals = [0, 0, 0]
    for hour in range(x):
        for i in range(3):
            totals[i] += (6, 3, 0)[(i - hour) % 3]
    return tuple(totals)


# 다항식의 환    (1 + z)(1 + bz) = 1 + (1 + b)z + bz²
# x = 둘째 단계의 가중치 b   [0, 4]    간격 0.25
# 반환값 순서  즉시, 1시간 뒤, 2시간 뒤
def lab4(x):
    return (1, 1 + x, x)


# 연산의 닫힘과 반례    S = {0,1,…,8},   a ⊕ b = min(8,a + b)
# x = 첫 명령 a   [0, 8] kW   간격 1
# y = 둘째 명령 b   [0, 8] kW   간격 1
# 반환값 순서  제한한 합 kW, 보통 합 kW, 초과분 kW
def lab5(x, y):
    s=x+y
    return min(s,8),s,max(0,s-8)


# 원소의 위수와 부분군    ord(Rᵏ) = min{m ∈ ℕ⁺ ∶ mk ≡ 0 (mod n)}
# x = 이동 칸 k   [0, 12]    간격 1
# y = 자리 수 n   [4, 12]    간격 1
# 반환값 순서  위수, 미방문 자리
def lab6(x, y):
    m=1
    while (m*x)%y:
        m+=1
    return m,y-m


# 준동형과 핵    φ(Rᵏ) = (−1)ᵏ,   φ(RᵃRᵇ) = φ(Rᵃ)φ(Rᵇ)
# x = 첫 회전 수 a   [0, 8]    간격 1
# y = 추가 회전 수 b   [0, 4]    간격 1
# 반환값 순서  최종 표시, 표시의 곱, 최종 각도 °
def lab7(x, y):
    return (-1)**int(x+y),(-1)**int(x)*(-1)**int(y),90*((x+y)%4)


# 다항식의 분배법칙과 상쇄    (2+t)(3−t)+(2+t)(1+at)=(2+t)(4+(a−1)t)
# x = 설정 t   [0, 2]    간격 0.1
# y = 기울기 a   [0, 2] A   간격 0.25
# 반환값 순서  전체 전력 W, 첫 전력 W, 둘째 전력 W
def lab8(x, y):
    p=(2+x)*(3-x)
    q=(2+x)*(1+y*x)
    return p+q,p,q


if __name__ == "__main__":
    print('1. 회전과 역원')
    print('태양광 실험의 센서 틀은 반시계 방향으로만 90°씩 돌릴 수 있습니다. 모형에서 한 번 회전할 때마다 2 J를 씁니다.')
    print('이미 한 번 돌린 경우와 두 번 돌린 경우에 처음으로 돌아가는 데 추가로 필요한 에너지를 비교하세요.')
    for x in [1, 2]:
        print(f'  회전 수 n = {x}')
        for name, value in zip(['가로 위치 m', '세로 위치 m', '추가 회전 수'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. 합성의 순서')
    print('태양광 설비의 열화상에서 고온점 하나를 지도에 옮깁니다. 영상 좌표는 미터로 환산했고 기준 동작은 회전 후 반사입니다.')
    print('회전과 반사를 바꿔 적용하면 n이 1과 2일 때 위치 오차가 각각 1 m 이내일까요?')
    for x in [1, 2]:
        print(f'  회전 수 n = {x}')
        for name, value in zip(['파란 점 x m', '주황 점 x m', '두 점 거리 m'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 순열과 순환')
    print('같은 충전기 세 대가 6, 3, 0 kW의 부하를 매시간 순환하여 맡습니다. 교체 시간과 손실을 무시합니다.')
    print('시작 후 2시간과 3시간에 충전기별 누적 전력량의 최댓값과 최솟값 차이를 구하세요.')
    for x in [2, 3]:
        print(f'  경과 시간 = {x} h')
        for name, value in zip(['장치 1 kWh', '장치 2 kWh', '장치 3 kWh'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. 다항식의 환')
    print('작업에 필요한 12 kWh를 한 시간씩 세 구간에 배분합니다. 연속한 두 배분 단계의 가중치를 곱한 뒤, 세 막대의 합으로 나눠 전체 에너지를 보존합니다.')
    print('b가 1에서 2로 바뀌면 마지막 시간에 배정된 에너지가 얼마나 달라질까요?')
    for x in [1, 2]:
        print(f'  둘째 단계의 가중치 b = {x}')
        for name, value in zip(['즉시', '1시간 뒤', '2시간 뒤'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 연산의 닫힘과 반례')
    print('두 충전 요청을 합쳐 최대 8 kW로 공급합니다. 두 요청은 한 시간 동안 일정하며 충전 손실을 무시합니다.')
    print('둘째 요청이 4 kW일 때 첫 요청을 3 kW에서 6 kW로 높이면 공급하지 못한 전력량은 얼마나 늘까요?')
    for x, y in [(3, 4), (6, 4)]:
        print(f'  첫 명령 a = {x} kW · 둘째 명령 b = {y} kW')
        for name, value in zip(['제한한 합 kW', '보통 합 kW', '초과분 kW'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 원소의 위수와 부분군')
    print('열두 자리가 있는 검사대에서 출발 자리를 포함해 도달한 자리마다 최초 한 번만 태양전지를 검사합니다. 한 번에 2 J를 쓰며 회전 에너지는 제외합니다.')
    print('네 칸씩 이동할 때와 다섯 칸씩 이동할 때 첫 복귀까지 검사한 전지 수와 에너지를 비교하세요.')
    for x, y in [(4, 12), (5, 12)]:
        print(f'  이동 칸 k = {x} · 자리 수 n = {y}')
        for name, value in zip(['위수', '미방문 자리'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. 준동형과 핵')
    print('수평 편광 빛이 처음에 수평인 이상적인 편광판으로 들어옵니다. 입사 광출력은 6 W입니다. 축이 수평이면 전부 통과하고 수직이면 차단됩니다.')
    print('추가 회전은 한 번으로 고정합니다. 첫 회전 수를 한 번에서 두 번으로 바꾸면 투과 광출력은 얼마가 될까요?')
    for x, y in [(1, 1), (2, 1)]:
        print(f'  첫 회전 수 a = {x} · 추가 회전 수 b = {y}')
        for name, value in zip(['최종 표시', '표시의 곱', '최종 각도 °'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. 다항식의 분배법칙과 상쇄')
    print('직류 전원에 두 전자 부하를 병렬로 연결합니다. 두 부하의 단자 전압이 같고 전류가 위 식을 따르며 배선 손실은 무시합니다.')
    print('a = 1 A로 두고 설정을 1에서 2로 바꾸면 전류 합과 전력 합이 어떻게 될까요?')
    for x, y in [(1, 1), (2, 1)]:
        print(f'  설정 t = {x} · 기울기 a = {y} A')
        for name, value in zip(['전체 전력 W', '첫 전력 W', '둘째 전력 W'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
