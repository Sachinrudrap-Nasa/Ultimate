const mybtn = document.getElementById("mybtn")
const mylabel = document.getElementById("mylabel")
const min = 1
const max = 6
let randomnum;

mybtn.onclick = function(){
    randomnum = Math.trunc(Math.random() * max)+1
    mylabel.textContent = randomnum;
}