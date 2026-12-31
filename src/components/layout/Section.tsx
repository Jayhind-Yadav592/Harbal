import type { HTMLAttributes, ReactNode } from 'react';
import { Container, type ContainerWidth } from './Container';
import './layout.css';

export type SectionSurface = 'primary' | 'secondary' | 'inverse';
export type SectionPadding = 'none' | 'sm' | 'md' | 'lg';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  surface?: SectionSurface;
  padding?: SectionPadding;
  width?: ContainerWidth;
  contained?: boolean;
  children: ReactNode;
}

export function Section({
  surface = 'primary',
  padding = 'md',
  width = 'default',
  contained = true,
  className = '',
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      className={`ds-section ds-section--surface-${surface} ds-section--py-${padding} ${className}`.trim()}
      {...rest}
    >
      {contained ? <Container width={width}>{children}</Container> : children}
    </section>
  );
}
