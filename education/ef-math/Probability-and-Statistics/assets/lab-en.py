"""Probability and statistics lab
Run   python3 lab-en.py
Predict the result of each experiment before you run the file.
After trying the exercises, set show_answers to True to see the solutions.
"""

from math import sqrt

show_answers = False


# 1. Availability of three wind turbines
def turbine_chances(p):
    # At a given instant each turbine is independently available with probability p.
    one_case = p * p * (1 - p)
    # The unavailable turbine can be A, B or C, giving three distinct cases.
    exactly_two = 3 * one_case
    all_three = p ** 3
    return exactly_two, all_three


p = 0.8
two, three = turbine_chances(p)
print("1. Number X of available turbines")
print(f"Only A and B available   {p} × {p} × (1 − {p}) = {p*p*(1-p):.3f}")
print(f"P(X = 2) = 3 × {p*p*(1-p):.3f} = {two:.3f}")
print(f"P(X = 3) = {p}³ = {three:.3f}")
print(f"P(X ≥ 2) = {two:.3f} + {three:.3f} = {two+three:.1%}")

# 2. Mean and population variance of four readings
values = [2, 4, 4, 6]  # kW
count = len(values)
mean = sum(values) / count
print("\n2. How far are the power readings from the mean?")
print(f"Mean   {sum(values)} / {count} = {mean:g} kW")
squares = []
for value in values:
    squared = (value - mean) ** 2
    squares.append(squared)
    print(f"({value} − {mean:g})² = {squared:g} kW²")
# These four values are the full population. Divide by four.
variance = sum(squares) / count
print(f"Population variance   {sum(squares):g} / {count} = {variance:g} kW²")

# 3. Use 10,000 units and 90% sensitivity. Enter both rates as percentages.
def alarm_counts(fault_percent, false_percent):
    faulty = 10000 * fault_percent / 100
    true_alarms = 0.9 * faulty
    false_alarms = (10000 - faulty) * false_percent / 100
    return true_alarms, false_alarms


print("\n3. Expected alarm counts and fault probability given an alarm")
for fault, false_rate in [(1, 5), (2, 4), (2, 1)]:
    true, false = alarm_counts(fault, false_rate)
    print(f"Fault rate {fault}%    False alarm rate {false_rate}%")
    print(f"True alarms {true:g}    False alarms {false:g}    P(F | A) = {true/(true+false):.2%}")


# 4. Standard error of a proportion for independent observations
def standard_error(p, n):
    return sqrt(p * (1 - p) / n)


print("\n4. Sampling variation at 80% availability")
for trials in [25, 60, 65, 100]:
    se = standard_error(0.8, trials)
    print(f"n = {trials}    SE = {100 * se:.2f} percentage points")

print("\nExercise 1. If each availability rises to 90%, what is the chance of at least two?")
print("Exercise 2. Add 1 kW to every reading. What happens to the mean and variance?")
print("Exercise 3. How many alarms are expected at a 2% fault rate and 1% false alarm rate?")
print("Exercise 4. Without rounding to multiples of five, how many trials give a standard error of five percentage points?")
if show_answers:
    a, b = turbine_chances(0.9)
    print(f"1. {a:.3f} + {b:.3f} = {a+b:.1%}")
    shifted = [v + 1 for v in values]
    new_mean = sum(shifted) / count
    new_variance = sum((v - new_mean) ** 2 for v in shifted) / count
    print(f"2. Mean = {new_mean:g} kW, population variance = {new_variance:g} kW²")
    print("   The mean also rises by 1 kW, leaving each deviation unchanged.")
    print(f"3. Total expected alarms = {sum(alarm_counts(2, 1)):g}")
    print(f"4. n = (40/5)² = 64    SE = {100 * standard_error(0.8, 64):g} percentage points")
