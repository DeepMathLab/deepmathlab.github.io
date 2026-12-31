"""Abstract Algebra · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
from math import hypot


# Rotations and inverses    R⁴ = I,   R · R³ = I
# x = Quarter turns n   [0, 4]    step 1
# Returns  Position x m, Position y m, Extra turns
def lab1(x):
    points = [(1, 1), (-1, 1), (-1, -1), (1, -1)]
    a, b = points[x % 4]
    return (a, b, (-x) % 4)


# Order of composition    R(x, y) = (−y, x),   F(x, y) = (x, −y)
# x = Quarter turns n   [0, 4]    step 1
# Returns  Blue x m, Orange x m, Separation m
def lab2(x):
    a, b = 2, 1
    u, v = 2, -1
    for _ in range(x):
        a, b = -b, a
        u, v = -v, u
    return (a, u, hypot(a - u, -b - v))


# Permutations and cycles    1 → 2 → 3 → 1,   (a, b, c) → (c, a, b)
# x = Elapsed time   [0, 9] h   step 1
# Returns  Unit 1 kWh, Unit 2 kWh, Unit 3 kWh
def lab3(x):
    totals = [0, 0, 0]
    for hour in range(x):
        for i in range(3):
            totals[i] += (6, 3, 0)[(i - hour) % 3]
    return tuple(totals)


# The polynomial ring    (1 + z)(1 + bz) = 1 + (1 + b)z + bz²
# x = Second weight b   [0, 4]    step 0.25
# Returns  Now, After 1 h, After 2 h
def lab4(x):
    return (1, 1 + x, x)


# Closure and counterexamples    S = {0,1,…,8},   a ⊕ b = min(8,a + b)
# x = Command a   [0, 8] kW   step 1
# y = Command b   [0, 8] kW   step 1
# Returns  Capped sum kW, Ordinary sum kW, Excess kW
def lab5(x, y):
    s=x+y
    return min(s,8),s,max(0,s-8)


# Element order and subgroups    ord(Rᵏ) = min{m ∈ ℕ⁺ ∶ mk ≡ 0 (mod n)}
# x = Step k   [0, 12]    step 1
# y = Slots n   [4, 12]    step 1
# Returns  Order, Skipped slots
def lab6(x, y):
    m=1
    while (m*x)%y:
        m+=1
    return m,y-m


# Homomorphisms and kernels    φ(Rᵏ) = (−1)ᵏ,   φ(RᵃRᵇ) = φ(Rᵃ)φ(Rᵇ)
# x = First turns a   [0, 8]    step 1
# y = Extra turns b   [0, 4]    step 1
# Returns  Final label, Label product, Final angle °
def lab7(x, y):
    return (-1)**int(x+y),(-1)**int(x)*(-1)**int(y),90*((x+y)%4)


# Distributivity and cancellation    (2+t)(3−t)+(2+t)(1+at)=(2+t)(4+(a−1)t)
# x = Setting t   [0, 2]    step 0.1
# y = Slope a   [0, 2] A   step 0.25
# Returns  Total power W, First power W, Second power W
def lab8(x, y):
    p=(2+x)*(3-x)
    q=(2+x)*(1+y*x)
    return p+q,p,q


if __name__ == "__main__":
    print('1. Rotations and inverses')
    print('A solar experiment uses a sensor frame that can turn only counterclockwise in quarter turns. Each turn uses 2 J in this model.')
    print('Compare the extra energy needed to restore the frame after one turn and after two turns.')
    for x in [1, 2]:
        print(f'  Quarter turns n = {x}')
        for name, value in zip(['Position x m', 'Position y m', 'Extra turns'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Order of composition')
    print('A solar array survey maps a hot spot from a thermal image. Coordinates have been converted to meters. The intended operations are rotation followed by reflection.')
    print('Reverse the two operations. Is the mapped point within 1 m of its intended position at n equal to one and two?')
    for x in [1, 2]:
        print(f'  Quarter turns n = {x}')
        for name, value in zip(['Blue x m', 'Orange x m', 'Separation m'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Permutations and cycles')
    print('Three identical chargers rotate loads of 6, 3 and 0 kW every hour. Ignore switching time and losses.')
    print('Compare the spread between the largest and smallest energy totals after two and three hours.')
    for x in [2, 3]:
        print(f'  Elapsed time = {x} h')
        for name, value in zip(['Unit 1 kWh', 'Unit 2 kWh', 'Unit 3 kWh'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. The polynomial ring')
    print('Schedule a 12 kWh task across three one hour periods. Multiply the two weighting polynomials and divide the resulting coefficients by their sum to preserve total energy.')
    print('When b rises from one to two, how does the energy assigned to the last hour change?')
    for x in [1, 2]:
        print(f'  Second weight b = {x}')
        for name, value in zip(['Now', 'After 1 h', 'After 2 h'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Closure and counterexamples')
    print('A charger combines two requests and supplies up to 8 kW. Both requests stay constant for one hour. Ignore charging losses.')
    print('With a second request of 4 kW, how much more energy goes unmet as the first rises from 3 to 6 kW?')
    for x, y in [(3, 4), (6, 4)]:
        print(f'  Command a = {x} kW · Command b = {y} kW')
        for name, value in zip(['Capped sum kW', 'Ordinary sum kW', 'Excess kW'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Element order and subgroups')
    print('A twelve slot tester checks a solar cell once at each distinct slot reached, including the start. Each check uses 2 J, excluding rotation energy.')
    print('Compare cells tested and energy used before the first return for moves of four and five slots.')
    for x, y in [(4, 12), (5, 12)]:
        print(f'  Step k = {x} · Slots n = {y}')
        for name, value in zip(['Order', 'Skipped slots'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. Homomorphisms and kernels')
    print('Horizontally polarized light enters an ideal polarizer whose axis starts horizontal. All 6 W pass through a horizontal axis and none through a vertical axis.')
    print('Keep one extra quarter turn. How does transmitted power change if the first count rises from one to two?')
    for x, y in [(1, 1), (2, 1)]:
        print(f'  First turns a = {x} · Extra turns b = {y}')
        for name, value in zip(['Final label', 'Label product', 'Final angle °'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. Distributivity and cancellation')
    print('Two electronic loads share the same DC terminal voltage. Assume their currents obey the model above and ignore wiring losses.')
    print('With a = 1 A, how do total current and total power change when the setting goes from 1 to 2?')
    for x, y in [(1, 1), (2, 1)]:
        print(f'  Setting t = {x} · Slope a = {y} A')
        for name, value in zip(['Total power W', 'First power W', 'Second power W'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
