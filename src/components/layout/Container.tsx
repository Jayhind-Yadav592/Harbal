import type { HTMLAttributes, ReactNode } from 'react';
import './layout.css';

export type ContainerWidth = 'default' | 'narrow' | 'full';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  width?: ContainerWidth;
  children: ReactNode;
}

export function Container({
  width = 'default',
  className = '',
  children,
  ...rest
}: ContainerProps) {
  const widthClass =
    width === 'narrow'
      ? 'ds-container--narrow'
      : width === 'full'
        ? 'ds-container--full'
        : '';

  return (
    <div className={`ds-container ${widthClass} ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
