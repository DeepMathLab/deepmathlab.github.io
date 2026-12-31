"""Complex Analysis · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
import math


# The complex plane    Z = 3 + iX,   |Z| = √(9 + X²)
# x = Reactance X   [-4, 4] Ω   step 0.25
# Returns  Magnitude Ω, Current A
def lab1(x):
    magnitude = math.hypot(3,x)
    return (magnitude, 12/magnitude)


# Phase rotation    S = 4 + 4(cos θ + i sin θ)
# x = Phase gap θ   [0, 180] °   step 5
# Returns  Real V, Imaginary V, Magnitude V
def lab2(x):
    a = 4+4*math.cos(math.radians(x))
    b = 4*math.sin(math.radians(x))
    return (a, b, math.hypot(a,b))


# Complex derivatives    Q = [(z+h)² − z²]/h = 2z + h
# x = Step size |h|   [0.02, 1]    step 0.02
# y = Direction   [0, 360] °   step 30
# Returns  Re Q, Im Q, Distance
def lab3(x, y):
    h = x*complex(math.cos(math.radians(y)), math.sin(math.radians(y)))
    z = 1+1j
    q = ((z+h)**2-z**2)/h
    return (q.real, q.imag, abs(q-2*z))


# Contour integration    z(t) = cos t + i sin t,  0 ≤ t ≤ θ (rad),  ∫ dz/z = iθ
# x = Sweep   [0, 360] °   step 15
# Returns  Real part, Imaginary part, Circle share %
def lab4(x):
    theta = math.radians(x)
    return (0, theta, 100*theta/(2*math.pi))


# Polar form and square roots    z = 4∠θ,   w = ±2∠(θ/2),   w² = z
# x = Target phase   [0, 360] °   step 15
# Returns  Real part, Imaginary part, Root phase °
def lab5(x):
    a=math.radians(x/2)
    return 2*math.cos(a),2*math.sin(a),x/2


# Cauchy–Riemann equations    uₓ = vᵧ,   uᵧ = −vₓ,   f(z) = z + a z̄
# x = Conjugate mix   [-1, 1]    step 0.1
# Returns  Absolute gap, Real direction, Imaginary axis
def lab6(x):
    return 2*abs(x),1+x,1-x


# Taylor polynomials and convergence radius    H = 1/(1 + it),   Sₙ = Σₖ₌₀ⁿ (−it)ᵏ
# x = Degree n   [0, 10]    step 1
# y = Frequency ratio   [0, 1.4]    step 0.1
# Returns  Relative error %, Absolute error
def lab7(x, y):
    e=y**(x+1)
    return 100*e,e/math.sqrt(1+y*y)


# Residues and closed contours    f(z) = c/(z − a),   ∮ f dz = 2πi c N
# x = Pole distance   [0, 8] m   step 1
# y = Radius r   [0.5, 7.5] m   step 1
# Returns  Net heat flow W, Winding number
def lab8(x, y):
    if x==y: raise ValueError("Pole on contour / 극이 경로 위에 있습니다")
    n=int(x<y)
    return 60*n,n


if __name__ == "__main__":
    print('1. The complex plane')
    print('A sinusoidal source supplies 12 V effective voltage to a series load with 3 Ω resistance. The effective current in this model is 12/|Z|.')
    print('Change reactance from −4 Ω to 0 Ω. How do current and the rate of heating in the resistor change?')
    for x in [-4, 0]:
        print(f'  Reactance X = {x} Ω')
        for name, value in zip(['Magnitude Ω', 'Current A'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Phase rotation')
    print('Two coils in a generator model each produce 4 V effective voltage at the same frequency. Apply their series sum across 4 Ω and ignore internal losses.')
    print('As phase separation grows from 0° to 120°, what fraction of the initial resistor power remains?')
    for x in [0, 120]:
        print(f'  Phase gap θ = {x} °')
        for name, value in zip(['Real V', 'Imaginary V', 'Magnitude V'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Complex derivatives')
    print('A generator monitor combines two vibration signals into a dimensionless complex input z and squares it. At z = 1 + i, approximate the output change for step h by 2zh.')
    print('Keep the direction at 0°. If the step shrinks from 0.2 to 0.1, does the absolute error in the output change fall to 0.015 or less?')
    for x, y in [(0.2, 0), (0.1, 0)]:
        print(f'  Step size |h| = {x} · Direction = {y} °')
        for name, value in zip(['Re Q', 'Im Q', 'Distance'], lab3(x, y)):
            print(f"    {name} = {value:.8g}")
    print('4. Contour integration')
    print('Heat flows steadily and uniformly in all directions from a 120 W source at the center of a thin plate. With no surface losses, the heat fraction crossing a radius 1 m arc equals its fraction of the circle.')
    print('Does at least 50 W cross the arc at 90° and at 180°? Use the imaginary part of the integral.')
    for x in [90, 180]:
        print(f'  Sweep = {x} °')
        for name, value in zip(['Real part', 'Imaginary part', 'Circle share %'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Polar form and square roots')
    print('Cascade two identical linear amplifiers in a power meter at one fixed frequency. Their complex gains multiply to an overall magnitude of 4.')
    print('When the target moves from 120° to 240°, how do the phase and real part of each stage change along the first root?')
    for x in [120, 240]:
        print(f'  Target phase = {x} °')
        for name, value in zip(['Real part', 'Imaginary part', 'Root phase °'], lab5(x)):
            print(f"    {name} = {value:.8g}")
    print('6. Cauchy–Riemann equations')
    print('Apply separate 5 V changes along the real and imaginary axes of an AC meter. The two perpendicular channels have dimensionless gains equal to the two quotients.')
    print('How much does the gap in output change magnitudes shrink when a is corrected from 0.2 to zero?')
    for x in [0.2, 0]:
        print(f'  Conjugate mix = {x}')
        for name, value in zip(['Absolute gap', 'Real direction', 'Imaginary axis'], lab6(x)):
            print(f"    {name} = {value:.8g}")
    print('7. Taylor polynomials and convergence radius')
    print('A filter with a 100 Hz reference operates at 50 Hz. We want relative error in the complex voltage response at or below 10%. The input voltage is nonzero.')
    print('Which meets the requirement, a linear or cubic approximation?')
    for x, y in [(1, 0.5), (3, 0.5)]:
        print(f'  Degree n = {x} · Frequency ratio = {y}')
        for name, value in zip(['Relative error %', 'Absolute error'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. Residues and closed contours')
    print('A 60 W point source spreads heat radially in a thin plate. For thickness integrated flow f = qₓ − iqᵧ, set c = 60/(2π) W. There are no other sources or losses.')
    print('For a circle of radius 2.5 m, how does net outward heat flow change as the source moves from 2 m to 4 m from the center?')
    for x, y in [(2, 2.5), (4, 2.5)]:
        print(f'  Pole distance = {x} m · Radius r = {y} m')
        for name, value in zip(['Net heat flow W', 'Winding number'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
