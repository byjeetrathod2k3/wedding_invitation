import React from 'react';

interface WeddingMonogramProps {
  enableShimmer?: boolean;
  className?: string;
}

/**
 * Pure faithful 2048px Akash & Palak wedding monogram rendered cleanly in the
 * closing invitation without added overlays, glow animations, or color alterations.
 */
export const WeddingMonogram: React.FC<WeddingMonogramProps> = ({
  enableShimmer: _enableShimmer,
  className = '',
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center w-[136px] h-[136px] sm:w-[158px] sm:h-[158px] md:w-[174px] md:h-[174px] ${className}`}
    >
      <img
        src="/assets/ornaments/ap-wedding-monogram.webp"
        alt="Akash & Palak Wedding Monogram"
        width={2048}
        height={2048}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain select-none"
      />
    </div>
  );
};
