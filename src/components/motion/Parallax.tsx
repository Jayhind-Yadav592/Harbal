import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

export interface ParallaxProps {
  children: ReactNode;
  /** Relative vertical scroll factor (e.g. 0.08 or -0.08). 0 disables parallax. */
  speed?: number;
  /** Maximum pixel displacement in either direction. */
  maxOffsetPx?: number;
  className?: string;
  style?: CSSProperties;
}

export function Parallax({
  children,
  speed = 0.06,
  maxOffsetPx = 40,
  className = '',
  style,
}: ParallaxProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    if (prefersReduced || speed === 0) {
      setOffsetY(0);
      return;
    }

    let frameId = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const elementCenter = rect.top + rect.height / 2;
      const rawOffset = (viewportCenter - elementCenter) * speed;
      const clamped = Math.max(-maxOffsetPx, Math.min(maxOffsetPx, rawOffset));
      setOffsetY(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReduced, speed, maxOffsetPx]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        ...style,
        transform: prefersReduced ? undefined : `translate3d(0, ${offsetY.toFixed(2)}px, 0)`,
        willChange: prefersReduced || speed === 0 ? 'auto' : 'transform',
      }}
    >
      {children}
    </div>
  );
}
