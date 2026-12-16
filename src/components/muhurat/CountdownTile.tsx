import React, { useId } from 'react';
import { GujaratiNumberDisplay } from './GujaratiNumberDisplay';

interface CountdownTileProps {
  value: string;
  label: string;
  icon: React.ReactNode;
  reducedMotion?: boolean;
  showConnectorAfter?: boolean;
}

/**
 * Heritage scalloped architectural countdown tile matching the royal maroon &
 * antique-gold border aesthetic with unique per-instance gradient IDs and zero
 * layout shifts on second updates.
 */
export const CountdownTile: React.FC<CountdownTileProps> = React.memo(({
  value,
  label,
  icon,
  reducedMotion = false,
  showConnectorAfter = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const fillId = `muhuratTileFill-${uid}`;
  const borderId = `muhuratTileBorder-${uid}`;

  return (
    <div className="muhurat-tile relative flex flex-col items-center">
      <div className="relative w-full aspect-[1/1.12] min-h-[106px] sm:min-h-[126px] flex flex-col items-center justify-center px-2 py-3 text-center">
        {/* Scalloped Cusped Gujarati Tile Frame SVG (Double Gold Rim + Deep Burgundy Depth) */}
        <svg
          viewBox="0 0 130 146"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          style={{ filter: 'drop-shadow(0 10px 20px rgba(20, 2, 5, 0.44))' }}
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="146" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#650A14" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#48070E" stopOpacity="0.94" />
              <stop offset="100%" stopColor="#350409" stopOpacity="0.96" />
            </linearGradient>
            <linearGradient id={borderId} x1="0" y1="0" x2="130" y2="146" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E8C77B" />
              <stop offset="50%" stopColor="#C99B48" />
              <stop offset="100%" stopColor="#E8C77B" />
            </linearGradient>
          </defs>
          {/* Outer cusped heritage arch & base silhouette */}
          <path
            d="M 65 4 C 76 14, 92 14, 102 22 C 115 24, 125 34, 125 48 L 125 104 C 125 118, 114 128, 100 130 C 89 135, 76 135, 65 142 C 54 135, 41 135, 30 130 C 16 128, 5 118, 5 104 L 5 48 C 5 34, 15 24, 28 22 C 38 14, 54 14, 65 4 Z"
            fill={`url(#${fillId})`}
            stroke={`url(#${borderId})`}
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
            className="muhurat-tile-stroke"
          />
          {/* Inner delicate gold hairline */}
          <path
            d="M 65 9.5 C 75 18.5, 90 19, 99 26.5 C 111 28.5, 119.5 37, 119.5 49 L 119.5 103 C 119.5 114.5, 110.5 123, 98 125 C 88 129.5, 75 130, 65 136 C 55 130, 42 129.5, 32 125 C 19.5 123, 10.5 114.5, 10.5 103 L 10.5 49 C 10.5 37, 19 28.5, 31 26.5 C 40 19, 55 18.5, 65 9.5 Z"
            stroke="#C99B48"
            strokeOpacity="0.48"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Top Crown Icon + Live Gujarati Numeral + Unit Label */}
        <div className="relative z-10 flex flex-col items-center justify-center gap-1.5 sm:gap-2">
          <div className="text-[#E8C77B] opacity-90" aria-hidden="true">
            {icon}
          </div>

          <GujaratiNumberDisplay value={value} reducedMotion={reducedMotion} />

          <span className="font-gu-sans text-[11px] sm:text-xs font-semibold text-[#E8C77B] tracking-normal">
            {label}
          </span>
        </div>
      </div>

      {/* Subtle Diamond Connector Dot Between Adjacent Tiles (desktop/tablet) */}
      {showConnectorAfter && (
        <span
          className="hidden min-[390px]:block pointer-events-none absolute top-1/2 -right-2 sm:-right-2.5 lg:-right-3 -translate-y-1/2 w-1.5 h-1.5 rotate-45 bg-[#E8C77B]/90 z-20"
          aria-hidden="true"
        />
      )}
    </div>
  );
});
CountdownTile.displayName = 'CountdownTile';
