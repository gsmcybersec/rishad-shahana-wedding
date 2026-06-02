const opening = document.getElementById("opening");
const openBtn = document.getElementById("openBtn");
const music = document.getElementById("bgMusic");

openBtn.addEventListener("click", async () => {
  opening.classList.add("hide");

  try {
    await music.play();
  } catch (error) {
    console.log("Audio blocked until user interaction.");
  }

  setTimeout(() => {
    document.querySelectorAll(".hero .reveal").forEach(el => {
      el.classList.add("visible");
    });
  }, 250);
});

const weddingDate = new Date("July 11, 2026 10:00:00").getTime();

function pad(number) {
  return String(Math.max(0, number)).padStart(2, "0");
}

function updateCountdown() {
  const now = Date.now();
  const distance = weddingDate - now;

  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  const mins = Math.floor((distance % 3600000) / 60000);
  const secs = Math.floor((distance % 60000) / 1000);

  document.getElementById("days").textContent = pad(days);
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("mins").textContent = pad(mins);
  document.getElementById("secs").textContent = pad(secs);
}

setInterval(updateCountdown, 1000);
updateCountdown();

function handleRSVP(choice) {
  const message = document.getElementById("rsvpMessage");

  if (choice === "yes") {
    message.textContent = "🎉 Jazakallah Khair! We look forward to celebrating with you.";
  } else {
    message.textContent = "🤍 JazakAllah. May Allah bless you always.";
  }
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const canvas = document.getElementById("dustCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  particles = Array.from({ length: 45 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 2.4 + 1,
    speed: Math.random() * 0.55 + 0.22,
    drift: Math.random() * 0.46 - 0.23,
    alpha: Math.random() * 0.16 + 0.05,
    tone: Math.random()
  }));
}

function drawDust() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

    if (p.tone > 0.65) {
      ctx.fillStyle = `rgba(215, 181, 109, ${p.alpha})`;
    } else if (p.tone > 0.35) {
      ctx.fillStyle = `rgba(255, 79, 120, ${p.alpha})`;
    } else {
      ctx.fillStyle = `rgba(255, 247, 232, ${p.alpha})`;
    }

    ctx.fill();

    p.y += p.speed;
    p.x += p.drift + Math.sin(p.y * 0.01) * 0.18;

    if (p.y > canvas.height + 20) {
      p.y = -20;
      p.x = Math.random() * canvas.width;
    }
  });

  requestAnimationFrame(drawDust);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawDust();
