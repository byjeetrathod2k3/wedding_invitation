import React from 'react';

export const SwastikSvg: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-6 h-6',
  color = '#8B101A',
}) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    <path
      d="M24 8 V40 M8 24 H40 M24 8 H38 M40 24 V38 M24 40 H10 M8 24 V10"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="16" r="2.2" fill={color} />
    <circle cx="32" cy="16" r="2.2" fill={color} />
    <circle cx="16" cy="32" r="2.2" fill={color} />
    <circle cx="32" cy="32" r="2.2" fill={color} />
  </svg>
);

export const KalashSvg: React.FC<{ className?: string }> = ({ className = 'w-12 h-14' }) => (
  <svg viewBox="0 0 80 96" className={className} fill="none" aria-hidden="true">
    {/* Mango leaves */}
    <path d="M40 34 C30 20 18 16 14 22 C24 28 32 34 40 38 Z" fill="#647A45" />
    <path d="M40 34 C50 20 62 16 66 22 C56 28 48 34 40 38 Z" fill="#647A45" />
    <path d="M40 32 C34 16 32 8 40 6 C48 8 46 16 40 32 Z" fill="#4D6333" />
    {/* Coconut */}
    <ellipse cx="40" cy="30" rx="11" ry="13" fill="#7D4F2D" stroke="#C5A05A" strokeWidth="1.3" />
    {/* Brass Kalash pot */}
    <path
      d="M27 42 H53 L49 48 C58 55 60 69 52 79 C47 84 33 84 28 79 C20 69 22 55 31 48 Z"
      fill="#C5A05A"
      stroke="#8B101A"
      strokeWidth="1.4"
    />
    <path d="M29 58 Q40 64 51 58" stroke="#FAF5E8" strokeWidth="1.5" opacity="0.7" />
    <circle cx="40" cy="67" r="3" fill="#8B101A" />
    <rect x="30" y="83" width="20" height="5" rx="2" fill="#A17B36" />
  </svg>
);

export const CoupleMonogramSvg: React.FC<{ className?: string }> = ({
  className = 'w-28 h-28',
}) => {
  const cardinalAngles = [0, 90, 180, 270];
  return (
    <svg viewBox="0 0 140 140" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="monogram-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF2C6" />
          <stop offset="50%" stopColor="#DCC18A" />
          <stop offset="100%" stopColor="#A97B2E" />
        </linearGradient>
      </defs>

      <g className="animate-mandala-outer" style={{ transformOrigin: '70px 70px' }}>
        <circle cx="70" cy="70" r="64" stroke="url(#monogram-gold)" strokeWidth="1.6" />
        {cardinalAngles.map((a) => (
          <circle
            key={a}
            cx="70"
            cy="6"
            r="2.4"
            fill="#F3D68A"
            transform={`rotate(${a} 70 70)`}
          />
        ))}
      </g>

      <g className="animate-mandala-mid" style={{ transformOrigin: '70px 70px' }}>
        <circle
          cx="70"
          cy="70"
          r="56"
          stroke="#C5A05A"
          strokeWidth="1.05"
          strokeDasharray="3.5 3"
        />
      </g>

      {/* Ceremonial Gathbandhan knot motif */}
      <path
        d="M34 86 C46 66 56 54 70 50 C84 54 94 66 106 86 C94 94 82 90 70 76 C58 90 46 94 34 86 Z"
        fill="#C5A05A"
        fillOpacity="0.22"
        stroke="#DCC18A"
        strokeWidth="1.6"
      />
      <path
        d="M42 48 C52 38 62 36 70 46 C78 36 88 38 98 48 C90 58 80 62 70 56 C60 62 50 58 42 48 Z"
        fill="#8B101A"
        stroke="#DCC18A"
        strokeWidth="1.4"
      />
      <text
        x="70"
        y="76"
        textAnchor="middle"
        fill="#FAF5E8"
        fontFamily="'Noto Serif Gujarati', serif"
        fontSize="24"
        fontWeight="700"
      >
        આ·પ
      </text>
      <text
        x="70"
        y="107"
        textAnchor="middle"
        fill="#DCC18A"
        fontFamily="'Cormorant Garamond', serif"
        fontSize="11"
        letterSpacing="2"
      >
        28 · 29 JAN 2027
      </text>
    </svg>
  );
};
