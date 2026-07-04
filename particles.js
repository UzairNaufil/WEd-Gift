(function () {
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 3.5 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = -Math.random() * 0.2 - 0.05;
      this.opacity = Math.random() * 0.6 + 0.1;
      this.hue = Math.random() * 40 + 20;
      this.saturation = Math.random() * 40 + 50;
      this.lightness = Math.random() * 20 + 60;
      this.life = Math.random() * 300 + 200;
      this.maxLife = this.life;
      this.pulse = Math.random() * Math.PI * 2;
      this.pulseSpeed = Math.random() * 0.02 + 0.005;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life--;
      this.pulse += this.pulseSpeed;

      const lifeRatio = this.life / this.maxLife;
      const pulseFactor = Math.sin(this.pulse) * 0.3 + 0.7;
      this.currentOpacity = this.opacity * lifeRatio * pulseFactor;

      if (this.life <= 0 || this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
        this.reset();
        this.y = canvas.height + 5;
      }
    }

    draw() {
      ctx.beginPath();
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 2);
      gradient.addColorStop(0, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness + 10}%, ${this.currentOpacity})`);
      gradient.addColorStop(0.5, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, ${this.currentOpacity * 0.5})`);
      gradient.addColorStop(1, `hsla(${this.hue}, ${this.saturation}%, ${this.lightness}%, 0)`);
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(55, 100%, 90%, ${this.currentOpacity * 0.8})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    const count = Math.floor((canvas.width * canvas.height) / 8000);
    particles = [];
    for (let i = 0; i < Math.min(count, 120); i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const gradient = ctx.createRadialGradient(
      canvas.width * 0.5, canvas.height * 0.2, 0,
      canvas.width * 0.5, canvas.height * 0.2, canvas.width * 0.7
    );
    gradient.addColorStop(0, 'rgba(255, 180, 50, 0.03)');
    gradient.addColorStop(0.5, 'rgba(255, 120, 20, 0.02)');
    gradient.addColorStop(1, 'rgba(255, 60, 0, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (const p of particles) {
      p.update();
      p.draw();
    }

    animId = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => {
    resize();
    init();
  });

  init();
  animate();
})();
