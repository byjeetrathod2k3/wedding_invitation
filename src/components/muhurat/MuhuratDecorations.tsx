import React from 'react';
import { MandalaSvg } from '../decorative/MandalaSvg';

interface MuhuratDecorationsProps {
  enableMotion?: boolean;
}

/**
 * Clean atmospheric backdrop for શુભ મુહૂર્ત:
 * - Zero upper-corner clutter (no bells, garlands, arches, or particles)
 * - Soft radial royal maroon lighting over deep burgundy edges
 * - Subtle edge-anchored mandalas + lower brass jasmine & rose-petal bowls + perspective floor rangoli
 */
export const MuhuratDecorations: React.FC<MuhuratDecorationsProps> = React.memo(({
  enableMotion = true,
}) => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Controlled Maroon Center Highlight over Deep Burgundy Vignette */}
      <div
        className="muhurat-bg-glow absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 44%, #780D18 0%, #5B0812 56%, #48070E 100%)',
        }}
      />

      {/* Subtle Paper / Fabric Texture Blending */}
      <div
        className="absolute inset-0 opacity-[0.06] mix-blend-soft-light"
        style={{
          backgroundImage: "url('/assets/textures/antique-cotton-paper.webp')",
          backgroundSize: '480px auto',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Left & Right Subtle Edge Mandalas (viewport-gated rotation) */}
      <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 opacity-40 md:opacity-60">
        <MandalaSvg
          variant="on-maroon"
          animate={enableMotion}
          opacity={0.28}
          className="w-[240px] h-[240px] md:w-[320px] md:h-[320px] lg:w-[380px] lg:h-[380px]"
        />
      </div>
      <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 opacity-40 md:opacity-60">
        <MandalaSvg
          variant="on-maroon"
          animate={enableMotion}
          opacity={0.28}
          className="w-[240px] h-[240px] md:w-[320px] md:h-[320px] lg:w-[380px] lg:h-[380px]"
        />
      </div>

      {/* Lower Marble Horizon Sheen */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(152, 25, 35, 0.24) 48%, rgba(56, 5, 11, 0.88) 100%)',
        }}
      />

      {/* Subtle Perspective Golden Floor Rangoli Accent */}
      <div className="muhurat-floor-decor absolute bottom-0 inset-x-0 flex justify-center overflow-hidden">
        <div
          className="w-[240px] sm:w-[340px] md:w-[420px] h-[140px] sm:h-[180px] opacity-40 -mb-14 sm:-mb-18"
          style={{
            transform: 'perspective(460px) rotateX(68deg)',
          }}
        >
          <MandalaSvg
            variant="on-maroon"
            animate={false}
            opacity={0.75}
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Bottom-Left Brass Jasmine Bowl & Loose Blooms */}
      <div className="muhurat-floor-decor absolute bottom-1 sm:bottom-2 -left-3 sm:left-3 lg:left-8 w-[104px] sm:w-[148px] md:w-[178px] lg:w-[210px] z-[4]">
        <picture>
          <source type="image/webp" srcSet="/assets/ornaments/muhurat-bowl-jasmine.webp" />
          <img
            src="/assets/ornaments/muhurat-bowl-jasmine.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-auto drop-shadow-[0_10px_20px_rgba(20,2,5,0.68)]"
          />
        </picture>
      </div>

      {/* Bottom-Right Brass Rose-Petal Bowl & Petals */}
      <div className="muhurat-floor-decor absolute bottom-1 sm:bottom-2 -right-3 sm:right-3 lg:right-8 w-[104px] sm:w-[148px] md:w-[178px] lg:w-[210px] z-[4]">
        <picture>
          <source type="image/webp" srcSet="/assets/ornaments/muhurat-bowl-petals.webp" />
          <img
            src="/assets/ornaments/muhurat-bowl-petals.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-auto drop-shadow-[0_10px_20px_rgba(20,2,5,0.68)]"
          />
        </picture>
      </div>

      {/* Gentle Top & Bottom Seamless Blending Edges into Surrounding Sections */}
      <div
        className="absolute inset-x-0 top-0 h-8"
        style={{
          background:
            'linear-gradient(180deg, rgba(72,7,14,0.4) 0%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-8"
        style={{
          background:
            'linear-gradient(0deg, rgba(72,7,14,0.45) 0%, transparent 100%)',
        }}
      />
    </div>
  );
});
MuhuratDecorations.displayName = 'MuhuratDecorations';
