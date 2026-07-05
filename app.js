let boxes = document.querySelectorAll(".box"); 
let resetBtn = document.querySelector("#reset_btn"); 
let newGameBtn = document.querySelector("#new_btn"); 
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // player O starts

const winPattern = [
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8],
];

const resetGame = () => {
  turnO = true;
  enable_button();
  msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      box.classList.add("O");
      turnO = false;
    } else {
      box.innerText = "X";
      box.classList.add("X");
      turnO = true;
    }
    box.disabled = true;
    checkWinner();
  });
});

const disable_button = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enable_button = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerHTML = "";
    box.style.backgroundColor = "#ffffc7"; // reset highlight
     box.classList.remove("X");
    box.classList.remove("O");

  }
};

const showWinner = (winner, pattern) => {
  msg.innerHTML = `🎉 Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disable_button();

  // highlight winning boxes
  pattern.forEach(index => {
    boxes[index].style.backgroundColor = "#90ee90"; // light green
  });
};

const checkWinner = () => {
  let filledCount = 0;

  for (let pattern of winPattern) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        console.log("Winner:", pos1Val);
        showWinner(pos1Val, pattern);
        return;
      }
    }
  }

  // check for draw
  boxes.forEach(box => {
    if (box.innerText !== "") filledCount++;
  });

  if (filledCount === 9) {
    msg.innerHTML = "😮 It's a Draw!";
    msgContainer.classList.remove("hide");
  }
};

// Event listeners
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
