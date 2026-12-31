const lessonGuides = [
 [
  ["언덕길을 그리는데 출발 높이와 각 지점의 경사만 적혀 있습니다. 곡선 전체를 모르는 상태에서 가로로 반 칸 간 곳의 높이를 어떻게 짐작할까요?","Imagine sketching a hill with only a starting height and a rule for its slope. How can we estimate the height half a horizontal unit away before drawing the whole curve?"],
  ["가로로 간 거리에 경사를 곱하면 직선에서의 높이 변화가 나옵니다. 오일러법은 짧은 구간마다 출발점의 접선을 따라간 뒤 도착점에서 기울기를 다시 구해요.","On a straight line, horizontal distance times slope gives the rise. Euler’s method follows the starting tangent for a short step, then calculates a fresh slope at the new point."],
  ["가로 좌표를 t, 높이를 y로 두고 기울기가 높이와 같은 규칙 y′ = y를 씁니다. 출발 높이 y(0) = 1에서 t = 0.5까지 한 걸음과 두 걸음으로 가 봅시다.","Let t be the horizontal coordinate and y the height. The rule y′ = y sets slope equal to height. Starting at y(0) = 1, reach t = 0.5 in one step and then in two."],
  ["한 걸음이면 1 + 0.5 × 1 = 1.5입니다. 간격을 반으로 줄이면 첫 높이가 1 + 0.25 = 1.25이고 새 기울기로 계산한 다음 높이는 1.25 + 0.25 × 1.25 = 1.5625예요.","One step gives 1 + 0.5 × 1 = 1.5. Halving the step gives a first height of 1.25. Using this new slope, we reach 1.25 + 0.25 × 1.25 = 1.5625."],
  ["y = eᵗ는 미분해도 값이 같고 t = 0에서 1이므로 정확한 해입니다. t = 0.5에서 높이는 √e ≈ 1.64872입니다. 기울기가 커지는 길에서 중간에 한 번 고쳐 잡으니 절대오차가 0.14872에서 0.08622로 0.0625 줄었어요.","The function y = eᵗ is its own derivative and equals one at t = 0, so it solves the equation exactly. At t = 0.5 the height is √e ≈ 1.64872. Updating the slope midway along this steepening path cuts the absolute error from about 0.14872 to 0.08622, a reduction of 0.0625."]
 ],
 [
  ["오르막길의 시작과 끝에서 경사가 크게 다릅니다. 경사를 네 번 계산할 수 있다면 한 걸음 안에서 어느 지점을 살펴야 도착 높이를 잘 맞힐까요?","A hill gets much steeper between the start and end of a step. If we can calculate four slopes, where should we sample them to estimate the final height?"],
  ["4차 룽게–쿠타법을 줄여 RK4라고 해요. 출발점과 끝점에서 한 번씩, 중간에서는 예상 높이를 바꿔 두 번 기울기를 구합니다. 가운데 두 값에 각각 두 배의 비중을 둬요.","Fourth-order Runge–Kutta, or RK4, samples one slope at the start, two at different trial heights halfway along and one at the end. Each middle slope receives double weight."],
  ["높이와 기울기가 같은 y′ = y에서 높이 1로 출발해 한 걸음 h = 0.5를 갑니다. 중간까지의 가로 거리는 0.25이고 시험할 때마다 처음 높이 1에 변화량을 더해요.","Use y′ = y, start at height 1 and take a step of h = 0.5. Half a step spans 0.25. Add each trial rise to the original height of 1."],
  ["첫 기울기 1로 얻은 중간값은 1 + 0.25 × 1 = 1.25예요. 다시 중간에서 1 + 0.25 × 1.25 = 1.3125, 끝에서 1 + 0.5 × 1.3125 = 1.65625를 얻습니다.","With initial slope 1 the midpoint trial gives 1 + 0.25 × 1 = 1.25. Try again to get 1 + 0.25 × 1.25 = 1.3125. The endpoint trial gives 1 + 0.5 × 1.3125 = 1.65625."],
  ["가중합 7.78125를 여섯 몫으로 나누면 도착 높이는 1 + 0.5 × 7.78125/6 = 1.6484375입니다. 정확해와의 차이는 약 0.000284로 오일러법 네 걸음의 약 0.046915보다 작아요.","The weighted sum gives a final height of 1 + 0.5 × 7.78125/6 = 1.6484375. Its absolute error is about 0.000284, compared with about 0.046915 for four Euler steps over the same interval."]
 ],
 [
  ["시계추를 조금 당겨 놓고 아무도 밀어 주지 않았는데 화면의 주황색 진자만 점점 더 크게 흔들립니다. 추의 에너지가 어디에서 늘어났는지 계산을 따라가 볼까요?","Release a clock pendulum from a small angle. Nobody pushes it, yet the orange pendulum on the screen swings farther each time. Where does that extra energy appear in the calculation?"],
  ["수직선과의 각도 θ와 각속도 ω를 함께 기록합니다. 마찰이 없고 각도가 작을 때는 중심으로 돌리는 힘의 효과가 각도에 비례하며, 이 모형의 정확한 운동은 에너지를 보존해요.","Track the angle θ from vertical and angular velocity ω together. For small swings without friction, the restoring torque is proportional to the angle, and the exact motion in this model conserves energy."],
  ["θ′ = ω, ω′ = −4θ로 놓고 0.2 rad에서 정지 상태로 출발합니다. 오일러법은 두 값 모두 이전 시점의 기울기로 바꿔요. 에너지에 비례하는 양 Eₙ = ωₙ² + 4θₙ²을 비교합시다.","Set θ′ = ω and ω′ = −4θ. Start at rest at 0.2 rad. Euler updates both quantities using the previous slopes. Compare Eₙ = ωₙ² + 4θₙ², a quantity proportional to energy."],
  ["h = 0.1초에서 첫 각도는 그대로 0.2 rad, 각속도는 0 − 0.1 × 4 × 0.2 = −0.08 rad/s입니다. E₀ = 0.16에서 E₁ = 0.16 + 0.0064 = 0.1664가 돼요.","At h = 0.1 s the angle stays at 0.2 rad while angular velocity becomes 0 − 0.1 × 4 × 0.2 = −0.08 rad/s. Thus E₀ = 0.16 and E₁ = 0.16 + 0.0064 = 0.1664."],
  ["오일러법의 수치 에너지는 걸음마다 1 + 4h²배가 되어 h = 0.1초일 때 4%씩 늘어요. 간격을 0.05초로 줄이면 증가율은 1%이고 6초 뒤 각도 오차도 약 0.32에서 0.13 rad로 줄어요.","Euler multiplies numerical energy by 1 + 4h² per step, adding 4% at h = 0.1 s. At 0.05 s it adds 1%, and the angle error after six seconds drops from about 0.32 to 0.13 rad."]
 ]
];
