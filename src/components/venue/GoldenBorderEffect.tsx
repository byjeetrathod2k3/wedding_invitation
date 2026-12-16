import React from 'react';

interface GoldenBorderEffectProps {
  pathD: string;
  perimeter: number;
  highlightId: string;
  glowId: string;
  active: boolean;
  delaySec?: number;
}

/**
 * Restrained clockwise champagne-gold travelling metallic reflection along an
 * exact custom SVG perimeter path (`GoldenBorderEffect`). Automatically pauses
 * when outside viewport or reduced-motion is preferred.
 */
export const GoldenBorderEffect: React.FC<GoldenBorderEffectProps> = ({
  pathD,
  perimeter,
  highlightId,
  glowId,
  active,
  delaySec = 0,
}) => {
  if (!active || perimeter <= 0) return null;

  const dashLen = +(perimeter * 0.11).toFixed(1);
  const gapLen = +(perimeter - dashLen).toFixed(1);

  return (
    <g pointerEvents="none">
      {/* Subtle champagne-gold bloom aura following the active segment */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#${glowId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeDasharray={`${dashLen} ${gapLen}`}
        className="animate-heritage-gold-orbit"
        style={{
          ['--orbit-len' as string]: `${perimeter}`,
          ['--orbit-delay' as string]: `${delaySec}s`,
          opacity: 0.24,
        }}
      />
      {/* Crisp warm metallic highlight core (#FFF1C6 -> #E5C578) */}
      <path
        d={pathD}
        fill="none"
        stroke={`url(#${highlightId})`}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeDasharray={`${+(dashLen * 0.72).toFixed(1)} ${+(perimeter - dashLen * 0.72).toFixed(1)}`}
        className="animate-heritage-gold-orbit"
        style={{
          ['--orbit-len' as string]: `${perimeter}`,
          ['--orbit-delay' as string]: `${delaySec}s`,
        }}
      />
    </g>
  );
};
