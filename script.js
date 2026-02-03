  const patterns = {
    1: [4],
    2: [0,8],
    3: [0,4,8],
    4: [0,2,6,8],
    5: [0,2,4,6,8],
    6: [0,2,3,5,6,8]
  };


const dice = document.getElementById("dice");
const rolebutton= document.querySelector("button");


// rolling dice face logic
function roll() {
  dice.innerHTML = "";
  const n = Math.ceil(Math.random() * 6);
  for (let i = 0; i < 9; i++) {
    const dot = document.createElement("div");
    dot.className = "dot";
    if (patterns[n].includes(i)) dot.style.opacity = 1;
    dice.appendChild(dot);
  }  
  updateRollHistory(n);
  rollcount++;
}
//update roll history

function updateRollHistory(rollValue) {
  const li = document.createElement("li");
  li.textContent = `Roll ${rollcount + 1}: ${rollValue}`;
  rollhistory.appendChild(li);
}

function clearRollHistory() {
  rollhistory.innerHTML = "";
  rollcount = 0;
  historyList = [];
}
// button click event listener
let rollcount = 0;
rolebutton.addEventListener("click",function(){
   //for animation
    dice.classList.add("roll-animation");
    setTimeout(()=> {
      dice.classList.remove("roll-animation")
      roll();
    },1000);
})

const clearButton = document.querySelector(".clear-btn");
const rollhistory = document.getElementById("rollhistory");
let historyList = [];

clearButton.addEventListener("click", clearRollHistory);
