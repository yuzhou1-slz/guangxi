/* 1.轮播图数据：url 为图片路径，title 为图片标题 */
const sliderData = [
  { url: '../MATERIAL/01_桂林-漓江山水.jpg', title: '桂林-漓江山水' },
  { url: '../MATERIAL/02_百色-靖西古龙山大峡谷.jpg', title: '百色-靖西古龙山大峡谷' },
  { url: '../MATERIAL/03_崇左-德天跨国瀑布.jpg', title: '崇左-德天跨国瀑布' },
  { url: '../MATERIAL/04_防城港-白沙湾.jpg', title: '防城港-白沙湾' },
  { url: '../MATERIAL/05_河池-三门海天坑.jpg', title: '河池-三门海天坑' },
  { url: '../MATERIAL/06_桂林-龙脊梯田.jpg', title: '桂林-龙脊梯田' },
  { url: '../MATERIAL/07_桂林-猫儿山星空.jpg', title: '桂林-猫儿山星空' },
  { url: '../MATERIAL/08_百色-古龙山彩虹.jpg', title: '百色-古龙山彩虹' },
  { url: '../MATERIAL/09_桂林-猫儿山日出.jpg', title: '桂林-猫儿山日出' },
  { url: '../MATERIAL/10_柳州-三江风雨桥.jpg', title: '柳州-三江风雨桥' },
  { url: '../MATERIAL/11_桂林-芦笛岩溶洞.jpg', title: '桂林-芦笛岩溶洞' },
  { url: '../MATERIAL/12_桂林-山峦日落.jpg', title: '桂林-山峦日落' },
  { url: '../MATERIAL/13_北海-涠洲岛.jpg', title: '北海-涠洲岛' }
];
/*2获取元素*/
const img = document.querySelector('.slide-img');
const title = document.querySelector('.slide-title p');
const dots = document.querySelector('.slider-dots');
const next = document.querySelector('.slider-arrow.next');
const prev = document.querySelector('.slider-arrow.prev');
let i = 0;/*当前图片索引*/
next.addEventListener('click', function () {
  i++;
  if (i >= sliderData.length) {
    i = 0
  }
  render()

})
prev.addEventListener('click', function () {
  i--;
  if (i < 0) {
    i = sliderData.length - 1
  }
  render()
})
function render() {
  /*渲染数据*/
  img.src = sliderData[i].url;
  title.innerHTML = sliderData[i].title;
  /*移动小圆点*/
  document.querySelector(`.slider-dots li.active`).classList.remove('active')
  document.querySelector(`.slider-dots li:nth-child(${i + 1})`).classList.add('active')
}
/*开始自动播放*/
let timeId = setInterval(function () {
  next.click()
}, 1000)
/*鼠标悬停停止自动播放*/
next.addEventListener('mouseover', function () {
  clearInterval(timeId)
})
/*鼠标移出开始自动播放*/
next.addEventListener('mouseout', function () {
  clearInterval(timeId)
  timeId = setInterval(function () {
    next.click()
  }, 1000)
})
prev.addEventListener('mouseover', function () {
  clearInterval(timeId)
})
prev.addEventListener('mouseout', function () {
  clearInterval(timeId)
  timeId = setInterval(function () {
    next.click()
  }, 1000)
})

/* 数据统计数字滚动动画 - */
function animateCount(el, target, suffix) {
  let current = 0;
  const duration = 1500;
  const step = target / (duration / 16);//帧数
  const isDecimal = target % 1 !== 0;   // 判断目标数字是否带小数

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    // 整数就取整，小数就保留 2 位
    const display = isDecimal ? current.toFixed(2) : Math.floor(current);
    el.textContent = display + suffix;
  }, 16);
}

const stats = document.querySelectorAll('.stat strong');

if (stats.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.dataset.target || el.textContent;
        const match = text.match(/([\d.]+)(.*)/);
        if (match) {
          animateCount(el, parseFloat(match[1]), match[2]);
          observer.unobserve(el);
        }
      }
    });
  }, { threshold: 0.5 });

  stats.forEach(stat => observer.observe(stat));
}



