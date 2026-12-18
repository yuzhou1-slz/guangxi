/* =========================================================
   八桂 · 广西 —— AI 旅游问答助手
   1) 纯前端本地知识库（免费，零依赖）
   2) 关键词匹配引擎
   3) 预留 askAI() 接口：以后接入大模型/云服务只需替换此函数
   ========================================================= */
(function () {
  'use strict';

  /* =======================================================
     一、本地知识库（广西旅游常见问答）
     格式：{ keywords: [关键词数组], answer: '答案' }
     关键词用于匹配用户输入，命中即返回对应答案
     ======================================================= */
  const KNOWLEDGE = [
    {
      keywords: ['桂林', '漓江', '山水', '喀斯特', '象鼻山', '阳朔'],
      answer: '桂林是广西最经典的山水之城。推荐：\n① 漓江（乘船看九马画山、黄布倒影）\n② 象鼻山（桂林城徽）\n③ 阳朔西街（中西合璧古街）\n④ 龙脊梯田（距桂林约80公里，春秋最美）。\n桂林四季皆宜，春秋气候最舒适。'
    },
    {
      keywords: ['德天', '瀑布', '跨国', '大新', '崇左'],
      answer: '德天跨国瀑布位于崇左市大新县，横跨中越边境，是亚洲第一、世界第四大跨国瀑布。\n最佳季节：夏季水量充沛，6-10月最壮观。\n游玩建议：可乘竹筏近距离观瀑，对面就是越南板约瀑布。'
    },
    {
      keywords: ['涠洲岛', '北海', '海岛', '海边', '沙滩', '银滩'],
      answer: '北海是滨海度假胜地。\n① 涠洲岛：中国最年轻的火山岛，看火山地貌、鳄鱼山、滴水丹屏\n② 银滩：沙细白如银，适合看日落\n③ 老街：骑楼建筑群，吃海鲜、虾饼。\n建议：去涠洲岛需从北海国际客运港乘船，旺季提前订票。'
    },
    {
      keywords: ['螺蛳粉', '米粉', '老友粉', '美食', '好吃', '吃什么', '小吃'],
      answer: '广西美食必尝：\n① 柳州螺蛳粉（酸辣鲜香，灵魂是酸笋）\n② 桂林米粉（卤菜粉配锅烧）\n③ 南宁老友粉（酸辣开胃）\n④ 五色糯米饭（壮族三月三传统美食）\n⑤ 酸嘢、龟苓膏、柠檬鸭等。\n口味可甜可辣，各有风味。'
    },
    {
      keywords: ['三月三', '歌圩', '壮', '民族', '文化', '节日'],
      answer: '壮族三月三是广西最隆重的民族节日，农历三月初三，有"歌圩"对歌、抛绣球、跳竹竿舞、吃五色糯米饭等习俗。\n广西全区放假，各地举办盛大的民俗活动，南宁、柳州、桂林等地最热闹。'
    },
    {
      keywords: ['路线', '行程', '几天', '怎么玩', '计划', '安排', '攻略'],
      answer: '经典广西路线参考：\n① 桂林山水线（3-4天）：桂林→漓江→阳朔→龙脊梯田\n② 北部湾滨海线（3天）：北海→涠洲岛→银滩\n③ 边境风情线（3天）：南宁→崇左德天瀑布→凭祥友谊关\n④ 全景深度（7天）：桂林+阳朔+龙脊+南宁+北海。\n建议先定天数，我再帮你细化。'
    },
    {
      keywords: ['天气', '气候', '季节', '什么时候', '最佳'],
      answer: '广西属亚热带季风气候，温暖湿润。\n① 春秋（3-5月、9-11月）：最舒适，适合出游\n② 夏季（6-8月）：炎热多雨，瀑布水量大、海岛适宜\n③ 冬季（12-2月）：温和少雨，适合避寒。\n整体全年皆宜，避开台风季（7-9月）海岛行程更稳妥。'
    },
    {
      keywords: ['交通', '怎么去', '高铁', '飞机', '到达', '出行'],
      answer: '广西交通便利：\n① 航空：南宁、桂林、北海均有机场\n② 高铁：南宁东站是枢纽，桂林、柳州、北海均已通高铁\n③ 市内：城市间动车方便，景区间可包车或自驾。\n建议以南宁或桂林为中转，串联周边城市。'
    },
    {
      keywords: ['预算', '费用', '多少钱', '贵', '省钱'],
      answer: '广西旅游性价比高：\n① 经济型（3天）：约800-1500元/人\n② 舒适型（5天）：约2000-3500元/人\n③ 交通+住宿是大头，门票普遍几十到一百多。\n淡季（非节假日）出行更省钱，民宿价格实惠。'
    },
    {
      keywords: ['南宁', '首府', '青秀山', '省会'],
      answer: '南宁是广西首府，绿城。推荐：\n① 青秀山（城市绿肺，登塔俯瞰全城）\n② 南湖公园（免费，夜景美）\n③ 广西民族博物馆\n④ 中山路夜市（小吃集中地）。\n南宁是去德天瀑布、北海的中转枢纽。'
    },
    {
      keywords: ['柳州', '螺蛳', '工业', '窑埠', '龙潭'],
      answer: '柳州是广西工业重镇，也是螺蛳粉之都。推荐：\n① 大龙潭公园（喀斯特山水）\n② 窑埠古镇（夜景）\n③ 工业博物馆（了解柳州工业史）\n④ 吃正宗螺蛳粉。\n柳州还有紫荆花（3-4月）和夜景灯光秀。'
    },
    {
      keywords: ['门票', '开放时间', '预约'],
      answer: '门票小贴士：\n① 象鼻山、漓江游船、德天瀑布等需购票，淡旺季价格不同\n② 部分公园（如南湖、大龙潭）免费\n③ 热门景区建议提前在官方小程序预约购票。\n具体票价和开放时间可能调整，以景区官方为准。'
    }
  ];

  /* 兜底回复池 */
  const FALLBACK = [
    '这个问题我暂时还不会哦～你可以问我：桂林怎么玩、德天瀑布什么时候去、北海有什么好吃的、推荐路线、天气、交通、预算等。',
    '我是「八桂」小助手，主要回答广西旅游相关问题。试试问我："桂林有什么好玩的？" 或 "帮我推荐一条路线"～',
    '没太听明白呢，换个说法试试？比如问景点、美食、路线、交通、天气都可以。'
  ];

  /* 欢迎语 */
  const WELCOME = '你好呀～我是「八桂」旅游小助手 🏞️\n可以问我广西的景点、美食、路线、交通、天气、预算等问题。也可以点下面的快捷提问哦～';

  /* =======================================================
     二、问答引擎：关键词匹配
     返回：{ answer: string, hit: boolean }
     ======================================================= */
  function matchAnswer(input) {
    const q = String(input || '').toLowerCase();
    if (!q.trim()) return { answer: FALLBACK[1], hit: false };

    let best = null;
    let bestScore = 0;

    for (const item of KNOWLEDGE) {
      let score = 0;
      for (const kw of item.keywords) {
        if (q.includes(kw.toLowerCase())) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }

    if (best) return { answer: best.answer, hit: true };
    return { answer: FALLBACK[Math.floor(Math.random() * FALLBACK.length)], hit: false };
  }

  /* =======================================================
     三、askAI() 接口（预留升级点）
     当前：调用本地 matchAnswer（免费、离线）
     以后接大模型：把此函数内部改成 fetch 到后端/云函数即可，
     其余 UI 代码无需改动。
     ======================================================= */
  function askAI(text) {
    // 模拟网络延迟，让"正在输入…"动画自然展示
    return new Promise((resolve) => {
      setTimeout(() => {
        const r = matchAnswer(text);
        resolve(r.answer);
      }, 600);
    });
  }

  /* =======================================================
     四、UI 构建（DOM 动态生成，无需改 HTML）
     ======================================================= */
  function buildUI() {
    // 悬浮按钮
    const fab = document.createElement('button');
    fab.className = 'ai-fab';
    fab.setAttribute('aria-label', '打开旅游助手');
    fab.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
      <span class="ai-dot"></span>`;

    // 聊天面板
    const panel = document.createElement('div');
    panel.className = 'ai-panel';
    panel.innerHTML = `
      <div class="ai-head">
        <div class="ai-avatar">桂</div>
        <div class="ai-title">
          <b>八桂旅游助手</b>
          <span>广西吃喝玩乐 · 在线问答</span>
        </div>
        <button class="ai-close" aria-label="关闭">×</button>
      </div>
      <div class="ai-body" id="aiBody"></div>
      <div class="ai-quick" id="aiQuick">
        <button data-q="桂林有什么好玩的？">桂林怎么玩</button>
        <button data-q="德天瀑布什么时候去最好？">德天瀑布</button>
        <button data-q="北海有什么好吃的？">北海美食</button>
        <button data-q="帮我推荐一条路线">推荐路线</button>
      </div>
      <div class="ai-input-wrap">
        <input type="text" id="aiInput" placeholder="输入你的问题…" autocomplete="off">
        <button class="ai-send" id="aiSend" aria-label="发送">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
          </svg>
        </button>
      </div>`;

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    const body = panel.querySelector('#aiBody');
    const input = panel.querySelector('#aiInput');
    const sendBtn = panel.querySelector('#aiSend');
    const closeBtn = panel.querySelector('.ai-close');
    const quickWrap = panel.querySelector('#aiQuick');

    /* 开关面板 */
    fab.addEventListener('click', () => {
      panel.classList.toggle('open');
      if (panel.classList.contains('open') && body.children.length === 0) {
        addBotMsg(WELCOME);
      }
      if (panel.classList.contains('open')) input.focus();
    });

    closeBtn.addEventListener('click', () => panel.classList.remove('open'));

    /* 添加消息 */
    function addMsg(text, who) {
      const row = document.createElement('div');
      row.className = 'ai-msg ' + who;
      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      bubble.textContent = text;
      row.appendChild(bubble);
      body.appendChild(row);
      body.scrollTop = body.scrollHeight;
      return bubble;
    }

    function addBotMsg(text) { return addMsg(text, 'bot'); }
    function addUserMsg(text) { return addMsg(text, 'user'); }

    /* 显示"正在输入"动画 */
    function showTyping() {
      const row = document.createElement('div');
      row.className = 'ai-msg bot ai-typing';
      const bubble = document.createElement('div');
      bubble.className = 'bubble';
      bubble.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
      row.appendChild(bubble);
      body.appendChild(row);
      body.scrollTop = body.scrollHeight;
      return row;
    }

    /* 发送问题 */
    function send(text) {
      const q = (text || '').trim();
      if (!q) return;
      addUserMsg(q);
      input.value = '';
      const typing = showTyping();

      askAI(q).then((answer) => {
        typing.remove();
        addBotMsg(answer);
      });
    }

    sendBtn.addEventListener('click', () => send(input.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') send(input.value);
    });

    /* 快捷提问 */
    quickWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-q]');
      if (!btn) return;
      send(btn.dataset.q);
    });

    /* 关闭弹层时不清空对话，保留上下文 */
  }

  /* 页面加载后构建 */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildUI);
  } else {
    buildUI();
  }
})();
