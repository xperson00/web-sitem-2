document.addEventListener("DOMContentLoaded", function () {
  const btnEvet = document.getElementById("btn-evet");
  const btnHayir = document.getElementById("btn-hayir");
  const cevapAlani = document.getElementById("cevap-alani");
  const soruAlani = document.getElementById("soru-alani");
  const audio = document.getElementById("audio");
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");
  let fireworks = [];
  let stars = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resizeCanvas);

  function initStars() {
    stars = [];
    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        alpha: Math.random()
      });
    }
  }

  function createFirework() {
    let particles = [];
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height / 2;
    const color = `hsl(${Math.random() * 360}, 100%, 60%)`;

    for (let i = 0; i < 100; i++) {
      const angle = Math.random() * 2 * Math.PI;
      const speed = Math.random() * 5 + 2;
      particles.push({ x, y, angle, speed, radius: 2, life: 100, color });
    }
    fireworks.push(particles);
  }

  function drawScene() {
    ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, 2 * Math.PI);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
      ctx.fill();
    }

    for (let i = fireworks.length - 1; i >= 0; i--) {
      let f = fireworks[i];
      for (let p of f) {
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed;
        p.speed *= 0.95;
        p.life--;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      fireworks[i] = f.filter(p => p.life > 0);
      if (fireworks[i].length === 0) fireworks.splice(i, 1);
    }

    requestAnimationFrame(drawScene);
  }

  btnEvet.addEventListener("click", function () {
    soruAlani.classList.add("hidden");
    cevapAlani.classList.remove("hidden");
    document.body.classList.remove("default-bg");
    document.body.classList.add("fireworks-bg");
    canvas.classList.remove("hidden");
    audio.play();

    resizeCanvas();
    initStars();
    drawScene();
    setInterval(createFirework, 2000);
  });

  btnHayir.addEventListener("mouseenter", function () {
    const maxX = window.innerWidth - btnHayir.offsetWidth;
    const maxY = window.innerHeight - btnHayir.offsetHeight;
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    btnHayir.style.position = "absolute";
    btnHayir.style.left = `${randomX}px`;
    btnHayir.style.top = `${randomY}px`;
  });

  window.addEventListener("beforeunload", function (e) {
    const soruGorunur = !soruAlani.classList.contains("hidden");
    if (soruGorunur) {
      e.preventDefault();
      e.returnValue = "Kahve içmeden gidemezsin :)";
      return "Kahve içmeden gidemezsin :)";
    }
  });
});
