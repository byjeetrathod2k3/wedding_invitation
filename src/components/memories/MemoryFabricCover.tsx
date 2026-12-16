import React from 'react';

interface MemoryFabricCoverProps {
  index: number;
  reducedMotion: boolean;
}

/**
 * Sheer cream & champagne-gold embroidered scalloped veil cover placed directly
 * beneath the Polaroid's brass hanging clip; glides smoothly upward via GSAP ScrollTrigger
 * to unveil each unclipped wedding photograph beneath.
 */
export const MemoryFabricCover: React.FC<MemoryFabricCoverProps> = ({
  index,
  reducedMotion,
}) => {
  if (reducedMotion) return null;

  return (
    <div
      data-memory-veil
      data-veil-index={index}
      className="pointer-events-none absolute inset-0 z-10 origin-top overflow-hidden will-change-transform"
      style={{
        background:
          'linear-gradient(180deg, rgba(251,246,235,0.92) 0%, rgba(244,234,219,0.84) 78%, rgba(230,206,162,0.9) 100%)',
        boxShadow: 'inset 0 -6px 14px rgba(120, 30, 37, 0.16)',
      }}
      aria-hidden="true"
    >
      <picture className="block w-full h-full">
        <source type="image/webp" srcSet="/assets/ornaments/memory-veil-cover.webp" />
        <img
          src="/assets/ornaments/memory-veil-cover.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-bottom opacity-95"
        />
      </picture>
    </div>
  );
};
