const USERS_KEY = 'fe_users';        // 所有注册用户
const CURRENT_KEY = 'fe_current_user'; // 当前登录人

// 读取所有注册用户，没有或数据损坏时返回空数组
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

/* ---------- 2. 获取页面元素 ---------- */
const username = document.getElementById('username');
const password = document.getElementById('password');
const form = document.querySelector('.login-form');

/* ---------- 3. 用户名验证 ---------- */
username.addEventListener('change', verifeName);

function verifeName() {
  const span = document.getElementById('username-error');
  const res = /^[\u4e00-\u9fa5a-zA-Z0-9_]{2,12}$/;
  if (!res.test(username.value.trim())) {
    span.innerHTML = '请输入2-12位中文、英文、数字或下划线';
    return false;
  } else {
    span.innerHTML = '';
    return true;
  }
}

/* ---------- 4. 密码验证 ---------- */
password.addEventListener('change', verifePassword);

function verifePassword() {
  const span = document.getElementById('password-error');
  const res = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z0-9]{6,16}$/;
  if (!res.test(password.value)) {
    span.innerHTML = '密码需6-16位，同时包含字母和数字';
    return false;
  } else {
    span.innerHTML = '';
    return true;
  }
}

/* ---------- 5. 表单提交：校验格式 → 验证账号 → 跳转首页 ---------- */
form.addEventListener('submit', function (e) {
  // 一律先拦住，防止表单真的提交导致页面刷新
  e.preventDefault();

  // ① 先跑格式校验
  const okName = verifeName();
  const okPwd = verifePassword();
  if (!okName || !okPwd) return;

  // ② 去 fe_users 里找：用户名和密码都对得上才算登录成功
  const name = username.value.trim();
  const users = getUsers();
  const user = users.find(function (u) {
    return u.username === name && u.password === password.value;
  });

  if (!user) {
    // 没有对得上的账号
    document.getElementById('password-error').innerHTML =
      users.length === 0 ? '还没有账号，请先注册' : '用户名或密码错误';
    return;
  }

  // ③ 登录成功：只记"当前是谁"，不再存一份密码
  localStorage.setItem(CURRENT_KEY, JSON.stringify({
    username: user.username,
    phone: user.phone,
    loginAt: Date.now()
  }));

  // ④ 跳回首页
  alert('登录成功');
  location.href = 'index.html';
});

/* ---------- 密码显示/隐藏（眼睛按钮） ---------- */
document.querySelectorAll('.eye').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    btn.textContent = isPassword ? '🙈' : '👁';
  });
});
