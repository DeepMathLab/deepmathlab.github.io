"""Computational Geometry · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
import math


# Orientation test    D = 6y − 2 × 3,   d = |D| / √40
# x = Height y of P   [-2, 4] m   step 0.25
# Returns  D m², Distance d m
def lab1(x):
    cross = 6*x-2*3
    return (cross, abs(cross)/math.hypot(6,2))


# Convex hull    u = max(0, h − 4),   A = 24 + 3u
# x = Height h of P   [1, 7] m   step 0.25
# Returns  Corners, Area m², Perimeter m
def lab2(x):
    u = max(0,x-4)
    return (5 if u>0 else 4, 24+3*u, 14+2*math.hypot(3,u))


# Voronoi regions    dₐ² = (x−1)² + (y−1)²,   3x + y = 14
# x = Position x   [0, 8] m   step 0.25
# y = Position y   [0, 4] m   step 0.25
# Returns  To A m, To B m
def lab3(x, y):
    a = math.hypot(x-1,y-1)
    b = math.hypot(x-7,y-3)
    return (a, b)


# Shoelace area    2A = |Σ(xᵢ yᵢ₊₁ − yᵢ xᵢ₊₁)|
# x = Top vertex x   [0, 8] m   step 0.5
# Returns  Signed sum m², Area m²
def lab4(x):
    points = [(0,0),(8,0),(8,3),(x,6),(0,4),(0,0)]
    total = sum(a*d-b*c for (a,b),(c,d) in zip(points,points[1:]))
    return (total, abs(total)/2)


# Segment intersections and collinearity    h = 0: L = max(0, min(6,x+1) − max(0,x−1))
# x = Midpoint x   [-2, 8] m   step 0.5
# y = Half height h   [0, 3] m   step 0.5
# Returns  Contact code, Overlap L m
def lab5(x, y):
    if y>0:
        return (2 if 0<x<6 else int(x in (0,6))),0
    d=min(6,x+1)-max(0,x-1)
    return (3 if d>0 else int(d==0)),max(0,d)


# Testing a point in a polygon    P ∉ ∂Ω, N mod 2 = 1 ⇒ P ∈ int(Ω)
# x = Position x   [-1, 7] m   step 0.5
# y = Position y   [-1, 7] m   step 0.5
# Returns  Location code, Ray crossings
def lab6(x, y):
    edges=[(0,0),(2,2),(4,2),(6,0)]
    n=sum(a>x and low<=y<6 for a,low in edges)
    on=any(x==a and low<=y<=6 for a,low in edges)
    on=on or (y==0 and 0<=x<=6) or (y==2 and 2<=x<=4)
    on=on or (y==6 and (0<=x<=2 or 4<=x<=6))
    return (0 if on else 2*(n%2)-1),n


# Polygon clipping and triangulation    h = 6 − s/2,   A = 6s/2 + hs/2
# x = Cut position s   [0.5, 6] m   step 0.25
# Returns  Clipped area m², Cut height m, Second triangle m²
def lab7(x):
    h=6-x/2
    return (6+h)*x/2,h,h*x/2


# Closest pairs and ties    d² = min(36, x² + y², (x − 6)² + y²)
# x = Position x   [0, 6] m   step 0.5
# y = Position y   [0, 8] m   step 0.5
# Returns  Minimum distance m, Pairs at minimum, Minimum square m²
def lab8(x, y):
    d=[36,x*x+y*y,(x-6)**2+y*y]
    m=min(d)
    return math.sqrt(m),d.count(m),m


if __name__ == "__main__":
    print('1. Orientation test')
    print('A straight cooling pipe runs from A(0, 0) to B(6, 2). Take the shortest unobstructed branch from a device at P(3, y) to the pipe segment.')
    print('There is 1.5 m of spare pipe. Can it reach the device at both heights of 2 m and 3 m?')
    for x in [2, 3]:
        print(f'  Height y of P = {x} m')
        for name, value in zip(['D m²', 'Distance d m'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Convex hull')
    print('Run a monitoring cable along the shortest convex boundary enclosing five points at an energy storage yard. There are 21 m of cable. Ignore connection allowances.')
    print('Is there enough cable with the central point P at both 5 m and 6 m high?')
    for x in [5, 6]:
        print(f'  Height h of P = {x} m')
        for name, value in zip(['Corners', 'Area m²', 'Perimeter m'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Voronoi regions')
    print('Connect charging point P straight to source A or B. At a fixed current with identical wire types, assume a round trip loss of 2 W per meter of one way distance.')
    print('Hold y at 2 m and move x from 3 m to 6 m. Does the preferred source change? How much loss can switching save at the new location?')
    for x, y in [(3, 2), (6, 2)]:
        print(f'  Position x = {x} m · Position y = {y} m')
        for name, value in zip(['To A m', 'To B m'], lab3(x, y)):
            print(f"    {name} = {value:.8g}")
    print('4. Shoelace area')
    print('Assume solar modules cover 75% of a flat roof and provide 0.2 kW of rated power per square meter of module area. Ignore individual module sizes.')
    print('Move the top vertex from x = 2 m to x = 6 m. Which layout reaches at least 5.8 kW of rated power?')
    for x in [2, 6]:
        print(f'  Top vertex x = {x} m')
        for name, value in zip(['Signed sum m²', 'Area m²'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Segment intersections and collinearity')
    print('Represent two straight cooling pipes at the same elevation by their centerlines in plan view. Ignore pipe thickness and fitting lengths.')
    print('At x = 6 m, how do contact type and overlap change when h drops from 1 m to 0 m?')
    for x, y in [(6, 1), (6, 0)]:
        print(f'  Midpoint x = {x} m · Half height h = {y} m')
        for name, value in zip(['Contact code', 'Overlap L m'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Testing a point in a polygon')
    print('The lower left corner of a heat exchanger cover is the origin. A notch forms an access aisle. Place the sensor center strictly inside the cover and ignore its size.')
    print('At height 4 m can we still install the sensor after moving from x = 1 m to x = 3 m?')
    for x, y in [(1, 4), (3, 4)]:
        print(f'  Position x = {x} m · Position y = {y} m')
        for name, value in zip(['Location code', 'Ray crossings'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. Polygon clipping and triangulation')
    print('Insulate the full clipped region of a flat roof. Assume heat loss drops uniformly by 5 W per square meter and ignore seams.')
    print('How much extra heat loss can be avoided by moving the cut from 4 m to 6 m?')
    for x in [4, 6]:
        print(f'  Cut position s = {x} m')
        for name, value in zip(['Clipped area m²', 'Cut height m', 'Second triangle m²'], lab7(x)):
            print(f"    {name} = {value:.8g}")
    print('8. Closest pairs and ties')
    print('Compare the centers of three ground heat exchangers. Set an exercise target of at least 5.5 m between every pair. Soil conditions and thermal interference are outside this model.')
    print('Does moving C from (3,4) to (3,6) meet the spacing target? Coordinates are in meters.')
    for x, y in [(3, 4), (3, 6)]:
        print(f'  Position x = {x} m · Position y = {y} m')
        for name, value in zip(['Minimum distance m', 'Pairs at minimum', 'Minimum square m²'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
