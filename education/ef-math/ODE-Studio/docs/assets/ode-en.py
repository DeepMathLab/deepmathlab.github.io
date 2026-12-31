"""Run python3 ode-en.py in a terminal. No extra packages are needed."""
from math import atan, cos, exp, hypot, pi


# In the first three models, the current state tells us the slope.
# Store height or temperature in a list of one value. A pendulum needs two.
def growth(state):
    return [state[0]]


def cooling(state):
    return [-0.1 * (state[0] - 20)]


def pendulum(state):
    theta, omega = state
    return [omega, -4 * theta]


def rc(state):
    voltage = state[0]
    return [(5 - voltage) / 2]


wind_torque = 20  # N·m


def wind(state):
    omega = state[0]
    return [(wind_torque - 10 * omega) / 50]


thermal_tau = 3  # h


def building(state):
    # Time is the second state. Its slope is 1, so RK4 samples the weather at each stage.
    temperature, t = state
    outside = 24 + 8 * cos(pi * (t - 14) / 12)
    return [(outside - temperature) / thermal_tau, 1]


def room_exact(t):
    r = pi * thermal_tau / 12

    def wave(s):
        return 8 * cos(pi * (s - 14) / 12 - atan(r)) / hypot(1, r)

    # Subtract the decaying initial offset so the room starts at 24 °C.
    return 24 + wave(t) - wave(0) * exp(-t / thermal_tau)


def sei(state):
    # Take the slope with respect to s = √t.
    x = state[0]
    return [2 * 0.3 * (1 - x)]


def move(state, slope, h):
    # Add step size times slope to each value. Update all values together.
    return [y + h * k for y, k in zip(state, slope)]


def rk4(f, state, h):
    # The two middle slopes use different predictions at the same time.
    k1 = f(state)
    k2 = f(move(state, k1, h / 2))
    k3 = f(move(state, k2, h / 2))
    k4 = f(move(state, k3, h))
    average = [(a + 2*b + 2*c + d) / 6 for a, b, c, d in zip(k1, k2, k3, k4)]
    return move(state, average, h)


def compare(f, start, end, h, exact, unit, clock="t"):
    # Take equal steps to the target time.
    steps = round(end / h)
    if abs(steps * h - end) > 1e-10:
        raise ValueError("Choose h so that a whole number of steps reaches the target time.")
    euler = runge = start
    for _ in range(steps):
        euler = move(euler, f(euler), h)  # Use only the starting slope.
        runge = rk4(f, runge, h)

    print(f"  {clock} = {end:g}, h = {h:g} ({steps} step{'s' if steps != 1 else ''})    Exact ≈ {exact:.8f}{unit}")
    # For the pendulum, compare just the first value, the angle.
    for method, value in [("Euler", euler[0]), ("RK4  ", runge[0])]:
        print(f"    {method}  {value:12.8f}{unit}    Absolute error {abs(value - exact):.10f}{unit}")


print("Predict the next value from the slope. Here t is time and h is the length of one step.")
print("Euler uses one slope per step. The fourth-order Runge–Kutta method (RK4) uses four.")
print("Absolute error measures the distance from the model’s exact value.")

print("\n1. Exponential growth   y′ = y, y(0) = 1")
print("The slope equals the height. With h = 0.5, Euler first gives 1 + 0.5 × 1.")
growth_h = 0.5
for t in [0.5, 2]:
    compare(growth, [1], t, growth_h, exp(t), "")
print("Try changing growth_h to 0.25. How much does the Euler error fall at t = 2?")

print("\n2. Battery cooling   T′ = −0.1(T − 20), T(0) = 60 °C")
print("Time is in minutes. The air stays at 20 °C. The battery cools uniformly with no internal heating.")
for h in [2, 1]:
    compare(cooling, [60], 20, h, 20 + 40 * exp(-0.1 * 20), " °C")
print("Which method gives the larger percentage reduction in error when you halve the step size?")

print("\n3. Pendulum motion   θ′ = ω, ω′ = −4θ")
print("A frictionless pendulum starts at a small angle of 0.2 rad with angular velocity 0 rad/s.")
print("Time is in seconds. The exact angle in this linear model is 0.2 cos(2t).")
swing_h = 0.1
compare(pendulum, [0.2, 0], 6, swing_h, 0.2 * cos(2 * 6), " rad")
print("Try changing swing_h to 0.05. Does Euler still give an angle above 0.2 rad?")

print("\n4. Capacitor charging   V′ = (5 − V)/2, V(0) = 0 V")
print("A series RC circuit has a 5 V source and time constant RC = 2 s. Time is in seconds.")
for t in [1, 2, 10]:
    compare(rc, [0], t, 1, 5 * (1 - exp(-t / 2)), " V")
print("How much voltage does Euler add in the first second? How much in the second?")

print("\n5. Wind turbine rotation   ω′ = (M − 10ω)/50, ω(0) = 0 rad/s")
print(f"Time is in seconds. The rotor has inertia 50 kg·m² and constant driving torque M = {wind_torque} N·m.")
print("The opposing torque is 10ω N·m. What speed makes the two torques balance?")
compare(wind, [0], 20, 2, wind_torque / 10 * (1 - exp(-20 / 5)), " rad/s")
print("Change wind_torque to 40. How does the limiting speed change?")

print("\n6. Building insulation   T′ = (A(t) − T)/τ, T(0) = 24 °C")
print(f"Time is in hours from midnight. Heating and cooling are off. The thermal time constant is τ = {thermal_tau} h.")
print("The outside temperature A(t) = 24 + 8 cos(π(t − 14)/12) peaks at 2 pm.")
for t in [14, 16, 24]:
    compare(building, [24, 0], t, 1, room_exact(t), " °C")
print("Compare the indoor temperatures at 2 pm and 4 pm. Repeat with thermal_tau set to 1 and then 5.")

print("\n7. Battery film growth (SEI)   dx/ds = 2k(1 − x), k = 0.3, x(0) = 0")
print("Film amount x and time t are dimensionless. Using s = √t avoids dividing by √t at t = 0.")
print("Here h is a step in s. The endpoint s = 4 corresponds to t = 16.")
compare(sei, [0], 4, 0.5, 1 - exp(-2 * 0.3 * 4), "", clock="s")
print("Use t = s². As s goes from 0 to 1 to 2 to 3, how long is each interval in t?")
