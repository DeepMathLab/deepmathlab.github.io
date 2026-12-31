"""Engineering mathematics lab
Run   python3 lab-en.py
Predict the result of each experiment before you run the file.
After trying the exercises, set show_answers to True to see the solutions.
"""

from math import cos, exp, pi, sqrt

show_answers = False


# 1. Add a twice-daily wave to power demand
def demand(hour, amplitude):
    u = pi * (hour - 12) / 12
    # Add waves completing one and two cycles per day.
    return 4 + 2 * cos(u) + amplitude * cos(2 * u)


print("1. Demand before and after adding the second wave")
print("t (h)     a = 0 kW     a = 1 kW")
for hour in [0, 6, 12, 18, 24]:
    print(f"{hour:5}     {demand(hour, 0):.2f} kW      {demand(hour, 1):.2f} kW")
# Both waves average to zero over the day, leaving a mean of 4 kW.
print(f"Daily energy   4 kW × 24 h = {4 * 24} kWh")

# 2. Calculate horizontal spring motion
# Release from rest at the rightmost point with no friction or driving force.
mass = 1          # kg
stiffness = 4     # N/m
initial = 0.2     # m
omega = sqrt(stiffness / mass)  # rad/s
period = 2 * pi / omega         # s


def position(seconds):
    return initial * cos(omega * seconds)


print("\n2. Displacement from equilibrium")
print(f"ω = √(k/m) = {omega:g} rad/s, T = 2π/ω ≈ {period:.4f} s")
for step in range(5):
    t = step * period / 4
    # Round tiny numerical values near a zero crossing.
    x = round(position(t), 8) + 0.0
    print(f"t = {step}T/4 ≈ {t:.3f} s    x = {x:.2f} m")

# 3. Capacitor discharge from 5 V
def voltage(t, tau):
    return 5 * exp(-t / tau)


print("\n3. Voltage and energy fraction after 3 seconds")
for tau in [1.5, 3]:
    v = voltage(3, tau)
    fraction = (v / 5) ** 2
    print(f"τ = {tau} s    V = {v:.3f} V    V′ = {-v/tau:.3f} V/s")
    print(f"V/V₀ = {v/5:.2%}    E/E₀ = {fraction:.2%}")


# 4. Mass 1 kg, stiffness 4 N/m and force amplitude 1 N
def amplitude(omega, damping):
    return 1 / sqrt((4 - omega ** 2) ** 2 + (damping * omega) ** 2)


print("\n4. Driven amplitude and mean heating power")
drive = 2  # rad/s
for damping in [0.8, 1.6]:
    a = amplitude(drive, damping)
    heat = damping * (drive * a) ** 2 / 2
    peak = sqrt(4 - damping ** 2 / 2)
    print(f"c = {damping} N·s/m    A = {a:.4f} m    P = {heat:.4f} W")
    print(f"Frequency of maximum displacement amplitude = {peak:.3f} rad/s")

print("\nExercise 1. What is noon demand if the second amplitude is 2 kW?")
print("Exercise 2. What is the period for a 4 kg mass on the same spring?")
print("Exercise 3. At τ = 2 s, what voltage remains after 2 seconds?")
print("Exercise 4. At ω = 2 rad/s, how does doubling only the damping change the amplitude?")
if show_answers:
    print(f"1. P(12) = 4 + 2 + 2 = {demand(12, 2):g} kW")
    print(f"2. T = 2π √(m/k) ≈ {2 * pi * sqrt(4 / stiffness):.4f} s")
    print(f"3. V(2) = {voltage(2, 2):.3f} V")
    print(f"4. A(2, 1.6) / A(2, 0.8) = {amplitude(2, 1.6) / amplitude(2, 0.8):g}")
