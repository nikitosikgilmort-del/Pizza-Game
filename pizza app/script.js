// ================== СОСТОЯНИЕ ==================
let pizzas = 0;
let pizzasPerClick = 1;
let pizzasPerSecond = 0;

let workers = 0;
let workerCost = 50;

let totalClicks = 0;
let totalPizzas = 0;
let region = 1;

// античит
let lastClickTime = 0;

// ================== ЭЛЕМЕНТЫ ==================
const pizzaEl = document.getElementById("pizza");
const pizzasEl = document.getElementById("pizzas");
const ppsEl = document.getElementById("pps");

const clickBtn = document.getElementById("clickBtn");
const workerBtn = document.getElementById("workerBtn");
const upgradeBtn = document.getElementById("upgradeBtn");
const regionBtn = document.getElementById("regionBtn");

const regionEl = document.getElementById("region");
const totalClicksEl = document.getElementById("totalClicks");
const totalPizzasEl = document.getElementById("totalPizzas");

const soundBtn = document.getElementById("soundToggle");

// ================== ЗВУК ==================
const music = new Audio("sounds/music.mp3");
music.loop = true;
music.volume = 0.4;

const clickSound = new Audio("sounds/click.mp3");
clickSound.volume = 0.6;

let soundOn = JSON.parse(localStorage.getItem("soundOn"));
if (soundOn === null) soundOn = true;
updateSoundIcon();

if (soundOn) {
  music.play().catch(() => {});
}

soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  localStorage.setItem("soundOn", soundOn);

  if (soundOn) music.play();
  else music.pause();

  updateSoundIcon();
});

function updateSoundIcon() {
  soundBtn.innerText = soundOn ? "🔊" : "🔇";
}

// ================== ЗАГРУЗКА ==================
load();
updateUI();
updateWorkerButton();

// ================== КЛИК ==================
pizzaEl.addEventListener("click", clickPizza);
clickBtn.addEventListener("click", clickPizza);

function clickPizza() {
  const now = Date.now();

  // античит: не чаще 10 кликов в сек
  if (now - lastClickTime < 100) return;
  lastClickTime = now;

  pizzas += pizzasPerClick;
  totalClicks++;
  totalPizzas += pizzasPerClick;

  if (soundOn) {
    clickSound.currentTime = 0;
    clickSound.play();
  }

  updateUI();
  save();
}

// ================== РАБОТНИКИ ==================
workerBtn.addEventListener("click", () => {
  if (pizzas >= workerCost) {
    pizzas -= workerCost;
    workers++;
    pizzasPerSecond += 1;

    workerCost = Math.floor(workerCost * 1.5);
    updateWorkerButton();

    updateUI();
    save();
  }
});

function updateWorkerButton() {
  workerBtn.innerText = `👨‍🍳 Работник (${workerCost})`;
}

// ================== АПГРЕЙД ==================
upgradeBtn.addEventListener("click", () => {
  if (pizzas >= 500 && !upgradeBtn.disabled) {
    pizzas -= 500;
    pizzasPerClick *= 2;
    upgradeBtn.disabled = true;
    upgradeBtn.innerText = "✅ Куплено";
    updateUI();
    save();
  }
});

// ================== РЕГИОН ==================
regionBtn.addEventListener("click", () => {
  if (pizzas >= 1000) {
    pizzas -= 1000;
    region++;
    updateUI();
    save();
  }
});

// ================== ДОХОД В СЕК ==================
setInterval(() => {
  pizzas += pizzasPerSecond;
  totalPizzas += pizzasPerSecond;
  updateUI();
  save();
}, 1000);

// ================== UI ==================
function updateUI() {
  pizzasEl.innerText = Math.floor(pizzas);
  ppsEl.innerText = pizzasPerSecond;
  regionEl.innerText = region;
  totalClicksEl.innerText = totalClicks;
  totalPizzasEl.innerText = totalPizzas;
}

// ================== СОХРАНЕНИЕ ==================
function save() {
  localStorage.setItem("pizzaSave", JSON.stringify({
    pizzas,
    pizzasPerClick,
    pizzasPerSecond,
    workers,
    workerCost,
    totalClicks,
    totalPizzas,
    region
  }));
}

// ================== ЗАГРУЗКА ==================
function load() {
  const data = JSON.parse(localStorage.getItem("pizzaSave"));
  if (!data) return;

  pizzas = data.pizzas || 0;
  pizzasPerClick = data.pizzasPerClick || 1;
  pizzasPerSecond = data.pizzasPerSecond || 0;

  workers = data.workers || 0;
  workerCost = data.workerCost || 50;

  totalClicks = data.totalClicks || 0;
  totalPizzas = data.totalPizzas || 0;
  region = data.region || 1;

  if (pizzasPerClick > 1) {
    upgradeBtn.disabled = true;
    upgradeBtn.innerText = "✅ Куплено";
  }
}
