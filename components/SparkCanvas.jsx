"use client";

import { useEffect, useRef } from "react";

export default function SparkCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let sparks = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const spawn = () => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 10,
      vx: (Math.random() - 0.5) * 0.6,
      vy: -(0.6 + Math.random() * 1.4),
      life: 1,
      decay: 0.004 + Math.random() * 0.01,
      size: 1 + Math.random() * 2.2,
      hue: 35 + Math.random() * 20
    });

    for (let i = 0; i < 40; i++) {
      const s = spawn();
      s.y = Math.random() * canvas.height;
      sparks.push(s);
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (sparks.length < 90 && Math.random() < 0.35) sparks.push(spawn());

      sparks = sparks.filter((s) => s.life > 0 && s.y > -10);

      sparks.forEach((s) => {
        s.x += s.vx + Math.sin(s.y * 0.02) * 0.3;
        s.y += s.vy;
        s.life -= s.decay;

        const gradient = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.size * 4);
        gradient.addColorStop(0, `hsla(${s.hue}, 100%, 65%, ${s.life})`);
        gradient.addColorStop(1, `hsla(${s.hue}, 100%, 50%, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `hsla(50, 100%, 80%, ${s.life})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="spark-canvas" aria-hidden="true" />;
}
