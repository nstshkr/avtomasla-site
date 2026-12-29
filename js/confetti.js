document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("snow-toggle-btn");
    const canvas = document.getElementById("snow-canvas");
    const garlandWrap = document.querySelector(".garland-wrap");
    const garlandSvg = document.getElementById("garlandSvg");
    const garlandHost = document.getElementById("garlandBulbs");
  
    // ====== Гирлянда: координаты в % от высоты обёртки ======
    function buildGarland() {
      if (!garlandWrap || !garlandSvg || !garlandHost) return;
  
      const isMobile = window.innerWidth <= 768;
      const waves = isMobile ? 2 : 4;
      const W = 1200;
      const H = isMobile ? 50 : 64;
  
      garlandSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      garlandSvg.setAttribute("preserveAspectRatio", "none");
  
      const seg = W / waves;
      const topY = isMobile ? 5 : 6;
      const bottomY = H - (isMobile ? 5 : 6);
  
      let pathD = `M 0,${topY}`;
      for (let i = 0; i < waves; i++) {
        const ctrlX = i * seg + seg / 2;
        const endX = (i + 1) * seg;
        pathD += ` Q ${ctrlX},${bottomY} ${endX},${topY}`;
      }
  
      garlandSvg.innerHTML = `<path class="garland-wire" d="${pathD}" />`;
      garlandHost.innerHTML = "";
  
      const colors = ["#ef4444", "#facc15", "#22c55e", "#3b82f6", "#f97316", "#e879f9"];
      const bulbsCount = isMobile ? 7 : 13;
  
      for (let i = 0; i < bulbsCount; i++) {
        const t = bulbsCount > 1 ? i / (bulbsCount - 1) : 0;
        const left = t * 100;
  
        const wavePos = t * waves;
        let segIndex = Math.floor(wavePos);
        let s = wavePos - segIndex;
  
        if (segIndex >= waves) {
          segIndex = waves - 1;
          s = 1;
        }
  
        // Точная y-координата на квадратичной кривой Безье
        const yUnits =
          Math.pow(1 - s, 2) * topY +
          2 * (1 - s) * s * bottomY +
          Math.pow(s, 2) * topY;
  
        // Переводим в % от высоты .garland-wrap — совпадает с SVG 1:1
        const topPercent = (yUnits / H) * 100;
  
        const bulb = document.createElement("span");
        bulb.className = "garland-bulb";
        bulb.style.left = left + "%";
        bulb.style.top = topPercent + "%";
        bulb.style.color = colors[i % colors.length];
        bulb.style.animationDelay = i * 0.15 + "s";
        garlandHost.appendChild(bulb);
      }
    }
  
    buildGarland();
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(buildGarland, 150);
    });
  
    // ====== Снег ======
    if (!canvas) return;
  
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "99999";
    canvas.style.background = "transparent";
  
    const ctx = canvas.getContext("2d");
  
    let isSnowing = localStorage.getItem("snow_enabled") === "true";
    let snowflakes = [];
    let animationId;
  
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
  
    class Snowflake {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 6 + 4;
        this.speedY = Math.random() * 0.8 + 0.3;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.opacity = Math.random() * 0.4 + 0.45;
      }
  
      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        if (this.y > canvas.height) {
          this.y = -20;
          this.x = Math.random() * canvas.width;
        }
        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
      }
  
      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.strokeStyle = `rgba(130, 180, 240, ${this.opacity})`;
        ctx.lineWidth = 1.3;
  
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(0, this.size);
  
          ctx.moveTo(0, this.size * 0.6);
          ctx.lineTo(this.size * 0.3, this.size * 0.85);
          ctx.moveTo(0, this.size * 0.6);
          ctx.lineTo(-this.size * 0.3, this.size * 0.85);
  
          ctx.stroke();
          ctx.rotate(Math.PI / 3);
        }
        ctx.restore();
      }
    }
  
    function initSnow() {
      snowflakes = [];
      const count = window.innerWidth <= 768 ? 35 : 60;
      for (let i = 0; i < count; i++) {
        snowflakes.push(new Snowflake());
      }
    }
  
    function animateSnow() {
      if (!isSnowing) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      snowflakes.forEach((flake) => {
        flake.update();
        flake.draw();
      });
      animationId = requestAnimationFrame(animateSnow);
    }
  
    function updateUI() {
      if (btn) {
        btn.classList.toggle("active", isSnowing);
        btn.setAttribute("aria-pressed", String(isSnowing));
      }
      if (garlandWrap) {
        garlandWrap.classList.toggle("is-visible", isSnowing);
      }
    }
  
    function startSnow() {
      isSnowing = true;
      localStorage.setItem("snow_enabled", "true");
      resizeCanvas();
      canvas.style.display = "block";
      initSnow();
      animateSnow();
      updateUI();
    }
  
    function stopSnow() {
      isSnowing = false;
      localStorage.setItem("snow_enabled", "false");
      canvas.style.display = "none";
      cancelAnimationFrame(animationId);
      updateUI();
    }
  
    if (btn) {
      btn.addEventListener("click", () => {
        if (!isSnowing) startSnow();
        else stopSnow();
      });
    }
  
    updateUI();
    if (isSnowing) startSnow();
  });