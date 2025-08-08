let img4 = document.querySelector(".img4");
let addClassFlag = true;

setInterval(function() {
    if (addClassFlag) {
        // 添加类名
        img4.classList.add('active');
    } else {
        // 移除类名
        img4.classList.remove('active');
    }
    // 切换标志位
    addClassFlag = !addClassFlag;
}, 4000);