"use client";

import { useEffect, useRef } from "react";

type Orb = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseR: number;
  phase: number;
};

export default function OrbBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    let width = 0;
    let height = 0;

    const mouse = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : window.innerHeight;

      dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      width = w;
      height = h;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Orbs
    const orbCount = Math.max(26, Math.floor((width * height) / 32000));
    const orbs: Orb[] = Array.from({ length: orbCount }).map((_, i) => {
      const baseR = 10 + Math.random() * 22;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: baseR,
        baseR,
        phase: i * 0.7,
      };
    });

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    let t = 0;

    const draw = () => {
      t += 0.016;

      // Clear with transparent fill (so your base bg still shows)
      ctx.clearRect(0, 0, width, height);

      // Subtle vignette haze
      ctx.save();
      const g = ctx.createRadialGradient(
        width / 2,
        height / 2,
        0,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.7,
      );
      g.addColorStop(0, "rgba(255,255,255,0.04)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // Draw connecting lines
      for (let i = 0; i < orbs.length; i++) {
        for (let j = i + 1; j < orbs.length; j++) {
          const a = orbs[i];
          const b = orbs[j];

          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = 160;
          if (dist > maxDist) continue;

          const alpha = 1 - dist / maxDist;

          // Slight boost near mouse
          let mouseBoost = 0;
          if (mouse.active) {
            const mx = (a.x + b.x) / 2 - mouse.x;
            const my = (a.y + b.y) / 2 - mouse.y;
            const md = Math.sqrt(mx * mx + my * my);
            mouseBoost = Math.max(0, 1 - md / 220) * 0.35;
          }

          ctx.save();
          ctx.lineWidth = 0.8;
          ctx.globalCompositeOperation = "lighter";

          const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          grad.addColorStop(0, `rgba(217,70,239,${alpha * 0.18 + mouseBoost})`);
          grad.addColorStop(1, `rgba(34,211,238,${alpha * 0.14 + mouseBoost})`);

          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          ctx.restore();
        }
      }

      for (const o of orbs) {
        // Float motion
        o.x += o.vx;
        o.y += o.vy;

        // Wrap edges
        if (o.x < -50) o.x = width + 50;
        if (o.x > width + 50) o.x = -50;
        if (o.y < -50) o.y = height + 50;
        if (o.y > height + 50) o.y = -50;

        // Mouse interaction: grow + gentle repel
        const dx = o.x - mouse.x;
        const dy = o.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const influence = mouse.active ? Math.max(0, 1 - dist / 180) : 0;

        // Grow near mouse + a little pulsing
        const pulse = 1 + 0.06 * Math.sin(t + o.phase);
        const targetR = o.baseR * pulse * (1 + influence * 1.25);
        o.r += (targetR - o.r) * 0.08;

        // Repel slightly when close
        if (influence > 0) {
          const repel = influence * influence * 0.7;
          o.x += (dx / (dist || 1)) * repel;
          o.y += (dy / (dist || 1)) * repel;
        }

        // Orb drawing (soft glow)
        ctx.save();
        ctx.globalCompositeOperation = "lighter";

        const glow = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r * 3.2);
        // Two-tone glow for a unique look (pink + cyan-ish)
        glow.addColorStop(0, `rgba(167, 139, 250, ${0.08 + influence * 0.1})`);
        glow.addColorStop(
          0.45,
          `rgba(244, 114, 182, ${0.05 + influence * 0.08})`,
        );
        glow.addColorStop(1, "rgba(0,0,0,0)");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r * 3.2, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = `rgba(255,255,255,${0.06 + influence * 0.08})`;
        ctx.beginPath();
        ctx.arc(o.x, o.y, Math.max(2, o.r * 0.22), 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
