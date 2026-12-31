"""계산기하학 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
import math


# 점의 방향 판정    D = 6y − 2 × 3,   d = |D| / √40
# x = 점 P의 높이 y   [-2, 4] m   간격 0.25
# 반환값 순서  D m², 수직 거리 d m
def lab1(x):
    cross = 6*x-2*3
    return (cross, abs(cross)/math.hypot(6,2))


# 볼록껍질    u = max(0, h − 4),   A = 24 + 3u
# x = 점 P의 높이 h   [1, 7] m   간격 0.25
# 반환값 순서  꼭짓점, 넓이 m², 둘레 m
def lab2(x):
    u = max(0,x-4)
    return (5 if u>0 else 4, 24+3*u, 14+2*math.hypot(3,u))


# 최근접점과 보로노이    dₐ² = (x−1)² + (y−1)²,   3x + y = 14
# x = 가로 위치 x   [0, 8] m   간격 0.25
# y = 세로 위치 y   [0, 4] m   간격 0.25
# 반환값 순서  A까지 m, B까지 m
def lab3(x, y):
    a = math.hypot(x-1,y-1)
    b = math.hypot(x-7,y-3)
    return (a, b)


# 신발끈 넓이 공식    2A = |Σ(xᵢ yᵢ₊₁ − yᵢ xᵢ₊₁)|
# x = 윗점 가로 위치 x   [0, 8] m   간격 0.5
# 반환값 순서  부호 있는 합 m², 넓이 m²
def lab4(x):
    points = [(0,0),(8,0),(8,3),(x,6),(0,4),(0,0)]
    total = sum(a*d-b*c for (a,b),(c,d) in zip(points,points[1:]))
    return (total, abs(total)/2)


# 선분 교차와 공선 예외    h = 0: L = max(0, min(6,x+1) − max(0,x−1))
# x = 중점 x   [-2, 8] m   간격 0.5
# y = 반높이 h   [0, 3] m   간격 0.5
# 반환값 순서  판정 번호, 겹친 길이 L m
def lab5(x, y):
    if y>0:
        return (2 if 0<x<6 else int(x in (0,6))),0
    d=min(6,x+1)-max(0,x-1)
    return (3 if d>0 else int(d==0)),max(0,d)


# 점의 다각형 내부 판정    P ∉ ∂Ω, N mod 2 = 1 ⇒ P ∈ int(Ω)
# x = 가로 x   [-1, 7] m   간격 0.5
# y = 세로 y   [-1, 7] m   간격 0.5
# 반환값 순서  판정 번호, 오른쪽 교차 수
def lab6(x, y):
    edges=[(0,0),(2,2),(4,2),(6,0)]
    n=sum(a>x and low<=y<6 for a,low in edges)
    on=any(x==a and low<=y<=6 for a,low in edges)
    on=on or (y==0 and 0<=x<=6) or (y==2 and 2<=x<=4)
    on=on or (y==6 and (0<=x<=2 or 4<=x<=6))
    return (0 if on else 2*(n%2)-1),n


# 다각형 자르기와 삼각분할    h = 6 − s/2,   A = 6s/2 + hs/2
# x = 절단 위치 s   [0.5, 6] m   간격 0.25
# 반환값 순서  남은 넓이 m², 교점 높이 h m, 둘째 삼각형 m²
def lab7(x):
    h=6-x/2
    return (6+h)*x/2,h,h*x/2


# 최근접 쌍과 동률    d² = min(36, x² + y², (x − 6)² + y²)
# x = 가로 x   [0, 6] m   간격 0.5
# y = 세로 y   [0, 8] m   간격 0.5
# 반환값 순서  최소 거리 d m, 동률 쌍 수, 최소 제곱거리 m²
def lab8(x, y):
    d=[36,x*x+y*y,(x-6)**2+y*y]
    m=min(d)
    return math.sqrt(m),d.count(m),m


if __name__ == "__main__":
    print('1. 점의 방향 판정')
    print('냉각수 주 배관은 A(0, 0)와 B(6, 2)를 잇는 직선 구간입니다. 장치 P(3, y)에서 주 배관까지 장애물 없이 가장 짧게 분기합니다.')
    print('여분의 관이 1.5 m입니다. 장치 높이를 2 m에서 3 m로 옮기면 두 위치에서 모두 연결할 수 있을까요?')
    for x in [2, 3]:
        print(f'  점 P의 높이 y = {x} m')
        for name, value in zip(['D m²', '수직 거리 d m'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. 볼록껍질')
    print('에너지 저장 시설의 다섯 지점을 모두 둘러싸는 가장 짧은 볼록 경계에 계측 케이블을 놓습니다. 연결 여유는 무시하고 케이블은 21 m입니다.')
    print('가운데 지점 P의 높이가 5 m일 때와 6 m일 때 모두 케이블이 충분한가요?')
    for x in [5, 6]:
        print(f'  점 P의 높이 h = {x} m')
        for name, value in zip(['꼭짓점', '넓이 m²', '둘레 m'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 최근접점과 보로노이')
    print('충전 지점 P를 A 또는 B의 전원에 직선으로 연결합니다. 같은 전류와 같은 종류의 배선을 가정하고, 왕복 배선 손실을 편도 거리 1 m당 2 W로 잡습니다.')
    print('y = 2 m에서 x를 3 m에서 6 m로 옮기면 선호 전원이 바뀔까요? 새 위치에서 전원을 바꾸면 손실이 얼마나 줄까요?')
    for x, y in [(3, 2), (6, 2)]:
        print(f'  가로 위치 x = {x} m · 세로 위치 y = {y} m')
        for name, value in zip(['A까지 m', 'B까지 m'], lab3(x, y)):
            print(f"    {name} = {value:.8g}")
    print('4. 신발끈 넓이 공식')
    print('수평 지붕의 75%를 태양광 모듈로 덮을 수 있다고 가정합니다. 모듈의 면적당 정격 출력은 0.2 kW/m²이고 개별 모듈 크기의 제약은 무시합니다.')
    print('윗점의 가로 위치를 2 m에서 6 m로 바꾸면 정격 출력이 5.8 kW 이상인 배치는 어느 쪽인가요?')
    for x in [2, 6]:
        print(f'  윗점 가로 위치 x = {x} m')
        for name, value in zip(['부호 있는 합 m²', '넓이 m²'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 선분 교차와 공선 예외')
    print('평면 설계에서 두 냉각 배관의 중심선을 선분으로 표시합니다. 같은 높이의 직선 배관만 고려하며 두께와 연결구 길이는 무시합니다.')
    print('중점 x를 6 m에 두고 h를 1 m에서 0 m로 낮추면 접촉 형태와 겹친 길이는 어떻게 될까요?')
    for x, y in [(6, 1), (6, 0)]:
        print(f'  중점 x = {x} m · 반높이 h = {y} m')
        for name, value in zip(['판정 번호', '겹친 길이 L m'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 점의 다각형 내부 판정')
    print('열교환기 덮개의 왼쪽 아래 모서리가 원점입니다. 파낸 부분은 통로이고 센서 중심은 덮개 내부에만 허용합니다. 센서 크기는 무시합니다.')
    print('높이 4 m에서 가로 위치를 1 m에서 3 m로 옮겨도 설치할 수 있을까요?')
    for x, y in [(1, 4), (3, 4)]:
        print(f'  가로 x = {x} m · 세로 y = {y} m')
        for name, value in zip(['판정 번호', '오른쪽 교차 수'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. 다각형 자르기와 삼각분할')
    print('평평한 지붕에서 잘라 남긴 구역 전체를 단열합니다. 단열 전후의 열손실률 차이가 단위 면적당 5 W로 일정하고 이음부 영향은 무시합니다.')
    print('절단 위치를 4 m에서 6 m로 바꾸면 줄일 수 있는 열손실률이 얼마나 늘까요?')
    for x in [4, 6]:
        print(f'  절단 위치 s = {x} m')
        for name, value in zip(['남은 넓이 m²', '교점 높이 h m', '둘째 삼각형 m²'], lab7(x)):
            print(f"    {name} = {value:.8g}")
    print('8. 최근접 쌍과 동률')
    print('지중 열교환기 세 곳의 중심 간격을 비교합니다. 이 연습의 설계 목표를 모든 쌍에서 5.5 m 이상으로 정합니다. 실제 지반과 열간섭은 따로 모형화하지 않습니다.')
    print('C를 (3,4)에서 (3,6)으로 옮기면 간격 목표를 만족할까요? 좌표 단위는 m입니다.')
    for x, y in [(3, 4), (3, 6)]:
        print(f'  가로 x = {x} m · 세로 y = {y} m')
        for name, value in zip(['최소 거리 d m', '동률 쌍 수', '최소 제곱거리 m²'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
