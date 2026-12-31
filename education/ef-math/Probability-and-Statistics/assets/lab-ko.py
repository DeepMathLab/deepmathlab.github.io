"""확률과 통계학 실험
실행 방법   python3 lab-ko.py
각 실험의 결과를 먼저 예상하고 출력값과 비교하세요.
연습 문제를 푼 뒤 show_answers를 True로 바꾸면 풀이가 나옵니다.
"""

from math import sqrt

show_answers = False


# 1. 풍력 발전기 세 대의 가동 가능 확률
def turbine_chances(p):
    # 한 시점에 각 발전기의 가동 가능 확률은 p이고 세 상태는 서로 독립입니다.
    one_case = p * p * (1 - p)
    # 가동 불가인 한 대가 A, B, C 중 누구인지에 따라 세 경우로 나뉩니다.
    exactly_two = 3 * one_case
    all_three = p ** 3
    return exactly_two, all_three


p = 0.8
two, three = turbine_chances(p)
print("1. 가동 가능한 발전기 수 X")
print(f"A, B만 가동 가능   {p} × {p} × (1 − {p}) = {p*p*(1-p):.3f}")
print(f"P(X = 2) = 3 × {p*p*(1-p):.3f} = {two:.3f}")
print(f"P(X = 3) = {p}³ = {three:.3f}")
print(f"P(X ≥ 2) = {two:.3f} + {three:.3f} = {two+three:.1%}")

# 2. 네 측정값의 평균과 모분산
values = [2, 4, 4, 6]  # kW
count = len(values)
mean = sum(values) / count
print("\n2. 전력 측정값이 평균과 얼마나 다를까요?")
print(f"평균   {sum(values)} / {count} = {mean:g} kW")
squares = []
for value in values:
    squared = (value - mean) ** 2
    squares.append(squared)
    print(f"({value} − {mean:g})² = {squared:g} kW²")
# 네 값을 모집단 전체로 보므로 개수 4로 나눕니다.
variance = sum(squares) / count
print(f"모분산   {sum(squares):g} / {count} = {variance:g} kW²")

# 3. 설비 10,000대, 고장 감지율 90%. 두 입력은 백분율입니다.
def alarm_counts(fault_percent, false_percent):
    faulty = 10000 * fault_percent / 100
    true_alarms = 0.9 * faulty
    false_alarms = (10000 - faulty) * false_percent / 100
    return true_alarms, false_alarms


print("\n3. 예상 경보 수와 경보 중 실제 고장 비율")
for fault, false_rate in [(1, 5), (2, 4), (2, 1)]:
    true, false = alarm_counts(fault, false_rate)
    print(f"고장률 {fault}%    오경보율 {false_rate}%")
    print(f"실제 고장 경보 {true:g}    오경보 {false:g}    P(F | A) = {true/(true+false):.2%}")


# 4. 독립 관찰에서 표본 비율의 표준오차
def standard_error(p, n):
    return sqrt(p * (1 - p) / n)


print("\n4. 가동률 80%일 때 표본 비율의 흔들림")
for trials in [25, 60, 65, 100]:
    se = standard_error(0.8, trials)
    print(f"n = {trials}    SE = {100 * se:.2f} 퍼센트포인트")

print("\n연습 1. 가동 가능 확률이 각각 90%라면 적어도 두 대가 가동 가능할 확률은?")
print("연습 2. 네 측정값에 모두 1 kW를 더하면 평균과 모분산은 어떻게 될까요?")
print("연습 3. 고장률 2%, 오경보율 1%에서 전체 예상 경보 수는 얼마인가요?")
print("연습 4. 5회씩 늘리지 않아도 된다면 표준오차가 5퍼센트포인트에 닿는 관찰 횟수는?")
if show_answers:
    a, b = turbine_chances(0.9)
    print(f"1. {a:.3f} + {b:.3f} = {a+b:.1%}")
    shifted = [v + 1 for v in values]
    new_mean = sum(shifted) / count
    new_variance = sum((v - new_mean) ** 2 for v in shifted) / count
    print(f"2. 평균 = {new_mean:g} kW, 모분산 = {new_variance:g} kW²")
    print("   평균도 1 kW만큼 올라가므로 각 편차는 그대로입니다.")
    print(f"3. 전체 예상 경보 수 = {sum(alarm_counts(2, 1)):g}")
    print(f"4. n = (40/5)² = 64    SE = {100 * standard_error(0.8, 64):g} 퍼센트포인트")
