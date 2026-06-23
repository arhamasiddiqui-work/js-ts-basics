const buttons = document.querySelectorAll(".btn");
const resetBtn = document.querySelector("#resetBtn");
const newBtn = document.querySelector("#newBtn");
const container = document.querySelector("#container");
const msg = document.querySelector("#msg");

let turnO = true;


const winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];
const resetGame = () => {
  turnO = true;
  enableButtons();
  msg.classList.add("hidden");

};

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (turnO) {
      button.innerText = "O";
      button.style.color="Red";
       turnO = false;
    } else {
      button.innerText = "X";
      button.style.color="blue"
      turnO = true;
    }
    button.disabled = true;
    checkWinner();
  });
});

const disableButtons = () => {
  for (const button of buttons) {
    button.disabled = true;
  }
};

const enableButtons = () => {
  for (let button of buttons) {
    button.disable = false;
    button.innerText = "";
    console.log();
    
    
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulation, Winner is '${winner}'`;
  container.classList.remove("hidden");
  disableButtons();
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    let pos1Val = buttons[pattern[0]].innerText;
    let pos2Val = buttons[pattern[1]].innerText;
    let pos3Val = buttons[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "")
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        console.log("Winner", pos1Val);
        showWinner(pos1Val);
      }
  }
};

newBtn?.addEventListener("click", resetGame);
resetBtn?.addEventListener("click", resetGame);
