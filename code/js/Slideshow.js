let index = 0;
let slideshowImgs = document.querySelectorAll('.slideshow_img'); //图片
let anniu = document.querySelectorAll('.yuandian'); //圆点
let left = document.querySelector('.slideshow_cut_left');   //上一张
let right = document.querySelector('.slideshow_cut_right'); //下一张
/*测试 */
// console.log(slideshowImgs.length)

// //自动轮播
// function showImgs() {

//     slideshowImgs[index].classList.remove('active');
//     anniu[index].classList.remove('active');
//     index = (index + 1) % slideshowImgs.length;
//     slideshowImgs[index].classList.add('active');
//     anniu[index].classList.add('active');

// }
// //定时器
// setInterval(showImgs, 5000);

//点击切换图片
//上一张
left.onclick = function () {
    for (let i = 0; i < slideshowImgs.length; i++) {
        slideshowImgs[i].classList.remove('active');
        anniu[i].classList.remove('active');
    }
    index -= 1;
    if (index < 0) {
        index = slideshowImgs.length - 1;
    }
    slideshowImgs[index].classList.add('active');
    anniu[index].classList.add('active');
    // console.log(index);
}
//下一张
right.onclick = function () {
    for (let i = 0; i < slideshowImgs.length; i++) {
        slideshowImgs[i].classList.remove('active');
        anniu[i].classList.remove('active');
    }
    index += 1;
    if (index > 5) {
        index = 0;
    }
    slideshowImgs[index].classList.add('active');
    anniu[index].classList.add('active');
    // console.log(index);
}

//点击显示对应图片
anniu[0].onclick = function () {
    for (let i = 0; i < slideshowImgs.length; i++) {
        slideshowImgs[i].classList.remove('active');
        anniu[i].classList.remove('active');
    }
    index = 0;
    slideshowImgs[0].classList.add('active');
    anniu[0].classList.add('active');
}
anniu[1].onclick = function () {
    for (let i = 0; i < slideshowImgs.length; i++) {
        slideshowImgs[i].classList.remove('active');
        anniu[i].classList.remove('active');
    }
    index = 1;
    slideshowImgs[1].classList.add('active');
    anniu[1].classList.add('active');
}
anniu[2].onclick = function () {
    for (let i = 0; i < slideshowImgs.length; i++) {
        slideshowImgs[i].classList.remove('active');
        anniu[i].classList.remove('active');
    }
    index = 2;
    slideshowImgs[2].classList.add('active');
    anniu[2].classList.add('active');
}
anniu[3].onclick = function () {
    for (let i = 0; i < slideshowImgs.length; i++) {
        slideshowImgs[i].classList.remove('active');
        anniu[i].classList.remove('active');
    }
    index = 3;
    slideshowImgs[3].classList.add('active');
    anniu[3].classList.add('active');
}
anniu[4].onclick = function () {
    for (let i = 0; i < slideshowImgs.length; i++) {
        slideshowImgs[i].classList.remove('active');
        anniu[i].classList.remove('active');
    }
    index = 4;
    slideshowImgs[4].classList.add('active');
    anniu[4].classList.add('active');
}
anniu[5].onclick = function () {
    for (let i = 0; i < slideshowImgs.length; i++) {
        slideshowImgs[i].classList.remove('active');
        anniu[i].classList.remove('active');
    }
    index = 5;
    slideshowImgs[5].classList.add('active');
    anniu[5].classList.add('active');
}

//固定时间轮播
function showImgs() {
    for (let i = 0; i < slideshowImgs.length; i++) {
        slideshowImgs[i].classList.remove('active');
        anniu[i].classList.remove('active');
    }

    index = (index + 1) % slideshowImgs.length;

    slideshowImgs[index].classList.add('active');
    anniu[index].classList.add('active');
}

let intervalId;

function start() {
    intervalId = setInterval(showImgs, 5000);
}

function stop() {
    clearInterval(intervalId);
}

let point = document.querySelector('.slideshow');
point.onmouseover = function () {
    stop();
}
point.onmouseout = function () {
    start();
}

start();