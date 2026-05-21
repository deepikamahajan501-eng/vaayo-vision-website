import { useEffect, useRef } from 'react';

const ParticleCanvas = () => {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * (window.devicePixelRatio > 1 ? 1.5 : 1);
      canvas.height = canvas.offsetHeight * (window.devicePixelRatio > 1 ? 1.5 : 1);
      ctx.scale(window.devicePixelRatio > 1 ? 1.5 : 1, window.devicePixelRatio > 1 ? 1.5 : 1);
    };

    const init = () => {
      particles = [];
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      const count = Math.min(90, Math.floor((w * h) / 14000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 2 + 0.5,
          o: Math.random() * 0.5 + 0.15,
        });
      }
    };

    const animate = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const mx = mouse.current.x;
      const my = mouse.current.y;
      const cx = w / 2;
      const cy = h / 2;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 22500) {
            const alpha = 0.1 * (1 - Math.sqrt(d2) / 150);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(201,168,76,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      for (const p of particles) {
        const ox = (mx - cx) * 0.012 * p.r;
        const oy = (my - cy) * 0.012 * p.r;
        const px = p.x + ox;
        const py = p.y + oy;

        if (p.r > 1.5) {
          const grad = ctx.createRadialGradient(px, py, 0, px, py, p.r * 4);
          grad.addColorStop(0, `rgba(201,168,76,${p.o * 0.3})`);
          grad.addColorStop(1, 'rgba(201,168,76,0)');
          ctx.beginPath();
          ctx.arc(px, py, p.r * 4, 0, 6.283);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, 6.283);
        ctx.fillStyle = `rgba(201,168,76,${p.o})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }

      animId = requestAnimationFrame(animate);
    };

    const onMouse = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    resize();
    init();
    animate();

    window.addEventListener('resize', () => { resize(); init(); });
    window.addEventListener('mousemove', onMouse);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
    />
  );
};

export default ParticleCanvas;
