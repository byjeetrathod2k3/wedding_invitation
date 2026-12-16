import React, { useId } from 'react';

interface WeddingMonogramProps {
  enableShimmer?: boolean;
  className?: string;
}

/**
 * Refined Akash & Palak scalloped gold AP monogram badge with lotus crown,
 * dotted inner filigree ring, lower laurel sprigs, and slow perimeter glint.
 */
export const WeddingMonogram: React.FC<WeddingMonogramProps> = ({
  enableShimmer = true,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  // Generate 24-lobe scalloped circle path around (80, 80), outer R=68, trough R=62
  const scallops = React.useMemo(() => {
    const cx = 80;
    const cy = 80;
    const lobes = 24;
    const rPeak = 68;
    const rValley = 63.5;
    const pts: string[] = [];
    for (let i = 0; i < lobes; i++) {
      const a0 = (i / lobes) * Math.PI * 2 - Math.PI / 2;
      const am = ((i + 0.5) / lobes) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((i + 1) / lobes) * Math.PI * 2 - Math.PI / 2;
      const sx = cx + rValley * Math.cos(a0);
      const sy = cy + rValley * Math.sin(a0);
      const cpx = cx + rPeak * Math.cos(am);
      const cpy = cy + rPeak * Math.sin(am);
      const ex = cx + rValley * Math.cos(a1);
      const ey = cy + rValley * Math.sin(a1);
      if (i === 0) pts.push(`M ${sx.toFixed(2)} ${sy.toFixed(2)}`);
      pts.push(`Q ${cpx.toFixed(2)} ${cpy.toFixed(2)} ${ex.toFixed(2)} ${ey.toFixed(2)}`);
    }
    return `${pts.join(' ')} Z`;
  }, []);

  return (
    <div
      className={`relative inline-flex items-center justify-center w-[96px] h-[96px] sm:w-[114px] sm:h-[114px] md:w-[126px] md:h-[126px] ${className}`}
      aria-label="Akash & Palak Wedding Monogram"
    >
      {/* Subtle warm radial medallion shadow */}
      <div
        className="pointer-events-none absolute inset-2 rounded-full blur-lg opacity-45"
        style={{
          background: 'radial-gradient(circle, rgba(229, 197, 120, 0.25) 0%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 160 160"
        className="relative z-10 w-full h-full overflow-visible drop-shadow-[0_10px_24px_rgba(24,3,6,0.45)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`mono-foil-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A67E3B" />
            <stop offset="32%" stopColor="#FFF1C6" />
            <stop offset="56%" stopColor="#E5C578" />
            <stop offset="100%" stopColor="#946D31" />
          </linearGradient>
          <linearGradient id={`mono-fill-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#6E0F19" />
            <stop offset="100%" stopColor="#48070E" />
          </linearGradient>
          <linearGradient id={`mono-letter-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF9EB" />
            <stop offset="55%" stopColor="#FFF1C6" />
            <stop offset="100%" stopColor="#E5C578" />
          </linearGradient>
        </defs>

        {/* Rich burgundy inner badge fill */}
        <path d={scallops} fill={`url(#mono-fill-${uid})`} />

        {/* Scalloped double antique gold outline */}
        <path d={scallops} stroke={`url(#mono-foil-${uid})`} strokeWidth="2.1" />
        <circle cx="80" cy="80" r="59.5" stroke="#E5C578" strokeOpacity="0.58" strokeWidth="0.85" />
        <circle
          cx="80"
          cy="80"
          r="55"
          stroke="#FFF1C6"
          strokeOpacity="0.62"
          strokeWidth="1.2"
          strokeDasharray="1.8 4.2"
        />

        {/* Travelling subtle metallic shimmer along scalloped perimeter */}
        {enableShimmer && (
          <path
            d={scallops}
            stroke="#FFFDF4"
            strokeWidth="2.2"
            strokeLinecap="round"
            style={
              {
                strokeDasharray: '64 386',
                '--orbit-perimeter': '450',
              } as React.CSSProperties
            }
            className="animate-heritage-gold-orbit opacity-70"
          />
        )}

        {/* Top Crown Lotus Motif */}
        <g transform="translate(80, 31)" fill={`url(#mono-foil-${uid})`} stroke="#48070E" strokeWidth="0.45">
          <path d="M0 -13 C3 -7 4 -2 0 4 C-4 -2 -3 -7 0 -13 Z" />
          <path d="M-2 -10 C-9 -8 -12 -2 -6 4 C-4 0 -3 -4 -2 -10 Z" opacity="0.92" />
          <path d="M2 -10 C9 -8 12 -2 6 4 C4 0 3 -4 2 -10 Z" opacity="0.92" />
          <path d="M-5 -4 C-14 -4 -17 1 -10 5 C-8 2 -6 0 -5 -4 Z" opacity="0.8" />
          <path d="M5 -4 C14 -4 17 1 10 5 C8 2 6 0 5 -4 Z" opacity="0.8" />
          <circle cx="0" cy="6" r="1.4" fill="#FFF1C6" stroke="none" />
        </g>

        {/* Bottom Curved Laurel / Jasmine Petals */}
        <g stroke={`url(#mono-foil-${uid})`} strokeWidth="1" fill="#E5C578" fillOpacity="0.72">
          <path d="M40 107 C49 124 63 132 76 133" fill="none" strokeWidth="1.1" />
          <path d="M120 107 C111 124 97 132 84 133" fill="none" strokeWidth="1.1" />
          {[
            [45, 113, -38],
            [52, 121, -24],
            [61, 127, -12],
            [115, 113, 38],
            [108, 121, 24],
            [99, 127, 12],
          ].map(([lx, ly, rot], idx) => (
            <ellipse
              key={idx}
              cx={lx}
              cy={ly}
              rx="3.4"
              ry="1.7"
              transform={`rotate(${rot} ${lx} ${ly})`}
            />
          ))}
        </g>

        {/* Custom Intertwined Luxury Serif Monogram: A & P (Invariant Across All Browsers) */}
        <g fill={`url(#mono-letter-${uid})`} stroke={`url(#mono-letter-${uid})`} strokeLinejoin="round">
          {/* Uppercase Royal Serif A (slightly elevated left, flared serifs) */}
          <path
            d="M 65.5 57.5 L 51.5 92.5 L 56.2 92.5 L 60.4 81.8 L 72.2 81.8 L 76.4 92.5 L 82.2 92.5 L 68.0 57.5 Z M 61.6 78.6 L 66.2 66.2 L 70.9 78.6 Z"
            strokeWidth="0.6"
          />
          {/* Base serifs on A */}
          <path d="M 48.2 92.5 H 58.6 M 73.2 92.5 H 84.2" strokeWidth="1.55" strokeLinecap="round" fill="none" />

          {/* Soft maroon knockout halo where uppercase P crosses behind/over A's right leg */}
          <path
            d="M 80.5 68.5 L 80.5 103.5 M 76.5 68.5 H 91.5 C 102.5 68.5 107.0 74.0 107.0 80.5 C 107.0 87.2 101.8 92.0 91.0 92.0 H 84.5"
            stroke="#590A12"
            strokeWidth="5.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Uppercase Royal Serif P (nested bottom-right, tall vertical stem & sculpted bowl) */}
          <path
            d="M 80.2 68.2 L 80.2 103.5 L 84.6 103.5 L 84.6 90.2 L 91.2 90.2 C 100.8 90.2 106.8 85.4 106.8 79.1 C 106.8 72.8 100.8 68.2 91.2 68.2 Z M 84.6 71.4 L 90.4 71.4 C 97.6 71.4 101.8 74.6 101.8 79.1 C 101.8 83.8 97.6 87.0 90.4 87.0 L 84.6 87.0 Z"
            strokeWidth="0.6"
          />
          {/* Top and base serifs on P */}
          <path d="M 76.2 68.2 H 86.2 M 76.6 103.5 H 88.6" strokeWidth="1.55" strokeLinecap="round" fill="none" />
        </g>

        {/* Subtle ornamental dot under monogram */}
        <circle cx="80" cy="133" r="1.8" fill="#FFF1C6" />
      </svg>
    </div>
  );
};
