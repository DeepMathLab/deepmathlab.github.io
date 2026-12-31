"""Numerical Linear Algebra · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
import math


# Elimination and back substitution    p + q = a,   2p + 3q = b
# x = Reading b   [6, 24] kW   step 0.5
# y = Reading a   [3, 8] kW   step 0.5
# Returns  Power q kW, Power p kW
def lab1(x, y):
    q=x-2*y
    return q,y-q


# Small pivots and rounding    εp + q = 1,   p + q = 2,   ε = 10⁻ᵏ
# x = Exponent k   [1, 8]    step 1
# y = Digits d   [2, 6]    step 1
# Returns  Unswapped error kW, Pivoted error kW, Unswapped p kW
def lab2(x, y):
    def rnd(t):
        return float(format(t,'.'+str(int(y))+'g'))
    m=10**int(x)
    e=1/m
    q=rnd(rnd(2-m)/rnd(1-m))
    p=rnd(rnd(1-q)/e)
    s=rnd(rnd(1-2*e)/rnd(1-e))
    best=rnd(2-s)
    exact=1/(1-e)
    return abs(p-exact),abs(best-exact),p


# Reusing an LU factorization    A = LU,   Lz = b,   UT = z
# x = Heat input a   [0, 12] W   step 0.5
# y = Heat input c   [0, 8] W   step 1
# Returns  First rise K, Second rise K, Intermediate z₂ W
def lab3(x, y):
    z=y+x/2
    t=z/1.5
    return (x+t)/2,t,z


# Residual versus solution error    r = b − Aẑ = A(z − ẑ)
# x = Signal gap d   [0, 0.2] kW   step 0.01
# y = Second gain s   [0.01, 0.2]    step 0.01
# Returns  Error norm kW, Residual norm kW, Second estimate kW
def lab4(x, y):
    e=x/y
    return e,x,1+e


# Near-parallel equations and conditioning    κ∞(A) = ‖A‖∞ ‖A⁻¹‖∞ = (2+δ)²/δ,   δ > 0
# x = Gain gap δ   [0.01, 0.4]    step 0.01
# y = Reading shift η   [0.01, 0.1] kW   step 0.01
# Returns  Power error kW, Condition number, Second estimate kW
def lab5(x, y):
    e=y/x
    return e,(2+x)**2/x,2+e


# Orthogonalization by removing projections    r = b − (q₁ᵀb)q₁,   q₂ = r/‖r‖₂
# x = First sample x   [0, 10] V   step 0.25
# y = Second sample y   [0, 10] V   step 1
# Returns  Remainder norm V, Common level V, Dot product V
def lab6(x, y):
    a=(x+y)/2
    return math.hypot(x-a,y-a),a,math.sqrt(2)*a


# QR factorization and least squares    A = QR,   Rβ = Qᵀb,   Aᵀ(b−Aβ) = 0
# x = Middle power x   [0, 10] kW   step 0.25
# y = Last power y   [2, 10] kW   step 1
# Returns  Squared loss kW², Slope kW/h, Intercept kW
def lab7(x, y):
    s=(y-2)/2
    a=(2+x+y)/3-s
    return (2-a)**2+(x-a-s)**2+(y-a-2*s)**2,s,a


# Jacobi and Gauss–Seidel iteration    u = 1−a + av,   v = 1−a + au
# x = Sweeps k   [0, 12]    step 1
# y = Coupling a   [0.1, 1.2]    step 0.1
# Returns  Jacobi v error %, Sequential v error %
def lab8(x, y):
    u=v=p=q=0.0
    for _ in range(int(x)):
        u,v=1-y+y*v,1-y+y*u
        p=1-y+y*q
        q=1-y+y*p
    return 100*abs(1-v),100*abs(1-q)


# Sparse matrices and compressed rows    nnz = 3n−2,   B = 12 nnz + 4(n+1)
# x = Unknowns n   [3, 35]    step 1
# Returns  Compressed B, Dense B, Nonzeros
def lab9(x):
    count=3*x-2
    return 12*count+4*(x+1),8*x*x,count


# Two search directions in conjugate gradients    p₀ᵀAp₁ = 0,   α = (pᵀr)/(pᵀAp)
# x = Ratio k   [1, 20]    step 1
# Returns  SD residual %, CG residual %, First step K/W
def lab10(x):
    a=2/(1+x)
    r=1-a
    if x==1:
        return 0,0,a
    u=r+r*r
    v=-r+r*r
    step=r*(u-v)/(u*u+x*v*v)
    cg=math.hypot(r-step*u,-r-step*x*v)/math.sqrt(2)
    return 100*r*r,100*cg,a


# Power iteration and the dominant eigenvalue    v(new) = Av/‖Av‖₂,   λ̂ = vᵀAv
# x = Iterations k   [0, 16]    step 1
# y = Eigenvalue μ   [1, 4] s⁻²   step 0.25
# Returns  Estimate s⁻², Component ratio, Residual norm s⁻²
def lab11(x, y):
    u=v=1/math.sqrt(2)
    for _ in range(int(x)):
        a=4*u
        b=y*v
        size=math.hypot(a,b)
        u,v=a/size,b/size
    lam=4*u*u+y*v*v
    return lam,v/u,math.hypot((4-lam)*u,(y-lam)*v)


# Singular value decomposition and low-rank approximation    A = UΣVᵀ,   A₁ = σ₁u₁v₁ᵀ
# x = Middle offset b   [0, 5] K   step 0.25
# y = Outer offset a   [4, 10] K   step 1
# Returns  Retained share %, First singular K, Frobenius error K
def lab12(x, y):
    s=2*y
    t=math.sqrt(2)*x
    return 100*s*s/(s*s+t*t),s,t


if __name__ == "__main__":
    print('1. Elimination and back substitution')
    print('One meter reads total power. A second weights the circuits by two and three. Assume both circuits only generate and measurements are noiseless.')
    print('With the first meter fixed at 5 kW, what changes when the second rises from 12 to 14 kW?')
    for x, y in [(12, 5), (14, 5)]:
        print(f'  Reading b = {x} kW · Reading a = {y} kW')
        for name, value in zip(['Power q kW', 'Power p kW'], lab1(x, y)):
            print(f"    {name} = {value:.8g}")
    print('2. Small pivots and rounding')
    print('Two circuits supply 2 kW together. An auxiliary meter reads 1 kW after weighting the first power by ε and adding the second. Keep three significant digits.')
    print('As k increases from 2 to 5, compare errors in the first power with and without a row swap.')
    for x, y in [(2, 3), (5, 3)]:
        print(f'  Exponent k = {x} · Digits d = {y}')
        for name, value in zip(['Unswapped error kW', 'Pivoted error kW', 'Unswapped p kW'], lab2(x, y)):
            print(f"    {name} = {value:.8g}")
    print('3. Reusing an LU factorization')
    print('Two components connect to one another and each to a reference plate. Each of the three thermal conductances is 1 W/K. The first node loses T₁ + (T₁−T₂) watts.')
    print('At a first load of 6 W, how do both temperature rises change when the second load increases from 0 to 3 W?')
    for x, y in [(6, 0), (6, 3)]:
        print(f'  Heat input a = {x} W · Heat input c = {y} W')
        for name, value in zip(['First rise K', 'Second rise K', 'Intermediate z₂ W'], lab3(x, y)):
            print(f"    {name} = {value:.8g}")
    print('4. Residual versus solution error')
    print('Set each input to 1 kW with a reference source. Report signals and power in the same units with different gains.')
    print('For a signal gap of 0.02 kW compare second power estimates at gains 0.1 and 0.01.')
    for x, y in [(0.02, 0.1), (0.02, 0.01)]:
        print(f'  Signal gap d = {x} kW · Second gain s = {y}')
        for name, value in zip(['Error norm kW', 'Residual norm kW', 'Second estimate kW'], lab4(x, y)):
            print(f"    {name} = {value:.8g}")
    print('5. Near-parallel equations and conditioning')
    print('Generation totals 5 kW. A second meter weights only the second generator by 1+δ. This meter alone has a bias of 0.02 kW.')
    print('How do both estimated powers and the condition number change as the gain gap narrows from 0.1 to 0.01?')
    for x, y in [(0.1, 0.02), (0.01, 0.02)]:
        print(f'  Gain gap δ = {x} · Reading shift η = {y} kW')
        for name, value in zip(['Power error kW', 'Condition number', 'Second estimate kW'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Orthogonalization by removing projections')
    print('Record a pair of voltages from opposite sides of a generator. Remove the component shared equally by both channels and examine the differential signal.')
    print('Compare the common level and remaining vector length for (6,2) V and (4,4) V.')
    for x, y in [(6, 2), (4, 4)]:
        print(f'  First sample x = {x} V · Second sample y = {y} V')
        for name, value in zip(['Remainder norm V', 'Common level V', 'Dot product V'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. QR factorization and least squares')
    print('Fit three equally spaced power measurements with equal weights. Endpoint readings stay at 2 and 6 kW while the middle reading changes.')
    print('How do slope and squared loss change when middle power rises from 4 to 7 kW?')
    for x, y in [(4, 6), (7, 6)]:
        print(f'  Middle power x = {x} kW · Last power y = {y} kW')
        for name, value in zip(['Squared loss kW²', 'Slope kW/h', 'Intercept kW'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. Jacobi and Gauss–Seidel iteration')
    print('Each point has equal thermal conductance to its neighbor and a reference plate, giving a = 0.5. Divide each rise by the exact rise of 10 K to obtain u and v.')
    print('Compare absolute errors in the second temperature after two and four sweeps.')
    for x, y in [(2, 0.5), (4, 0.5)]:
        print(f'  Sweeps k = {x} · Coupling a = {y}')
        for name, value in zip(['Jacobi v error %', 'Sequential v error %'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
    print('9. Sparse matrices and compressed rows')
    print('A controller stores a coefficient matrix for interior nodes along a thermal storage rod. Count only the matrix arrays, excluding vectors and management overhead.')
    print('How much extra memory does each format need when the number of interior points rises from 10 to 20?')
    for x in [10, 20]:
        print(f'  Unknowns n = {x}')
        for name, value in zip(['Compressed B', 'Dense B', 'Nonzeros'], lab9(x)):
            print(f"    {name} = {value:.8g}")
    print('10. Two search directions in conjugate gradients')
    print('Two independent components dissipate 1 W each through conductances of 1 and k W/K. Divide residual length after two steps by its initial length for comparison.')
    print('What relative residual remains for steepest descent and conjugate gradients as k rises from 3 to 9?')
    for x in [3, 9]:
        print(f'  Ratio k = {x}')
        for name, value in zip(['SD residual %', 'CG residual %', 'First step K/W'], lab10(x)):
            print(f"    {name} = {value:.8g}")
    print('11. Power iteration and the dominant eigenvalue')
    print('For an undamped support the eigenvalues of mass-normalized stiffness are squared natural angular frequencies. In modal coordinates use eigenvalues of 4 and 2 s⁻².')
    print('Compare estimates of the higher natural angular frequency after one and three iterations.')
    for x, y in [(1, 2), (3, 2)]:
        print(f'  Iterations k = {x} · Eigenvalue μ = {y} s⁻²')
        for name, value in zip(['Estimate s⁻²', 'Component ratio', 'Residual norm s⁻²'], lab11(x, y)):
            print(f"    {name} = {value:.8g}")
    print('12. Singular value decomposition and low-rank approximation')
    print('Two outer sensors stay 4 K above a reference. The middle reading swings from b above to b below it. Reconstruct using only the largest singular value.')
    print('How do the retained fraction of the sum of squares and reconstruction error change as b grows from 1 to 4 K?')
    for x, y in [(1, 4), (4, 4)]:
        print(f'  Middle offset b = {x} K · Outer offset a = {y} K')
        for name, value in zip(['Retained share %', 'First singular K', 'Frobenius error K'], lab12(x, y)):
            print(f"    {name} = {value:.8g}")
