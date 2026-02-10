const canvas = document.getElementById("hero");
const ctx = canvas.getContext("2d");

/* ===== RESIZE ===== */
function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

/* ===== LOAD FRAMES ===== */
const frameCount = 240;
const images = [];
let loaded = 0;

function framePath(i) {
  return `frames/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
}

for (let i = 1; i <= frameCount; i++) {
  const img = new Image();
  img.src = framePath(i);
  img.onload = () => {
    loaded++;
    if (loaded === 1) {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
  };
  images.push(img);
}

/* ===== ELEMENTS ===== */
const scrollSection = document.querySelector(".scroll-section");
const heroText = document.querySelector(".hero-text");
const overlayTexts = document.querySelectorAll(".overlay-text");

/* ===== SCROLL ===== */
window.addEventListener("scroll", () => {
  if (!loaded) return;

  const rect = scrollSection.getBoundingClientRect();
  let progress =
    -rect.top / (scrollSection.offsetHeight - window.innerHeight);

  progress = Math.min(1, Math.max(0, progress));

  /* ----- FRAME DRAW ----- */
  const frameIndex =
    progress === 1
      ? frameCount - 1
      : Math.floor(progress * (frameCount - 1));

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(images[frameIndex], 0, 0, canvas.width, canvas.height);

  /* ----- HERO TEXT (early fade) ----- */
  heroText.style.opacity = 1 - progress * 1.4;

  /* ----- MID-ANIMATION TEXT ----- */
  const startFade = 0.45;
  const endFade = 0.7;

  let overlayOpacity = 0;

  if (progress >= startFade && progress < 1) {
    overlayOpacity = Math.min(
      1,
      (progress - startFade) / (endFade - startFade)
    );
  }

  /* IMPORTANT: hide text at end */
  if (progress === 1) {
    overlayOpacity = 0;
  }

  overlayTexts.forEach(el => {
    el.style.opacity = overlayOpacity;
  });
});
