/* ---------- 1. burger & menu（<button#burger> + <div#menu>） ---------- */
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

if (burger && menu) {
  burger.addEventListener('click', () => {
    document.body.classList.toggle('menu-open');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      document.body.classList.remove('menu-open');
    });
  });
}

/* nav 滚动状态 */
const nav = document.querySelector('.nav');

if (nav) {
  // 首页 hero 上导航文字变白
  const hero = document.querySelector('.hero-slider');
  if (hero) nav.classList.add('on-hero');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });
}

/* backTop 按钮 */
const backTop = document.getElementById('backTop');

if (backTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 700) {
      backTop.classList.add('show');
    } else {
      backTop.classList.remove('show');
    }
  });

  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/*  footerYear */
const footerYear = document.getElementById('footerYear');
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}

/* 卡片渐显 */
const revealItems = document.querySelectorAll(
  '.city-card, .spot-card, .culture-card, .food-card, .ch-card'
);

revealItems.forEach(item => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(20px)';
  item.style.transition = 'opacity .6s ease, transform .6s ease';
});

if (revealItems.length > 0) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(item => revealObserver.observe(item));
}

/* 图片懒加载 */
const lazyImages = document.querySelectorAll('img[data-src]');

if (lazyImages.length > 0) {
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        imgObserver.unobserve(img);
      }
    });
  });

  lazyImages.forEach(img => imgObserver.observe(img));
}

/* 导航登录态*/
const navCta = document.querySelector('.nav-cta');
if (navCta) {
  const raw = localStorage.getItem('fe_current_user'); // 和 login.js 的 CURRENT_KEY 一致
  if (raw) {
    try {
      const user = JSON.parse(raw);
      if (user && user.username) {
        navCta.textContent = user.username;   // 把"登录"换成账号名
        navCta.title = '点击退出登录';
        navCta.href = 'javascript:;';

        navCta.addEventListener('click', (e) => {
          e.preventDefault();
          if (confirm('确定退出登录吗？')) {
            localStorage.removeItem('fe_current_user'); // 删掉登录状态
            location.reload();                          // 刷新后变回"登录"
          }
        });
      }
    } catch (e) {
      localStorage.removeItem('fe_current_user'); // 数据坏了就清掉，当没登录
    }
  }
}

/* ---------- 8. 图片放大 Lightbox（事件委托版） ---------- */
// 只放大 5 类卡片图 + 美食 picker 图，排除 hero 轮播
const ZOOM_SELECTOR = '.city-img img, .spot-img img, .culture-img img, .food-img img, .ch-img img, .picker-item img';

// 先给已有的图加 cursor
document.querySelectorAll(ZOOM_SELECTOR).forEach(img => {
  img.style.cursor = 'zoom-in';
});

// 遮罩层 + 大图 + 关闭按钮（JS 动态造）
const lightbox = document.createElement('div');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<button class="lightbox-close">×</button><img alt="">';
document.body.appendChild(lightbox);

const lbImg = lightbox.querySelector('img');
const lbClose = lightbox.querySelector('.lightbox-close');

// 事件委托：body 上监听 click，谁被点就判断要不要放大
document.addEventListener('click', (e) => {
  const img = e.target.closest(ZOOM_SELECTOR);
  if (!img) return;

  const src = img.src || img.dataset.src;
  if (!src) return;
  lbImg.src = src;
  lightbox.classList.add('open');
});

function closeLb() {
  lightbox.classList.remove('open');
}

lightbox.addEventListener('click', (e) => {
  // 点遮罩空白处或关闭按钮都关掉
  if (e.target === lightbox || e.target === lbClose) closeLb();
});

// 按 Esc 也关掉
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLb();
});

// 之后动态新增的图（如 food picker）也自动加 cursor
// 用 MutationObserver 监听 body 变化
const cursorObserver = new MutationObserver(() => {
  document.querySelectorAll(ZOOM_SELECTOR).forEach(img => {
    if (img.style.cursor !== 'zoom-in') img.style.cursor = 'zoom-in';
  });
});
cursorObserver.observe(document.body, { childList: true, subtree: true });

/* ---------- 9. 鼠标跟随圆形放大镜 ---------- */
{
  const zoomImages = document.querySelectorAll(ZOOM_SELECTOR);
  const lens = document.createElement('div');
  lens.className = 'zoom-lens';
  document.body.appendChild(lens);

  const ZOOM = 2;  // 放大倍数

  zoomImages.forEach(img => {
    img.addEventListener('mouseenter', () => {
      // 懒加载图如果 src 为空，先用 data-src 补一下
      if (!img.src && img.dataset.src) img.src = img.dataset.src;
      if (!img.src) return;

      lens.style.backgroundImage = `url(${img.src})`;
      lens.style.display = 'block';
    });

    img.addEventListener('mousemove', (e) => {
      const rect = img.getBoundingClientRect();
      // 鼠标在图片内的相对坐标（0~1）
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      // 镜片中心跟随鼠标（偏右 20px 避免挡住光标）
      lens.style.left = (e.clientX + 20) + 'px';
      lens.style.top = (e.clientY - 100) + 'px';

      // 镜片里显示的"原图位置"——因为放大了 ZOOM 倍，背景图也要相应放大
      const bgW = rect.width * ZOOM;
      const bgH = rect.height * ZOOM;
      lens.style.backgroundSize = `${bgW}px ${bgH}px`;

      // 把背景图定位到"鼠标当前位置的放大点"
      const bgX = -x * bgW + 100;   // 100 = lens 半径
      const bgY = -y * bgH + 100;
      lens.style.backgroundPosition = `${bgX}px ${bgY}px`;
    });

    img.addEventListener('mouseleave', () => {
      lens.style.display = 'none';
    });

    // 点击仍然触发 Lightbox（保留）
  });
}
