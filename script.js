const incBtn = document.getElementById("inc");
const resetBtn = document.getElementById("reset");
const decBtn = document.getElementById("dec");
const result=document.getElementById("count")
let count=0
function change1(){
    result.innerText=count
}

incBtn.addEventListener('click',()=>{count++;change1()})
decBtn.addEventListener('click',()=>{count--;change1()})
resetBtn.addEventListener('click',()=>{count=0;change1()})
change1()
