/* ==========================================================================
   Dari Kaito buat Aleena — Mobile-First Story App Logic
   ========================================================================== */

const tracks = [
  { src: "Virgoun.mp3", title: "Virgoun" },
  { src: "loveyou.mp3", title: "Love You" },
];

let currentTrack = 0;
const audio = new Audio(tracks[currentTrack].src);
audio.loop = true;
let isPlaying = false;
let currentSlide = 0;

const gateOverlay = document.getElementById("gateOverlay");
const openGateBtn = document.getElementById("openGateBtn");
const slides = Array.from(document.querySelectorAll(".slide"));
const bgImgs = Array.from(document.querySelectorAll(".bg-img"));
const segs = Array.from(document.querySelectorAll(".story-seg"));

const musicToggleBtn = document.getElementById("musicToggleBtn");
const musicIcon = document.getElementById("musicIcon");
const musicLabel = document.getElementById("musicLabel");
const musicNextBtn = document.getElementById("musicNextBtn");

const judulAkhir = document.getElementById("judulakhir");
const kalimatAkhir = document.getElementById("kalimatakhir");
const palingAkhir = document.getElementById("palingakhir");

// ==========================================================================
// Gate & Audio
// ==========================================================================
function updateMusicUI() {
  musicLabel.textContent = tracks[currentTrack].title;
  musicIcon.className = isPlaying ? "fas fa-pause" : "fas fa-play";
}

function playMusic() {
  audio.play().then(() => {
    isPlaying = true;
    updateMusicUI();
  }).catch(() => {
    isPlaying = false;
    updateMusicUI();
  });
}

openGateBtn.addEventListener("click", () => {
  gateOverlay.classList.add("hidden");
  playMusic();
  spawnBurst(0.5, 0.45, 30);
});

musicToggleBtn.addEventListener("click", () => {
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
    updateMusicUI();
  } else {
    playMusic();
  }
});

musicNextBtn.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % tracks.length;
  const wasPlaying = isPlaying;
  audio.src = tracks[currentTrack].src;
  audio.load();
  if (wasPlaying) {
    playMusic();
  } else {
    updateMusicUI();
  }
});

const letterPages = Array.from(document.querySelectorAll(".letter-page"));
const letterPrevBtn = document.getElementById("letterPrevBtn");
const letterNextBtn = document.getElementById("letterNextBtn");
const letterPager = document.getElementById("letterPager");
let currentLetterPage = 0;

function showLetterPage(pageIdx) {
  if (pageIdx < 0 || pageIdx >= letterPages.length) return;
  currentLetterPage = pageIdx;
  letterPages.forEach((p, i) => p.classList.toggle("active", i === pageIdx));
  if (letterPager) {
    letterPager.textContent = `${pageIdx + 1} / ${letterPages.length}`;
  }
  if (letterNextBtn) {
    letterNextBtn.textContent =
      pageIdx === letterPages.length - 1 ? "Lanjut ❤️" : "Berikutnya";
  }
}

if (letterPrevBtn) {
  letterPrevBtn.addEventListener("click", () => {
    if (currentLetterPage > 0) {
      showLetterPage(currentLetterPage - 1);
    } else {
      prevSlide();
    }
  });
}

if (letterNextBtn) {
  letterNextBtn.addEventListener("click", () => {
    if (currentLetterPage < letterPages.length - 1) {
      showLetterPage(currentLetterPage + 1);
    } else {
      nextSlide();
    }
  });
}

// ==========================================================================
// Slide Navigation + Mobile Touch Swipe
// ==========================================================================
function showSlide(index) {
  if (index < 0 || index >= slides.length) return;
  currentSlide = index;
  if (index === 2) {
    showLetterPage(0);
  }

  slides.forEach((s, i) => s.classList.toggle("active", i === index));
  bgImgs.forEach((bg, i) => bg.classList.toggle("active", i === index));
  segs.forEach((seg, i) => {
    seg.classList.toggle("done", i < index);
    seg.classList.toggle("active", i === index);
  });
}

window.nextSlide = function () {
  showSlide(currentSlide + 1);
};

window.prevSlide = function () {
  showSlide(currentSlide - 1);
};

// Swipe gesture for HP
let touchStartX = 0;
let touchStartY = 0;
const slidesContainer = document.querySelector(".slides-container");

slidesContainer.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchStartY = e.changedTouches[0].clientY;
}, { passive: true });

slidesContainer.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (dx < 0 && currentSlide < 3) {
      nextSlide();
    } else if (dx > 0 && currentSlide > 0 && currentSlide < 4) {
      prevSlide();
    }
  }
}, { passive: true });

// ==========================================================================
// Confession Answer & Discord Webhook Notification
// ==========================================================================
const DISCORD_WEBHOOK_URL = "https://discord.com/api/webhooks/1588113799053971487/cW9CrAdQ4YkEjxylrrTY3cBALdLGcb5n-VdrdUhlHCe9JWnE5d6yqjbG8WLFVkhhG5-e";
function kirimKeDiscord(jawaban) {
  if (!DISCORD_WEBHOOK_URL) return;
  fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: "Kaito & Aleena",
      content: `💌 **Jawaban dari Aleena:** ${jawaban}\n🕒 Waktu: ${new Date().toLocaleString("id-ID")}`,
    }),
  }).catch(() => { });
}

window.fungsimau = function () {
  kirimKeDiscord("Mau ❤️");
  judulAkhir.textContent = "Yeayyy";
  kalimatAkhir.innerHTML =
    "Makasii udah mau nerima<br>aku jadi pacar kamu, kamu ga bakalan nyesel kok";
  palingAkhir.textContent = "I Love You ❤️";
  showSlide(4);
  celebrate();
};

window.fungsigamau = function () {
  kirimKeDiscord("Gamau besok aja 🙈");
  judulAkhir.textContent = "Duh...";
  kalimatAkhir.innerHTML =
    "Aku gamau besok, hari ini aja yaaa! Okey makasih udah mau jadi pacar aku, kamu ga bakalan nyesel kok";
  palingAkhir.textContent = "I Love You ❤️";
  showSlide(4);
  celebrate();
};

window.kirimPeluk = function () {
  kirimKeDiscord("Peluk Kaito ❤️");
  celebrate();
  palingAkhir.textContent = "Happy New Year 2027, Sayang ❤️";
  const pelukBtn = document.getElementById("pelukBtn");
  if (pelukBtn) {
    pelukBtn.innerHTML = "<span>Peluk Terkirim 🥰</span>";
  }
};

window.ulangiCerita = function () {
  const pelukBtn = document.getElementById("pelukBtn");
  if (pelukBtn) {
    pelukBtn.innerHTML = "<span>Peluk Kaito ❤️</span>";
  }
  showSlide(0);
};

// ==========================================================================
// Ambient Particles & Heart Burst Canvas
// ==========================================================================
const canvas = document.getElementById("fx-canvas");
const ctx = canvas.getContext("2d");
let cw = 0;
let ch = 0;

function resizeCanvas() {
  const shell = document.querySelector(".app-shell");
  cw = canvas.width = shell.clientWidth;
  ch = canvas.height = shell.clientHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const motes = Array.from({ length: 22 }, () => ({
  x: Math.random() * cw,
  y: Math.random() * ch,
  r: Math.random() * 2 + 0.8,
  vy: -Math.random() * 0.45 - 0.15,
  vx: (Math.random() - 0.5) * 0.3,
  alpha: Math.random() * 0.4 + 0.15,
}));

const bursts = [];

function spawnBurst(nx, ny, count) {
  const colors = ["#e11d48", "#fb7185", "#fda4af", "#fff1f2"];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 5.5 + 2;
    bursts.push({
      x: cw * nx,
      y: ch * ny,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.5,
      size: Math.random() * 7 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      gravity: 0.13,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.12,
    });
  }
}

function celebrate() {
  spawnBurst(0.5, 0.42, 65);
  setTimeout(() => spawnBurst(0.25, 0.48, 35), 250);
  setTimeout(() => spawnBurst(0.75, 0.48, 35), 480);
}

function drawHeart(x, y, size, color, alpha, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size * 0.55;
  ctx.moveTo(0, s * 0.4);
  ctx.bezierCurveTo(-s, -s * 0.4, -s * 1.1, s * 0.7, 0, s * 1.3);
  ctx.bezierCurveTo(s * 1.1, s * 0.7, s, -s * 0.4, 0, s * 0.4);
  ctx.fill();
  ctx.restore();
}

function animate() {
  ctx.clearRect(0, 0, cw, ch);

  for (const m of motes) {
    m.x += m.vx;
    m.y += m.vy;
    if (m.y < -10) {
      m.y = ch + 10;
      m.x = Math.random() * cw;
    }
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(253, 164, 175, ${m.alpha})`;
    ctx.fill();
  }

  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    b.x += b.vx;
    b.y += b.vy;
    b.vy += b.gravity;
    b.rot += b.vRot;
    b.alpha -= 0.013;
    if (b.alpha <= 0) {
      bursts.splice(i, 1);
      continue;
    }
    drawHeart(b.x, b.y, b.size, b.color, b.alpha, b.rot);
  }

  requestAnimationFrame(animate);
}

animate();
updateMusicUI();
