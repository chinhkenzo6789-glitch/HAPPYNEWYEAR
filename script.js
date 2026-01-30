let energy = 0;
let decayInterval;
let username = "";

const startBtn = document.getElementById("startBtn");
const nameBox = document.getElementById("nameBox");
const lixiBox = document.getElementById("lixiBox");

const openBtn = document.getElementById("openBtn");
const energyFill = document.getElementById("energyFill");

const lixiImg = document.getElementById("lixiImg");

const resultBox = document.getElementById("resultBox");
const rewardText = document.getElementById("rewardText");

const bgMusic = document.getElementById("bgMusic");
const fireSound = document.getElementById("fireSound");

/* AUTO PLAY MUSIC */
window.onload = () => {
  bgMusic.play().catch(() => {
    console.log("Autoplay bị chặn, sẽ phát sau click đầu tiên.");
  });
};

/* SEND TO GOOGLE SHEET */
function sendToSheet(type, value) {

  let formData = new FormData();
  formData.append("type", type);
  formData.append("name", username);
  formData.append("value", value);

  fetch(SHEET_API_URL, {
    method: "POST",
    body: formData
  })
  .then(() => console.log("✅ Sheet nhận OK"))
  .catch(err => console.log("❌ Sheet lỗi:", err));
}

/* START */
startBtn.onclick = () => {

  // ✅ Nhạc nền phát ngay sau khi nhập tên xong (click Start)
  bgMusic.play().catch(() => {
    console.log("Autoplay vẫn bị chặn.");
  });

  username = document.getElementById("username").value.trim();


  if (username === "") {
    alert("Bạn chưa nhập tên!");
    return;
  }

  sendToSheet("NAME", username);

  nameBox.classList.add("hidden");
  lixiBox.classList.remove("hidden");

  startDecay();
};

/* ENERGY SYSTEM */
function startDecay() {
  decayInterval = setInterval(() => {
    energy -= 5;
    if (energy < 0) energy = 0;
    updateEnergy();
  }, 400);
}

function updateEnergy() {
  energyFill.style.width = energy + "%";
}

/* SHAKE EFFECT */
function shakeLixi() {
  lixiImg.classList.add("shake");
  setTimeout(() => lixiImg.classList.remove("shake"), 300);
}

/* CLICK OPEN */
openBtn.onclick = () => {
  shakeLixi();

  energy += 5;
  if (energy > 100) energy = 100;
  updateEnergy();

  if (energy >= 100) {
    clearInterval(decayInterval);
    openLixi();
  }
};

/* RANDOM REWARD */
function randomReward() {
  let rand = Math.random() * 100;

  if (rand < 55)
    return "Chúc bạn năm mới mạnh khỏe, may mắn và luôn hạnh phúc, Mã Đáo Thành DEAL❤️";

  if (rand < 75)
    return "🎁 Bạn trúng 10.000đ";

  if (rand < 87)
    return "🎁 Bạn trúng 20.000đ";

  if (rand < 94)
    return "🎁 Bạn trúng 50.000đ";

  if (rand < 98)
    return "🎁 Bạn trúng 100.000đ";

  return "🎉 Jackpot 200.000đ!!!";
}


/* OPEN LÌ XÌ */
function openLixi() {
  lixiImg.src = "assets/lixiopen.png";

  let reward = randomReward();
  rewardText.innerText = reward;

  sendToSheet("REWARD", reward);

  lixiBox.classList.add("hidden");
  resultBox.classList.remove("hidden");

  launchFireworks();
  fireSound.play();
}

/* FIREWORK EFFECT */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function launchFireworks() {
  let particles = [];

  for (let i = 0; i < 250; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random - 0.5) * 12,
      alpha: 1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.015;

      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });

    particles = particles.filter((p) => p.alpha > 0);

    if (particles.length > 0) requestAnimationFrame(animate);
  }

  animate();
}
