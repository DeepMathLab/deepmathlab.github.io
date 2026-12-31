"""Vector calculus lab
Run   python3 lab-en.py
Predict the result of each experiment before you run the file.
After trying the exercises, set show_answers to True to see the solutions.
"""

from math import cos, pi, radians, sin

show_answers = False


# 1. Dot product of a constant force and a displacement
def work(force, displacement):
    fx, fy = force
    dx, dy = displacement
    return fx * dx + fy * dy


force = (3, 4)     # N
distance = (2, 0)  # m
fx, fy = force
dx, dy = distance
print("1. Work done by a force pulling a cart")
print(f"F = {force} N, d = {distance} m")
print(f"Horizontal part   {fx} × {dx} = {fx * dx} J")
print(f"Vertical part     {fy} × {dy} = {fy * dy} J")
print(f"W = F · d = {work(force, distance)} J")

# 2. Volume flow rate through a flat surface
def flow(speed, area, angle):
    # Measure the angle from the surface normal to the flow direction.
    return speed * cos(radians(angle)) * area


speed = 3   # m/s
area = 2    # m²
angle = 60  # °
print("\n2. Uniform flow crossing a surface")
normal_speed = speed * cos(radians(angle))
print(f"vₙ = {speed} × cos({angle}°) = {normal_speed:.2f} m/s")
print(f"Q = vₙ × {area} = {flow(speed, area, angle):.2f} m³/s")

# 3. The temperature gradient at (1, 1) is (2, 2) °C/m.
def directional_rate(degrees):
    theta = radians(degrees)
    return 2 * cos(theta) + 2 * sin(theta)


print("\n3. Directional temperature rate and heat flux")
for degrees in [45, 225]:
    rate = directional_rate(degrees)
    flux = -10 * rate  # Thermal conductivity of 10 W/(m·K)
    print(f"{degrees}°    DᵤT = {rate:.3f} °C/m    qᵤ = {flux:.2f} W/m²")


# 4. Follow the flow counterclockwise at angular speed 1 rad/s.
def circulation(radius):
    tangential_speed = 1 * radius
    return 2 * pi * radius * tangential_speed


print("\n4. Circumference, circulation and kinetic energy per mass")
for radius in [1.2, 1.8]:
    print(f"R = {radius} m    2πR = {2*pi*radius:.3f} m    Γ = {circulation(radius):.3f} m²/s    Eₖ/m = {radius**2/2:.2f} J/kg")

print("\nExercise 1. How much work does the same force do over 2 m to the left?")
print("Exercise 2. What is the flow rate through a surface parallel to the water velocity?")
print("Exercise 3. What is the sign of the rightward heat flux component?")
print("Exercise 4. By what factor does circulation grow from radius 1.2 m to 1.8 m?")
if show_answers:
    print(f"1. W = 3 × (−2) + 4 × 0 = {work(force, (-2, 0))} J")
    print("   The horizontal force opposes the motion.")
    print(f"2. Q = {speed} × {area} × cos(90°) ≈ {flow(speed, area, 90):.2f} m³/s")
    print("   The normal component is zero, so the exact flow rate is zero.")
    print(f"3. qᵤ = −10 × {directional_rate(0):g} = {-10 * directional_rate(0):g} W/m²")
    print(f"4. Γ(1.8) / Γ(1.2) = {circulation(1.8) / circulation(1.2):.2f}")
