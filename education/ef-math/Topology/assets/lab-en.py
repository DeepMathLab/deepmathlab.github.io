"""Topology · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
from math import pi


# Paths and components    C = 5 − E
# x = Maximum span   [0, 4] km   step 1
# Returns  Links E, Groups C, Loads reached
def lab1(x):
    gaps = [2, 3, 4, 1]
    links = sum(gap <= x for gap in gaps)
    reached = next((i for i, gap in enumerate(gaps) if gap > x), 4)
    return (links, 5 - links, reached)


# Loops in a network    L = E − V + 1
# x = Extra links   [0, 3]    step 1
# Returns  Vertices V, Edges E, Independent loops
def lab2(x):
    vertices = 6
    edges = 5 + x
    return (vertices, edges, edges - vertices + 1)


# Deforming a loop    (x, y) → (ax/2, y),   A = 2πa
# x = Horizontal radius a   [1, 5] cm   step 0.1
# Returns  Loops, Area cm²
def lab3(x):
    return (1, 2 * pi * x)


# Winding around a point    W = Δθ / 360°
# x = Center shift c   [0, 5] cm   step 1
# Returns  Winding W, Net turn °, Clearance cm
def lab4(x):
    if x == 2.5:
        raise ValueError("c = 2.5 cm에서 경로가 원점을 지나 감김수가 정의되지 않습니다. Winding is undefined at c = 2.5 cm because the path crosses the origin.")
    turns = int(x < 2.5)
    return (turns, 360 * turns, abs(x - 2.5))


# Open balls and boundaries    m = r − d(c,p),  p ∈ B(c,r) ⇔ m ∈ (0,∞)
# x = Distance d   [0, 10] cm   step 0.5
# y = Radius r   [1, 8] cm   step 1
# Returns  Margin m cm, Inside flag
def lab5(x, y):
    m=y-x
    return m,int(m>0)


# Continuity through preimages    f(t) = at + 1,  f⁻¹((1,b)) = (0,(b−1)/a)
# x = Upper limit b   [2, 10] V   step 1
# y = Slope a   [1, 4] V/A   step 1
# Returns  Upper endpoint A, Midpoint A
def lab6(x, y):
    u=(x-1)/y
    return u,u/2


# Euler characteristic of a surface    χ = V − E + F = 2n − 3n + (n + 2)
# x = Base sides n   [3, 12]    step 1
# Returns  Edges E, Faces F, Euler value
def lab7(x):
    e=3*x
    f=x+2
    return e,f,2*x-e+f


# The Möbius strip and its boundary    k = 2q + r,   B = 2 − r,   L = 2s/B
# x = Half turns k   [0, 8]    step 1
# y = Edge length s   [1, 6] m   step 1
# Returns  One circuit m, Components
def lab8(x, y):
    b=2-x%2
    return 2*y/b,b


if __name__ == "__main__":
    print('1. Paths and components')
    print('A solar source on the left can supply 8 kW. Each of the four other sites needs 2 kW. Assume ample line capacity and no losses.')
    print('How much additional demand can be met by raising the span from 2 km to 3 km?')
    for x in [2, 3]:
        print(f'  Maximum span = {x} km')
        for name, value in zip(['Links E', 'Groups C', 'Loads reached'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Loops in a network')
    print('Five pipes each measure 2 km. The first orange pipe joins the left endpoints. The second links the middle junctions. Consider only whether a route exists.')
    print('Compare zero and one extra pipe. Can all sites still reach one another if any single pipe closes? How much length is added?')
    for x in [0, 1]:
        print(f'  Extra links = {x}')
        for name, value in zip(['Vertices V', 'Edges E', 'Independent loops'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Deforming a loop')
    print('Water flows through an elliptical channel. Hold the mean speed at 10 cm/s. The volume per second equals the area times the mean speed.')
    print('What percentage increase in flow results when the horizontal radius grows from 2 to 3 cm?')
    for x in [2, 3]:
        print(f'  Horizontal radius a = {x} cm')
        for name, value in zip(['Loops', 'Area cm²'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. Winding around a point')
    print('A single wire through the origin carries 6 A out of the page. Model an ideal loop sensor that reads the winding number times the current.')
    print('Move the center from 2 to 3 cm. What changes in clearance and indicated current?')
    for x in [2, 3]:
        print(f'  Center shift c = {x} cm')
        for name, value in zip(['Winding W', 'Net turn °', 'Clearance cm'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Open balls and boundaries')
    print('A charging test accepts a reading only if the horizontal separation of two coil centers is below 5 cm. The experimenter sets this circular acceptance region.')
    print('Which readings qualify as the separation grows from 3 cm to 5 cm?')
    for x, y in [(3, 5), (5, 5)]:
        print(f'  Distance d = {x} cm · Radius r = {y} cm')
        for name, value in zip(['Margin m cm', 'Inside flag'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Continuity through preimages')
    print('For current t, the sensor adds the product of t and gain a to a 1 V offset. Record only voltages strictly between the limits.')
    print('Can we still record 2 A when the upper limit and gain change from 7 V and 2 V/A to 9 V and 4 V/A?')
    for x, y in [(7, 2), (9, 4)]:
        print(f'  Upper limit b = {x} V · Slope a = {y} V/A')
        for name, value in zip(['Upper endpoint A', 'Midpoint A'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. Euler characteristic of a surface')
    print('Assemble a closed thermal storage tank casing with one panel per face. Assume inspection consumes 2 Wh per edge.')
    print('How do inspection energy and Euler characteristic change from a square to an octagonal prism?')
    for x in [4, 8]:
        print(f'  Base sides n = {x}')
        for name, value in zip(['Edges E', 'Faces F', 'Euler value'], lab7(x)):
            print(f"    {name} = {value:.8g}")
    print('8. The Möbius strip and its boundary')
    print('Fit a heater rated at 4 W per meter along one complete boundary component of an unstretched insulating strip. Ignore seam length and overlaps.')
    print('For a strip with 3 m long edges, how does heater power change from one to four half turns?')
    for x, y in [(1, 3), (4, 3)]:
        print(f'  Half turns k = {x} · Edge length s = {y} m')
        for name, value in zip(['One circuit m', 'Components'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
