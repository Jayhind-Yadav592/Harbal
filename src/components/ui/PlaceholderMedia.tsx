import type { CSSProperties } from 'react';
import './PlaceholderMedia.css';

export interface PlaceholderMediaProps {
  label?: string;
  aspectRatio?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Neutral geometric placeholder for media slots prior to adding
 * original or licensed assets matched to the inspected reference layout.
 */
export function PlaceholderMedia({
  label = 'Media Slot — Pending Reference',
  aspectRatio,
  className = '',
  style,
}: PlaceholderMediaProps) {
  return (
    <div
      className={`ds-placeholder-media ${className}`.trim()}
      style={{ ...(aspectRatio ? { aspectRatio } : {}), ...style }}
      role="img"
      aria-label={label}
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="32"
          height="32"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M6 26L14 17L20 23L25 18L30 26"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="13" cy="11.5" r="2.25" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <span className="ds-placeholder-media__label">{label}</span>
      {aspectRatio && <span className="ds-placeholder-media__ratio">{aspectRatio}</span>}
    </div>
  );
}
