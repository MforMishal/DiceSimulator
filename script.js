  const patterns = {
    1: [4],
    2: [0,8],
    3: [0,4,8],
    4: [0,2,6,8],
    5: [0,2,4,6,8],
    6: [0,2,3,5,6,8]
  };

  const dice = document.getElementById("dice");

  function roll() {
    dice.innerHTML = "";
    const n = Math.ceil(Math.random() * 6);
    console.log(n);

    for (let i = 0; i < 9; i++) {
      const dot = document.createElement("div");
      dot.className = "dot";
      if (patterns[n].includes(i)) dot.style.opacity = 1;
      dice.appendChild(dot);
    }
  }

  roll(); // initial roll