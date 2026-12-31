"""동역학과 힘의 작용 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
import math


# 힘과 가속도    a = F/m,   v = at,   s = at²/2
# x = 시간 t   [0, 5] s   간격 0.1
# 반환값 순서  가속도 m/s², 속력 m/s, 거리 m
def lab1(x):
    a = (12-4)/4
    return (a, a*x, a*x*x/2)


# 일과 운동에너지    K = mv²/2,   K = 180 − 30s   (J)
# x = 제동 거리 s   [0, 6] m   간격 0.1
# 반환값 순서  남은 양 J, 감소량 J, 속력 m/s
def lab2(x):
    initial = 10*6**2/2
    removed = 30*x
    left = initial-removed
    return (left, removed, math.sqrt(2*left/10))


# 충격량과 운동량    J = 24T/2,   v = 1 + J/6
# x = 지속 시간 T   [0.5, 4] s   간격 0.25
# 반환값 순서  충격량 N·s, 나중 속력 m/s, 나중 운동량 kg·m/s
def lab3(x):
    impulse = 24*x/2
    momentum = 6+impulse
    return (impulse, momentum/6, momentum)


# 토크와 회전    τ = 8r,   ω = 2τ/I,   K = Iω²/2
# x = 작용 반지름 r   [0.05, 0.5] m   간격 0.01
# 반환값 순서  토크 N·m, 각속도 rad/s, 에너지 J
def lab4(x):
    inertia = 2
    torque = 8*x
    omega = torque/inertia*2
    return (torque, omega, inertia*omega**2/2)


# 포물선 운동과 도달 거리    R = v² sin(2θ)/g,   H = v² sin²θ/(2g)
# x = 발사각 θ   [5, 85] °   간격 5
# y = 속력 v   [5, 20] m/s   간격 1
# 반환값 순서  도달 거리 R m, 최고 높이 H m, 비행 시간 s
def lab5(x, y):
    a=math.radians(x)
    w=y*math.sin(a)
    return y*y*math.sin(2*a)/10,w*w/20,w/5


# 정지 마찰의 한계와 미끄럼    Fₛ,max = μₛN,   Fₖ = 0.75μₛN
# x = 수평 힘 F   [0, 80] N   간격 2
# y = 정지 마찰계수   [0.2, 0.6]    간격 0.05
# 반환값 순서  초기 가속도 m/s², 마찰력 크기 N, 정지 한계 N
def lab6(x, y):
    limit=round(100*y,8)
    f=x if x<=limit else 0.75*limit
    return (x-f)/10,f,limit


# 충돌과 반발계수    v₁ + v₂ = u,   v₂ − v₁ = eu
# x = 반발계수 e   [0, 1]    간격 0.05
# y = 접근 속력 u   [1, 10] m/s   간격 1
# 반환값 순서  운동에너지 감소 J, 첫 수레 속도 m/s, 둘째 수레 속도 m/s
def lab7(x, y):
    v=(1-x)*y/2
    return (1-x*x)*y*y/2,v,y-v


# 구심력과 각운동량 보존    L = mr²ω,   F = mrω²
# x = 최종 반지름 r   [0.5, 2] m   간격 0.1
# y = 초기 각속도   [1, 6] rad/s   간격 1
# 반환값 순서  토크 없을 때 힘 N, 각속도 고정 시 힘 N, 토크 없을 때 ω rad/s
def lab8(x, y):
    w=y/(x*x)
    return x*w*w,x*y*y,w


if __name__ == "__main__":
    print('1. 힘과 가속도')
    print('전동기가 수레를 오른쪽으로 12 N의 힘으로 당깁니다. 왼쪽으로 작용하는 4 N은 케이블의 저항력입니다. 두 힘은 일정하며 전동기 내부 손실은 무시합니다.')
    print('출발 후 2초와 4초에 전동기가 한 일과 수레가 얻은 운동에너지를 비교하세요. 차이는 어디서 생길까요?')
    for x in [2, 4]:
        print(f'  시간 t = {x} s')
        for name, value in zip(['가속도 m/s²', '속력 m/s', '거리 m'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. 일과 운동에너지')
    print('운반차가 잃는 운동에너지의 80%를 배터리에 저장하고 나머지는 열이 된다고 가정합니다. 일정한 제동력과 변환 효율을 쓰는 단순 모형입니다.')
    print('제동 거리 3 m에서 6 m까지 추가로 저장되는 에너지는 얼마일까요? 멈출 때까지 발생한 열도 계산하세요.')
    for x in [3, 6]:
        print(f'  제동 거리 s = {x} m')
        for name, value in zip(['남은 양 J', '감소량 J', '속력 m/s'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 충격량과 운동량')
    print('파력 모형의 6 kg 슬라이더가 1 m/s로 움직일 때 파도가 같은 방향으로 밉니다. 발전기를 분리하고 알짜힘을 강의의 삼각형으로 근사합니다.')
    print('파도가 미는 시간이 1초에서 2초로 늘어나면 슬라이더가 얻는 운동에너지도 두 배가 될까요?')
    for x in [1, 2]:
        print(f'  지속 시간 T = {x} s')
        for name, value in zip(['충격량 N·s', '나중 속력 m/s', '나중 운동량 kg·m/s'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. 토크와 회전')
    print('전동기로 바퀴를 돌려 회전 에너지를 저장합니다. 같은 바퀴를 정지 상태에서 2초간 8 N으로 밀되 힘을 가하는 반지름만 바꿉니다.')
    print('작용 반지름이 0.25 m에서 0.5 m로 바뀌면 각속도와 저장 에너지는 각각 몇 배가 될까요?')
    for x in [0.25, 0.5]:
        print(f'  작용 반지름 r = {x} m')
        for name, value in zip(['토크 N·m', '각속도 rad/s', '에너지 J'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 포물선 운동과 도달 거리')
    print('물방울이 분사구와 같은 높이의 수조로 갑니다. 분사 속력은 10 m/s이고 평평한 천장은 분사구 위 3 m에 있어요.')
    print('30°와 60°의 자유 비행 거리를 비교하고 어느 경로가 천장에 닿는지 판단하세요.')
    for x, y in [(30, 10), (60, 10)]:
        print(f'  발사각 θ = {x} ° · 속력 v = {y} m/s')
        for name, value in zip(['도달 거리 R m', '최고 높이 H m', '비행 시간 s'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 정지 마찰의 한계와 미끄럼')
    print('수평 시험대에 정지한 배터리 운반대를 모터로 당깁니다. 정지 마찰계수는 0.4, 운동 마찰계수는 0.3이고 다른 저항은 없어요.')
    print('각각 40 N과 50 N을 일정하게 가할 때 출발 후 첫 1초간 모터가 한 일을 비교하세요.')
    for x, y in [(40, 0.4), (50, 0.4)]:
        print(f'  수평 힘 F = {x} N · 정지 마찰계수 = {y}')
        for name, value in zip(['초기 가속도 m/s²', '마찰력 크기 N', '정지 한계 N'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. 충돌과 반발계수')
    print('저장 장치 모형의 이동 추 두 개를 수레로 나타냅니다. 첫 수레가 4 m/s로 정지한 둘째 수레에 부딪혀요.')
    print('반발계수 0.5와 1인 완충기에서 두 수레가 잃은 운동에너지를 비교하세요.')
    for x, y in [(0.5, 4), (1, 4)]:
        print(f'  반발계수 e = {x} · 접근 속력 u = {y} m/s')
        for name, value in zip(['운동에너지 감소 J', '첫 수레 속도 m/s', '둘째 수레 속도 m/s'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. 구심력과 각운동량 보존')
    print('질량이 없는 회전팔 끝의 추 하나가 처음 4 rad/s로 돕니다. 마찰은 무시하고 추를 옮긴 뒤 두 운전 방식의 장력을 비교해요.')
    print('반지름을 1 m에서 0.5 m로 줄이면 각 방식의 장력은 얼마가 될까요?')
    for x, y in [(1, 4), (0.5, 4)]:
        print(f'  최종 반지름 r = {x} m · 초기 각속도 = {y} rad/s')
        for name, value in zip(['토크 없을 때 힘 N', '각속도 고정 시 힘 N', '토크 없을 때 ω rad/s'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
