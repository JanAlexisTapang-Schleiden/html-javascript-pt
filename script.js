let score = 0;
let timeLeft = 10;
let speed = 1000;

const button = document.getElementById("target");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const area = document.getElementById("gameArea");
const restartBtn = document.getElementById("restartBtn");

let timer;
let moveInterval;

function moveButton() {
  const maxX = area.clientWidth - button.offsetWidth;
  const maxY = area.clientHeight - button.offsetHeight;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  button.style.left = x + "px";
  button.style.top = y + "px";
}

function randomColor() {
  const colors = ["#ff6b6b", "#4ecdc4", "#1a535c", "#ffa502", "#6a4c93"];
  return colors[Math.floor(Math.random() * colors.length)];
}

button.onclick = () => {
  score++;
  scoreText.textContent = score;

  button.style.backgroundColor = randomColor();
  moveButton();

  // Increase difficulty
  if (speed > 300) {
    speed -= 50;
    clearInterval(moveInterval);
    moveInterval = setInterval(moveButton, speed);
  }
};

function startGame() {
  score = 0;
  timeLeft = 10;
  speed = 1000;

  scoreText.textContent = score;
  timeText.textContent = timeLeft;
  button.disabled = false;
  restartBtn.style.display = "none";

  moveButton();

  moveInterval = setInterval(moveButton, speed);

  timer = setInterval(() => {
    timeLeft--;
    timeText.textContent = timeLeft;

    if (timeLeft === 0) {
      clearInterval(timer);
      clearInterval(moveInterval);
      button.disabled = true;
      restartBtn.style.display = "inline-block";
      alert("Game Over! Your score: " + score);
    }
  }, 1000);
}

restartBtn.onclick = startGame;

// Start game immediately
startGame();