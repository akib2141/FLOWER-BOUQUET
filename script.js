const scene = document.querySelector(".scene");
const bouquet = document.querySelector("#bouquet");
const heartLayer = document.querySelector(".floating-hearts");
const petalLayer = document.querySelector(".petal-drift");
const button = document.querySelector("#bloomButton");

function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = Math.random() > .5 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 22}px`;
  heart.style.setProperty("--duration", `${6 + Math.random() * 5}s`);
  heartLayer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
}

function makePetal() {
  const petal = document.createElement("span");
  petal.className = "drifting-petal";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.setProperty("--duration", `${8 + Math.random() * 7}s`);
  petal.style.setProperty("--drift", `${-100 + Math.random() * 200}px`);
  petal.style.animationDelay = `${Math.random() * 2}s`;
  petalLayer.appendChild(petal);
  petal.addEventListener("animationend", () => petal.remove(), { once: true });
}

let heartTimer = setInterval(makeHeart, 850);
let petalTimer = setInterval(makePetal, 550);
for (let i = 0; i < 12; i++) {
  setTimeout(makeHeart, i * 180);
  setTimeout(makePetal, i * 140);
}

button.addEventListener("click", () => {
  scene.classList.remove("replay");
  // Restart the entrance animations without reloading the page.
  void bouquet.offsetWidth;
  scene.classList.add("replay");
  for (let i = 0; i < 14; i++) {
    setTimeout(makeHeart, i * 100);
    setTimeout(makePetal, i * 80);
  }
  window.setTimeout(() => scene.classList.remove("replay"), 2600);
});

// Keep the decorative particle field light on smaller devices.
if (window.matchMedia("(max-width: 560px)").matches) {
  clearInterval(heartTimer);
  clearInterval(petalTimer);
  heartTimer = setInterval(makeHeart, 1250);
  petalTimer = setInterval(makePetal, 850);
}