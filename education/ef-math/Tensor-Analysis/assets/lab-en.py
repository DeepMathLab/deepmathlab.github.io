"""Tensor Analysis · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
import math


# Stress on a face    n = (u, v),   t = (4u + 2v, 2u + 4v)
# x = Normal angle θ   [0, 90] °   step 5
# Returns  x component kPa, y component kPa, Magnitude kPa
def lab1(x):
    a = math.radians(x)
    u, v = math.cos(a), math.sin(a)
    p, q = 4*u + 2*v, 2*u + 4*v
    return (p, q, math.hypot(p, q))


# Rotating strain axes    ε(θ) = 400 cos²θ + 100 sin²θ   (µε)
# x = Sensor angle θ   [0, 90] °   step 5
# Returns  A µε, B µε, Sum µε
def lab2(x):
    a = math.radians(x)
    u = 400*math.cos(a)**2 + 100*math.sin(a)**2
    return (u, 500-u, 500)


# Principal stresses    (8 − λ)(2 − λ) = s²,   λ = 5 ± √(9 + s²)
# x = Shear stress s   [0, 6] MPa   step 0.25
# Returns  Maximum MPa, Minimum MPa
def lab3(x):
    d = math.sqrt(9+x*x)
    return (5+d, 5-d)


# Directional conduction    q = −K ∇T = (−k, −2)
# x = Horizontal k   [1, 6] W/(m·K)   step 0.25
# Returns  x component W/m², y component W/m², Magnitude W/m²
def lab4(x):
    return (-x, -2, math.hypot(x, 2))


# Rotating axes and stress invariants    S′ = QᵀSQ,   tr S′ = a + 2
# x = Axis angle   [0, 90] °   step 5
# y = First stress a   [3, 10] kPa   step 1
# Returns  First normal kPa, Second normal kPa, Trace kPa
def lab5(x, y):
    c=math.cos(math.radians(x))
    p=2+(y-2)*c*c
    return p,y+2-p,y+2


# Double contraction and stress power    p = σ : D = 40 + 2τd
# x = Shear entry d   [-20, 20] ×10⁻³ s⁻¹   step 1
# y = Shear stress τ   [1, 5] kPa   step 1
# Returns  Power density W/m³, Shear term W/m³
def lab6(x, y):
    s=2*x*y
    return 40+s,s


# Heat flux under material rotation    K = Q diag(k,2) Qᵀ,   q = −K∇T
# x = Fiber angle   [-90, 90] °   step 5
# y = Fiber k   [2, 10] W/(m·K)   step 1
# Returns  Vertical flux W/m², Horizontal flux W/m²
def lab7(x, y):
    a=math.radians(x)
    return (y-2)*math.sin(2*a),4+2*(y-2)*math.cos(a)**2


# A fourth-order map from strain to stress    σᵢⱼ = Σₖₗ Cᵢⱼₖₗ εₖₗ
# x = Axial strain   [0, 8] ‰   step 0.5
# y = Poisson ratio   [0, 0.4]    step 0.05
# Returns  Axial stress MPa, Width stress MPa
def lab8(x, y):
    p=15*x/(1-y*y)
    return p,y*p


if __name__ == "__main__":
    print('1. Stress on a face')
    print('Compare two small cuts of equal area in a model turbine part. The stress matrix from the lesson is uniform. Each face has area 0.02 m².')
    print('Multiply the traction magnitude in kPa by 1000 and by the area of 0.02 m² to get newtons. Turn the normal from 0° to 45°. By how many newtons does the magnitude of the resultant force increase?')
    for x in [0, 45]:
        print(f'  Normal angle θ = {x} °')
        for name, value in zip(['x component kPa', 'y component kPa', 'Magnitude kPa'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Rotating strain axes')
    print('Two perpendicular sensors A and B, each 200 mm long, follow the small strains of a support plate. Sensor A starts at 30° from horizontal.')
    print('Compare the difference in extension between the two sensors when A is at 30° and at 45°. Give your answers in millimetres.')
    for x in [30, 45]:
        print(f'  Sensor angle θ = {x} °')
        for name, value in zip(['A µε', 'B µε', 'Sum µε'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Principal stresses')
    print('In two simulations of a generator support plate, the horizontal and vertical tensile stresses stay at 8 MPa and 2 MPa. Only shear changes.')
    print('Increase shear stress from 0 to 4 MPa. Find the percentage increase in the largest in-plane principal stress.')
    for x in [0, 4]:
        print(f'  Shear stress s = {x} MPa')
        for name, value in zip(['Maximum MPa', 'Minimum MPa'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. Directional conduction')
    print('Inside a cooling plate, consider a 0.5 m² section with its normal pointing left. Maintain the temperature gradient from the lesson with uniform heat flux over the section.')
    print('Raise horizontal conductivity k from 1 to 4 W/(m·K). By how many watts does the leftward heat transfer rate increase?')
    for x in [1, 4]:
        print(f'  Horizontal k = {x} W/(m·K)')
        for name, value in zip(['x component W/m²', 'y component W/m²', 'Magnitude W/m²'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Rotating axes and stress invariants')
    print('A model support has uniform principal stresses of 6 and 2 kPa in its plane. Record normal stresses in two perpendicular directions.')
    print('How do the two readings and their mean change from 30° to 60°?')
    for x, y in [(30, 6), (60, 6)]:
        print(f'  Axis angle = {x} ° · First stress a = {y} kPa')
        for name, value in zip(['First normal kPa', 'Second normal kPa', 'Trace kPa'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Double contraction and stress power')
    print('A generator pad of volume 0.05 m³ has uniform instantaneous stress and strain rate. Its shear stress is 2 kPa.')
    print('How does total stress power change when the shear entry d goes from 5 to −5?')
    for x, y in [(5, 2), (-5, 2)]:
        print(f'  Shear entry d = {x} ×10⁻³ s⁻¹ · Shear stress τ = {y} kPa')
        for name, value in zip(['Power density W/m³', 'Shear term W/m³'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. Heat flux under material rotation')
    print('Take upward as positive across a horizontal cut of area 0.5 m². The gradient is (−2,0) K/m throughout the cut and k = 8 W/(m·K).')
    print('How does signed upward heat transfer change as the fiber angle goes from 45° to −45°?')
    for x, y in [(45, 8), (-45, 8)]:
        print(f'  Fiber angle = {x} ° · Fiber k = {y} W/(m·K)')
        for name, value in zip(['Vertical flux W/m²', 'Horizontal flux W/m²'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. A fourth-order map from strain to stress')
    print('A model backsheet stretches by 0.5% at fixed width. Both candidate materials have E = 15 GPa and remain elastic by assumption.')
    print('Compare the transverse stresses the frame must maintain for materials with ν of 0 and 0.25.')
    for x, y in [(5, 0), (5, 0.25)]:
        print(f'  Axial strain = {x} ‰ · Poisson ratio = {y}')
        for name, value in zip(['Axial stress MPa', 'Width stress MPa'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
