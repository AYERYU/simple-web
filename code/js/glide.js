let node = document.querySelectorAll('.node');
let dingwei = document.querySelectorAll('.dingwei');
let page = document.querySelectorAll('.page');
let glides = document.querySelector('.glides');
let jieshu = document.querySelector('.jieshu');


function start(){
    node[0].onmouseover = function(){
        glides.classList.add('active');
        for(let i = 0; i < dingwei.length; i++){
            page[i].classList.remove('active');
        }
        page[0].classList.add('active');
    }
    
    node[1].onmouseover = function(){
        glides.classList.add('active');
        for(let i = 0; i < dingwei.length; i++){
            page[i].classList.remove('active');
        }
        page[1].classList.add('active');
    }
    
    node[2].onmouseover = function(){
        glides.classList.add('active');
        for(let i = 0; i < dingwei.length; i++){
            page[i].classList.remove('active');
        }
        page[2].classList.add('active');
    }
    
    node[3].onmouseover = function(){
        glides.classList.add('active');
        for(let i = 0; i < dingwei.length; i++){
            page[i].classList.remove('active');
        }
        page[3].classList.add('active');
    }
    
    node[4].onmouseover = function(){
        glides.classList.add('active');
        for(let i = 0; i < dingwei.length; i++){
            page[i].classList.remove('active');
        }
        page[4].classList.add('active');
    }
    
    node[5].onmouseover = function(){
        glides.classList.add('active');
        for(let i = 0; i < dingwei.length; i++){
            page[i].classList.remove('active');
        }
        page[5].classList.add('active');
    }
    
    node[6].onmouseover = function(){
        glides.classList.add('active');
        for(let i = 0; i < dingwei.length; i++){
            page[i].classList.remove('active');
        }
        page[6].classList.add('active');
    }
}

function stop(){
    for(let i = 0; i < dingwei.length; i++){
        dingwei[i].classList.remove('active');
        page[i].classList.remove('active');
    }
    glides.classList.remove('active');
}

start();

glides.addEventListener('mouseleave', stop);

