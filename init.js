// ============================================================
//  ESTRELAS
// ============================================================
const stars = 400;
for (let i = 0; i < stars; i++) {
  let star = document.createElement("div");
  star.className = "stars";
  var xy = randomPosition();
  star.style.top = xy[0] + "px";
  star.style.left = xy[1] + "px";
  document.body.append(star);
}

function randomPosition() {
  var y = window.innerWidth;
  var x = window.innerHeight;
  var randomX = Math.floor(Math.random() * x);
  var randomY = Math.floor(Math.random() * y);
  return [randomX, randomY];
}

// ============================================================
//  MÚSICA
//  - MUSIC_START_DELAY é definido no <script> do HTML
//  - Padrão: 6 segundos (junto com o logo)
// ============================================================
const music = document.getElementById("bgMusic");
const startBtn = document.getElementById("start-experience");
const delay = typeof MUSIC_START_DELAY !== "undefined" ? MUSIC_START_DELAY : 6;

let experienceStarted = false;
let fadeTimer = null;

function beginExperience() {
  if (experienceStarted) return;
  experienceStarted = true;

  document.body.classList.remove("is-waiting");
  startBtn.hidden = true;

  music.volume = 0;
  music.currentTime = 0;

  music.play().then(() => {
    fadeTimer = setTimeout(() => {
      music.currentTime = 0;
      fadeIn(music, 1500);
    }, delay * 1000);
  }).catch((err) => {
    console.warn("O navegador bloqueou a música. Toque em iniciar novamente.", err);
    experienceStarted = false;
    document.body.classList.add("is-waiting");
    startBtn.hidden = false;
  });
}

// Fade in de volume
function fadeIn(audioEl, durationMs) {
  if (fadeTimer) {
    clearTimeout(fadeTimer);
    fadeTimer = null;
  }

  const steps = 30;
  const interval = durationMs / steps;
  let step = 0;
  const timer = setInterval(() => {
    step++;
    audioEl.volume = Math.min(step / steps, 1);
    if (step >= steps) clearInterval(timer);
  }, interval);
}

startBtn.addEventListener("click", beginExperience);
