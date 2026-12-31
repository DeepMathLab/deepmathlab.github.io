"""Linear algebra lab
Run   python3 lab-en.py
Predict the result of each experiment before you run the file.
After trying the exercises, set show_answers to True to see the solutions.
"""

from math import hypot

show_answers = False


# 1. Find the run times of two machines
# Rows represent sources 1 and 2. Columns represent machines A and B.
power = ((2, 1), (1, 3))  # kW


def hours(a, b):
    # 2x + y = a, x + 3y = b
    # Twice the second equation minus the first gives 5y = 2b − a.
    y = (2 * b - a) / 5
    x = b - 3 * y
    return x, y


a, b = 5, 5  # kWh
x, y = hours(a, b)
print("1. Run times for machines A and B")
print(f"5y = 2 × {b} − {a} = {2*b-a}")
print(f"y = {y:g} h, x = {b} − 3 × {y:g} = {x:g} h")
for index, (pa, pb) in enumerate(power, start=1):
    total = pa * x + pb * y
    print(f"Source {index}   {pa} × {x:g} + {pb} × {y:g} = {total:g} kWh")

# 2. Rotate a robot tip 90° counterclockwise about the origin
def rotate(point):
    u, v = point
    # The rotation matrix has rows (0, −1) and (1, 0).
    return 0 * u - v, u + 0 * v


tip = (2, 1)  # m
turned = rotate(tip)
print("\n2. Coordinates and distance from the origin before and after rotation")
print(f"{tip} m → {turned} m")
# hypot takes the square root of the sum of squared coordinates.
print(f"{hypot(*tip):.3f} m → {hypot(*turned):.3f} m")

# 3. Heat exchange between two tanks of equal heat capacity
def temperatures(rounds):
    hot, cold = 80, 20
    for _ in range(rounds):
        change = 0.2 * (hot - cold)
        hot -= change
        cold += change
    return hot, cold


print("\n3. Heat exchange and temperature gap")
for rounds in [0, 1, 4, 5]:
    hot, cold = temperatures(rounds)
    print(f"n = {rounds}    A = {hot:.3f} °C    B = {cold:.3f} °C    ΔT = {hot-cold:.3f} °C")


# 4. Sensor voltage (V) and reference power (kW)
readings = [(1, 2), (2, 4), (3, 7)]


def squared_error(slope):
    return sum((y - slope * x) ** 2 for x, y in readings)


print("\n4. Squared error and prediction at 3 V by slope")
for slope in [2, 2.21, 2.22, 31 / 14]:
    print(f"a = {slope:.6f} kW/V    S = {squared_error(slope):.6f} kW²    P = {3*slope:.4f} kW")

print("\nExercise 1. What run times give 4 kWh and 5 kWh from the two supplies?")
print("Exercise 2. Where is the tip after another 90° turn in the same direction?")
print("Exercise 3. How does the mean temperature after five rounds compare with its initial value?")
print("Exercise 4. How much do the error sums differ at slopes 2.21 and 2.22?")
if show_answers:
    new_x, new_y = hours(4, 5)
    print(f"1. 5y = 2 × 5 − 4, y = {new_y:g} h, x = 5 − 3y = {new_x:g} h")
    print(f"2. {tip} → {turned} → {rotate(turned)} m")
    print(f"3. Unchanged mean = {sum(temperatures(5)) / 2:g} °C")
    print(f"4. S(2.22) − S(2.21) = {squared_error(2.22) - squared_error(2.21):.4f} kW²")
