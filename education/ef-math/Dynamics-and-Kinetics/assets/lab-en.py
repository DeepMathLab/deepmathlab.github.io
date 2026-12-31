"""Dynamics and Kinetics · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
import math


# Force and acceleration    a = F/m,   v = at,   s = at²/2
# x = Time t   [0, 5] s   step 0.1
# Returns  Acceleration m/s², Speed m/s, Distance m
def lab1(x):
    a = (12-4)/4
    return (a, a*x, a*x*x/2)


# Work and energy    K = mv²/2,   K = 180 − 30s   (J)
# x = Distance braked s   [0, 6] m   step 0.1
# Returns  Remaining J, Removed J, Speed m/s
def lab2(x):
    initial = 10*6**2/2
    removed = 30*x
    left = initial-removed
    return (left, removed, math.sqrt(2*left/10))


# Impulse and momentum    J = 24T/2,   v = 1 + J/6
# x = Duration T   [0.5, 4] s   step 0.25
# Returns  Impulse N·s, Final speed m/s, Final momentum kg·m/s
def lab3(x):
    impulse = 24*x/2
    momentum = 6+impulse
    return (impulse, momentum/6, momentum)


# Torque and rotation    τ = 8r,   ω = 2τ/I,   K = Iω²/2
# x = Lever arm r   [0.05, 0.5] m   step 0.01
# Returns  Torque N·m, Angular speed rad/s, Energy J
def lab4(x):
    inertia = 2
    torque = 8*x
    omega = torque/inertia*2
    return (torque, omega, inertia*omega**2/2)


# Projectile range and height    R = v² sin(2θ)/g,   H = v² sin²θ/(2g)
# x = Launch angle   [5, 85] °   step 5
# y = Speed v   [5, 20] m/s   step 1
# Returns  Range R m, Peak height H m, Flight time s
def lab5(x, y):
    a=math.radians(x)
    w=y*math.sin(a)
    return y*y*math.sin(2*a)/10,w*w/20,w/5


# Static friction and sliding    Fₛ,max = μₛN,   Fₖ = 0.75μₛN
# x = Push F   [0, 80] N   step 2
# y = Static coeff.   [0.2, 0.6]    step 0.05
# Returns  Acceleration m/s², Friction N, Static limit N
def lab6(x, y):
    limit=round(100*y,8)
    f=x if x<=limit else 0.75*limit
    return (x-f)/10,f,limit


# Collisions and restitution    v₁ + v₂ = u,   v₂ − v₁ = eu
# x = Restitution e   [0, 1]    step 0.05
# y = Approach u   [1, 10] m/s   step 1
# Returns  Kinetic loss J, First speed m/s, Second speed m/s
def lab7(x, y):
    v=(1-x)*y/2
    return (1-x*x)*y*y/2,v,y-v


# Centripetal force and angular momentum    L = mr²ω,   F = mrω²
# x = Final radius r   [0.5, 2] m   step 0.1
# y = Initial rate   [1, 6] rad/s   step 1
# Returns  Force, zero torque N, Force, fixed rate N, Free rate rad/s
def lab8(x, y):
    w=y/(x*x)
    return x*w*w,x*y*y,w


if __name__ == "__main__":
    print('1. Force and acceleration')
    print('A motor pulls the cart to the right with 12 N. A cable resists with 4 N to the left. Both forces stay constant. Ignore losses inside the motor.')
    print('At 2 s and 4 s after starting, compare the work done by the motor with the kinetic energy gained by the cart. What accounts for the difference?')
    for x in [2, 4]:
        print(f'  Time t = {x} s')
        for name, value in zip(['Acceleration m/s²', 'Speed m/s', 'Distance m'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Work and energy')
    print('Assume the battery stores 80% of the kinetic energy removed from the carrier. The rest becomes heat. This model uses constant braking force and conversion efficiency.')
    print('How much additional energy is stored between 3 m and 6 m of braking? Also find the total heat released by the time the carrier stops.')
    for x in [3, 6]:
        print(f'  Distance braked s = {x} m')
        for name, value in zip(['Remaining J', 'Removed J', 'Speed m/s'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Impulse and momentum')
    print('A 6 kg slider in a wave energy model is moving at 1 m/s when a wave pushes in the same direction. Disconnect the generator and approximate the net force by the triangular pulse.')
    print('If the duration of the push increases from 1 s to 2 s, does the kinetic energy gained by the slider also double?')
    for x in [1, 2]:
        print(f'  Duration T = {x} s')
        for name, value in zip(['Impulse N·s', 'Final speed m/s', 'Final momentum kg·m/s'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. Torque and rotation')
    print('A motor spins a wheel to store kinetic energy. Use the same wheel, starting from rest with 8 N applied for 2 seconds. Change only the radius where the force acts.')
    print('When the lever arm changes from 0.25 m to 0.5 m, by what factors do angular speed and stored energy change?')
    for x in [0.25, 0.5]:
        print(f'  Lever arm r = {x} m')
        for name, value in zip(['Torque N·m', 'Angular speed rad/s', 'Energy J'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Projectile range and height')
    print('Drops travel to a basin at nozzle height. Launch speed is 10 m/s and a flat ceiling lies 3 m above the nozzle.')
    print('Compare unobstructed ranges at 30° and 60°. Which path hits the ceiling?')
    for x, y in [(30, 10), (60, 10)]:
        print(f'  Launch angle = {x} ° · Speed v = {y} m/s')
        for name, value in zip(['Range R m', 'Peak height H m', 'Flight time s'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Static friction and sliding')
    print('A motor pulls a resting battery sled on a level track. The static and kinetic coefficients are 0.4 and 0.3. Ignore other resistance.')
    print('Compare motor work over the first second of separate trials with constant pulls of 40 N and 50 N.')
    for x, y in [(40, 0.4), (50, 0.4)]:
        print(f'  Push F = {x} N · Static coeff. = {y}')
        for name, value in zip(['Acceleration m/s²', 'Friction N', 'Static limit N'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. Collisions and restitution')
    print('Two carts represent moving masses in a storage model. The first hits the stationary second cart at 4 m/s.')
    print('Compare the total kinetic energy lost with buffers of restitution 0.5 and 1.')
    for x, y in [(0.5, 4), (1, 4)]:
        print(f'  Restitution e = {x} · Approach u = {y} m/s')
        for name, value in zip(['Kinetic loss J', 'First speed m/s', 'Second speed m/s'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. Centripetal force and angular momentum')
    print('A mass at the end of a massless arm starts at 4 rad/s. Ignore friction and compare the arm tension in two modes after moving the mass.')
    print('How does tension change in each mode when radius shrinks from 1 m to 0.5 m?')
    for x, y in [(1, 4), (0.5, 4)]:
        print(f'  Final radius r = {x} m · Initial rate = {y} rad/s')
        for name, value in zip(['Force, zero torque N', 'Force, fixed rate N', 'Free rate rad/s'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
