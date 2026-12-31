"""정수론 · Deep-Math Lab at KENTECH · Python 3.9+
실행하면 응용 문제의 시작 조건과 비교 조건을 차례로 보여 줍니다.
각 입력은 웹 슬라이더와 같은 눈금으로 바꿔 보세요. 영상에 나오는 다른 값은 추가로 탐구할 수 있습니다.
"""
from math import gcd, lcm


# 몫과 나머지    n = 5q + r,   0 ≤ r < 5
# x = 부품 수 n   [1, 25]    간격 1
# 반환값 순서  몫 q, 나머지 r
def lab1(x):
    return divmod(x, 5)


# 약수와 소수    n = d × h
# x = 타일 수 n   [2, 24]    간격 1
# 반환값 순서  양의 약수 수, d, h
def lab2(x):
    pairs = [k for k in range(1, x + 1) if x % k == 0]
    d = max(k for k in pairs if k * k <= x)
    return (len(pairs), d, x // d)


# 최대공약수    g = gcd(18, b),   N = 18/g + b/g
# x = 둘째 길이 b   [6, 24] m   간격 1
# 반환값 순서  최장 길이 g m, 전체 조각 N
def lab3(x):
    length = gcd(18, x)
    return (length, 18 // length + x // length)


# 주기와 최소공배수    L = lcm(4, b)
# x = 둘째 주기 b   [2, 10] min   간격 1
# 반환값 순서  재회 L min, 첫째 주기 수, 둘째 주기 수
def lab4(x):
    repeat = lcm(4, x)
    return (repeat, repeat // 4, repeat // x)


# 소인수의 지수와 약수 개수    N = 2ᵃ × 3ᵇ,   τ(N) = (a + 1)(b + 1)
# x = 둘의 지수 a   [0, 6]    간격 1
# y = 셋의 지수 b   [0, 3]    간격 1
# 반환값 순서  약수 개수, 부품 수 N
def lab5(x, y):
    return (x+1)*(y+1),2**x*3**y


# 홀수의 합과 제곱수    n² − (n − 1)² = 2n − 1
# x = 한 변 칸 수 n   [1, 15]    간격 1
# 반환값 순서  새 칸 수, 전체 칸 수
def lab6(x):
    return 2*x-1,x*x


# 시작이 다른 주기와 합동식    t ≡ 0 (mod 4), t ≡ d (mod 6), d ≤ t < 24
# x = 시작 차 d   [0, 11] min   간격 1
# 반환값 순서  동시 신호 수, 둘째 신호 수
def lab7(x):
    times=range(int(x),24,6)
    return sum(t%4==0 for t in times),len(times)


# 정수 조건이 있는 배치    3a + 5b = P,   a,b ∈ {0,1,2,…}
# x = 목표 P   [1, 40] kW   간격 1
# 반환값 순서  가능한 조합, 검토한 후보
def lab8(x):
    n=int(x//5)+1
    return sum((x-5*b)%3==0 for b in range(n)),n


if __name__ == "__main__":
    print('1. 몫과 나머지')
    print('모듈 한 장은 일정한 조건에서 300 W를 냅니다. 이 모형에서는 다섯 장을 한 조로 완성해야만 그 조의 전력을 사용합니다. 손실은 무시합니다.')
    print('모듈 수가 14장에서 15장으로 늘면 사용 가능한 출력은 얼마나 증가할까요?')
    for x in [14, 15]:
        print(f'  부품 수 n = {x}')
        for name, value in zip(['몫 q', '나머지 r'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. 약수와 소수')
    print('한 변이 1 m인 정사각형 태양열 집열판을 모두 써서 빈틈없는 직사각형을 만듭니다. 바깥 테두리에만 단열재를 붙입니다.')
    print('집열판이 13개와 14개일 때 가장 짧은 테두리는 각각 몇 미터일까요?')
    for x in [13, 14]:
        print(f'  타일 수 n = {x}')
        for name, value in zip(['양의 약수 수', 'd', 'h'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. 최대공약수')
    print('발전소 모형의 배선 두 묶음을 자투리 없이 똑같은 길이로 자릅니다. 가장 긴 길이를 쓰고 각 조각 양 끝에 단자를 하나씩 붙입니다.')
    print('18 m와 함께 쓰는 둘째 길이를 12 m에서 13 m로 바꾸면 단자는 몇 개 더 필요할까요?')
    for x in [12, 13]:
        print(f'  둘째 길이 b = {x} m')
        for name, value in zip(['최장 길이 g m', '전체 조각 N'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. 주기와 최소공배수')
    print('두 펌프는 함께 출발한 뒤 4분과 b분 간격으로 각각 켜지며 매번 10초간 2 kW씩 씁니다. 시각은 정확하고 다른 부하는 없습니다.')
    print('첫 가동이 끝난 뒤 15분 시점까지 두 펌프가 동시에 다시 켜져 4 kW가 필요한지 b가 6분과 7분일 때 비교하세요.')
    for x in [6, 7]:
        print(f'  둘째 주기 b = {x} min')
        for name, value in zip(['재회 L min', '첫째 주기 수', '둘째 주기 수'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. 소인수의 지수와 약수 개수')
    print('발전기용 센서를 매번 같은 수만큼 시험합니다. 한 번에 1개도 가능하고 전부를 동시에 시험해도 됩니다. 남는 센서는 없어야 합니다.')
    print('센서가 12개에서 72개로 늘면 가능한 시험 묶음 크기는 몇 가지 늘까요?')
    for x, y in [(2, 1), (3, 2)]:
        print(f'  둘의 지수 a = {x} · 셋의 지수 b = {y}')
        for name, value in zip(['약수 개수', '부품 수 N'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. 홀수의 합과 제곱수')
    print('모든 칸에 정격 2 W인 발열 소자가 하나씩 있습니다. 전원은 각 소자를 정격으로 동시에 구동한다고 가정합니다.')
    print('한 변을 4칸에서 6칸으로 늘리면 전력이 얼마나 더 필요할까요?')
    for x in [4, 6]:
        print(f'  한 변 칸 수 n = {x}')
        for name, value in zip(['새 칸 수', '전체 칸 수'], lab6(x)):
            print(f"    {name} = {value:.8g}")
    print('7. 시작이 다른 주기와 합동식')
    print('두 풍력 계측기가 매 신호에 자료 한 건씩을 보냅니다. 동시 전송 때마다 별도 중계기가 한 번 작동해 3 J를 씁니다. 신호 길이는 무시합니다.')
    print('관측 시작부터 24분 직전까지 d가 1분일 때와 2분일 때 중계기 에너지를 비교하세요.')
    for x in [1, 2]:
        print(f'  시작 차 d = {x} min')
        for name, value in zip(['동시 신호 수', '둘째 신호 수'], lab7(x)):
            print(f"    {name} = {value:.8g}")
    print('8. 정수 조건이 있는 배치')
    print('부하 시험대에는 3 kW와 5 kW 저항기가 충분합니다. 각 저항기는 끄거나 정격으로 켜며 전체 전력은 각 정격의 합으로 봅니다.')
    print('15 kW에서 30 kW로 목표를 높이면 조합 수와 필요한 최소 대수는 어떻게 바뀔까요?')
    for x in [15, 30]:
        print(f'  목표 P = {x} kW')
        for name, value in zip(['가능한 조합', '검토한 후보'], lab8(x)):
            print(f"    {name} = {value:.8g}")
