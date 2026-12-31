"""텐서해석학 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
import math


# 응력과 면의 방향    n = (u, v),   t = (4u + 2v, 2u + 4v)
# x = 법선 각도 θ   [0, 90] °   간격 5
# 반환값 순서  x 성분 kPa, y 성분 kPa, 크기 kPa
def lab1(x):
    a = math.radians(x)
    u, v = math.cos(a), math.sin(a)
    p, q = 4*u + 2*v, 2*u + 4*v
    return (p, q, math.hypot(p, q))


# 축을 돌려 본 변형률    ε(θ) = 400 cos²θ + 100 sin²θ   (µε)
# x = 센서 각도 θ   [0, 90] °   간격 5
# 반환값 순서  A µε, B µε, 합 µε
def lab2(x):
    a = math.radians(x)
    u = 400*math.cos(a)**2 + 100*math.sin(a)**2
    return (u, 500-u, 500)


# 주응력 찾기    (8 − λ)(2 − λ) = s²,   λ = 5 ± √(9 + s²)
# x = 전단응력 s   [0, 6] MPa   간격 0.25
# 반환값 순서  최대 MPa, 최소 MPa
def lab3(x):
    d = math.sqrt(9+x*x)
    return (5+d, 5-d)


# 방향에 따른 열전도    q = −K ∇T = (−k, −2)
# x = 가로 열전도율 k   [1, 6] W/(m·K)   간격 0.25
# 반환값 순서  x 성분 W/m², y 성분 W/m², 크기 W/m²
def lab4(x):
    return (-x, -2, math.hypot(x, 2))


# 좌표 회전과 응력의 불변량    S′ = QᵀSQ,   tr S′ = a + 2
# x = 축 회전각   [0, 90] °   간격 5
# y = 첫 주응력 a   [3, 10] kPa   간격 1
# 반환값 순서  첫 수직응력 kPa, 둘째 수직응력 kPa, 대각합 kPa
def lab5(x, y):
    c=math.cos(math.radians(x))
    p=2+(y-2)*c*c
    return p,y+2-p,y+2


# 이중축약과 응력의 일률    p = σ : D = 40 + 2τd
# x = 전단 속도 성분 d   [-20, 20] ×10⁻³ s⁻¹   간격 1
# y = 전단응력 τ   [1, 5] kPa   간격 1
# 반환값 순서  전체 일률 밀도 W/m³, 전단 기여 W/m³
def lab6(x, y):
    s=2*x*y
    return 40+s,s


# 재료축을 돌릴 때의 열유속    K = Q diag(k,2) Qᵀ,   q = −K∇T
# x = 섬유 각도   [-90, 90] °   간격 5
# y = 섬유 전도율 k   [2, 10] W/(m·K)   간격 1
# 반환값 순서  세로 열유속 W/m², 가로 열유속 W/m²
def lab7(x, y):
    a=math.radians(x)
    return (y-2)*math.sin(2*a),4+2*(y-2)*math.cos(a)**2


# 변형률에서 응력으로 가는 4차 텐서    σᵢⱼ = Σₖₗ Cᵢⱼₖₗ εₖₗ
# x = 길이 변형률   [0, 8] ‰   간격 0.5
# y = 푸아송비 ν   [0, 0.4]    간격 0.05
# 반환값 순서  길이 응력 MPa, 폭 응력 MPa
def lab8(x, y):
    p=15*x/(1-y*y)
    return p,y*p


if __name__ == "__main__":
    print('1. 응력과 면의 방향')
    print('터빈 모형의 부품에서 넓이가 같은 두 작은 절단면을 비교합니다. 응력은 강의의 행렬로 일정하며 각 면의 넓이는 0.02 m²입니다.')
    print('힘 밀도의 크기(kPa)에 1000과 면적 0.02 m²를 곱하면 힘(N)이 됩니다. 법선 각도를 0°에서 45°로 돌리면 면에 작용하는 합력의 크기가 몇 N 늘어날까요?')
    for x in [0, 45]:
        print(f'  법선 각도 θ = {x} °')
        for name, value in zip(['x 성분 kPa', 'y 성분 kPa', '크기 kPa'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. 축을 돌려 본 변형률')
    print('지지판에 길이 200 mm인 센서 A와 B를 직각으로 붙입니다. A는 가로축에서 30° 기울어져 있고 두 센서가 판의 작은 변형을 그대로 따른다고 가정합니다.')
    print('A의 각도가 30°일 때와 45°일 때 두 센서가 늘어나는 길이의 차이를 mm로 비교하세요.')
    for x in [30, 45]:
        print(f'  센서 각도 θ = {x} °')
        for name, value in zip(['A µε', 'B µε', '합 µε'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 주응력 찾기')
    print('발전기 지지판의 두 모의 실험에서 가로와 세로의 인장응력은 8 MPa와 2 MPa로 같습니다. 전단응력만 바꿉니다.')
    print('전단응력을 0 MPa에서 4 MPa로 높입니다. 가장 큰 평면 내 주응력이 몇 퍼센트 증가하는지 계산하세요.')
    for x in [0, 4]:
        print(f'  전단응력 s = {x} MPa')
        for name, value in zip(['최대 MPa', '최소 MPa'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. 방향에 따른 열전도')
    print('냉각판 내부에서 왼쪽을 법선으로 하는 가상의 단면 넓이는 0.5 m²입니다. 외부에서 강의의 온도 기울기를 유지하고 열유속은 단면 전체에서 일정합니다.')
    print('가로 열전도율 k를 1에서 4 W/(m·K)로 바꾸면 왼쪽으로 통과하는 열전달률은 몇 W만큼 증가할까요?')
    for x in [1, 4]:
        print(f'  가로 열전도율 k = {x} W/(m·K)')
        for name, value in zip(['x 성분 W/m²', 'y 성분 W/m²', '크기 W/m²'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 좌표 회전과 응력의 불변량')
    print('평면 응력이 균일한 모형 지지판의 주응력은 6, 2 kPa입니다. 서로 직각인 두 방향의 수직응력을 한 쌍으로 기록해요.')
    print('첫 축이 30°에서 60°로 돌 때 두 눈금과 평균은 어떻게 바뀔까요?')
    for x, y in [(30, 6), (60, 6)]:
        print(f'  축 회전각 = {x} ° · 첫 주응력 a = {y} kPa')
        for name, value in zip(['첫 수직응력 kPa', '둘째 수직응력 kPa', '대각합 kPa'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 이중축약과 응력의 일률')
    print('부피 0.05 m³인 완충재 전체에 같은 순간 응력과 변형률 속도가 걸립니다. 전단응력은 2 kPa예요.')
    print('전단 성분 d가 5에서 −5로 바뀌면 완충재 전체의 응력 일률은 얼마나 달라질까요?')
    for x, y in [(5, 2), (-5, 2)]:
        print(f'  전단 속도 성분 d = {x} ×10⁻³ s⁻¹ · 전단응력 τ = {y} kPa')
        for name, value in zip(['전체 일률 밀도 W/m³', '전단 기여 W/m³'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. 재료축을 돌릴 때의 열유속')
    print('위쪽을 양으로 잡고 면적 0.5 m²인 수평 단면을 통과하는 열을 봅니다. 단면 전체에서 기울기는 (−2,0) K/m이고 k = 8 W/(m·K)예요.')
    print('섬유를 45°에서 −45°로 바꾸면 위쪽으로 전달되는 부호 있는 열전달률은 어떻게 바뀔까요?')
    for x, y in [(45, 8), (-45, 8)]:
        print(f'  섬유 각도 = {x} ° · 섬유 전도율 k = {y} W/(m·K)')
        for name, value in zip(['세로 열유속 W/m²', '가로 열유속 W/m²'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. 변형률에서 응력으로 가는 4차 텐서')
    print('모형 뒷판의 폭을 고정하고 길이를 0.5% 늘립니다. 두 후보 재료의 E는 모두 15 GPa이고 탄성 범위라고 가정합니다.')
    print('ν가 0인 재료와 0.25인 재료에서 틀이 유지해야 하는 폭 방향 응력을 비교하세요.')
    for x, y in [(5, 0), (5, 0.25)]:
        print(f'  길이 변형률 = {x} ‰ · 푸아송비 ν = {y}')
        for name, value in zip(['길이 응력 MPa', '폭 응력 MPa'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
