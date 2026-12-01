const options = ["rock", "paper", "scissors"];
let userScore = 0;
let computerScore = 0;

document.querySelector("#rock").addEventListener("click", function () {
  play("rock");
});

document.querySelector("#paper").addEventListener("click", function () {
  play("paper");
});

document.querySelector("#scissors").addEventListener("click", function () {
  play("scissors");
});

function play(option) {
    const computer = options[Math.floor(Math.random() * options.length)];
    const userWins =
      (option === "rock" && computer === "scissors") ||
      (option === "paper" && computer === "rock") ||
      (option === "scissors" && computer === "paper");

    let message;
    if (option === computer) {
      message = "It's a tie!";
    } else if (userWins) {
      userScore++;
      message = "You win!";
    } else {
      computerScore++;
      message = "You lose!";
    }

    document.querySelector("#result").textContent = `You chose ${option}. Computer chose ${computer}. ${message}`;
    document.querySelector("#user-score").textContent = userScore;
    document.querySelector("#computer-score").textContent = computerScore;
}
