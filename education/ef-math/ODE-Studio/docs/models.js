// Every example has an analytic solution for the stated classroom assumptions.
function room(t, tau) {
  const r = Math.PI * tau / 12;
  const wave = s => 8 * Math.cos(Math.PI * (s - 14) / 12 - Math.atan(r)) / Math.hypot(1, r);
  return 24 + wave(t) - wave(0) * Math.exp(-t / tau);
}
const models = {
  growth: {
    label:['지수 성장','Exponential growth'], icon:'trend', v:'y', unit:'', time:'', end:2, intervals:[2,4,8,16,32,64], count:4,
    parameter:['성장 계수 a','Growth rate a'], range:[0.25,1.5,0.25,1],
    equation:'y′ = a y', initial: [1], rate:(t,[y],a)=>[a*y], exact:(t,a)=>Math.exp(a*t), solution:'y = e<sup>at</sup>',
    text:['높이가 두 배가 되면 기울기도 두 배가 돼요. a = 1이면 출발점의 기울기는 1입니다.','Twice the height means twice the slope. With a = 1, the first slope is 1.'],
    task:['a = 1에서 h를 0.5에서 0.25로 줄여 보세요. t = 2에서 오일러법의 오차는 얼마나 줄까요?','Set a to 1 and halve h from 0.5 to 0.25. How much does the Euler error drop at t = 2?'],
    answer:['약 2.327에서 1.429로 줄어요. 간격이 충분히 작아지면 반으로 줄일 때마다 오차도 대략 절반이 됩니다.','It drops from about 2.327 to 1.429. For sufficiently small steps, halving h roughly halves the Euler error.']
  },
  cooling: {
    label:['배터리 냉각','Battery cooling'],icon:'battery',v:'T',unit:'°C',time:'min',end:20,intervals:[4,5,10,20,40,80],count:10,
    parameter:['냉각 계수 k','Cooling rate k'],range:[0.05,0.3,0.05,0.1],punit:'min⁻¹',
    equation:'T′ = −k(T − 20)',initial:[60],rate:(t,[T],k)=>[-k*(T-20)],exact:(t,k)=>20+40*Math.exp(-k*t),solution:'T = 20 + 40e<sup>−kt</sup>',
    text:['작동을 멈춘 배터리가 20 °C인 공기 속에서 식어요. 배터리 전체의 온도가 같고 내부 발열이 없다고 가정합니다.','A battery cools in air at 20 °C after shutdown. Assume a uniform temperature and no internal heating.'],
    task:['k = 0.3, h = 5에서 오일러법으로 한 걸음 가 보세요. 공기보다 차가워진다는 예측을 믿어도 될까요?','Try one Euler step with k = 0.3 and h = 5. Can the battery really cool below the air temperature here?'],
    answer:['60 − 5 × 0.3 × 40 = 0 °C입니다. 한 걸음이 너무 커서 20 °C를 지나쳤어요. h = 1로 바꾸면 주변 온도에 위에서 다가갑니다.','60 − 5 × 0.3 × 40 = 0 °C. A large step overshoots 20 °C. Try h = 1 to approach room temperature from above.']
  },
  rc: {
    label:['축전기 충전','Capacitor charging'],icon:'bolt',v:'V',unit:'V',time:'s',end:10,intervals:[5,10,20,40,80],count:10,
    parameter:['시정수 τ = RC','Time constant τ = RC'],range:[1,5,0.5,2],punit:'s',
    equation:'V′ = (5 − V)/τ',initial:[0],rate:(t,[V],tau)=>[(5-V)/tau],exact:(t,tau)=>5*(1-Math.exp(-t/tau)),solution:'V = 5(1 − e<sup>−t/τ</sup>)',
    text:['5 V 전원에 저항 R과 축전기 C를 직렬로 연결했어요. 전압 차이가 작아질수록 충전 속도도 느려집니다.','A resistor R and a capacitor C are in series with a 5 V source. Charging slows as the voltage gap shrinks.'],
    task:['τ = 2초, h = 1초로 첫 두 걸음을 비교하세요. 오일러법으로 구한 전압은 매초 얼마나 오를까요?','Set τ = 2 s and h = 1 s. How much voltage does Euler add in each of the first two steps?'],
    answer:['처음에는 2.5 V, 다음에는 1.25 V 올라요. 매초 남은 전압 차이의 절반을 더하기 때문입니다.','It adds 2.5 V, then 1.25 V. Each step adds half of the remaining gap.']
  },
  building: {
    label:['건물 단열','Building insulation'],icon:'home',v:'T',unit:'°C',time:'h',end:24,intervals:[12,24,48,96,192],count:24,
    parameter:['열 시정수 τ','Thermal time constant τ'],range:[1,5,1,3],punit:'h',
    equation:'T′ = (A(t) − T)/τ',initial:[24],rate:(t,[T],tau)=>[(24+8*Math.cos(Math.PI*(t-14)/12)-T)/tau],exact:room,solution:'T = 24 + B(t) − B(0)e<sup>−t/τ</sup><br>B(t) = 8 cos(π(t − 14)/12 − arctan r)/√(1 + r²), &nbsp;r = πτ/12',
    text:['냉난방을 끈 건물에서 τ는 바깥 기온 변화에 실내가 반응하는 시간의 척도입니다. 자정을 기준으로 바깥 기온 A(t) = 24 + 8 cos(π(t − 14)/12)는 새벽 2시에 16 °C, 오후 2시에 32 °C가 돼요.','With heating and cooling off, τ describes how slowly the building responds to outside air. Air temperature follows A(t) = 24 + 8 cos(π(t − 14)/12). Starting at midnight it reaches 16 °C at 2 am and 32 °C at 2 pm.'],
    task:['τ를 1시간에서 5시간으로 늘려 보세요. 바깥 기온이 가장 높은 오후 2시에 실내도 가장 더울까요?','Increase τ from 1 to 5 hours. Does the indoor temperature peak when the air outside peaks at 2 pm?'],
    answer:['실내는 더 늦게 최고 온도에 도달합니다. τ가 클수록 같은 온도 차이에서 기울기가 작아져 변화가 더 느려져요.','The indoor peak comes later. A larger τ gives a smaller slope at the same temperature difference, so the room responds more slowly.']
  },
  wind: {
    label:['풍력 터빈의 회전','Wind turbine rotation'],icon:'wind',v:'ω',unit:'rad/s',time:'s',end:20,intervals:[5,10,20,40,80],count:10,
    parameter:['구동 토크 M','Driving torque M'],range:[10,40,5,20],punit:'N·m',
    equation:'ω′ = (M − 10ω)/50',initial:[0],rate:(t,[w],M)=>[(M-10*w)/50],exact:(t,M)=>M/10*(1-Math.exp(-t/5)),solution:'ω = (M/10)(1 − e<sup>−t/5</sup>)',
    text:['일정한 토크 M으로 작은 터빈을 돌립니다. 회전 관성은 50 kg·m², 회전을 방해하는 토크는 각속도 ω에 비례해 10ω N·m라고 둡니다.','A small rotor has a constant driving torque M and inertia of 50 kg·m². The resisting torque grows with angular speed ω and equals 10ω N·m.'],
    task:['M = 20일 때 각속도는 어떤 값에 가까워질까요? M을 두 배로 올리면 어떻게 될까요?','Which speed does the rotor approach for M = 20? What happens when you double M?'],
    answer:['두 토크가 같으면 가속도가 0이에요. 20 − 10ω = 0이므로 2 rad/s, M = 40이면 4 rad/s에 다가갑니다.','When the torques balance, acceleration is zero. From 20 − 10ω = 0 we get 2 rad/s. For M = 40 the limit is 4 rad/s.']
  },
  sei: {
    label:['배터리 보호막 성장','Battery film growth'],icon:'layers',v:'x',unit:'',time:'',clock:'s',end:4,intervals:[4,8,16,32,64],count:8,
    parameter:['성장 계수 k','Growth rate k'],range:[0.1,0.6,0.1,0.3],
    equation:'dx/ds = 2k(1 − x)',initial:[0],rate:(s,[x],k)=>[2*k*(1-x)],exact:(s,k)=>1-Math.exp(-2*k*s),solution:'x = 1 − e<sup>−2ks</sup>, &nbsp; t = s²',
    text:['음극 보호막(SEI)의 양을 0~1로 나타낸 모형입니다. 시간 t도 단위 없이 나타내고, dx/dt = k(1 − x)/√t 에서 s = √t로 바꿔 0으로 나누는 일을 피했어요. 가로축은 s입니다.','Film amount x and time t are dimensionless in this simplified SEI model. In dx/dt = k(1 − x)/√t, use s = √t to avoid division by zero. The horizontal axis shows s.'],
    task:['s가 0, 1, 2, 3으로 늘어날 때 원래 시간 t의 간격은 어떻게 될까요?','As s takes the values 0, 1, 2 and 3, how long are the corresponding steps in t?'],
    answer:['t = s²이므로 t는 0, 1, 4, 9이고 간격은 1, 3, 5입니다. t > 0에서 dt/ds = 2s를 곱하면 새 방정식이 나와요.','Since t = s², the times are 0, 1, 4 and 9. The gaps are 1, 3 and 5. For t > 0 multiply by dt/ds = 2s to get the new equation.']
  },
  pendulum: {
    label:['단진자의 운동','Pendulum motion'],icon:'swing',v:'θ',unit:'rad',time:'s',end:6,intervals:[30,60,120,240],count:60,
    parameter:['처음 각도 θ₀','Starting angle θ₀'],range:[0.05,0.25,0.05,0.2],punit:'rad',
    equation:'θ′ = ω,  ω′ = −4θ',initial:[0.2,0],rate:(t,[theta,w])=>[w,-4*theta],exact:(t,a)=>a*Math.cos(2*t),solution:'θ = θ₀ cos(2t), &nbsp; ω = −2θ₀ sin(2t)',
    text:['작은 각도에서 sin θ ≈ θ로 둔 진자입니다. 마찰 없이 정지 상태에서 놓고 각도 θ와 각속도 ω를 함께 계산해요. g/L = 4 s⁻²입니다.','For a small swing, take sin θ ≈ θ. Release the frictionless pendulum from rest with g/L = 4 s⁻². Update angle θ and angular velocity ω together.'],
    task:['θ₀ = 0.2, h = 0.1로 한 걸음 가세요. 오일러법에서 처음 각도가 그대로인 이유는 무엇일까요?','Take one step with θ₀ = 0.2 and h = 0.1. Why does Euler leave the first angle unchanged?'],
    answer:['처음 각속도가 0이라 θ₁ = 0.2입니다. 동시에 ω₁ = 0 − 0.1 × 4 × 0.2 = −0.08 rad/s가 됩니다. 진폭이 커지는 현상은 오일러법의 수치 오차입니다.','The initial angular velocity is zero, so θ₁ = 0.2. Meanwhile ω₁ = 0 − 0.1 × 4 × 0.2 = −0.08 rad/s. Growing amplitude is a numerical error in Euler.']
  }
};

function solve(model, parameter, n, rk) {
  const h = model.end / n;
  const y = [model === models.pendulum ? [parameter,0] : model.initial];
  const steps = [];
  for (let i = 0; i < n; i++) {
    const t = i*h, start = y[i];
    const trial = (k, dt) => start.map((v,j)=>v+dt*k[j]);
    const k1 = model.rate(t,start,parameter);
    let slope = k1, stages = [k1];
    if (rk) {
      const k2 = model.rate(t+h/2,trial(k1,h/2),parameter);
      const k3 = model.rate(t+h/2,trial(k2,h/2),parameter);
      const k4 = model.rate(t+h,trial(k3,h),parameter);
      slope = k1.map((v,j)=>(v+2*k2[j]+2*k3[j]+k4[j])/6);
      stages = [k1,k2,k3,k4];
    }
    steps.push({stages,slope});
    y.push(trial(slope,h));
  }
  return {y,steps,h};
}
