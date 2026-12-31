"""Number Theory · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
from math import gcd, lcm


# Quotients and remainders    n = 5q + r,   0 ≤ r < 5
# x = Part count n   [1, 25]    step 1
# Returns  Quotient q, Remainder r
def lab1(x):
    return divmod(x, 5)


# Divisors and primes    n = d × h
# x = Tile count n   [2, 24]    step 1
# Returns  Divisors, d, h
def lab2(x):
    pairs = [k for k in range(1, x + 1) if x % k == 0]
    d = max(k for k in pairs if k * k <= x)
    return (len(pairs), d, x // d)


# Greatest common divisor    g = gcd(18, b),   N = 18/g + b/g
# x = Second length b   [6, 24] m   step 1
# Returns  Max length g m, Pieces N
def lab3(x):
    length = gcd(18, x)
    return (length, 18 // length + x // length)


# Cycles and the LCM    L = lcm(4, b)
# x = Second period b   [2, 10] min   step 1
# Returns  Repeat L min, Cycles of 4, Cycles of b
def lab4(x):
    repeat = lcm(4, x)
    return (repeat, repeat // 4, repeat // x)


# Counting divisors by exponents    N = 2ᵃ × 3ᵇ,   τ(N) = (a + 1)(b + 1)
# x = Power of two   [0, 6]    step 1
# y = Power of three   [0, 3]    step 1
# Returns  Divisor count, Parts N
def lab5(x, y):
    return (x+1)*(y+1),2**x*3**y


# Odd sums and square numbers    n² − (n − 1)² = 2n − 1
# x = Side length n   [1, 15]    step 1
# Returns  New cells, Total cells
def lab6(x):
    return 2*x-1,x*x


# Congruences with shifted starts    t ≡ 0 (mod 4), t ≡ d (mod 6), d ≤ t < 24
# x = Start offset d   [0, 11] min   step 1
# Returns  Coincidences, Second pulses
def lab7(x):
    times=range(int(x),24,6)
    return sum(t%4==0 for t in times),len(times)


# Whole number combinations    3a + 5b = P,   a,b ∈ {0,1,2,…}
# x = Target P   [1, 40] kW   step 1
# Returns  Valid pairs, Pairs tested
def lab8(x):
    n=int(x//5)+1
    return sum((x-5*b)%3==0 for b in range(n)),n


if __name__ == "__main__":
    print('1. Quotients and remainders')
    print('Each module supplies 300 W under fixed conditions. In this model only complete groups of five deliver power. Ignore losses.')
    print('How much usable power is gained when the module count rises from fourteen to fifteen?')
    for x in [14, 15]:
        print(f'  Part count n = {x}')
        for name, value in zip(['Quotient q', 'Remainder r'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Divisors and primes')
    print('Use every square solar collector of side 1 m to fill a rectangle without gaps. Insulation runs along the outer perimeter only.')
    print('What is the shortest perimeter using thirteen collectors, and using fourteen?')
    for x in [13, 14]:
        print(f'  Tile count n = {x}')
        for name, value in zip(['Divisors', 'd', 'h'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Greatest common divisor')
    print('Cut two cable runs for a model plant into the longest possible equal pieces with no waste. Each piece needs one connector at each end.')
    print('Keep the first run at 18 m. How many extra connectors are needed if the second changes from 12 m to 13 m?')
    for x in [12, 13]:
        print(f'  Second length b = {x} m')
        for name, value in zip(['Max length g m', 'Pieces N'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. Cycles and the LCM')
    print('Two pumps start together and repeat every 4 and b minutes respectively. Each draws 2 kW for ten seconds at a time. Assume exact timing and no other loads.')
    print('Compare periods b of 6 and 7 minutes. Will another 4 kW start occur in the first 15 minutes after the initial start?')
    for x in [6, 7]:
        print(f'  Second period b = {x} min')
        for name, value in zip(['Repeat L min', 'Cycles of 4', 'Cycles of b'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Counting divisors by exponents')
    print('Test generator sensors in equal batches without leftovers. The bench can handle anything from a single sensor to the entire lot.')
    print('How many more batch sizes are possible when the lot grows from 12 to 72 sensors?')
    for x, y in [(2, 1), (3, 2)]:
        print(f'  Power of two = {x} · Power of three = {y}')
        for name, value in zip(['Divisor count', 'Parts N'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Odd sums and square numbers')
    print('Each cell holds a 2 W heater element. Assume the supply runs every element at its rated power simultaneously.')
    print('How much extra power is needed to grow from four to six cells per side?')
    for x in [4, 6]:
        print(f'  Side length n = {x}')
        for name, value in zip(['New cells', 'Total cells'], lab6(x)):
            print(f"    {name} = {value:.8g}")
    print('7. Congruences with shifted starts')
    print('Two wind monitors each send one record per signal. Each coincidence triggers a relay that uses 3 J. Treat signals as instantaneous.')
    print('Compare relay energy for offsets of one and two minutes from the start up to but excluding minute 24.')
    for x in [1, 2]:
        print(f'  Start offset d = {x} min')
        for name, value in zip(['Coincidences', 'Second pulses'], lab7(x)):
            print(f"    {name} = {value:.8g}")
    print('8. Whole number combinations')
    print('A load bank has ample 3 kW and 5 kW resistors. Each resistor is off or at rated power. Add the active ratings to obtain the total.')
    print('How do the number of combinations and minimum unit count change from 15 kW to 30 kW?')
    for x in [15, 30]:
        print(f'  Target P = {x} kW')
        for name, value in zip(['Valid pairs', 'Pairs tested'], lab8(x)):
            print(f"    {name} = {value:.8g}")
