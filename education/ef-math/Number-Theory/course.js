const units=[
 {
  title:t('몫과 나머지','Quotients and remainders'),
  derive:t('부품이 13개이면 다섯 개씩 두 번 덜어 13 − 5 − 5 = 3개가 남습니다. 부품 두 개를 더 넣으면 15 = 5 × 3 + 0이라 몫이 하나 늘어요.','With 13 parts, removing two groups of five leaves 13 − 5 − 5 = 3. Adding two more parts to the original lot gives 15 = 5 × 3 + 0 and increases the quotient by one.'),
  limit:t('13 = 5 × 1 + 8도 등식은 맞습니다. 하지만 8개 중 다섯 개로 상자를 하나 더 채울 수 있어 8은 나눗셈의 나머지로 인정하지 않습니다.','The equality 13 = 5 × 1 + 8 holds. Since five of those eight parts fill another box, eight is not an allowed remainder.'),
  idea:t('부품을 다섯 개씩 상자에 담으면 꽉 찬 상자가 몇 개이고 몇 개가 남을까요? 물건 수 n을 5로 나눈 몫 q와 나머지 r로 표현해 봅시다.','Pack parts into boxes of five. How many boxes fill up and how many parts remain? Dividing the count n by five gives the quotient q and remainder r.'),
  formula:'n = 5q + r,   0 ≤ r < 5',
  how:t('아래부터 한 줄씩 채우세요. 남은 개수가 5개 이상이면 한 줄을 더 채울 수 있어요. 그래서 나머지는 항상 0부터 4까지 중 하나입니다.','Fill the rows from the bottom up. Five or more leftover parts would fill another row. That leaves just five possible remainders, from zero to four.'),
  params:[[t('부품 수 n','Part count n'),1,25,1,13,'']],
  graph(n){
   const g=new Graph(0,6,0,6,t('자리','Slot'),t('줄','Row'),6,6,true);
   const q=Math.floor(n/5),r=n%5;
   for(let i=0;i<25;i++)g.dot(1+i%5,1+Math.floor(i/5),i>=n?'#cdd7e5':i<5*q?blue:orange,11);
   return chart(g,[[blue,t('완성한 줄','Full rows')],[orange,t('남은 부품','Leftovers')]],[[t('몫 q','Quotient q'),fmt(q)],[t('나머지 r','Remainder r'),fmt(r)]],
    t(`${n} = 5 × ${q} + ${r}입니다. 부품을 다섯 개씩 더할 때 나머지를 살펴보세요.`,`${n} = 5 × ${q} + ${r}. Watch the remainder when you add five parts at a time.`),[q,r]);
  },
  hint:t('19를 넘지 않는 5의 배수 중 가장 큰 수를 찾으세요. 19와 얼마나 차이 나나요?','Find the largest multiple of five at most nineteen. How far is it from nineteen?'),
  quiz:[t('부품 19개를 다섯 개씩 묶으면 몇 개가 남나요?','How many parts remain after grouping nineteen in fives?'),['3','4','5'],1,t('19 = 5 × 3 + 4이므로 세 줄을 채우고 네 개가 남아요.','Since 19 = 5 × 3 + 4, three complete rows leave four parts.')]
 },
 {
  title:t('약수와 소수','Divisors and primes'),
  derive:t('타일 12개로 만드는 직사각형은 회전해서 같은 것을 빼면 1 × 12, 2 × 6, 3 × 4입니다. 두 변의 차이가 11, 4, 1이라 마지막 모양이 가장 정사각형에 가깝습니다.','Ignoring rotations, twelve tiles make rectangles of 1 × 12, 2 × 6 and 3 × 4. The side differences are 11, 4 and 1, so the last is closest to a square.'),
  limit:t('타일 16개에서 4 × 4는 두 변이 같아서 약수 4를 한 번만 셉니다. 약수 쌍 수를 단순히 두 배 하면 정사각형이 되는 수에서 하나를 더 세게 됩니다.','With sixteen tiles, the 4 × 4 square has equal sides, so divisor four counts once. Doubling the number of factor pairs overcounts a perfect square by one.'),
  idea:t('타일 n개를 빈칸 없이 직사각형으로 놓아 봅시다. 한 열에 d개씩 놓아 딱 맞을 때 양의 정수 d는 n의 약수입니다.','Arrange n tiles in a rectangle with no empty spaces. A positive integer d divides n if every column of d tiles fits exactly.'),
  formula:'n = d × h',
  how:t('약수 쌍 중 세로 길이 d가 가로 길이 h 이하이고 두 길이가 가장 가까운 것을 그립니다. 1보다 큰 정수의 양의 약수가 1과 자기 자신뿐이면 소수입니다. 이때 직사각형은 한 줄로만 만들 수 있어요.','Choose the closest factor pair, with height d at most the width h. A prime is an integer above one whose only positive divisors are one and itself. Its tiles fit only a single row or column.'),
  params:[[t('타일 수 n','Tile count n'),2,24,1,12,'']],
  graph(n){
   const divisors=range(n,i=>i+1).filter(d=>n%d===0);
   const d=divisors.filter(i=>i*i<=n).at(-1),h=n/d;
   const g=new Graph(0,h,0,d,t('가로 길이 h','Width h'),t('세로 길이 d','Height d'),h<=9?h:[0,h],d,true);
   for(let a=0;a<h;a++)for(let b=0;b<d;b++)g.bar(a+.5,.92,b+.97,blue,b+.03);
   g.line([[0,0],[h,0],[h,d],[0,d],[0,0]],orange,3);
   return chart(g,[[blue,t('타일','Tile')],[orange,t('테두리','Border')]],[[t('양의 약수 수','Divisors'),fmt(divisors.length)],['d',fmt(d)],['h',fmt(h)]],
    t('양의 약수를 모두 쓰면 ','The positive divisors are ')+divisors.join(', ')+(divisors.length===2?t('입니다. 따라서 소수예요.','. This number is prime.'):t('입니다. 따라서 합성수예요.','. This number is composite.')),[divisors.length,d,h]);
  },
  hint:t('각 수를 가로세로가 각각 두 칸 이상인 직사각형으로 빈틈없이 배열할 수 있는지 살펴보세요.','Can you arrange each count into a full rectangle with at least two rows and two columns?'),
  quiz:[t('다음 중 소수는 어느 것인가요?','Which number is prime?'),['13','15','21'],0,t('13에는 양의 약수가 두 개뿐이에요. 15와 21은 모두 3의 배수입니다.','Thirteen has exactly two positive divisors. Both fifteen and twenty-one are multiples of three.')]
 },
 {
  title:t('최대공약수','Greatest common divisor'),
  derive:t('18 m를 나누는 길이는 1, 2, 3, 6, 9, 18 m입니다. 그중 12 m도 나누는 가장 긴 6 m를 고르면 각 케이블에서 세 조각과 두 조각을 얻습니다.','The lengths dividing 18 m are 1, 2, 3, 6, 9 and 18 m. The longest also dividing 12 m is 6 m, giving three pieces from one cable and two from the other.'),
  limit:t('두 길이가 모두 3 m로 나누어떨어져도 18 m와 12 m에서는 열 조각이 생깁니다. 공약수가 여럿이면 더 긴 조각을 고를수록 총조각 수가 줄어듭니다.','Although 3 m divides both 18 m and 12 m, that choice produces ten pieces. Among common divisors, a longer piece gives fewer pieces in total.'),
  idea:t('길이가 다른 두 케이블을 같은 길이로 잘라 남는 부분이 없도록 해 봅시다. 두 길이를 모두 나누어떨어지게 하는 가장 큰 양의 정수가 최대공약수입니다.','Cut two cables into pieces of equal length without waste. The greatest common divisor is the largest positive integer that divides both lengths exactly.'),
  formula:'g = gcd(18, b),   N = 18/g + b/g',
  how:t('첫 케이블은 18 m이고 두 번째는 b m입니다. 두 길이의 공통 약수 중 가장 큰 값 g를 찾아 각 길이를 나눠 보세요. 그 두 몫을 더하면 조각 수 N을 구할 수 있어요.','The first cable is 18 m long and the second is b meters. Divide both lengths by their largest shared divisor g. Adding the two quotients gives the total piece count N.'),
  params:[[t('둘째 길이 b','Second length b'),6,24,1,12,'m']],
  graph(b){
   let d=Math.min(b,18);
   while(18%d||b%d)d--;
   const g=new Graph(0,24,0,3,'x (m)',t('케이블','Cable'),6,3);
   [18,b].forEach((size,j)=>{
    for(let a=0;a<size;a+=d)g.bar(a+d/2,d-.08,j+1.27,(a/d)%2===0?blue:green,j+.73);
   });
   return chart(g,[[blue,t('홀수째 조각','Odd pieces')],[green,t('짝수째 조각','Even pieces')]],[[t('최장 길이 g','Max length g'),fmt(d)+' m'],[t('전체 조각 N','Pieces N'),fmt((18+b)/d)]],
    t(`아래는 ${18/d}조각, 위는 ${b/d}조각입니다. 양쪽 모두 한 조각의 길이가 ${d} m입니다.`,`The lower cable has ${18/d} pieces and the upper one has ${b/d}. Each piece is ${d} m long.`),[d,(18+b)/d]);
  },
  hint:t('두 길이를 각각 나누어떨어지게 하는 수를 쓰세요. 두 목록에 함께 있는 수 중 가장 큰 것은 무엇인가요?','List the divisors of each length. Which is the largest number on both lists?'),
  quiz:[t('18 m와 15 m를 모두 나누는 가장 긴 정수 길이는?','What is the largest whole length that divides both 18 m and 15 m?'),['1 m','5 m','3 m'],2,t('18과 15의 공통 양의 약수는 1과 3입니다.','The common positive divisors of eighteen and fifteen are one and three.')]
 },
 {
  title:t('주기와 최소공배수','Cycles and the LCM'),
  derive:t('둘째 주기가 6분이면 첫 신호는 4, 8, 12분에, 둘째는 6, 12분에 다시 울립니다. 첫 동시 시동까지 각각 세 주기와 두 주기가 지납니다.','For a six minute second period, the first signal repeats at 4, 8 and 12 minutes and the second at 6 and 12. Three cycles of one and two of the other lead to the first common restart.'),
  limit:t('주기만 곱하면 4 × 6 = 24분을 얻습니다. 이때도 만나지만 12분에 이미 만났습니다. 두 주기가 공통으로 갖는 2라는 인수를 두 번 곱한 탓입니다.','Multiplying periods gives 4 × 6 = 24 minutes. They coincide then but already met at 12 minutes. The product counted their shared factor of two twice.'),
  idea:t('정확히 4분마다 작동하는 신호와 b분마다 작동하는 신호가 동시에 시작합니다. 두 주기의 최소공배수 L은 두 신호가 처음 다시 겹치는 시각이에요.','One signal fires every four minutes and another every b minutes. They start together. The least common multiple L of their periods is the first positive time when they fire together again.'),
  formula:'L = lcm(4, b)',
  how:t('두 줄에서 점이 세로로 나란히 서는 시각을 찾으세요. 시작 시각 0은 빼고, 4의 배수를 작은 것부터 보며 b로 나누어떨어지는 첫 값을 찾으면 됩니다.','Look for two dots aligned vertically. Skip the start at zero and inspect multiples of four in increasing order. Stop at the first one divisible by b.'),
  params:[[t('둘째 주기 b','Second period b'),2,10,1,6,'min']],
  graph(b){
   let L=4;
   while(L%b)L+=4;
   const g=new Graph(0,40,0,3,'t (min)',t('신호','Signal'),5,3);
   for(let i=0;i<=40;i+=4)g.dot(i,1,blue,6);
   for(let i=0;i<=40;i+=b)g.dot(i,2,green,6);
   g.line([[L,.6],[L,2.4]],orange,3);
   return chart(g,[[blue,t('4분마다','Every 4 min')],[green,t('b분마다','Every b min')],[orange,t('첫 재회','First repeat')]],[[t('재회 L','Repeat L'),fmt(L)+' min'],[t('첫째 주기 수','Cycles of 4'),fmt(L/4)],[t('둘째 주기 수','Cycles of b'),fmt(L/b)]],
    t(`4 × ${L/4} = ${b} × ${L/b} = ${L}분입니다. 두 신호가 보낸 주기 수가 같나요?`,`4 × ${L/4} = ${b} × ${L/b} = ${L} minutes. Did the signals complete the same number of cycles?`),[L,L/4,L/b]);
  },
  hint:t('시작 시각을 빼고 두 신호의 시각을 나란히 적어 보세요. 두 목록에 처음 함께 나오는 시각은 언제인가요?','List the times of each signal after the start. Which time appears first on both lists?'),
  quiz:[t('주기가 4분과 6분이면 시작 뒤 몇 분 만에 다시 겹칠까요?','For periods of four and six minutes, when is the first repeat?'),["12 min","8 min","24 min"],0,t('4, 8, 12 중에서 처음으로 6의 배수인 수는 12입니다.','Among four, eight and twelve, the first multiple of six is twelve.')]
 }
];

// Units built by production/chapters/build.py
units.push(...[
{"title":["소인수의 지수와 약수 개수","Counting divisors by exponents"],"idea":["두 배, 세 배로 묶은 부품의 총수를 N이라고 합시다. 각 묶음을 몇 번 풀 수 있는지 세면 N을 나누어떨어지게 하는 양의 정수가 몇 개인지 알 수 있어요.","Build a batch of N parts by doubling and tripling. Counting how many times we can undo each kind of grouping tells us how many positive integers divide N."],"formula":"N = 2ᵃ × 3ᵇ,   τ(N) = (a + 1)(b + 1)","how":["a와 b는 각각 소수 2와 3을 곱한 횟수입니다. 약수에서 2의 지수는 0부터 a까지, 3의 지수는 0부터 b까지 독립적으로 고릅니다. τ는 양의 약수 개수입니다.","The exponents a and b count factors of the primes 2 and 3. For a divisor, select an exponent from 0 to a for 2 and independently from 0 to b for 3. The symbol τ counts positive divisors."],"derive":["12 = 2² × 3입니다. 먼저 1, 2, 4를 쓰고 여기에 3을 곱해 3, 6, 12를 얻습니다. 소인수의 지수가 다르면 값도 달라 3 × 2 = 6가지입니다.","For 12 = 2² × 3, list 1, 2 and 4. Multiply each by 3 to get 3, 6 and 12. Distinct prime exponents give distinct values, making 3 × 2 = 6 choices."],"limit":["밑이 서로 다른 소수여야 합니다. 2 × 4를 별개로 취급하면 약수 1, 2, 4, 8이 우연히 맞지만 2² × 4에서는 4를 두 번 세게 됩니다.","The bases must be distinct primes for this rule. Treating 2 and 4 separately works by chance for 2 × 4, but for 2² × 4 it counts 4 twice."],"params":[[["둘의 지수 a","Power of two"],0,6,1,0,""],[["셋의 지수 b","Power of three"],0,3,1,1,""]],"outputs":[[["약수 개수","Divisor count"],""],[["부품 수 N","Parts N"],""]],"mode":"bar","rows":[[1.0,1.0],[2.0,3.0],[3.0,9.0],[4.0,27.0],[2.0,2.0],[4.0,6.0],[6.0,18.0],[8.0,54.0],[3.0,4.0],[6.0,12.0],[9.0,36.0],[12.0,108.0],[4.0,8.0],[8.0,24.0],[12.0,72.0],[16.0,216.0],[5.0,16.0],[10.0,48.0],[15.0,144.0],[20.0,432.0],[6.0,32.0],[12.0,96.0],[18.0,288.0],[24.0,864.0],[7.0,64.0],[14.0,192.0],[21.0,576.0],[28.0,1728.0]],"quiz":[["18 = 2 × 3²의 양의 약수는 몇 개일까요?","How many positive divisors does 18 = 2 × 3² have?"],[["3","3"],["6","6"],["9","9"]],1,["두 지수의 선택은 각각 2가지와 3가지입니다.","The exponents have two and three choices respectively."]],"hint":["0도 가능한 지수입니다.","Zero is an allowed exponent."]},
{"title":["홀수의 합과 제곱수","Odd sums and square numbers"],"idea":["작은 정사각형 둘레에 한 줄씩 덧붙여 더 큰 정사각형을 만듭니다. 새로 놓는 칸 수가 홀수로 늘어나는 규칙을 이용해 제곱수를 만들어 보세요.","Grow a square grid one layer at a time. Count the new cells in each layer and use the sequence of odd counts to build square numbers."],"formula":"n² − (n − 1)² = 2n − 1","how":["한 변이 n − 1칸인 격자에 한쪽 가로줄과 세로줄을 더합니다. 새 가로줄 n칸에 모서리가 이미 들어 있으므로 세로줄에서는 n − 1칸만 더 세세요.","Start with a square of side n − 1. Add a row and a column. The n cells of the row already include the corner, so count just n − 1 extra cells for the column."],"derive":["네 번째 층은 4 + 3 = 7칸입니다. 첫 층부터 모두 더하면 1 + 3 + 5 + 7 = 16입니다. 이웃한 제곱의 차를 더할 때 가운데 제곱들이 지워집니다.","Layer four adds 4 + 3 = 7 cells. The first four layers total 1 + 3 + 5 + 7 = 16. Summing the differences of consecutive squares cancels every intermediate square."],"limit":["연속 홀수라도 중간에서 시작하면 합이 제곱수라는 보장은 없습니다. 예를 들어 5 + 7은 4² − 2² = 12입니다.","Consecutive odd numbers need not sum to a square if the sequence starts later. For example, 5 + 7 equals 4² − 2² = 12."],"params":[[["한 변 칸 수 n","Side length n"],1,15,1,1,""]],"outputs":[[["새 칸 수","New cells"],""],[["전체 칸 수","Total cells"],""]],"mode":"bar","rows":[[1.0,1.0],[3.0,4.0],[5.0,9.0],[7.0,16.0],[9.0,25.0],[11.0,36.0],[13.0,49.0],[15.0,64.0],[17.0,81.0],[19.0,100.0],[21.0,121.0],[23.0,144.0],[25.0,169.0],[27.0,196.0],[29.0,225.0]],"quiz":[["7칸 정사각형을 8칸 정사각형으로 키울 때 새 칸 수는?","How many cells are added when a square grows from side seven to side eight?"],[["15","15"],["16","16"],["17","17"]],0,["8 + 7 = 15칸이고 64 − 49와 같습니다.","Adding 8 + 7 gives 15 cells, equal to 64 − 49."]],"hint":["새 모서리를 한 번만 세세요.","Count the new corner only once."]},
{"title":["시작이 다른 주기와 합동식","Congruences with shifted starts"],"idea":["같은 수로 나누었을 때 나머지가 같으면 두 수가 그 수를 법으로 합동이라고 합니다. 시작 시각이 다른 두 신호가 동시에 울릴 조건을 시계로 찾아봅시다.","Two numbers are congruent modulo a given number when division gives the same remainder. Use a clock to find when signals with different starting times coincide."],"formula":"t ≡ 0 (mod 4), t ≡ d (mod 6), d ≤ t < 24","how":["첫 신호는 0분부터 4분마다, 둘째는 d분부터 6분마다 울립니다. 0분부터 24분 직전까지 첫 신호 시각 t 중에서 t − d가 음이 아닌 6의 배수인 때를 세세요.","One signal starts at minute zero and repeats every four minutes. Another starts at minute d and repeats every six. For the first signal before minute 24, count times t when t − d is a nonnegative multiple of six."],"derive":["d = 2이면 둘째 신호는 2, 8, 14, 20분에 울립니다. 첫 신호 시각 목록 0, 4, 8, 12, 16, 20과 겹치는 항은 8과 20입니다.","For d = 2 the second signal sounds at minutes 2, 8, 14 and 20. Comparing with 0, 4, 8, 12, 16 and 20 from the first signal gives matches at 8 and 20."],"limit":["d가 홀수이면 둘째 시각은 항상 홀수입니다. 첫 시각은 전부 짝수라 서로 만나지 않습니다. 공통 반복 길이 12분이 있어도 만남이 보장되지는 않아요.","For odd d, every second signal time is odd, while all first signal times are even. The schedules repeat over twelve minutes yet never coincide."],"params":[[["시작 차 d","Start offset d"],0,11,1,0,"min"]],"outputs":[[["동시 신호 수","Coincidences"],""],[["둘째 신호 수","Second pulses"],""]],"mode":"bar","rows":[[2.0,4.0],[0.0,4.0],[2.0,4.0],[0.0,4.0],[2.0,4.0],[0.0,4.0],[1.0,3.0],[0.0,3.0],[2.0,3.0],[0.0,3.0],[1.0,3.0],[0.0,3.0]],"quiz":[["둘째가 4분에 시작하면 첫 동시 신호는 언제일까요?","When is the first coincidence if the second signal starts at minute four?"],[["0분","Minute zero"],["12분","Minute twelve"],["4분","Minute four"]],2,["4는 4의 배수이고 4 − 4 = 0도 6의 배수입니다.","Four is a multiple of four and 4 − 4 = 0 is a multiple of six."]],"hint":["둘째의 첫 신호부터 비교하세요.","Check the first pulse of the second signal."]},
{"title":["정수 조건이 있는 배치","Whole number combinations"],"idea":["서로 다른 두 종류의 장치를 온전한 개수로 골라 목표 출력을 맞춰 봅시다. 식을 만족하는 실수 중에서 음이 아닌 정수만 실제 배치로 인정합니다.","Choose whole units of two types to meet a target output. Of the real solutions to the equation, only nonnegative integer counts give possible layouts."],"formula":"3a + 5b = P,   a,b ∈ {0,1,2,…}","how":["a와 b는 각각 3 kW와 5 kW 장치 수입니다. 목표 P를 넘지 않게 b를 0부터 하나씩 늘립니다. 남은 P − 5b가 3으로 나누어떨어질 때만 a를 정할 수 있습니다.","Let a and b count 3 kW and 5 kW units. Increase b from zero without exceeding target P. A valid a exists exactly when 3 divides the remaining P − 5b."],"derive":["P = 15라면 b가 0, 1, 2, 3일 때 남은 값은 15, 10, 5, 0입니다. 처음과 끝만 통과해 (a,b)는 (5,0), (0,3) 두 쌍입니다.","For P = 15, setting b to 0, 1, 2 and 3 leaves 15, 10, 5 and 0 respectively. Only the first and last pass, giving (a,b) equal to (5,0) or (0,3)."],"limit":["5 kW 장치를 세 대 더 넣으면 3 kW 장치 다섯 대를 빼야 출력이 같습니다. 가진 장치가 모자라면 식의 해 중에서도 가능한 조합이 줄어듭니다.","Adding three 5 kW units requires removing five 3 kW units to keep output unchanged. Limited stock can rule out some mathematical solutions."],"params":[[["목표 P","Target P"],1,40,1,3,"kW"]],"outputs":[[["가능한 조합","Valid pairs"],""],[["검토한 후보","Pairs tested"],""]],"mode":"bar","rows":[[0.0,1.0],[0.0,1.0],[1.0,1.0],[0.0,1.0],[1.0,2.0],[1.0,2.0],[0.0,2.0],[1.0,2.0],[1.0,2.0],[1.0,3.0],[1.0,3.0],[1.0,3.0],[1.0,3.0],[1.0,3.0],[2.0,4.0],[1.0,4.0],[1.0,4.0],[2.0,4.0],[1.0,4.0],[2.0,5.0],[2.0,5.0],[1.0,5.0],[2.0,5.0],[2.0,5.0],[2.0,6.0],[2.0,6.0],[2.0,6.0],[2.0,6.0],[2.0,6.0],[3.0,7.0],[2.0,7.0],[2.0,7.0],[3.0,7.0],[2.0,7.0],[3.0,8.0],[3.0,8.0],[2.0,8.0],[3.0,8.0],[3.0,8.0],[3.0,9.0]],"quiz":[["7 kW를 정확히 만드는 조합 수는?","How many combinations give exactly 7 kW?"],[["0","0"],["1","1"],["2","2"]],0,["7과 2는 모두 3으로 나누어떨어지지 않습니다.","Neither 7 nor 2 is divisible by 3."]],"hint":["5 kW를 한 대 쓰거나 전혀 쓰지 마세요.","Try using either one or zero 5 kW units."]}
].map(experiment));
