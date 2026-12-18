const guides = [
  {
    id: 'guilin',
    title: '桂林山水 3 日',
    cover: '../MATERIAL/01_桂林-漓江山水.jpg',
    days: 3,
    budget: '舒适',
    season: [3, 4, 5],
    tags: ['山水', '拍照'],
    reason: '烟雨漓江甲天下，最适合 3-5 月前往',
    itinerary: [
      '象鼻山 → 两江四湖夜游',
      '漓江竹筏 → 兴坪古镇',
      '龙脊梯田看日出'
    ]
  },
  {
    id: 'border',
    title: '桂西南边境 3 日',
    cover: '../MATERIAL/03_崇左-德天跨国瀑布.jpg',
    days: 3,
    budget: '舒适',
    season: [10, 11],
    tags: ['边关', '山水'],
    reason: '德天瀑布秋季水量丰沛，边境风情独一份',
    itinerary: [
      '南宁出发 → 明仕田园',
      '德天跨国瀑布 → 中越边民互市',
      '通灵大峡谷 → 返程'
    ]
  },
  {
    id: 'island',
    title: '北部湾海岛 2 日',
    cover: '../MATERIAL/13_北海-涠洲岛.jpg',
    days: 2,
    budget: '经济',
    season: [6, 7, 8, 9, 12, 1, 2],
    tags: ['大海', '慢节奏'],
    reason: '冬天去北海避寒，夏天去涠洲岛赶海',
    itinerary: [
      '北海银滩 → 乘船上岛 → 滴水丹屏看日落',
      '五彩滩日出 → 火山地质公园 → 返程'
    ]
  },
  {
    id: 'city',
    title: '桂东市井 2 日',
    cover: '../MATERIAL/10_柳州-三江风雨桥.jpg',
    days: 2,
    budget: '经济',
    season: [3, 4, 5, 9, 10, 11],
    tags: ['人文美食', '拍照'],
    reason: '螺蛳粉 + 侗族风雨桥，人文与味蕾双重满足',
    itinerary: [
      '柳州螺蛳粉 → 三江程阳风雨桥',
      '侗寨 → 打油茶 → 返程'
    ]
  }
];

/* ---------- DOM ---------- */
const seasonText = document.getElementById('seasonText');
const guideResult = document.getElementById('guideResult');
const guideList = document.getElementById('guideList');

/* ---------- 问卷状态 ---------- */
let quizScene = [];   // 多选：山水 / 大海 / 边关 / 人文美食
let quizDays = null; // 单选：2 / 3 / 4
let quizBudget = null; // 单选：经济 / 舒适 / 不设限

/* ---------- 当季推荐：根据月份给文案 + 标记本月最佳 ---------- */
function renderSeason() {
  const month = new Date().getMonth() + 1;
  let text = '';
  let bestId = '';

  if (month >= 3 && month <= 5) {
    text = `${month} 月，去桂林看烟雨漓江正合适`;
    bestId = 'guilin';
  } else if (month >= 6 && month <= 9) {
    text = `${month} 月，去涠洲岛避暑赶海最好`;
    bestId = 'island';
  } else if (month >= 10 && month <= 11) {
    text = `${month} 月，去桂西南边境看瀑布最壮观`;
    bestId = 'border';
  } else {
    text = `${month} 月，去涠洲岛避寒正合适`;
    bestId = 'island';
  }

  seasonText.textContent = text;
  return bestId;
}

/* ---------- 读取当前登录用户名（用于收藏键） ---------- */
function getCurrentUser() {
  try {
    const raw = localStorage.getItem('fe_current_user');
    if (!raw) return null;
    const user = JSON.parse(raw);
    return user && user.username ? user.username : null;
  } catch (e) {
    return null;
  }
}

/* ---------- 读取该用户的收藏列表 ---------- */
function getFavSet() {
  const name = getCurrentUser();
  if (!name) return new Set();
  try {
    const raw = localStorage.getItem('fe_fav_' + name);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return new Set(Array.isArray(arr) ? arr : []);
  } catch (e) {
    return new Set();
  }
}

/* ---------- 保存该用户的收藏列表 ---------- */
function saveFavSet(set) {
  const name = getCurrentUser();
  if (!name) return;
  try {
    localStorage.setItem('fe_fav_' + name, JSON.stringify(Array.from(set)));
  } catch (e) { }
}

/* ---------- 渲染攻略卡片列表 ---------- */
function renderGuides() {
  const bestId = renderSeason();
  const favSet = getFavSet();

  guideList.innerHTML = '';

  guides.forEach(g => {
    // 卡片
    const card = document.createElement('article');
    card.className = 'guide-card';
    card.dataset.id = g.id;

    // 封面
    const cover = document.createElement('div');
    cover.className = 'guide-cover';

    const img = document.createElement('img');
    img.setAttribute('data-src', g.cover);
    img.alt = g.title;
    cover.appendChild(img);

    // 月度最佳角标
    if (g.id === bestId) {
      const tag = document.createElement('span');
      tag.className = 'guide-best-tag';
      tag.textContent = '本月最佳';
      cover.appendChild(tag);
    }

    // 收藏按钮
    const favBtn = document.createElement('button');
    favBtn.type = 'button';
    favBtn.className = 'guide-fav' + (favSet.has(g.id) ? ' active' : '');
    favBtn.textContent = favSet.has(g.id) ? '♥' : '♡';
    favBtn.dataset.id = g.id;
    cover.appendChild(favBtn);

    card.appendChild(cover);

    // 内容区
    const body = document.createElement('div');
    body.className = 'guide-body';

    const h3 = document.createElement('h3');
    h3.textContent = g.title;
    body.appendChild(h3);

    const meta = document.createElement('div');
    meta.className = 'guide-meta';
    meta.innerHTML =
      '<span>' + g.days + ' 天</span>' +
      '<span>' + g.budget + '</span>' +
      '<span>' + g.season.join('/') + ' 月最佳</span>';
    body.appendChild(meta);

    const tags = document.createElement('div');
    tags.className = 'guide-tags';
    g.tags.forEach(t => {
      const s = document.createElement('span');
      s.textContent = t;
      tags.appendChild(s);
    });
    body.appendChild(tags);

    // 查看行程按钮
    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'guide-open-btn';
    openBtn.textContent = '查看行程';
    openBtn.dataset.id = g.id;
    body.appendChild(openBtn);

    // 行程（默认收起）
    const itinerary = document.createElement('div');
    itinerary.className = 'guide-itinerary';
    itinerary.dataset.id = g.id;
    g.itinerary.forEach((dayTxt, i) => {
      const day = document.createElement('div');
      day.className = 'guide-day';
      day.innerHTML = '<b>Day' + (i + 1) + '</b>' + dayTxt;
      itinerary.appendChild(day);
    });
    body.appendChild(itinerary);

    card.appendChild(body);
    guideList.appendChild(card);

    // 懒加载（common.js 已在前面跑过，动态新增的图要手动触发一次）
    if ('IntersectionObserver' in window) {
      // common.js 已经给所有 data-src 图建立观察器了
      // 但这里是动态新加的，需要手动补上 src
      // 简单做法：直接当视口已出现，懒加载对这种位置不严格
      img.src = g.cover;
    }
  });
}

/* ---------- 偏好问卷：标签选择（多选） ---------- */
function bindQuiz() {
  const groups = document.querySelectorAll('.quiz-opts');

  groups.forEach(group => {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest('.quiz-tag');
      if (!btn) return;

      const q = group.dataset.q;
      const val = btn.dataset.val;

      if (q === 'scene') {
        // 多选：切换 active
        btn.classList.toggle('active');
      } else {
        // 单选：同组其他取消
        group.querySelectorAll('.quiz-tag').forEach(el => el.classList.remove('active'));
        btn.classList.add('active');
      }
    });
  });

  // 帮我推荐
  const goBtn = document.getElementById('quizGo');
  goBtn.addEventListener('click', () => {
    // 收集选择
    quizScene = [];
    document.querySelectorAll('.quiz-opts[data-q="scene"] .quiz-tag.active')
      .forEach(el => quizScene.push(el.dataset.val));

    const daysBtn = document.querySelector('.quiz-opts[data-q="days"] .quiz-tag.active');
    quizDays = daysBtn ? parseInt(daysBtn.dataset.val, 10) : null;

    const budgetBtn = document.querySelector('.quiz-opts[data-q="budget"] .quiz-tag.active');
    quizBudget = budgetBtn ? budgetBtn.dataset.val : null;

    // 检查是否填完
    if (quizScene.length === 0 || quizDays === null || quizBudget === null) {
      alert('请把 3 题都选完再点推荐哦～');
      return;
    }

    computeResult();
  });

  // 重选
  const resetBtn = document.getElementById('quizReset');
  resetBtn.addEventListener('click', () => {
    document.querySelectorAll('.quiz-tag').forEach(el => el.classList.remove('active'));
    quizScene = [];
    quizDays = null;
    quizBudget = null;
    guideResult.style.display = 'none';
  });
}

/* ---------- 计算匹配度，最多显示 2 条 ---------- */
function computeResult() {
  const scored = guides.map(g => {
    let score = 0;

    // 1) 标签命中（多选里每个命中 +2 分）
    quizScene.forEach(s => {
      if (g.tags.indexOf(s) !== -1) score += 2;
    });

    // 2) 天数：完全一致 +3，差 1 天 +1，其他 0
    if (quizDays === g.days) score += 3;
    else if (Math.abs(quizDays - g.days) === 1) score += 1;

    // 3) 预算一致 +2
    if (quizBudget === g.budget) score += 2;

    // 满分按 7 分折算百分比
    const pct = Math.round(score / 7 * 100);

    return { guide: g, score: score, pct: pct };
  });

  // 从高到低排序，最多拿 2 条
  scored.sort((a, b) => b.score - a.score);
  const top = scored.slice(0, 2);

  // 渲染结果
  guideResult.innerHTML = '';
  top.forEach(item => {
    const row = document.createElement('div');
    row.className = 'guide-result-item';

    const left = document.createElement('div');
    left.style.width = '100%';

    const name = document.createElement('div');
    name.className = 'guide-result-name';
    name.textContent = item.guide.title;
    left.appendChild(name);

    const pct = document.createElement('span');
    pct.className = 'guide-result-pct';
    pct.textContent = '匹配度 ' + item.pct + '%';
    name.appendChild(pct);

    const reason = document.createElement('div');
    reason.className = 'guide-result-reason';
    reason.textContent = item.guide.reason;
    left.appendChild(reason);

    row.appendChild(left);
    guideResult.appendChild(row);
  });

  guideResult.style.display = 'block';
}

/* ---------- 攻略卡片交互（事件委托：展开/收藏） ---------- */
function bindGuideList() {
  guideList.addEventListener('click', (e) => {
    // 展开行程按钮
    const openBtn = e.target.closest('.guide-open-btn');
    if (openBtn) {
      const id = openBtn.dataset.id;
      const itinerary = guideList.querySelector('.guide-itinerary[data-id="' + id + '"]');
      const wasOpen = itinerary.classList.contains('open');

      // 先把所有的收起（同一时间只展开一条）
      guideList.querySelectorAll('.guide-itinerary.open')
        .forEach(el => el.classList.remove('open'));
      guideList.querySelectorAll('.guide-open-btn')
        .forEach(el => el.textContent = '查看行程');

      if (!wasOpen) {
        itinerary.classList.add('open');
        openBtn.textContent = '收起行程';
      }
      return;
    }

    // 收藏按钮
    const favBtn = e.target.closest('.guide-fav');
    if (favBtn) {
      const id = favBtn.dataset.id;
      const user = getCurrentUser();

      if (!user) {
        alert('登录后才能收藏哦～');
        return;
      }

      const favSet = getFavSet();
      if (favSet.has(id)) {
        favSet.delete(id);
        favBtn.textContent = '♡';
        favBtn.classList.remove('active');
      } else {
        favSet.add(id);
        favBtn.textContent = '♥';
        favBtn.classList.add('active');
      }
      saveFavSet(favSet);
    }
  });
}

/* ---------- 启动 ---------- */
renderGuides();
bindQuiz();
bindGuideList();
