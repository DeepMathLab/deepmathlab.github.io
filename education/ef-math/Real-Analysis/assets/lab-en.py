"""Real Analysis · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""


# Sequence limits    a(n) = 5 + 2/n,   |a(n) − 5| = 2/n
# x = Term n   [1, 16]    step 1
# Returns  Value, Distance
def lab1(x):
    return (5 + 2/x, 2/x)


# Continuity and tolerance    |P − 6| = 3|I − 2|,   δ = ε/3
# x = Power tolerance ε   [0.3, 3] W   step 0.3
# Returns  Half-width δ A, Lower bound A, Upper bound A
def lab2(x):
    d = x / 3
    return (d, 2 - d, 2 + d)


# Intermediate values    f(t) = t² − 5,   f(a) < 0 < f(b)
# x = Halvings   [0, 5]    step 1
# Returns  Left a h, Right b h, Width h
def lab3(x):
    left, right = 2.0, 3.0
    for _ in range(x):
        mid = (left + right) / 2
        if mid**2 < 5:
            left = mid
        else:
            right = mid
    return (left, right, right - left)


# Series and tails    S = 8(1 − 1/2ⁿ),   8 − S = 8/2ⁿ
# x = Terms added n   [1, 8]    step 1
# Returns  Sum S, Error
def lab4(x):
    gap = 8 / 2**x
    return (8 - gap, gap)


# Cauchy sequences and suprema    uₙ = 10 − 8/n,   sup{uₙ ∶ n ≥ 1} = 10
# x = Start n   [1, 32]    step 1
# y = Extra steps h   [1, 12]    step 1
# Returns  Change kW, Change bound kW, Initial power kW
def lab5(x, y):
    return 8/x-8/(x+y),8/x,10-8/x


# The mean value theorem and power    E(t) = t + at²,   E′(c) = (E(T) − E(0))/T
# x = End time T   [1, 8] h   step 0.5
# y = Coefficient a   [0.5, 3] kW/h   step 0.5
# Returns  Average power kW, Match time c h, Final power kW
def lab6(x, y):
    return 1+y*x,x/2,1+2*y*x


# Upper and lower sums for integration    P(t) = at,   Δt = 2/n,   U − L = 4a/n
# x = Subintervals n   [1, 24]    step 1
# y = Ramp rate a   [0.5, 4] kW/h   step 0.5
# Returns  Gap kWh, Lower sum L kWh, Upper sum U kWh
def lab7(x, y):
    d=2*y/x
    return 2*d,2*y-d,2*y+d


# Pointwise and uniform convergence    fₙ(t) = tⁿ,   Eₙ = sup ∣tⁿ − f(t)∣
# x = Exponent n   [1, 24]    step 1
# y = Endpoint b   [0.5, 1]    step 0.05
# Returns  Supremum error, Endpoint error
def lab8(x, y):
    e=y**x
    return e,0 if y==1 else e


if __name__ == "__main__":
    print('1. Sequence limits')
    print('A machine consumes 2 kWh once at startup and runs at 5 kW. Including startup in the first reading gives an average power of (2 + 5n)/n kW over n hours.')
    print('The green band shows ±0.5. Here, check distance < 0.25. At which whole hour does average power first differ from running power by less than 0.25 kW?')
    for x in [8, 9]:
        print(f'  Term n = {x}')
        for name, value in zip(['Value', 'Distance'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Continuity and tolerance')
    print('A 3 V supply has a target current of 2 A. Check the deviation from the 6 W target when current rises to exactly 2.2 A.')
    print('The power difference must be strictly below the tolerance. Which setting works, 0.6 W or 0.9 W?')
    for x in [0.6, 0.9]:
        print(f'  Power tolerance ε = {x} W')
        for name, value in zip(['Half-width δ A', 'Lower bound A', 'Upper bound A'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Intermediate values')
    print('Model generator power at t hours as t² kW against a steady 5 kW demand. Estimate the crossing time by the midpoint of the retained interval.')
    print('After four and five halvings, can interval width alone guarantee a time error of at most one minute?')
    for x in [4, 5]:
        print(f'  Halvings = {x}')
        for name, value in zip(['Left a h', 'Right b h', 'Width h'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. Series and tails')
    print('Start with 8 kWh of waste heat. Each stage recovers half the remaining heat. Assume no other losses or new heat input.')
    print('Does the recovery fraction first reach at least 95% in four stages or five?')
    for x in [4, 5]:
        print(f'  Terms added n = {x}')
        for name, value in zip(['Sum S', 'Error'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Cauchy sequences and suprema')
    print('A generator estimator displays uₙ kW on update n. Assume the formula continues to hold. Stop when every pair of readings from that point onward differs by less than 1 kW.')
    print('Can readings stop at update four or eight? Compare the change four steps ahead with the supremum over all future changes.')
    for x, y in [(4, 4), (8, 4)]:
        print(f'  Start n = {x} · Extra steps h = {y}')
        for name, value in zip(['Change kW', 'Change bound kW', 'Initial power kW'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. The mean value theorem and power')
    print('After startup a generator produces cumulative energy E(t) as modeled above. Its initial power is 1 kW and power rises steadily by 4 kW each hour.')
    print('When does instantaneous power equal the average as the observation window expands from four to six hours?')
    for x, y in [(4, 2), (6, 2)]:
        print(f'  End time T = {x} h · Coefficient a = {y} kW/h')
        for name, value in zip(['Average power kW', 'Match time c h', 'Final power kW'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. Upper and lower sums for integration')
    print('A solar simulator starts at 0 kW and increases by 2 kW per hour for two hours. We want the energy interval obtained from endpoints to be at most 1 kWh wide.')
    print('Which partition meets the target, four or ten subintervals?')
    for x, y in [(4, 2), (10, 2)]:
        print(f'  Subintervals n = {x} · Ramp rate a = {y} kW/h')
        for name, value in zip(['Gap kWh', 'Lower sum L kWh', 'Upper sum U kWh'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. Pointwise and uniform convergence')
    print('A controller produces 10tⁿ kW at input fraction t. Its target is 0 kW below one and 10 kW at exactly one. Allow an error of 1.2 kW.')
    print('Which meets the limit everywhere from 0 to 0.8, the quadratic or the tenth power model?')
    for x, y in [(2, 0.8), (10, 0.8)]:
        print(f'  Exponent n = {x} · Endpoint b = {y}')
        for name, value in zip(['Supremum error', 'Endpoint error'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
