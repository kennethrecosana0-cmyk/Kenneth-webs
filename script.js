// === Kenneth Recosana Portfolio Script ===
// Simple lang lahat dito, basta gumagana 😎

// ---- SECTION HANDLER ----
function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// ---- CLICK THE CIRCLE ----
let clickScore = 0;
let circleTimer;

function startClickGame() {
  const area = document.getElementById("clickArea");
  const scoreText = document.getElementById("clickScore");
  clickScore = 0;
  scoreText.textContent = "Score: 0";
  area.innerHTML = "";

  clearInterval(circleTimer);
  circleTimer = setInterval(() => {
    area.innerHTML = "";
    const circle = document.createElement("div");
    circle.className = "circle";
    circle.style.left = Math.random() * 170 + "px";
    circle.style.top = Math.random() * 170 + "px";
    circle.onclick = () => {
      clickScore++;
      scoreText.textContent = "Score: " + clickScore;
    };
    area.appendChild(circle);
  }, 1000);

  setTimeout(() => {
    clearInterval(circleTimer);
    area.innerHTML = "";
    scoreText.textContent = "Game Over! Final Score: " + clickScore;
  }, 15000);
}

// ---- REACTION TEST ----
let reactTimer;
function startReaction() {
  const msg = document.getElementById("reactionMsg");
  msg.textContent = "Hintayin mo mag-green...";
  msg.style.color = "red";
  const delay = Math.random() * 4000 + 2000;

  clearTimeout(reactTimer);
  reactTimer = setTimeout(() => {
    const start = Date.now();
    msg.textContent = "CLICK NOW!";
    msg.style.color = "lime";

    function clickNow() {
      const reaction = Date.now() - start;
      msg.textContent = `Reaction Time: ${reaction} ms`;
      msg.style.color = "white";
      msg.removeEventListener("click", clickNow);
    }

    msg.addEventListener("click", clickNow);
  }, delay);
}

// ---- CATCH THE BALL ----
let ctx, ball, paddle, score, catchInterval, running, canvasWidth, canvasHeight;

function startCatch() {
  const canvas = document.getElementById("catchGame");
  const parent = canvas.parentElement;
  canvasWidth = Math.min(parent.clientWidth - 20, 300);
  canvasHeight = 300;
  canvas.width = canvasWidth;
  canvas.height = canvasHeight;

  ctx = canvas.getContext("2d");
  ball = { x: canvasWidth / 2, y: 20, r: 8, dx: 2, dy: 2.5 };
  paddle = { x: canvasWidth / 2 - 30, y: canvasHeight - 20, w: 60, h: 10 };
  score = 0;
  running = true;
  document.getElementById("catchScore").textContent = "Score: 0";

  canvas.onmousemove = e => {
    const rect = canvas.getBoundingClientRect();
    paddle.x = e.clientX - rect.left - paddle.w / 2;
  };
  canvas.ontouchmove = e => {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0];
    paddle.x = touch.clientX - rect.left - paddle.w / 2;
  };

  clearInterval(catchInterval);
  catchInterval = setInterval(updateCatch, 16);
}

function updateCatch() {
  if (!running) return;
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);

  ball.x += ball.dx;
  ball.y += ball.dy;

  if (ball.x < 0 || ball.x > canvasWidth - ball.r) ball.dx *= -1;
  if (ball.y < 0) ball.dy *= -1;

  if (ball.y + ball.r > paddle.y && ball.x > paddle.x && ball.x < paddle.x + paddle.w) {
    ball.dy *= -1;
    score++;
    document.getElementById("catchScore").textContent = "Score: " + score;
  }

  if (ball.y > canvasHeight) {
    running = false;
    clearInterval(catchInterval);
    document.getElementById("catchScore").textContent = "Game Over! Final Score: " + score;
  }

  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = "red";
  ctx.fill();
  ctx.closePath();

  ctx.fillStyle = "white";
  ctx.fillRect(paddle.x, paddle.y, paddle.w, paddle.h);
}

// ---- GUESS NUMBER ----
let secretNum = Math.floor(Math.random() * 10) + 1;
function checkGuess() {
  const user = parseInt(document.getElementById("guessInput").value);
  const msg = document.getElementById("guessMsg");

  if (isNaN(user)) {
    msg.textContent = "Lagyan mo ng number!";
    return;
  }

  if (user === secretNum) {
    msg.textContent = "Tama! 🎉";
    secretNum = Math.floor(Math.random() * 10) + 1;
  } else {
    msg.textContent = "Mali, try ulit!";
  }
}

// ---- CALCULATOR ----
function appendToDisplay(val) {
  document.getElementById("display").value += val;
}
function clearDisplay() {
  document.getElementById("display").value = "";
}
function calculateResult() {
  const disp = document.getElementById("display");
  try {
    disp.value = eval(disp.value || "0");
  } catch {
    disp.value = "Error";
  }
}

// ---- ORASAN ----
function updateClock() {
  const now = new Date();
  const hour = now.getHours() % 12;
  const minute = now.getMinutes();
  const second = now.getSeconds();
  const hourDeg = (hour + minute / 60) * 30;
  const minuteDeg = (minute + second / 60) * 6;
  const secondDeg = second * 6;

  document.getElementById("hour").style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
  document.getElementById("minute").style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
  document.getElementById("second").style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
}
setInterval(updateClock, 1000);
updateClock();

// ---- MUSIC ----
function toggleMusicMenu() {
  const menu = document.getElementById("musicMenu");
  menu.classList.toggle("hidden");
}
function playSound(file) {
  const player = document.getElementById("audioPlayer");
  player.src = file;
  player.play();
}

// ---- GOOGLE SEARCH ----
function searchGoogle() {
  const query = document.getElementById("googleSearch").value;
  if (query.trim() !== "") {
    window.open("https://www.google.com/search?q=" + encodeURIComponent(query), "_blank");
  }
}

// ---- THEME SWITCHER (10th Feature) ----
function toggleTheme() {
  document.body.classList.toggle("light");
}