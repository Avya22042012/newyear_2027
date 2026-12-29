"use strict";

/* =========================================
   OUR ETERNAL LOVE — MAIN SETTINGS
========================================= */

const LOVE_PASSWORD = "shritya";
const TOTAL_PHOTOS = 33;

let currentPhoto = 1;
let slideshowInterval = null;
let letterUnlocked = false;

/* =========================================
   PHOTO GALLERY
========================================= */

const mainPhoto = document.getElementById("mainPhoto");
const photoNumber = document.getElementById("photoNumber");
const photoCaption = document.getElementById("photoCaption");
const progressFill = document.getElementById("progressFill");
const slideshowButton = document.getElementById("slideshowButton");

const captions = [
  "A moment close to my heart",
  "One of my favourite memories",
  "A little moment of happiness",
  "A memory worth keeping forever",
  "The smile I never want to forget",
  "Just another beautiful memory"
];

function showPhoto(number) {
  currentPhoto = number;

  if (currentPhoto > TOTAL_PHOTOS) currentPhoto = 1;
  if (currentPhoto < 1) currentPhoto = TOTAL_PHOTOS;

  const imagePath = `photo${currentPhoto}.jpg`;

  mainPhoto.classList.add("changing");

  const newImage = new Image();

  newImage.onload = () => {
    mainPhoto.src = imagePath;
    mainPhoto.alt = `Our memory ${currentPhoto}`;
    mainPhoto.classList.remove("changing");
  };

  newImage.onerror = () => {
    mainPhoto.classList.remove("changing");
    photoCaption.textContent = `Please check photo${currentPhoto}.jpg`;
  };

  newImage.src = imagePath;

  photoNumber.textContent =
    `${String(currentPhoto).padStart(2, "0")} / ${TOTAL_PHOTOS}`;

  photoCaption.textContent =
    captions[(currentPhoto - 1) % captions.length];

  progressFill.style.width =
    `${(currentPhoto / TOTAL_PHOTOS) * 100}%`;
}

document.getElementById("nextPhoto").addEventListener("click", () => {
  showPhoto(currentPhoto + 1);
});

document.getElementById("previousPhoto").addEventListener("click", () => {
  showPhoto(currentPhoto - 1);
});

function stopSlideshow() {
  if (slideshowInterval) {
    clearInterval(slideshowInterval);
    slideshowInterval = null;
  }

  slideshowButton.textContent = "▶ Start Slideshow";
}

slideshowButton.addEventListener("click", () => {
  if (slideshowInterval) {
    stopSlideshow();
    return;
  }

  slideshowButton.textContent = "Ⅱ Pause Slideshow";

  slideshowInterval = setInterval(() => {
    showPhoto(currentPhoto + 1);
  }, 3000);
});

showPhoto(1);

/* =========================================
   PASSWORD PROTECTED LOVE LETTER
========================================= */

const openPassword = document.getElementById("openPassword");
const passwordBox = document.getElementById("passwordBox");
const lovePasswordInput = document.getElementById("lovePasswordInput");
const passwordError = document.getElementById("passwordError");
const unlockButton = document.getElementById("unlockButton");
const loveLetter = document.getElementById("loveLetter");
const alreadyOpenPopup = document.getElementById("alreadyOpenPopup");
const closePopup = document.getElementById("closePopup");

openPassword.addEventListener("click", () => {
  if (letterUnlocked) {
    alreadyOpenPopup.hidden = false;
    return;
  }

  passwordBox.hidden = false;
  lovePasswordInput.focus();
  openPassword.textContent = "Enter Our Love Code ♡";
});

function unlockLoveLetter() {
  const enteredPassword = lovePasswordInput.value;

  if (enteredPassword === LOVE_PASSWORD) {
    letterUnlocked = true;

    passwordError.textContent = "";
    passwordBox.hidden = true;
    openPassword.hidden = true;

    loveLetter.hidden = false;

    setTimeout(() => {
      loveLetter.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 150);

    launchFireworks(90);
  } else {
    passwordError.textContent =
      "That isn't our special code. Try again, my love. ♡";

    lovePasswordInput.value = "";
    lovePasswordInput.focus();
  }
}

unlockButton.addEventListener("click", unlockLoveLetter);

lovePasswordInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    unlockLoveLetter();
  }
});

closePopup.addEventListener("click", () => {
  alreadyOpenPopup.hidden = true;
});

alreadyOpenPopup.addEventListener("click", (event) => {
  if (event.target === alreadyOpenPopup) {
    alreadyOpenPopup.hidden = true;
  }
});

/* =========================================
   BACKGROUND STARS
========================================= */

function createStars() {
  const layer = document.getElementById("starLayer");
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty(
      "--duration",
      `${2 + Math.random() * 5}s`
    );

    star.style.opacity = Math.random();

    fragment.appendChild(star);
  }

  layer.appendChild(fragment);
}

/* =========================================
   MAGICAL FIREFLIES
========================================= */

function createFireflies() {
  const layer = document.getElementById("fireflyLayer");
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < 24; i++) {
    const fly = document.createElement("span");

    fly.className = "firefly";
    fly.style.left = `${Math.random() * 100}%`;
    fly.style.top = `${Math.random() * 100}%`;

    fly.style.setProperty(
      "--duration",
      `${3 + Math.random() * 6}s`
    );

    fly.style.setProperty(
      "--move-x",
      `${Math.random() * 100 - 50}px`
    );

    fly.style.setProperty(
      "--move-y",
      `${Math.random() * 100 - 50}px`
    );

    fragment.appendChild(fly);
  }

  layer.appendChild(fragment);
}

/* =========================================
   FLOWERS AND FALLING PETALS
========================================= */

function createPetals() {
  const layer = document.getElementById("petalLayer");
  const flowers = [
    "🌹", "🌸", "🌺", "🌷",
    "💮", "🪷", "🌼", "✿"
  ];

  // Decorative flowers spread throughout the background.
  for (let i = 0; i < 30; i++) {
    const flower = document.createElement("span");

    flower.className = "garden-flower";
    flower.textContent =
      flowers[Math.floor(Math.random() * flowers.length)];

    flower.style.left = `${Math.random() * 96}%`;
    flower.style.top = `${Math.random() * 95}%`;

    flower.style.setProperty(
      "--flower-size",
      `${16 + Math.random() * 30}px`
    );

    flower.style.setProperty(
      "--flower-duration",
      `${4 + Math.random() * 6}s`
    );

    flower.style.opacity = `${0.25 + Math.random() * 0.55}`;

    layer.appendChild(flower);
  }

  // Falling rose petals.
  for (let i = 0; i < 15; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = Math.random() > 0.5 ? "✿" : "❀";

    petal.style.left = `${Math.random() * 100}%`;

    petal.style.setProperty(
      "--fall-duration",
      `${12 + Math.random() * 18}s`
    );

    petal.style.setProperty(
      "--drift",
      `${Math.random() * 180 - 90}px`
    );

    petal.style.animationDelay = `${Math.random() * -25}s`;
    petal.style.fontSize = `${12 + Math.random() * 12}px`;

    layer.appendChild(petal);
  }
}

/* =========================================
   FLOATING HEARTS
========================================= */

function createFloatingHearts() {
  const layer = document.getElementById("hearts-container");

  const heartSymbols = ["♡", "♥", "❤"];

  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent =
      heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = `${Math.random() * 100}%`;

    heart.style.setProperty(
      "--duration",
      `${12 + Math.random() * 15}s`
    );

    heart.style.animationDelay = `${Math.random() * -20}s`;
    heart.style.fontSize = `${12 + Math.random() * 20}px`;

    layer.appendChild(heart);
  }
}

/* =========================================
   FIREWORKS EFFECT
========================================= */

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let animationRunning = false;

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;

  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

class FireworkParticle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;

    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5 + 1;

    this.velocityX = Math.cos(angle) * speed;
    this.velocityY = Math.sin(angle) * speed;

    this.alpha = 1;
    this.decay = Math.random() * 0.018 + 0.012;
    this.radius = Math.random() * 2.5 + 1;
    this.color = color;
  }

  update() {
    this.x += this.velocityX;
    this.y += this.velocityY;

    this.velocityX *= 0.985;
    this.velocityY *= 0.985;
    this.velocityY += 0.035;

    this.alpha -= this.decay;
  }

  draw() {
    ctx.save();
    ctx.globalAlpha = Math.max(this.alpha, 0);
    ctx.beginPath();

    ctx.arc(
      this.x,
      this.y,
      this.radius,
      0,
      Math.PI * 2
    );

    ctx.fillStyle = this.color;
    ctx.shadowBlur = 12;
    ctx.shadowColor = this.color;
    ctx.fill();

    ctx.restore();
  }
}

function createFirework(x, y) {
  const colors = [
    "#ff9fc5",
    "#ffd6a0",
    "#ffffff",
    "#ff6fae",
    "#e6b5ff"
  ];

  const color = colors[
    Math.floor(Math.random() * colors.length)
  ];

  for (let i = 0; i < 65; i++) {
    particles.push(
      new FireworkParticle(x, y, color)
    );
  }
}

function animateFireworks() {
  if (!animationRunning && particles.length === 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    return;
  }

  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles = particles.filter(particle => particle.alpha > 0);

  for (const particle of particles) {
    particle.update();
    particle.draw();
  }

  requestAnimationFrame(animateFireworks);
}

function launchFireworks(amount = 5) {
  animationRunning = true;

  for (let i = 0; i < amount; i++) {
    setTimeout(() => {
      createFirework(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.65
      );
    }, i * 180);
  }

  if (particles.length === 0) {
    animateFireworks();
  }

  setTimeout(() => {
    animationRunning = false;
  }, amount * 180 + 2500);
}

/* =========================================
   FINAL SURPRISE
========================================= */

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", () => {
  surpriseMessage.hidden = false;

  surpriseButton.textContent = "A Wish Made With Love ❤️";

  launchFireworks(18);

  surpriseMessage.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
});

/* =========================================
   START BACKGROUND EFFECTS
========================================= */

createStars();
createFireflies();
createPetals();
createFloatingHearts();

/* Small welcome fireworks */
setTimeout(() => {
  launchFireworks(5);
}, 1000);

/* =========================================
   WHOLE WEBSITE PASSWORD PROTECTION
========================================= */

const SITE_PASSWORD = "143";

const sitePasswordLock = document.getElementById("sitePasswordLock");
const sitePasswordForm = document.getElementById("sitePasswordForm");
const sitePasswordInput = document.getElementById("sitePasswordInput");
const sitePasswordError = document.getElementById("sitePasswordError");

document.body.style.overflow = "hidden";

sitePasswordForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const enteredPassword = sitePasswordInput.value;

  if (enteredPassword === SITE_PASSWORD) {
    sitePasswordError.textContent = "";
    sitePasswordLock.style.transition = "opacity .5s ease";
    sitePasswordLock.style.opacity = "0";

    setTimeout(() => {
      sitePasswordLock.style.display = "none";
      document.body.style.overflow = "";

      const newYearPopup = document.getElementById("newYearPopup");

      if (newYearPopup) {
        newYearPopup.style.display = "flex";

        requestAnimationFrame(() => {
          newYearPopup.classList.add("show");
        });
      }
    }, 500);

  } else {
    sitePasswordError.textContent =
      "Wrong password! Please try again, my love. ♡";
    sitePasswordInput.value = "";
    sitePasswordInput.focus();
  }
});

/* =========================================
   CLOSE NEW YEAR POPUP
========================================= */

function setupNewYearPopup() {
  const closeNewYearPopup = document.getElementById("closeNewYearPopup");

  if (closeNewYearPopup) {
    closeNewYearPopup.addEventListener("click", () => {
      const popup = document.getElementById("newYearPopup");

      if (!popup) return;

      popup.classList.remove("show");

      setTimeout(() => {
        popup.style.display = "none";
      }, 500);
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupNewYearPopup);
} else {
  setupNewYearPopup();
}
