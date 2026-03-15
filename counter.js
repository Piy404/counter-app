const decreasebtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");

let count = 0;

increaseBtn.onclick = function(){
    count++;
    countable.textContent = count;
}


decreaseBtn.onclick = function(){
    count--;
    countable.textContent = count;
}

resetBtn.onclick = function(){
    count = 0;
    countable.textContent = count;
}
