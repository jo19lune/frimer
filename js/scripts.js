const overlay = document.getElementById("loader-overlay");
setTimeout(() => overlay.classList.add("hidden"), 3200);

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

const taunts = [
  "T'es sûre ? 😢",
  "Réfléchis bien... 🤔",
  "Mais non ! 🤭",
  "Impossible ! 😜",
  "Abandonne, tu vas dire oui 😏",
  "Toujours pas ? 💅",
  "C'est le destin, accepte-le ✨"
];

let noCount = 0;
let base = null;
let cur = null;

function celebrate() {
  goTo("victory");
  heartExplosion();
}

function flee() {
  if (navigator.vibrate) navigator.vibrate(30);
  noCount++;

  if (!base) {
    const r = btnNo.getBoundingClientRect();
    base = { x: r.left, y: r.top };
    btnNo.style.position = "fixed";
    btnNo.style.left = base.x + "px";
    btnNo.style.top = base.y + "px";
    btnNo.style.margin = "0";
    btnNo.classList.add("fleeing");
    cur = { x: base.x, y: base.y };
  }

  const pad = 20;
  const maxX = Math.max(pad, window.innerWidth - btnNo.offsetWidth - pad);
  const maxY = Math.max(pad, window.innerHeight - btnNo.offsetHeight - pad);
  let nx, ny, tries = 0;
  do {
    nx = pad + Math.random() * (maxX - pad);
    ny = pad + Math.random() * (maxY - pad);
    tries++;
  } while (Math.hypot(nx - cur.x, ny - cur.y) < 140 && tries < 10);

  cur = { x: nx, y: ny };
  btnNo.style.transform = `translate(${nx - base.x}px, ${ny - base.y}px)`;

  btnYes.classList.add("grown");
  btnYes.style.transform = `scale(${Math.min(1 + noCount * 0.15, 2.1)})`;

  if (noCount <= taunts.length) {
    noMessage.classList.remove("hidden");
    noMessage.textContent = taunts[noCount - 1];
  }

  if (noCount >= 8) {
    btnNo.style.animation = "none";
    btnNo.classList.add("btn-love");
    btnNo.textContent = "OUI aussi 💖";
    const node = btnNo.cloneNode(true);
    btnNo.parentNode.replaceChild(node, btnNo);
    node.addEventListener("click", celebrate);
  }
}

const touchMode = "ontouchstart" in window || navigator.maxTouchPoints > 0;

btnYes.addEventListener("click", celebrate);

if (touchMode) {
  btnNo.addEventListener("touchstart", e => {
    e.preventDefault();
    flee();
  }, { passive: false });
} else {
  btnNo.addEventListener("mouseover", flee);
  btnNo.addEventListener("click", flee);
}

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
