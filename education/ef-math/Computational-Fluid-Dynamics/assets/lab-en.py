"""Computational Fluid Dynamics · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
import math


# A control volume    T′ = T + 0.2(20 − T)
# x = Steps n   [0, 12]    step 1
# Returns  Estimate °C, Continuous °C, Absolute error °C
def lab1(x):
    temp = 20+40*0.8**int(x)
    exact = 20+40*math.exp(-0.2*x)
    return (temp, exact, abs(temp-exact))


# Upwind transport    C = 4/n,   Tᵢ′ = (1 − C)Tᵢ + C Tᵢ₋₁
# x = Steps in 4 s   [4, 12]    step 1
# Returns  Courant number, Cell 5 °C, Heat in cell 5 %
def lab2(x):
    n = int(x)
    c = 4/n
    fraction = math.comb(n, 4)*c**4*(1-c)**(n-4)
    return (c, 20+40*fraction, 100*fraction)


# Diffusion stability    T′ = (1 − 2r)T + rL + rR,   r = 0.1 Δt
# x = Step size Δt   [0.5, 8] s   step 0.5
# Returns  r, Centre °C, Neighbour °C
def lab3(x):
    r = 0.1*x
    return (r, 60-80*r, 20+40*r)


# Pressure-driven flow    uᵢ′ = (uᵢ₋₁ + uᵢ₊₁)/2 + 2.5   (cm/s)
# x = Iterations n   [0, 20]    step 1
# Returns  Centre cm/s, Centre error cm/s, Flow rate L/s
def lab4(x):
    edge, centre = 0, 0
    for _ in range(int(x)):
        edge, centre = centre/2+2.5, edge+2.5
    flow = 0.05*(2*edge+centre)
    return (centre, 10-centre, flow)


# Continuity and the Reynolds number    Q = πD²U/4,   Re = UD/ν
# x = Diameter D   [4, 20] mm   step 0.5
# y = Flow Q   [2, 16] mL/s   step 1
# Returns  Reynolds number, Mean speed m/s, Area mm²
def lab5(x, y):
    area=math.pi*x*x/4
    u=y/area
    return 1000*u*x,u,area


# Numerical diffusion and total heat    Tᵢ(new) = (1−C)Tᵢ + CTᵢ₋₁
# x = Cells per meter   [1, 12]    step 1
# y = Steps per cell   [1, 6]    step 1
# Returns  Peak temperature °C, Excess heat kJ, Peak loss K
def lab6(x, y):
    n=int(x)
    t=[60.0]*n+[20.0]*(3*n)
    for _ in range(n*int(y)):
        t=[v+(t[i-1]-v)/y for i,v in enumerate(t)]
    return max(t),sum(v-20 for v in t)/n,60-max(t)


# Grid error and iteration error    Qₙ = (4/3)(1−1/n²),   Q = 4/3
# x = Iterations k   [0, 96]    step 2
# y = Intervals n   [2, 16]    step 2
# Returns  Iteration error %, Grid error %, Computed flow L/s
def lab7(x, y):
    n=int(y)
    u=[0.0]*(n+1)
    for _ in range(int(x)):
        u=[0]+[(u[i-1]+u[i+1])/2+40/n**2 for i in range(1,n)]+[0]
    q=0.2*sum(u)/n
    return abs(100*(1-1/n**2)-75*q),100/n**2,q


# Balancing flows by pressure correction    δp = α(Qᵢₙ − Qₒᵤₜ)/(g₁ + g₂)
# x = Fraction α   [0, 2]    step 0.1
# y = Predicted inflow   [3, 10] L/s   step 1
# Returns  Imbalance L/s, Pressure change kPa, New outflow L/s
def lab8(x, y):
    dp=2*x*(y-2)
    return (1-x)*(y-2),dp,2+0.2*dp


if __name__ == "__main__":
    print('1. A control volume')
    print('Cold water enters a mixing tank continuously. At each whole second, check whether the water that began at 60 °C has reached 45 °C or less. Use the continuous mixing model as a reference.')
    print('The target is 45 °C or less. Do the one-second calculation and the continuous mixing model agree at 2 and 3 seconds? Explain the direction of the error.')
    for x in [2, 3]:
        print(f'  Steps n = {x}')
        for name, value in zip(['Estimate °C', 'Continuous °C', 'Absolute error °C'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Upwind transport')
    print('Each cell holds the same mass of water with constant specific heat. At the start, water in the pipe stores 320 kJ of extra thermal energy above 20 °C. Compare two estimates for cell 5 at 4 seconds.')
    print('With four and eight steps, how much extra energy is in cell 5 in kJ? What happens when all cells are included?')
    for x in [4, 8]:
        print(f'  Steps in 4 s = {x}')
        for name, value in zip(['Courant number', 'Cell 5 °C', 'Heat in cell 5 %'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Diffusion stability')
    print('A thermal storage liquid exchanges no heat with the exterior. Diffusion alone cannot produce a temperature below the initial minimum of 20 °C.')
    print('Take a single step of 2 seconds and a separate single step of 6 seconds. Which gives an impossible temperature? The two runs end at different times.')
    for x in [2, 6]:
        print(f'  Step size Δt = {x} s')
        for name, value in zip(['r', 'Centre °C', 'Neighbour °C'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. Pressure-driven flow')
    print('A parallel-plate channel is 1 m long and 1 m wide with a pressure drop of 2000 Pa. Hydraulic power is pressure drop times flow rate. Use cubic metres per second for flow. The iteration count tracks calculation steps. It is independent of elapsed time.')
    print('Estimate hydraulic power from the flow rates after four and eight iterations. Can more iterations remove all the error in this flow estimate?')
    for x in [4, 8]:
        print(f'  Iterations n = {x}')
        for name, value in zip(['Centre cm/s', 'Centre error cm/s', 'Flow rate L/s'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Continuity and the Reynolds number')
    print('A pump maintains 8 mL/s in a heat exchanger test. Both candidate pipes are long and the water has the same kinematic viscosity.')
    print('How do speed and Reynolds number scale when diameter falls from 8 mm to 4 mm?')
    for x, y in [(8, 8), (4, 8)]:
        print(f'  Diameter D = {x} mm · Flow Q = {y} mL/s')
        for name, value in zip(['Reynolds number', 'Mean speed m/s', 'Area mm²'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Numerical diffusion and total heat')
    print('Heat capacity per unit length is 1 kJ/(m·K). Insulate the walls and measure excess energy relative to 20 °C. Each cell crossing takes two steps.')
    print('Compare peak temperature and excess heat after one second with one and four cells per meter.')
    for x, y in [(1, 2), (4, 2)]:
        print(f'  Cells per meter = {x} · Steps per cell = {y}')
        for name, value in zip(['Peak temperature °C', 'Excess heat kJ', 'Peak loss K'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. Grid error and iteration error')
    print('Allow 32 sweeps on each of two grids with identical pressure forcing. Wall speeds vanish and flow uses trapezoidal integration.')
    print('Does refining from four to eight intervals improve flow accuracy at the same iteration count?')
    for x, y in [(32, 4), (32, 8)]:
        print(f'  Iterations k = {x} · Intervals n = {y}')
        for name, value in zip(['Iteration error %', 'Grid error %', 'Computed flow L/s'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. Balancing flows by pressure correction')
    print('An intermediate solution for a fixed coolant chamber predicts 6 L/s entering and 2 L/s leaving. Test mass balance after one linear pressure correction.')
    print('Compare the remaining flow imbalance after half and full correction.')
    for x, y in [(0.5, 6), (1, 6)]:
        print(f'  Fraction α = {x} · Predicted inflow = {y} L/s')
        for name, value in zip(['Imbalance L/s', 'Pressure change kPa', 'New outflow L/s'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
