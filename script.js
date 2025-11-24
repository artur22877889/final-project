let score = 0;
let record = localStorage.getItem("record") || 0;
document.getElementById("record").textContent = record;

const clickButton = document.getElementById("clickButton");
const scoreDisplay = document.getElementById("score");

const clickSound = document.getElementById("clickSound");
clickSound.volume = 0.5;

let clickPower = 1;
let autoClicks = 0;
let boostPerSec = 0;

let priceClick = 10;
let priceAuto = 100;
let priceBoost = 250;

document.getElementById("priceClick").textContent = priceClick;
document.getElementById("priceAuto").textContent = priceAuto;
document.getElementById("priceBoost").textContent = priceBoost;

clickButton.addEventListener("click", () => {
  clickSound.currentTime = 0;
  clickSound.play();

  addPoints(clickPower);
  animateButton();
  createFloatingText("+" + clickPower);
});

function addPoints(amount) {
  score += amount;
  scoreDisplay.textContent = score;

  if (score > record) {
    record = score;
    localStorage.setItem("record", record);
    document.getElementById("record").textContent = record;
  }
}

function animateButton() {
  clickButton.style.transform = "scale(0.9)";
  setTimeout(() => (clickButton.style.transform = "scale(1)"), 100);
}

function createFloatingText(text) {
  const rect = clickButton.getBoundingClientRect();
  const span = document.createElement("span");
  span.textContent = text;

  span.style.position = "absolute";
  span.style.left = rect.left + rect.width / 2 - 20 + "px";
  span.style.top = rect.top - 30 + "px";
  span.style.color = "#00e5ff";
  span.style.fontSize = "24px";
  span.style.textShadow = "0 0 10px #00e5ff";
  span.style.opacity = "1";
  span.style.transition = "1s";
  span.style.pointerEvents = "none";

  document.body.appendChild(span);

  setTimeout(() => {
    span.style.transform = "translateY(-50px)";
    span.style.opacity = "0";
  }, 50);

  setTimeout(() => span.remove(), 1100);
}

document.getElementById("upgClick").addEventListener("click", () => {
  if (score >= priceClick) {
    score -= priceClick;
    clickPower += 1;
    priceClick = Math.floor(priceClick * 1.5);
    document.getElementById("priceClick").textContent = priceClick;
    scoreDisplay.textContent = score;
  }
});

document.getElementById("upgAuto").addEventListener("click", () => {
  if (score >= priceAuto) {
    score -= priceAuto;
    autoClicks += 1;
    priceAuto = Math.floor(priceAuto * 1.8);
    document.getElementById("priceAuto").textContent = priceAuto;
    scoreDisplay.textContent = score;
  }
});

document.getElementById("upgBoost").addEventListener("click", () => {
  if (score >= priceBoost) {
    score -= priceBoost;
    boostPerSec += 3;
    priceBoost = Math.floor(priceBoost * 2);
    document.getElementById("priceBoost").textContent = priceBoost;
    scoreDisplay.textContent = score;
  }
});

setInterval(() => {
  const totalGain = autoClicks + boostPerSec;

  if (totalGain > 0) {
    addPoints(totalGain);
    createFloatingText("+" + totalGain);
  }
}, 1000);

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

bgMusic.volume = 0.1;
musicBtn.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play();
    musicBtn.textContent = "OFF";
  } else {
    bgMusic.pause();
    musicBtn.textContent = "ON";
  }
});
