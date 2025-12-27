let decreaseBtn = document.getElementById("decreaseBtn");
let resetBtn = document.getElementById("resetBtn");
let increaseBtn= document.getElementById("increaseBtn");
let countLable= document.getElementById("countLable");
let count= 0;


increaseBtn.addEventListener("click",function(){
   countLable.innerHTML++;
})

decreaseBtn.addEventListener("click",function(){
   countLable.innerHTML--;
})

resetBtn.addEventListener("click",function(){
   countLable.innerHTML=0;
})



// alert("hhh");
// document.getElementById("increaseBtn").addEventListener("click",function(){
//    let txt = document.getElementById("countLable");
//    txt++;
//    txt.textContent=txt;
// })