"""Numerical analysis lab
Run   python3 lab-en.py
Predict the result of each experiment before you run the file.
After trying the exercises, set show_answers to True to see the solutions.
"""

from math import exp, sqrt

show_answers = False


# 1. Find a positive current that delivers 2 W in a 1 Ω resistor by bisection
def difference(current):
    return current ** 2 - 2  # W


def bisect(steps):
    low, high = 1, 2  # A
    # This continuous function changes sign. Keep the negative end on the left.
    for step in range(1, steps + 1):
        middle = (low + high) / 2
        gap = difference(middle)
        if gap < 0:
            low = middle
        elif gap > 0:
            high = middle
        else:
            return middle, 0
        print(f"{step}. I = {middle:g} A    f(I) = {gap:+.8f} W    [{low:g}, {high:g}] A")
    return (low + high) / 2, (high - low) / 2


print("1. Difference from the target power   f(I) = I² − 2")
print(f"f(1) = {difference(1)} W, f(2) = {difference(2)} W")
estimate, bound = bisect(4)
print(f"Center of final interval   {estimate:g} A")
print(f"Error bound   {bound:g} A")
print(f"Actual absolute error   |{estimate:g} − √2| ≈ {abs(estimate-sqrt(2)):.6f} A")

# 2. Integrate varying power with trapezoids
def power(t):
    return t ** 2  # kW


def trapezoids(count):
    width = 2 / count  # h
    energy = 0
    for i in range(count):
        left = i * width
        right = left + width
        # Multiply the mean of the endpoint heights by the width.
        part = (power(left) + power(right)) / 2 * width
        print(f"[{left:g}, {right:g}] h    ({power(left):g} + {power(right):g}) / 2 × {width:g} = {part:g} kWh")
        energy += part
    return energy


print("\n2. P(t) = t², 0 ≤ t ≤ 2 h")
approx = trapezoids(2)
# One antiderivative of t² is t³/3.
exact = 2 ** 3 / 3
print(f"Estimate   {approx:g} kWh")
print(f"Exact value   8/3 kWh ≈ {exact:.6f} kWh")

# 3. Use a tangent to correct the current
def newton(current, updates):
    for _ in range(updates):
        current -= difference(current) / (2 * current)
    return current


print("\n3. Current and power errors in Newton’s method")
for updates in [0, 1, 2]:
    current = newton(1.4, updates)
    current_error = abs(current - sqrt(2))
    power_error = 1000 * abs(difference(current))
    print(f"n = {updates}    I = {current:.10f} A    |ΔI| = {current_error:.8g} A    |ΔP| = {power_error:.6g} mW")


# 4. Divide the same 10 minutes into smaller cooling steps
def cooling(steps):
    temperature = 60
    h = 10 / steps
    for _ in range(steps):
        rate = -0.1 * (temperature - 20)  # °C/min
        temperature += h * rate
    return temperature


print("\n4. Euler temperature and absolute error after 10 minutes")
exact_temperature = 20 + 40 * exp(-1)
for steps in [7, 8, 10]:
    temperature = cooling(steps)
    error = abs(temperature - exact_temperature)
    print(f"n = {steps}    h = {10/steps:.3f} min    T = {temperature:.3f} °C    |ΔT| = {error:.3f} °C")

print("\nExercise 1. How does one more bisection change the error bound?")
print("Exercise 2. How does the estimate change with four trapezoids?")
print("Exercise 3. What is the first Newton update from a starting current of 1 A?")
print("Exercise 4. What final temperature results from splitting 10 minutes into five steps?")
if show_answers:
    new_estimate, new_bound = bisect(5)
    print(f"1. I ≈ {new_estimate:.8f} A, |ΔI| ≤ {new_bound:g} A")
    improved = trapezoids(4)
    print(f"2. {approx:g} kWh → {improved:g} kWh")
    print("   The curve is below each secant, so both estimates are too large.")
    print(f"3. I₁ = {newton(1, 1):g} A")
    print(f"4. h = 2 min    T = {cooling(5):.3f} °C")
