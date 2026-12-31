"""위상수학 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
from math import pi


# 길과 연결 성분    C = 5 − E
# x = 최대 간격   [0, 4] km   간격 1
# 반환값 순서  선 E, 성분 C, 도달한 부하
def lab1(x):
    gaps = [2, 3, 4, 1]
    links = sum(gap <= x for gap in gaps)
    reached = next((i for i, gap in enumerate(gaps) if gap > x), 4)
    return (links, 5 - links, reached)


# 그물망의 고리    L = E − V + 1
# x = 추가 연결   [0, 3]    간격 1
# 반환값 순서  점 V, 선 E, 독립 고리
def lab2(x):
    vertices = 6
    edges = 5 + x
    return (vertices, edges, edges - vertices + 1)


# 고리의 연속 변형    (x, y) → (ax/2, y),   A = 2πa
# x = 가로 반지름 a   [1, 5] cm   간격 0.1
# 반환값 순서  고리 수, 안쪽 넓이 cm²
def lab3(x):
    return (1, 2 * pi * x)


# 한 점을 감는 횟수    W = Δθ / 360°
# x = 중심 이동 c   [0, 5] cm   간격 1
# 반환값 순서  감김수 W, 방향 변화 °, 최단 거리 cm
def lab4(x):
    if x == 2.5:
        raise ValueError("c = 2.5 cm에서 경로가 원점을 지나 감김수가 정의되지 않습니다. Winding is undefined at c = 2.5 cm because the path crosses the origin.")
    turns = int(x < 2.5)
    return (turns, 360 * turns, abs(x - 2.5))


# 열린 공과 경계    m = r − d(c,p),  p ∈ B(c,r) ⇔ m ∈ (0,∞)
# x = 중심 거리 d   [0, 10] cm   간격 0.5
# y = 반지름 r   [1, 8] cm   간격 1
# 반환값 순서  여유 m cm, 내부면 1
def lab5(x, y):
    m=y-x
    return m,int(m>0)


# 역상으로 보는 연속성    f(t) = at + 1,  f⁻¹((1,b)) = (0,(b−1)/a)
# x = 상한 b   [2, 10] V   간격 1
# y = 기울기 a   [1, 4] V/A   간격 1
# 반환값 순서  입력 상한 A, 구간 중점 A
def lab6(x, y):
    u=(x-1)/y
    return u,u/2


# 곡면의 오일러 지표    χ = V − E + F = 2n − 3n + (n + 2)
# x = 밑면 변 수 n   [3, 12]    간격 1
# 반환값 순서  모서리 E, 면 F, 오일러 지표
def lab7(x):
    e=3*x
    f=x+2
    return e,f,2*x-e+f


# 뫼비우스 띠와 경계 성분    k = 2q + r,   B = 2 − r,   L = 2s/B
# x = 반 바퀴 수 k   [0, 8]    간격 1
# y = 긴 변 s   [1, 6] m   간격 1
# 반환값 순서  한 경계 길이 m, 경계 성분 수
def lab8(x, y):
    b=2-x%2
    return 2*y/b,b


if __name__ == "__main__":
    print('1. 길과 연결 성분')
    print('왼쪽 전원이 8 kW를 공급할 수 있고 나머지 네 지점은 각각 2 kW가 필요합니다. 연결된 선의 용량은 충분하며 손실은 무시합니다.')
    print('설치 한도를 2 km에서 3 km로 늘리면 총 몇 킬로와트의 수요를 더 충족할까요?')
    for x in [2, 3]:
        print(f'  최대 간격 = {x} km')
        for name, value in zip(['선 E', '성분 C', '도달한 부하'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. 그물망의 고리')
    print('처음 다섯 선은 길이가 각각 2 km인 열수송관입니다. 주황색 첫째 선은 왼쪽 양 끝을 잇고 둘째 선은 가운데를 잇습니다. 관의 통과 가능 여부만 살핍니다.')
    print('추가 관이 0개와 1개일 때 관 하나가 막혀도 모든 지점을 오갈 수 있는지 비교하세요. 추가 길이도 구하세요.')
    for x in [0, 1]:
        print(f'  추가 연결 = {x}')
        for name, value in zip(['점 V', '선 E', '독립 고리'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 고리의 연속 변형')
    print('열교환기의 타원형 통로에 물이 흐릅니다. 평균 유속이 10 cm/s로 일정할 때 초당 통과 부피는 단면적과 평균 유속의 곱입니다.')
    print('가로 반지름을 2 cm에서 3 cm로 늘리면 유량이 몇 퍼센트 증가할까요?')
    for x in [2, 3]:
        print(f'  가로 반지름 a = {x} cm')
        for name, value in zip(['고리 수', '안쪽 넓이 cm²'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. 한 점을 감는 횟수')
    print('원점을 지나는 전선 한 가닥에 종이 밖을 향해 6 A가 흐릅니다. 이상적인 고리 센서가 감김수에 전류를 곱한 값을 표시한다고 가정합니다.')
    print('중심을 2 cm에서 3 cm로 옮기면 최단 거리와 센서 표시가 각각 어떻게 바뀔까요?')
    for x in [2, 3]:
        print(f'  중심 이동 c = {x} cm')
        for name, value in zip(['감김수 W', '방향 변화 °', '최단 거리 cm'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 열린 공과 경계')
    print('충전 시험에서 두 코일 중심의 수평 거리가 5 cm 미만일 때만 측정값을 채택합니다. 원형 영역의 크기는 시험자가 정합니다.')
    print('중심 거리가 3 cm에서 5 cm로 늘면 두 측정값 중 어느 것을 채택할까요?')
    for x, y in [(3, 5), (5, 5)]:
        print(f'  중심 거리 d = {x} cm · 반지름 r = {y} cm')
        for name, value in zip(['여유 m cm', '내부면 1'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 역상으로 보는 연속성')
    print('입력 전류 t에 대해 센서 전압은 1 V에 전류와 기울기 a의 곱을 더한 값입니다. 전압이 두 한계 사이에 있을 때만 기록합니다.')
    print('상한과 기울기를 각각 7 V, 2 V/A에서 9 V, 4 V/A로 바꾸면 2 A를 계속 기록할까요?')
    for x, y in [(7, 2), (9, 4)]:
        print(f'  상한 b = {x} V · 기울기 a = {y} V/A')
        for name, value in zip(['입력 상한 A', '구간 중점 A'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. 곡면의 오일러 지표')
    print('닫힌 각기둥 모양의 축열조 외피를 면마다 한 장씩 조립합니다. 모서리 한 곳당 이음매 검사에 전력량 2 Wh가 든다고 가정합니다.')
    print('사각기둥에서 팔각기둥으로 바꾸면 검사 전력량과 오일러 지표는 어떻게 달라질까요?')
    for x in [4, 8]:
        print(f'  밑면 변 수 n = {x}')
        for name, value in zip(['모서리 E', '면 F', '오일러 지표'], lab7(x)):
            print(f"    {name} = {value:.8g}")
    print('8. 뫼비우스 띠와 경계 성분')
    print('늘어나지 않는 절연 띠의 한 경계 성분 전체에 길이 1 m당 4 W를 내는 가열선을 놓습니다. 이음부 길이와 겹침은 무시합니다.')
    print('긴 변 3 m인 띠에서 반 바퀴 수를 1에서 4로 늘리면 가열 전력은 어떻게 될까요?')
    for x, y in [(1, 3), (4, 3)]:
        print(f'  반 바퀴 수 k = {x} · 긴 변 s = {y} m')
        for name, value in zip(['한 경계 길이 m', '경계 성분 수'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
