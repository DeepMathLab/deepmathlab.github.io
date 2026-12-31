"""Calculus lab
Run   python3 lab-en.py
Predict the result of each experiment before you run the file.
After trying the exercises, set show_answers to True to see the solutions.
"""

show_answers = False


# 1. Estimate the slope of a solar power curve
def power(t):
    """Model output in kW from hour zero through hour four."""
    return t * (4 - t)


def slope(t):
    # P(t) = 4t − t²  →  P′(t) = 4 − 2t
    return 4 - 2 * t


t = 1
print("1. Time and power")
print(f"P({t}) = {power(t)} kW")
print("Shrink h and calculate the slope of the line through the two points.")
for h in [1, 0.5, 0.1, 0.01]:
    change = power(t + h) - power(t)
    print(f"h = {h:4.2f} h    ΔP / h = {change / h:.3f} kW/h")
print(f"Instantaneous rate   P′({t}) = {slope(t)} kW/h")
print(f"Peak where the slope is zero   P(2) = {power(2)} kW")

# 2. Accumulate a constant flow at a pumped-storage plant
def volume(minutes, flow, initial):
    # Inflow is the area under the flow graph. Assume no leaks or outflow.
    return initial + flow * minutes


start = 1  # m³
rate = 2   # m³/min
print("\n2. Water in the upper reservoir")
for minute in range(4):
    total = volume(minute, rate, start)
    print(f"{minute} min    V = {start} + {rate} × {minute} = {total} m³")

# 3. Power and energy
def energy(t):
    # Integrate power P from hour zero to hour t.
    return 2 * t ** 2 - t ** 3 / 3


print("\n3. Solar power and cumulative energy")
for hour in [1, 2, 3]:
    print(f"{hour} h    P = {power(hour)} kW    E = {energy(hour):.3f} kWh")
stored = 0.9 * (energy(3) - energy(1))
print(f"Stored from hour one to hour three at 90% efficiency    {stored:.2f} kWh")


# 4. Enclosing three sides with 20 m of fence
def plot_area(depth):
    width = 20 - 2 * depth
    return depth * width


print("\n4. Solar site area and rated power")
for depth in [4, 5, 6, 6.25]:
    area = plot_area(depth)
    print(f"x = {depth} m    A = {area:g} m²    A′ = {20 - 4 * depth:g} m    P = {0.2 * area:g} kW")

print("\nExercise 1. At hour three, can positive power have a negative slope?")
print("Exercise 2. If flow rises to 3 m³/min, how much water is there after 3 min?")
print("Exercise 3. What is the instantaneous rate of change of cumulative energy at hour two?")
print("Exercise 4. Does a depth of 4.5 m provide at least 9.6 kW of rated power?")
if show_answers:
    print(f"1. P(3) = {power(3)} kW, P′(3) = {slope(3)} kW/h")
    print("   Output is positive and falling.")
    print(f"2. V(3) = 1 + 3 × 3 = {volume(3, 3, 1)} m³")
    print(f"3. E′(2) = P(2) = {power(2)} kW    P′(2) = {slope(2)} kW/h")
    print(f"4. 0.2 × {plot_area(4.5)} = {0.2 * plot_area(4.5):g} kW ≥ 9.6 kW")
