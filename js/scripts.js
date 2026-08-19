const overlay = document.getElementById("loader-overlay");
setTimeout(() => overlay.classList.add("hidden"), 1600);

const heartsLayer = document.getElementById("hearts");
const emojis = ["💖", "💕", "💗", "💓", "🌹", "💘", "❤️"];

function spawnFloatingHeart() {
  const el = document.createElement("div");
  el.className = "heart";
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.fontSize = 14 + Math.random() * 26 + "px";
  el.style.animationDuration = 6 + Math.random() * 8 + "s";
  heartsLayer.appendChild(el);
  setTimeout(() => el.remove(), 16000);
}

setInterval(spawnFloatingHeart, 400);
for (let i = 0; i < 8; i++) setTimeout(spawnFloatingHeart, i * 300);

const screens = document.querySelectorAll(".screen");

function goTo(screenId) {
  screens.forEach(s => s.classList.remove("active"));
  document.getElementById(screenId).classList.add("active");
}

const envelope = document.getElementById("envelope");
const btnQuestion = document.getElementById("btn-question");

document.getElementById("btn-open").addEventListener("click", () => {
  goTo("letter");
  setTimeout(() => envelope.classList.add("open"), 300);
  setTimeout(() => btnQuestion.classList.remove("hidden"), 2500);
});

btnQuestion.addEventListener("click", () => goTo("question"));

const btnYes = document.getElementById("btn-yes");
const btnNo = document.getElementById("btn-no");
const noMessage = document.getElementById("no-message");
let noCount = 0;

function runAway() {
  noCount++;
  const x = Math.random() * (window.innerWidth - 140);
  const y = Math.random() * (window.innerHeight - 60);
  btnNo.style.position = "fixed";
  btnNo.style.left = Math.max(0, x) + "px";
  btnNo.style.top = Math.max(0, y) + "px";
  btnNo.style.zIndex = "50";
  btnYes.style.transform = "scale(" + (1 + Math.random() * 0.5) + ")";
  if (noCount === 1) {
    noMessage.classList.remove("hidden");
  } else if (noCount === 3) {
    btnNo.textContent = "Sûre ? 😢";
  } else if (noCount === 6) {
    btnNo.textContent = "Réessaie si tu peux 😜";
  }
}

btnNo.addEventListener("mouseover", runAway);
btnNo.addEventListener("click", runAway);
btnNo.addEventListener("touchstart", runAway);

btnYes.addEventListener("click", () => {
  goTo("victory");
  heartExplosion();
});

function heartExplosion() {
  for (let i = 0; i < 45; i++) {
    setTimeout(spawnBurstHeart, i * 35);
  }
}

function spawnBurstHeart() {
  const el = document.createElement("div");
  el.className = "burst";
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left = window.innerWidth / 2 + "px";
  el.style.top = window.innerHeight / 2 + "px";
  const angle = Math.random() * Math.PI * 2;
  const dist = 120 + Math.random() * 380;
  el.style.setProperty("--dx", Math.cos(angle) * dist + "px");
  el.style.setProperty("--dy", Math.sin(angle) * dist + "px");
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1700);
}
