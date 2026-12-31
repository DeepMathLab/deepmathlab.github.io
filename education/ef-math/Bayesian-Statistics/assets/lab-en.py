"""Bayesian Statistics · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
import math


# Bayes’ rule    P(F | A) = 0.8p / [0.8p + 0.2(1 − p)]
# x = Prior   [0, 100] %   step 5
# Returns  True alarms, False alarms, Posterior %
def lab1(x):
    true_alarms = 0.8*x
    false_alarms = 0.2*(100-x)
    return (true_alarms, false_alarms, 100*true_alarms/(true_alarms+false_alarms))


# Beta updating    Beta(2+s, 2+6−s),   E[p] = (2+s)/10
# x = Successes in six   [0, 6]    step 1
# Returns  α, β, Posterior mean %
def lab2(x):
    a, b = 2+x, 8-x
    return (a, b, 100*a/(a+b))


# Predictive probability    P(2) = a(a+1)/110,  P(≥1) = 1 − b(b+1)/110
# x = Earlier successes in six   [0, 6]    step 1
# Returns  Next start %, Both %, At least one %
def lab3(x):
    a, b = 2+x, 8-x
    both = (a/10)*((a+1)/11)
    none = (b/10)*((b+1)/11)
    return (10*a, 100*both, 100*(1-none))


# Expected loss    L = 60p,   60p = 12   ⇒   p = 0.2
# x = Posterior fault risk   [0, 100] %   step 5
# Returns  Wait kWh, Inspect kWh, Gap kWh
def lab4(x):
    loss = 60*x/100
    return (loss, 12, abs(loss-12))


# Likelihood ratios and odds    O = p/(1 − p),   Onew = O × r
# x = Ratio r   [0.5, 10]    step 0.5
# y = Prior   [5, 50] %   step 5
# Returns  Posterior %, New odds
def lab5(x, y):
    o=x*y/(100-y)
    return 100*o/(1+o),o


# Prior strength    m = (k/2 + s) / (k + 10)
# x = Prior weight   [2, 40]    step 2
# y = Successes   [0, 10]    step 1
# Returns  Posterior mean %, Data weight %
def lab6(x, y):
    return 100*(x/2+y)/(x+10),1000/(x+10)


# Posterior credible intervals    P(p ≥ x) = 1 − x^(n+1)
# x = Lower bound   [0, 1]    step 0.05
# y = Successes   [1, 20]    step 1
# Returns  Interval mass %, Posterior mean %
def lab7(x, y):
    return 100*(1-x**(y+1)),100*(y+1)/(y+2)


# Gaussian sensor fusion    m = 20 + 4(x − 20)/(4 + s²)
# x = Observation   [12, 30] °C   step 1
# y = Noise s   [1, 6] °C   step 1
# Returns  Estimate °C, Data weight %, Posterior SD °C
def lab8(x, y):
    a=4/(4+y*y)
    return 20+a*(x-20),100*a,math.sqrt(4*(1-a))


if __name__ == "__main__":
    print('1. Bayes’ rule')
    print('Two solar inverter fleets use the same alarm. Both have an 80% detection rate and a 20% false alarm rate among healthy units.')
    print('When prior risk rises from 10% to 20%, does the share of alarms due to faults double?')
    for x in [10, 20]:
        print(f'  Prior = {x} %')
        for name, value in zip(['True alarms', 'False alarms', 'Posterior %'], lab1(x)):
            print(f"    {name} = {value:.8g}")
    print('2. Beta updating')
    print('Model starts under identical conditions as independent given a common probability p. Use Beta(2, 2) before the tests.')
    print('Compare records of four and five successes in six attempts. Which posterior mean reaches at least 65%?')
    for x in [4, 5]:
        print(f'  Successes in six = {x}')
        for name, value in zip(['α', 'β', 'Posterior mean %'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Predictive probability')
    print('Six past and two upcoming tests share one unknown success probability. Assume conditional independence and a Beta(2, 2) prior.')
    print('For three and four earlier successes, does the probability of at least one future success in two tests exceed 80%?')
    for x in [3, 4]:
        print(f'  Earlier successes in six = {x}')
        for name, value in zip(['Next start %', 'Both %', 'At least one %'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. Expected loss')
    print('Consider one period for a hypothetical generator. Inspection forgoes 12 kWh and prevents failure. Otherwise a failure would lose 60 kWh.')
    print('When posterior risk rises from 15% to 25%, does the action minimizing average loss change?')
    for x in [15, 25]:
        print(f'  Posterior fault risk = {x} %')
        for name, value in zip(['Wait kWh', 'Inspect kWh', 'Gap kWh'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Likelihood ratios and odds')
    print('Use a prior fault probability of 10% for similarly loaded transformers. Choose one of two tests for the same device.')
    print('Compare the posterior after a single alarm with likelihood ratio 3 or 9.')
    for x, y in [(3, 10), (9, 10)]:
        print(f'  Ratio r = {x} · Prior = {y} %')
        for name, value in zip(['Posterior %', 'New odds'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Prior strength')
    print('Nine of ten starts succeeded under matching conditions. Both analysts use a prior mean of 50% but differ in prior weight.')
    print('How much does the predicted chance of success drop as k rises from 2 to 30?')
    for x, y in [(2, 9), (30, 9)]:
        print(f'  Prior weight = {x} · Successes = {y}')
        for name, value in zip(['Posterior mean %', 'Data weight %'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. Posterior credible intervals')
    print('All cells randomly sampled from the same process passed inspection. Estimate the posterior probability that its true pass rate is at least 80%.')
    print('Does the interval [0.8, 1] contain at least 95% probability after four or thirteen passes?')
    for x, y in [(0.8, 4), (0.8, 13)]:
        print(f'  Lower bound = {x} · Successes = {y}')
        for name, value in zip(['Interval mass %', 'Posterior mean %'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. Gaussian sensor fusion')
    print('A tank model predicts 20 °C. A new reading is 25 °C. Consider using either of two sensors alone.')
    print('How does the estimate change when the noise standard deviation rises from 1 to 4 °C?')
    for x, y in [(25, 1), (25, 4)]:
        print(f'  Observation = {x} °C · Noise s = {y} °C')
        for name, value in zip(['Estimate °C', 'Data weight %', 'Posterior SD °C'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
