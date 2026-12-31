"""Neural Networks · Deep-Math Lab at KENTECH · Python 3.9+
Run this file to compare the starting and target settings for each energy task.
Change inputs using the slider steps shown below. Try other settings from the video as a separate exercise.
"""
import math


# Perceptron weights and thresholds    s = x − y − 4,  a = 1 if s ≥ 0 else 0
# x = Demand x   [0, 12] kW   step 0.5
# y = Generation y   [0, 6] kW   step 1
# Returns  Margin s kW, Decision a, Net demand kW
def lab1(x, y):
    s=x-y-4
    return s,int(s>=0),x-y


# Activation functions and saturation    S = 1/(1 + exp(−z)),  R = max(0,z)
# x = Deviation x   [-8, 8] mV   step 0.5
# y = Scale b   [1, 4] mV   step 1
# Returns  Sigmoid S, ReLU R, Slope dS/dz
def lab2(x, y):
    z=x/y
    s=1/(1+math.exp(-z))
    return s,max(0,z),s*(1-s)


# MLP and the two boundaries of XOR    s = x + y,  a = H(s − 0.5) − H(s − 1.5)
# x = Signal x   [0, 1]    step 0.1
# y = Signal y   [0, 1]    step 1
# Returns  Mismatch a, Lower test, Upper test
def lab3(x, y):
    a=int(x+y>=0.5)
    b=int(x+y>=1.5)
    return a-b,a,b


# Backpropagation and the chain rule    h = max(0, wx),  p = 2h,  L = (p−6)²/2
# x = Weight w   [-1, 3]    step 0.25
# y = Input x   [1, 4]    step 1
# Returns  Loss gradient, Prediction p, Loss L
def lab4(x, y):
    w,signal=x,y
    p=2*max(0,w*signal)
    g=(p-6)*2*signal if w*signal>0 else 0
    return g,p,(p-6)**2/2


# Gradient descent and momentum    v′ = βv + (w−4),  w′ = w − ηv′
# x = Rate η   [0, 2]    step 0.1
# y = Memory β   [0, 0.9]    step 0.1
# Returns  Second weight, First weight, Second loss
def lab5(x, y):
    w=4*x
    v=-4*y+w-4
    u=w-x*v
    return u,w,(u-4)**2/2


# CNN filters and max pooling    a = x − 2,  b = y − x,  m = max(0,a,b)
# x = Middle rise x   [0, 10] K   step 1
# y = Right rise y   [2, 10] K   step 1
# Returns  Pooled peak m K, First change a K, Second change b K
def lab6(x, y):
    a=x-2
    b=y-x
    return max(0,a,b),a,b


# LeNet-5 and average pooling    m = kΔ / 4
# x = Rise Δ   [0, 16] K   step 1
# y = Hot cells k   [1, 4]    step 1
# Returns  Mean rise K, Peak rise K
def lab7(x, y):
    return x*y/4,x


# AlexNet and overlapping max pooling    S = max(2, x) + max(x, y)
# x = Shared value x   [0, 8]    step 1
# y = Right value y   [0, 6]    step 1
# Returns  Output sum S, Left max, Right max
def lab8(x, y):
    a=max(2,x)
    b=max(x,y)
    return a+b,a,b


# ZFNet and first-layer stride    n = ⌊(31 − k)/s⌋ + 1
# x = Kernel width k   [3, 11] px   step 2
# y = Stride s   [1, 4] px   step 1
# Returns  Output side n, All positions, Unused edge px
def lab9(x, y):
    n=(31-x)//y+1
    return n,n*n,31-x-(n-1)*y


# VGGNet and stacks of small filters    r = 1 + 2L,  W = 9LC²
# x = Layers L   [1, 5]    step 1
# y = Channels C   [1, 6]    step 1
# Returns  Stack weights, Field width r px, Single weights
def lab10(x, y):
    r=1+2*x
    return 9*x*y*y,r,r*r*y*y


# GoogLeNet and parallel Inception branches    W = 8d + 9dm,  C = m + 6
# x = Bottleneck d   [1, 8]    step 1
# y = Branch width m   [1, 6]    step 1
# Returns  Branch weights, Weights saved vs direct, Merged width C
def lab11(x, y):
    w=x*(8+9*y)
    return w,72*y-w,y+6


# ResNet residuals and gradients    z = x + ax,  dz/dx = 1 + a
# x = Baseline x   [0, 8] kW   step 1
# y = Coefficient a   [-1, 1]    step 0.25
# Returns  Corrected z kW, Correction kW, Slope
def lab12(x, y):
    return x+x*y,x*y,1+y


# Feature reuse in DenseNet    Cₗ = 8 + ℓk
# x = Layers ℓ   [1, 8]    step 1
# y = Growth rate k   [1, 8]    step 1
# Returns  Output channels, Values, Output bytes B
def lab13(x, y):
    c=8+x*y
    return c,64*c,128*c


# Xception and spatial differences after channel mixing    u = 2 − x,  v = 5 − y,  z = v − u
# x = Left ambient x   [0, 6] K   step 1
# y = Right ambient y   [0, 6] K   step 1
# Returns  Contrast z K, Left mix u K, Right mix v K
def lab14(x, y):
    u=2-x
    v=5-y
    return v-u,u,v


# Compound scaling in EfficientNet    R = (1.28 × 1.25² × γ²)ᵖ = (2γ²)ᵖ
# x = Steps p   [0, 4]    step 1
# y = Side factor γ   [1, 1.3]    step 0.05
# Returns  Work ratio R, Area ratio, Depth ratio
def lab15(x, y):
    area=y**(2*x)
    return 2**x*area,area,1.28**x


# Depthwise convolution in MobileNet    M = 9c + cm,  D = 9cm
# x = Output width m   [1, 12]    step 1
# y = Input width c   [1, 8]    step 1
# Returns  Separable M, Standard D, Saved multiplies
def lab16(x, y):
    m=9*y+x*y
    d=9*x*y
    return m,d,d-m


# U-Net skip connections and segmentation    s₂ = 1 + x,  s₃ = 3 − y,  g = s₂ − s₃
# x = Boost x   [0, 4]    step 1
# y = Reduction y   [0, 4]    step 1
# Returns  Score gap g, Second score, Third score
def lab17(x, y):
    a=1+x
    b=3-y
    return a-b,a,b


# Layer normalization in ConvNeXt    z = (x − μ) / √(v + 10⁻⁶)
# x = Response x   [0, 10]    step 1
# y = Response y   [0, 6]    step 1
# Returns  Normalized z, Mean μ, Variance v
def lab18(x, y):
    m=(x+2*y+2)/3
    v=((x-m)**2+(y-m)**2+(y+2-m)**2)/3
    return (x-m)/math.sqrt(v+1e-6),m,v


# Fused-MBConv in EfficientNetV2    F = 10tc²,  M = tc(2c + 9)
# x = Channels c   [1, 10]    step 1
# y = Expansion t   [2, 4]    step 1
# Returns  Fused F, Separate M, Ratio F to M
def lab19(x, y):
    f=10*y*x*x
    m=y*x*(2*x+9)
    return f,m,f/m


# Movable sampling points in InternImage    T(δ) = (1 − δ)·2 + δb
# x = Offset δ   [0, 1] px   step 0.05
# y = Right rise b   [2, 14] K   step 1
# Returns  Sample T K, Left part K, Right part K
def lab20(x, y):
    a=2*(1-x)
    b=x*y
    return a+b,a,b


# Hybrid Models with convolution and self-attention    w = 2ˣ/(1 + 2ˣ),  z = (1 − w)y + 8w
# x = Score factor x   [-3, 3]    step 0.5
# y = Near rise y   [0, 6] K   step 1
# Returns  Mixed rise z K, Far weight, Near weight
def lab21(x, y):
    w=2**x/(1+2**x)
    return (1-w)*y+8*w,w,1-w


# Relative position sharing in CoAtNet    B = (2w − 1)(2h − 1),  P = (wh)²
# x = Width w   [2, 8]    step 1
# y = Height h   [2, 8]    step 1
# Returns  Bias entries B, Pair scores P, Sites
def lab22(x, y):
    n=x*y
    return (2*x-1)*(2*y-1),n*n,n


# Unfolding and folding patches in MobileViT    i = 4p + q
# x = Column x   [0, 7]    step 1
# y = Row y   [0, 7]    step 1
# Returns  Flat index i, Patch index p, Inner index q
def lab23(x, y):
    p=4*(y//2)+x//2
    q=2*(y%2)+x%2
    return 4*p+q,p,q


# YOLO detection boxes and IoU    I = 4 max(0, w − d),  IoU = I/(8w − I)
# x = Shift d   [0, 10] px   step 1
# y = Box width w   [2, 8] px   step 1
# Returns  IoU, Intersection px², Union px²
def lab24(x, y):
    i=4*max(0,y-x)
    u=8*y-i
    return i/u,i,u


# RNN memory    h(t) = tanh(a h(t−1) + x(t))
# x = Elapsed steps   [0, 12]    step 1
# y = Weight a   [0.25, 1.25]    step 0.25
# Returns  Hidden state, Linear trace
def lab25(x, y):
    h=1
    for _ in range(x):
        h=math.tanh(y*h)
    return h,y**x


# LSTM forget gate    c(t) = f c(t−1),  h(t) = 0.8 tanh(c(t))
# x = Elapsed steps   [0, 16]    step 1
# y = Retention f   [0.1, 1]    step 0.1
# Returns  Cell, Hidden state
def lab26(x, y):
    return y**x,.8*math.tanh(y**x)


# GRU state mixing    h = z h₀ + (1 − z) g
# x = Old weight z   [0, 1]    step 0.1
# y = Candidate g   [-1, 1]    step 0.2
# Returns  Next state, Old part, New part
def lab27(x, y):
    return .8*x+(1-x)*y,.8*x,(1-x)*y


# Bidirectional recurrence    f = tanh(0.5a),   b = tanh(0.5x)
# x = Future state   [-1, 1]    step 0.1
# y = Past state   [-1, 1]    step 0.1
# Returns  Two-way mean, Forward, Backward
def lab28(x, y):
    f=math.tanh(.5*y)
    b=math.tanh(.5*x)
    return (f+b)/2,f,b


# Autoencoder bottleneck    z = (x + y)/2,   MSE = (x − y)²/4
# x = Sensor x   [15, 45] °C   step 1
# y = Sensor y   [20, 40] °C   step 2
# Returns  Mean square K², Reconstruction °C
def lab29(x, y):
    return (x-y)**2/4,(x+y)/2


# VAE sampling    z = 1 + sε,   P = 20 + 2z
# x = Noise ε   [-3, 3]    step 0.25
# y = Spread s   [0.25, 2]    step 0.25
# Returns  Generated power kW, Code z, Output spread kW
def lab30(x, y):
    return 22+2*y*x,1+y*x,2*y


# GAN competitors    L(G) = −ln d,   L(D,fake) = −ln(1 − d)
# x = Realness score   [0.05, 0.95]    step 0.05
# Returns  Generator, Fake term
def lab31(x):
    return -math.log(x),-math.log(1-x)


# Diffusion denoising    x(t) = a x₀ + bε,   b = √(1 − a²)
# x = Predicted noise   [0, 2]    step 0.1
# y = Signal share   [0.2, 1]    step 0.1
# Returns  Estimate, Noisy value, Absolute error
def lab32(x, y):
    b=math.sqrt(1-y*y)
    z=2+b*(1-x)/y
    return z,2*y+b,abs(z-2)


# GNN message passing    h = (1 − a)6 + a(x + 4)/2
# x = Neighbor load   [0, 16] kW   step 1
# y = Neighbor weight   [0, 1]    step 0.1
# Returns  New feature kW, Neighbor mean kW
def lab33(x, y):
    return (1-y)*6+y*(x+4)/2,(x+4)/2


# GCN degree normalization    m = x / √(4d)
# x = Sender degree   [2, 16]    step 1
# y = Sensor feature   [2, 16]    step 2
# Returns  Message, Coefficient
def lab34(x, y):
    return y/math.sqrt(4*x),1/math.sqrt(4*x)


# Graph attention    a = 1/(1 + exp(−x)),   h = 8a + 2(1−a)
# x = Score gap   [-4, 4]    step 0.25
# Returns  Mixed feature, First share %
def lab35(x):
    a=1/(1+math.exp(-x))
    return 2+6*a,100*a


# Two attention heads    w = exp(qk₁) / (exp(qk₁) + exp(qk₂))
# x = Query q   [-3, 3]    step 0.25
# Returns  Head one, Head two, First weight %
def lab36(x):
    w=1/(1+math.exp(-2*x))
    return 6-4*w,2+4*w,100*w


# ViT image patches    N = (S / 2ᵏ)²,   pairs = N²
# x = Patch exponent   [1, 5]    step 1
# y = Image width   [32, 96] px   step 32
# Returns  Patches, Patch side px, Pairs
def lab37(x, y):
    n=(y//(2**x))**2
    return n,2**x,n*n


# Transformer positions    Δθ = 2π Δt/P,   score = cos Δθ
# x = Time gap   [0, 48] h   step 1
# y = Period   [6, 24] h   step 6
# Returns  Position dot, Phase gap °
def lab38(x, y):
    return math.cos(2*math.pi*x/y),360*x/y


# BERT and masked tokens    p = 1 / (1 + exp(−(l + r)))
# x = Right clue   [-4, 4]    step 0.25
# y = Left clue   [-3, 3]    step 1
# Returns  Charge %, Discharge %
def lab39(x, y):
    p=100/(1+math.exp(-x-y))
    return p,100-p


# GPT and next-token generation    p = 1/(1 + exp(−d/T))
# x = Temperature   [0.25, 3]    step 0.25
# y = Score gap   [-3, 3]    step 0.5
# Returns  First choice %, Second choice %
def lab40(x, y):
    p=100/(1+math.exp(-y/x))
    return p,100-p


if __name__ == "__main__":
    print('1. Perceptron weights and thresholds')
    print('Subtract simultaneous rooftop solar generation from building demand. Show a dashboard alert at net demand of 4 kW or more.')
    print('With generation at 2 kW, how does the decision change as demand rises from 5 to 6 kW?')
    for x, y in [(5, 2), (6, 2)]:
        print(f'  Demand x = {x} kW · Generation y = {y} kW')
        for name, value in zip(['Margin s kW', 'Decision a', 'Net demand kW'], lab1(x, y)):
            print(f"    {name} = {value:.8g}")
    print('2. Activation functions and saturation')
    print('Convert the deviation from a reference cell voltage into a score. With a 2 mV scale, review a sigmoid score of at least 0.95.')
    print('As deviation rises from 0 to 8 mV, how do both outputs and the review decision change?')
    for x, y in [(0, 2), (8, 2)]:
        print(f'  Deviation x = {x} mV · Scale b = {y} mV')
        for name, value in zip(['Sigmoid S', 'ReLU R', 'Slope dS/dz'], lab2(x, y)):
            print(f"    {name} = {value:.8g}")
    print('3. MLP and the two boundaries of XOR')
    print('Two indicators report 1 for running and 0 for stopped. Log any mismatch. Intermediate inputs only probe the thresholds.')
    print('With the first indicator at 1, which hidden unit changes the log as the second moves from 0 to 1?')
    for x, y in [(1, 0), (1, 1)]:
        print(f'  Signal x = {x} · Signal y = {y}')
        for name, value in zip(['Mismatch a', 'Lower test', 'Upper test'], lab3(x, y)):
            print(f"    {name} = {value:.8g}")
    print('4. Backpropagation and the chain rule')
    print('The 2 kW baseline supplies input 2. The measured target is 6 kW. Multiply a prediction by 1 kW to recover power.')
    print('Why do weights 1 and 2 need different corrections despite equal losses?')
    for x, y in [(1, 2), (2, 2)]:
        print(f'  Weight w = {x} · Input x = {y}')
        for name, value in zip(['Loss gradient', 'Prediction p', 'Loss L'], lab4(x, y)):
            print(f"    {name} = {value:.8g}")
    print('5. Gradient descent and momentum')
    print('At one operating condition the pump uses 4 kW. Update a constant prediction of w times 1 kW twice on this example.')
    print('At learning rate 0.5, how does the second prediction change when memory rises from 0 to 0.5?')
    for x, y in [(0.5, 0), (0.5, 0.5)]:
        print(f'  Rate η = {x} · Memory β = {y}')
        for name, value in zip(['Second weight', 'First weight', 'Second loss'], lab5(x, y)):
            print(f"    {name} = {value:.8g}")
    print('6. CNN filters and max pooling')
    print('Sample three equally spaced pixels. The left rise is 2 K and the right rise is 8 K. Mark an edge if the rise increases by at least 5 K to the right in one step.')
    print('As the middle rise goes from 2 K to 5 K, compare the endpoint difference and peak response.')
    for x, y in [(2, 8), (5, 8)]:
        print(f'  Middle rise x = {x} K · Right rise y = {y} K')
        for name, value in zip(['Pooled peak m K', 'First change a K', 'Second change b K'], lab6(x, y)):
            print(f"    {name} = {value:.8g}")
    print('7. LeNet-5 and average pooling')
    print('Four thermal pixels cover equal areas. Flag a window for inspection when its mean rise reaches 5 K.')
    print('As the count of cells with an 8 K rise goes from one to three, how do the flag and peak change?')
    for x, y in [(8, 1), (8, 3)]:
        print(f'  Rise Δ = {x} K · Hot cells k = {y}')
        for name, value in zip(['Mean rise K', 'Peak rise K'], lab7(x, y)):
            print(f"    {name} = {value:.8g}")
    print('8. AlexNet and overlapping max pooling')
    print('Use hypothetical dimensionless crack responses from a blade image. Mark each window whose output reaches 5.')
    print('Keep y at 4. How do the mark count and S change as x rises from 3 to 6?')
    for x, y in [(3, 4), (6, 4)]:
        print(f'  Shared value x = {x} · Right value y = {y}')
        for name, value in zip(['Output sum S', 'Left max', 'Right max'], lab8(x, y)):
            print(f"    {name} = {value:.8g}")
    print('9. ZFNet and first-layer stride')
    print('Each image pixel spans 1 mm on the plate. Compare two sampling grids before looking for small scratches.')
    print('Change width and stride from (11, 4) to (7, 2). How do center spacing and position count change?')
    for x, y in [(11, 4), (7, 2)]:
        print(f'  Kernel width k = {x} px · Stride s = {y} px')
        for name, value in zip(['Output side n', 'All positions', 'Unused edge px'], lab9(x, y)):
            print(f"    {name} = {value:.8g}")
    print('10. VGGNet and stacks of small filters')
    print('Each electrode pixel spans 2 mm. Check whether a centered stripe 14 mm wide fits in one output’s receptive field.')
    print('At four channels, does going from two to three layers give enough coverage? How many weights does it add?')
    for x, y in [(2, 4), (3, 4)]:
        print(f'  Layers L = {x} · Channels C = {y}')
        for name, value in zip(['Stack weights', 'Field width r px', 'Single weights'], lab10(x, y)):
            print(f"    {name} = {value:.8g}")
    print('11. GoogLeNet and parallel Inception branches')
    print('Inspect pipe images for localized leaks and broad insulation damage. Each weight in the selected branch occupies two bytes.')
    print('Fix m at 4 and reduce d from 6 to 2. How many bytes are saved and how many channels remain after merging?')
    for x, y in [(6, 4), (2, 4)]:
        print(f'  Bottleneck d = {x} · Branch width m = {y}')
        for name, value in zip(['Branch weights', 'Weights saved vs direct', 'Merged width C'], lab11(x, y)):
            print(f"    {name} = {value:.8g}")
    print('12. ResNet residuals and gradients')
    print('Add a proportional correction to a baseline forecast. A separate measurement gives 6 kW. Compare absolute errors at this one instant.')
    print('For a 4 kW baseline, compare error and input sensitivity at coefficients 0 and 0.5.')
    for x, y in [(4, 0), (4, 0.5)]:
        print(f'  Baseline x = {x} kW · Coefficient a = {y}')
        for name, value in zip(['Corrected z kW', 'Correction kW', 'Slope'], lab12(x, y)):
            print(f"    {name} = {value:.8g}")
    print('13. Feature reuse in DenseNet')
    print('A camera checking panels for hairline cracks reserves 3072 bytes for the final block output. Each value takes two bytes.')
    print('At growth rate 4, do the outputs from three and five layers each fit?')
    for x, y in [(3, 4), (5, 4)]:
        print(f'  Layers ℓ = {x} · Growth rate k = {y}')
        for name, value in zip(['Output channels', 'Values', 'Output bytes B'], lab13(x, y)):
            print(f"    {name} = {value:.8g}")
    print('14. Xception and spatial differences after channel mixing')
    print('Relative to one reference, pipe surface rises are 2 K on the left and 5 K on the right. The second channel records local ambient rises.')
    print('With a 1 K ambient rise on the left, how does contrast change if the right ambient rise goes from 2 K to 4 K?')
    for x, y in [(1, 2), (1, 4)]:
        print(f'  Left ambient x = {x} K · Right ambient y = {y} K')
        for name, value in zip(['Contrast z K', 'Left mix u K', 'Right mix v K'], lab14(x, y)):
            print(f"    {name} = {value:.8g}")
    print('15. Compound scaling in EfficientNet')
    print('A baseline model uses 100 million multiply-accumulates per image. The budget is 300 million. Each image yields one defect score.')
    print('At one scaling step, which side factor fits the budget, 1.1 or 1.25?')
    for x, y in [(1, 1.1), (1, 1.25)]:
        print(f'  Steps p = {x} · Side factor γ = {y}')
        for name, value in zip(['Work ratio R', 'Area ratio', 'Depth ratio'], lab15(x, y)):
            print(f"    {name} = {value:.8g}")
    print('16. Depthwise convolution in MobileNet')
    print('A drone transforms a 10×10×4 map to m channels of the same spatial size. Count every multiplication, including those over zero padding.')
    print('As output width grows from four to eight, how many multiplications does the separable layer use and save in total?')
    for x, y in [(4, 4), (8, 4)]:
        print(f'  Output width m = {x} · Input width c = {y}')
        for name, value in zip(['Separable M', 'Standard D', 'Saved multiplies'], lab16(x, y)):
            print(f"    {name} = {value:.8g}")
    print('17. U-Net skip connections and segmentation')
    print('Only the second and fourth of four equal-area pixels are dirty. Positive means dirty. Count segmentation errors against these labels.')
    print('Raise both boost and reduction from 0 to 2. What happens to the positive count and pixel errors?')
    for x, y in [(0, 0), (2, 2)]:
        print(f'  Boost x = {x} · Reduction y = {y}')
        for name, value in zip(['Score gap g', 'Second score', 'Third score'], lab17(x, y)):
            print(f"    {name} = {value:.8g}")
    print('18. Layer normalization in ConvNeXt')
    print('Hypothetical thermal channels encode temperature rises divided by 1 K. Inspect the first normalized output after a common increase.')
    print('All three readings rise by 2 K. Compare the means and first normalized outputs for [6, 2, 4] and [8, 4, 6].')
    for x, y in [(6, 2), (8, 4)]:
        print(f'  Response x = {x} · Response y = {y}')
        for name, value in zip(['Normalized z', 'Mean μ', 'Variance v'], lab18(x, y)):
            print(f"    {name} = {value:.8g}")
    print('19. Fused-MBConv in EfficientNetV2')
    print('A hypothetical device sustains eight fused or four separate multiplications per microsecond. Assume no additional delay.')
    print('At expansion 2, which design processes one site faster as the channel count increases from two to four?')
    for x, y in [(2, 2), (4, 2)]:
        print(f'  Channels c = {x} · Expansion t = {y}')
        for name, value in zip(['Fused F', 'Separate M', 'Ratio F to M'], lab19(x, y)):
            print(f"    {name} = {value:.8g}")
    print('20. Movable sampling points in InternImage')
    print('Adjacent pixels on a cooling tube have rises of 2 K and 10 K. Label interpolated rises of at least 6 K as warm.')
    print('How do the sample and label change as offset increases from 0.25 px to 0.75 px?')
    for x, y in [(0.25, 10), (0.75, 10)]:
        print(f'  Offset δ = {x} px · Right rise b = {y} K')
        for name, value in zip(['Sample T K', 'Left part K', 'Right part K'], lab20(x, y)):
            print(f"    {name} = {value:.8g}")
    print('21. Hybrid Models with convolution and self-attention')
    print('Nearby and distant regions have warmed by 2 K and 8 K. A hypothetical rule rechecks the nearby region when the mixed feature reaches 6 K.')
    print('Why does changing x from 0 to 1 affect the decision to recheck the nearby region?')
    for x, y in [(0, 2), (1, 2)]:
        print(f'  Score factor x = {x} · Near rise y = {y} K')
        for name, value in zip(['Mixed rise z K', 'Far weight', 'Near weight'], lab21(x, y)):
            print(f"    {name} = {value:.8g}")
    print('22. Relative position sharing in CoAtNet')
    print('Extract one feature per panel group. Each stored relative bias occupies two bytes. Both maps have three rows.')
    print('Increase the width from four to six sites. How much do bias storage and the number of comparisons grow?')
    for x, y in [(4, 3), (6, 3)]:
        print(f'  Width w = {x} · Height h = {y}')
        for name, value in zip(['Bias entries B', 'Pair scores P', 'Sites'], lab22(x, y)):
            print(f"    {name} = {value:.8g}")
    print('23. Unfolding and folding patches in MobileViT')
    print('A square array contains 64 cells, one per site. The device uses patch order while the maintenance display uses original coordinates.')
    print('A hot spot moves from (1, 1) to (3, 1). How does its index change? What locations would ordinary row order incorrectly display?')
    for x, y in [(1, 1), (3, 1)]:
        print(f'  Column x = {x} · Row y = {y}')
        for name, value in zip(['Flat index i', 'Patch index p', 'Inner index q'], lab23(x, y)):
            print(f"    {name} = {value:.8g}")
    print('24. YOLO detection boxes and IoU')
    print('A predicted box matches the size of a 6 px wide damaged region. Assume the class is right and there is one candidate. Count IoU of at least 0.5 as a location match.')
    print('How does the match decision change as horizontal error grows from 1 px to 3 px?')
    for x, y in [(1, 6), (3, 6)]:
        print(f'  Shift d = {x} px · Box width w = {y} px')
        for name, value in zip(['IoU', 'Intersection px²', 'Union px²'], lab24(x, y)):
            print(f"    {name} = {value:.8g}")
    print('25. RNN memory')
    print('After one vibration pulse no new signal arrives. Each step is one second. Display an event while its hidden state is at least 0.1.')
    print('At a = 0.5 compare the indicator after 2 and 4 seconds.')
    for x, y in [(2, 0.5), (4, 0.5)]:
        print(f'  Elapsed steps = {x} · Weight a = {y}')
        for name, value in zip(['Hidden state', 'Linear trace'], lab25(x, y)):
            print(f"    {name} = {value:.8g}")
    print('26. LSTM forget gate')
    print('A demand peak leaves a cell value of one. Update hourly with no additional writes.')
    print('After three hours which setting retains at least half, 0.5 or 0.9?')
    for x, y in [(3, 0.5), (3, 0.9)]:
        print(f'  Elapsed steps = {x} · Retention f = {y}')
        for name, value in zip(['Cell', 'Hidden state'], lab26(x, y)):
            print(f"    {name} = {value:.8g}")
    print('27. GRU state mixing')
    print('Interpret positive as a rising solar trend and negative as falling. A new candidate of −0.4 follows a state of 0.8.')
    print('Which old weight changes the trend to falling, 0.2 or 0.8?')
    for x, y in [(0.2, -0.4), (0.8, -0.4)]:
        print(f'  Old weight z = {x} · Candidate g = {y}')
        for name, value in zip(['Next state', 'Old part', 'New part'], lab27(x, y)):
            print(f"    {name} = {value:.8g}")
    print('28. Bidirectional recurrence')
    print('One reading is missing from a completed power log. Compare the signs and sizes of dimensionless outputs using both contexts.')
    print('With past state 0.8 compare future states −0.8 and 0.8.')
    for x, y in [(-0.8, 0.8), (0.8, 0.8)]:
        print(f'  Future state = {x} · Past state = {y}')
        for name, value in zip(['Two-way mean', 'Forward', 'Backward'], lab28(x, y)):
            print(f"    {name} = {value:.8g}")
    print('29. Autoencoder bottleneck')
    print('Flag imbalances when reconstruction error exceeds 9 K².')
    print('With y at 20 °C, does changing x from 24 to 28 °C trigger the flag?')
    for x, y in [(24, 20), (28, 20)]:
        print(f'  Sensor x = {x} °C · Sensor y = {y} °C')
        for name, value in zip(['Mean square K²', 'Reconstruction °C'], lab29(x, y)):
            print(f"    {name} = {value:.8g}")
    print('30. VAE sampling')
    print('Generate possible outputs for one weather summary. Hold noise at one.')
    print('Compare samples and mean power at spreads of 0.5 and 1.5.')
    for x, y in [(1, 0.5), (1, 1.5)]:
        print(f'  Noise ε = {x} · Spread s = {y}')
        for name, value in zip(['Generated power kW', 'Code z', 'Output spread kW'], lab30(x, y)):
            print(f"    {name} = {value:.8g}")
    print('31. GAN competitors')
    print('Score two generated demand traces with one discriminator. Smaller losses favor the respective player.')
    print('Which loss falls when the score rises from 0.2 to 0.8?')
    for x in [0.2, 0.8]:
        print(f'  Realness score = {x}')
        for name, value in zip(['Generator', 'Fake term'], lab31(x)):
            print(f"    {name} = {value:.8g}")
    print('32. Diffusion denoising')
    print('A thermal pixel has normalized brightness two. Use signal coefficient 0.6 and noise coefficient 0.8 with a noise sample of one.')
    print('Compare restoration errors for noise predictions of 0.7 and 1.')
    for x, y in [(0.7, 0.6), (1, 0.6)]:
        print(f'  Predicted noise = {x} · Signal share = {y}')
        for name, value in zip(['Estimate', 'Noisy value', 'Absolute error'], lab32(x, y)):
            print(f"    {name} = {value:.8g}")
    print('33. GNN message passing')
    print('Use a neighbor weight of 0.5. Examine buildings whose updated feature reaches 6.5 kW.')
    print('Will the center change category when x rises from 8 to 12 kW?')
    for x, y in [(8, 0.5), (12, 0.5)]:
        print(f'  Neighbor load = {x} kW · Neighbor weight = {y}')
        for name, value in zip(['New feature kW', 'Neighbor mean kW'], lab33(x, y)):
            print(f"    {name} = {value:.8g}")
    print('34. GCN degree normalization')
    print('An overload sensor has feature score eight. Compare a single message to a nearby receiver.')
    print('Compare contributions at sender degrees 4 and 16.')
    for x, y in [(4, 8), (16, 8)]:
        print(f'  Sender degree = {x} · Sensor feature = {y}')
        for name, value in zip(['Message', 'Coefficient'], lab34(x, y)):
            print(f"    {name} = {value:.8g}")
    print('35. Graph attention')
    print('Two turbines send vibration features eight and two. Review the waveform if the mixture exceeds seven.')
    print('Compare a score gap of zero with two.')
    for x in [0, 2]:
        print(f'  Score gap = {x}')
        for name, value in zip(['Mixed feature', 'First share %'], lab35(x)):
            print(f"    {name} = {value:.8g}")
    print('36. Two attention heads')
    print('Encode two load intervals as values of two and six. Compare how the two heads read them.')
    print('Find the absolute gap between heads at q equal to zero and one.')
    for x in [0, 1]:
        print(f'  Query q = {x}')
        for name, value in zip(['Head one', 'Head two', 'First weight %'], lab36(x)):
            print(f"    {name} = {value:.8g}")
    print('37. ViT image patches')
    print('Each patch in a 64 by 64 thermal image attends to every patch including itself.')
    print('Count scores as patch width changes from four to eight pixels.')
    for x, y in [(2, 64), (3, 64)]:
        print(f'  Patch exponent = {x} · Image width = {y} px')
        for name, value in zip(['Patches', 'Patch side px', 'Pairs'], lab37(x, y)):
            print(f"    {name} = {value:.8g}")
    print('38. Transformer positions')
    print('One cycle lasts 24 hours. Multiply the fraction of a cycle by one full turn.')
    print('Compare the position scores six and twenty four hours back.')
    for x, y in [(6, 24), (24, 24)]:
        print(f'  Time gap = {x} h · Period = {y} h')
        for name, value in zip(['Position dot', 'Phase gap °'], lab38(x, y)):
            print(f"    {name} = {value:.8g}")
    print('39. BERT and masked tokens')
    print('Infer an action after a solar surplus. The left clue is +1. Later stored energy supplies the right clue.')
    print('Compare charge probabilities for right clues −1 and +1.')
    for x, y in [(-1, 1), (1, 1)]:
        print(f'  Right clue = {x} · Left clue = {y}')
        for name, value in zip(['Charge %', 'Discharge %'], lab39(x, y)):
            print(f"    {name} = {value:.8g}")
    print('40. GPT and next-token generation')
    print('Rise and fall are the two possible continuations. Rise leads by one. Fix the sample draw at 0.70.')
    print('Which token is sampled at temperatures one and two?')
    for x, y in [(1, 1), (2, 1)]:
        print(f'  Temperature = {x} · Score gap = {y}')
        for name, value in zip(['First choice %', 'Second choice %'], lab40(x, y)):
            print(f"    {name} = {value:.8g}")
