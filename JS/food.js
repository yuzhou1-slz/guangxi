/* =========================================================
   美食随机推荐（横向老虎机）
   - 点按钮 → 轨道匀速滚动 → 逐渐减速 → 停在随机菜上 → 中心项放大
   ========================================================= */

const FOODS = [
  { name: '螺蛳粉',       city: '柳州',     taste: '酸辣', img: '../MATERIAL/螺蛳粉.JPG',       reason: '酸笋加螺蛳汤，闻着臭、吃着香，想重口就选它' },
  { name: '老友粉',       city: '南宁',     taste: '酸辣', img: '../MATERIAL/老友粉.JPG',       reason: '酸辣开胃，胃口不好的时候来一碗最合适' },
  { name: '桂林米粉',     city: '桂林',     taste: '咸香', img: '../MATERIAL/桂林米粉.JPG',     reason: '百年卤水，干拌最香，广西人的早餐首选' },
  { name: '五色糯米饭',   city: '壮族',     taste: '糯香', img: '../MATERIAL/五色糯米饭.jpg',     reason: '植物染出的五色糯米，软糯香甜，还有好彩头' },
  { name: '阳朔啤酒鱼',   city: '桂林',     taste: '酸辣', img: '../MATERIAL/桂林啤酒鱼.jpeg',  reason: '漓江鱼先炸后焖，啤酒去腥、番茄提鲜，酸辣带汁超下饭' },
  { name: '梧州纸包鸡',   city: '梧州',     taste: '咸香', img: '../MATERIAL/梧州纸包鸡.jpeg',   reason: '百年非遗名菜，纸包锁香，鸡肉嫩滑、咸甜适口' },
  { name: '横州大粽',     city: '南宁横州', taste: '糯香', img: '../MATERIAL/横州大粽.jpeg',     reason: '糯米包着绿豆和五花肉，一个顶饱，越吃越香' },
  { name: '北海沙虫粥',   city: '北海',     taste: '清淡', img: '../MATERIAL/北海沙虫粥.jpeg',   reason: '海鲜的鲜甜混着米香，暖胃不油腻' },
  { name: '荔浦芋扣肉',   city: '桂林荔浦', taste: '糯香', img: '../MATERIAL/荔浦芋扣肉.jpeg',   reason: '芋头吸饱肉汁，五花肉肥而不腻，是广西宴席上必备的硬菜' },
  { name: '南宁柠檬鸭',   city: '南宁',     taste: '酸辣', img: '../MATERIAL/南宁柠檬鸭.jpeg',   reason: '酸柠檬和酸辣椒爆炒，酸辣开胃，越吃越上瘾' },
  { name: '广西酸嘢',     city: '南宁',     taste: '酸辣', img: '../MATERIAL/广西酸嘢.jpeg',     reason: '把芒果、李子、木瓜腌着吃，酸辣爽口、解腻一流' },
  { name: '梧州龟苓膏',   city: '梧州',     taste: '甜品', img: '../MATERIAL/梧州龟苓膏.jpeg',   reason: '微苦回甘，清热降火，吃完辣的来一杯正好' },
  { name: '玉林牛巴',     city: '玉林',     taste: '咸香', img: '../MATERIAL/玉林牛巴.jpeg',     reason: '卤得油亮的牛肉片，咸甜耐嚼，是下饭、配粥的神器' },
  { name: '恭城油茶',     city: '桂林恭城', taste: '咸香', img: '../MATERIAL/恭城油茶.jpeg',     reason: '把茶叶和姜蒜捶打煮成，暖胃提神，配米花最地道' },
  { name: '北海虾饼',     city: '北海',     taste: '鲜甜', img: '../MATERIAL/北海虾饼.jpeg',     reason: '整只小虾裹上面糊炸得酥脆，外脆里鲜，是海边的街头美味' },
  { name: '宾阳酸粉',     city: '南宁宾阳', taste: '酸辣', img: '../MATERIAL/宾阳酸粉.jpeg',     reason: '夏日必吃的凉拌粉，酸甜辣交织，滑溜又清爽' },
];

/* ---------- 拿 DOM ---------- */
const pickerBtn = document.getElementById('pickerBtn');
const pickerReset = document.getElementById('pickerReset');
const pickerTrack = document.getElementById('pickerTrack');
const pickerViewport = document.getElementById('pickerViewport');
const pickerName = document.getElementById('pickerName');
const pickerCity = document.getElementById('pickerCity');
const pickerReason = document.getElementById('pickerReason');
const pickerBanner = document.getElementById('pickerBanner');

const ITEM_W = 160 + 20;   // 每项宽 + gap

/* ---------- 初始化：往轨道里"塞满"菜品（复制 3 轮制造"很长"的感觉） ---------- */
function buildTrack() {
  pickerTrack.innerHTML = '';
  for (let r = 0; r < 3; r++) {
    FOODS.forEach((food, i) => {
      const div = document.createElement('div');
      div.className = 'picker-item';
      div.dataset.index = i;
      div.innerHTML = `<img src="${food.img}" alt="${food.name}">`;
      pickerTrack.appendChild(div);
    });
  }
}
buildTrack();

/* ---------- 找到"视口中心"应该对齐哪一项 ---------- */
function getCenterIndex() {
  const viewportCenter = pickerViewport.scrollLeft + pickerViewport.offsetWidth / 2;
  // 因为 track 是从 0 开始排的，用轨道内部坐标
  const trackOffsetLeft = pickerTrack.offsetLeft;
  const relativeCenter = viewportCenter - pickerViewport.offsetLeft - trackOffsetLeft;
  return Math.round(relativeCenter / ITEM_W);
}

/* ---------- 滚动到指定项，并让它停在视口正中央 ---------- */
function scrollToItem(itemIdx) {
  const items = pickerTrack.querySelectorAll('.picker-item');
  const targetItem = items[itemIdx];
  if (!targetItem) return;

  // 目标项"中心"应等于视口"中心"
  const viewportCenter = pickerViewport.offsetWidth / 2;
  const itemCenter = targetItem.offsetLeft + targetItem.offsetWidth / 2;
  const targetScroll = itemCenter - viewportCenter;

  pickerTrack.style.transition = 'transform 2.5s cubic-bezier(0.15, 0.9, 0.3, 1)';
  pickerTrack.style.transform = `translateX(${-targetScroll}px)`;
}

/* ---------- 清除"中心"高亮 ---------- */
function clearCenter() {
  pickerTrack.querySelectorAll('.picker-item.center')
    .forEach(el => el.classList.remove('center'));
}

/* ---------- 主逻辑：点按钮开始摇 ---------- */
function startRolling() {
  pickerBtn.disabled = true;
  pickerBtn.textContent = '🎰 命运转动中…';
  pickerReset.style.display = 'none';
  pickerTrack.classList.add('rolling');
  clearCenter();
  pickerBanner.classList.remove('show');   // 每次摇之前先把横幅藏起来

  // 1) 先快速滚一大段（制造"已经在飞速转"的感觉）
  pickerTrack.style.transition = 'transform .2s linear';
  pickerTrack.style.transform = 'translateX(-5000px)';

  // 2) 等 600ms 后，挑一个随机菜，减速停在它上面
  setTimeout(() => {
    const items = pickerTrack.querySelectorAll('.picker-item');
    // 在第 2 轮里挑（这样前后都有滚动空间）
    const randomFoodIdx = Math.floor(Math.random() * FOODS.length);
    const targetItemIdx = FOODS.length + randomFoodIdx;   // 第 2 轮里的对应项

    scrollToItem(targetItemIdx);

    // 3) 等滚动动画结束（2.5s）后，给中心项加高亮
    setTimeout(() => {
      const targetItem = items[targetItemIdx];
      targetItem.classList.add('center');

      // 显示文案
      const food = FOODS[randomFoodIdx];
      pickerName.textContent = food.name;
      pickerCity.textContent = `${food.city} · ${food.taste}`;
      pickerReason.textContent = food.reason;

      // 弹出中奖横幅
      pickerBanner.textContent = `🎉 就决定是「${food.name}」了！`;
      pickerBanner.classList.add('show');

      pickerTrack.classList.remove('rolling');
      pickerBtn.disabled = false;
      pickerBtn.textContent = '😋 就是它';
      pickerReset.style.display = 'inline-flex';   // 出"换一个"按钮

      // 记住当前选中的菜，"就是它"按钮要用
      pickerBtn.dataset.foodName = food.name;
    }, 2500);

  }, 600);
}

if (pickerBtn) {
  pickerBtn.addEventListener('click', () => {
    // 如果已经有结果（按钮文案是"就是它"），点击 = 接受结果，不再摇
    if (pickerBtn.textContent.startsWith('😋')) {
      const name = pickerBtn.dataset.foodName || '这道菜';
      pickerBanner.textContent = `✅ 已选定「${name}」！祝你用餐愉快`;
      pickerBanner.classList.add('show');
      return;
    }
    // 否则（按钮文案是"帮我选一道"），开始摇
    startRolling();
  });
}

if (pickerReset) {
  pickerReset.addEventListener('click', startRolling);
}
