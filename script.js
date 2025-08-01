const canvas = document.getElementById("pong");
const context = canvas.getContext("2d");

// Constants
const paddleWidth = 10;
const paddleHeight = 100;
const ballRadius = 8;
const winningScore = 5;

// Player paddles
const leftPaddle = {
  x: 0,
  y: canvas.height / 2 - paddleHeight / 2,
  width: paddleWidth,
  height: paddleHeight,
  dy: 0,
  speed: 7,
  score: 0,
};

const rightPaddle = {
  x: canvas.width - paddleWidth,
  y: canvas.height / 2 - paddleHeight / 2,
  width: paddleWidth,
  height: paddleHeight,
  dy: 0,
  speed: 5,
  score: 0,
};

// Ball object
const ball = {
  x: canvas.width / 2,
  y: canvas.height / 2,
  radius: ballRadius,
  speed: 5,
  dx: 5,
  dy: 5,
};

// Draw rectangle (paddles)
function drawRect(x, y, w, h, color = "#fff") {
  context.fillStyle = color;
  context.fillRect(x, y, w, h);
}

// Draw ball (circle)
function drawBall(x, y, radius, color = "#fff") {
  context.fillStyle = color;
  context.beginPath();
  context.arc(x, y, radius, 0, Math.PI * 2);
  context.closePath();
  context.fill();
}

// Draw scores
function drawScore(text, x, y) {
  context.fillStyle = "#fff";
  context.font = "40px Arial";
  context.fillText(text, x, y);
}

// Reset ball to center and randomize direction
function resetBall() {
  ball.x = canvas.width / 2;
  ball.y = canvas.height / 2;
  ball.speed = 5;

  ball.dx = (Math.random() < 0.5 ? 1 : -1) * ball.speed;
  ball.dy = (Math.random() * 4) - 2;
}

// Update positions
function update() {
  // Move left paddle
  leftPaddle.y += leftPaddle.dy;

  if (leftPaddle.y < 0) leftPaddle.y = 0;
  if (leftPaddle.y + leftPaddle.height > canvas.height)
    leftPaddle.y = canvas.height - leftPaddle.height;

  // AI moves right paddle to follow ball
  if (rightPaddle.y + rightPaddle.height / 2 < ball.y) {
    rightPaddle.y += rightPaddle.speed;
  } else if (rightPaddle.y + rightPaddle.height / 2 > ball.y) {
    rightPaddle.y -= rightPaddle.speed;
  }

  if (rightPaddle.y < 0) rightPaddle.y = 0;
  if (rightPaddle.y + rightPaddle.height > canvas.height)
    rightPaddle.y = canvas.height - rightPaddle.height;

  // Move ball
  ball.x += ball.dx;
  ball.y += ball.dy;

  // Ball collision with top and bottom
  if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
    ball.dy = -ball.dy;
  }

  // Ball collision with left paddle
  if (
    ball.x - ball.radius < leftPaddle.x + leftPaddle.width &&
    ball.y > leftPaddle.y &&
    ball.y < leftPaddle.y + leftPaddle.height
  ) {
    ball.dx = -ball.dx;
    ball.speed += 0.5;
    ball.dx = ball.dx > 0 ? ball.speed : -ball.speed;
  }

  // Ball collision with right paddle
  if (
    ball.x + ball.radius > rightPaddle.x &&
    ball.y > rightPaddle.y &&
    ball.y < rightPaddle.y + rightPaddle.height
  ) {
    ball.dx = -ball.dx;
    ball.speed += 0.5;
    ball.dx = ball.dx > 0 ? ball.speed : -ball.speed;
  }

  // Check scoring
  if (ball.x - ball.radius < 0) {
    rightPaddle.score++;
    resetBall();
  } else if (ball.x + ball.radius > canvas.width) {
    leftPaddle.score++;
    resetBall();
  }
}

// Draw everything
function draw() {
  context.clearRect(0, 0, canvas.width, canvas.height);

  drawRect(leftPaddle.x, leftPaddle.y, leftPaddle.width, leftPaddle.height);
  drawRect(rightPaddle.x, rightPaddle.y, rightPaddle.width, rightPaddle.height);

  drawBall(ball.x, ball.y, ball.radius);

  drawScore(leftPaddle.score, canvas.width / 4, 50);
  drawScore(rightPaddle.score, (canvas.width * 3) / 4, 50);
}

// Game loop
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// Keyboard control for left paddle
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") {
    leftPaddle.dy = -leftPaddle.speed;
  } else if (e.key === "ArrowDown") {
    leftPaddle.dy = leftPaddle.speed;
  }
});

window.addEventListener("keyup", (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    leftPaddle.dy = 0;
  }
});

// Start game
resetBall();
gameLoop();