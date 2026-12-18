/* =========================================================
   留言板逻辑
   localStorage:
     fe_current_user —— 当前登录人（跟 common.js / login.js 共用）
     fe_messages     —— 所有留言数组 [{id, username, text, time}]
   ========================================================= */

const MSG_KEY = 'fe_messages';
const CURRENT_KEY = 'fe_current_user';

/* ---------- 1. 读取当前登录用户 ---------- */
function getCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

/* ---------- 2. 读取所有留言 ---------- */
function getMessages() {
  try {
    return JSON.parse(localStorage.getItem(MSG_KEY)) || [];
  } catch (e) {
    return [];
  }
}

/* ---------- 3. 时间格式化 ---------- */
function formatTime(ts) {
  const d = new Date(ts);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/* ---------- 4. 渲染列表 ---------- */
const msgList = document.getElementById('msgList');

function render() {
  const user = getCurrentUser();
  const msgs = getMessages();

  // 更新顶部统计数字
  const statTotal = document.getElementById('statTotal');
  const statUsers = document.getElementById('statUsers');
  if (statTotal) statTotal.textContent = msgs.length;
  if (statUsers) {
    const uniqueUsers = new Set(msgs.map(m => m.username));
    statUsers.textContent = uniqueUsers.size;
  }

  if (msgs.length === 0) {
    msgList.innerHTML = '<div class="msg-empty">还没有留言，来抢沙发～</div>';
    return;
  }

  // 倒序：新的在前
  msgList.innerHTML = msgs.slice().reverse().map(m => {
    const isMine = user && user.username === m.username;
    const avatarChar = m.username.charAt(0).toUpperCase();
    return `
      <div class="msg-item">
        <div class="msg-item-head">
          <div class="msg-item-user">
            <div class="msg-avatar">${avatarChar}</div>
            <span class="name">${m.username}</span>
            ${isMine ? '<span class="mine">我</span>' : ''}
          </div>
          <span class="msg-item-time">${formatTime(m.time)}</span>
        </div>
        <div class="msg-item-text">${m.text}</div>
        ${isMine ? `<button class="msg-item-del" data-id="${m.id}">删除</button>` : ''}
      </div>
    `;
  }).join('');
}

/* ---------- 5. 初始化：登录态判断 ---------- */
const loginPrompt = document.getElementById('loginPrompt');
const formWrap = document.getElementById('formWrap');
const welcomeName = document.getElementById('welcomeName');
const msgText = document.getElementById('msgText');
const msgCount = document.getElementById('msgCount');
const msgForm = document.getElementById('msgForm');

const user = getCurrentUser();

if (user && user.username) {
  // 已登录：隐藏提示，显示表单
  loginPrompt.style.display = 'none';
  formWrap.style.display = 'block';
  welcomeName.textContent = user.username;
} else {
  // 未登录：隐藏表单
  formWrap.style.display = 'none';
}

render();

/* ---------- 6. 字数统计 ---------- */
if (msgText) {
  msgText.addEventListener('input', () => {
    msgCount.textContent = `${msgText.value.length} / 200`;
  });
}

/* ---------- 7. 提交留言 ---------- */
if (msgForm) {
  msgForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = msgText.value.trim();

    if (!text) {
      alert('留言内容不能为空');
      return;
    }

    const msgs = getMessages();
    msgs.push({
      id: Date.now(),                  // 时间戳当 id
      username: user.username,
      text: text,
      time: Date.now()
    });
    localStorage.setItem(MSG_KEY, JSON.stringify(msgs));

    msgText.value = '';
    msgCount.textContent = '0 / 200';
    render();
  });
}

/* ---------- 8. 删除留言（事件委托） ---------- */
msgList.addEventListener('click', (e) => {
  if (!e.target.classList.contains('msg-item-del')) return;
  if (!confirm('确定删除这条留言吗？')) return;

  const id = Number(e.target.dataset.id);
  const msgs = getMessages().filter(m => m.id !== id);
  localStorage.setItem(MSG_KEY, JSON.stringify(msgs));
  render();
});
