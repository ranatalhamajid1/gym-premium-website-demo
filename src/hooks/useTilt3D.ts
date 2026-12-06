import { useEffect, useRef } from 'react';

interface TiltOptions {
  maxTiltDeg?: number;
  perspectivePx?: number;
  scale?: number;
}

/**
 * GPU-composited 3D pointer tilt writing directly to element style transform
 * (zero React state updates per frame, automatically disabled for touch
 * pointers and prefers-reduced-motion).
 */
export function useTilt3D<T extends HTMLElement>({
  maxTiltDeg = 6,
  perspectivePx = 1100,
  scale = 1.012
}: TiltOptions = {}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) return;

    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * (maxTiltDeg * 2);
      const rotateX = (0.5 - py) * (maxTiltDeg * 2);

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.transform = `perspective(${perspectivePx}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scale}, ${scale}, 1)`;
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.transform = `perspective(${perspectivePx}px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      });
    };

    el.addEventListener('pointermove', handleMove, { passive: true });
    el.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [maxTiltDeg, perspectivePx, scale]);

  return ref;
}
