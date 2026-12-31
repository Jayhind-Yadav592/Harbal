import type { ReactNode } from 'react';
import './SectionHeading.css';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  as: HeadingTag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const layoutClass = action
    ? 'ds-section-heading--split'
    : align === 'center'
      ? 'ds-section-heading--center'
      : '';

  return (
    <div className={`ds-section-heading ${layoutClass} ${className}`.trim()}>
      <div className="ds-section-heading__copy">
        {eyebrow && <span className="ds-section-heading__eyebrow">{eyebrow}</span>}
        <HeadingTag>{title}</HeadingTag>
        {description && <p className="ds-section-heading__description">{description}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
