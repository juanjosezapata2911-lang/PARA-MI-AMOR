/* ═══════════════════════════════════════════════════
   script.js — Para mi bailarina 💖
═══════════════════════════════════════════════════ */
"use strict";

/* ────────────────────────────────────────────
   1. CURSOR CORAZÓN
──────────────────────────────────────────── */
const cursorHeart = document.getElementById("cursor-heart");
if (window.matchMedia("(pointer:fine)").matches) {
  document.addEventListener("mousemove", e => {
    cursorHeart.style.left = e.clientX + "px";
    cursorHeart.style.top  = e.clientY + "px";
  });
  document.addEventListener("mouseleave", () => cursorHeart.style.opacity = "0");
  document.addEventListener("mouseenter", () => cursorHeart.style.opacity = "1");
} else {
  cursorHeart.style.display = "none";
  document.body.style.cursor = "auto";
}

/* ────────────────────────────────────────────
   2. CANVAS — LLUVIA DE CORAZONES / PÉTALOS
──────────────────────────────────────────── */
const canvas = document.getElementById("petals-canvas");
const ctx    = canvas.getContext("2d");
// Emojis que caen — puedes cambiar estos
const SYMBOLS = ["💖","🌸","💕","🩰","✨","💗","🌷","💜"];
let particles = [];

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function makeParticle(randomY = false) {
  return {
    x:       Math.random() * canvas.width,
    y:       randomY ? Math.random() * canvas.height : -30,
    size:    12 + Math.random() * 18,
    speedY:  0.6 + Math.random() * 1.2,
    speedX:  (Math.random() - 0.5) * 0.7,
    opacity: 0.4 + Math.random() * 0.5,
    symbol:  SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
    rot:     Math.random() * 360,
    rotS:    (Math.random() - 0.5) * 1.2,
  };
}

for (let i = 0; i < 25; i++) particles.push(makeParticle(true));

(function animLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.y += p.speedY; p.x += p.speedX; p.rot += p.rotS;
    ctx.save();
    ctx.globalAlpha = p.opacity;
    ctx.font = `${p.size}px serif`;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot * Math.PI / 180);
    ctx.fillText(p.symbol, 0, 0);
    ctx.restore();
    if (p.y > canvas.height + 30) particles[i] = makeParticle();
  });
  requestAnimationFrame(animLoop);
})();

/* ────────────────────────────────────────────
   3. CORAZONES FLOTANTES EN BIENVENIDA
──────────────────────────────────────────── */
(function buildWelcomeHearts() {
  const container = document.querySelector(".floating-hearts-bg");
  if (!container) return;
  const style = document.createElement("style");
  style.textContent = `
    @keyframes floatUp {
      0%   { opacity:0; transform:translateY(0) rotate(0deg); }
      10%  { opacity:1; }
      90%  { opacity:0.5; }
      100% { opacity:0; transform:translateY(-105vh) rotate(360deg); }
    }`;
  document.head.appendChild(style);

  for (let i = 0; i < 20; i++) {
    const h = document.createElement("span");
    h.textContent = ["💖","💕","🌸","✨","💗"][Math.floor(Math.random() * 5)];
    const size  = 16 + Math.random() * 26;
    const left  = Math.random() * 100;
    const delay = Math.random() * 7;
    const dur   = 5 + Math.random() * 7;
    h.style.cssText = `
      position:absolute; left:${left}%; bottom:-50px;
      font-size:${size}px; pointer-events:none;
      animation:floatUp ${dur}s ${delay}s linear infinite; opacity:0;`;
    container.appendChild(h);
  }
})();

/* ────────────────────────────────────────────
   4. ABRIR REGALO → mostrar main
──────────────────────────────────────────── */
const openGiftBtn   = document.getElementById("open-gift-btn");
const welcomeScreen = document.getElementById("welcome-screen");
const mainContent   = document.getElementById("main-content");

openGiftBtn.addEventListener("click", () => {
  welcomeScreen.style.transition = "opacity 0.7s ease, transform 0.7s ease";
  welcomeScreen.style.opacity    = "0";
  welcomeScreen.style.transform  = "scale(1.05)";
  setTimeout(() => {
    welcomeScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    requestAnimationFrame(() => {
      addRevealClasses();
      observeReveal();
      burstHearts(12);
    });
  }, 700);
});

/* ────────────────────────────────────────────
   5. NAV HAMBURGUESA
──────────────────────────────────────────── */
const navToggle = document.getElementById("nav-toggle");
const navLinks  = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Cierra el menú al tocar un enlace
navLinks.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* ────────────────────────────────────────────
   6. LIBRO — PÁGINAS + PUNTOS
──────────────────────────────────────────── */
const bookPages  = document.querySelectorAll(".book-page");
const prevBtn    = document.getElementById("prev-page");
const nextBtn    = document.getElementById("next-page");
const dotsWrap   = document.getElementById("book-dots");
const TOTAL_PAGES = bookPages.length;
let currentPage   = 0;

// Genera los puntos indicadores
for (let i = 0; i < TOTAL_PAGES; i++) {
  const dot = document.createElement("div");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.addEventListener("click", () => goToPage(i));
  dotsWrap.appendChild(dot);
}

function goToPage(index) {
  bookPages[currentPage].classList.remove("active-page");
  dotsWrap.children[currentPage].classList.remove("active");
  currentPage = index;
  bookPages[currentPage].classList.add("active-page");
  dotsWrap.children[currentPage].classList.add("active");
  prevBtn.disabled = currentPage === 0;
  nextBtn.disabled = currentPage === TOTAL_PAGES - 1;
}

prevBtn.addEventListener("click", () => { if (currentPage > 0) goToPage(currentPage - 1); });
nextBtn.addEventListener("click", () => { if (currentPage < TOTAL_PAGES - 1) goToPage(currentPage + 1); });

// Swipe táctil en el libro
const bookEl = document.getElementById("book");
let touchStartX = 0;
bookEl.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, {passive:true});
bookEl.addEventListener("touchend",   e => {
  const diff = touchStartX - e.changedTouches[0].screenX;
  if (diff >  40 && currentPage < TOTAL_PAGES - 1) goToPage(currentPage + 1);
  if (diff < -40 && currentPage > 0)               goToPage(currentPage - 1);
});

/* ────────────────────────────────────────────
   7. FRASES ESTRELLA — POPUP
──────────────────────────────────────────── */
const starCards     = document.querySelectorAll(".star-card");
const starPopup     = document.getElementById("star-popup");
const starPopupText = document.getElementById("star-popup-text");
const starPopupClose= document.getElementById("star-popup-close");

starCards.forEach(card => {
  card.addEventListener("click", () => {
    starPopupText.textContent = card.getAttribute("data-phrase");
    starPopup.classList.remove("hidden");
  });
});
starPopupClose.addEventListener("click", () => starPopup.classList.add("hidden"));
starPopup.addEventListener("click", e => { if (e.target === starPopup) starPopup.classList.add("hidden"); });

/* ────────────────────────────────────────────
   8. CARTA — SOBRE QUE SE ABRE
──────────────────────────────────────────── */
const envelope = document.getElementById("envelope");
const letter   = document.getElementById("letter");

envelope.addEventListener("click", () => {
  if (envelope.classList.contains("opened")) return;
  envelope.classList.add("opened");
  setTimeout(() => {
    letter.classList.add("visible");
    letter.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 550);
});

/* ────────────────────────────────────────────
   9. MINI JUEGO
──────────────────────────────────────────── */
const gameArea  = document.getElementById("game-area");
const gameWin   = document.getElementById("game-win");
const gameReset = document.getElementById("game-reset");

// Emojis señuelo — puedes cambiar la lista
const DECOYS   = ["💛","💙","💚","🤍","🖤","🧡","🤎","❤️","💔","💞","💝","🫀"];
const WIN_EMOJI = "💖";
const TOTAL     = 12;
let winIdx = -1;

function buildGame() {
  gameArea.innerHTML = "";
  gameWin.classList.add("hidden");
  winIdx = Math.floor(Math.random() * TOTAL);

  for (let i = 0; i < TOTAL; i++) {
    const btn = document.createElement("button");
    btn.className    = "heart-btn";
    btn.textContent  = (i === winIdx) ? WIN_EMOJI : DECOYS[Math.floor(Math.random() * DECOYS.length)];
    btn.dataset.win  = (i === winIdx) ? "true" : "false";
    btn.addEventListener("click", handleHeart);
    gameArea.appendChild(btn);
  }
}

function handleHeart(e) {
  const btn = e.currentTarget;
  if (btn.dataset.win === "true") {
    btn.classList.add("correct");
    setTimeout(() => {
      gameWin.classList.remove("hidden");
      burstHearts(14);
    }, 400);
  } else {
    btn.classList.add("wrong");
    setTimeout(() => btn.classList.remove("wrong"), 500);
    btn.textContent = DECOYS[Math.floor(Math.random() * DECOYS.length)];
  }
}
gameReset.addEventListener("click", buildGame);
buildGame();

/* ────────────────────────────────────────────
   10. GALERÍA — LIGHTBOX
──────────────────────────────────────────── */
const galleryItems    = document.querySelectorAll(".gallery-item");
const lightbox        = document.getElementById("lightbox");
const lightboxImg     = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose   = document.getElementById("lightbox-close");

galleryItems.forEach(item => {
  item.addEventListener("click", () => {
    lightboxImg.src          = item.querySelector("img").src;
    lightboxImg.alt          = item.querySelector("img").alt;
    lightboxCaption.textContent = item.dataset.caption;
    lightbox.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  });
});
function closeLightbox() {
  lightbox.classList.add("hidden");
  document.body.style.overflow = "";
}
lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

/* ────────────────────────────────────────────
   11. FINAL — BOTÓN SECRETO
──────────────────────────────────────────── */
const finalBtn    = document.getElementById("final-btn");
const finalAnswer = document.getElementById("final-answer");

finalBtn.addEventListener("click", () => {
  finalAnswer.classList.remove("hidden");
  finalBtn.style.display = "none";
  for (let i = 0; i < 4; i++) setTimeout(() => burstHearts(10), i * 350);
});

/* ────────────────────────────────────────────
   12. MÚSICA
──────────────────────────────────────────── */
const musicBtn = document.getElementById("music-btn");
const bgMusic  = document.getElementById("bg-music");
let musicOn = false;

musicBtn.addEventListener("click", () => {
  if (musicOn) {
    bgMusic.pause();
    musicBtn.textContent = "🎵";
  } else {
    bgMusic.play().catch(() => {});
    musicBtn.textContent = "🔇";
  }
  musicOn = !musicOn;
});

/* ────────────────────────────────────────────
   13. SCROLL REVEAL
──────────────────────────────────────────── */
const revealObs = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); revealObs.unobserve(e.target); }
  }),
  { threshold: 0.1 }
);

function addRevealClasses() {
  const sel = [
    ".section-header", ".book-container",
    ".stars-grid", ".star-card",
    ".envelope-wrapper",
    ".game-area",
    ".gallery-item",
    ".final-inner"
  ].join(", ");
  document.querySelectorAll(sel).forEach(el => el.classList.add("reveal"));
}

function observeReveal() {
  document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));
}

/* ────────────────────────────────────────────
   14. EXPLOSIÓN DE CORAZONES (celebración)
──────────────────────────────────────────── */
function burstHearts(count = 10) {
  if (!document.getElementById("burst-kf")) {
    const s = document.createElement("style");
    s.id = "burst-kf";
    s.textContent = `
      @keyframes burstFade {
        0%   { opacity:1; transform:translateY(0) scale(1) rotate(0deg); }
        100% { opacity:0; transform:translateY(-90px) scale(1.6) rotate(30deg); }
      }`;
    document.head.appendChild(s);
  }
  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.textContent = ["💖","💕","🌸","✨","💗"][Math.floor(Math.random() * 5)];
    el.style.cssText = `
      position:fixed; pointer-events:none; z-index:9998;
      left:${15 + Math.random() * 70}%;
      top:${5 + Math.random() * 50}%;
      font-size:${18 + Math.random() * 22}px;
      animation:burstFade 1.4s ease forwards;
      animation-delay:${Math.random() * 0.3}s;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1800);
  }
}

/* ────────────────────────────────────────────
   15. MARCA ENLACE ACTIVO EN NAV AL SCROLL
──────────────────────────────────────────── */
const allNavLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let active = "";
  document.querySelectorAll("main section[id]").forEach(sec => {
    if (sec.getBoundingClientRect().top <= 80) active = sec.id;
  });
  allNavLinks.forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === `#${active}`);
  });
}, { passive: true });

console.log("💖 Hecho con amor — Para mi bailarina 💖");