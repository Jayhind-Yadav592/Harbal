import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

export type CardVariant = 'outlined' | 'elevated' | 'flat' | 'inverse';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  variant?: CardVariant;
  interactive?: boolean;
  as?: 'article' | 'div' | 'section' | 'li';
  children: ReactNode;
}

function CardRoot({
  variant = 'outlined',
  interactive = false,
  as: Component = 'article',
  className = '',
  children,
  ...rest
}: CardProps) {
  const classes = [
    'ds-card',
    `ds-card--${variant}`,
    interactive ? 'ds-card--interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
}

export interface CardMediaProps extends HTMLAttributes<HTMLDivElement> {
  aspectRatio?: string;
  children: ReactNode;
}

function CardMedia({
  aspectRatio = 'var(--ds-aspect-card)',
  className = '',
  style,
  children,
  ...rest
}: CardMediaProps) {
  return (
    <div
      className={`ds-card__media ${className}`.trim()}
      style={{ aspectRatio, ...style }}
      {...rest}
    >
      {children}
    </div>
  );
}

function CardBody({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`ds-card__body ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

function CardHeader({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`ds-card__header ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

function CardFooter({ className = '', children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`ds-card__footer ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}

function CardBadge({ className = '', children, ...rest }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={`ds-card__badge ${className}`.trim()} {...rest}>
      {children}
    </span>
  );
}

export const Card = Object.assign(CardRoot, {
  Media: CardMedia,
  Body: CardBody,
  Header: CardHeader,
  Footer: CardFooter,
  Badge: CardBadge,
});
