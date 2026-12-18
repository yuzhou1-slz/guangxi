const USERS_KEY = 'fe_users';   // localStorage 的键名，跟登录页一致

const getUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (e) {
    return [];
  }
};

/* 拿到页面上的所有元素 */
const username = document.getElementById('username');
const phone = document.getElementById('phone');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirm-password');
const code = document.getElementById('code');
const codeBtn = document.getElementById('code-btn');
const form = document.querySelector('.register-form');

/* 用户名验证 */
const verifeName = () => {
  const tip = document.getElementById('username-error');
  const value = username.value.trim();
  const reg = /^[\u4e00-\u9fa5a-zA-Z0-9_]{2,12}$/;

  if (reg.test(value)) {
    tip.innerHTML = '';
    return true;
  } else {
    tip.innerHTML = '请输入2-12位中文、英文、数字或下划线';
    return false;
  }
};
username.addEventListener('change', verifeName);


/* 手机号验证 */
const verifePhone = () => {
  const tip = document.getElementById('phone-error');
  const value = phone.value.trim();
  const reg = /^1[3456789]\d{9}$/;

  if (reg.test(value)) {
    tip.innerHTML = '';
    return true;
  } else {
    tip.innerHTML = '请输入正确的11位手机号（1开头）';
    return false;
  }
};
phone.addEventListener('change', verifePhone);

/* 获取验证码 */
let canClick = true;

codeBtn.addEventListener('click', () => {
  if (!verifePhone()) {        // 手机号不对就不发验证码
    phone.focus();
    return;
  }
  if (canClick) {
    canClick = false;
    let seconds = 60;
    codeBtn.innerHTML = `${seconds}秒后重新发送`;

    const timer = setInterval(() => {
      seconds--;
      codeBtn.innerHTML = `${seconds}秒后重新发送`;
      if (seconds <= 0) {
        clearInterval(timer);
        codeBtn.innerHTML = '重新发送';
        canClick = true;
      }
    }, 1000);
  }
});
/* 验证码验证 */
const verifeCode = () => {
  const tip = document.getElementById('code-error');
  const value = code.value;
  const reg = /^\d{6}$/;

  if (reg.test(value)) {
    tip.innerHTML = '';
    return true;
  } else {
    tip.innerHTML = '验证码为6位数字';
    return false;
  }
};
code.addEventListener('change', verifeCode);


/* 密码验证 */
const verifePassword = () => {
  const tip = document.getElementById('password-error');
  const value = password.value;
  const reg = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z0-9]{6,16}$/;

  if (reg.test(value)) {
    tip.innerHTML = '';
    return true;
  } else {
    tip.innerHTML = '密码需6-16位，同时包含字母和数字';
    return false;
  }
};
password.addEventListener('change', () => {
  verifePassword();
  // 如果确认密码已经填了，顺便重查一次（防止用户先输确认密码再改密码）
  if (confirmPassword.value !== '') verifeConfirmPassword();
});


/* 确认密码验证 */
const verifeConfirmPassword = () => {
  const tip = document.getElementById('confirm-password-error');

  if (confirmPassword.value === password.value) {
    tip.innerHTML = '';
    return true;
  } else {
    tip.innerHTML = '两次密码不一致，请重新输入';
    return false;
  }
};
confirmPassword.addEventListener('change', verifeConfirmPassword);





/* 表单提交 */
form.addEventListener('submit', (e) => {
  e.preventDefault();   // 拦住默认提交，防止页面刷新
  //  验证所有字段是否符合要求
  const okName = verifeName();
  const okPhone = verifePhone();
  const okPwd = verifePassword();
  const okConfirm = verifeConfirmPassword();
  const okCode = verifeCode();
  if (!okName || !okPhone || !okPwd || !okConfirm || !okCode) return;


  const newName = username.value.trim();
  const newPhone = phone.value.trim();
  const users = getUsers();

  //查重
  if (users.some(u => u.username === newName)) {
    document.getElementById('username-error').innerHTML = '用户名已被注册';
    return;
  }

  if (users.some(u => u.phone === newPhone)) {
    document.getElementById('phone-error').innerHTML = '该手机号已注册';
    return;
  }

  // 把新用户加进名单，写回 localStorage
  users.push({
    username: newName,
    phone: newPhone,
    password: password.value
  });
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  // ⑤ 提示成功，跳回登录页
  alert('注册成功，请登录');
  location.href = 'login.html';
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
