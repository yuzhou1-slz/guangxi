// 三月三倒计时
function getCountdown() {
  const now = +new Date()
  const will = +new Date("2027-04-09")
  const count = (will - now) / 1000
  let d = Math.floor(count / 60 / 60 / 24)
  d = d < 10 ? "0" + d : d
  let h = Math.floor(count / 60 / 60 % 24)
  h = h < 10 ? "0" + h : h
  let m = Math.floor(count / 60 % 60)
  m = m < 10 ? "0" + m : m
  let s = Math.floor(count % 60)
  s = s < 10 ? "0" + s : s
  document.getElementById("days").textContent = d
  document.getElementById("hours").textContent = h
  document.getElementById("minutes").textContent = m
  document.getElementById("seconds").textContent = s
  h = document.getElementById("hours").textContent
  m = document.getElementById("minutes").textContent
  s = document.getElementById("seconds").textContent
  if (h == "00" && m == "00" && s == "00") {
    document.getElementById("sanyuesanCountdown").style.display = "none"
  }
}
// 立即执行函数
getCountdown()
// 动起来
setInterval(() => {
  getCountdown()
}, 1000)






