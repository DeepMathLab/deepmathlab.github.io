"""복소해석학 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
import math


# 복소평면과 크기    Z = 3 + iX,   |Z| = √(9 + X²)
# x = 리액턴스 X   [-4, 4] Ω   간격 0.25
# 반환값 순서  크기 Ω, 전류 A
def lab1(x):
    magnitude = math.hypot(3,x)
    return (magnitude, 12/magnitude)


# 곱셈과 위상 회전    S = 4 + 4(cos θ + i sin θ)
# x = 위상 차 θ   [0, 180] °   간격 5
# 반환값 순서  실수부 V, 허수부 V, 합의 크기 V
def lab2(x):
    a = 4+4*math.cos(math.radians(x))
    b = 4*math.sin(math.radians(x))
    return (a, b, math.hypot(a,b))


# 복소미분과 방향    Q = [(z+h)² − z²]/h = 2z + h
# x = 걸음 크기 |h|   [0.02, 1]    간격 0.02
# y = 걸음 방향   [0, 360] °   간격 30
# 반환값 순서  Re Q, Im Q, 거리
def lab3(x, y):
    h = x*complex(math.cos(math.radians(y)), math.sin(math.radians(y)))
    z = 1+1j
    q = ((z+h)**2-z**2)/h
    return (q.real, q.imag, abs(q-2*z))


# 원호 위의 복소적분    z(t) = cos t + i sin t,  0 ≤ t ≤ θ (rad),  ∫ dz/z = iθ
# x = 회전 각도   [0, 360] °   간격 15
# 반환값 순서  적분 실수부, 적분 허수부, 원주 비율 %
def lab4(x):
    theta = math.radians(x)
    return (0, theta, 100*theta/(2*math.pi))


# 극형식과 두 제곱근    z = 4∠θ,   w = ±2∠(θ/2),   w² = z
# x = 목표 위상 θ   [0, 360] °   간격 15
# 반환값 순서  근의 실수부, 근의 허수부, 근의 위상 °
def lab5(x):
    a=math.radians(x/2)
    return 2*math.cos(a),2*math.sin(a),x/2


# 코시–리만 방정식    uₓ = vᵧ,   uᵧ = −vₓ,   f(z) = z + a z̄
# x = 켤레 계수 a   [-1, 1]    간격 0.1
# 반환값 순서  차분몫 차이, 실축 방향, 허축 방향
def lab6(x):
    return 2*abs(x),1+x,1-x


# 테일러 다항식과 수렴 반지름    H = 1/(1 + it),   Sₙ = Σₖ₌₀ⁿ (−it)ᵏ
# x = 차수 n   [0, 10]    간격 1
# y = 주파수비 t   [0, 1.4]    간격 0.1
# 반환값 순서  상대오차 %, 절대오차
def lab7(x, y):
    e=y**(x+1)
    return 100*e,e/math.sqrt(1+y*y)


# 유수와 닫힌 경로의 적분    f(z) = c/(z − a),   ∮ f dz = 2πi c N
# x = 극의 거리 d   [0, 8] m   간격 1
# y = 반지름 r   [0.5, 7.5] m   간격 1
# 반환값 순서  순 열유출률 W, 감김수 N
def lab8(x, y):
    if x==y: raise ValueError("Pole on contour / 극이 경로 위에 있습니다")
    n=int(x<y)
    return 60*n,n


if __name__ == "__main__":
    print('1. 복소평면과 크기')
    print('사인파 전원의 실효 전압은 12 V이고 직렬 부하의 저항은 3 Ω입니다. 이 모형에서 전류의 실효값은 12/|Z|입니다.')
    print('리액턴스를 −4 Ω에서 0 Ω으로 바꾸면 전류와 저항에서의 열 발생률은 어떻게 변할까요?')
    for x in [-4, 0]:
        print(f'  리액턴스 X = {x} Ω')
        for name, value in zip(['크기 Ω', '전류 A'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. 곱셈과 위상 회전')
    print('한 발전기 모형에서 두 코일이 각각 같은 주파수로 실효 전압 4 V를 만듭니다. 직렬로 더한 전압을 4 Ω 저항에 걸고 내부 손실은 무시합니다.')
    print('위상 차가 0°에서 120°로 커지면 저항의 소비 전력은 처음의 몇 배가 될까요?')
    for x in [0, 120]:
        print(f'  위상 차 θ = {x} °')
        for name, value in zip(['실수부 V', '허수부 V', '합의 크기 V'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 복소미분과 방향')
    print('발전기 진동 센서의 두 신호를 단위 없는 복소수 z로 묶고 제곱하는 신호 처리 모형입니다. z = 1 + i에서 입력 변화 h에 대한 출력 변화의 근삿값은 2zh입니다.')
    print('걸음 방향을 0°에 두세요. 걸음 크기를 0.2에서 0.1로 줄이면 출력 변화의 절대오차가 0.015 이하가 될까요?')
    for x, y in [(0.2, 0), (0.1, 0)]:
        print(f'  걸음 크기 |h| = {x} · 걸음 방향 = {y} °')
        for name, value in zip(['Re Q', 'Im Q', '거리'], lab3(x, y)):
            print(f"    {name} = {value:.8g}")
    print('4. 원호 위의 복소적분')
    print('얇은 원판 중심에서 120 W의 열이 모든 방향으로 균일하게 퍼지는 정상 상태입니다. 표면 손실은 없습니다. 반지름 1 m의 원호를 통해 바깥으로 나가는 열의 비율은 원주 비율입니다.')
    print('원호가 90°와 180°일 때 각각 50 W 이상이 통과할까요? 적분의 허수부로 확인하세요.')
    for x in [90, 180]:
        print(f'  회전 각도 = {x} °')
        for name, value in zip(['적분 실수부', '적분 허수부', '원주 비율 %'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 극형식과 두 제곱근')
    print('전력 계측기의 같은 주파수에서 동일한 선형 증폭기 두 개를 직렬로 연결합니다. 전체 복소 이득은 각 단계 이득의 곱이고 크기는 4입니다.')
    print('전체 목표 위상을 120°에서 240°로 바꾸면 첫 근을 따르는 각 단계의 위상과 실수부는 어떻게 될까요?')
    for x in [120, 240]:
        print(f'  목표 위상 θ = {x} °')
        for name, value in zip(['근의 실수부', '근의 허수부', '근의 위상 °'], lab5(x)):
            print(f"    {name} = {value:.8g}")
    print('6. 코시–리만 방정식')
    print('교류 계측기의 직교하는 두 전압 채널에 실축과 허축 방향으로 각각 5 V 변화를 따로 가합니다. 두 채널의 무차원 이득은 위 차분몫과 같습니다.')
    print('a를 0.2에서 0으로 보정하면 두 출력 변화량의 크기 차이는 얼마나 줄어들까요?')
    for x in [0.2, 0]:
        print(f'  켤레 계수 a = {x}')
        for name, value in zip(['차분몫 차이', '실축 방향', '허축 방향'], lab6(x)):
            print(f"    {name} = {value:.8g}")
    print('7. 테일러 다항식과 수렴 반지름')
    print('기준 주파수 100 Hz인 필터를 50 Hz에서 사용합니다. 복소 전압 응답의 상대오차를 10% 이하로 맞추려 합니다. 입력 전압은 0이 아닙니다.')
    print('일차식과 삼차식 중 어느 쪽이 기준을 충족할까요?')
    for x, y in [(1, 0.5), (3, 0.5)]:
        print(f'  차수 n = {x} · 주파수비 t = {y}')
        for name, value in zip(['상대오차 %', '절대오차'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. 유수와 닫힌 경로의 적분')
    print('얇은 판에서 60 W 점열원의 열이 방사형으로 퍼집니다. 두께를 포함한 열류 성분을 f = qₓ − iqᵧ로 쓰면 c = 60/(2π) W입니다. 다른 열원과 손실은 없습니다.')
    print('반지름 2.5 m인 원에서 열원의 중심 거리가 2 m에서 4 m로 바뀌면 순 열유출률은 어떻게 될까요?')
    for x, y in [(2, 2.5), (4, 2.5)]:
        print(f'  극의 거리 d = {x} m · 반지름 r = {y} m')
        for name, value in zip(['순 열유출률 W', '감김수 N'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
