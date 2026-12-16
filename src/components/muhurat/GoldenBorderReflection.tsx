import React from 'react';

interface GoldenBorderReflectionProps {
  path: string;
  gradientId: string;
  enableMotion?: boolean;
  strokeWidth?: number;
  perimeter?: number;
  highlightLength?: number;
  durationSec?: number;
  delaySec?: number;
}

/**
 * Reusable SVG stroke-dashoffset highlight recreating slow travelling champagne-gold
 * light reflections along exact cusped architectural paths (10–14s gentle orbit).
 */
export const GoldenBorderReflection: React.FC<GoldenBorderReflectionProps> = ({
  path,
  gradientId,
  enableMotion = true,
  strokeWidth = 2.4,
  perimeter = 1480,
  highlightLength = 150,
  durationSec = 12,
  delaySec = 0,
}) => {
  if (!enableMotion) return null;

  const gap = Math.max(200, perimeter - highlightLength);

  return (
    <path
      d={path}
      fill="none"
      stroke={`url(#${gradientId})`}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      strokeDasharray={`${highlightLength} ${gap}`}
      className="animate-heritage-gold-orbit opacity-75"
      style={
        {
          '--orbit-perimeter': `${perimeter}`,
          animationDuration: `${durationSec}s`,
          animationDelay: `${delaySec}s`,
        } as React.CSSProperties
      }
    />
  );
};
