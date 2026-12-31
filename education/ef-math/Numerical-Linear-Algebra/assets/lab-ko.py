"""수치선형대수학 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
import math


# 두 식에서 한 미지수를 지우기    p + q = a,   2p + 3q = b
# x = 둘째 측정 b   [6, 24] kW   간격 0.5
# y = 첫 측정 a   [3, 8] kW   간격 0.5
# 반환값 순서  둘째 전력 q kW, 첫 전력 p kW
def lab1(x, y):
    q=x-2*y
    return q,y-q


# 작은 피벗과 반올림 오차    εp + q = 1,   p + q = 2,   ε = 10⁻ᵏ
# x = 지수 k   [1, 8]    간격 1
# y = 유효숫자 d   [2, 6]    간격 1
# 반환값 순서  교환 전 오차 kW, 교환 후 오차 kW, 교환 전 p kW
def lab2(x, y):
    def rnd(t):
        return float(format(t,'.'+str(int(y))+'g'))
    m=10**int(x)
    e=1/m
    q=rnd(rnd(2-m)/rnd(1-m))
    p=rnd(rnd(1-q)/e)
    s=rnd(rnd(1-2*e)/rnd(1-e))
    best=rnd(2-s)
    exact=1/(1-e)
    return abs(p-exact),abs(best-exact),p


# 삼각행렬로 나누어 다시 풀기    A = LU,   Lz = b,   UT = z
# x = 첫 열입력 a   [0, 12] W   간격 0.5
# y = 둘째 열입력 c   [0, 8] W   간격 1
# 반환값 순서  첫 온도 상승 K, 둘째 온도 상승 K, 중간값 z₂ W
def lab3(x, y):
    z=y+x/2
    t=z/1.5
    return (x+t)/2,t,z


# 잔차와 실제 오차의 차이    r = b − Aẑ = A(z − ẑ)
# x = 신호 차 d   [0, 0.2] kW   간격 0.01
# y = 둘째 감도 s   [0.01, 0.2]    간격 0.01
# 반환값 순서  실제 오차 크기 kW, 잔차 크기 kW, 둘째 추정 전력 kW
def lab4(x, y):
    e=x/y
    return e,x,1+e


# 거의 평행한 식과 조건수    κ∞(A) = ‖A‖∞ ‖A⁻¹‖∞ = (2+δ)²/δ,   δ > 0
# x = 감도 차 δ   [0.01, 0.4]    간격 0.01
# y = 측정 변화 η   [0.01, 0.1] kW   간격 0.01
# 반환값 순서  전력 오차 kW, 조건수, 둘째 추정 전력 kW
def lab5(x, y):
    e=y/x
    return e,(2+x)**2/x,2+e


# 투영을 빼서 직교화하기    r = b − (q₁ᵀb)q₁,   q₂ = r/‖r‖₂
# x = 첫 신호값 x   [0, 10] V   간격 0.25
# y = 둘째 신호값 y   [0, 10] V   간격 1
# 반환값 순서  나머지 길이 V, 공통 성분 V, 내적 V
def lab6(x, y):
    a=(x+y)/2
    return math.hypot(x-a,y-a),a,math.sqrt(2)*a


# QR 분해와 최소제곱 직선    A = QR,   Rβ = Qᵀb,   Aᵀ(b−Aβ) = 0
# x = 중간 전력 x   [0, 10] kW   간격 0.25
# y = 끝 전력 y   [2, 10] kW   간격 1
# 반환값 순서  잔차 제곱합 kW², 기울기 kW/h, 절편 kW
def lab7(x, y):
    s=(y-2)/2
    a=(2+x+y)/3-s
    return (2-a)**2+(x-a-s)**2+(y-a-2*s)**2,s,a


# 동시 갱신과 순차 갱신    u = 1−a + av,   v = 1−a + au
# x = 반복 횟수 k   [0, 12]    간격 1
# y = 결합 계수 a   [0.1, 1.2]    간격 0.1
# 반환값 순서  동시 v 오차 %, 순차 v 오차 %
def lab8(x, y):
    u=v=p=q=0.0
    for _ in range(int(x)):
        u,v=1-y+y*v,1-y+y*u
        p=1-y+y*q
        q=1-y+y*p
    return 100*abs(1-v),100*abs(1-q)


# 희소행렬과 행 단위 압축    nnz = 3n−2,   B = 12 nnz + 4(n+1)
# x = 미지수 수 n   [3, 35]    간격 1
# 반환값 순서  압축 저장 B, 전체 저장 B, 0이 아닌 항
def lab9(x):
    count=3*x-2
    return 12*count+4*(x+1),8*x*x,count


# 공액기울기법의 두 탐색 방향    p₀ᵀAp₁ = 0,   α = (pᵀr)/(pᵀAp)
# x = 열컨덕턴스 비 k   [1, 20]    간격 1
# 반환값 순서  최급강하 잔차 %, 공액법 잔차 %, 첫 보폭 K/W
def lab10(x):
    a=2/(1+x)
    r=1-a
    if x==1:
        return 0,0,a
    u=r+r*r
    v=-r+r*r
    step=r*(u-v)/(u*u+x*v*v)
    cg=math.hypot(r-step*u,-r-step*x*v)/math.sqrt(2)
    return 100*r*r,100*cg,a


# 거듭제곱법과 지배 고유값    v(new) = Av/‖Av‖₂,   λ̂ = vᵀAv
# x = 반복 횟수 k   [0, 16]    간격 1
# y = 둘째 고유값 μ   [1, 4] s⁻²   간격 0.25
# 반환값 순서  고유값 추정 s⁻², 성분 비 h, 잔차 길이 s⁻²
def lab11(x, y):
    u=v=1/math.sqrt(2)
    for _ in range(int(x)):
        a=4*u
        b=y*v
        size=math.hypot(a,b)
        u,v=a/size,b/size
    lam=4*u*u+y*v*v
    return lam,v/u,math.hypot((4-lam)*u,(y-lam)*v)


# 특잇값 분해와 저랭크 근사    A = UΣVᵀ,   A₁ = σ₁u₁v₁ᵀ
# x = 가운데 편차 b   [0, 5] K   간격 0.25
# y = 바깥 편차 a   [4, 10] K   간격 1
# 반환값 순서  제곱합 보존율 %, 첫 특잇값 K, 복원 오차 K
def lab12(x, y):
    s=2*y
    t=math.sqrt(2)*x
    return 100*s*s/(s*s+t*t),s,t


if __name__ == "__main__":
    print('1. 두 식에서 한 미지수를 지우기')
    print('첫 계기는 두 회로 전력의 합, 둘째는 각각 2배와 3배 한 합을 표시합니다. 두 회로는 발전만 하며 측정 잡음은 없다고 가정해요.')
    print('첫 계기가 5 kW로 고정된 채 둘째가 12에서 14 kW가 되면 각 출력은 어떻게 바뀔까요?')
    for x, y in [(12, 5), (14, 5)]:
        print(f'  둘째 측정 b = {x} kW · 첫 측정 a = {y} kW')
        for name, value in zip(['둘째 전력 q kW', '첫 전력 p kW'], lab1(x, y)):
            print(f"    {name} = {value:.8g}")
    print('2. 작은 피벗과 반올림 오차')
    print('두 회로의 총전력은 2 kW입니다. 보조 센서는 첫 전력에 ε을 곱하고 둘째를 더해 1 kW를 읽어요. 계산 중 세 자리만 유지합니다.')
    print('k가 2에서 5로 커질 때 행 교환 여부에 따른 첫 전력의 오차를 비교하세요.')
    for x, y in [(2, 3), (5, 3)]:
        print(f'  지수 k = {x} · 유효숫자 d = {y}')
        for name, value in zip(['교환 전 오차 kW', '교환 후 오차 kW', '교환 전 p kW'], lab2(x, y)):
            print(f"    {name} = {value:.8g}")
    print('3. 삼각행렬로 나누어 다시 풀기')
    print('두 부품은 서로 연결되고 각각 기준 온도의 냉각판에도 연결돼요. 세 경로의 열컨덕턴스(온도차 1 K당 전달되는 열률)는 각각 1 W/K라서 첫 점의 방열량은 T₁ + (T₁−T₂) W입니다.')
    print('첫 발열량이 6 W일 때 둘째를 0에서 3 W로 올리면 각 온도 상승은 얼마가 될까요?')
    for x, y in [(6, 0), (6, 3)]:
        print(f'  첫 열입력 a = {x} W · 둘째 열입력 c = {y} W')
        for name, value in zip(['첫 온도 상승 K', '둘째 온도 상승 K', '중간값 z₂ W'], lab3(x, y)):
            print(f"    {name} = {value:.8g}")
    print('4. 잔차와 실제 오차의 차이')
    print('기준 전원으로 두 입력을 각 1 kW에 맞춥니다. 계측 신호와 전력을 같은 단위로 표시하며 감도만 다릅니다.')
    print('신호 차가 0.02 kW일 때 감도 0.1과 0.01에서 둘째 전력 추정값을 비교하세요.')
    for x, y in [(0.02, 0.1), (0.02, 0.01)]:
        print(f'  신호 차 d = {x} kW · 둘째 감도 s = {y}')
        for name, value in zip(['실제 오차 크기 kW', '잔차 크기 kW', '둘째 추정 전력 kW'], lab4(x, y)):
            print(f"    {name} = {value:.8g}")
    print('5. 거의 평행한 식과 조건수')
    print('두 발전기의 합은 5 kW입니다. 둘째 계기는 둘째 발전기만 1+δ배로 읽습니다. 이 계기에만 0.02 kW의 편차가 있어요.')
    print('감도 차가 0.1에서 0.01로 좁아지면 두 추정 전력과 조건수가 어떻게 변할까요?')
    for x, y in [(0.1, 0.02), (0.01, 0.02)]:
        print(f'  감도 차 δ = {x} · 측정 변화 η = {y} kW')
        for name, value in zip(['전력 오차 kW', '조건수', '둘째 추정 전력 kW'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 투영을 빼서 직교화하기')
    print('발전기 양쪽 센서의 출력 전압을 한 쌍으로 기록해요. 두 채널에 같은 크기로 들어온 성분을 제거하고 남은 차동 신호를 살펴봅니다.')
    print('두 기록 (6,2) V와 (4,4) V에서 공통 성분과 남은 벡터의 길이를 비교하세요.')
    for x, y in [(6, 2), (4, 4)]:
        print(f'  첫 신호값 x = {x} V · 둘째 신호값 y = {y} V')
        for name, value in zip(['나머지 길이 V', '공통 성분 V', '내적 V'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. QR 분해와 최소제곱 직선')
    print('일정 간격으로 측정한 세 출력에 같은 가중치를 둡니다. 처음과 끝은 각각 2, 6 kW이고 가운데만 달라져요.')
    print('중간 측정이 4 kW에서 7 kW로 바뀌면 기울기와 잔차 제곱합은 어떻게 변할까요?')
    for x, y in [(4, 6), (7, 6)]:
        print(f'  중간 전력 x = {x} kW · 끝 전력 y = {y} kW')
        for name, value in zip(['잔차 제곱합 kW²', '기울기 kW/h', '절편 kW'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. 동시 갱신과 순차 갱신')
    print('두 점은 이웃과 기준판에 같은 열컨덕턴스로 연결돼 a = 0.5입니다. 실제 온도 상승 10 K로 각 상승량을 나누어 u와 v를 만들어요.')
    print('두 번과 네 번 반복한 뒤 둘째 온도의 절대오차를 각각 비교하세요.')
    for x, y in [(2, 0.5), (4, 0.5)]:
        print(f'  반복 횟수 k = {x} · 결합 계수 a = {y}')
        for name, value in zip(['동시 v 오차 %', '순차 v 오차 %'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
    print('9. 희소행렬과 행 단위 압축')
    print('온도 계산기가 막대의 내부 격자점에 대한 계수행렬을 저장합니다. 배열 자체의 바이트만 세고 벡터와 관리용 메모리는 제외해요.')
    print('내부 점을 10개에서 20개로 늘리면 두 저장 방식의 메모리는 각각 얼마나 늘까요?')
    for x in [10, 20]:
        print(f'  미지수 수 n = {x}')
        for name, value in zip(['압축 저장 B', '전체 저장 B', '0이 아닌 항'], lab9(x)):
            print(f"    {name} = {value:.8g}")
    print('10. 공액기울기법의 두 탐색 방향')
    print('서로 독립인 두 발열체가 1 W씩 열을 냅니다. 방열 경로의 열컨덕턴스는 1과 k W/K예요. 두 걸음 뒤 잔차 길이를 처음 길이로 나눠 비교해요.')
    print('k가 3에서 9로 늘면 최급강하법과 공액기울기법에서 남는 잔차 비율은 얼마일까요?')
    for x in [3, 9]:
        print(f'  열컨덕턴스 비 k = {x}')
        for name, value in zip(['최급강하 잔차 %', '공액법 잔차 %', '첫 보폭 K/W'], lab10(x)):
            print(f"    {name} = {value:.8g}")
    print('11. 거듭제곱법과 지배 고유값')
    print('감쇠를 무시한 지지대에서 질량으로 나눈 강성의 고유값은 고유 각진동수의 제곱입니다. 모드 좌표로 나타낸 행렬의 고유값은 4와 2 s⁻²예요.')
    print('한 번과 세 번 반복한 뒤 높은 고유 각진동수의 추정값을 비교하세요.')
    for x, y in [(1, 2), (3, 2)]:
        print(f'  반복 횟수 k = {x} · 둘째 고유값 μ = {y} s⁻²')
        for name, value in zip(['고유값 추정 s⁻²', '성분 비 h', '잔차 길이 s⁻²'], lab11(x, y)):
            print(f"    {name} = {value:.8g}")
    print('12. 특잇값 분해와 저랭크 근사')
    print('바깥 센서 두 개는 기준보다 항상 4 K 높아요. 가운데 센서는 기준보다 b만큼 높았다가 그만큼 낮아집니다. 가장 큰 특잇값 하나만 사용해 복원해요.')
    print('b가 1 K에서 4 K로 커지면 제곱합 보존율과 복원 오차는 어떻게 달라질까요?')
    for x, y in [(1, 4), (4, 4)]:
        print(f'  가운데 편차 b = {x} K · 바깥 편차 a = {y} K')
        for name, value in zip(['제곱합 보존율 %', '첫 특잇값 K', '복원 오차 K'], lab12(x, y)):
            print(f"    {name} = {value:.8g}")
