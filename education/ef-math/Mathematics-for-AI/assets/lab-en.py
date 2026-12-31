"""Mathematics for AI · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
import math


# Weighted inputs    P = 0.5x + 2y + 1
# x = Lit zones x   [0, 8]    step 1
# y = Pump state y   [0, 1]    step 1
# Returns  Lights kW, Pump kW, Predicted kW
def lab1(x, y):
    lights = 0.5*x
    pump = 2*y
    return (lights, pump, 1 + lights + pump)


# ReLU activation    z = x − 4,   ReLU(z) = max(0, z)
# x = Demand x   [0, 8] kW   step 0.25
# Returns  Difference z kW, Shortfall kW
def lab2(x):
    gap = x - 4
    return (gap, max(0, gap))


# Mean squared error    L(w) = [(w−2)² + (w−4)² + (w−6)²] / 3
# x = Prediction w   [0, 8] kW   step 0.25
# Returns  Mean error kW, MSE kW²
def lab3(x):
    errors = [x - v for v in (2, 4, 6)]
    return (sum(errors)/3, sum(e**2 for e in errors)/3)


# Gradient descent    w(0) = 1,   w(n+1) = w(n) − 2η(w(n) − 4)
# x = Learning rate η   [0.05, 1]    step 0.05
# Returns  First kW, Final kW, Loss kW²
def lab4(x):
    w = 1
    for i in range(6):
        w -= 2*x*(w-4)
        if i == 0:
            first = w
    return (first, w, (w-4)**2 + 8/3)


# Standardizing features    z = (x − 5) / s
# x = Power x   [0, 10] kW   step 0.5
# y = Spread s   [0.5, 3] kW   step 0.5
# Returns  z score, Absolute gap kW
def lab5(x, y):
    return (x-5)/y,abs(x-5)


# Softmax probabilities    p = exp(x/T) / (exp(x/T) + 2)
# x = First score   [-3, 4]    step 0.25
# y = Temperature   [0.5, 3]    step 0.5
# Returns  First class %, Second class %, Third class %
def lab6(x, y):
    w=math.exp(x/y)
    return 100*w/(w+2),100/(w+2),100/(w+2)


# The chain rule in reverse    h = 2w,  p = 3h,  L = (p − 9)²/2
# x = First weight   [0, 3]    step 0.1
# Returns  Loss, Output kW, Gradient
def lab7(x):
    return (6*x-9)**2/2,6*x,6*(6*x-9)


# Overfitting and validation    Etrain = 8/(n+1),   Eval = Etrain + n/2
# x = Extra rounds   [0, 12]    step 1
# Returns  Validation kW, Training kW, Gap kW
def lab8(x):
    return 8/(x+1)+x/2,8/(x+1),x/2


if __name__ == "__main__":
    print('1. Weighted inputs')
    print('Assume a constant base load of 1 kW, 0.5 kW per lit zone and 2 kW for a pump that stays on.')
    print('Can you increase lighting from two to six zones within a 5 kW budget? Find the most zones you can light.')
    for x, y in [(2, 1), (6, 1)]:
        print(f'  Lit zones x = {x} · Pump state y = {y}')
        for name, value in zip(['Lights kW', 'Pump kW', 'Predicted kW'], lab1(x, y)):
            print(f"    {name} = {value:.8g}")
    print('2. ReLU activation')
    print('For two hours, solar generation stays at 4 kW and each demand scenario is steady. The sole backup is a lossless battery rated at 3 kW with 5 kWh available.')
    print('Can the battery cover two hours at both 6 kW and 7 kW of demand?')
    for x in [6, 7]:
        print(f'  Demand x = {x} kW')
        for name, value in zip(['Difference z kW', 'Shortfall kW'], lab2(x)):
            print(f"    {name} = {value:.8g}")
    print('3. Mean squared error')
    print('Solar power at noon measured 2, 4 and 6 kW on three similar days. Give each day equal weight.')
    print('Compare constant forecasts of 3 and 4 kW. Which lowers the mean squared error, and by how much?')
    for x in [3, 4]:
        print(f'  Prediction w = {x} kW')
        for name, value in zip(['Mean error kW', 'MSE kW²'], lab3(x)):
            print(f"    {name} = {value:.8g}")
    print('4. Gradient descent')
    print('A constant predictor fitted to loads of 2, 4 and 6 kW targets 4 kW. Start at 1 kW and reuse all three measurements each step.')
    print('After six updates the estimate must be within 0.05 kW of the target. Which learning rate works, 0.25 or 1?')
    for x in [0.25, 1]:
        print(f'  Learning rate η = {x}')
        for name, value in zip(['First kW', 'Final kW', 'Loss kW²'], lab4(x)):
            print(f"    {name} = {value:.8g}")
    print('5. Standardizing features')
    print('Flag readings at least two standard deviations from the mean at this hour. Two arrays both average 5 kW. Today each produces 7 kW.')
    print('Which array is flagged if the spreads are 2 and 1 kW?')
    for x, y in [(7, 2), (7, 1)]:
        print(f'  Power x = {x} kW · Spread s = {y} kW')
        for name, value in zip(['z score', 'Absolute gap kW'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. Softmax probabilities')
    print('Normal, overheating and sensor error score 2, 0 and 0. An operator reviews the waveform when normal gets less than 70%.')
    print('Does raising T from 1 to 2 change the review decision?')
    for x, y in [(2, 1), (2, 2)]:
        print(f'  First score = {x} · Temperature = {y}')
        for name, value in zip(['First class %', 'Second class %', 'Third class %'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. The chain rule in reverse')
    print('Use power in kW. The loss is half the squared difference between prediction and target. The target for this instant is 9 kW.')
    print('Compare the gradient and loss as w changes from 1 to 1.5.')
    for x in [1, 1.5]:
        print(f'  First weight = {x}')
        for name, value in zip(['Loss', 'Output kW', 'Gradient'], lab7(x)):
            print(f"    {name} = {value:.8g}")
    print('8. Overfitting and validation')
    print('Use month one for training, month two for validation and month three for testing. Select the model with smaller validation mean absolute error.')
    print('Choose between two and seven rounds. Compare the training errors too.')
    for x in [2, 7]:
        print(f'  Extra rounds = {x}')
        for name, value in zip(['Validation kW', 'Training kW', 'Gap kW'], lab8(x)):
            print(f"    {name} = {value:.8g}")
