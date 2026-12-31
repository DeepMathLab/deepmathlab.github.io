const lessonGuides = [
 [
  ["같은 교류 전원에 부품을 바꿔 연결했더니 전류가 달라졌습니다. 저항이 같은데도 전류의 크기가 달라지는 이유를 직각삼각형으로 설명할 수 있을까요?","Changing a component on the same alternating voltage supply changes the current even though resistance stays fixed. Can a right triangle help us explain the change?"],
  ["교류의 흐름을 방해하는 정도를 임피던스라고 해요. 저항을 가로축, 리액턴스라는 또 다른 성분을 세로축에 표시하면 원점에서 그 점까지의 거리가 임피던스의 크기입니다.","Impedance describes opposition to alternating current. Plot resistance horizontally and the other component, reactance, vertically. The distance from the origin gives the magnitude of the impedance."],
  ["제곱하면 −1이 되는 수를 i라고 써요. 저항 3 Ω과 리액턴스 X Ω을 복소수 Z = 3 + iX로 묶습니다. 실효값은 같은 저항에서 평균 발열이 같은 직류의 크기로 교류를 나타냅니다. 전압의 실효값은 12 V이고 구할 값은 전류의 실효값이에요.","Let i denote a number whose square is −1. Combine a resistance of 3 Ω and reactance X Ω as Z = 3 + iX. The root mean square value equals the constant DC value that produces the same average heating in a resistor. Given 12 V root mean square voltage, find the corresponding root mean square current."],
  ["X = 4일 때 두 직각변이 3과 4이므로 빗변은 √(3² + 4²) = 5 Ω입니다. 전압을 이 크기로 나누면 전류의 실효값은 12 ÷ 5 = 2.4 A입니다.","For X = 4 the perpendicular sides have lengths 3 and 4. The hypotenuse is √(3² + 4²) = 5 Ω. Dividing voltage by this magnitude gives a current of 12 ÷ 5 = 2.4 A."],
  ["X를 −4로 바꿔도 제곱하면 16이므로 전류의 크기는 같습니다. X가 0일 때 빗변이 3 Ω으로 가장 짧아져 전류는 12 ÷ 3 = 4 A로 최대예요.","Changing X to −4 leaves its square at 16 and the current magnitude unchanged. At X = 0 the impedance is smallest at 3 Ω, giving the largest current, 12 ÷ 3 = 4 A."]
 ],
 [
  ["발전기 코일 두 개가 같은 주파수에서 각각 실효값 4 V의 전압을 만듭니다. 두 전압의 꼭대기에 도달하는 시각이 다르면 합은 언제나 8 V일까요?","Two generator coils each produce a voltage of 4 V root mean square at the same frequency. If their peaks occur at different times, must the sum still measure 8 V?"],
  ["한 주기를 360°로 보았을 때 두 파동이 어긋난 각을 위상 차라고 해요. 각 전압을 화살표로 그리고 첫째의 끝에 둘째의 시작점을 붙이면 합의 방향과 크기가 보입니다.","Treat one cycle as 360°. The offset between the waves is their phase difference. Draw the voltages as arrows and place the second tail at the first tip to see the magnitude and direction of their sum."],
  ["첫 화살표는 오른쪽으로 4 V입니다. 둘째에 크기가 1인 복소수 cos θ + i sin θ를 곱하면 길이는 유지되고 반시계로 θ만큼 돌아요. θ를 120°로 둡시다.","Point the first 4 V arrow to the right. Multiplying the second by the unit complex number cos θ + i sin θ rotates it counterclockwise without changing its length. Set θ to 120°."],
  ["둘째의 가로 성분은 4 cos 120° = −2, 세로 성분은 4 sin 120° = 2√3입니다. 합은 (4 − 2, 2√3)이므로 길이가 √(2² + 12) = 4 V예요.","The second arrow has components 4 cos 120° = −2 and 4 sin 120° = 2√3. The sum is (4 − 2, 2√3), whose length is √(2² + 12) = 4 V."],
  ["두 화살표가 나란할 때의 8 V에서 절반으로 줄었습니다. 180°에서는 길이가 같고 반대라 합이 0이지만, 둘째가 3 V였다면 4 − 3 = 1 V가 남아요.","That is half the 8 V from aligned arrows. At 180° equal lengths cancel completely. If the second voltage were 3 V instead, the opposing arrows would leave 4 − 3 = 1 V."]
 ],
 [
  ["발전기 진동 센서의 두 신호를 한 점으로 묶어 제곱하는 장치입니다. 입력을 오른쪽으로 조금 바꿀 때와 위쪽으로 조금 바꿀 때 하나의 미분값으로 출력을 예측할 수 있을까요?","A generator vibration sensor combines two signals into one complex number and squares it. Can one derivative predict the response to a small step right or a small step up?"],
  ["출력 변화를 0이 아닌 입력 변화 h로 나눈 값을 차분몫이라고 합니다. 복소미분이 가능하려면 h가 어느 경로로 0에 가까워져도 차분몫이 하나의 값에 다가가야 해요.","Divide the output change by the nonzero input step h to obtain the difference quotient. A complex derivative exists when this quotient approaches the same value along every path as h approaches zero."],
  ["입력은 z = 1 + i이고 출력은 z²입니다. 바뀐 출력에서 처음 출력을 빼면 (z + h)² − z² = 2zh + h²예요. h로 나누면 그래프의 주황색 점인 차분몫 2z + h가 남습니다.","Take z = 1 + i and output z². The change is (z + h)² − z² = 2zh + h². Dividing by h gives the difference quotient 2z + h, plotted in orange."],
  ["h = 0.2이면 차분몫은 2.2 + 2i이고, h = 0.2i이면 2 + 2.2i입니다. 어느 방향이든 중심 2 + 2i까지의 거리는 걸음 크기와 같으므로 극한은 2 + 2i예요.","Taking h = 0.2 gives 2.2 + 2i, while h = 0.2i gives 2 + 2.2i. In every direction the distance to 2 + 2i equals the step length, proving the limit is 2 + 2i."],
  ["걸음 크기를 0.2에서 0.1로 줄이면 그래프의 거리는 절반입니다. 출력 변화를 2zh로 근사할 때 빠진 항은 h²이므로 출력 오차는 0.04에서 0.01로, 사분의 일이 돼요.","Halving the step from 0.2 to 0.1 halves the plotted distance. The linear estimate 2zh omits h², so the error in predicted output drops from 0.04 to 0.01, a quarter of its previous size."]
 ],
 [
  ["원판 한가운데에서 열이 모든 방향으로 고르게 퍼집니다. 원둘레의 일부를 따라가며 복소수를 더하면 그 원호를 통과하는 열의 비율을 어떻게 알아낼 수 있을까요?","Heat spreads evenly in all directions from the centre of a disc. How can adding complex quantities along part of its rim tell us what fraction of heat crosses that arc?"],
  ["원을 따라 아주 짧게 움직인 양 dz를 그곳의 복소수 z로 나누어 더한 극한이 1/z의 경로 적분입니다. 원에서는 이 적분의 허수부가 지나온 각도를 라디안으로 기록해요.","Divide each tiny displacement dz by its complex position z and take the limit of these sums. This is the path integral of 1/z. Along the circle its imaginary part records the angle swept in radians."],
  ["반지름 1 m인 원에서 오른쪽 끝을 출발해 반시계로 돕니다. 중심의 열원이 120 W를 내고 손실이 없으므로 각도 θ인 원호에는 전체의 θ/(2π)만큼이 지나갑니다.","On a circle of radius 1 m, start at the rightmost point and move counterclockwise. The central source supplies 120 W with no losses. An arc of angle θ receives the fraction θ/(2π)."],
  ["각도 t에서 z = cos t + i sin t이고 접선 방향의 변화는 dz = iz dt입니다. 따라서 dz/z = i dt를 0부터 θ까지 더하면 iθ이고, 90°에서는 허수부가 π/2예요.","At angle t, z = cos t + i sin t and the tangent displacement is dz = iz dt. Integrating dz/z = i dt from zero to θ gives iθ. At 90° the imaginary part is π/2."],
  ["90° 원호에는 120 ÷ 4 = 30 W, 270° 원호에는 120 × 3/4 = 90 W가 지나가요. 한 바퀴 돌아 제자리에 와도 적분은 2πi로 한 바퀴를 기록합니다.","The 90° arc carries 120 ÷ 4 = 30 W and the 270° arc carries 120 × 3/4 = 90 W. Returning to the start after one lap leaves the integral at 2πi, recording the full turn."]
 ],
 [
  ["전력 계측기에 같은 증폭기 두 대를 차례로 연결합니다. 신호의 크기를 네 배로 키우고 위상을 120° 바꾸려면 증폭기 한 대는 신호를 어떻게 바꿔야 할까요?","Two identical amplifiers are connected in series in a power meter. To quadruple the signal magnitude and shift its phase by 120°, what should each amplifier do?"],
  ["복소수를 크기와 각도로 쓰는 방법을 극형식이라고 합니다. 복소수를 곱하면 크기는 곱하고 각도는 더하므로, 두 단계의 전체 이득은 한 단계 이득을 제곱한 값이에요.","Polar form describes a complex number by magnitude and angle. Multiplication multiplies magnitudes and adds angles. The combined gain of two identical stages is therefore the square of one stage’s gain."],
  ["한 단계의 복소 이득을 w라 하면 w²이 목표와 같아야 합니다. 한 단계의 크기는 √4 = 2이고, 각도는 두 번 더해 120° 또는 한 바퀴 더 돈 480°가 되면 돼요.","Let w be the gain of one stage. Its square must match the target. Each magnitude is √4 = 2. Twice the angle may equal 120° or the equivalent angle 480°."],
  ["두 각도를 각각 반으로 나누면 60°와 240°입니다. 첫 근은 2(cos 60° + i sin 60°) = 1 + i√3이고 다른 근은 정반대인 −1 − i√3이에요.","Halve the two angles to get 60° and 240°. The first root is 2(cos 60° + i sin 60°) = 1 + i√3. The other is its opposite, −1 − i√3."],
  ["어느 근이든 두 단계에 똑같이 쓰면 목표에 닿아요. 그래프는 첫 근만 따라가므로 목표 위상이 0°에서 360°로 돌면 그 근은 180°만 돌아 2에서 −2로 옮겨갑니다.","Using the same root for both stages meets the target. The graph follows just the first root. As the target turns from 0° to 360°, that root turns only 180°, moving from 2 to −2."]
 ],
 [
  ["교류 계측기의 두 채널에 각각 5 V씩 변화를 주었는데 한쪽은 6 V, 다른 쪽은 4 V 변했어요. 같은 복소 신호를 처리하는데 왜 방향에 따라 반응이 달라질까요?","Change each of two voltage channels separately by 5 V. One output changes by 6 V and the other by 4 V. Why would a complex signal processor respond differently to the two directions?"],
  ["복소미분이 가능하려면 가로와 세로로 구한 차분몫의 극한이 같아야 합니다. 실수부 u와 허수부 v에 대해 이를 성분별로 쓴 두 조건이 코시–리만 방정식입니다.","A complex derivative requires matching limits for horizontal and vertical difference quotients. Writing that requirement separately for the real output u and imaginary output v gives the two Cauchy–Riemann equations."],
  ["입력 z = x + iy의 켤레는 세로 부호를 뒤집은 x − iy입니다. 원 신호에 켤레의 a배를 더하면 출력은 u = (1 + a)x, v = (1 − a)y로 나뉘어요.","For input z = x + iy the conjugate x − iy reverses the vertical sign. Add a times the conjugate to the signal. The output components become u = (1 + a)x and v = (1 − a)y."],
  ["아래첨자는 그 좌표만 바꾼 기울기입니다. uᵧ = −vₓ = 0은 항상 맞지만 uₓ = vᵧ에는 1 + a = 1 − a가 필요해요. a = 0.2이면 1.2와 0.8로 다릅니다.","A subscript denotes the slope along that coordinate. We always have uᵧ = −vₓ = 0. But uₓ = vᵧ requires 1 + a = 1 − a. At a = 0.2 these slopes are 1.2 and 0.8."],
  ["그래서 5 V에 대해 1.2 × 5 = 6 V와 0.8 × 5 = 4 V가 나옵니다. a를 0으로 맞추면 함수는 입력을 그대로 내보내므로 어느 방향이나 미분값이 1이에요.","This explains the responses of 1.2 × 5 = 6 V and 0.8 × 5 = 4 V. Set a to zero and the function returns its input, giving derivative one in every direction."]
 ],
 [
  ["전력계의 필터가 전압 신호를 어떻게 바꾸는지 짧은 다항식으로 계산하려 합니다. 기준 주파수의 절반에서 상대오차를 10% 이하로 낮추려면 몇 차 항까지 써야 할까요?","We want a short polynomial to predict how a meter filter changes a voltage signal. At half the reference frequency, what degree will keep the relative error within 10%?"],
  ["테일러 다항식은 기준점 근처의 함숫값을 거듭제곱들의 합으로 근사해요. 정확한 응답 H와 근삿값 S의 차이를 H로 나눈 뒤 크기를 취하면 상대오차입니다.","A Taylor polynomial uses a sum of powers to approximate a function near a chosen point. To measure relative error, divide the difference H − S by the exact response H and take the magnitude."],
  ["주파수비 t는 50 Hz ÷ 100 Hz = 0.5입니다. 응답 H = 1/(1 + it)를 t = 0 근처에서 근사하려고 1부터 시작해 −it를 거듭 곱한 항을 차례로 더해요.","The frequency ratio t is 50 Hz ÷ 100 Hz = 0.5. To approximate H = 1/(1 + it) near zero, start at 1 and add successive powers of −it."],
  ["일차식 S = 1 − it에 분모를 곱하면 (1 + it)(1 − it) = 1 + t²입니다. 따라서 (H − S)/H = 1 − (1 + t²) = −t²이고 상대오차는 0.5² = 25%예요.","Multiply the linear approximation S = 1 − it by the denominator. This gives (1 + it)(1 − it) = 1 + t². Thus (H − S)/H = −t² and the relative error is 0.5² = 25%."],
  ["중간 항이 지워져 차수를 하나 높일 때마다 오차에 0.5가 곱해져요. 이차는 12.5%, 삼차는 6.25%라서 삼차부터 통과합니다. t = 1에서는 어느 차수든 오차가 100%예요.","Cancellation leaves one extra factor of 0.5 in the error per degree. The quadratic gives 12.5% and the cubic 6.25%, so degree three first qualifies. At t = 1 every degree gives 100% error."]
 ],
 [
  ["얇은 판 위에 원을 그려 그 안에서 밖으로 나간 열과 들어온 열의 차이를 잽니다. 60 W를 내는 작은 열원이 원 밖에 있어도 열은 원을 통과할까요?","Draw a circle on a thin plate and measure heat leaving it minus heat entering. Can heat still cross the circle if a small 60 W source lies outside?"],
  ["원을 반시계로 따라 짧게 (dx, dy)만큼 걸으면 바깥 방향은 오른쪽으로 직각인 (dy, −dx)예요. 열류 (qₓ, qᵧ)와 내적한 qₓ dy − qᵧ dx를 더하면 순유출률입니다.","For a counterclockwise step (dx, dy), turning right gives the outward normal scaled by step length, (dy, −dx). Dot it with heat flow (qₓ, qᵧ) and sum qₓ dy − qᵧ dx to obtain net outflow."],
  ["이 값은 (qₓ − iqᵧ)(dx + i dy)의 허수부예요. 열원 위치를 a라 하면 방사형 열류는 qₓ − iqᵧ = c/(z − a)이고, 계수 c = 60/(2π)를 유수라고 합니다.","Each contribution is the imaginary part of (qₓ − iqᵧ)(dx + i dy). For a radial source at a, write qₓ − iqᵧ = c/(z − a). The coefficient c = 60/(2π) is called the residue."],
  ["반지름 2.5 m인 원의 중심에서 열원이 2 m 떨어져 있으면 한 번 감습니다. 닫힌 경로의 적분은 2πic이고 허수부는 2π × 60/(2π) = 60 W예요.","A circle of radius 2.5 m surrounds a source 2 m from its centre once. The closed path integral is 2πic, whose imaginary part is 2π × 60/(2π) = 60 W."],
  ["열원이 4 m 떨어지면 들어온 만큼 다시 나가 순유출은 0 W입니다. 반지름을 4.5 m로 키우면 다시 60 W이고 열원이 원 위에 걸리면 보통의 적분은 정의되지 않아요.","At a distance of 4 m, incoming heat leaves again, giving zero net outflow. Enlarging the radius to 4.5 m restores 60 W. The ordinary integral is undefined if the source lies on the circle."]
 ]
];
