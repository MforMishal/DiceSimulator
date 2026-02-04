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

// for adding liam's dopamine sound effects

const sound = new Audio("audioblinging.mp3");

function playSound() {
  sound.currentTime = 0; // rewind so it can play again fast
  sound.play();
}

const sound2 = new Audio("Bruuh.mp3");

function playSound2() {
  sound2.currentTime = 0; // rewind so it can play again fast
  sound2.play();
}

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
   
  if(n===1 || n===3 || n===5){
    dice.style.background= "#db343cff"; 
    if(n===1){
    playSound2("Bruuh");
  }// Blue for even rolls
  }
  if(n===6){
    dice.style.background="linear-gradient(135deg, #65e5f6ff 0%, #e985fdff 100%)";
    playSound("Audiobling");
  }
  if(n===2 || n===4){
    dice.style.background="#34a6dbff";
  }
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



