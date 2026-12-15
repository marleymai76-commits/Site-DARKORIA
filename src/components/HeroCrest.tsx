import type { HeroData } from '../data/darkoria';

interface HeroCrestProps {
  hero: HeroData;
  className?: string;
}

export function HeroCrest({ hero, className = 'h-full w-full' }: HeroCrestProps) {
  const accent = hero.accentHex;

  return (
    <div
      className={`relative overflow-hidden bg-[#0b0a0f] ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 34%, ${accent}28 0%, rgba(11,10,15,0.92) 62%, #060508 100%)`,
      }}
    >
      <svg
        viewBox="0 0 360 420"
        className="h-full w-full"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`metal-${hero.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f3e4be" stopOpacity="0.92" />
            <stop offset="48%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor="#201a16" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={`ring-${hero.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c9a255" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#c9a255" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Architectural arched frame */}
        <path
          d="M52 380 L52 152 Q52 44 180 34 Q308 44 308 152 L308 380"
          fill="none"
          stroke={`url(#ring-${hero.id})`}
          strokeWidth="1.2"
        />
        <path
          d="M66 372 L66 158 Q66 64 180 54 Q294 64 294 158 L294 372"
          fill="none"
          stroke="rgba(235,230,220,0.08)"
          strokeWidth="1"
        />

        {/* Astrolabe rings */}
        <circle cx="180" cy="186" r="92" fill="none" stroke={`url(#ring-${hero.id})`} strokeWidth="0.9" />
        <circle
          cx="180"
          cy="186"
          r="76"
          fill="none"
          stroke="rgba(235,230,220,0.12)"
          strokeDasharray="3 7"
          strokeWidth="1"
        />

        {/* Diamond cardinal accents */}
        <path d="M180 78 L186 90 L180 102 L174 90 Z" fill="#c9a255" opacity="0.65" />
        <path d="M180 270 L186 282 L180 294 L174 282 Z" fill="#c9a255" opacity="0.45" />
        <path d="M74 186 L86 180 L98 186 L86 192 Z" fill="#c9a255" opacity="0.45" />
        <path d="M262 186 L274 180 L286 186 L274 192 Z" fill="#c9a255" opacity="0.45" />

        {/* Central weapon silhouette */}
        {hero.weaponGlyph === 'sword' && (
          <g transform="translate(180 186)">
            <path d="M0 -88 L10 -58 L7 36 L-7 36 L-10 -58 Z" fill={`url(#metal-${hero.id})`} />
            <line x1="0" y1="-82" x2="0" y2="34" stroke="#0b0a0f" strokeWidth="1.5" opacity="0.55" />
            <path d="M-38 36 L38 36 L32 45 L-32 45 Z" fill="#c9a255" />
            <rect x="-5" y="45" width="10" height="32" rx="1" fill="#2b211c" stroke="#c9a255" strokeWidth="0.9" />
            <path d="M0 77 L11 88 L0 99 L-11 88 Z" fill="#c9a255" />
          </g>
        )}

        {hero.weaponGlyph === 'staff' && (
          <g transform="translate(180 186)">
            <line x1="0" y1="-48" x2="0" y2="96" stroke={`url(#metal-${hero.id})`} strokeWidth="6" strokeLinecap="round" />
            <path
              d="M0 -94 C26 -80 30 -54 0 -40 C-30 -54 -26 -80 0 -94 Z"
              fill="none"
              stroke="#c9a255"
              strokeWidth="2.4"
            />
            <circle cx="0" cy="-67" r="10" fill={accent} />
            <circle cx="0" cy="-67" r="4.5" fill="#f3e4be" opacity="0.85" />
            <path d="M-22 -30 L0 -42 L22 -30" fill="none" stroke="#c9a255" strokeWidth="1.6" />
          </g>
        )}

        {hero.weaponGlyph === 'bow' && (
          <g transform="translate(180 186)">
            <path
              d="M-22 -84 Q58 0 -22 84"
              fill="none"
              stroke={`url(#metal-${hero.id})`}
              strokeWidth="5"
              strokeLinecap="round"
            />
            <line x1="-22" y1="-84" x2="-22" y2="84" stroke="#e2c583" strokeWidth="1.1" opacity="0.7" />
            <line x1="-42" y1="0" x2="54" y2="0" stroke="#f3e4be" strokeWidth="2.2" />
            <path d="M58 0 L42 -8 L45 0 L42 8 Z" fill={accent} />
            <path d="M-34 -7 L-42 0 L-34 7" fill="none" stroke="#e2c583" strokeWidth="1.5" />
          </g>
        )}

        {/* Base plinth */}
        <line x1="88" y1="322" x2="272" y2="322" stroke="rgba(201,162,85,0.35)" strokeWidth="1" />
        <text
          x="180"
          y="354"
          textAnchor="middle"
          fill="#f3e4be"
          fontFamily="Cinzel, Georgia, serif"
          fontSize="26"
          letterSpacing="8"
        >
          {hero.name}
        </text>
        <text
          x="180"
          y="376"
          textAnchor="middle"
          fill="#b8b0a2"
          fontFamily="Manrope, sans-serif"
          fontSize="11"
          letterSpacing="2.4"
        >
          {hero.archetype.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}
