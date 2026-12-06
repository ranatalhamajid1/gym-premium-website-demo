import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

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
 * Custom zero-dependency 3D architectural forged-steel kinetic sculpture &
 * volumetric lighting canvas for MUSCLE DYNAMIC GYM.
 *
 * Renders concentric calibrated barbell-plate rings, machined bevel notches,
 * steel structural ribs, and floating magnesium/ember particles in true
 * perspective 3D space.
 *
 * Performance & Accessibility:
 * - DPR capped at 1.5 to remain cool on 8 GB RAM laptops & mobile GPUs
 * - Pointer parallax smoothed via refs (zero React re-renders per frame)
 * - Auto-pauses when hero leaves viewport via IntersectionObserver
 * - Renders a clean single static sculptural frame under prefers-reduced-motion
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

    const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
    let scrollFactor = 0;

    // Seed deterministic floating 3D dust / molten ember particles
    const particleCount = isCoarsePointer ? 26 : 54;
    const particles: EmberParticle[] = Array.from({ length: particleCount }, (_, i) => {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const r2 = ((seed * 7 + 131) % 233280) / 233280;
      const r3 = ((seed * 13 + 773) % 233280) / 233280;
      return {
        x: (r1 - 0.5) * 620,
        y: (r2 - 0.5) * 420,
        z: (r3 - 0.5) * 320,
        speedY: 0.14 + r1 * 0.28,
        size: 1 + r2 * 2.1,
        alpha: 0.18 + r3 * 0.52,
        warm: i % 3 === 0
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

    const rotatePoint = (p: Point3D, rx: number, ry: number, rz: number): Point3D => {
      // Rotate around Y
      const cy = Math.cos(ry);
      const sy = Math.sin(ry);
      const x1 = p.x * cy - p.z * sy;
      const z1 = p.x * sy + p.z * cy;

      // Rotate around X
      const cx = Math.cos(rx);
      const sx = Math.sin(rx);
      const y2 = p.y * cx - z1 * sx;
      const z2 = p.y * sx + z1 * cx;

      // Rotate around Z
      const cz = Math.cos(rz);
      const sz = Math.sin(rz);
      return {
        x: x1 * cz - y2 * sz,
        y: x1 * sz + y2 * cz,
        z: z2
      };
    };

    const project = (p: Point3D, cx: number, cy: number, fov: number) => {
      const zOffset = p.z + 520;
      const scale = fov / Math.max(120, zOffset);
      return {
        sx: cx + p.x * scale,
        sy: cy + p.y * scale,
        scale,
        depth: zOffset
      };
    };

    const drawRing3D = (
      radius: number,
      zPlane: number,
      segments: number,
      rx: number,
      ry: number,
      rz: number,
      cx: number,
      cy: number,
      fov: number,
      strokeStyle: string,
      lineWidth: number,
      dashTicks = false
    ) => {
      ctx.beginPath();
      let first = true;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        const pt = rotatePoint(
          { x: Math.cos(theta) * radius, y: Math.sin(theta) * radius, z: zPlane },
          rx,
          ry,
          rz
        );
        const proj = project(pt, cx, cy, fov);
        if (first) {
          ctx.moveTo(proj.sx, proj.sy);
          first = false;
        } else {
          ctx.lineTo(proj.sx, proj.sy);
        }
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();

      if (dashTicks) {
        const tickCount = 24;
        ctx.beginPath();
        for (let t = 0; t < tickCount; t++) {
          const theta = (t / tickCount) * Math.PI * 2;
          const inner = rotatePoint(
            { x: Math.cos(theta) * (radius - 10), y: Math.sin(theta) * (radius - 10), z: zPlane },
            rx,
            ry,
            rz
          );
          const outer = rotatePoint(
            { x: Math.cos(theta) * (radius + 6), y: Math.sin(theta) * (radius + 6), z: zPlane },
            rx,
            ry,
            rz
          );
          const pIn = project(inner, cx, cy, fov);
          const pOut = project(outer, cx, cy, fov);
          ctx.moveTo(pIn.sx, pIn.sy);
          ctx.lineTo(pOut.sx, pOut.sy);
        }
        ctx.strokeStyle = 'rgba(244, 241, 234, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const renderFrame = (timeMs: number) => {
      const t = reducedMotion ? 0.65 : timeMs * 0.00045;
      pointer.x += (pointer.targetX - pointer.x) * 0.07;
      pointer.y += (pointer.targetY - pointer.y) * 0.07;

      ctx.clearRect(0, 0, width, height);

      // Anchor 3D kinetic steel plate assembly toward the upper-right architectural focal axis on desktop
      const isMobile = width < 768;
      const cx = isMobile ? width * 0.54 : width * 0.64 + pointer.x * 26;
      const cy = (isMobile ? height * 0.42 : height * 0.49) + pointer.y * 18 - scrollFactor * 45;
      const baseRadius = Math.min(width, height) * (isMobile ? 0.34 : 0.33);
      const fov = Math.max(460, Math.min(width, height) * 0.85);

      // Ambient volumetric molten-orange rim backlight behind the forged 3D rings
      const glow = ctx.createRadialGradient(cx, cy, baseRadius * 0.08, cx, cy, baseRadius * 1.48);
      glow.addColorStop(0, 'rgba(255, 85, 0, 0.24)');
      glow.addColorStop(0.45, 'rgba(255, 85, 0, 0.07)');
      glow.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Rotation angles influenced by pointer & slow industrial gyroscopic drift
      const rx = 0.42 + pointer.y * 0.34 + Math.sin(t * 0.7) * 0.09 + scrollFactor * 0.25;
      const ry = -0.46 + pointer.x * 0.44 + Math.cos(t * 0.55) * 0.14;
      const rz = t * 0.38;

      // Outer calibrated iron plate rim (front + back extruded faces for real thickness)
      drawRing3D(baseRadius * 1.04, -18, 72, rx, ry, rz, cx, cy, fov, 'rgba(244, 241, 234, 0.09)', 1.25);
      drawRing3D(baseRadius * 1.04, 18, 72, rx, ry, rz, cx, cy, fov, 'rgba(244, 241, 234, 0.24)', 1.75, true);

      // Connecting extruded steel flange ribs between front and back plates
      ctx.beginPath();
      const ribCount = 12;
      for (let i = 0; i < ribCount; i++) {
        const theta = (i / ribCount) * Math.PI * 2;
        const pFront = project(
          rotatePoint({ x: Math.cos(theta) * baseRadius * 1.04, y: Math.sin(theta) * baseRadius * 1.04, z: 18 }, rx, ry, rz),
          cx,
          cy,
          fov
        );
        const pBack = project(
          rotatePoint({ x: Math.cos(theta) * baseRadius * 1.04, y: Math.sin(theta) * baseRadius * 1.04, z: -18 }, rx, ry, rz),
          cx,
          cy,
          fov
        );
        ctx.moveTo(pFront.sx, pFront.sy);
        ctx.lineTo(pBack.sx, pBack.sy);
      }
      ctx.strokeStyle = 'rgba(244, 241, 234, 0.13)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Secondary counter-rotating machined steel collar
      drawRing3D(baseRadius * 0.74, 28, 64, rx * 0.92, ry * 1.08, -rz * 0.8, cx, cy, fov, 'rgba(255, 85, 0, 0.58)', 2);
      drawRing3D(baseRadius * 0.70, -24, 56, rx * 0.92, ry * 1.08, -rz * 0.8, cx, cy, fov, 'rgba(255, 85, 0, 0.16)', 1);

      // Inner Olympic barbell sleeve bore + steel cross-spokes
      drawRing3D(baseRadius * 0.34, 8, 48, rx, ry, rz, cx, cy, fov, 'rgba(244, 241, 234, 0.35)', 1.5);
      drawRing3D(baseRadius * 0.16, 14, 36, rx, ry, rz, cx, cy, fov, 'rgba(255, 85, 0, 0.85)', 2);

      ctx.beginPath();
      for (let s = 0; s < 4; s++) {
        const theta = (s / 4) * Math.PI * 2 + Math.PI / 4;
        const p1 = project(
          rotatePoint({ x: Math.cos(theta) * baseRadius * 0.34, y: Math.sin(theta) * baseRadius * 0.34, z: 8 }, rx, ry, rz),
          cx,
          cy,
          fov
        );
        const p2 = project(
          rotatePoint({ x: Math.cos(theta) * baseRadius * 0.74, y: Math.sin(theta) * baseRadius * 0.74, z: 18 }, rx, ry, rz),
          cx,
          cy,
          fov
        );
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
      }
      ctx.strokeStyle = 'rgba(244, 241, 234, 0.18)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Floating 3D magnesium chalk dust & subtle molten orange embers
      for (const p of particles) {
        if (!reducedMotion) {
          p.y -= p.speedY;
          if (p.y < -230) p.y = 230;
        }
        const rotated = rotatePoint(p, rx * 0.3, ry * 0.35, 0);
        const proj = project(rotated, cx, cy, fov);
        if (proj.scale <= 0) continue;
        const radius = Math.max(0.7, p.size * proj.scale * 0.85);
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = p.warm
          ? `rgba(255, 110, 36, ${(p.alpha * 0.78).toFixed(3)})`
          : `rgba(244, 241, 234, ${(p.alpha * 0.34).toFixed(3)})`;
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (!isVisible) return;
      renderFrame(now);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isCoarsePointer) return;
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollFactor = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        cancelAnimationFrame(rafId);
        if (isVisible) {
          if (reducedMotion) {
            renderFrame(0);
          } else {
            rafId = requestAnimationFrame(loop);
          }
        }
      },
      { threshold: 0.01 }
    );

    resize();
    observer.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    if (reducedMotion) {
      renderFrame(0);
    } else {
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="hero-3d-canvas"
      aria-hidden="true"
    />
  );
}
