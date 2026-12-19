/* =========================================================
   看图猜广西 · 游戏
   题库：15 张风景图，每题 4 个选项
   ========================================================= */

/* ---------- 题库（图片 + 正确答案 + 三个干扰项） ---------- */
const QUESTIONS = [
  { img: '../MATERIAL/01_桂林-漓江山水.jpg', answer: '桂林', wrong: ['柳州', '南宁', '崇左'] },
  { img: '../MATERIAL/02_百色-靖西古龙山大峡谷.jpg', answer: '百色', wrong: ['河池', '柳州', '崇左'] },
  { img: '../MATERIAL/03_崇左-德天跨国瀑布.jpg', answer: '崇左', wrong: ['百色', '南宁', '防城港'] },
  { img: '../MATERIAL/04_防城港-白沙湾.jpg', answer: '防城港', wrong: ['北海', '钦州', '南宁'] },
  { img: '../MATERIAL/05_河池-三门海天坑.jpg', answer: '河池', wrong: ['柳州', '桂林', '百色'] },
  { img: '../MATERIAL/06_桂林-龙脊梯田.jpg', answer: '桂林', wrong: ['柳州', '贺州', '河池'] },
  { img: '../MATERIAL/07_桂林-猫儿山星空.jpg', answer: '桂林', wrong: ['柳州', '贺州', '梧州'] },
  { img: '../MATERIAL/08_百色-古龙山彩虹.jpg', answer: '百色', wrong: ['崇左', '河池', '柳州'] },
  { img: '../MATERIAL/09_桂林-猫儿山日出.jpg', answer: '桂林', wrong: ['贺州', '河池', '柳州'] },
  { img: '../MATERIAL/10_柳州-三江风雨桥.jpg', answer: '柳州', wrong: ['桂林', '河池', '南宁'] },
  { img: '../MATERIAL/11_桂林-芦笛岩溶洞.jpg', answer: '桂林', wrong: ['河池', '崇左', '百色'] },
  { img: '../MATERIAL/12_桂林-山峦日落.jpg', answer: '桂林', wrong: ['柳州', '贺州', '来宾'] },
  { img: '../MATERIAL/13_北海-涠洲岛.jpg', answer: '北海', wrong: ['防城港', '钦州', '南宁'] },
  { img: '../MATERIAL/象鼻山.jpg', answer: '桂林', wrong: ['柳州', '南宁', '阳朔'] },
  { img: '../MATERIAL/南宁.JPG', answer: '南宁', wrong: ['柳州', '桂林', '梧州'] },
];

const TOTAL = 5;   // 一局 5 题

/* ---------- DOM ---------- */
const gameBox = document.getElementById('gameBox');
const gameStatus = document.getElementById('gameStatus');
const gameImg = document.getElementById('gameImg');
const gameQ = document.getElementById('gameQuestion');
const gameOpts = document.getElementById('gameOptions');

/* ---------- 状态 ---------- */
let currentList = [];   // 本局题目（打乱后的 5 题）
let index = 0;          // 当前第几题（0-4）
let score = 0;         // 得分
let resultLayer = null; // 结果覆盖层（一局结束时新建、再来一局时删掉）

/* ---------- 工具：打乱数组 ---------- */
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- 开始一局 ---------- */
function startGame() {
  // 先把上一局的结果覆盖层删掉，让原题区重新显示出来
  if (resultLayer) {
    resultLayer.remove();
    resultLayer = null;

    // showResult 藏起来的题区，这里全部恢复显示
    gameStatus.style.display = '';
    gameImg.closest('.game-img-wrap').style.display = '';
    gameQ.style.display = '';
    gameOpts.style.display = '';
  }

  currentList = shuffle(QUESTIONS).slice(0, TOTAL);   // 随机抽 5 题
  index = 0;
  score = 0;
  showQuestion();
}

/* ---------- 显示当前题 ---------- */
function showQuestion() {
  const q = currentList[index];

  // 更新信息栏
  gameStatus.innerHTML = `
    第 <strong>${index + 1}</strong> / ${TOTAL} 题
    &nbsp;&nbsp;得分：<strong>${score}</strong>
  `;

  // 显示图片和问题
  gameImg.src = q.img;
  gameQ.textContent = '这是广西哪个地方？';

  // 生成 4 个选项（打乱顺序）
  const options = shuffle([q.answer, ...q.wrong]);
  gameOpts.innerHTML = '';
  options.forEach(opt => {
    const div = document.createElement('div');
    div.className = 'game-option';
    div.textContent = opt;
    div.addEventListener('click', () => handleAnswer(div, opt, q.answer));
    gameOpts.appendChild(div);
  });
}

/* ---------- 处理答案 ---------- */
function handleAnswer(btn, chosen, correct) {
  // 把所有选项锁死，不能再点
  gameOpts.querySelectorAll('.game-option').forEach(el => el.classList.add('disabled'));

  // 显示对错
  if (chosen === correct) {
    btn.classList.add('correct');
    score++;
  } else {
    btn.classList.add('wrong');
    // 顺便把正确答案标绿
    gameOpts.querySelectorAll('.game-option').forEach(el => {
      if (el.textContent === correct) el.classList.add('correct');
    });
  }

  // 1.2 秒后下一题 / 出结果
  setTimeout(() => {
    index++;
    if (index >= TOTAL) showResult();
    else showQuestion();
  }, 1200);
}

/* ---------- 出结果页 ---------- */
function showResult() {
  // 读历史最高分
  const best = parseInt(localStorage.getItem('game_best') || '0', 10);
  const newBest = Math.max(best, score);
  localStorage.setItem('game_best', newBest);

  // 评语
  let comment = '';
  if (score === 5) comment = '🏆 广西通！你是真的懂八桂';
  else if (score >= 4) comment = '👏 很厉害，再来一次冲满分';
  else if (score >= 3) comment = '👍 还不错，多来几轮就熟了';
  else comment = '💪 再接再厉，八桂等着你';

  // 用覆盖层的方式出结果：题区节点本身一个都不删，
  // 这样下次 startGame → showQuestion 写回的节点永远还在文档里
  resultLayer = document.createElement('div');
  resultLayer.className = 'game-result';
  resultLayer.innerHTML = `
    <h3>本局结束</h3>
    <div class="score">${score} <span style="font-size:24px;color:var(--muted)">/ ${TOTAL}</span></div>
    <p>${comment}</p>
    <div class="best">历史最高分：${newBest}${newBest > best ? '（新纪录！）' : ''}</div>
    <button class="game-btn" id="gameAgain">🔄 再来一局</button>
  `;
  gameBox.appendChild(resultLayer);

  // 把原来的题目区（信息栏/图/题/选项）藏起来，只留结果
  gameStatus.style.display = 'none';
  gameImg.closest('.game-img-wrap').style.display = 'none';
  gameQ.style.display = 'none';
  gameOpts.style.display = 'none';

  document.getElementById('gameAgain').addEventListener('click', startGame);
}

/* ---------- 启动 ---------- */
if (gameBox) startGame();
