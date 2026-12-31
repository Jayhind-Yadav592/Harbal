import type { CSSProperties, ElementType, ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';

export type RevealPreset =
  | 'fade'
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'scale-in';

export interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  preset?: RevealPreset;
  trigger?: 'scroll' | 'mount';
  delayMs?: number;
  durationMs?: number;
  easing?: string;
  threshold?: number;
  once?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function Reveal({
  children,
  as: Component = 'div',
  preset = 'fade-up',
  trigger = 'scroll',
  delayMs = 0,
  durationMs,
  easing,
  threshold = 0.15,
  once = true,
  className = '',
  style,
}: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>({
    threshold,
    once,
    triggerOnMount: trigger === 'mount',
  });

  const motionVars: CSSProperties & Record<string, string | number | undefined> = {
    ...style,
    '--ds-reveal-delay': `${delayMs}ms`,
    ...(durationMs !== undefined ? { '--ds-reveal-duration': `${durationMs}ms` } : {}),
    ...(easing ? { '--ds-reveal-ease': easing } : {}),
  };

  return (
    <Component
      ref={ref}
      className={`ds-reveal ${className}`.trim()}
      data-preset={preset}
      data-visible={isVisible ? 'true' : 'false'}
      style={motionVars}
    >
      {children}
    </Component>
  );
}
