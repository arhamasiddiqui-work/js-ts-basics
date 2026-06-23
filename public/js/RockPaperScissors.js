let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choices");
const msg = document.querySelector("#msg");
const userScorePara=document.querySelector('#userScore');
const compScorePara=document.querySelector('#compScore');

const genCompChoice = () => {
  let option = ["rock", "paper", "scissors"];

  const randomMath = Math.floor(Math.random() * 3);
  return option[randomMath];
};
const drawGame = () => {
  msg.textContent = "Game was draw. Play again";
  msg.style.backgroundColor = "blue";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.textContent=userScore;
     msg.textContent = `You Won! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "purple";
  } else {
    compScore++;
    compScorePara.textContent=compScore;
    msg.textContent = `You Lost! ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  console.log("user choice=", userChoice);

  const compChoice = genCompChoice();
  console.log("comp choice=", compChoice);

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
