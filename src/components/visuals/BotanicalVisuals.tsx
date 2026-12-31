import type { CSSProperties } from 'react';
import type { SiteSocialLink } from '../../config/siteConfig';

export type BottleVariantId = 'vitality' | 'ashwagandha' | 'ginger';

export function SocialGlyph({ id, size = 14 }: { id: SiteSocialLink['id']; size?: number }) {
  switch (id) {
    case 'facebook':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'youtube':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 0 0 2.42 7.19 28.6 28.6 0 0 0 2 12a28.6 28.6 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 0 0 1.94-1.94A28.6 28.6 0 0 0 22 12a28.6 28.6 0 0 0-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
        </svg>
      );
    case 'twitter':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.5 6.6a7.6 7.6 0 0 1-2.2.6 3.8 3.8 0 0 0 1.7-2.1 7.6 7.6 0 0 1-2.4.9 3.8 3.8 0 0 0-6.5 3.5A10.8 10.8 0 0 1 4.2 5.5a3.8 3.8 0 0 0 1.2 5.1 3.8 3.8 0 0 1-1.7-.5v.1a3.8 3.8 0 0 0 3 3.7 3.8 3.8 0 0 1-1.7.1 3.8 3.8 0 0 0 3.6 2.6A7.6 7.6 0 0 1 3 18.2a10.8 10.8 0 0 0 5.8 1.7c7 0 10.8-5.8 10.8-10.8v-.5a7.7 7.7 0 0 0 1.9-2z" />
        </svg>
      );
  }
}

export function HerbaLeafIcon({ size = 20, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 20C14 11.5 8.5 5 2 3C2.8 11.2 7.5 18.2 14 20Z"
        fill="#53B82A"
      />
      <path
        d="M14 20C14 11.5 19.5 5 26 3C25.2 11.2 20.5 18.2 14 20Z"
        fill="#8AD432"
      />
      <path
        d="M14 20.5C14 14.5 10.5 9.5 6 6.5"
        stroke="#276317"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M14 20.5C14 14.5 17.5 9.5 22 6.5"
        stroke="#4D8E1D"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BotanicalFoliageBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 360"
      fill="none"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <g opacity="0.22">
        <ellipse cx="470" cy="240" rx="54" ry="26" transform="rotate(-24 470 240)" fill="#4D8A38" />
        <ellipse cx="535" cy="185" rx="48" ry="22" transform="rotate(14 535 185)" fill="#3B6E2A" />
        <ellipse cx="400" cy="295" rx="62" ry="28" transform="rotate(-38 400 295)" fill="#5EA143" />
        <ellipse cx="515" cy="295" rx="58" ry="24" transform="rotate(-8 515 295)" fill="#315E22" />
        <ellipse cx="330" cy="330" rx="52" ry="22" transform="rotate(-18 330 330)" fill="#467E32" />
        <path d="M350 355C420 275 495 215 570 175" stroke="#64A848" strokeWidth="2.5" />
      </g>
    </svg>
  );
}

const BOTTLE_PALETTE: Record<
  BottleVariantId,
  {
    capTop: string;
    capBody: string;
    bodyMain: string;
    bodyHighlight: string;
    labelBg: string;
    titleLines: [string, string];
    capsuleColor: string;
    capsuleShade: string;
    accentColor: string;
  }
> = {
  vitality: {
    capTop: '#166B26',
    capBody: '#0F521B',
    bodyMain: '#0C3D14',
    bodyHighlight: '#2E7D3B',
    labelBg: '#102713',
    titleLines: ['Botanical', 'Vitality Complex™'],
    capsuleColor: '#67A857',
    capsuleShade: '#427A34',
    accentColor: '#90D14F',
  },
  ashwagandha: {
    capTop: '#242322',
    capBody: '#151413',
    bodyMain: '#382B19',
    bodyHighlight: '#5E4B2F',
    labelBg: '#191817',
    titleLines: ['Ashwagandha', 'Extract™'],
    capsuleColor: '#D6B8A6',
    capsuleShade: '#A98A77',
    accentColor: '#D7B99B',
  },
  ginger: {
    capTop: '#4A2B12',
    capBody: '#331D0B',
    bodyMain: '#5C4517',
    bodyHighlight: '#856527',
    labelBg: '#4E4420',
    titleLines: ['Ginger Root', 'Extract™'],
    capsuleColor: '#D9C58B',
    capsuleShade: '#AD9960',
    accentColor: '#E5CA78',
  },
};

export interface SupplementBottleArtworkProps {
  variant?: BottleVariantId;
  tiltDeg?: number;
  showCapsules?: boolean;
  showLeaves?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function SupplementBottleArtwork({
  variant = 'vitality',
  tiltDeg = 0,
  showCapsules = true,
  showLeaves = true,
  className = '',
  style,
}: SupplementBottleArtworkProps) {
  const p = BOTTLE_PALETTE[variant];
  const uid = `bottle-${variant}-${Math.abs(Math.round(tiltDeg))}`;

  return (
    <svg
      viewBox="0 0 320 380"
      fill="none"
      className={className}
      style={style}
      role="img"
      aria-label={`${p.titleLines.join(' ')} supplement bottle`}
    >
      <defs>
        <linearGradient id={`${uid}-body`} x1="65" y1="90" x2="255" y2="335" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.bodyHighlight} />
          <stop offset="32%" stopColor={p.bodyMain} />
          <stop offset="85%" stopColor="#081C0A" />
          <stop offset="100%" stopColor={p.bodyHighlight} stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={`${uid}-cap`} x1="90" y1="26" x2="230" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={p.capTop} />
          <stop offset="50%" stopColor={p.capBody} />
          <stop offset="100%" stopColor={p.capTop} />
        </linearGradient>
        <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0A140B" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#0A140B" stopOpacity="0" />
        </radialGradient>
      </defs>

      {showLeaves && (
        <g opacity="0.92">
          <ellipse cx="78" cy="148" rx="44" ry="21" transform="rotate(-35 78 148)" fill="#58A827" />
          <ellipse cx="242" cy="154" rx="44" ry="21" transform="rotate(28 242 154)" fill="#78C238" />
          <ellipse cx="64" cy="240" rx="48" ry="23" transform="rotate(-14 64 240)" fill="#438F1D" />
          <ellipse cx="252" cy="252" rx="44" ry="20" transform="rotate(18 252 252)" fill="#62B22E" />
        </g>
      )}

      <ellipse cx="160" cy="348" rx="92" ry="16" fill={`url(#${uid}-shadow)`} />

      <g transform={`rotate(${tiltDeg} 160 190)`}>
        {/* Bottle Shoulder & Body */}
        <path
          d="M95 76C95 68 106 62 120 62H200C214 62 225 68 225 76V84C244 96 250 116 250 144V310C250 328 236 340 214 340H106C84 340 70 328 70 310V144C70 116 76 96 95 84V76Z"
          fill={`url(#${uid}-body)`}
        />

        {/* Bottle Glass Highlight */}
        <path
          d="M84 128C84 114 90 105 98 98V324C89 321 84 314 84 302V128Z"
          fill="#FFFFFF"
          opacity="0.11"
        />

        {/* Ribbed Cap */}
        <rect x="92" y="24" width="136" height="48" rx="10" fill={`url(#${uid}-cap)`} />
        <rect x="92" y="24" width="136" height="10" rx="6" fill="#FFFFFF" opacity="0.12" />
        {Array.from({ length: 13 }).map((_, idx) => (
          <rect
            key={idx}
            x={100 + idx * 9.5}
            y="32"
            width="2.5"
            height="34"
            rx="1.2"
            fill="#FFFFFF"
            opacity="0.12"
          />
        ))}

        {/* Front Label */}
        <rect x="73" y="128" width="174" height="184" rx="12" fill={p.labelBg} />
        <rect
          x="73"
          y="128"
          width="174"
          height="184"
          rx="12"
          stroke="#FFFFFF"
          strokeOpacity="0.08"
        />

        {/* Label Brand Pill */}
        <rect x="88" y="146" width="44" height="16" rx="8" fill="#2A4C25" />
        <text
          x="110"
          y="157"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="0.04em"
        >
          HERBA
        </text>

        {/* Purity Seal */}
        <circle cx="222" cy="154" r="9.5" fill="#1E3820" stroke="#7AC441" strokeWidth="1" />
        <path d="M218 154L221 157L227 151" stroke="#A0DF5C" strokeWidth="1.6" strokeLinecap="round" />

        {/* Product Title on Label */}
        <text
          x="88"
          y="196"
          fill="#FFFFFF"
          fontSize="18"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {p.titleLines[0]}
        </text>
        <text
          x="88"
          y="217"
          fill="#FFFFFF"
          fontSize="15.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {p.titleLines[1]}
        </text>
        <text
          x="88"
          y="233"
          fill="#F7BF0C"
          fontSize="8.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Premium Herbal Supplement
        </text>

        {/* Label Botanical Graphic */}
        {variant === 'vitality' && (
          <g transform="translate(178 244)">
            <ellipse cx="22" cy="24" rx="18" ry="10" transform="rotate(-35 22 24)" fill="#7EC838" />
            <ellipse cx="38" cy="40" rx="16" ry="9" transform="rotate(15 38 40)" fill="#5AA824" />
            <ellipse cx="14" cy="48" rx="14" ry="8" transform="rotate(-15 14 48)" fill="#91D84C" />
          </g>
        )}
        {variant === 'ashwagandha' && (
          <g transform="translate(175 242)" stroke={p.accentColor} strokeWidth="4.5" strokeLinecap="round">
            <path d="M12 52C18 32 16 14 22 4" />
            <path d="M24 54C28 34 32 18 36 8" />
            <path d="M36 52C38 36 44 24 48 14" />
          </g>
        )}
        {variant === 'ginger' && (
          <g transform="translate(175 244)">
            <path
              d="M8 46C4 34 14 26 20 26C22 14 34 10 40 16C48 14 54 24 48 34C50 42 40 52 28 50C18 54 10 52 8 46Z"
              fill={p.accentColor}
              opacity="0.92"
            />
          </g>
        )}

        {/* 60 Softgels Badge */}
        <rect x="88" y="268" width="32" height="30" rx="6" fill="#FFFFFF" fillOpacity="0.16" />
        <text
          x="104"
          y="285"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          60
        </text>
        <text
          x="104"
          y="294"
          textAnchor="middle"
          fill="#DCE6DC"
          fontSize="6.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Softgels
        </text>
        <text x="128" y="278" fill="#E6EDE6" fontSize="6.8" fontFamily="Plus Jakarta Sans, sans-serif">
          Supports Immunity
        </text>
        <text x="128" y="287" fill="#E6EDE6" fontSize="6.8" fontFamily="Plus Jakarta Sans, sans-serif">
          Energy &amp; Balance
        </text>
      </g>

      {showCapsules && (
        <g>
          <g transform="translate(36 322) rotate(-18)">
            <rect width="34" height="14" rx="7" fill={p.capsuleColor} />
            <rect x="17" width="17" height="14" rx="7" fill={p.capsuleShade} />
          </g>
          <g transform="translate(66 334) rotate(12)">
            <rect width="34" height="14" rx="7" fill={p.capsuleColor} />
            <rect x="17" width="17" height="14" rx="7" fill={p.capsuleShade} />
          </g>
          <g transform="translate(54 310) rotate(32)">
            <rect width="30" height="12" rx="6" fill={p.capsuleColor} />
            <rect x="15" width="15" height="12" rx="6" fill={p.capsuleShade} />
          </g>
        </g>
      )}
    </svg>
  );
}

export function LifestyleWellnessArtwork({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 540" fill="none" className={className} role="img" aria-label="Natural living wellness illustration">
      <defs>
        <linearGradient id="lw-bg" x1="0" y1="0" x2="480" y2="540" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EFF4EF" />
          <stop offset="100%" stopColor="#DCE6DD" />
        </linearGradient>
      </defs>
      <rect width="480" height="540" rx="24" fill="url(#lw-bg)" />
      {/* Sunlit window framing */}
      <rect x="28" y="28" width="190" height="240" rx="16" fill="#FFFFFF" opacity="0.55" />
      <rect x="240" y="28" width="212" height="180" rx="16" fill="#FFFFFF" opacity="0.4" />
      {/* Stylized botanical silhouette & glass of water */}
      <circle cx="240" cy="210" r="88" fill="#E8C7B2" />
      <path d="M150 212C150 142 190 105 245 105C298 105 336 142 336 212C336 165 292 140 245 140C196 140 150 165 150 212Z" fill="#5D4234" />
      <path d="M142 540C148 395 178 318 240 318C302 318 334 395 340 540H142Z" fill="#236E2A" />
      <path d="M196 318C214 345 266 345 284 318L268 380H212L196 318Z" fill="#E8C7B2" />
      {/* Glass of water */}
      <rect x="92" y="346" width="84" height="114" rx="12" fill="#FFFFFF" fillOpacity="0.65" stroke="#B7C9BA" strokeWidth="2" />
      <rect x="98" y="388" width="72" height="66" rx="8" fill="#A6D3C1" fillOpacity="0.5" />
      {/* Floating botanical leaves matching reference */}
      <ellipse cx="44" cy="116" rx="34" ry="15" transform="rotate(-24 44 116)" fill="#58AA26" />
      <ellipse cx="430" cy="210" rx="30" ry="13" transform="rotate(32 430 210)" fill="#6CB932" />
      <ellipse cx="52" cy="430" rx="46" ry="20" transform="rotate(18 52 430)" fill="#448E1D" />
      <ellipse cx="418" cy="404" rx="48" ry="22" transform="rotate(-28 418 404)" fill="#519F23" />
    </svg>
  );
}

export function MortarHerbsArtwork({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 260 220" fill="none" className={className} aria-hidden="true">
      {/* Lush botanical herbs */}
      <ellipse cx="115" cy="70" rx="28" ry="14" transform="rotate(-38 115 70)" fill="#61AD2A" />
      <ellipse cx="152" cy="60" rx="30" ry="14" transform="rotate(18 152 60)" fill="#7DC73B" />
      <ellipse cx="185" cy="84" rx="26" ry="13" transform="rotate(42 185 84)" fill="#549A22" />
      <ellipse cx="92" cy="96" rx="24" ry="12" transform="rotate(-14 92 96)" fill="#8AD149" />
      <ellipse cx="144" cy="92" rx="26" ry="13" transform="rotate(-6 144 92)" fill="#6FBC33" />
      {/* Pestle */}
      <rect
        x="166"
        y="46"
        width="26"
        height="96"
        rx="13"
        transform="rotate(36 166 46)"
        fill="#A4603C"
      />
      {/* Mortar bowl */}
      <path
        d="M52 112H208C208 164 176 196 130 196C84 196 52 164 52 112Z"
        fill="#8E4E2D"
      />
      <ellipse cx="130" cy="112" rx="78" ry="14" fill="#B16B46" />
      <rect x="86" y="192" width="88" height="14" rx="7" fill="#6F391E" />
    </svg>
  );
}

export function BlogThumbnailArtwork({
  variant,
  className = '',
}: {
  variant: 'capsules' | 'tea' | 'roots';
  className?: string;
}) {
  if (variant === 'capsules') {
    return (
      <svg viewBox="0 0 400 250" fill="none" className={className} aria-hidden="true">
        <rect width="400" height="250" fill="#81D491" />
        <circle cx="110" cy="115" r="56" fill="#FFFFFF" />
        <circle cx="110" cy="115" r="46" fill="#E8ECE8" />
        <circle cx="290" cy="135" r="62" fill="#FFFFFF" />
        <circle cx="290" cy="135" r="52" fill="#EAEFEA" />
        <circle cx="195" cy="70" r="40" fill="#FFFFFF" />
        <circle cx="195" cy="70" r="32" fill="#F2ECEF" />
        {/* Scattered capsules & leaves */}
        <rect x="84" y="102" width="24" height="10" rx="5" transform="rotate(20 84 102)" fill="#E3B334" />
        <rect x="108" y="118" width="24" height="10" rx="5" transform="rotate(-18 108 118)" fill="#E3B334" />
        <rect x="266" y="122" width="26" height="11" rx="5.5" transform="rotate(28 266 122)" fill="#789668" />
        <rect x="292" y="138" width="26" height="11" rx="5.5" transform="rotate(-24 292 138)" fill="#6B8A5B" />
        <ellipse cx="220" cy="175" rx="20" ry="7" transform="rotate(-32 220 175)" fill="#2B5924" />
        <ellipse cx="52" cy="52" rx="18" ry="6" transform="rotate(24 52 52)" fill="#2B5924" />
      </svg>
    );
  }

  if (variant === 'tea') {
    return (
      <svg viewBox="0 0 400 250" fill="none" className={className} aria-hidden="true">
        <rect width="400" height="250" fill="#D2A97A" />
        <rect y="148" width="400" height="102" fill="#B58554" />
        <circle cx="205" cy="178" r="56" fill="#8C5D34" />
        {/* Tea mug */}
        <rect x="172" y="96" width="66" height="72" rx="14" fill="#E8CFC4" />
        <ellipse cx="205" cy="96" rx="33" ry="9" fill="#9D6229" />
        {/* Honey dipper */}
        <path d="M204 20L210 92" stroke="#9B6633" strokeWidth="5" strokeLinecap="round" />
        {/* Ginger & citrus accents */}
        <circle cx="88" cy="158" r="36" fill="#D86921" />
        <circle cx="318" cy="162" r="24" fill="#E7C94C" />
        <ellipse cx="145" cy="195" rx="26" ry="12" fill="#D7BD7B" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 250" fill="none" className={className} aria-hidden="true">
      <rect width="400" height="250" fill="#E8E4DB" />
      <rect y="170" width="400" height="80" fill="#DDD7CC" />
      {/* Ginseng / botanical roots */}
      <path d="M35 88C82 95 142 78 212 96" stroke="#C49A62" strokeWidth="22" strokeLinecap="round" />
      <path d="M62 126C110 132 155 112 204 128" stroke="#D1AA75" strokeWidth="18" strokeLinecap="round" />
      {/* Wooden spoon with capsules */}
      <ellipse cx="222" cy="162" rx="68" ry="38" fill="#B58554" />
      <rect x="192" y="148" width="28" height="12" rx="6" transform="rotate(-12 192 148)" fill="#A68C6D" />
      <rect x="224" y="152" width="28" height="12" rx="6" transform="rotate(18 224 152)" fill="#967B5E" />
      <rect x="206" y="168" width="28" height="12" rx="6" transform="rotate(6 206 168)" fill="#B59B7C" />
      {/* Mortar silhouette */}
      <path d="M292 20H392V132C392 162 368 182 342 182C314 182 292 162 292 132V20Z" fill="#F8F8F6" />
    </svg>
  );
}

export function TeamPortraitArtwork({
  name,
  tone,
  index,
  className = '',
}: {
  name: string;
  tone: string;
  index: number;
  className?: string;
}) {
  const skinTones = ['#5B3A29', '#C88D70', '#D9A78C'];
  const hairTones = ['#1B1A19', '#4A2B1D', '#5D3D2E'];
  const skin = skinTones[index % skinTones.length];
  const hair = hairTones[index % hairTones.length];

  return (
    <svg viewBox="0 0 360 390" fill="none" className={className} role="img" aria-label={name}>
      <rect width="360" height="390" rx="20" fill={tone} />
      {/* Hair / Head */}
      <circle cx="180" cy="145" r="76" fill={hair} />
      <circle cx="180" cy="158" r="64" fill={skin} />
      {/* Hairline contour */}
      <path d="M116 144C118 98 148 82 180 82C212 82 242 98 244 144C230 118 205 112 180 112C155 112 130 118 116 144Z" fill={hair} />
      {/* Subtle smile */}
      <path d="M162 184C172 194 188 194 198 184" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      {/* Lab coat & collar */}
      <path d="M56 390C64 290 110 250 180 250C250 250 296 290 304 390H56Z" fill="#F6F8F7" />
      <path d="M152 250L180 340L208 250H152Z" fill="#31493B" />
      {/* Stethoscope accent */}
      <path d="M132 262C132 315 152 342 180 342C208 342 228 315 228 262" stroke="#1E2822" strokeWidth="5" strokeLinecap="round" />
      <circle cx="228" cy="316" r="10" fill="#8C9991" />
    </svg>
  );
}

export function PartnerBadgeIcon({ index }: { index: number }) {
  const colors = ['#67A82D', '#2D8653', '#3D9C35', '#5C8D52', '#4AA148', '#2C87A0'];
  const c = colors[index % colors.length];
  return (
    <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="12" fill={c} fillOpacity="0.16" />
      <path
        d="M14 21C14 14 10 9 5 7.5C6 14 9.5 19.5 14 21Z"
        fill={c}
      />
      <path
        d="M14 21C14 14 18 9 23 7.5C22 14 18.5 19.5 14 21Z"
        fill={c}
        opacity="0.72"
      />
    </svg>
  );
}
