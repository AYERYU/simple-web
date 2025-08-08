let imgs = document.querySelectorAll(".move_up");
let imgs2 = document.querySelectorAll(".bottomCenterImg");

for(let i = 0; i < imgs.length; i++){
    imgs[i].onmouseover = function(){
        this.classList.add('active');
    }
    imgs[i].onmouseout = function(){
        
        this.classList.remove('active');
        this.classList.add('active2');
    }
}

for(let i = 0; i < imgs2.length; i++){
    imgs2[i].onmouseover = function(){
        this.classList.add('active');
    }
    imgs2[i].onmouseout = function(){
        
        this.classList.remove('active');
        this.classList.add('active2');
    }
}