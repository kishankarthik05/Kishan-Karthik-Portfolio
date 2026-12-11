import { useEffect, useRef } from 'react';

interface AmbientGridCanvasProps {
  theme: 'dark' | 'light';
}

/**
 * Interactive pointer-reactive architectural dot-grid canvas + subtle desktop cursor halo.
 * Creates a tactile, engineered backdrop without distracting from text legibility.
 * Automatically disables motion tracking when prefers-reduced-motion is active.
 */
export function AmbientGridCanvas({ theme }: AmbientGridCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = Math.min(window.innerHeight * 1.15, 920));
    let animationFrameId = 0;

    const pointer = { x: width * 0.65, y: height * 0.4, active: false };
    const smoothPointer = { x: width * 0.65, y: height * 0.4 };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = Math.min(window.innerHeight * 1.15, 920);
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      if (cursorRef.current && hasFinePointer && !prefersReducedMotion) {
        cursorRef.current.style.opacity = '1';
        cursorRef.current.style.transform = `translate3d(${e.clientX - 14}px, ${e.clientY - 14}px, 0)`;
      }
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('resize', handleResize);
    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      document.addEventListener('pointerleave', handlePointerLeave);
    }

    const spacing = 36;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly ease pointer coordinates for organic response
      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.08;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.08;

      const isDark = theme === 'dark';
      const baseDotColor = isDark ? '255, 255, 255' : '17, 19, 24';
      const accentColor = isDark ? '242, 183, 5' : '180, 83, 9';
      const influenceRadius = 210;

      // Subtle ambient radial mesh around pointer
      if (!prefersReducedMotion) {
        const grad = ctx.createRadialGradient(
          smoothPointer.x,
          smoothPointer.y,
          10,
          smoothPointer.x,
          smoothPointer.y,
          360
        );
        grad.addColorStop(0, isDark ? 'rgba(242, 183, 5, 0.08)' : 'rgba(217, 119, 6, 0.07)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * spacing;
          const y = row * spacing;
          const dx = smoothPointer.x - x;
          const dy = smoothPointer.y - y;
          const dist = Math.hypot(dx, dy);

          // Fade grid naturally toward bottom edge
          const verticalFade = Math.max(0, 1 - y / height);

          if (dist < influenceRadius && !prefersReducedMotion) {
            const intensity = 1 - dist / influenceRadius;
            const radius = 1.1 + intensity * 1.6;
            const alpha = (0.08 + intensity * 0.42) * verticalFade;
            ctx.fillStyle = `rgba(${accentColor}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const alpha = (isDark ? 0.08 : 0.09) * verticalFade;
            ctx.fillStyle = `rgba(${baseDotColor}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [theme]);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[115vh] max-h-[920px] w-full"
      />
      {/* Desktop-only subtle custom cursor reticle */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 hidden h-7 w-7 rounded-full border border-[#B45309]/50 dark:border-[#F2B705]/60 opacity-0 transition-opacity duration-200 md:block"
      />
    </>
  );
}
