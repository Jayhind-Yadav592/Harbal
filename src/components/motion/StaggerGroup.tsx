import { Children, cloneElement, isValidElement, type CSSProperties, type ReactNode } from 'react';
import { Reveal, type RevealPreset } from './Reveal';

export interface StaggerGroupProps {
  children: ReactNode;
  preset?: RevealPreset;
  staggerMs?: number;
  baseDelayMs?: number;
  durationMs?: number;
  once?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function StaggerGroup({
  children,
  preset = 'fade-up',
  staggerMs = 75,
  baseDelayMs = 0,
  durationMs,
  once = true,
  className = '',
  style,
}: StaggerGroupProps) {
  const items = Children.toArray(children);

  return (
    <div className={className} style={style}>
      {items.map((child, index) => {
        const delayMs = baseDelayMs + index * staggerMs;
        if (isValidElement<{ style?: CSSProperties }>(child) && child.type === Reveal) {
          return cloneElement(child, {
            key: child.key ?? index,
            style: {
              ...child.props.style,
              '--ds-stagger-index': index,
            } as CSSProperties,
          });
        }

        return (
          <Reveal
            key={index}
            preset={preset}
            delayMs={delayMs}
            durationMs={durationMs}
            once={once}
          >
            {child}
          </Reveal>
        );
      })}
    </div>
  );
}
