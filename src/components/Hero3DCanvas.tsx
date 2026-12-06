import { useEffect, useRef } from 'react';

interface EmberParticle {
  x: number;
  y: number;
  z: number;
  speedY: number;
  size: number;
  alpha: number;
  warm: boolean;
}

/**
 * Lightweight animated warm burnt-orange studio lighting & subtle 3D parallax
 * ember field for the MUSCLE DYNAMIC GYM campaign hero.
 * DPR capped at 1.5, auto-pauses offscreen, respects prefers-reduced-motion.
 */
export function Hero3DCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    const pointer = { tx: 0, ty: 0, x: 0, y: 0 };

    const count = isCoarsePointer ? 18 : 36;
    const embers: EmberParticle[] = Array.from({ length: count }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 7 + 131) % 233280) / 233280;
      const r3 = ((seed * 13 + 773) % 233280) / 233280;
      return {
        x: r1,
        y: r2,
        z: 0.4 + r3 * 0.9,
        speedY: 0.00028 + r1 * 0.00045,
        size: 1 + r2 * 2.2,
        alpha: 0.16 + r3 * 0.45,
        warm: i % 4 !== 0
      };
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (timeMs: number) => {
      const t = reducedMotion ? 0 : timeMs * 0.0006;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const isMobile = width < 820;
      const gx = (isMobile ? width * 0.52 : width * 0.72) + pointer.x * 38 + Math.sin(t) * 16;
      const gy = (isMobile ? height * 0.62 : height * 0.48) + pointer.y * 28 + Math.cos(t * 0.8) * 12;
      const radius = Math.min(width, height) * (isMobile ? 0.68 : 0.62);

      // Animated volumetric burnt-orange campaign studio spotlight
      const spot = ctx.createRadialGradient(gx, gy, radius * 0.06, gx, gy, radius);
      spot.addColorStop(0, 'rgba(240, 75, 32, 0.36)');
      spot.addColorStop(0.45, 'rgba(182, 54, 18, 0.16)');
      spot.addColorStop(0.8, 'rgba(39, 21, 15, 0.05)');
      spot.addColorStop(1, 'rgba(16, 17, 20, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural light ring behind the subject
      ctx.beginPath();
      ctx.ellipse(
        gx,
        gy,
        radius * 0.64,
        radius * 0.52,
        -0.25 + pointer.x * 0.08,
        0,
        Math.PI * 2
      );
      ctx.strokeStyle = 'rgba(240, 75, 32, 0.16)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Atmospheric floating chalk / ember particles
      for (const p of embers) {
        if (!reducedMotion) {
          p.y -= p.speedY;
          if (p.y < -0.05) p.y = 1.05;
        }
        const px = p.x * width + pointer.x * 22 * p.z;
        const py = p.y * height + pointer.y * 16 * p.z;
        ctx.beginPath();
        ctx.arc(px, py, p.size * p.z, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(240, 75, 32, ${(p.alpha * 0.72).toFixed(3)})`
          : `rgba(245, 243, 239, ${(p.alpha * 0.28).toFixed(3)})`;
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (!isVisible) return;
      draw(now);
      if (!reducedMotion) rafId = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (isCoarsePointer) return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        cancelAnimationFrame(rafId);
        if (isVisible) {
          if (reducedMotion) draw(0);
          else rafId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.01 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });

    if (reducedMotion) draw(0);
    else rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-3d-canvas" aria-hidden="true" />;
}
