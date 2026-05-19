import { useEffect, useRef } from "react";

export default function ParticleBackground() {
  const canvasRef = useRef(null);

  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let particles = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function initParticles() {
      const W = canvas.width;
      const H = canvas.height;

      const count = Math.floor((W * H) / 26000);

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,

        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,

        r: Math.random() * 2 + 0.5,

        pulse: Math.random() * Math.PI * 2,

        alpha: Math.random() * 0.5 + 0.5,
      }));
    }

    function drawBackground() {
  const W = canvas.width;
  const H = canvas.height;
  const isMobile = window.innerWidth <= 768;

  const bg = ctx.createRadialGradient(
    W * 0.4,
    H * 0.4,
    0,
    W * 0.5,
    H * 0.5,
    W * 0.9
  );

  if (isMobile) {
    bg.addColorStop(0, "#160101");
    bg.addColorStop(0.55, "#030308");
    bg.addColorStop(1, "#010414");
  } else {
    bg.addColorStop(0, "#330202");
    bg.addColorStop(0.55, "#05010b");
    bg.addColorStop(1, "#040b46");
  }

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(
    W * 0.35,
    H * 0.38,
    0,
    W * 0.35,
    H * 0.38,
    W * 0.45
  );

  glow.addColorStop(
    0,
    isMobile ? "rgba(255,59,59,0.025)" : "rgba(255,59,59,0.08)"
  );

  glow.addColorStop(1, "rgba(255,59,59,0)");

  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
}

    function animate() {
      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      drawBackground();

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;

        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        p.pulse += 0.02;

        const pulse = 0.8 + 0.2 * Math.sin(p.pulse);

        const r = p.r * pulse;

        const g = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          r * 7
        );

        g.addColorStop(0, `rgba(255,59,59,${p.alpha * 0.5})`);
        g.addColorStop(1, "rgba(255,59,59,0)");

        ctx.beginPath();
        ctx.arc(p.x, p.y, r * 7, 0, Math.PI * 2);

        ctx.fillStyle = g;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255,59,59,${p.alpha})`;

        ctx.fill();
      }

      requestAnimationFrame(animate);
    }

    resize();
    initParticles();
    animate();

    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });

    

  }, []);

  return <canvas ref={canvasRef} id="particle-canvas"></canvas>;
}