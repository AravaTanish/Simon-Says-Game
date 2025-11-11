const gameSequence = [];
let userSequence = [];
const buttons = ["color1", "color2", "color3", "color4"];

let started = false;
let level = 0;
let highScore = 0;

const statusText = document.getElementById("status");
const highScoreText = document.getElementById("highScore");

document.addEventListener("keypress", () => {
  if (!started) {
    started = true;
    levelUp();
  }
});

function flash(btn, className) {
  btn.classList.add(className);
  setTimeout(() => btn.classList.remove(className), 200);
}

function levelUp() {
  userSequence = [];
  level++;
  statusText.innerText = `Level ${level}`;

  const idx = Math.floor(Math.random() * buttons.length);
  const randomColor = buttons[idx];
  const randomBtn = document.getElementById(randomColor);

  gameSequence.push(randomColor);
  flash(randomBtn, "flash");
}

function checkAnswer(idx) {
  if (userSequence[idx] === gameSequence[idx]) {
    if (userSequence.length === gameSequence.length) {
      setTimeout(levelUp, 600);
    }
  } else {
    statusText.innerHTML = `Game Over! Your Score was <b>${
      level - 1
    }</b><br>Press any key to restart...`;
    highScore = Math.max(highScore, level - 1);
    highScoreText.innerText = highScore;

    document.body.classList.add("game-over");
    setTimeout(() => document.body.classList.remove("game-over"), 300);

    resetGame();
  }
}

function handleButtonClick() {
  const btn = this;
  flash(btn, "user-flash");

  const userColor = btn.id;
  userSequence.push(userColor);

  checkAnswer(userSequence.length - 1);
}

document
  .querySelectorAll(".btn")
  .forEach((btn) => btn.addEventListener("click", handleButtonClick));

function resetGame() {
  started = false;
  userSequence = [];
  gameSequence.length = 0;
  level = 0;
}
