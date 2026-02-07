const plans = [
  "🍕 Noche de pizza y pelis",
  "🌅 Sunset juntos",
  "🎮 Noche de videojuegos",
  "🍓 Picnic romántico",
  "🍴 Alex cocina la cena",
  "🎦 Cine juntos",
  "🍫 Postres caseros",
  "🍦 Helado griego",
  "☕ Café y charla",
  "🧩 Juegos de mesa"
];

let likedPlans = [];
let finalPlans = [];
let index = 0;

/* SCREENS */
const startScreen = document.getElementById("start-screen");
const swipeScreen = document.getElementById("swipe-screen");
const summaryScreen = document.getElementById("summary-screen");
const finalScreen = document.getElementById("final-screen");
const chosenScreen = document.getElementById("chosen-plans-screen");

/* ELEMENTS */
const startBtn = document.getElementById("start-btn");
const cardContainer = document.querySelector("#swipe-screen .card-container");
const summaryList = document.getElementById("summary-list");
const summaryBtn = document.getElementById("summary-btn");
const finalCard = document.getElementById("final-card");
const chosenList = document.getElementById("chosen-plans-list");

const leftIndicators = document.querySelectorAll(".indicator.left");
const rightIndicators = document.querySelectorAll(".indicator.right");

/* START */
startBtn.onclick = () => {
  startScreen.classList.remove("active");
  swipeScreen.classList.add("active");
  loadCard();
};

/* SWIPE PLANES */
function loadCard() {
  if (index >= plans.length) {
    swipeScreen.classList.remove("active");
    showSummary();
    return;
  }

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `<h2>${plans[index]}</h2>`;
  cardContainer.appendChild(card);

  addSwipe(card);
}

function addSwipe(card) {
  let startX = 0;

  card.addEventListener("touchstart", e => startX = e.touches[0].clientX);
  card.addEventListener("touchmove", e => {
    const moveX = e.touches[0].clientX - startX;
    card.style.transform = `translateX(${moveX}px) rotate(${moveX / 15}deg)`;
    toggleIndicators(moveX);
  });

  card.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX - startX;
    resetIndicators();

    if (endX > 100) likedPlans.push(plans[index]);
    if (Math.abs(endX) > 100) swipeOut(card, endX > 0 ? 500 : -500);
    else card.style.transform = "";
  });
}

function swipeOut(card, x) {
  card.style.transform = `translateX(${x}px)`;
  setTimeout(() => {
    card.remove();
    index++;
    loadCard();
  }, 300);
}

/* SUMMARY */
function showSummary() {
  summaryScreen.classList.add("active");

  likedPlans.forEach(plan => {
    const item = document.createElement("div");
    item.className = "summary-item";
    item.textContent = plan;

    item.onclick = () => {
      if (item.classList.contains("selected")) {
        item.classList.remove("selected");
        finalPlans = finalPlans.filter(p => p !== plan);
      } else if (finalPlans.length < 3) {
        item.classList.add("selected");
        finalPlans.push(plan);
      }
    };

    summaryList.appendChild(item);
  });
}

summaryBtn.onclick = () => {
  if (finalPlans.length === 3) {
    summaryScreen.classList.remove("active");
    finalScreen.classList.add("active");
    addFinalSwipe();
  } else {
    alert("Elige exactamente 3 planes 💘");
  }
};

/* FINAL SWIPE */
function addFinalSwipe() {
  let startX = 0;

  finalCard.addEventListener("touchstart", e => startX = e.touches[0].clientX);
  finalCard.addEventListener("touchmove", e => {
    const moveX = e.touches[0].clientX - startX;
    finalCard.style.transform = `translateX(${moveX}px) rotate(${moveX / 15}deg)`;
    toggleIndicators(moveX);
  });

  finalCard.addEventListener("touchend", e => {
    const endX = e.changedTouches[0].clientX - startX;
    resetIndicators();

    if (endX > 100) {
      finalCard.style.transform = "translateX(500px)";
      celebrate();
      setTimeout(showChosenPlans, 800);
    } else finalCard.style.transform = "";
  });
}

/* SHOW CHOSEN PLANS */
function showChosenPlans() {
  finalScreen.classList.remove("active");
  chosenScreen.classList.add("active");

  chosenList.innerHTML = "";
  finalPlans.forEach(plan => {
    const div = document.createElement("div");
    div.className = "chosen-plan-item";
    div.textContent = plan;
    chosenList.appendChild(div);
  });
}

/* INDICATORS */
function toggleIndicators(x) {
  rightIndicators.forEach(i => i.classList.toggle("active", x > 40));
  leftIndicators.forEach(i => i.classList.toggle("active", x < -40));
}

function resetIndicators() {
  rightIndicators.forEach(i => i.classList.remove("active"));
  leftIndicators.forEach(i => i.classList.remove("active"));
}

/* CELEBRATION */
function celebrate() {
  const emojis = ["🎈","🎉","⭐","💖","✨"];
  for (let i = 0; i < 50; i++) {
    const e = document.createElement("div");
    e.className = "emoji-fall";
    e.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    e.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(e);
    setTimeout(() => e.remove(), 4000);
  }
}
