import botanicalHeroBg from '../../assets/backgrounds/botanical-hero.webp';
import botanicalBannerBg from '../../assets/backgrounds/botanical-banner.webp';
import botanicalCanopyBg from '../../assets/backgrounds/botanical-canopy.webp';
import './BotanicalSurface.css';

export type BotanicalVariant = 'hero' | 'banner' | 'canopy' | 'card';

export interface BotanicalBackgroundProps {
  variant?: BotanicalVariant;
  photoSrc?: string;
  className?: string;
}

const DEFAULT_VARIANT_PHOTOS: Record<BotanicalVariant, string> = {
  hero: botanicalHeroBg,
  banner: botanicalBannerBg,
  canopy: botanicalCanopyBg,
  card: botanicalBannerBg,
};

/**
 * Reusable Premium Botanical Background component.
 * Pairs variant-matched 16:9 forest-emerald and botanical-teal studio foliage assets
 * with layered subtle silhouettes and a contrast-calibrated lighting scrim.
 */
export function BotanicalBackground({
  variant = 'hero',
  photoSrc,
  className = '',
}: BotanicalBackgroundProps) {
  const resolvedPhoto = photoSrc ?? DEFAULT_VARIANT_PHOTOS[variant];
  const showHeroCornerCluster = variant === 'hero' || variant === 'card';
  const showSideFronds = variant === 'canopy' || variant === 'banner';

  return (
    <div
      className={`ds-botanical-backdrop ds-botanical-backdrop--${variant} ${className}`.trim()}
      aria-hidden="true"
    >
      <img
        src={resolvedPhoto}
        alt=""
        className="ds-botanical-backdrop__photo"
        loading={variant === 'hero' || variant === 'banner' ? 'eager' : 'lazy'}
      />

      <svg
        viewBox="0 0 1440 720"
        fill="none"
        className="ds-botanical-backdrop__leaves"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`botanical-glow-${variant}`} cx="72%" cy="42%" r="58%">
            <stop offset="0%" stopColor="#1c684d" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#0d4233" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#041911" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`leaf-shadow-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#267350" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#0b3628" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        <rect width="1440" height="720" fill={`url(#botanical-glow-${variant})`} />

        {showHeroCornerCluster ? (
          <g opacity="0.38">
            <path
              d="M-30 40 C85 35, 165 95, 210 180 C125 185, 42 150, -30 85 Z"
              fill={`url(#leaf-shadow-${variant})`}
            />
          </g>
        ) : null}

        {showSideFronds ? (
          <g opacity="0.34">
            <path
              d="M0 720 C95 700, 150 638, 138 565 C100 548, 35 572, 0 622 Z"
              fill={`url(#leaf-shadow-${variant})`}
            />
          </g>
        ) : null}
      </svg>

      <div className="ds-botanical-backdrop__scrim" />
    </div>
  );
}
