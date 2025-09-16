// ----- Fondo de estrellas -----
const starsCanvas = document.getElementById("stars");
const starsCtx = starsCanvas.getContext("2d");

starsCanvas.width = window.innerWidth;
starsCanvas.height = window.innerHeight;

const numStars = 150;
const stars = [];

for (let i = 0; i < numStars; i++) {
  stars.push({
    x: Math.random() * starsCanvas.width,
    y: Math.random() * starsCanvas.height,
    radius: Math.random() * 2,
    alpha: Math.random()
  });
}

function drawStars() {
  starsCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
  stars.forEach(star => {
    starsCtx.beginPath();
    starsCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    starsCtx.fillStyle = `rgba(255,255,255,${star.alpha})`;
    starsCtx.fill();

    // Parpadeo
    star.alpha += (Math.random() - 0.5) * 0.05;
    if (star.alpha < 0) star.alpha = 0;
    if (star.alpha > 1) star.alpha = 1;
  });
  requestAnimationFrame(drawStars);
}
drawStars();

// ----- Girasol floreciendo -----
const flowerCanvas = document.getElementById("sunflower");
const ctx = flowerCanvas.getContext("2d");

flowerCanvas.width = window.innerWidth;
flowerCanvas.height = window.innerHeight;

let petals = 10;
const maxPetals = 40; // cantidad de pétalos
let growing = true;

function drawSunflower() {
  ctx.clearRect(0, 0, flowerCanvas.width, flowerCanvas.height);

  const cx = flowerCanvas.width / 2;
  const cy = flowerCanvas.height / 2;

  // Tallo
  ctx.beginPath();
  ctx.strokeStyle = "#228B22";
  ctx.lineWidth = 10;
  ctx.moveTo(cx, cy + 200);
  ctx.lineTo(cx, cy + 40);
  ctx.stroke();

  // Centro del girasol
  ctx.beginPath();
  ctx.arc(cx, cy, 40, 0, Math.PI * 2);
  ctx.fillStyle = "#5b3b00";
  ctx.fill();

  // Pétalos animados
  for (let i = 0; i < petals; i++) {
    const angle = (i * (2 * Math.PI / maxPetals));
    const petalX = cx + Math.cos(angle) * 60;
    const petalY = cy + Math.sin(angle) * 60;

    ctx.beginPath();
    ctx.ellipse(petalX, petalY, 20, 50, angle, 0, Math.PI * 2);
    ctx.fillStyle = "#FFD700";
    ctx.fill();
  }

  // Animación de florecer
  if (growing && petals < maxPetals) {
    petals += 0.2;
  }
  requestAnimationFrame(drawSunflower);
}

drawSunflower();