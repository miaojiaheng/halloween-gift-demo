// 获取页面元素
const giftBtn = document.getElementById("giftBtn");
const giftContent = document.getElementById("giftContent");
const shareBtn = document.querySelector(".share-btn");

// 点击礼物按钮，显示礼物内容（淡入动画）
giftBtn.addEventListener("click", function() {
  // 按钮消失动画
  giftBtn.style.opacity = 0;
  giftBtn.style.transform = "scale(0.8)";
  giftBtn.style.transition = "all 0.5s ease";

  // 延迟显示礼物内容
  setTimeout(() => {
    giftBtn.style.display = "none";
    giftContent.style.display = "block";
    
    // 淡入动画
    let opacity = 0;
    giftContent.style.opacity = 0;
    giftContent.style.transform = "scale(0.9)";
    const timer = setInterval(() => {
      opacity += 0.1;
      giftContent.style.opacity = opacity;
      giftContent.style.transform = `scale(${0.9 + opacity * 0.1})`;
      if (opacity >= 1) {
        clearInterval(timer);
      }
    }, 30);
  }, 500);
});

// 分享按钮功能（点击弹出提示）
shareBtn.addEventListener("click", function() {
  alert("分享功能已触发～ 可手动添加微信/微博分享链接哦！");
  // 若需实现真实分享，可替换为分享链接代码（参考：https://developers.weixin.qq.com/doc/offiaccount/OA_Web_Apps/JS-SDK.html#11）
});

// 页面加载时添加背景浮动动画
window.addEventListener("load", function() {
  const decorations = document.querySelectorAll(".bg-decoration");
  decorations.forEach((decor, index) => {
    // 左右交替浮动
    const animationName = index === 0 ? "floatLeft" : "floatRight";
    decor.style.animation = `${animationName} 8s ease-in-out infinite`;
  });
});

// 添加CSS动画（背景浮动）
const style = document.createElement("style");
style.textContent = `
  @keyframes floatLeft {
    0% { transform: translate(0, 0) rotate(0deg); }
    50% { transform: translate(20px, 20px) rotate(5deg); }
    100% { transform: translate(0, 0) rotate(0deg); }
  }
  @keyframes floatRight {
    0% { transform: translate(0, 0) rotate(0deg); }
    50% { transform: translate(-20px, 20px) rotate(-5deg); }
    100% { transform: translate(0, 0) rotate(0deg); }
  }
`;
document.head.appendChild(style);
